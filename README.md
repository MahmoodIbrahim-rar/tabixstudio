# TAB Creative Studio v3

Rebuilt from scratch with **Vite + Tailwind CSS + GSAP ScrollTrigger** and **8 brand-new cohesive flat vector illustrations** in TAB's approved palette (`#F5F5F8`, `#151624`, `#5555D9`, `#A9A8F2`).

## Highlights
- **GSAP ScrollTrigger + `gsap.matchMedia()`**: Separate, tuned scroll choreography for Desktop (`>= 901px`) and Mobile/Tablet (`<= 900px`) — pinned transformation preview on desktop, crisp uncrowded normal-flow layout with smooth stagger reveals on phones.
- **Instant `EN | ع | TR` switching**: Flips `lang` & `dir` (`rtl` for `ع`), updates every section, button, **the single illustrated website mockup, the iPhone 15 preview, and all 8 industry/ad visual cards** immediately without reloading.
- **8 brand-new flat vector illustrations** (`public/assets/images/industries/`): Perfumes, Restaurants, Fashion, Coffee, Clinics, Skincare, Real Estate, and Bakery — strictly zero baked-in text.
- **Authentic CSS iPhone 15 frame**: Titanium bezel, Dynamic Island, status bar, side buttons, and Home Indicator.
- **6-step interactive brief planner**, exact 6 FAQs (no `FAQPage` schema), and central empty `CONTACT_CONFIG` inside `src/data/content.js`.

## Run locally
```bash
npm install
npm run dev
```
Build for production:
```bash
npm run build
npm run preview
```
