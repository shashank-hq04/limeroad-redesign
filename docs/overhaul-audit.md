# Comprehensive Project Overhaul & System Audit (Phase 2.0 / 3.0)

**Project:** LimeRoad — A Reimagined Fashion Shopping Experience  
**Concept Designer & Lead:** Shashank Shekhar  
**Audit Date:** November 2026  
**Status:** In Progress / Overhaul Active  

---

## 1. Executive Architecture Review

| Component | Current Implementation | Audit Verdict | Severity | Action Required |
| :--- | :--- | :--- | :--- | :--- |
| **Framework & Build** | React 19 + TypeScript + Vite 8 | Excellent compilation (2.1s build) | Low | Keep framework, add Vitest suite |
| **Styling & Theme** | Tailwind CSS v3 (Light only) | No true Dark or System OS mode | **Critical** | Build advanced 3-state Theme Engine (`system`, `light`, `dark`) with full token surfaces |
| **Price Hide Logic** | Boolean toggle + reveal map | Individual reveal doesn't re-hide when global toggled off & on | **Critical** | Refactor state machine to enforce automatic reveal clearing on global hide |
| **Product Comparison** | Missing | No side-by-side spec comparison | **High** | Build `/compare` view + sticky floating compare dock |
| **Recently Viewed** | Missing | No history rail on PDP or Home | **High** | Implement local deduplicated history tracker |
| **Customer Account** | Missing dedicated route | Only header DNA link exists | **High** | Build `/account` with Orders, Addresses, Wishlist, DNA & Settings |
| **Order Tracking** | Simulated at checkout only | No post-purchase tracking timeline or return/cancel simulator | **High** | Build `/orders` and `/orders/:id` with multi-step tracking timeline & cancellation/return flow |
| **Help & Support** | Missing | No searchable FAQ or support modal | **Medium** | Build `/help` with category accordions and inquiry simulator |
| **Size & Fit Assistant** | Basic text chart in PDP | No interactive measurement recommendation engine | **Medium** | Build interactive Size & Fit Assistant with measurement rule |
| **Settings Center** | Footer reset button only | No unified `/settings` page | **High** | Build complete `/settings` center (Theme, Preferences, Privacy, Accessibility) |
| **Image Reliability** | Static Unsplash URLs | Lacks fallback detection if remote image fails | **Medium** | Implement `ImageWithFallback` component with elegant category skeletons |
| **Local Analytics** | Missing | No event tracking for product discovery metrics | **Low** | Implement local event bus dispatching fashion commerce events |

---

## 2. Issues Inventory by Severity

### Critical Issues (P0)
1. **Price Hide Global-to-Individual Synchronization Bug:**
   - *Problem:* When user clicked "Reveal" on Product A, then toggled the master Price On button, and subsequently toggled Price Hide back ON, Product A remained revealed instead of being re-hidden.
   - *Root Cause:* `revealedProductPrices` state dictionary was never wiped when `priceHideEnabled` toggled from `false` to `true`.
   - *Fix:* State machine coordination: Every activation of global `priceHideEnabled` must explicitly wipe `revealedProductIds`.

2. **Absence of Unified Dark Mode & OS System Theme:**
   - *Problem:* App was hardcoded to `#FAF9F6` canvas with standard light zinc classes. No detection of `window.matchMedia('(prefers-color-scheme: dark)')` or manual system preference.
   - *Fix:* Complete Theme Engine supporting `system`, `light`, and `dark` modes with `.dark` class application on `<html>` and comprehensive dark surface classes across all cards, modals, headers, footers, tables, and drawers.

### High Priority Issues (P1)
1. **Missing Customer Account & Order Management Journey:**
   - No route for `/account`, `/orders`, `/orders/:id`. Users who placed orders at `/checkout` had no way to view past order receipts, tracking stages, or simulate returns/cancellations.
2. **Missing Product Comparison Engine:**
   - No way to compare 2 to 4 garments side-by-side across price, discount, material, fit, and rating.
3. **Missing Recently Viewed Products Rail:**
   - Shoppers navigating multiple items lost track of previously inspected products.
4. **Missing Centralized Settings Center (`/settings`):**
   - Need clear interface to configure appearance (System / Light / Dark), shopping preferences, privacy controls, accessibility (reduced motion, high contrast), and safe demo resets.

### Medium Priority Issues (P2)
1. **Image Fallback Architecture:**
   - If an external fashion image failed to load, the browser rendered a broken icon. Need high-grace fallback skeletons matching the product category.
2. **Help & Support Center (`/help`):**
   - Essential for customer trust, covering orders, delivery timelines, V-Mart store pickup, and return policies.
3. **Interactive Size & Fit Calculator:**
   - Beyond static measurements, shoppers need a quick recommendation based on their height and bust/waist dimensions.

---

## 3. Implementation Roadmap

1. **Step 1:** Types & Mock Backend Expansion (`src/types/index.ts`, `src/context/ShopContext.tsx`).
2. **Step 2:** Repair Price Hide State Machine with rigorous multi-step unit tests.
3. **Step 3:** Implement Advanced Theme System (`system`, `light`, `dark`) with OS change listener and Tailwind dark tokens.
4. **Step 4:** Build `ImageWithFallback` component.
5. **Step 5:** Build Missing Views:
   - `/settings` (Settings Center)
   - `/compare` (Product Comparison Engine & Floating Dock)
   - `/account` (Customer Profile, Addresses, Quick Links)
   - `/orders` & `/orders/:id` (Order Tracking, Status Timeline, Return/Cancel Flow)
   - `/help` (Help & Support Center with searchable FAQ)
6. **Step 6:** Upgrade Existing Views (Homepage, PLP, PDP, Playlists, Cart, Stores) with full dark-mode and theme responsiveness.
7. **Step 7:** Write Vitest Automated Test Suite (`src/test/core.test.ts`).
8. **Step 8:** Compile Production Build, run manual browser verification, update documentation, and push to GitHub.

---
*Prepared by Shashank Shekhar.*
