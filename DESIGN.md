# DESIGN.md — Planinarski dom „Jedinstvo“ (Fruška gora · Iriški venac)

## 1. Visual Anchor & Source Authority
Built directly from the client's supplied 8-page visual concept (`Jedinstvo_vizuelni_koncept.pdf`, pages `01`–`08`) combined with real high-resolution photography and official vector emblem from `jedinstvopd.com` (`public/media/`).

- **Physical Metaphor:** *Obnovljeni alpsko-fruškogorski A-frame planinarski dom u zlatnom satu* — warm milled pinewood, linen tablecloths, brick-burgundy A-frame roof (`#6E1919`), turquoise wooden shutters (`#1B7F79`), sunlit amber signage (`#EFA94A`), and deep Fruška gora forest canopy (`#213D30`).
- **Trilingual / Biscriptural System (`ЋИР | LAT | EN`):** Live, zero-reload switch across Serbian Cyrillic (default, matching `01-pocetna.png`), Serbian Latin, and English with sliding GPU pill indicator.

## 2. Exact Design Tokens
- `--bg-parchment`: `#FAF3E8` (Primary warm linen-cream canvas)
- `--bg-sand`: `#F3E7D5` (Elevated feature strip & card container surface)
- `--bg-card`: `#F8F0E4` (Card fill with `1px solid #E3D3BE` warm hairline border + inner rim light)
- `--brand-burgundy`: `#6E1919` (Iconic Jedinstvo A-frame roof maroon — primary brand ink & headings)
- `--brand-burgundy-deep`: `#521111` (Hover & deep footer banner surface)
- `--brand-amber`: `#F0B25B` (Warm golden-ochre primary CTA pill with `#5C1818` ink/border)
- `--brand-forest`: `#213D30` (Fruška gora pine green — trail banners & nature badges)
- `--brand-shutter`: `#1D7F78` (Authentic turquoise wooden door/shutter accent from the lodge facade)

## 3. Typography & Optical Polish
- **Display & Editorial Serif (`--font-serif`):** `Lora` (600, 700) for warm literary headings.
- **Geometric Hero & UI Sans (`--font-sans`):** `Plus Jakarta Sans` (400–800) for masthead, navigation, Cyrillic hero subtitle, and `tabular-nums` booking controls.
- **Tactile Micro-Motion:** `:not(:disabled):active` `scale(0.96)` press feedback, `oklch(0 0 0 / 0.1)` crisp photo outlines, `.specular-frame` hover sunlight sheen, fine-pointer `gsap.quickTo` cursor pill, and full `prefers-reduced-motion` guard.

## 4. Interaction Thesis & Motion Choreography (v3 — GSAP 3.15 + Lenis)
> **Interaction thesis:** The page unfolds like ascending Iriški venac (`250m → 442m → 495m`) toward the A-frame lodge — driven by `DrawSVGPlugin` architectural roof & trail strokes, `SplitText` masked character/word typography, scroll-scrubbed arch window apertures, a receding `position: sticky` room deck, `MotionPathPlugin` live trail telemetry, and 3D perspective foil tilt on the physical gift card.

1. **DrawSVG A-Frame Preloader (`AFrameCurtainPreloader.tsx`):** Live golden stroke drawing (`DrawSVGPlugin`), rolling altitude gauge (`250 → 442 m n.v.`), and `polygon()` curtain reveal.
2. **Sticky Lodge Header (`LodgeHeader.tsx`):** Official A-frame vector emblem, active section `IntersectionObserver`, scroll progress bar, and sliding `ЋИР | LAT | EN` switcher.
3. **Scroll-Scrubbed SplitText Hero (`HeroLodgeSection.tsx` + `ForestSunlightCanvas.tsx`):** `SplitText` masked character reveal (`ЈЕДИНСТВО`), masked word subtitle, scroll-scrubbed rounded aperture (`clip-path`), multi-plane depth, and magnetic CTAs.
4. **Scrubbed Manifesto & 3D Pillar Cards (`StoryAndPillarsSection.tsx`):** Apple-style scroll-scrubbed word-by-word reading illumination (`SplitText` + `scrub: 0.65`), arch-window `clip-path` photo unveil, and 3D perspective tilt + radial sunlight glare on the 3 pillars.
5. **Receding Sticky Room Deck & Multi-Plane Dining (`RoomsAndDiningSection.tsx` + `SeasonalActivitiesSection.tsx`):** Desktop `position: sticky` architectural room spreads that scale down (`scale: 0.935`, `y: -18`) as the next room arrives, *Цела соба / По кревету* switcher, counter-drifting restaurant collage parallax, and animated live menu.
6. **DrawSVG + MotionPath Live GPX Trail (`TrailsBannerSection.tsx`):** Scroll-drawn golden ridge (`DrawSVGPlugin`) paired with a live hiker beacon (`MotionPathPlugin`) updating distance & altitude (`0.0 km · 442m → 4.6 km · 495m → 6.4 km · 442m`) in real time, plus interactive checkpoint jumps.
7. **4-Tab Direct Booking + Rolling RSD Counter (`TrailsAndBookingSection.tsx` + `BookingTabFields.tsx`):** Sliding GPU tab indicator, `panel-morph-enter` contextual transitions, and rolling RSD price counter (`gsap.to` `tabular-nums`).
8. **Back-Office & AI Operations Showcase (`DigitalOperationsShowcase.tsx`):** Sliding 3-mode gold indicator + smooth panel morphs across Reception Admin, Automated Guest Emails, and 24/7 AI Concierge.
9. **3D Embossed Gift Voucher & Fruška Gora Shop (`VouchersAndShopSection.tsx` + `LodgeFooter.tsx`):** 3D perspective tilt + dynamic gold-foil glare on the physical gift voucher card, tier-flip transition, 4 real product photos, and parallax curtain footer handoff.
