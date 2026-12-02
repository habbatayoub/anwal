<!-- targa | site=italian-restaurant | project=anwal-de-rome | date=2026-12-02 -->
# Anwal de Rome, one-page trilingual site (reskin of the Italian restaurant remix)

## 0. Summary and signature technique
Build this in the phases listed in section 13. Finish and verify each phase before starting the next.

A one-page, trilingual (French / English / Arabic, with Arabic set right-to-left) website for Anwal de Rome, a restaurant in Guelmim whose menu joins Italian cooking (pizzas, pasta, gratins) with Moroccan dishes (tajines, pastilla, couscous), grilled chicken and brochettes, fast food and drinks: a full-bleed photo hero, a house story, a fanned stack of draggable dish cards that flip to show where each dish comes from, a four-tab menu with prices in DH (97 items), and a contact block with an interactive map. It is CSS-animated with light custom pointer logic, native scroll, and one WebGL accent that lives only inside the menu overlay. The look follows the restaurant's own printed menus and logo: olive green, parchment cream and logo gold, a faint geometric star pattern, soft serif display type, an arch shape taken from the logo mark, soft 24px to 28px radii, and fast, friendly motion. [adjusted]

The signature technique is the **diagonal "falling" full-screen menu with a rippling shader image**. A fixed overlay is revealed with an animated `clip-path` (1.1s, `cubic-bezier(0.83,0,0.17,1)`) while its content un-tilts from a rotated, scaled-up state and the whole page behind it tilts away toward the top inline-end corner. Inside the overlay, a single WebGL plane shows the image for the hovered link and ripples as it changes: a framed image on desktop, a dimmed full-bleed backdrop on phones. Get this choreography right first.

This is the reskin of the Italian restaurant remix for Anwal de Rome; section 11 lists every change and section 12 says who decided what. Items tagged [todo] were not supplied and must be filled before launch.

