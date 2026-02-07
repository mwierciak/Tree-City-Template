# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

- `npm run dev` — Start development server (http://localhost:3000)
- `npm run build` — Production build
- `npm run start` — Start production server (requires build first)
- `npm run lint` — Run ESLint (Next.js Core Web Vitals + TypeScript rules, React 19 strict)

## Architecture

- **Framework:** Next.js 16 with App Router, React 19, TypeScript 5
- **Styling:** Tailwind CSS v4 via `@tailwindcss/postcss` (no tailwind.config — uses v4 CSS-first `@theme inline` in `globals.css`)
- **Fonts:** `DM Serif Display` (headings, `--font-dm-serif`) + `Source Sans 3` (body, `--font-source-sans`) via `next/font/google`
- **Path alias:** `@/*` maps to `./src/*`
- **Design:** Warm Artisan/Workshop aesthetic — wood tones, charcoal darks, copper accents, cream backgrounds

## Project Structure

- `src/app/` — Pages using App Router. Root layout wraps all pages with CartProvider, Navigation, Footer, CartDrawer
- `src/components/` — Reusable UI components (Navigation, ProductCard, ServiceCard, CartDrawer, AnimateOnScroll, etc.)
- `src/context/CartContext.tsx` — Cart state via React Context + useReducer. Provides `useCart()` hook
- `src/data/` — Static product and service data with TypeScript types
- `src/types/index.ts` — Shared interfaces: Product, Service, CartItem, CartContextType

## Key Patterns

- **Cart system:** Client-side only (no backend). Prices in cents. CartProvider in layout.tsx, CartDrawer renders at layout level as overlay. Add-to-cart opens drawer automatically.
- **Animations:** CSS-only via `globals.css` keyframes. `AnimateOnScroll` wrapper uses IntersectionObserver for scroll reveals. Badge pulse uses `key` prop remount (React 19 lint compliance).
- **Server/Client split:** Pages are Server Components. Cart-dependent and interactive components use `"use client"`. Shop page is Server Component (metadata) delegating to `ShopContent` Client Component.
- **Color tokens:** All registered in `@theme inline` block — use `bg-wood-700`, `text-copper-600`, `border-charcoal-400`, etc.

## Changelog

See `CHANGELOG.md` for detailed implementation log, architecture decisions, and lint fixes.
