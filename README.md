# LimeRoad — A Reimagined Fashion Shopping Experience (Overhaul 2.0 / 3.0)

> **An independent product design case study and fully interactive prototype exploring the next generation of social fashion commerce, Price-Free browsing, and omni-channel retail integration with V-Mart Retail Ltd.**

**Concept Designer & Product Architect:** Shashank Shekhar  
**Project Type:** Independent UX/UI Redesign & Interactive Product Prototype  
**Date:** November 2026  
**GitHub Repository:** [https://github.com/shashank-hq04/limeroad-redesign](https://github.com/shashank-hq04/limeroad-redesign)  
**Live Local Server:** `http://localhost:5173/`  
**License:** Independent Concept Prototype (See [docs/assets-and-credits.md](docs/assets-and-credits.md))  

---

## 🌟 Executive Summary

LimeRoad was founded in 2012 as India's pioneer in user-curated social commerce, famous for its **Scrapbook tool** that turned everyday shoppers into digital stylists. In late 2022, value retail giant **V-Mart Retail Ltd.** acquired LimeRoad to spearhead its omni-channel strategy, linking over 400 physical stores across Tier-II, III, and IV Indian cities with digital-first shoppers.

This project demonstrates how LimeRoad’s shopping experience can be reimagined to make fashion discovery more enjoyable, personal, intuitive, trustworthy, and conversion-friendly without descending into the generic discount fatigue typical of contemporary e-commerce.

---

## 🚀 Key Signature Innovations & Feature Inventory

### 1. 👁️ Price Hide / Price-Free Browsing
- **The Concept:** When shoppers immediately see price tags, their cognitive evaluation shifts from silhouette, cut, fabric, and emotion to pure price comparison.
- **The Feature:** A subtle switch: `[ Price Hide | Price On ]`. Shoppers define an affordable budget bracket (e.g., ₹1,000–₹1,800). Product cards mask prices while browsing within budget, encouraging design-first discovery.
- **Robust State Machine:** Cycling global Price Hide automatically resets individual reveals, ensuring zero price leakage across sessions.
- **Transparency Guarantee:** A 1-click reveal action is always available on every card. Prices, taxes, discounts, and delivery charges remain 100% visible on Product Detail Pages, Cart, and Checkout.

### 2. 🌓 3-State Theme Engine (System / Light / Dark)
- Seamless color scheme switcher supporting `system` (OS `prefers-color-scheme` media query detection), `light`, and `dark` modes.
- Persistent `localStorage` memory and automatic `.dark` class management on `document.documentElement`.
- Custom high-contrast dark tokens across all surfaces, cards, modals, and navigation bars.

### 3. ⚖️ Garment Comparison Matrix (`/compare`)
- Side-by-side comparison table supporting 2 to 4 garments simultaneously.
- Compares price, material, silhouette fit, pattern, occasion suitability, verified customer rating, discount percentage, and local V-Mart store availability.
- Persistent floating comparison dock offering quick navigation from any page.

### 4. 👤 Customer Account & Address Book Center (`/account`)
- Comprehensive profile hub with editable personal details, VIP V-Mart Red Carpet tier status, and member stats.
- Multi-address shipping management (Add, Edit, Delete, Set Default).
- Direct access to order history, Digital Wardrobe, Wishlist, and calibrated Style DNA.

### 5. 📦 Multi-Stage Order Tracking & Returns Simulation (`/orders`, `/orders/:id`)
- Deep fulfillment tracking with a 5-stage timeline (`placed` -> `confirmed` -> `packed` -> `shipped` -> `delivered`).
- Active and past orders filter with instant search by order ID or garment name.
- Simulated 1-click order cancellation for active orders.
- 7-day doorstep size exchange and refund request workflow with dropdown reason selection.

### 6. ❓ 24/7 Help & Support Center (`/help`)
- Instant search knowledge base covering Orders, Delivery, Returns, Sizing, Payments, and V-Mart Hubs.
- Interactive support ticket concierge generating instant simulated ticket tracking numbers (`LR-TCK-XXXXXX`).
- Direct helpline and WhatsApp care contact points.

### 7. 🎵 Fashion Playlist (Scrapbook 2.0) (`/playlists`)
- Evolving LimeRoad’s legacy desktop collage tool into fluid, Spotify/Pinterest-style **Fashion Playlists**.
- 1-click addition from any product card.
- Direct sharing to **WhatsApp** (pre-encoded link) and **Instagram Story Card Generator** (editorial 9:16 story layout preview).
- **1-Click "Shop Entire Playlist"**: Adds all styled coordinates to the shopping bag simultaneously with bundle savings.

### 8. 🧬 Fashion DNA Personalization
- A 30-second interactive style profiler capturing preferred aesthetics (*Quiet Minimalist, Urban Streetwear, Ethnic Modern, Festive Glam*), color harmonies, silhouette fits, and budget brackets.
- Dynamically reshapes recommendations and badges matching catalog items with *"98% DNA Match"*.

### 9. 🧭 Mood-Based Fashion Discovery (`/moods`)
- Dedicated editorial lookbooks curated for specific emotional contexts:
  - *Feeling Minimal* (Neutral French linens & tailoring)
  - *College Ready* (Heavyweight hoodies, vintage washed denim, chunky sneakers)
  - *Festive Mood* (Pure Chanderi silk, mirror-work shararas, Kundan jewellery)
  - *Date Night Chic* (Champagne satin bias skirts & blazers)
  - *Weekend Casual* (Sun-bleached resort poplins)

### 10. 🧩 Build My Outfit (Interactive Styling Canvas) (`/outfit-builder`)
- Select any hero statement garment (e.g. Chanderi Anarkali or French Linen Blazer).
- The styling engine automatically coordinates matching bottoms, footwear, and accessories.
- Swap any coordinate live on screen with real-time recalculation of bundle savings with an automatic **15% Complete-Look Discount**.

### 11. 🚪 My Digital Wardrobe (`/wardrobe`)
- Digitize pieces you already own.
- When evaluating new LimeRoad products, test pairing compatibility against your real-world closet staples.

### 12. 📏 Real Fit Customer Gallery & Size Assistant (`/real-fit`)
- Real Indian customer review photographs tagged with customer height (e.g. 5'3", 5'7"), size purchased, fit feel (*True to Size, Relaxed Fit*), and honest feedback.
- Interactive bust, waist, and height calculator in Product Detail Pages recommending exact fits.

### 13. 🏬 Connected Retail Omni-Channel (`/stores`)
- **Scan & Shop Simulator:** Simulates scanning an in-store garment barcode to pull up digital reviews, styling playlists, and alternate sizes.
- **Find My Size in Store:** Checks simulated local stock at V-Mart stores across New Delhi, Lucknow, Noida, Gurugram, and Jaipur.

### 14. 🤖 AI LimeStylist Assistant (`/fashion-assistant`)
- Embedded natural-language conversational stylist that understands contextual queries (*"Wedding guest outfit under ₹2,500"* or *"Casual Friday for college"*) and responds with catalog-grounded coordinates while strictly respecting budget ceilings.

### 15. 💳 Realistic Cart & Prototype Checkout (`/cart`, `/checkout`)
- Slide-out shopping bag drawer and full checkout flow with home delivery vs. V-Mart Click & Collect, coupon engine (*LIMEFIRST*, *FASHION20*), payment methods (UPI, Card, COD), order persistence into account history, and confetti celebration.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 + TypeScript (Strict Type Safety) |
| **Build Tool** | Vite 8 (2.1s production bundling, lightning-fast HMR) |
| **Styling** | Tailwind CSS v3 with PostCSS and class-based dark mode |
| **Icons** | Lucide React |
| **Animations** | Canvas Confetti, CSS Keyframe Transitions |
| **State & Storage** | React Context + LocalStorage Persistence Engine |
| **Routing** | React Router v7 with Scroll-to-Top |
| **Testing** | Vitest 5.1.2 Automated Unit & Integration Suite |

---

## 🧪 Automated Testing

The project includes unit and integration tests verifying critical application logic:
- Price Hide State Machine and reveal isolation
- Cart Subtotal and Coupon Math
- 3-State Theme Engine resolution

Run the test suite:
```bash
npm test
```
Result: **3/3 passed (100% pass rate in <1s)**.

---

## 💻 Localhost Setup & Running

### Prerequisites
- Node.js (v18 or higher recommended, tested on Node v26)
- npm (v9 or higher)

### Steps
1. **Clone the repository:**
   ```bash
   git clone https://github.com/shashank-hq04/limeroad-redesign.git
   cd limeroad-redesign
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run automated tests:**
   ```bash
   npm test
   ```

4. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open your browser to:
   👉 **`http://localhost:5173/`**

5. **Production Build:**
   ```bash
   npm run build
   ```

---

## 📚 Complete Project Documentation

Explore in-depth design documentation in the `docs/` directory:
- [docs/overhaul-audit.md](docs/overhaul-audit.md) — Comprehensive technical and heuristic audit of the prototype.
- [docs/final-requirements-matrix.md](docs/final-requirements-matrix.md) — 20-feature compliance and verification matrix.
- [docs/customer-journeys.md](docs/customer-journeys.md) — 5 end-to-end customer personas and journey maps.
- [docs/product-metrics.md](docs/product-metrics.md) — E-Commerce KPIs, LTV projections, and local analytics telemetry bus.
- [docs/design-review.md](docs/design-review.md) — Comparative review vs legacy LimeRoad & NN/g heuristic evaluation.
- [docs/testing-report.md](docs/testing-report.md) — Quality assurance results and browser compatibility report.
- [docs/research.md](docs/research.md) — Research on LimeRoad brand history and V-Mart omni-channel footprint.
- [docs/design-decisions.md](docs/design-decisions.md) — Product design philosophy and UX rationale.
- [docs/assets-and-credits.md](docs/assets-and-credits.md) — Licensing and editorial asset attribution guide.
- [docs/prototype-limitations.md](docs/prototype-limitations.md) — Simulated sandbox systems and security boundaries.

---

## ⚖️ Independent Concept Disclaimer

*This project is an independent product design prototype created by **Shashank Shekhar** for presentation and evaluation purposes. It is not an official product of LimeRoad or V-Mart Retail Ltd. and does not claim official endorsement or sponsorship.*