## 1. Tech stack, fonts, libraries
- Framework: Next.js 15.5.0 (App Router), React 19.1.0 and react-dom 19.1.0, TypeScript 5.8.3. [new]
- Styling: Tailwind CSS 4.1.11 with `@tailwindcss/postcss` 4.1.11. Use logical utilities everywhere (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`, `text-end`) and the `rtl:` and `ltr:` variants so one set of classes serves both directions. [new]
- WebGL accent: `ogl` 1.0.11, loaded with a dynamic `import()` on first menu intent (section 9). One renderer, one plane, one fragment shader. [new]
- Map: `react-zoom-pan-pinch` 3.7.0. [adjusted]
- Scroll owner: native browser scroll only, with `scroll-behavior: smooth` on `html`. No GSAP, Lenis, Three.js, Framer Motion or Swiper is installed. Every scroll consumer reads native scroll or an IntersectionObserver. [measured]
- Renderer: dom plus CSS for the whole page; one WebGL canvas exists only inside the menu overlay.
- Pinning: install the exact versions above and raise them only after the build passes.
- Routes: `/fr` (default), `/en`, `/ar`; `/` redirects to `/fr`; plus `/[locale]/privacy` and `/[locale]/terms`, each a plain text page rendered from the content object. `<html lang="fr|en|ar" dir="ltr|ltr|rtl">` is set in `app/[locale]/layout.tsx`. [new]
- Content: one local content object per locale (`content/fr.ts`, `content/en.ts`, `content/ar.ts`) with the same slice structure: `hero`, `chef`, `plates`, `menu`, `visit`, `overlay`, `footer`. No CMS. [adjusted]
- Fonts via `next/font/google`, exposed as CSS variables on `<html>`:
  - Display (French, English): Fraunces variable, weights 700 and 900, axes `SOFT` and `opsz`, variable `--font-fraunces`, fallback `Georgia, serif`. Display roles set `font-variation-settings: "SOFT" 100, "opsz" 144` so the letterforms are soft and round like the logo wordmark. [adjusted]
  - Body and UI (French, English): Ubuntu 400, 500, 700, 900, variable `--font-ubuntu`, fallback `sans-serif`.
  - Display (Arabic): Aref Ruqaa, weights 400 and 700, variable `--font-aref`, fallback `"Segoe UI", Tahoma, sans-serif`. Loaded only on `/ar`. [adjusted]
  - Body and UI (Arabic): Cairo 400, 600, 700, variable `--font-cairo`, fallback `"Segoe UI", Tahoma, sans-serif`. Loaded in full on `/ar`. On `/fr` and `/en` only the Arabic subset of Cairo 500 and 700 is added, with `preload: false`, for the secondary Arabic dish names in the menu. [adjusted]
  - `font-display: swap` (next/font default). `preload` is on for the fonts of the active locale only.
- `html { scroll-behavior: smooth; overflow: clip scroll; }`. `body { font-family: var(--font-body); background: var(--color-olive); color: var(--color-ink); -webkit-font-smoothing: antialiased; text-rendering: optimizelegibility; }` with classes `min-h-svh flex flex-col bg-cream text-ink font-body`. `::selection { background: olive; color: cream; }`. [css]
- Tailwind v4 `@theme` block (global stylesheet):
```css
@theme {
  --font-display: var(--font-fraunces), Fraunces, Georgia, serif;
  --font-body: var(--font-ubuntu), Ubuntu, sans-serif;
  --color-olive: #4C5C44;   --color-olive-dk: #323C31;  --color-olive-lt: #5F7255;
  --color-green: #108028;   --color-green-lt: #8FD6A8;
  --color-gold: #F8B010;    --color-gold-lt: #FFD266;
  --color-red: #E03828;
  --color-cream: #FCF8EC;   --color-parchment: #DCD4C4;
  --color-ink: #232B20;
  --ease-snap: cubic-bezier(0.2, 0.7, 0.3, 1);
  --ease-menu: cubic-bezier(0.83, 0, 0.17, 1);
  --ease-tabs: cubic-bezier(0.34, 1.15, 0.64, 1);
}
:root {
  --font-fraunces: Fraunces;  --font-ubuntu: Ubuntu;   /* next/font classes on <html> override these defaults */
  --font-aref: "Aref Ruqaa";  --font-cairo: Cairo;
}
:root[dir="rtl"] {
  --font-display: var(--font-aref), "Aref Ruqaa", "Segoe UI", Tahoma, sans-serif;
  --font-body: var(--font-cairo), Cairo, "Segoe UI", Tahoma, sans-serif;
}
```
- Images use `next/image` (default loader, quality 75, lazy loading, `decoding="async"`) except the hero images, which are preloaded.

## 2. Assets (by role)
| ID | Role | Ratio | Format | Fit | Fallback |
|---|---|---|---|---|---|
| ASSET_LOGO_MARK | Gold arch mark with the swirl (client logo, cropped), nav height 32px (`h-8`), also the map marker base. Same file on every theme | free | png with alpha, 540x500 (svg preferred) [todo: vector from client] | contain | text wordmark only |
| ASSET_LOGO_FOOTER | Full stacked logo (mark, cream wordmark "Anwal de Rome", flag stripe), centered in the footer, 120px high (client logo, cleaned) | free | png with alpha, 1083x951 (svg preferred) | contain | text wordmark in cream |
| ASSET_HERO_DESKTOP | Hero photo from sm up, shown at 1496 by 690 CSS px at 1536; subject: a table set with pizza, tajine and grilled chicken, or the dining room [todo: client photo] | 2:1 | webp, 2400x1200 | cover | solid olive-dk |
| ASSET_HERO_MOBILE | Hero photo below sm, same subject, portrait crop | 9:16 | webp, 1080x1920 | cover | solid olive-dk |
| ASSET_PATTERN | Seamless 240x240 geometric eight-point-star line tile in cream lines, used in story, plates and menu backgrounds (same motif as the printed menus) | 1:1 | svg or png | tile | none |
| ASSET_CHEF_PORTRAIT | House story portrait: the chef or owner at work, or the kitchen [todo: confirm subject] | 3:4 | webp, 1200x1600 | cover | solid parchment |
| ASSET_DISH_1 | Dish card photo 1: pizza Margarita | 3:4 | webp, 1200x1600 | cover | solid olive-dk |
| ASSET_DISH_2 | Dish card photo 2: pasta Bolognaise | 3:4 | webp, 1200x1600 | cover | solid olive-dk |
| ASSET_DISH_4 | Dish card photo 4: tajine de viande hachée | 3:4 | webp, 1200x1600 | cover | solid olive-dk |
| ASSET_DISH_3_VIDEO | Dish card video 3: pastilla de poulet being cut, 6s loop, muted | 3:4 | mp4 H.264, under 2 MB | cover | ASSET_DISH_3_POSTER |
| ASSET_DISH_3_POSTER | Poster for card 3 | 3:4 | webp, 1200x1600 | cover | solid olive-dk |
| ASSET_OVERLAY_MENU | Overlay image and shader texture for the Menu link: a spread of dishes | 3:4 | webp, 1024x1365 | cover | solid olive-dk |
| ASSET_OVERLAY_CHEF | Overlay image and shader texture for the Story link: the kitchen or the dining room | 3:4 | webp, 1024x1365 | cover | solid olive-dk |
| ASSET_OVERLAY_VISIT | Overlay image and shader texture for the Find us link: the storefront or the entrance | 3:4 | webp, 1024x1365 | cover | solid olive-dk |
| ASSET_TAB_MAROCAIN | Menu feature image, Moroccan tab (tajine, pastilla or couscous) | 21:8 | webp, 1600x610 | cover | `.tile` |
| ASSET_TAB_ITALIEN | Menu feature image, Italian tab (pizza or pasta) | 21:8 | webp, 1600x610 | cover | `.tile` |
| ASSET_TAB_GRILL | Menu feature image, grill and fast-food tab (brochettes or burger) | 21:8 | webp, 1600x610 | cover | `.tile` |
| ASSET_TAB_DOUCEURS | Menu feature image, sweets and drinks tab (crêpe, dessert or mojito) | 21:8 | webp, 1600x610 | cover | `.tile` |
| ASSET_MAP_BG | Map base of Guelmim, square, drawn at `opacity-50` [todo: map crop] | 1:1 | webp, 2048x2048 | cover | solid parchment |
| ASSET_MARKER | Marker image above the map dot, 120px: the gold mark on a round olive-dk badge | 1:1 | png with alpha, 240x240 | contain | dot only |

Icons are inline SVG with 1.2px strokes: map pin, arrow, Instagram, WhatsApp, mail, phone, star, Google "G", allergen leaf. Fonts load from `next/font/google` and need no files. The menu has 4 tabs, 19 groups and 97 items. Item rows carry no image, so there are no per-item image slots; each tab has one feature image (ASSET_TAB_*). Use the restaurant's own original photo files, not screenshots of its Instagram stories. [adjusted]

## 3. Tokens
- Colors [adjusted, sampled from the client logo and printed menus]. Role map: light sections and page `cream #FCF8EC` (logo cream); text `ink #232B20`; secondary light `parchment #DCD4C4` (menu paper); dark sections a gradient `olive #4C5C44` to `#3F4D38` (plates) and `olive #4C5C44` to `olive-dk #323C31` (visit); deepest `olive-dk #323C31`; buttons and accents `gold #F8B010` (logo gold), hover accent `gold-lt #FFD266`; dish card backs `green #108028` (logo flag green); map focus ring `green-lt #8FD6A8`; accent word and hover on light sections `red #E03828` (logo flag red, large text only); hover on olive surfaces `olive-lt #5F7255`.
- Contrast [computed]: cream on olive 6.8 to 1; cream on olive-dk 10.8 to 1; cream on green 4.8 to 1; olive on cream 6.8 to 1; ink on gold 7.8 to 1; gold on olive-dk 6.1 to 1; gold on olive 3.8 to 1 (large text only: prices, headings, 18.66px bold and up); red on cream 4.2 to 1 (large text only, 24px and up); gold on cream 1.8 to 1 is never used for text. Body text on dark sections uses cream at 85% opacity or more.
- Type roles, Latin (French, English) [adjusted to the soft serif display and sentence case]:
  - Eyebrow: Ubuntu 11px / 16.5px, weight 700, letter-spacing 1.1px, uppercase; gold on dark sections, olive on light.
  - Hero H1: Fraunces 900 (SOFT 100) 44px / 48px base, 56px / 60px from sm, 68px / 72px from lg; sentence case, letter-spacing -0.5px.
  - Section H2: 36px / 40px base, 44px / 48px from md, 56px / 60px from lg. Menu H2: 44px / 48px base, 56px / 60px from md, 68px / 72px from lg. Sentence case, letter-spacing -0.5px.
  - Menu overlay links: 36px / 40px base, 44px / 48px from sm, 52px / 56px from lg; labels are at most 12 characters, so the longest fits on one line at 1024px.
  - Group H3: Fraunces 700, 20px / 26px base, 24px / 30px from lg, sentence case, letter-spacing 0.
  - Item name: Ubuntu 700, 16px / 22px base, 17px / 24px from lg, sentence case. Secondary name and ingredients: body small (14px / 22.75px) at cream 60% on dark and olive 70% on light; the secondary Arabic name uses Cairo 500.
  - Body large: Ubuntu 400, 16px / 26px base, 18px / 29.25px from lg. Body small (item descriptions, card text): 14px / 22.75px.
  - Button: Ubuntu 700, 16px / 24px, uppercase, letter-spacing 0.8px.
  - Price: Ubuntu 900, 20px / 28px, `olive-dk` on light sections and `gold` on dark; currency unit "DH" 14px / 20px, weight 700. Prices are shown as whole numbers without leading zeros.
  - Count: Ubuntu 700, 11px / 16.5px, letter-spacing 1.1px, uppercase.
- Type roles, Arabic [adjusted]: display Aref Ruqaa 700 at the Latin size times 1.15 rounded to whole px, line-height 1.5 for H1 and 1.4 for H2 and links; body and UI Cairo 400/600/700 at 18px / 32px large and 15px / 26px small; letter-spacing 0 and no uppercase on every role; no outline text. Western digits (0 to 9) are used for prices in all three languages.
- Outline effect [adjusted]: `.text-stroke { -webkit-text-stroke: 1.5px currentColor; -webkit-text-fill-color: transparent; }`; `.display-fill { -webkit-text-stroke: 0; -webkit-text-fill-color: currentColor; }`; `.display-accent` is a filled word in `gold` on dark sections and `red` on light sections (large text only). Under `:root[dir="rtl"]` the `.text-stroke` rule is disabled and the outlined word becomes `.display-fill`, because stroked Arabic letters overlap at their joins.
- Radii: pill `9999px`; dish cards `28px` (inner `26px`); hero frame `16px` (below lg) and `28px` (lg); overlay image `24px` (`rounded-3xl`); contact cards `24px`; tile `8px`; story portrait arch top `9999px 9999px 28px 28px` (echoes the logo arch) [adjusted]; menu feature image `24px`.
- Shadows [adjusted, retinted]: card `0 24px 60px rgba(35,43,32,0.4)`; contact cards `0 30px 60px -30px rgba(0,0,0,0.55)`; map controls `0 10px 24px -12px rgba(0,0,0,0.6)`; map pill `0 18px 30px -18px rgba(0,0,0,0.6)`; menu item drop-shadow `drop-shadow(0 6px 14px rgba(35,43,32,0.18))`.
- Blur: language pill `backdrop-blur-sm`; menu panel `backdrop-blur-xs`; map controls `backdrop-blur-md`.
- z-index: card stack 50/40/30/20; menu panel `z-40`; overlay canvas `z-0` inside the panel and overlay content `z-10`; nav `z-60`; language switch `z-10`; map controls `z-20`.
- Easings: `ease-snap` for entrances and hover lifts; `ease-menu` for the menu; `ease-tabs` for the tab slide, the card release and the card flip (slight overshoot); Tailwind default `cubic-bezier(0.4,0,0.2,1)` for 150ms color transitions.
- Durations: 150ms color; 500ms nav and badge swap and text swap; 600ms card flip [new]; 650ms tabs and reveals [adjusted from 900ms]; 700ms hero frame, overlay images and scroll badge; 900ms ripple decay [new]; 1100ms menu.
- Grain overlay: `.grain` is a full-bleed SVG `feTurbulence` (baseFrequency .9, 2 octaves, alpha .35), `mix-blend-mode: multiply; opacity: .4`.

## 4. Layout and responsive
- Breakpoints (Tailwind v4 defaults): sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px. Dimensions below are CSS px.
- Content boxes: chef story `max-w-[1040px]`; dish cards and visit `max-w-[1280px]`; menu `max-w-[1200px]`; footer `max-w-[1440px]`. Horizontal padding `px-6` base and `lg:px-10` (menu `lg:px-12`). Section vertical padding `py-24 lg:py-32` unless stated. [adjusted]
- Position model: nav `fixed`; menu panel `fixed inset-0`; everything else in normal flow. Only the hero has a fixed height; every other section is as tall as its content plus padding, so no phase depends on a scroll offset. [derived]
- Section order, ids and themes (`data-slice-theme` drives the nav color): hero `#hero` dark; chef story `#chef` light; dish cards `#plates` dark; menu `#menu` light; visit `#visit` dark; footer dark.
- Hero: `section` with padding `p-2.5 sm:p-5`, inner frame `relative h-[calc(100svh-1.25rem)] sm:h-[calc(100svh-2.5rem)]`, radius `16px` below lg and `28px` from lg, `overflow-hidden`; the frame animates `transition-all duration-700 ease-snap`.
- Wave dividers sit between chef story and dish cards (cream above), dish cards and menu (`#3F4D38` above, mirrored wave in cream), menu and visit (cream above). Use `-mb-px` and `-mt-px` to avoid seams. [adjusted]
- Right-to-left rule: no physical `left`, `right`, `ml`, `mr`, `pl`, `pr` in markup. The only physical positioning kept is inside the map canvas, which stays left-to-right (`direction: ltr`) because a map does not mirror. [new]
- Responsive behavior: below lg the overlay image column is replaced by a backdrop (section 8); the dish card stack and its text stack vertically with the cards first; the tab row scrolls horizontally below sm (`overflow-x-auto snap-x`, hidden scrollbar) so four pills never overflow at 390px; the hero swaps ASSET_HERO_MOBILE for ASSET_HERO_DESKTOP at sm; menu items keep a 100px image below sm and 140px from sm.

## 5. Components
- **Top bar (`nav`)**: `fixed top-0 w-1/2 z-60`, `start-2 pt-7 sm:start-7 lg:pt-12`, `transition-[inset-inline-start,padding-top] duration-500 ease-snap`, `transform: translateZ(0)`. Inside: `ps-7 lg:px-12 flex items-center gap-6`. Hamburger button `w-10 h-10 -ms-2 rounded-full grid place-items-center hover:bg-current/5`, focus ring `ring-2 ring-current ring-offset-2`. Logo link `inline-flex items-center gap-2.5`: ASSET_LOGO_MARK `h-8 w-auto` followed by the live text wordmark "Anwal de Rome" in the display font at 20px / 24px, `transition-colors duration-150`. [adjusted] **Color follows the section behind it**: cream over dark sections, olive over light sections [confirmed]; the bar reads each section's `data-slice-theme` and flips the bar's `color` (150ms), which recolors the text wordmark; the gold mark is the same on both themes, so there is no logo cross-fade; the switch fires when a section boundary crosses the bar's vertical center, measured with an IntersectionObserver at runtime [estimated].
- **Language switch** (three items, order FR, EN, AR; the Arabic item reads "عربية"): `inline-flex rounded-full border border-cream/30 bg-cream/5 backdrop-blur-sm p-1`; items `px-3.5 py-1.5 rounded-full eyebrow`; active `bg-cream text-olive-dk`, inactive `text-cream/70 hover:text-cream`. It appears in the hero (`absolute top-5 end-3 sm:top-7 sm:end-7`, `scale-90 sm:scale-100`) and in the menu overlay (`absolute top-7 end-7 lg:top-12 lg:end-12`).
- **Primary pill button**: `inline-flex items-center gap-3 bg-gold text-ink px-7 py-3.5 rounded-full font-body font-bold text-base uppercase tracking-[0.05em] transition-all`; hover `-translate-y-0.5 gap-4`, background `cream` in the hero and `olive` with `text-cream` elsewhere; the arrow nudges `group-hover:translate-x-1 rtl:group-hover:-translate-x-1` (150ms) and is mirrored with `rtl:-scale-x-100`.
- **Eyebrow with dashes**: `eyebrow inline-flex items-center gap-3.5`, flanked by `h-px w-7 bg-current opacity-50` spans.
- **Wave divider**: `.wave-divider { width: 100%; line-height: 0 }`, svg height `clamp(36px, 5vw, 80px)`, `viewBox="0 0 1440 140" preserveAspectRatio="none"`, path `M0 0 C 240 110, 480 110, 720 60 C 960 10, 1200 10, 1440 80 L 1440 140 L 0 140 Z`, filled with `olive` over a 240x240 ASSET_PATTERN tile and a multiply `feTurbulence` noise rect at opacity 0.4. The wave is mirrored horizontally with `rtl:-scale-x-100`. [adjusted]
- **Scroll badge** (hero, bottom `end` corner): a 144px circle, a rotating ring of repeated text on a circular path (`spin-slow` 22s) and a down-arrow icon in the middle. In Arabic the ring text is hidden and only the ring line and icon show, because stretched letter spacing breaks Arabic joins. Hover: the whole badge `scale-105`, ring text turns white, icon `scale-110` (700ms). [adjusted]
- **Menu item** [adjusted]: `li` as `flex items-baseline justify-between gap-4`: a text block `flex-1` (item name in Ubuntu 700; below it, when present, the secondary-language name and the ingredients line in body small; an optional tag such as "Wednesdays") and the price block `shrink-0 text-end` (price Ubuntu 900 20px / 28px `olive-dk`, unit "DH" 14px / 20px), joined from sm by a dotted leader `border-b border-dotted border-olive/30` between name and price. Items have no photo.
- **Tile** [new]: `.tile { border-radius: 8px; background-color: #DCD4C4; background-image: url(ASSET_PATTERN); background-size: 120px; }`. It sits behind every tab feature image and stays visible when an image fails to load.
- **Allergen chip**: `inline-flex items-center gap-1.5 rounded-full bg-green/12 text-green px-2.5 py-1 eyebrow` with the allergen leaf icon. Rendered only for items that carry allergen data; none was supplied, so no chip appears at launch [todo: allergen data].
- **Tab pill**: `px-5 py-2.5 rounded-full border eyebrow shrink-0 snap-start transition-colors`; active `bg-gold text-ink border-gold`; inactive `border-olive/30 text-olive hover:border-gold hover:bg-gold/20`.
- **Dish card** [new structure]: a 3D flip container with `perspective: 1200px`; two faces with `backface-visibility: hidden`. Front: dish photo (or video) with a bottom gradient `from-olive-dk/70`. Back: `bg-green text-cream`, a map pin icon, REGION_NAME in the display font (24px / 30px) and REGION_LINE in body small (at most 14 words). Radius `28px`, shadow from section 3.
- **Reveal helper**: `.reveal { opacity: 0; transform: translateY(14px); transition: opacity .65s var(--ease-snap), transform .65s var(--ease-snap); animation: reveal-fallback 10ms 1.4s forwards }`, `.reveal.vis { opacity: 1; transform: none; animation: none }`, delay classes `.d1 80ms`, `.d2 160ms`, `.d3 240ms`. An IntersectionObserver adds `.vis` once with threshold 0.15 and unobserves after the first hit. [adjusted]
- **Offer pill** [new]: `rounded-2xl bg-olive-dk text-cream px-5 py-4 flex items-center gap-4`; the price is Ubuntu 900 32px / 36px `gold` with "DH" at 14px / 20px, and the label is body large in cream. Used once, under the grilled chicken group: 299 DH for 3 whole grilled chickens.

## 6. Sections, top to bottom
1. **Hero (`#hero`, dark).** Frame from section 4 with the hero image (`object-cover`), a diagonal overlay `linear-gradient(135deg, rgba(35,43,32,.78) 0%, rgba(35,43,32,.5) 38%, rgba(35,43,32,.35) 100%)` plus `bg-linear-to-tr from-black/80 via-transparent to-transparent`, and `.grain`. Content block `absolute inset-x-0 bottom-0 px-6 pb-10 lg:px-16 lg:pb-16 text-cream`. In reading order: a rating row (Google "G", five stars, a value and a count that cross-fade every 3000ms between two text states, 500ms), rendered only when `content.hero.rating` exists and skipped otherwise [todo: no rating supplied; the delays in section 7 stay as listed]; H1 on two lines, first line `.text-stroke` and second line `.display-fill`, around 18 characters per line; a body paragraph of 22 to 28 words in body large at cream 90%; a primary pill button pointing to `#menu`. Language switch top `end`, scroll badge bottom `end`. All blocks use the hero entrance (section 7).
2. **Chef story (`#chef`, light).** `py-24 lg:py-32`, background cream with ASSET_PATTERN at 6% opacity. Wave divider below. Inside the 1040px box: from lg a two-column grid `lg:grid-cols-[360px_1fr] gap-16 items-center`; below lg a single column with the portrait first (`max-w-[320px]`, centered). Portrait: ASSET_CHEF_PORTRAIT, `aspect-3/4`, arch-top radius `9999px 9999px 28px 28px` (echoes the logo arch), card shadow. [new] The copy tells the house story (two kitchens, one table) and names no chef until one is supplied [todo: CHEF_NAME and portrait subject]. Text column: eyebrow with dashes; H2 on two lines (`.text-stroke` then `.display-fill`); two paragraphs of 45 to 60 words each in body large; a signature line in the display font at 24px / 30px. Every block has `.reveal` with delays `.d1` to `.d3`.
3. **Dish cards (`#plates`, dark).** Background gradient from section 3 with `.grain` and ASSET_PATTERN at 8% opacity. Header: eyebrow, H2 on two lines. Body: `flex flex-col lg:flex-row-reverse gap-12 lg:gap-20 items-center`, cards first in the DOM so the stack sits on the inline-end side in both directions. Card stack: a box `relative w-[min(78vw,340px)] aspect-3/4` with four cards at z 50/40/30/20; the top card sharp with a bright `border-cream/70`, the others `blur(1px)` with `border-cream/20`, each lower card offset by `translate(14px, 12px)` rotated `2deg` per level (mirrored in RTL). Card 3 is a looping muted video (ASSET_DISH_3_VIDEO) with ASSET_DISH_3_POSTER as its poster. Text column: counter ("01 / 04"), the dish name (H3), a description of 20 to 30 words that re-runs `gallery-text-in` on each change, two arrow buttons, a drag hint ("DRAG_HINT") and a flip hint ("FLIP_HINT") with the `scroll-nudge` arrow. [adjusted]
4. **Menu (`#menu`, light).** `py-24 lg:py-32`, cream with ASSET_PATTERN at 5%. Header: eyebrow, H2 (menu size) on two lines, a one-sentence intro. Tab row of four pills (Moroccan, Italian, Grill and fast food, Sweets and drinks; labels in the copy deck), then a panel viewport with a horizontal track of four panels. Each panel opens with one feature image card (`aspect-[21/8]`, radius 24px, `.tile` behind it: ASSET_TAB_MAROCAIN, ASSET_TAB_ITALIEN, ASSET_TAB_GRILL, ASSET_TAB_DOUCEURS), then its groups in `grid gap-x-12 gap-y-10 lg:grid-cols-2`; a group is an H3, a two-digit item count and its list, with no fixed number of items per group. All groups and items are in "Menu data" below (19 groups, 97 items, groups of 3 to 10). The wrapper height animates when the tab changes; the tallest panel (Sweets and drinks, 35 items) sets the maximum, so no inner scroll box is needed. A note line below the viewport (NOTE_PRICES, one sentence). [adjusted]
5. **Visit (`#visit`, dark).** Gradient from section 3, `.grain`, wave divider above. Grid `lg:grid-cols-[1.4fr_1fr] gap-6 lg:gap-8`. Map card (24px radius, `aspect-4/3 lg:aspect-auto lg:min-h-[520px]`): ASSET_MAP_BG at 50% opacity, street labels in the display font at 11px to 14px, a marker (ASSET_MARKER above a gold dot with the `map-pulse` ring in `gold`), zoom controls `absolute top-3 end-3` (`z-20`, `backdrop-blur-md`, pill shape), and an address pill `absolute bottom-3 start-3`; drag to pan, wheel and pinch to zoom, keyboard arrows and +/- work. Info card (24px radius, `bg-cream/10 border border-cream/15`): address (visible below lg only), a hours block of five lines (HOURS_LINE_1 to HOURS_LINE_5), phone, email, and a "follow" row with Instagram and WhatsApp icon links. The orders line of the source is removed. [adjusted] Content [todo: address, phone, email, hours, WhatsApp number and map street labels were not supplied; the Instagram handle is `anwal_de_rome`, taken from the menu screens, confirm it].
6. **Footer (dark `olive-dk`).** Centered ASSET_LOGO_FOOTER, a nav row (Menu, Story, Find us, Privacy, Terms), a copyright line (FOOTER_COPYRIGHT) and a small credit link. `py-12`, top border `border-cream/10`.
7. **Menu overlay (outside the flow, `fixed`).** Specified in section 8.

### Copy deck
Final unless tagged [todo]. French is the source text; English and Arabic follow it. Where only French is given, translate it into English and Arabic keeping the same length limits and the dish names exactly as printed on the menu; have a native Arabic speaker review the Arabic before launch [todo].
- **Brand and title.** HEADER_BRAND "Anwal de Rome". Page title FR "Anwal de Rome | Cuisine italienne et marocaine à Guelmim"; EN "Anwal de Rome | Italian and Moroccan kitchen in Guelmim"; AR "أنوال دي روم | مطبخ إيطالي ومغربي في كلميم".
- **Hero.** FR: H1 line 1 "Rome et le Maroc", line 2 "à la même table"; paragraph "Pizzas, pâtes et gratins, tajines et pastilla, brochettes et poulet grillé : à Guelmim, Anwal de Rome réunit deux cuisines généreuses sous un même toit." (24 words); button "Voir la carte"; badge ring text "Découvrir · ". EN: "Rome meets Morocco" / "at one table"; "Pizza, pasta and gratins, tagine and pastilla, brochettes and grilled chicken: in Guelmim, Anwal de Rome brings two generous kitchens together under one roof." (24 words); "See the menu"; "Discover · ". AR: "روما والمغرب" / "على مائدة واحدة"; "بيتزا ومعكرونة وغراتان، طاجين وبسطيلة، مشاوي ودجاج مشوي: في كلميم يجمع أنوال دي روم مطبخين سخيّين تحت سقف واحد." (19 words, Arabic range 18 to 24 [adjusted]); "اكتشف القائمة"; no ring text.
- **House story.** Eyebrow FR "Notre histoire", EN "Our story", AR "حكايتنا". H2 FR line 1 "Deux cuisines,", line 2 "une seule table"; EN "Two kitchens," / "one table"; AR "مطبخان،" / "ومائدة واحدة". Paragraph 1 FR (47 words): "À Guelmim, Anwal de Rome rassemble deux traditions que tout le monde aime : la cuisine italienne, avec ses pizzas, ses pâtes et ses gratins, et la cuisine marocaine, avec ses soupes, ses tajines, ses pastillas et son couscous. Ici, on partage les deux sur la même table." Paragraph 2 FR (45 words): "La carte va de la grillade au fast-food : brochettes et poulet grillé pour les grandes faims, tacos, burgers et sandwichs pour les envies rapides, puis salades, jus frais, mojitos et desserts pour finir en douceur. Chacun y compose son repas, seul, en famille ou entre amis, à son rythme." Signature line FR and EN "Bon appétit", AR "بالهناء والشفاء". [todo: replace with the owner's own words and a chef name when available]
- **Dish cards** (section 6.3; counter "01 / 04"). DRAG_HINT FR "Faites glisser", EN "Drag", AR "اسحب"; FLIP_HINT FR "Touchez pour voir l'origine", EN "Tap to see where it comes from", AR "المس لمعرفة الأصل". Plates eyebrow FR "Nos plats phares", EN "House favourites", AR "أطباقنا المميزة"; H2 FR "Quatre plats," / "quatre origines", EN "Four dishes," / "four origins", AR "أربعة أطباق" / "وأربعة أصول".
  1. DISH_NAME "Pizza Margarita" (ASSET_DISH_1); DISH_DESCRIPTION (25 words) "Mozzarella fondante, sauce tomate et basilic sur une pâte généreuse : la recette la plus simple de la carte, et l'une des plus belles à partager."; REGION_NAME "Naples, Campanie"; REGION_LINE "Mozzarella, tomate, basilic : la reine des pizzas est née ici."
  2. "Pâtes Bolognaise" (ASSET_DISH_2); (25 words) "Penne ou spaghetti nappés d'un ragù de viande mijoté longuement, servis bien chauds et parfumés : un classique de la table italienne que l'on partage volontiers."; "Bologne, Émilie-Romagne"; "Le ragù mijoté lentement est né à Bologne."
  3. "Pastilla de poulet" (video card, ASSET_DISH_3_VIDEO and ASSET_DISH_3_POSTER); (23 words) "Une fine pâte croustillante enveloppe un poulet tendre et parfumé, avec une touche sucrée-salée : le grand plat de fête de la cuisine marocaine."; "Fès, Maroc"; "Feuilletée et sucrée-salée, un classique de la cuisine fassie."
  4. "Tajine de viande hachée" (ASSET_DISH_4); (27 words) "De la viande hachée mijotée lentement avec des épices dans le plat en terre cuite qui donne son nom au tajine : un repas simple, chaud et généreux."; "Maroc"; "Il porte le nom du plat en terre cuite où il mijote."
- **Menu header.** H2 FR "La carte" / "d'Anwal", EN "The Anwal" / "menu", AR "قائمة" / "أنوال". Intro FR "De Rome au Maroc, toute la carte d'Anwal en un seul endroit.", EN "From Rome to Morocco, the whole Anwal menu in one place.", AR "من روما إلى المغرب، قائمة أنوال كاملة في مكان واحد.". Tabs FR "Marocain", "Italien", "Grill et fast-food", "Douceurs et boissons"; EN "Moroccan", "Italian", "Grill and fast food", "Sweets and drinks"; AR "مغربي", "إيطالي", "مشاوي ووجبات سريعة", "حلويات ومشروبات". NOTE_PRICES FR "Prix en dirhams marocains (DH).", EN "Prices in Moroccan dirhams (DH).", AR "الأسعار بالدرهم المغربي."
- **Overlay.** NAV_LABEL FR and EN "Navigation", AR "التنقل". Links FR "Carte", "Histoire", "Nous trouver"; EN "Menu", "Story", "Find us"; AR "القائمة", "حكايتنا", "عنواننا". Captions FR "La carte complète", "Notre histoire", "Venez nous voir"; EN "The full menu", "Our story", "Come and visit"; AR "القائمة كاملة", "حكايتنا", "زورونا".
- **Visit and footer.** Address, phone, email, HOURS_LINE_1 to HOURS_LINE_5, WhatsApp [todo]. Instagram link to the `anwal_de_rome` profile. FOOTER_COPYRIGHT "© 2026 Anwal de Rome" in all languages. Footer nav FR "Carte", "Histoire", "Nous trouver", "Confidentialité", "Conditions"; EN "Menu", "Story", "Find us", "Privacy", "Terms"; AR "القائمة", "حكايتنا", "عنواننا", "الخصوصية", "الشروط". Privacy and terms page text and the credit link [todo].

### Menu data
Prices are in DH, whole numbers. Arabic names are from the printed menu where shown; a missing Arabic name is [todo: AR label]. Counts per group are the two-digit header counts.
**Tab 1, Moroccan (22 items, plus one offer).**
- Soupes / شوربة (04): Soupe marocaine (حريرة مغربية) 15; Soupe de poisson (شوربة سمك) 28; Briouat (بريوات) 6; Cigar (سيكار) 6.
- Entrées marocaines traditionnelles / مقلات مغربية بلدية (05): Zaalouk (زعلوك) 10; Taktouka (تكتوكة) 10; Légumes à la chermoula (خضروات مشرملة) 10; Potiron confit (قرعة معسلة) 10; Olives à la chermoula (زيتون مشرمل) 10.
- Plats à la marocaine / أطباق مغربية (10): Viande aux petits pois ou aux pruneaux (لحم بالجلبنة أو برقوق) 60; Tajine de viande hachée (طاجين كفتة) 65; Pastilla de poulet (بسطيلة دجاج) 55; Pastilla de poisson (بسطيلة الحوت) 65; Rfissa, tag "chaque mercredi" (رفيسة كل يوم أربعاء) 55; Kabsa à la viande (كبسة باللحم) 70; Kabsa au poulet (كبسة بالدجاج) 48; Seffa medfouna (سفة مدفونة) 48; Couscous au poulet (كسكس بالدجاج) 48; Couscous à la viande (كسكس باللحم) 65.
- Poulet grillé / دجاج بالدغميرة (03): Quart de poulet (ربع دجاجة) 40; Demi-poulet (نصف دجاجة) 65; Poulet entier (دجاجة كاملة) 130. Offer pill: 299 DH, 3 poulets entiers (3 دجاجات بالدغميرة).
**Tab 2, Italian (18 items).**
- Pizzas (07): Margarita, mozzarella, tomate, basilic 35; 4 Saisons, poulet, boeuf, sépia, thon 65; Végétarienne, sauce tomate, mozzarella, poivron, aubergine, courgette 45; Fruits de mer, crevettes, sépia, mozzarella, tomate 65; Au poulet, poulet, mozzarella, tomate, olive 55; Au thon, filets de thon, mozzarella, tomate, olive 60; Portofino, viande hachée, mozzarella, tomate, olive, champignons 60.
- Pâtes, penne et spaghetti (04): Bolognaise 65; Poulet aux champignons 55; Napolitaine 40; Fruits de mer 80.
- Gratins (04): Poulet 45; Bolognaise 55; Pasticcio poulet 35; Fruits de mer 80.
- Plats (03): Émincé de poulet 80; Cordon bleu 70; Poulet parmigiana 65.
**Tab 3, Grill and fast food (22 items).**
- Brochettes (04): Filet de boeuf 90; Dinde 55; Viande hachée 70; Mixte 80.
- Tacos (03): Poulet 35; Viande hachée 40; Mixte 45.
- Burgers (04): Cheese burger 35; Double burger 50; Chicken burger 30; Egg burger 38 [todo: confirm the four burger prices, the last digit is cut off in the screenshot].
- Sandwichs (04): Poulet 30; Viande hachée 35; Mixte 40; Anwal 60.
- Salades / سلطة (07): Salade marocaine (سلطة مغربية) 20; Salade mexicaine (سلطة مكسيكية) 25; Salade niçoise (سلطة نيصواز) 30; Salade Anwal (سلطة أنوال) 70; Salade pasta (سلطة باستا) 20; Salade César (سلطة سيزار) 55; Salade avocat crevettes (سلطة أفوكا كروفيت) 60.
**Tab 4, Sweets and drinks (35 items).**
- Desserts (07): Panacota 24; Tiramisu 24; Crème caramel 24; Salade de fruits 28; Cheesecake 28; Mousse au chocolat 24; San Sebastian 38.
- Crêpes (03): Nutella 23; Nutella banane 25; Aux fruits 25.
- Pancakes (03): Nutella 23; Banane 25; Aux fruits 25.
- Jus frais (10): Orange 23; Carotte 16; Betterave 16; Pomme 16; Panaché 28; Mangue 28; Mangue ananas 34; Ananas 30; Avocat 23; Banane 16.
- Mojitos, "Mojito selection" (08): Anwal Tropical 38; Mojito Strawberry 33; Pina Colada 30; Strawberry Mojito 30; Classic Mojito 28; Blue Mojito 28; Kiwi Mojito 33; Royal Cocktail 40.
- Milkshakes (04): Oreo 30; Fraise 30; Vanille 30; Chocolat 30.
Arabic labels for the groups other than those given above (Brochettes, Plats, Pâtes, Gratins, Pizzas, Tacos, Burgers, Sandwichs, Crêpes, Pancakes, Jus frais, Mojitos, Milkshakes, Desserts) and for items without a printed Arabic name [todo: AR labels].


## 7. Motion
Keyframes (copied from the motion source; the unused ones are dropped, one RTL variant is added):
```css
@keyframes reveal-fallback { 100% { opacity: 1; transform: none; } }
@keyframes spin-slow    { 100% { transform: rotate(360deg) } }
@keyframes map-pulse    { 0% { opacity:.7; transform: scale(.65) } 70%,100% { opacity:0; transform: scale(2.6) } }
@keyframes fadeInUp     { 0% { opacity:0; transform: translateY(30px) } 100% { opacity:1; transform: translateY(0) } }
@keyframes scroll-nudge { 0%,100% { transform: translate(0) } 50% { transform: translate(7px) } }
@keyframes scroll-nudge-rtl { 0%,100% { transform: translate(0) } 50% { transform: translate(-7px) } }   /* [new] used when dir=rtl */
@keyframes gallery-text-in { 0% { opacity:0; transform: translateY(8px) } 100% { opacity:1; transform: translateY(0) } }
```
Usages:
```css
.spin-slow      { animation: spin-slow 22s linear infinite; }                       /* scroll badge ring */
.map-pulse      { animation: map-pulse 2.4s cubic-bezier(0,0,0.2,1) infinite; }     /* map marker halo */
.scroll-nudge   { animation: scroll-nudge 1.3s ease-in-out infinite; }              /* hint arrows */
:root[dir="rtl"] .scroll-nudge { animation-name: scroll-nudge-rtl; }
.hero-in        { animation: fadeInUp 700ms var(--ease-snap) both; }                /* hero entrance, delay set per element */
.gallery-text-in{ animation: gallery-text-in 500ms var(--ease-snap) both; }         /* once per card change */
```

Page timeline. No phase is scrubbed by scroll position, so the page height does not enter any value below; triggers fire on load, on entering view, or on user input. [derived]
| Phase | Start | End | Easing | What changes |
|---|---|---|---|---|
| Hero entrance, rating row [new] | page load, 0ms | 700ms | ease-snap | `fadeInUp` 30px rise and fade |
| Hero entrance, H1 line 1 [new] | 80ms | 780ms | ease-snap | same |
| Hero entrance, H1 line 2 [new] | 160ms | 860ms | ease-snap | same |
| Hero entrance, paragraph [new] | 240ms | 940ms | ease-snap | same |
| Hero entrance, button and badge [new] | 320ms | 1020ms | ease-snap | same |
| Rating text loop | 3000ms | 3500ms | default | cross-fade between two text states; repeats every 3000ms |
| Reveal blocks (chef story, plates header and text, menu header, visit cards) [adjusted] | block enters view | +650ms | ease-snap | opacity 0 to 1, 14px rise; observer threshold 0.15; delays 0 / 80 / 160 / 240ms |
| Menu overlay open | hamburger click | +1100ms | ease-menu | clip-path falls, content un-tilts, page behind tilts away |
| Menu overlay close | hamburger or Escape | +1100ms | ease-menu | reverse of open |
| Overlay image mix | link hover, focus or touch | +700ms | ease-snap | layer weights crossfade (shader or DOM stack) |
| Overlay ripple [new] | link hover, focus or touch | +900ms | ease-out | ripple amplitude decays to 0 |
| Tab slide | tab click | +650ms | ease-tabs | track translates, wrapper height animates |
| Card release | pointer release past threshold | +500ms | ease-tabs | top card slides to the back of the stack; next card goes from blur 1px to 0 over 500ms |
| Card flip [new] | tap on top card | +600ms | ease-tabs | `rotateY` 0 to 180deg |
| Nav theme flip | section boundary crosses bar center | 150ms color | default | bar color changes and the text wordmark recolors (the gold mark stays) |
| Ambient loops | continuous | continuous | see usages | badge ring spin, map pulse, hint arrow nudge |

Delay stagger: reveal delays 0 / 80 / 160 / 240ms. Menu overlay entrances have no stagger: all links and contact items enter with the panel (`transition-delay: 0ms`).

**Signature technique, in full.** The overlay is one `fixed inset-0 z-40` panel whose visible area is a polygon driven by one registered custom property.
```css
@property --p { syntax: "<number>"; inherits: false; initial-value: 0 }
.menu-panel {
  --p: 0;
  transition: --p 1100ms var(--ease-menu);
  clip-path: polygon(0 0, 100% 0,
    100% calc(min(1, var(--p) * 1.3) * 100%),
    0    calc(max(0, (var(--p) - 0.3) / 0.7) * 100%));
}
.menu-panel[data-open="true"] { --p: 1; }
:root[dir="rtl"] .menu-panel {
  clip-path: polygon(0 0, 100% 0,
    100% calc(max(0, (var(--p) - 0.3) / 0.7) * 100%),
    0    calc(min(1, var(--p) * 1.3) * 100%));
}
```
The inline-end edge leads by 0.3 of the progress, so the falling edge is oblique (the lead is mirrored in RTL). Fallback for engines without `@property`: transition `clip-path` directly between `polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)` and `polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)` over 1100ms with `ease-menu` (a straight edge). Three things move together on the same 1100ms `ease-menu` clock:
1. Panel content wrapper (`origin-bottom-left` in LTR, `origin-bottom-right` in RTL): closed `opacity-25 -translate-x-24 -translate-y-24 scale-[1.5] -rotate-[15deg]` (RTL: `translate-x-24 -translate-y-24 scale-[1.5] rotate-[15deg]`), open identity.
2. Page behind the panel (wrapper around hero to footer, excluding nav and panel): `origin-top-right`, open `rotate(6deg) scale(0.92) translate(2rem,-1rem)` and opacity 0.6; RTL uses `origin-top-left` and `rotate(-6deg) scale(0.92) translate(-2rem,-1rem)`.
3. The overlay image plane (section 8) is revealed by the clip-path; its first frame is drawn before the open starts so no texture upload happens during the animation.

## 8. Interactions and states
- **Menu open and close.** The hamburger toggles `aria-expanded` and the panel's `data-open`. Escape closes. When closed the panel is `inert` and `aria-hidden`. On open, focus moves to the first link; on close it returns to the hamburger [new]. Panel classes: `fixed inset-0 z-40 bg-linear-to-b from-olive/95 to-olive-dk/95 backdrop-blur-xs text-cream`.
  - Layout: `flex-1 flex flex-col lg:grid lg:grid-cols-2 gap-0 lg:gap-16 px-8 lg:px-12 pt-[120px] lg:pt-28 pb-8 lg:pb-24 overflow-y-auto`.
  - Left column, lg only: `relative h-full max-h-[500px] aspect-3/4 rounded-3xl overflow-hidden border border-cream/10` holding the image stage (below). Each of the three layers has a bottom gradient `from-olive-dk/85`, `.grain`, and an eyebrow caption at `bottom-7 start-7`.
  - Right column: eyebrow NAV_LABEL (with dash, `text-cream/45`); three big links in the display font, `gap-2`: Menu (`#menu`), Story (`#chef`), Find us (`#visit`); then two lists, "Contact" (Instagram, WhatsApp, Email; icons only below sm) and "Find us" (address, phone, hours in 5 lines), labels `text-cream/40`, values `text-cream/55 lg:hover:text-cream`. Bottom strip `border-t border-cream/10 px-7 lg:px-12 py-5` with FOOTER_COPYRIGHT and a small credit link.
  - Hover or focus on a big link: the image stage switches to the matching layer and the word turns `gold`. Keyboard focus mirrors hover and adds `underline underline-offset-8 decoration-2`. Click closes the menu and smooth-scrolls to the link's anchor.
- **Image stage (WebGL accent) [new].** One canvas, one `Triangle` mesh in `ogl`, one `Program`, three textures (ASSET_OVERLAY_MENU, ASSET_OVERLAY_CHEF, ASSET_OVERLAY_VISIT).
  - Placement: from lg the canvas fills the left column box. Below lg the same canvas is `absolute inset-0 z-0` behind the panel content with a `bg-olive-dk/70` layer above it, as a dimmed backdrop; the panel content sits at `z-10`.
  - Renderer: `new Renderer({ canvas, alpha: false, antialias: false, powerPreference: "low-power", dpr })`. Textures: `generateMipmaps: false`, `minFilter: gl.LINEAR`, `wrapS` and `wrapT` `gl.CLAMP_TO_EDGE`.
  - Uniforms: `uTex0`, `uTex1`, `uTex2`; `uMix` (vec3 weights summing to 1); `uScale` (vec2 cover-fit: `x = min(1, planeAspect / 0.75)`, `y = min(1, 0.75 / planeAspect)`); `uPlane` (vec2 canvas size in px); `uOrigin` (vec2 ripple origin in uv); `uT` (seconds since the trigger); `uAmp` (ripple amplitude).
  - Fragment shader:
```glsl
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex0, uTex1, uTex2;
uniform vec3 uMix; uniform vec2 uScale, uPlane, uOrigin; uniform float uT, uAmp;
void main() {
  vec2 uv = (vUv - 0.5) * uScale + 0.5;
  vec2 p = (vUv - uOrigin) * vec2(uPlane.x / uPlane.y, 1.0);
  float d = length(p);
  float ring = sin(d * 28.0 - uT * 9.0) * exp(-d * 3.0) * uAmp;
  uv += normalize(p + 1e-5) * ring;
  vec3 c = texture2D(uTex0, uv).rgb * uMix.x
         + texture2D(uTex1, uv).rgb * uMix.y
         + texture2D(uTex2, uv).rgb * uMix.z;
  gl_FragColor = vec4(c, 1.0);
}
```
  - Amplitude: `uAmp = A * (1 - clamp(uT / 0.9, 0.0, 1.0))^2` with `A = 0.018` from lg and `A = 0.012` below lg. Origin: the pointer position on desktop (uv of the link's image-facing edge when triggered by keyboard focus: the plane center); the touch point on phones.
  - Mix: weights tween over 700ms with the `ease-snap` curve; only the target layer reaches 1.
  - Render on demand: a frame is drawn only while a mix tween or the ripple is running, plus one frame on open and one on resize. No continuous loop runs while the menu is idle or closed.
  - Reveal: the DOM image stack (three layers, active `opacity-100 scale-100 rotate-0`, inactive `opacity-0 scale-[1.15] rotate-[6deg]`, `transition-all duration-700 ease-snap`) is the default render from lg. After the first successful shader frame the canvas fades in over 300ms and the DOM layers become `visibility:hidden`. Below lg the fallback is the plain panel gradient with no image.
- **Menu tabs.** Pills in a `tablist`; the panels in a `tabpanel` track. Active `bg-gold text-ink border-gold`; inactive per section 5. Switching slides the track over 650ms with `ease-tabs`: moving to a later tab moves content toward the inline-start side (left in LTR, right in RTL), moving back reverses it [confirmed]. The track is `.menu-track { --i: 0; --dir: 1; transform: translateX(calc(var(--i) * -100% * var(--dir))) }`; `--i` is set inline to the active tab index (0 to 3) and `:root[dir="rtl"] .menu-track { --dir: -1 }`. The wrapper height animates to the new panel's height over 650ms. Arrow keys move between tabs (mirrored in RTL), with a roving tabindex.
- **Dish card stack.** The top card is dragged with mouse or touch [confirmed]. Release past a threshold of 25% of the card width, or a flick faster than 0.5 px per ms, slides the card straight to the back of the stack over 500ms with `ease-tabs`; below the threshold it snaps back over 300ms. The next card becomes sharp (blur 1px to 0 over 500ms) and gets the bright border; the description and counter update and the description re-runs `gallery-text-in`. The arrow buttons do the same programmatically. If the card landing on top is the video it plays (muted, looping); the others pause.
- **Dish card flip [new].** A tap on the top card (pointer travel under 6px and duration under 300ms) flips it 180 degrees over 600ms with `ease-tabs` to show the back face. Another tap flips it back. A card that moves to the back of the stack resets to its front face. The top card has `role="button"`, `tabindex="0"` and `aria-pressed`; Enter and Space flip it.
- **Hero scroll badge** hover: whole badge `scale-105`, ring text turns white, icon `scale-110` (700ms).
- **Buttons**: section 5. **Map**: drag to pan, wheel and pinch to zoom, buttons, keyboard.
- **Language links** go to `/fr`, `/en`, `/ar` and keep the current hash; the current language stays highlighted.

## 9. Responsive, reduced motion, performance
- Mobile and tablet: as in section 4. Below lg there is no side image in the menu overlay (the dimmed backdrop replaces it); below sm the hero uses the portrait image.
- `prefers-reduced-motion: reduce`: hide `.map-pulse`; disable `scroll-nudge`, the badge ring rotation, the reveal translate, the hero entrance rise, the menu content rotation and the tab overshoot (use opacity fades with `ease-snap`); the card flip becomes a 200ms cross-fade; the shader ripple amplitude is 0 and the layer mix crossfades over 300ms.
- Loading policy: images `loading="lazy"` except the hero images, which are preloaded; the three overlay images and the `ogl` chunk start loading on the first `pointerenter`, `focus` or `touchstart` of the hamburger (or 2 seconds after `load` on non-touch devices); card video `preload="metadata"`; grain and pattern layers are `pointer-events: none`.
- Pixel-ratio caps: canvas `dpr = min(devicePixelRatio, 1.5)` from lg and `min(devicePixelRatio, 1.25)` below lg.
- Frame-time fallback: while frames are being drawn, if the mean frame time over 30 consecutive frames exceeds 24ms, set `dpr` to 1; if the next 30 frames still exceed 24ms, stop the shader and use the fallback render (DOM stack from lg, plain gradient below).
- Dependency fallbacks: no WebGL, a failed `ogl` import, a `webglcontextlost` event or a failed texture load all switch to the fallback render; `.reveal` self-heals with `reveal-fallback` after 1.4s if JS or the observer fails; if `@property` is unsupported the straight-edge clip-path transition is used.
- Combined budget: the initial route ships no WebGL code; the shader costs 1 draw call and 3 textures of 1024x1365 (each under 180 KB); `will-change` is not set on any element; at most one canvas exists at a time.

## 10. Acceptance checklist
- [ ] `/`, `/fr`, `/en` and `/ar` load; `/` redirects to `/fr`; `<html lang>` and `dir` match each route.
- [ ] On `/ar` the page mirrors: nav at the top right, overlay tilt and clip-path lead mirrored, tab slide direction reversed, card stack on the left, no physical left or right classes in markup (map canvas excepted).
- [ ] On `/ar` no text is uppercase, no letter-spacing is applied, no outline text appears, and the scroll badge shows no ring text.
- [ ] Latin pages render Fraunces and Ubuntu; `/ar` renders Aref Ruqaa and Cairo; on `/fr` and `/en` the only extra font file is the Arabic subset of Cairo 500 and 700 for secondary dish names (not preloaded); no other font file is requested.
- [ ] The hero entrance plays in the order and timing of section 7 and shows no flash of unstyled content.
- [ ] The nav color flips at each section boundary (dark sections cream, light sections olive) and the gold logo mark stays visible on both.
- [ ] The menu overlay opens in 1100ms with an oblique falling edge, the content un-tilts, the page behind tilts away toward the top inline-end corner, and Escape closes it.
- [ ] Menu overlay [new] shader: hovering or focusing a link crossfades the image over 700ms and sends one ripple that dies out in 900ms; with the menu idle no frame is drawn.
- [ ] Below lg the shader appears as a dimmed backdrop behind the links; at 390px width no horizontal overflow occurs and links stay readable.
- [ ] With WebGL disabled, the DOM image stack works from lg and the panel shows a plain gradient below lg; no console error appears.
- [ ] The longest overlay link label fits on one line at 1024px in every language.
- [ ] Menu: four tabs; the tab row scrolls horizontally at 390px without page overflow; each tab slides over 650ms with a slight overshoot; panel height animates.
- [ ] Menu prices [new]: every item shows a right-aligned price in Ubuntu 900 (Cairo on `/ar`) with Western digits; at 390px the price never wraps under the description.
- [ ] Tile [new] shows behind each tab feature image and remains visible when an image fails to load.
- [ ] Chef portrait [new]: 3:4 at lg beside the text, centered at `max-w-[320px]` and above the text below lg.
- [ ] Dish cards: drag past 25% of the width sends the top card to the back; below the threshold it snaps back.
- [ ] Dish flip [new]: a tap flips the top card in 600ms and shows REGION_NAME and REGION_LINE; a card moved to the back resets to its front; Enter and Space flip it.
- [ ] Reduced motion: no overlay rotation, no ripple, no hero rise, flip is a cross-fade.
- [ ] The map pans, zooms and answers the keyboard; controls sit at the top inline-end corner and mirror in `/ar`.
- [ ] Only native scroll is used; no smooth-scroll or animation library is in the dependency list.
- [ ] Menu data [new]: 4 tabs, 19 groups and 97 items with the prices in "Menu data"; no price is shown with a leading zero; the 299 DH offer pill appears once under the grilled chicken group; the Rfissa item shows its "Wednesdays" tag.
- [ ] Bilingual names [new]: on `/fr` and `/en` an item shows its Arabic name as a secondary line when one exists; on `/ar` the Arabic name is primary and the French name is secondary.
- [ ] No [todo] value reaches production: address, phone, email, hours, WhatsApp, rating, chef name, burger prices, Arabic review and legal pages are resolved or their blocks hidden.
- [ ] Brand check: the logo mark and wordmark match the client logo (gold arch mark, cream wordmark, flag stripe) and the palette matches section 3 within a visual check against the printed menus.
- [ ] Originality: at the hero and one scroll screen, a person who knows any source site would not mistake this for it.

## 11. Reskin applied
| Category | Original | New | Where it is used (sections) |
|---|---|---|---|
| Brand name | unnamed sample brand | Anwal de Rome, Guelmim | 0, 6, copy deck |
| Logo | light, dark and footer roles | gold mark ASSET_LOGO_MARK plus live text wordmark in the nav; stacked cream logo in the footer | 2, 5, 6.6 |
| Palette | tomato, basil, sun, cream, ink | olive, green, gold, cream, parchment, ink, from the logo and menus | 1, 3, 5, 6, 8, 10 |
| Display font (Latin) | chunky cartoon display, uppercase | Fraunces 900 soft serif, sentence case | 1, 3 |
| Display font (Arabic) | chunky Arabic display | Aref Ruqaa 700 | 1, 3 |
| Hero copy and rating | sample headline and rating | "Rome et le Maroc / à la même table"; rating row hidden until supplied | 6.1, copy deck |
| Story | chef story with portrait | house story, "Deux cuisines, une seule table", arch portrait | 6.2, copy deck |
| Dish cards | four sample dishes with Italian regions | Pizza Margarita, Pâtes Bolognaise, Pastilla de poulet, Tajine de viande hachée, with their origins | 2, 6.3, copy deck |
| Menu | 4 tabs of 10 items, item cut-outs | 4 tabs, 19 groups, 97 items in DH, feature image per tab, Arabic secondary names, offer pill | 2, 5, 6.4, menu data |
| Overlay | Menu, Chef and a contact link | Menu, Story, Find us | 6, 8, copy deck |
| Visit | sample address and hours | [todo: all contact data]; Instagram `anwal_de_rome` | 6.5 |
| Footer | sample footer text | cream stacked logo, © 2026 Anwal de Rome | 6.6 |
| Pattern | generic motif | eight-point-star geometric line tile | 2, 3, 6 |
- KEEP: layout math and section order, the menu overlay choreography (clip-path, tilt, 1100ms clock), easings and durations, the tab and card-stack interaction models, the flip, the shader and its fallbacks, the RTL rules, the performance policy, Ubuntu and Cairo as body fonts.


## 12. Provenance
Note on inputs: the two source files carried no reverse-prompt marker, so every value tagged measured, confirmed or estimated in them was taken as best-effort and no provenance was verified.

**Layer sources**
| Layer | Source | Taken | Adjustments |
|---|---|---|---|
| Layout | madie-es | sections 4, 6 | Catering band and Instagram strip removed; story gains a chef portrait [new]; gallery retargeted to dish cards [adjusted]; menu goes from 3 to 4 tabs with a price column [new]; orders line removed from contact |
| Typography | amigos-cafe | sections 1, 3 | Roles mapped onto the chunky display plus friendly body pair [adjusted]; Arabic pairing Lalezar + Cairo [new]; no tracking, uppercase or outline text in Arabic [adjusted] |
| Color and mood | own | n/a | Tomato / basil / sun / cream palette [new]; grain, shadow and blur recipes reused from the layout source and retinted [adjusted] |
| Components | madie-es | section 5 | Logical properties for RTL [adjusted]; napkin swatch replaced by a gingham cloth [new]; price block and allergen chip recolored [adjusted] |
| Motion | madie-es | sections 0, 7 | Reveals 900ms to 650ms [adjusted]; hero entrance uses the existing fadeInUp keyframe [new]; catering parallax removed; menu choreography mirrored in RTL [adjusted] |
| Interactions | madie-es | section 8 | Overlay links re-pointed to Menu, Chef, Find us [adjusted]; flip on tap [new]; tab row scrolls below sm [new]; roving tabindex and focus handling [new] |
| WebGL | own | n/a | Ripple shader on the overlay image stage [new]; the sources have no WebGL |
| Responsive | own | n/a | Breakpoint behavior recomputed for four tabs, RTL and the phone backdrop [derived] |

**Layout surgery log:**
- Kept: hero, story (now the chef story), gallery (now dish cards), menu, contact and map, footer.
- Removed: the catering band (its dark theme slice, its parallax layer, its form) and the Instagram strip (its live follower count and shuffle). The dividers were recomputed as story to plates, plates to menu, menu to visit.
- Changed: the overlay links went from Menu / Catering / Contact to Menu / Chef / Find us and the overlay image stack was re-pointed; the dog video beside the card stack was removed; the contact block lost its orders line; the nav theme slices went from eight to six sections.
- Added: chef portrait, price column, cloth swatch, card flip, four-tab row with horizontal scroll below sm.
- Scroll arithmetic: the source page was 10.4 viewports tall with one scroll-linked phase (the catering parallax). That phase is removed, so no remaining phase depends on a scroll offset and no timeline had to be shifted; the nav theme boundaries are measured at runtime. [derived]

**Adaptations:**
- Reveal duration 900ms to 650ms to raise tempo toward the brief [adjusted]; the hero entrance (0 to 320ms stagger, 700ms each) is new and uses the existing `fadeInUp` keyframe [adjusted].
- The source's two hollow-and-filled headline words keep their roles; the italic serif word becomes a colored filled word in the display font, since the chosen display face has no italic [adjusted].
- Type scale: the typography source's sizes are applied to the layout source's roles; overlay links drop from 72px to 56px at lg because the display face is wider [adjusted].
- Card release timing (500ms, `ease-tabs`) and the flip (600ms) are new values; the source gave a straight slide without a duration [new].
- RTL: tilt origins, clip-path lead, rotation signs, tab slide sign, card stack side and scroll arrows are mirrored; the badge ring text is hidden in Arabic [adjusted].
- Library choices: Next.js 15.5.0, React 19.1.0, Tailwind 4.1.11, `ogl` 1.0.11, `react-zoom-pan-pinch` 3.7.0 are exact pins, each older than 14 days [adjusted]; the CMS of the layout source is replaced by local content objects.
- Source roles for a second sans, a monospaced counter font and a serif body are replaced by the chosen body font at the sizes listed in section 3 [adjusted].

**Own twist:** each dish card flips on tap to show the Italian region the dish comes from, with a basil back face, a pin icon, a region name and one short line. Neither source has a flip or any content tied to the cuisine, and it gives the draggable card stack a second, playful interaction that fits a menu-led restaurant site.

Copycat: LOW (inputs: layout, components, motion and interactions from one source, typography from the other, color, WebGL and responsive original; layout edited in 6 sections; own twist present; largest single share 4 of 8 layers).

**User-confirmed decisions:**
- Proposal B ("Falling Menu") chosen over the Trattoria Pop and Four Courses combinations.
- Project: Italian restaurant, one page; must show the menu and a chef story; no booking or ordering flow.
- Feel scores confirmed: tempo 4, energy 4, density 3, edge 4, depth 3, playfulness 5.
- One signature 3D or shader effect, shown on all devices (side image on desktop, dimmed backdrop on phones).
- Languages French, English and Arabic (right-to-left). No stack preference, so Next.js with Tailwind was chosen from the sources. No extra ideas or refusals.
- The layout surgery list (catering and Instagram removed, chef story, four course tabs with prices) was approved.

**Reskin decisions (Anwal de Rome)**
- Given by the user: the project (Anwal de Rome, an Italian restaurant in Guelmim), the logo file and 14 menu screens, the instruction to take the palette from them, and full authority over every other decision ("do what you think is good, don't ask me").
- Decided by Claude under that authority: the palette mapping and the extra shades `olive-lt`, `gold-lt` [adjusted]; the Fraunces and Aref Ruqaa pairing and sentence case; the hero, story, dish card, overlay and footer copy; the four dish cards and their origins; the grouping of 19 menu groups into four tabs; replacing per-item photos with one feature image per tab; the text-plus-mark nav logo; the arch-top portrait; Arabic names as secondary lines.
- Taken from the user's files and measured: logo colors (`#F8B010`, `#FCF8EC`, `#108028`, `#E03828`) sampled from the cleaned logo; olive `#4C5C44`, deep olive `#323C31` and parchment `#DCD4C4` sampled from the menu screens; every price, item name and Arabic name read from the menu screens; Instagram handle read from the screens.
- Open [todo]: address, phone, email, opening hours, WhatsApp, map labels, Google rating, chef or owner name and portrait subject, burger prices (last digit cut off), Arabic labels for some groups and items, native Arabic review, vector logo and a horizontal logo lockup, original photos for the hero, dishes and tabs, privacy and terms text, footer credit link.
- The feel scores (tempo 4, energy 4, density 3, edge 4, depth 3, playfulness 5) were kept for motion and interaction; the colors and type are calmer than the original remix because the client's own materials are olive, parchment and gold.

## 13. Build order
| Phase | Build | Done when |
|---|---|---|
| 1 | Foundation: Next.js project, Tailwind theme, fonts per locale, routes and `dir` (sections 1, 3) | `/fr`, `/en`, `/ar` load with the right fonts, colors and `dir` |
| 2 | Static layout with stand-in content, all six sections in both directions (sections 2, 4, 6) | every section shows at the right size at 1536, 768 and 390 widths in LTR and RTL |
| 3 | Components plus the type and color pass, including Arabic rules (sections 3, 5) | each component matches its spec; no uppercase, tracking or outline on `/ar`; contrast values hold |
| 4 | Motion core: reveals, hero entrance, nav theme flip, menu overlay clip-path and tilt (section 7) | the overlay opens in 1100ms with an oblique edge, in both directions |
| 5 | Interactions: tabs, card stack drag, flip, map, focus handling (section 8) | tabs slide in 650ms, a drag past 25% sends the card back, a tap flips it |
| 6 | Signature WebGL accent: shader stage, desktop placement, phone backdrop, fallbacks (sections 7, 8, 9) | link hover crossfades and ripples; WebGL off shows the fallback with no error |
| 7 | Integration seams, one at a time: overlay over the tilted page, canvas inside the clip-path, tab track in RTL, card stack in RTL (sections 5, 7, 8) | each seam is checked on its own with no visual glitch |
| 8 | Responsive, reduced motion, performance (section 9) | no overflow at 390px; reduced motion behaves as specified; frame-time fallback triggers when throttled |
| 9 | Acceptance (section 10) | every checklist item is ticked |
