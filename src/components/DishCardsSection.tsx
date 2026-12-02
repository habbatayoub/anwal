import { useRef, useState } from 'react';
import type { SiteContent } from '../content/types';
import { ArrowIcon, MapPinIcon } from './Icons';
import { Eyebrow } from './SharedPrimitives';

interface DishCardsSectionProps {
  content: SiteContent;
}

export function DishCardsSection({ content }: DishCardsSectionProps) {
  const { plates, dir } = content;
  const total = plates.items.length;

  // Order stores indices into plates.items; index 0 is the top card
  const [order, setOrder] = useState<number[]>([0, 1, 2, 3]);
  const [flippedTop, setFlippedTop] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isReleasing, setIsReleasing] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; time: number; width: number } | null>(
    null
  );
  const cardBoxRef = useRef<HTMLDivElement>(null);

  const topItemIndex = order[0];
  const topItem = plates.items[topItemIndex];

  const cycleNext = (direction = 1) => {
    setFlippedTop(false);
    setIsReleasing(true);
    const exitX = direction * 260;
    setDragOffset({ x: exitX, y: -12 });

    window.setTimeout(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setDragOffset({ x: 0, y: 0 });
      setIsReleasing(false);
    }, 240);
  };

  const cyclePrev = () => {
    setFlippedTop(false);
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, prev.length - 1)]);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isReleasing) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const rect = cardBoxRef.current?.getBoundingClientRect();
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: performance.now(),
      width: rect?.width ?? 320,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = (e.clientY - dragStartRef.current.y) * 0.25;
    setDragOffset({ x: dx, y: dy });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const dt = Math.max(1, performance.now() - dragStartRef.current.time);
    const travel = Math.hypot(dx, dy);
    const velocity = Math.abs(dx) / dt;
    const threshold = dragStartRef.current.width * 0.25;

    setIsDragging(false);
    dragStartRef.current = null;

    // Tap to flip (< 6px travel and < 300ms)
    if (travel < 6 && dt < 300) {
      setDragOffset({ x: 0, y: 0 });
      setFlippedTop((prev) => !prev);
      return;
    }

    // Drag past 25% of card width or fast flick (> 0.5 px/ms)
    if (Math.abs(dx) > threshold || velocity > 0.5) {
      cycleNext(dx >= 0 ? 1 : -1);
      return;
    }

    // Snap back over 300ms
    setDragOffset({ x: 0, y: 0 });
  };

  const handleTopKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlippedTop((prev) => !prev);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (dir === 'rtl') cyclePrev();
      else cycleNext(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (dir === 'rtl') cycleNext(-1);
      else cyclePrev();
    }
  };

  const counterText = `${String(topItemIndex + 1).padStart(2, '0')} / ${String(total).padStart(
    2,
    '0'
  )}`;

  const zClasses = ['z-50', 'z-40', 'z-30', 'z-20'];

  return (
    <section
      id="plates"
      data-slice-theme="dark"
      className="relative bg-linear-to-b from-olive to-[#3F4D38] text-cream py-24 lg:py-32 overflow-hidden"
    >
      <div
        className="absolute inset-0 pattern-cream opacity-[0.08] pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 grain" aria-hidden="true" />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-14 lg:mb-16">
          <div className="reveal text-gold">
            <Eyebrow>{plates.eyebrow}</Eyebrow>
          </div>
          <h2 className="reveal d1 mt-5 font-display-soft font-black text-[36px] leading-[40px] md:text-[44px] md:leading-[48px] lg:text-[56px] lg:leading-[60px] tracking-[-0.5px] rtl:text-[42px] rtl:leading-[1.4] md:rtl:text-[50px] lg:rtl:text-[64px] [text-wrap:balance]">
            <span className="block text-stroke">{plates.h2Line1}</span>
            <span className="block display-fill text-gold">{plates.h2Line2}</span>
          </h2>
        </div>

        {/* Cards first in DOM + flex-row-reverse so stack sits on inline-end on lg */}
        <div className="flex flex-col lg:flex-row-reverse gap-12 lg:gap-20 items-center">
          {/* Draggable / flippable 4-card stack */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div
              ref={cardBoxRef}
              className="relative w-[min(78vw,340px)] aspect-3/4 select-none touch-pan-y"
            >
              {order.map((itemIdx, stackPos) => {
                const item = plates.items[itemIdx];
                const isTop = stackPos === 0;
                const sign = dir === 'rtl' ? -1 : 1;
                const baseX = stackPos * 14 * sign;
                const baseY = stackPos * 12;
                const baseRot = stackPos * 2 * sign;

                const transformStyle = isTop
                  ? `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${
                      dragOffset.x * 0.04
                    }deg)`
                  : `translate3d(${baseX}px, ${baseY}px, 0) rotate(${baseRot}deg)`;

                const transitionStyle = isTop
                  ? isDragging
                    ? 'none'
                    : isReleasing
                    ? 'transform 240ms var(--ease-tabs), opacity 240ms var(--ease-tabs)'
                    : 'transform 300ms var(--ease-tabs)'
                  : 'transform 500ms var(--ease-tabs), filter 500ms var(--ease-tabs)';

                return (
                  <div
                    key={item.id}
                    role={isTop ? 'button' : undefined}
                    tabIndex={isTop ? 0 : -1}
                    aria-pressed={isTop ? flippedTop : undefined}
                    aria-label={isTop ? `${item.name} — ${plates.flipAriaHint}` : undefined}
                    onPointerDown={isTop ? handlePointerDown : undefined}
                    onPointerMove={isTop ? handlePointerMove : undefined}
                    onPointerUp={isTop ? handlePointerUp : undefined}
                    onPointerCancel={isTop ? handlePointerUp : undefined}
                    onKeyDown={isTop ? handleTopKeyDown : undefined}
                    style={{
                      transform: transformStyle,
                      transition: transitionStyle,
                      filter: isTop ? 'blur(0px)' : 'blur(1px)',
                      opacity: isTop && isReleasing ? 0.5 : 1,
                    }}
                    className={`absolute inset-0 card-flip-scene rounded-[28px] shadow-dish-card ${
                      zClasses[stackPos] ?? 'z-10'
                    } ${
                      isTop
                        ? 'cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-olive'
                        : 'pointer-events-none'
                    }`}
                  >
                    <div
                      data-flipped={isTop ? String(flippedTop) : 'false'}
                      className={`card-flip-inner relative w-full h-full rounded-[28px] border ${
                        isTop ? 'border-cream/70' : 'border-cream/20'
                      }`}
                    >
                      {/* Front Face: Dish Photography */}
                      <div className="card-face card-face-front absolute inset-0 rounded-[26px] overflow-hidden bg-olive-dk">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          draggable={false}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover pointer-events-none"
                        />
                        <div
                          className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-olive-dk/95 via-olive-dk/45 to-transparent pointer-events-none"
                          aria-hidden="true"
                        />
                        <div className="absolute bottom-5 inset-x-6 flex items-end justify-between text-cream pointer-events-none">
                          <span className="font-display-soft font-bold text-[22px] leading-[26px] rtl:text-[25px]">
                            {item.name}
                          </span>
                        </div>
                      </div>

                      {/* Back Face: Origin region */}
                      <div className="card-face card-face-back absolute inset-0 rounded-[26px] overflow-hidden bg-green text-cream p-7 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="w-11 h-11 rounded-full bg-cream/15 grid place-items-center text-cream">
                            <MapPinIcon className="w-5 h-5" />
                          </span>
                          <span className="eyebrow text-cream tabular-nums">
                            {counterText}
                          </span>
                        </div>

                        <div>
                          <p className="font-display-soft font-bold text-[24px] leading-[30px] rtl:text-[28px] text-cream">
                            {item.regionName}
                          </p>
                          <p className="mt-3 text-[14px] leading-[22.75px] rtl:text-[16px] rtl:leading-[26px] text-cream">
                            {item.regionLine}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-cream/25 flex items-center justify-between text-cream text-[13px]">
                          <span>{item.name}</span>
                          <span className="eyebrow">{plates.flipHint}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dish narrative + controls */}
          <div className="w-full lg:w-1/2 max-w-[520px]">
            <div className="reveal eyebrow text-gold tabular-nums">{counterText}</div>

            <div key={topItem.id} className="gallery-text-in mt-4">
              <h3 className="font-display-soft font-bold text-[28px] leading-[34px] lg:text-[36px] lg:leading-[42px] rtl:text-[32px] lg:rtl:text-[40px] text-cream">
                {topItem.name}
              </h3>

              <p className="mt-4 text-[16px] leading-[26px] lg:text-[18px] lg:leading-[29.25px] rtl:text-[18px] rtl:leading-[32px] text-cream/95">
                {topItem.description}
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={cyclePrev}
                aria-label={plates.prevLabel}
                className="w-12 h-12 rounded-full border border-cream/35 bg-cream/5 text-cream grid place-items-center transition-colors duration-150 hover:bg-gold hover:text-ink hover:border-gold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ArrowIcon className="w-5 h-5 rotate-180 rtl:rotate-0" />
              </button>
              <button
                type="button"
                onClick={() => cycleNext(dir === 'rtl' ? -1 : 1)}
                aria-label={plates.nextLabel}
                className="w-12 h-12 rounded-full border border-cream/35 bg-cream/5 text-cream grid place-items-center transition-colors duration-150 hover:bg-gold hover:text-ink hover:border-gold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ArrowIcon className="w-5 h-5" />
              </button>

              <div className="ms-3 flex flex-col gap-0.5 text-cream/90 text-[13px]">
                <span className="inline-flex items-center gap-2">
                  <span>{plates.dragHint}</span>
                  <ArrowIcon className="w-4 h-4 scroll-nudge text-gold" />
                </span>
                <span className="text-cream/85">{plates.flipHint}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
