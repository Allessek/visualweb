---
name: visualweb-reference-library
description: Concrete reference sites (Jaroslav Perlík / Jarousek06 GitHub repos) — quality/style benchmark and extracted code patterns for VisualWeb work
metadata: 
  node_type: memory
  type: reference
  originSessionId: 21ce1e1e-c8cd-4c6f-b8e9-a6bbb2c17450
  modified: 2026-10-15T18:25:40.840Z
---

User (2026-10-15) sent 10 GitHub repos from a colleague, Jaroslav Perlík (GitHub: Jarousek06), as style/quality references ("tyhle weby jsou class uz"). All 10 have now been opened at least at README/structure level; depth varies per repo (noted below). Treat this as the primary concrete quality benchmark alongside [[feedback_polovina_kafe_quality_baseline]].

**Repos and what they actually are:**
- **erikaffe** — café, Štětí. Vanilla HTML/CSS/JS, no build. **Full source read** (index.html, style.css, main.js).
- **stavebniny-u-tety** — building materials shop. Vanilla, no build. **Partial source read** (app.js, opening-hours logic).
- **pepper-monkeys** — restaurant, Roudnice nad Labem, "cinematic" brief. **React + Vite + TypeScript + Framer Motion.** Source browsed: component list + Magnetic.tsx + ChiliTrail.tsx read in full.
- **kitchen-on-wheels** — street-food burger stand, Roudnice nad Labem. Vanilla, no build. sticker-peel.js (GSAP Draggable port) read in full; main.js not read.
- **yarinoo** — colleague's own personal/brand site. **Next.js 14 + Tailwind CSS + Framer Motion**, dark "athletic editorial" theme, accent #FF3B1F. README read in full (content architecture); component source not opened.
- **no1-litomerice** — restaurant. Vanilla, no build. README read in full (content architecture, versioning, photo policy); source files not opened.
- **bistro-pekarka** — bistro, Litoměřice ("tři holky"). Vanilla, no build. README only.
- **pivovarska-dilna** — pub, Litoměřice center. Vanilla, no build, Three.js 3D barrel in hero. README only, Three.js code not opened.
- **zmrzlinovy-domek-v4** — ice cream stand, Nučnice. Vanilla, no build. README only.
- **email-assets** — just 4 PNG logo files for email signatures. Not a website; no code pattern here.

Don't claim deeper knowledge of a repo than listed above (e.g. pivovarska-dilna's actual Three.js implementation has NOT been read) until it's actually opened.

**Key corrected finding — stack choice is NOT uniformly vanilla**: an earlier pass over 3 repos wrongly concluded the colleague defaults to vanilla static HTML/CSS/JS across the board, and that this should maybe override [[visualweb-framework]] section 15's Next.js default. The full 10-repo set shows the real pattern: **stack follows the ambition of the brief, not the client category alone.**
- Simple one-page local-business sites (café, pub, bistro, shop, ice cream stand, street food) → vanilla static HTML/CSS/JS, zero build, Netlify Drop deploy. 7 of 10 repos.
- A brief explicitly asking for "cinematic" feel, or the colleague's own portfolio/personal-brand site where rich animation and editorial polish is the point → React/Vite/TS (pepper-monkeys) or Next.js/Tailwind/Framer Motion (yarinoo). 2 of 10.
- Conclusion: don't lock one default stack for "small local business" as a category. Decide per-brief: if the win condition is fast, cheap, maintainable-by-non-dev delivery → vanilla. If the win condition is motion/interaction quality that materially carries the brand → a component framework + animation library is a deliberate, justified cost (Dependency Discipline, rule 17 — a conscious tradeoff, not a default either direction).

**Concrete extracted code patterns — active benchmark, reuse directly in future builds:**

1. **Timezone-correct live open/closed status** (stavebniny-u-tety/app.js): `Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Prague', hourCycle:'h23'})` gets the business's actual local time regardless of visitor timezone. Combined with a `HOLIDAYS` array (date, label, `closed:true` or shortened `open:[h,m,h,m]`) and a `WEEK` array of normal per-weekday hours. Computes "closing in N minutes" / "opens tomorrow at X". Zero dependencies. Use instead of static "Mon–Fri 8–17" text whenever a site has real operating hours. (no1-litomerice's `content/restaurant.js` uses the same `specialDays` concept per its README.)

