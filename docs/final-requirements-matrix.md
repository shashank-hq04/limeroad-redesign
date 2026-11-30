# Unified Final Requirements Matrix (Phase 1, 2 & 3)

**Project:** LimeRoad — A Reimagined Fashion Shopping Experience  
**Concept Designer:** Shashank Shekhar  

| Feature / Requirement | Category | Previous Status | Overhaul 2.0/3.0 Action | Verification Method |
| :--- | :--- | :--- | :--- | :--- |
| **Price Hide State Machine** | P0 Core | Inconsistent reveal reset | Refactored: wipe reveals on global hide, support individual re-hide | Automated Vitest + Manual PLP |
| **System / Light / Dark Themes** | P0 Theme | Missing (Light only) | Complete Theme Engine: `system`, `light`, `dark` with OS listener | OS switch + Toggle test |
| **Homepage Redesign** | P1 Core | Initial layout | Upgraded editorial hierarchy, dark mode, recently viewed rail | Visual QA at 375px/1440px |
| **Product Listing & Facets** | P1 Core | Functional | Added comparison triggers, dark mode tokens, instant reset | Filter/Sort/Search tests |
| **Product Detail & Intel** | P1 Core | Functional | Added Size & Fit Assistant, Q&A, Recently Viewed, Image fallback | PDP testing across items |
| **Product Comparison** | P1 New | Missing | Built `/compare` view + sticky floating compare bar | Add/remove 2-4 items |
| **Recently Viewed History** | P1 New | Missing | Built local history tracker + deduplicated rail on PDP & Home | Navigate PDPs, verify rail |
| **Customer Account Center** | P1 New | Missing | Built `/account` (Profile, Orders, Addresses, Wishlist, DNA) | Interactive account test |
| **Order Tracking & Post-Purchase** | P1 New | Simulated at checkout only | Built `/orders` and `/orders/:id` with timeline, cancel & return | Full checkout-to-track flow |
| **Help & Support Center** | P2 New | Missing | Built `/help` with category FAQ accordions & support inquiry | Search FAQ & form submit |
| **Size & Fit Assistant** | P2 New | Basic chart only | Interactive measurement-based fit recommendation engine | Test size calculator |
| **Settings Center** | P1 New | Missing | Built `/settings` (Appearance, Preferences, Privacy, Reset) | Toggle theme & reset test |
| **Fashion Playlists (Scrapbook 2.0)** | P1 Signature | Functional | Added dark mode styling, story export, full bundle add | Playlist creation & shop look |
| **Build My Outfit Canvas** | P1 Signature | Functional | Full 4-piece coordinate swapping, bundle discount, dark mode | Swap pieces, add to bag |
| **Digital Wardrobe** | P2 Signature | Functional | Digitized closet categories, dark mode styling | Add/remove owned clothes |
| **V-Mart In-Store Red Carpet** | P2 Signature | Functional | Photo booth consent flow, store finder, Scan & Shop simulator | Simulate scan & photo upload |
| **Image Fallback System** | P2 Quality | Basic placeholders | Built `ImageWithFallback` with graceful category skeletons | Test broken URL fallback |
| **Local Analytics Event Bus** | P3 Metric | Missing | Local event logger (`docs/product-metrics.md`) | Event dispatch verification |
| **Automated Testing Suite** | P0 QA | Missing | Added Vitest suite covering Price Hide, Theme, Cart, Coupons | `npm test` passing 100% |

---
*Maintained by Shashank Shekhar.*
