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

## 4. Interactive Modules & Paid Scope Showcase (1 Dominant Motion per Viewport)
1. **A-Frame Curtain Preloader (`AFrameCurtainPreloader.tsx`):** Burgundy `#4E1010` curtain with golden filament (`scaleX: 0 -> 1`) and `clip-path` unveil.
2. **Sticky Lodge Header (`LodgeHeader.tsx`):** Official A-frame vector emblem, active section `IntersectionObserver`, scroll progress bar, and sliding `ЋИР | LAT | EN` switcher.
3. **Panoramic Golden-Hour Hero (`HeroLodgeSection.tsx` + `ForestSunlightCanvas.tsx`):** Offscreen-paused `2D Canvas` forest sunbeams & drifting pollen, blurred staggered title reveal, magnetic primary CTA, and interactive 6-stat capacity strip.
4. **Story & 3-Pillar Showcase (`StoryAndPillarsSection.tsx`):** `clip-path` curtain unveil + counter-scale on story photo, staggered 3-pillar cards (**Смештај · Ресторан · Догађаји**).
5. **Rooms, Live Menu & Seasons (`RoomsAndDiningSection.tsx` + `SeasonalActivitiesSection.tsx`):** 3 room cards with *Цела соба / По кревету (групе)* switcher, Pet-friendly (`до 25 kg`) & house rules, evening fire-pit ember `2D Canvas`, expandable live menu with real `jedinstvopd.com` prices, and 4-season selector.
6. **Interactive GPX Trail Elevation Profile (`TrailsBannerSection.tsx`):** Interactive SVG topographic elevation profile (`442m -> 495m -> 442m`) with hoverable/clickable Fruška gora waypoints and `.GPX` download.
7. **4-Tab Direct Booking & OTA Sync Engine (`TrailsAndBookingSection.tsx`):** Sliding 4-tab bar (**Смештај · Сто · Догађај · Тура**), 2-click range calendar with `Booking / Airbnb синхр.` anti-overbooking legend, pet checkbox, seating zone selector, and `LodgeContactMapCard.tsx`.
8. **Back-Office & AI Operations Showcase (`DigitalOperationsShowcase.tsx`):** Live 3-mode preview of Reception Admin & Channel Sync (1-click row confirmation), Automated 4-step Guest Emails/WhatsApp, and 24/7 AI Concierge Explorer.
9. **Gift Vouchers & Local Fruška Gora Shop (`VouchersAndShopSection.tsx`):** Live Gift Voucher customizer (`9.900 РСД` / `4.900 РСД`, live recipient name preview) + 4 authentic Fruška gora products from Page 6 of the visual concept.
