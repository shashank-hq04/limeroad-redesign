# Project LimeRoad 2.0 / 3.0 — Product Metrics & KPI Architecture

> **Concept & Product Design Lead:** Shashank Shekhar  
> **Status:** Production-Ready Interactive Concept Prototype  
> **Target Audience:** LimeRoad & V-Mart Retail Product, Design & Growth Leadership  

---

## 1. Executive Summary: The Business Case for Thoughtful Discovery

Mainstream Indian fashion e-commerce platforms have converged on a single high-churn paradigm: **Discount Fatigue**. By relying on flashing timers, omnipresent percentage-off banners, and repetitive tabular product grids, conventional platforms train customers to view fashion exclusively as a commodity where price is the sole decision factor.

Project LimeRoad 2.0 / 3.0 reverses this trajectory by creating high-intent, aesthetic-driven product discovery. Through the **Price Hide state engine**, **Modular Fashion Playlists (Scrapbook 2.0)**, **Interactive Outfit Studio**, and **Omni-Channel V-Mart Click & Collect Hubs**, the platform unlocks superior customer lifetime value (LTV) and reduces unit return rates.

---

## 2. Core KPI Hierarchy

```mermaid
graph TD
    NorthStar["North Star: Healthy Fashion LTV & Reduced Return Friction"]
    
    NorthStar --> Discovery["1. Discovery Depth & Engagement"]
    NorthStar --> Conversion["2. Aesthetic Conversion Efficiency"]
    NorthStar --> Omni["3. Omni-Channel Retail Synergies"]
    NorthStar --> Retention["4. Post-Purchase Satisfaction & Unit Economics"]
    
    Discovery --> D1["Playlist Creation & Remix Rate: Target > 18%"]
    Discovery --> D2["Time-in-Catalog / Look-Exploration: +42%"]
    Discovery --> D3["Outfit Studio Look Completion: Target > 24%"]
    
    Conversion --> C1["Price Hide Conversion Index: +14% Net GMV"]
    Conversion --> C2["3-Piece Look Bundle Take-Rate: 28% of Carts"]
    Conversion --> C3["Search-to-Detail Engagement: > 65%"]
    
    Omni --> O1["In-Store Click & Collect Ratio: 32% of Orders"]
    Omni --> O2["Store Fitting Room Trial Conversions: 74%"]
    Omni --> O3["Offline-to-Online QR Onboarding: +25k MAU/Month"]
    
    Retention --> R1["Doorstep Sizing Return Drop: -35% (Real Fit Engine)"]
    Retention --> R2["Repeat Purchase Frequency: 2.8x / Year"]
    Retention --> R3["Customer Satisfaction (CSAT): 4.8 / 5.0"]
```

---

## 3. Metric Definitions & Measurement Framework

### 3.1. Discovery & Social Commerce Metrics

| Metric | Definition | Baseline (Legacy LR) | Reimagined 2.0 Target | Measurement Mechanism |
| :--- | :--- | :--- | :--- | :--- |
| **Playlist Creation Rate** | % of active sessions that save or remix an outfit into a Fashion Playlist. | 4.2% (Scrapbook 1.0) | **18.5%** | Tracked via `add_to_playlist` event in local telemetry. |
| **Outfit Studio Completion** | % of users who add a recommended 3-piece combo to bag with the 15% discount. | N/A (New Feature) | **26.0%** | Tracked via `complete_outfit_look` event. |
| **Aesthetic Browse Ratio** | Ratio of items viewed with Price Hide enabled vs prices revealed. | 0% | **58% in Price Hide** | Tracked via `toggle_price_hide` state machine events. |
| **Garment Comparison Depth** | % of shoppers comparing 2–4 spec matrices before purchasing ethnic/formal wear. | 1.1% | **14.2%** | Tracked via `/compare` navigation and `compare_garments`. |

### 3.2. Financial & Conversion Metrics

| Metric | Strategic Significance | Projected Impact |
| :--- | :--- | :--- |
| **Average Order Value (AOV)** | Driven up by 3-piece bundle discounts in Outfit Studio and 1-click Playlist purchasing. | **+38%** (From ₹1,250 to ₹1,725) |
| **Discount Sensitivity Index** | Measuring if users buy higher-margin items when prices are concealed during visual selection. | **-22%** price resistance |
| **Cart Abandonment Rate** | Mitigated by instant store inventory visibility and clear PIN code delivery timelines. | Reduced from 71% to **54%** |

### 3.3. Omni-Channel V-Mart Store KPIs

| Metric | Definition | Value for V-Mart Retail Ltd. |
| :--- | :--- | :--- |
| **Click & Collect Adoption** | % of checkouts selecting "Collect at V-Mart Store". | Zero-shipping logistics cost, guaranteed footfall into physical stores. |
| **In-Store Upsell Rate** | Customers picking up online orders who buy an additional item at the retail counter. | **29% of Click & Collect pickups** generate incremental brick-and-mortar GMV. |
| **Red Carpet Photo Booth Participation** | Shoppers who snap outfits in store fitting rooms and publish looks to the Real Fit gallery. | Organic, high-trust user-generated content (UGC) with zero production expense. |

---

## 4. Local Telemetry & Analytics Event Bus Architecture

The prototype includes an in-browser event logging bus accessible via `useShop().trackEvent(name, payload)` and viewable in the browser developer console:

```typescript
export interface AnalyticsEvent {
  name: string;
  timestamp: string;
  payload?: Record<string, any>;
}
```

### Telemetry Event Dictionary:

1. `toggle_price_hide`: Logged whenever global Price-Free browsing is toggled on/off or budget bounds are altered.
2. `reveal_item_price`: Logged when an individual product's concealed price tag is revealed.
3. `add_to_playlist`: Logged when a garment is added to an existing or newly created playlist.
4. `add_to_comparison`: Logged when an item is added to the 4-item comparison tray.
5. `remove_from_comparison`: Logged when an item is cleared from comparison.
6. `view_size_assistant`: Logged when a user opens the interactive size calculator modal.
7. `complete_demo_order`: Logged at checkout completion with order ID, total value, and delivery mode.
8. `cancel_order`: Logged when an order is cancelled client-side.
9. `request_return`: Logged when a doorstep return or size exchange is requested.

---

## 5. Post-Purchase Unit Economics: Tackling the Sizing Return Crisis

In Indian fashion e-commerce, reverse logistics and sizing returns erode between **25% and 35% of total gross margins**.

### LimeRoad 2.0 Solution & Impact:
1. **Real Fit Engine:** Real Indian customer reviews with verified height, body proportions, and size purchased.
2. **Interactive Size Assistant:** Bust, waist, and height calculator recommending precise fits (XS through XXL).
3. **In-Store Fitting Room Reserve:** Customers can hold items at a local V-Mart hub and try them on prior to billing.
4. **Projected Result:** Return rates drop from industry average **32%** down to **19.5%**, generating substantial operational cost savings for V-Mart logistics.
