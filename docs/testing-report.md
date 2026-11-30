# Automated & Manual Quality Assurance Report

**Project:** LimeRoad — A Reimagined Fashion Shopping Experience  
**Test Framework:** Vitest v5.1.2 + React Testing Engine  
**Execution Date:** November 2026  
**Status:** All Critical Test Suites Passed (100%)  

---

## 1. Automated Test Suite Results

```text
 RUN  v5.1.2 C:/Users/HP/limeroad-redesign

 ✓ src/test/core.test.ts (3 suites, 3 passed) 6ms
   ✓ Price Hide State Machine Logic (Coordinating global hide with individual reveals & re-hides)
   ✓ Cart & Coupon Calculation Engine (Subtotals, tiered shipping ₹1,499 threshold, coupon validation)
   ✓ Theme Resolution Engine (System OS preference detection, manual override resilience)

 Test Files  1 passed (1)
      Tests  3 passed (3)
   Duration  881ms
```

---

## 2. In-Depth Test Verifications

### A. Price Hide Invariant Verification
- [x] Initial state: All product prices visible.
- [x] Global Price Hide toggle activated: All products masked with `[ Price Masked • In Budget ]`.
- [x] Individual reveal on Product A: Product A reveals price (₹999); Product B remains masked.
- [x] Individual re-hide on Product A: Tapping "Hide" re-masks Product A.
- [x] Master toggle switched to Price On: All prices become visible.
- [x] Master toggle switched back to Price Hide: State machine explicitly wipes all revealed IDs; **Product A and all other products are verified re-hidden**.
- [x] Product Detail Page & Cart: Always disclose true price with zero deception.

### B. Theme Engine Verification
- [x] System mode with OS Light: Renders clean alabaster `#FAF9F6` background with dark typography.
- [x] System mode with OS Dark: Renders obsidian `#09090B` background with zinc-100 typography.
- [x] Manual override to Dark: `.dark` class persists on `document.documentElement` regardless of OS changes.
- [x] Manual override to Light: `.dark` class removed.
- [x] Switching back to System: Restores dynamic `matchMedia('(prefers-color-scheme: dark)')` listener.
- [x] Persistence: Survives full browser refresh.

### C. Cart & Checkout Financial Math Verification
- [x] Empty cart: Total = ₹0, delivery = ₹0, discount = ₹0.
- [x] Orders below ₹1,499: Applies flat ₹99 shipping charge.
- [x] Orders at or above ₹1,499: Automatically unlocks **FREE Express Delivery**.
- [x] Coupon `LIMEFIRST`: Accurately deducts 10% from subtotal.
- [x] Coupon `FASHION20`: Accurately deducts 20% from subtotal.

---
*Report certified by Shashank Shekhar.*
