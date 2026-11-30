# LimeRoad — A Reimagined Fashion Shopping Experience

> **An independent product design case study and fully interactive prototype exploring the next generation of social fashion commerce, Price-Free browsing, and omni-channel retail integration with V-Mart.**

**Concept Designer & Product Architect:** Shashank Shekhar  
**Project Type:** Independent UX/UI Redesign & Interactive Product Prototype  
**Date:** November 2026  
**License:** Independent Concept Prototype (See [docs/assets-and-credits.md](docs/assets-and-credits.md))

---

## 🌟 Executive Summary

LimeRoad was founded in 2012 as India's pioneer in user-curated social commerce, famous for its **Scrapbook tool** that turned everyday shoppers into digital stylists. In late 2022, value retail giant **V-Mart Retail Ltd.** acquired LimeRoad to spearhead its omni-channel strategy, linking over 400 physical stores across Tier-II, III, and IV Indian cities with digital-first shoppers.

This project demonstrates how LimeRoad’s shopping experience can be reimagined to make fashion discovery more enjoyable, personal, intuitive, trustworthy, and conversion-friendly without descending into the generic discount fatigue typical of contemporary e-commerce.

---

## 🚀 Key Signature Innovations

### 1. 👁️ Price Hide / Price-Free Browsing
- **The Concept:** When shoppers immediately see price tags, their cognitive evaluation shifts from silhouette, cut, fabric, and emotion to pure price comparison.
- **The Feature:** A subtle switch: `[ Price Hide | Price On ]`. Shoppers define an affordable budget bracket (e.g., ₹1,000–₹1,800). Product cards mask prices while browsing within budget, encouraging design-first discovery.
- **Transparency Guarantee:** A 1-click reveal action is always available on every card. Prices, taxes, discounts, and delivery charges are always 100% visible on Product Detail Pages, Cart, and Checkout.

### 2. 🎵 Fashion Playlist (Scrapbook 2.0)
- Evolving LimeRoad’s legacy desktop collage tool into fluid, Spotify/Pinterest-style **Fashion Playlists**.
- 1-click addition from any product card.
- Direct sharing to **WhatsApp** (pre-encoded link) and **Instagram Story Card Generator** (editorial 9:16 story layout preview).
- **1-Click "Shop Entire Playlist"**: Adds all styled coordinates to the shopping bag simultaneously with bundle savings.

### 3. 🧬 Fashion DNA Personalization
- A 30-second interactive style profiler capturing preferred aesthetics (*Quiet Minimalist, Urban Streetwear, Ethnic Modern, Festive Glam*), color harmonies, silhouette fits, and budget brackets.
- Dynamically reshapes recommendations and badges matching catalog items with *"98% DNA Match"*.

### 4. 🧭 Mood-Based Fashion Discovery
- Dedicated editorial lookbooks curated for specific emotional contexts:
  - *Feeling Minimal* (Neutral French linens & tailoring)
  - *College Ready* (Heavyweight hoodies, vintage washed denim, chunky sneakers)
  - *Festive Mood* (Pure Chanderi silk, mirror-work shararas, Kundan jewellery)
  - *Date Night Chic* (Champagne satin bias skirts & blazers)
  - *Weekend Casual* (Sun-bleached resort poplins)

### 5. 🧩 Build My Outfit (Interactive Styling Canvas)
- Select any hero statement garment (e.g. Chanderi Anarkali or French Linen Blazer).
- The styling engine automatically coordinates matching bottoms, footwear, and accessories.
- Swap any coordinate live on screen.
- Real-time recalculation of bundle savings with an automatic **15% Complete-Look Discount**.

### 6. 🚪 My Digital Wardrobe
- Digitize pieces you already own.
- When evaluating new LimeRoad products, test pairing compatibility against your real-world closet staples.

