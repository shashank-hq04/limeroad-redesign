import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Layers,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  User,
  MapPin,
  Music2,
  EyeOff,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const featuresList = [
    {
      name: 'Feature 1: Price Hide / Price-Free Browsing',
      status: 'Fully Functional',
      desc: 'Allows shoppers to define a budget bracket and hide individual price tags while browsing, prioritizing cut, color, and fit without price bias.'
    },
    {
      name: 'Feature 2: Fashion Playlist (Scrapbook 2.0)',
      status: 'Fully Functional',
      desc: 'Evolves legacy collage Scrapbooks into Spotify/Pinterest-style modular playlists with WhatsApp sharing, Instagram Story card export, and 1-click bundle checkout.'
    },
    {
      name: 'Feature 3: Fashion DNA Personalization',
      status: 'Fully Functional',
      desc: '30-second onboarding quiz profiling aesthetic personas, colors, silhouettes, and budget, dynamically tagging items with match scores.'
    },
    {
      name: 'Feature 4: Mood-Based Discovery',
      status: 'Fully Functional',
      desc: 'Curated lookbooks for "Feeling Minimal", "Date Night", "Street Style", "College Ready", "Festive Mood", and "Weekend Casual".'
    },
    {
      name: 'Feature 5: Build My Outfit (Interactive Canvas)',
      status: 'Fully Functional',
      desc: 'Shoppers select a hero piece, and the engine coordinates matching bottoms, footwear, and accessories with instant swapping and a 15% complete-look discount.'
    },
    {
      name: 'Feature 6: My Digital Wardrobe',
      status: 'Fully Functional',
      desc: 'Shoppers digitize owned garments and test pairing compatibility with new LimeRoad catalog purchases.'
    },
    {
      name: 'Feature 7: Real Fit Customer Gallery',
      status: 'Fully Functional',
      desc: 'Real Indian customer photos with stated height, size purchased, and fit feel to eliminate sizing ambiguity.'
    },
    {
      name: 'Feature 8: Occasion Fashion Calendar',
      status: 'Fully Functional',
      desc: 'Timeline of upcoming weddings, college fests, corporate summits, and festivals with scheduled lookbooks.'
    },
    {
      name: 'Feature 9: V-Mart Red Carpet Studio',
      status: 'Fully Functional Prototype',
      desc: 'In-store fitting room photo booth simulator with customer consent workflow, submitting real looks to the community spotlight.'
    },
    {
      name: 'Feature 10: Online / Offline Integration',
      status: 'Fully Functional Prototype',
      desc: 'Simulated Scan & Shop barcode scanner, store inventory availability checker by PIN code, and store locator across 5 major Indian cities.'
    },
    {
      name: 'Feature 11: AI LimeStylist Assistant',
      status: 'Fully Functional Local Engine',
      desc: 'Natural language conversational stylist with budget ceiling enforcement and catalog-grounded suggestions.'
    },
    {
      name: 'Feature 12: Fashion Challenges & Community Buzz',
      status: 'Fully Functional',
      desc: 'Thematic styling challenges ("Style Under ₹1,500", "One Shirt 3 Looks") with reward credits.'
    },
    {
      name: 'Feature 13: Fashion Wrapped 2026',
      status: 'Fully Functional',
      desc: 'Personalized interactive annual style recap and shareable persona summary.'
    },
    {
      name: 'Feature 14: Complete Cart & Checkout Prototype',
      status: 'Fully Functional Sandbox',
      desc: 'Full shopping bag with line item editing, coupon discount engine (LIMEFIRST, FASHION20), simulated payment options (UPI, Card, COD), order ID generation, and confetti celebration.'
    },
    {
      name: 'Feature 15: Garment Comparison Tool (/compare)',
      status: 'Fully Functional',
      desc: 'Side-by-side spec comparison table for 2 to 4 garments analyzing fabric, fit, pattern, discount, occasion, and V-Mart store pickup availability with floating quick dock.'
    },
    {
      name: 'Feature 16: Customer Account & Address Book Center (/account)',
      status: 'Fully Functional',
      desc: 'Complete account portal with editable profile information, multi-address book management (add, edit, delete, set default), order history shortcuts, and Style DNA calibration.'
    },
    {
      name: 'Feature 17: Multi-Stage Order Tracking & Returns (/orders)',
      status: 'Fully Functional',
      desc: 'Comprehensive post-purchase tracking center with 5-stage timeline, order search & status filters, simulated cancellation, and 7-day doorstep size exchange / return request modals.'
    },
    {
      name: 'Feature 18: 24/7 Help & Support Center (/help)',
      status: 'Fully Functional',
      desc: 'Instant search knowledge base with accordion FAQs categorized by Orders, Delivery, Returns, Sizes, and V-Mart Hubs, plus interactive concierge support ticket submission.'
    },
    {
      name: 'Feature 19: 3-State Theme Engine (System / Light / Dark)',
      status: 'Fully Functional',
      desc: 'Intelligent color scheme engine supporting OS auto-detection (prefers-color-scheme listener), explicit light/dark overrides, persistent localStorage state, and smooth dark-mode styling across all UI surfaces.'
    },
    {
      name: 'Feature 20: Preferences Center & Local Analytics Event Bus (/settings)',
      status: 'Fully Functional',
      desc: 'System preferences, Style DNA recalibration, accessibility toggles (reduced motion, large fonts), privacy controls, and local analytics event dispatching.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header Profile */}
      <div className="bg-linear-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white rounded-3xl p-8 sm:p-12 border border-zinc-800 shadow-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Product Design Case Study & Prototype</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
          LimeRoad — Reimagined
        </h1>
        <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-light max-w-2xl">
          An independent UX/UI redesign concept and interactive prototype created by{' '}
          <strong className="text-white font-bold">Shashank Shekhar</strong>, demonstrating how
          LimeRoad's shopping experience can be transformed through thoughtful discovery, fashion
          personalization, and deep integration with V-Mart Retail’s physical stores.
        </p>

        <div className="pt-4 border-t border-zinc-800 flex flex-wrap gap-4 text-xs text-zinc-400">
          <span>
            <strong>Concept Lead:</strong> Shashank Shekhar
          </span>
          <span>•</span>
          <span>
            <strong>Project Type:</strong> Independent UX/UI Concept Prototype
          </span>
          <span>•</span>
          <span>
            <strong>Tech Stack:</strong> React 19, TypeScript, Vite, Tailwind CSS
          </span>
        </div>
      </div>

      {/* Core Design Philosophy */}
      <section className="space-y-4">
        <h2 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white">
          The Design Philosophy: Discovery Over Discount Fatigue
        </h2>
        <div className="prose text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed space-y-3">
          <p>
            Mainstream Indian fashion e-commerce platforms have largely become repetitive discount
            bazaars. Flashing timers, discount banners, and endless tabular grids trigger cognitive
            exhaustion, leading customers to reduce clothing choices down to pure price comparisons.
          </p>
          <p>
            When V-Mart Retail acquired LimeRoad in late 2022, a unique strategic opportunity emerged:
            combining LimeRoad’s celebrated social commerce DNA (the legendary Scrapbook tool) with
            V-Mart’s nationwide physical retail footprint across Tier-II, III, and IV Indian cities.
          </p>
          <p>
            This prototype demonstrates how that vision can be brought to life through clean editorial
            aesthetics, customer-controlled Price-Free browsing, fluid Fashion Playlists, interactive outfit
            construction, and seamless online-offline store check-ins.
          </p>
        </div>
      </section>

      {/* Complete Feature Verification Matrix */}
      <section className="space-y-6">
        <div className="border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <h2 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white">
            Interactive Feature Verification Matrix
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Every feature described in the master design brief has been built, connected, and tested.
          </p>
        </div>

        <div className="space-y-3">
          {featuresList.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-xs text-zinc-900 dark:text-white">{item.name}</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Prototype Status & Ethical Boundaries */}
      <section className="p-6 rounded-3xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-300 space-y-3">
        <h3 className="font-bold text-sm text-zinc-900 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>Independent Prototype Disclaimer & Ethical Scope</span>
        </h3>
        <p className="leading-relaxed">
          This project is an independent design concept created by Shashank Shekhar for presentation,
          discussion, and evaluation purposes. It is not an official product of LimeRoad or V-Mart
          Retail Ltd., and does not claim official endorsement or sponsorship.
        </p>
        <p className="leading-relaxed">
          All transactional flows, inventory counts, store stock checks, and payment methods are
          simulated client-side with complete safety. No real banking credentials or credit cards are
          collected. All user preferences, cart items, and playlists persist smoothly in your browser's
          local storage.
        </p>
      </section>

      {/* Return to Prototype */}
      <div className="pt-4 flex justify-between items-center text-xs">
        <Link to="/" className="text-emerald-700 font-bold hover:underline flex items-center gap-1">
          <span>← Back to LimeRoad Homepage</span>
        </Link>
        <Link
          to="/women"
          className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm flex items-center gap-2"
        >
          <span>Experience Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
