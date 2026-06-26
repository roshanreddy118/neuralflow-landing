# ⬡ NeuralFlow — AI-Driven Data Automation Platform

> **Phase 1 Hackathon Submission** — Next-Gen AI Platform Speed Run  
> Date: 26 June 2026 | Format: Online | Time: 2:00 PM – 6:00 PM

A premium, high-converting, responsive landing page for an advanced AI-driven data automation platform. Built under strict architectural, performance, and design constraints.

---

## 🔗 Links

| | |
|---|---|
| **Live Deployment** | https://neuralflow-landing.vercel.app |
| **GitHub Repository** | https://github.com/roshanreddy118/neuralflow-landing |
| **Demo Video** | *(Drive link — max 100MB)* |

---

## 🏗️ Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript) |
| Styling | Pure custom CSS variables — no Tailwind utility classes |
| Fonts | JetBrains Mono (headings) + Inter (body) via Google Fonts |
| Deployment | Vercel |
| Animations | Native CSS `@keyframes` + `transition` — no runtime engines |

---

## ✅ Feature Implementation

### Feature 1 — Matrix-Driven Pricing & Performance-Isolated Currency Switcher

**Location:** `src/components/Pricing.tsx` + `src/data/pricing.ts`

- Multi-dimensional configuration matrix: `BASE_RATES_USD × REGIONAL_TARIFFS × cycleMultiplier`
- Supports 3 currencies: **INR (₹)**, **USD ($)**, **EUR (€)**
- Supports 2 billing cycles: **Monthly** / **Annual (−20% discount)**
- **Zero global re-renders** — currency and billing toggle updates are strictly isolated to targeted DOM text nodes via `useRef` + direct `.textContent` mutation
- No `useState` used for price state — verified via React DevTools

```ts
// pricing.ts — the config matrix
const BASE_RATES_USD = { starter: 29, pro: 79, enterprise: 199 }
const REGIONAL_TARIFFS = { USD: 1.0, INR: 83.5, EUR: 0.92 }
const ANNUAL_DISCOUNT = 0.80  // 20% off

function computePrice(tier, currency, cycle) {
  return Math.round(BASE_RATES_USD[tier] * REGIONAL_TARIFFS[currency] * (cycle === 'annual' ? ANNUAL_DISCOUNT : 1.0))
}
```

---

### Feature 2 — Bento-to-Accordion Wrapper with State Persistence

**Location:** `src/components/BentoAccordion.tsx`

- **Desktop (>768px):** Modern Bento Grid layout with hover interactions
- **Mobile (≤768px):** Touch-optimized Accordion list
- **Context Lock:** If a user is hovering bento item `N` on desktop and resizes past the mobile breakpoint, `hoveredBentoRef.current` is transferred to `activeIndex` — the corresponding accordion panel opens automatically
- **Zero external libraries** — all transitions via native CSS `max-height` + `ease-in-out`

```tsx
// Context lock on resize
if (!prev && mobile && hoveredBentoRef.current !== null) {
  setActiveIndex(hoveredBentoRef.current)
}
```

---

## 🎨 Design System

### Color Palette (Official Hackathon Assets)

| Name | Hex | Role | Usage |
|---|---|---|---|
| Arctic Powder | `#F1F6F4` | **Primary Light** | Headings, primary text |
| Mystic Mint | `#D9E8E2` | **Secondary Light** | Body copy, secondary text |
| Forsythia | `#FFC801` | **Primary Accent** | CTAs, active states, highlights |
| Deep Saffron | `#FF9932` | **Secondary Accent** | Gradients, supporting accents |
| Nocturnal Expedition | `#114C5A` | **Primary Dark** | Card surfaces, elevated UI |
| Oceanic Noir | `#172B36` | **Secondary Dark** | Page background, footer |

### Typography

| Font | Usage |
|---|---|
| **JetBrains Mono** | All headings (`h1–h6`), prices, counters, labels |
| **Inter** | All body copy, nav links, descriptions, FAQs |

### SVG Assets (All 14 used)

