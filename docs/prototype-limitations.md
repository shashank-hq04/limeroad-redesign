# Prototype Limitations & Simulated Behaviors

**Project:** LimeRoad — A Reimagined Fashion Shopping Experience  
**Concept Designer:** Shashank Shekhar  

---

## 1. Scope & Execution Boundaries

This project is an **interactive, client-side product prototype** built to demonstrate product vision, customer-centric interactions, and omni-channel features. To ensure maximum reliability, security, and portability on localhost without external API dependencies or security risks, certain systems use high-fidelity simulation:

### 1. Payment Processing (Simulated)
- **Status:** Simulated sandbox flow.
- **Behavior:** Users can select UPI (GPay/PhonePe/Paytm), Credit/Debit Card, NetBanking, or Cash on Delivery. Order placement simulates a 1-second processing state and renders a complete, verified order receipt with simulated Order ID and tracking details.
- **Reasoning:** Prototype strictly avoids collecting real credit card details, CVVs, or connecting live banking gateways.

### 2. Physical Inventory & Store Stock (Simulated)
- **Status:** Simulated real-time store availability.
- **Behavior:** The "Find My Size in V-Mart Store" and Store Finder features use realistic data models representing actual Indian cities (Delhi NCR, Lucknow, Mumbai, Bengaluru, Jaipur, Patna, etc.). Stock status (e.g. "2 units left in size M at V-Mart Connaught Place") is generated from local state models.
- **Reasoning:** Live physical store ERP/SAP integrations are proprietary and inaccessible outside V-Mart corporate VPNs.

### 3. AI LimeStylist Assistant (Local Intelligence Model)
- **Status:** Intelligent local catalog matching engine.
- **Behavior:** Evaluates natural language input against catalog attributes (occasion, price ceiling, category, color, fit) with natural conversational styling explanations. Does not require external OpenAI/Gemini API keys, avoiding rate limits, token billing, or credential exposure.

### 4. User Accounts & State Persistence
- **Status:** High-fidelity browser persistence via `localStorage`.
- **Behavior:** All user changes—including Cart items, Wishlist status, created Fashion Playlists, Fashion DNA style profiles, Digital Wardrobe additions, custom outfits, and Price Hide settings—persist reliably across page reloads and browser sessions.
- **Reset Option:** A "Reset Demo State" button is available in the footer to restore pristine demo data whenever presenting to stakeholders.

### 5. Social Sharing
- **Status:** Functional web link copying and WhatsApp deep-linking.
- **Behavior:** "Copy Link" places the shareable URL directly into the system clipboard with toast feedback; "WhatsApp Share" constructs a valid `whatsapp://send?text=...` URI; "Instagram Story" renders an editorial story card view suitable for screenshotting or sharing.

---
*Created by Shashank Shekhar.*
