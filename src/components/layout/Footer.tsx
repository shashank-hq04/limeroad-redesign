import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  RotateCcw,
  Sparkles,
  MapPin,
  ShieldCheck,
  Truck,
  Heart,
  ArrowRight,
  RefreshCw,
  ExternalLink,
  Package,
  HelpCircle,
  Settings,
  Scale,
  User
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Footer: React.FC = () => {
  const { resetAllState, showToast } = useShop();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      showToast(`Subscribed ${email} to weekly Style Edits!`, 'success');
      setEmail('');
    }
  };

  return (
    <footer className="bg-zinc-950 text-zinc-300 pt-16 pb-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Value Proposition Banners */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-zinc-800 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white">Social Fashion Discovery</h5>
              <p className="text-zinc-400 mt-0.5">Scrapbook 2.0 & Community Playlists</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white">400+ V-Mart Stores Linked</h5>
              <p className="text-zinc-400 mt-0.5">Scan in-store & check real-time stock</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white">Express Delivery & Free Returns</h5>
              <p className="text-zinc-400 mt-0.5">7-day doorstep exchange</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white">100% Verified Quality</h5>
              <p className="text-zinc-400 mt-0.5">Curated artisan handlooms & textiles</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 py-12 border-b border-zinc-800">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-linear-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-white">
                <span className="font-serif font-black text-base">L</span>
              </div>
              <span className="font-serif font-bold text-xl text-white">LimeRoad</span>
              <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/40">
                Reimagined 2.0
              </span>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              An independent product design concept exploring the future of social e-commerce,
              Price-Free browsing, and omni-channel retail integration with V-Mart Retail Ltd.
            </p>

            <div className="pt-2">
              <span className="text-xs font-semibold text-zinc-200 block mb-2">
                Stay updated with weekly Style Edits
              </span>
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-colors shrink-0"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Core Navigation */}
          <div className="space-y-3 text-xs">
            <h6 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Fashion Discovery
            </h6>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <Link to="/women" className="hover:text-emerald-400 transition-colors">
                  Ethnic & Western Catalog
                </Link>
              </li>
              <li>
                <Link to="/playlists" className="hover:text-emerald-400 transition-colors">
                  Fashion Playlists (Scrapbook 2.0)
                </Link>
              </li>
              <li>
                <Link to="/outfit-builder" className="hover:text-emerald-400 transition-colors">
                  Interactive Outfit Canvas
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-emerald-400 transition-colors">
                  Garment Comparison Tool
                </Link>
              </li>
              <li>
                <Link to="/moods" className="hover:text-emerald-400 transition-colors">
                  Mood-Based Collections
                </Link>
              </li>
              <li>
                <Link to="/real-fit" className="hover:text-emerald-400 transition-colors">
                  Real Fit Customer Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer & Account Suite */}
          <div className="space-y-3 text-xs">
            <h6 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Account & Support
            </h6>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <Link to="/account" className="hover:text-emerald-400 transition-colors">
                  My Profile & Addresses
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-emerald-400 transition-colors">
                  Track Orders & Returns
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-emerald-400 transition-colors">
                  24/7 Help Center & FAQs
                </Link>
              </li>
              <li>
                <Link to="/settings" className="hover:text-emerald-400 transition-colors">
                  Preferences & Dark Mode
                </Link>
              </li>
              <li>
                <Link to="/stores" className="hover:text-emerald-400 transition-colors">
                  V-Mart Click & Collect Hubs
                </Link>
              </li>
              <li>
                <Link to="/wardrobe" className="hover:text-emerald-400 transition-colors">
                  My Digital Wardrobe
                </Link>
              </li>
            </ul>
          </div>

          {/* Concept & Presentation Tools */}
          <div className="space-y-3 text-xs">
            <h6 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Concept Project
            </h6>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <span>Design Case Study</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
              <li className="pt-2">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block mb-1">
                  Concept Designer:
                </span>
                <span className="text-zinc-200 font-semibold">Shashank Shekhar</span>
              </li>
              <li className="pt-3">
                <button
                  type="button"
                  onClick={resetAllState}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 text-[11px] font-medium transition-colors"
                >
                  <RefreshCw className="w-3 h-3 text-emerald-400" />
                  <span>Reset Demo State</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p className="text-center md:text-left">
            © 2026 Shashank Shekhar. Independent UI/UX Redesign Prototype. This project is not affiliated
            with, endorsed by, or commissioned by LimeRoad or V-Mart Retail Ltd.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-zinc-300">
              Design Architecture
            </Link>
            <span>•</span>
            <span className="text-emerald-500 font-semibold">Ready for Presentation</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
