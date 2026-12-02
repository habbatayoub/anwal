import { useEffect, useRef } from 'react';

interface OverlayShaderStageProps {
  images: [string, string, string];
  activeIndex: number;
  rippleOrigin: [number, number];
  rippleKey: number;
  open: boolean;
  preloadSignal: number;
  onShaderReady: (ready: boolean) => void;
}

const VERTEX_SHADER = `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTex0, uTex1, uTex2;
  uniform vec3 uMix;
  uniform vec2 uScale, uPlane, uOrigin;
  uniform float uT, uAmp;
  void main() {
    vec2 uv = (vUv - 0.5) * uScale + 0.5;
    vec2 p = (vUv - uOrigin) * vec2(uPlane.x / max(uPlane.y, 1.0), 1.0);
    float d = length(p);
    float ring = sin(d * 28.0 - uT * 9.0) * exp(-d * 3.0) * uAmp;
    uv += normalize(p + 1e-5) * ring;
    vec3 c = texture2D(uTex0, uv).rgb * uMix.x
           + texture2D(uTex1, uv).rgb * uMix.y
           + texture2D(uTex2, uv).rgb * uMix.z;
    gl_FragColor = vec4(c, 1.0);
  }
`;

function easeSnap(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - x, 3);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

export function OverlayShaderStage({
  images,
  activeIndex,
  rippleOrigin,
  rippleKey,
  open,
  preloadSignal,
  onShaderReady,
}: OverlayShaderStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldInit = preloadSignal > 0 || open;

  const stateRef = useRef({
    initialized: false,
    failed: false,
    ready: false,
    renderer: null as unknown as {
      setSize: (w: number, h: number) => void;
      render: (args: { scene: unknown }) => void;
      dpr: number;
      gl: WebGLRenderingContext;
    },
    mesh: null as unknown,
    program: null as unknown as {
      uniforms: Record<string, { value: unknown }>;
    },
    currentMix: [1, 0, 0] as [number, number, number],
    fromMix: [1, 0, 0] as [number, number, number],
    targetMix: [1, 0, 0] as [number, number, number],
    mixStart: 0,
    rippleStart: 0,
    rafId: 0,
    frameTimes: [] as number[],
    dprDropped: false,
    lastFrameStamp: 0,
    requestDraw: () => {},
  });

  // Initialize OGL once when preloaded or opened (never tear down when `open` toggles)
  useEffect(() => {
    if (!shouldInit) return;
    const s = stateRef.current;
    if (s.initialized || s.failed) return;
    s.initialized = true;

    let cancelled = false;
    let ro: ResizeObserver | null = null;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      s.failed = true;
      s.ready = false;
      onShaderReady(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    (async () => {
      try {
        const [{ Renderer, Triangle, Program, Texture, Mesh }, loadedImgs] =
          await Promise.all([
            import('ogl'),
            Promise.all(images.map((src) => loadImage(src))),
          ]);

        if (cancelled) return;

        const isLg = window.innerWidth >= 1024;
        const dprCap = isLg ? 1.5 : 1.25;
        const renderer = new Renderer({
          canvas,
          alpha: false,
          depth: false,
          antialias: false,
          preserveDrawingBuffer: true,
          powerPreference: 'low-power',
          dpr: Math.min(window.devicePixelRatio || 1, dprCap),
        });
        const gl = renderer.gl;
        if (!gl) {
          throw new Error('WebGL unavailable');
        }

        const textures = loadedImgs.map(
          (img) =>
            new Texture(gl, {
              image: img,
              generateMipmaps: false,
              minFilter: gl.LINEAR,
              magFilter: gl.LINEAR,
              wrapS: gl.CLAMP_TO_EDGE,
              wrapT: gl.CLAMP_TO_EDGE,
            })
        );

        const geometry = new Triangle(gl);
        const program = new Program(gl, {
          vertex: VERTEX_SHADER,
          fragment: FRAGMENT_SHADER,
          depthTest: false,
          depthWrite: false,
          cullFace: false,
          uniforms: {
            uTex0: { value: textures[0] },
            uTex1: { value: textures[1] },
            uTex2: { value: textures[2] },
            uMix: { value: [1, 0, 0] },
            uScale: { value: [1, 1] },
            uPlane: { value: [375, 500] },
            uOrigin: { value: [0.5, 0.5] },
            uT: { value: 1 },
            uAmp: { value: 0 },
          },
        });

        const mesh = new Mesh(gl, { geometry, program });

        s.renderer = renderer as unknown as typeof s.renderer;
        s.mesh = mesh;
        s.program = program as unknown as typeof s.program;

        const updateSize = () => {
          const host = canvas.parentElement;
          const w = Math.max(1, Math.round(host?.clientWidth || canvas.clientWidth || 375));
          const h = Math.max(1, Math.round(host?.clientHeight || canvas.clientHeight || 500));
          renderer.setSize(w, h);
          canvas.style.width = '100%';
          canvas.style.height = '100%';
          const planeAspect = w / h;
          const texAspect = 0.75; // 3:4 overlay assets
          program.uniforms.uScale.value = [
            Math.min(1, planeAspect / texAspect),
            Math.min(1, texAspect / planeAspect),
          ];
          program.uniforms.uPlane.value = [w, h];
        };

        const verifyNonBlackRender = () => {
          const px = new Uint8Array(4);
          const cx = Math.floor(gl.drawingBufferWidth / 2);
          const cy = Math.floor(gl.drawingBufferHeight / 2);
          gl.readPixels(cx, cy, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          return px[0] + px[1] + px[2] > 0;
        };

        const renderFrame = (now: number) => {
          if (s.failed || cancelled) return;

          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const mixDur = prefersReduced ? 300 : 700;
          const rippleDur = 900;

          const mixProgress = s.mixStart
            ? Math.min(1, (now - s.mixStart) / mixDur)
            : 1;
          const e = easeSnap(mixProgress);
          const m0 = s.fromMix[0] + (s.targetMix[0] - s.fromMix[0]) * e;
          const m1 = s.fromMix[1] + (s.targetMix[1] - s.fromMix[1]) * e;
          const m2 = s.fromMix[2] + (s.targetMix[2] - s.fromMix[2]) * e;
          s.currentMix = [m0, m1, m2];
          program.uniforms.uMix.value = [m0, m1, m2];

          const elapsedRipple = s.rippleStart ? (now - s.rippleStart) / 1000 : 1;
          const ampBase = prefersReduced ? 0 : window.innerWidth >= 1024 ? 0.018 : 0.012;
          const decay = Math.pow(1 - Math.min(1, elapsedRipple / 0.9), 2);
          program.uniforms.uT.value = elapsedRipple;
          program.uniforms.uAmp.value = ampBase * decay;

          const t0 = performance.now();
          renderer.render({ scene: mesh });
          const frameCost = performance.now() - t0;

          if (!s.ready) {
            if (verifyNonBlackRender()) {
              s.ready = true;
              onShaderReady(true);
            }
          }

          if (s.lastFrameStamp > 0) {
            const delta = now - s.lastFrameStamp;
            s.frameTimes.push(Math.max(frameCost, delta > 40 ? 0 : delta));
            if (s.frameTimes.length >= 30) {
              const avg =
                s.frameTimes.reduce((acc, v) => acc + v, 0) / s.frameTimes.length;
              s.frameTimes = [];
              if (avg > 24) {
                if (!s.dprDropped) {
                  s.dprDropped = true;
                  renderer.dpr = 1;
                  updateSize();
                } else {
                  s.failed = true;
                  s.ready = false;
                  onShaderReady(false);
                  return;
                }
              }
            }
          }
          s.lastFrameStamp = now;

          const stillAnimating =
            mixProgress < 1 || (elapsedRipple * 1000 < rippleDur && ampBase > 0);
          if (stillAnimating) {
            s.rafId = requestAnimationFrame(renderFrame);
          } else {
            s.rafId = 0;
            s.lastFrameStamp = 0;
          }
        };

        s.requestDraw = () => {
          if (s.failed || !s.renderer) return;
          updateSize();
          if (!s.rafId) {
            s.rafId = requestAnimationFrame(renderFrame);
          }
        };

        if (canvas.parentElement) {
          ro = new ResizeObserver(() => {
            if (!s.failed && s.ready) {
              updateSize();
              renderer.render({ scene: mesh });
            }
          });
          ro.observe(canvas.parentElement);
        }

        // Draw initial frame and verify pixels are rendered before hiding fallback DOM stack
        updateSize();
        renderer.render({ scene: mesh });
        if (verifyNonBlackRender()) {
          s.ready = true;
          onShaderReady(true);
        } else {
          // Wait one animation frame and re-verify before fallback
          requestAnimationFrame(() => {
            if (cancelled) return;
            updateSize();
            renderer.render({ scene: mesh });
            if (verifyNonBlackRender()) {
              s.ready = true;
              onShaderReady(true);
            } else {
              s.failed = true;
              s.ready = false;
              onShaderReady(false);
            }
          });
        }
      } catch {
        if (!cancelled) {
          s.failed = true;
          s.ready = false;
          onShaderReady(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      ro?.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      if (s.rafId) {
        cancelAnimationFrame(s.rafId);
      }
    };
  }, [images, shouldInit, onShaderReady]);

  // Trigger mix tween + ripple on link hover/focus/touch or open
  useEffect(() => {
    const s = stateRef.current;
    if (!s.ready || s.failed || !s.program) return;

    const now = performance.now();
    s.fromMix = [...s.currentMix] as [number, number, number];
    const target: [number, number, number] = [0, 0, 0];
    target[activeIndex] = 1;
    s.targetMix = target;
    s.mixStart = now;

    if (rippleKey > 0) {
      s.program.uniforms.uOrigin.value = rippleOrigin;
      s.rippleStart = now;
    }

    s.requestDraw();
  }, [activeIndex, rippleOrigin, rippleKey, open]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-300"
      aria-hidden="true"
    />
  );
}
