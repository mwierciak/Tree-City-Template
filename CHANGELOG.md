# Changelog — Tree City Laser

Reference log of all implementations, changes, and architecture decisions for debugging and future development.

---

## 2026-02-07 — Initial Build: Landing Page & Shop

### What was built
- Full landing page (`/`) and shop subpage (`/shop`) for Tree City Laser, a laser cutting business
- Client-side cart system with add-to-cart UI (no backend)

### Design Direction
- **Aesthetic:** Warm Artisan/Workshop — natural wood tones, earth colors, handcrafted feel
- **Palette:** Wood tones (#3D2B1F → #FAF3EB), charcoal darks (#1A1A1A, #2C2C2C), copper/amber accents (#B87333, #D4943A), cream background (#FFFBF5)
- **Fonts:** `DM Serif Display` (headings) + `Source Sans 3` (body) via `next/font/google`
- **Animations:** CSS-only — fade-in-up on scroll (IntersectionObserver), slide-in cart drawer, hover lifts on cards, staggered reveals, badge pulse via key remount

### Files Created

| File | Purpose |
|---|---|
| `src/types/index.ts` | TypeScript interfaces: Product, Service, CartItem, CartContextType, category/material union types |
| `src/data/products.ts` | 12 sample products across 5 categories (signs, wall-art, home-decor, gifts, custom) |
| `src/data/services.ts` | 6 laser cutting services by material type (wood, acrylic, leather, paper, fabric, metal) |
| `src/context/CartContext.tsx` | React Context + useReducer cart system — add/remove/update/clear + drawer open state |
| `src/components/Navigation.tsx` | Sticky navbar with brand SVG, nav links, mobile hamburger, scroll-condensing effect |
| `src/components/CartIcon.tsx` | Shopping bag icon with animated count badge (key-based remount for pulse) |
| `src/components/CartDrawer.tsx` | Slide-in cart panel — item list, quantity controls, total, checkout placeholder |
| `src/components/Footer.tsx` | 3-column dark footer — about, quick links, contact info |
| `src/components/AnimateOnScroll.tsx` | IntersectionObserver wrapper for scroll-reveal animations with configurable delay |
| `src/components/ProductCard.tsx` | Product card — gradient placeholder image, name, price, "Add to Cart" with feedback |
| `src/components/ServiceCard.tsx` | Service card — horizontal layout, material icon, features checklist, quote CTA |
| `src/components/Hero.tsx` | Full-viewport hero with layered gradient background, texture overlay, staggered entry animations |
| `src/components/AboutPreview.tsx` | Two-column about section with stats (500+ pieces, 6 materials, 0.1mm precision) |
| `src/components/FeaturedProducts.tsx` | 4-card grid of featured products with staggered scroll reveals |
| `src/components/CallToAction.tsx` | Dark CTA section for custom orders with capability checklist |
| `src/components/CategoryFilter.tsx` | Filter chip buttons for product/service categories |
| `src/components/ShopContent.tsx` | Shop interactive content — tab toggle (Products/Services), filter state, grids |
| `src/app/shop/page.tsx` | Shop page — server component with metadata, renders ShopContent |

### Files Modified

| File | Changes |
|---|---|
| `src/app/globals.css` | Complete rewrite — warm artisan color palette via CSS vars + `@theme inline`, keyframe animations (fade-in-up, slide-in-right, badge-pulse), utility animation classes, scroll-hidden state |
| `src/app/layout.tsx` | Replaced Geist fonts with DM Serif Display + Source Sans 3, updated metadata with title template, added CartProvider + Navigation + Footer + CartDrawer to layout |
| `src/app/page.tsx` | Replaced boilerplate with landing page composition: Hero → AboutPreview → FeaturedProducts → CallToAction |

### Architecture Decisions
1. **Cart state:** React Context + useReducer (no external dependencies). CartProvider wraps content in layout.tsx. CartDrawer rendered at layout level for overlay behavior across all pages.
2. **Server/Client split:** Pages are Server Components. Interactive pieces (cart, filters, navigation scroll, animations) are Client Components. Shop page exports metadata from Server Component, delegates to ShopContent Client Component.
3. **Images:** CSS gradient placeholders per product/service. Ready to swap for `next/image` with real photos — each item has a `placeholderGradient` field.
4. **Tailwind v4:** All design tokens registered via `@theme inline` in globals.css. Utilities like `bg-wood-700`, `text-copper-600`, `font-heading` are available project-wide.
5. **Animation trigger:** `AnimateOnScroll` uses IntersectionObserver with `threshold: 0.1` and `-40px` bottom root margin. Elements start with `.scroll-hidden` (opacity 0, translateY 24px) and get `.animate-fade-in-up` applied on intersection. Cart badge uses `key={totalItems}` for remount-based pulse animation to comply with React 19 lint rules.
6. **Price format:** All prices stored in cents (integer) to avoid floating-point issues. Displayed via `(price / 100).toFixed(2)`.

### Lint Fixes Applied
- Removed `useState` + `useEffect` pattern from Hero.tsx (React 19 `react-hooks/set-state-in-effect` rule) — replaced with pure CSS animation classes
- Removed `useRef` during render from CartIcon.tsx (React 19 `react-hooks/refs` rule) — replaced with `key={totalItems}` remount pattern

### Verification
- `npm run build` — passes, both `/` and `/shop` routes generated as static content
- `npm run lint` — passes with 0 errors
- Dev server: `npm run dev` → http://localhost:3000 (landing), http://localhost:3000/shop (shop)