### 7. 📏 Real Fit Customer Gallery
- Real Indian customer review photographs tagged with customer height (e.g. 5'3", 5'7"), size purchased, fit feel (*True to Size, Relaxed Fit*), and honest feedback to eliminate sizing anxiety and returns.

### 8. 📅 Occasion Fashion Calendar
- Chronological timeline of upcoming Indian cultural and lifestyle events (*Winter Wedding Season, College Fests, Diwali, Boardroom Summits*) with pre-curated wardrobe edits.

### 9. 📸 V-Mart In-Store Red Carpet Studio
- An experiential bridge for V-Mart's 400+ physical stores: fitting room photo stations with QR scan-in, an explicit customer consent workflow, and community spotlight showcase.

### 10. 🏬 Connected Retail Omni-Channel (Scan & Shop & Store Stock)
- **Scan & Shop Simulator:** Simulates scanning an in-store garment barcode to pull up digital reviews, styling playlists, and alternate sizes.
- **Find My Size in Store:** Checks simulated local stock at V-Mart stores across New Delhi, Lucknow, Noida, Bengaluru, and Jaipur.

### 11. 🤖 AI LimeStylist Assistant
- Embedded natural-language conversational stylist that understands contextual queries (*"Wedding guest outfit under ₹2,500"* or *"Casual Friday for college"*) and responds with catalog-grounded coordinates while strictly respecting budget ceilings.

### 12. 🏆 Fashion Challenges & Community Buzz
- Styling challenges (*"Style It Under ₹1,500"*, *"One Shirt, Three Looks"*) with store credit incentives.

### 13. 🎁 Fashion Wrapped 2026
- Personalized annual style recap slide deck analyzing user style archetype, signature color spectrum, and curation impact.

### 14. 💳 Realistic Cart & Prototype Checkout
- Full slide-out shopping bag drawer and comprehensive checkout flow with simulated address entry, home delivery vs. V-Mart Click & Collect, coupon engine (*LIMEFIRST*, *FASHION20*), simulated payment options (UPI, Card, COD), and confetti celebration.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 + TypeScript (Strict Type Safety) |
| **Build Tool** | Vite 8 (Lightning-fast HMR & optimized production chunking) |
| **Styling** | Tailwind CSS v3 (Custom editorial design system, typography hierarchy) |
| **Icons** | Lucide React |
| **Animations** | Canvas Confetti, CSS Keyframe Animations |
| **State & Storage** | React Context + LocalStorage Persistence |
| **Routing** | React Router v7 |

---

## 💻 Localhost Setup & Running

### Prerequisites
- Node.js (v18 or higher recommended, tested on Node v26)
- npm (v9 or higher)

### Installation Steps

1. **Clone or navigate to the project directory:**
   ```bash
   cd C:\Users\HP\limeroad-redesign
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   The development server will start immediately at:
   👉 **`http://localhost:5173/`**

4. **Production Build & Preview:**
   To test the production build locally:
   ```bash
   npm run build
   npm run preview
   ```

---

## 🌐 Deployment to Vercel

The prototype is prepared for seamless zero-config deployment to Vercel:

1. Push this repository to GitHub.
2. Import the project in the [Vercel Dashboard](https://vercel.com).
3. The build command `npm run build` and output directory `dist` are pre-configured.
4. `vercel.json` contains standard SPA routing rewrites to ensure clean direct page refreshes.

---

## 📚 Project Documentation

Explore in-depth documentation in the `docs/` directory:
- [docs/research.md](docs/research.md) — Comprehensive research on LimeRoad and V-Mart omni-channel context.
- [docs/design-decisions.md](docs/design-decisions.md) — Product design philosophy and UX rationale.
- [docs/assets-and-credits.md](docs/assets-and-credits.md) — Licensing and editorial asset attribution guide.
- [docs/prototype-limitations.md](docs/prototype-limitations.md) — Simulated sandbox systems and security boundaries.

---

## ⚖️ Independent Concept Disclaimer

*This project is an independent product design prototype created by Shashank Shekhar for presentation and evaluation purposes. It is not an official product of LimeRoad or V-Mart Retail Ltd. and does not claim official endorsement or sponsorship.*