2. **CSS custom properties as animation parameters** (erikaffe): one shared `@keyframes` (e.g. `floatBean`) reads `var(--rot, 0deg)`; each instance element sets `--rot` and `animation-delay` inline — no duplicated keyframe blocks for "same animation, different angle/offset." Use for any repeated decorative element family.

3. **IntersectionObserver only toggles a class; all animation lives in CSS** (erikaffe): `.reveal` → `.reveal.is-visible { animation: fadeUp .7s ease forwards; }`. Matches VisualWeb rule 51 (CSS before JS) in actual practice — don't reach for a JS animation library for scroll-reveal.

4. **Dependency-free accessible image gallery** (erikaffe/main.js): arrow-key navigation, touch swipe with a pixel threshold, neighbor-image preloading via `new Image()`, fade-class transition, live aria counter text. Reusable as-is instead of pulling in a lightbox/carousel library (rule 17).

5. **Brand-named design tokens + fluid type, no abstraction layer** (erikaffe): `:root` vars named for their role in THIS brand (`--gold`, `--cream`, `--ink`), not generic `--color-primary-500`; headings sized with `clamp()` instead of per-breakpoint overrides. Paired with full `schema.org` JSON-LD (`CafeOrCoffeeShop` + `openingHoursSpecification`) baked into `<head>` from the start — SEO structured data is part of the base build, not a later add-on (Master Protocol rule 15).

6. **Hover/touch/motion-gated micro-interactions** (pepper-monkeys/Magnetic.tsx, ChiliTrail.tsx): `window.matchMedia('(hover: hover) and (pointer: fine)')` gates a magnetic-hover button wrapper (Framer Motion springs) and a canvas-based cursor spark trail (brand-colored particles) so neither runs on touch devices; ChiliTrail additionally checks `prefers-reduced-motion` before enabling. Particle array capped (60), pointer-move throttled by timestamp. This is VisualWeb rule 14 (always support prefers-reduced-motion) actually implemented, not just stated.

7. **Signature element as a draggable, physical widget, not static decoration** (kitchen-on-wheels/sticker-peel.js): a peelable sticker (GSAP Draggable + SVG lighting/drop-shadow filters), configured via `data-*` attributes (`data-rotate`, `data-hover`, `data-peel-direction`). For a street-food burger brand, a sticker you can drag/peel is exactly rule 07's "one signature element that makes the project recognizable" — not generic decoration.

8. **Full content/design separation + transparent stock-photo disclosure** (no1-litomerice, per README): `content/menu.js`, `content/restaurant.js`, `content/reviews.js` fully separate from markup/CSS. Unknown prices render as `price: null` → "cena u obsluhy" (ask staff) instead of a fabricated number. Stock photos are confined to non-authentic spots (hero, CTA band) and the footer discloses they're illustrative, while the gallery and "About" section use only real venue photos exclusively. A live, correctly-scoped implementation of rule 21 (No Fake Proof) — disclose what's illustrative rather than just avoiding outright fakery.

9. **Versioning instead of destructive rewrite** (no1-litomerice, per README): an older design ("Mech & klenba") is kept as a backup folder alongside the current one (inspired by a named external reference, hasaka.cz) rather than deleted. Matches rules 47/49 (Preserve What Works / Minimal Destructive Change) in practice.

10. **Visual motif as a literal brand metaphor** (bistro-pekarka, per README): checkered tablecloth pattern + blue pulled from the logo — a direct, legible visual concept tied to the actual product (a food bistro), not an abstract "modern" treatment. The kind of concrete visual territory rule 06 asks for.

**How to apply**: Cite these patterns directly by number/repo when building — e.g. "use pattern 1 for hours" — rather than gesturing at "clean code." Before attributing a pattern to pivovarska-dilna, zmrzlinovy-domek-v4, bistro-pekarka, or email-assets's actual source, open it first — only their README/structure has been read.