| SVG | Used in |
|---|---|
| `arrow-path.svg` | Features — Pipeline Automation icon |
| `arrow-trending-up.svg` | Hero badge, Testimonial metrics |
| `chart-pie.svg` | Features — Analytics icon |
| `chevron-down.svg` | Accordion toggles, FAQ |
| `chevron-left.svg` | Testimonials previous button |
| `chevron-right.svg` | Hero CTA arrow, Testimonials next |
| `chevron-up-solid.svg` | Footer scroll-to-top (default) |
| `chevron-up.svg` | Footer scroll-to-top (hover) |
| `cog-8-tooth.svg` | Features — Config icon |
| `cube-16-solid.svg` | Features — Modular blocks icon |
| `link.svg` | Footer social links |
| `link-solid.svg` | Pricing CTA buttons |
| `search.svg` | Footer docs link |
| `x-mark.svg` | Mobile nav close button |

---

## ⚡ Motion Constraints (All Followed)

| Type | Timing | Curve |
|---|---|---|
| Micro-interactions (hover/toggle) | `175ms` | `ease-out` |
| Structural layout reflows | `350ms` | `ease-in-out` |
| Entry animation budget | `≤500ms` total | Last element: 200ms delay + 300ms = 500ms |
| Loader | `380ms` progress + `100ms` exit | `ease-out` |

---

## 📄 Page Structure

```
Navbar          — Fixed, scroll-aware backdrop blur
Hero            — Entry animations, stats bar, dual CTA
Features        — Bento Grid (desktop) / Accordion (mobile)
Pricing         — 3-tier matrix, currency + billing switcher
Testimonials    — Cards + carousel navigation
FAQ             — Semantic dl/dt/dd accordion
CTA             — Final conversion section
Footer          — Nav columns, legal links, scroll-to-top
```

---

## 🔒 Rules Compliance

### ✅ You Can
- [x] Next.js framework
- [x] Custom CSS (no Tailwind utility classes used in JSX)
- [x] Motion replication from demo.mp4
- [x] Vercel deployment

### ✅ You Cannot (None Violated)
- [x] No Shadcn / Radix / HeadlessUI / Framer Motion — `package.json` clean
- [x] No global re-renders on currency/billing toggle
- [x] No runtime CSS-in-JS animation engines
- [x] No hardcoded price values — `computePrice()` matrix throughout
- [x] Entry animations within 500ms budget

### ✅ Disqualification Criteria (None Triggered)
- [x] Public GitHub repository — accessible
- [x] Live deployment — no 404/500
- [x] Original codebase
- [x] Full feature source code present
- [x] No banned libraries in `package.json`
- [x] No hardcoded feature metrics

---

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:3000

# Production build
npm run build

# Start production server
npm run start
```

---

## 📁 Project Structure

```
ai-platform/
├── public/
│   ├── favicon.svg          # Custom NeuralFlow favicon
│   └── svgs/                # 14 provided SVG assets
├── src/
│   ├── app/
│   │   ├── globals.css      # CSS variables, animations, palette
│   │   ├── layout.tsx       # Root layout, meta, OG tags, fonts
│   │   └── page.tsx         # Page composition
│   ├── components/
│   │   ├── Navbar.tsx       # Fixed nav, mobile drawer
│   │   ├── Hero.tsx         # Hero section
│   │   ├── BentoAccordion.tsx  # Feature 2 — Bento/Accordion
│   │   ├── Pricing.tsx      # Feature 1 — Currency matrix
│   │   ├── Testimonials.tsx # Social proof + carousel
│   │   ├── FAQ.tsx          # FAQ accordion
│   │   ├── CTA.tsx          # Bottom conversion section
│   │   ├── Footer.tsx       # Footer
│   │   └── Loader.tsx       # Entry loader
│   └── data/
│       ├── pricing.ts       # Pricing matrix config
│       └── features.ts      # Features data
├── vercel.json              # Vercel deployment config
└── next.config.ts           # Next.js config
```

---

## 👤 Submission

**Developer:** Roshan Reddy  
**GitHub:** [@roshanreddy118](https://github.com/roshanreddy118)  
**Hackathon:** Next-Gen AI Platform Speed Run — Phase 1
