# Customer Journey Architecture & Validation Map

**Project:** LimeRoad — A Reimagined Fashion Shopping Experience  
**Concept Designer:** Shashank Shekhar  

---

## Journey A: First-Time Fashion Discovery & Conversion
1. **Entry:** Lands on modernized Homepage (`/`).
2. **Contextual Onboarding:** Views the *LimeRoad 2.0 Editorial Story* and can optionally take the 30-second *Fashion DNA Quiz* (or skip).
3. **Exploration:** Browses *Trending Pieces*, *Shop by Fashion Mood*, or uses predictive search for *"Chanderi Anarkali"*.
4. **Evaluation:** Opens Product Detail Page (`/product/lr-eth-01`), views multi-angle gallery, checks PIN code delivery estimate, reviews the *Real Fit Customer Gallery* to see sizing on someone 5'4", and opens the *Size & Fit Assistant*.
5. **Selection:** Chooses Size M and color Sage Green, adds to shopping bag.
6. **Cart Review:** Opens slideout cart drawer, views free shipping progress, applies coupon `LIMEFIRST` for 10% savings.
7. **Checkout:** Selects Doorstep Express Delivery, enters delivery details, chooses simulated UPI payment.
8. **Confirmation:** Views celebratory confetti blast and receives verified simulated Order ID (e.g. `LR-VM-948120`).

---

## Journey B: Returning Customer & Re-Engagement
1. **Entry:** Returns to website; local storage restores previous session.
2. **Personalized Feed:** Homepage automatically surfaces "Recommended for Your Style DNA" (e.g. 98% match badges).
3. **Recently Viewed Rail:** Immediately spots pieces inspected during last session on both the Homepage and PDP.
4. **Saved Playlists:** Opens personal playlist *"Campus Casuals"* or Wishlist to resume curation.
5. **Fast Add:** Adds saved pieces directly into cart with persistent coupon state.

---

## Journey C: Fashion Playlist (Scrapbook 2.0) Social Curator
1. **Discovery:** Clicks *"Fashion Playlists"* in the top navigation.
2. **Inspiration:** Browses community collections like *"The Sangeet & Reception Edit"*.
3. **Creation:** Clicks *"+ Create New Fashion Playlist"*, names it *"Monochrome Office Edit"*, and adds a description.
4. **Curating:** Navigates the catalog and taps the *Music2* icon on blazers, trousers, and totes to populate the collection.
5. **Social Sharing:** Opens playlist detail, clicks *Copy Link* for clipboard, *WhatsApp* for pre-formatted deep-link, or *IG Story Card* to render a 9:16 high-fashion editorial preview for Instagram.
6. **1-Click Commerce:** A friend receives the playlist link and taps *"Shop Entire Look"* to add all 4 styled coordinates into their bag simultaneously.

---

## Journey D: Budget-Conscious Shopper (Price Hide Engine)
1. **Trigger:** Shopper flips the top header switch: `[ Price Hide | Price On ]`.
2. **Budget Bracket:** Selects budget bracket `₹1,000 – ₹1,500`.
3. **Unbiased Browsing:** Listing cards display items strictly within budget while masking individual price tags with an elegant *"Price Masked • In Budget"* badge. Attention shifts to cut, fabric, and silhouette.
4. **Selective Reveal:** Taps *"Reveal"* on a Slub Cotton Shirt to inspect its exact price (₹999).
5. **Global Re-Hide Guarantee:** Flips the master switch to *Price On* to view all prices, and flips it back to *Price Hide*. The state machine immediately re-masks all products including previously revealed ones!
6. **Cart Transparency:** Adds the item to bag where exact pricing, GST, and delivery fees remain 100% transparent.

---

## Journey E: Offline-to-Online Omni-Channel Shopper
1. **Discovery:** Shopper visits a physical V-Mart retail store (e.g. Connaught Place New Delhi or Hazratganj Lucknow).
2. **Scan & Shop:** Uses the simulated in-store tag scanner on phone to scan a garment tag, pulling up online verified reviews, styling tips, and alternate warehouse sizes.
3. **Red Carpet Studio:** Steps into the in-store Red Carpet photo booth, takes a photo, reviews the privacy consent prompt, and submits to the community spotlight.
4. **Store Pickup:** Orders online with *V-Mart Click & Collect* for same-day local store counter pickup.

---

## Journey F: Post-Purchase Customer (Order Tracking & Returns)
1. **Order Center:** Navigates to `/account` or `/orders`.
2. **Tracking Timeline:** Opens order details to inspect real-time simulated logistics steps (*Order Placed → Confirmed → Packed → Shipped → Out for Delivery → Delivered*).
3. **Simulated Cancellation:** For orders in processing state, user can cancel with 1 click and receive confirmation.
4. **Return & Exchange Simulation:** For delivered items, user initiates a 7-day return/exchange request with reason selection (*Size too small, Color differs, Changed mind*) with instant confirmation.
5. **Support Connection:** Can jump straight into `/help` with pre-filled order context for customer support questions.

---
*Maintained by Shashank Shekhar.*
