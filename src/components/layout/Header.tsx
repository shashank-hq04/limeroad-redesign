import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  Sparkles,
  MapPin,
  Menu,
  X,
  Compass,
  Layers,
  Bot,
  User,
  Music2,
  Calendar,
  Camera,
  Shirt
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { PriceHideControl } from '../common/PriceHideControl';

export const Header: React.FC = () => {
  const {
    cartCount,
    wishlist,
    setIsCartDrawerOpen,
    fashionDNA,
    setIsFashionDNAModalOpen,
    priceHideEnabled
  } = useShop();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchFocused(false);
    }
  };

  const popularSearches = [
    'Chanderi Anarkali',
    'Linen Blazer',
    'V-Mart Denim',
    'Kundan Earrings',
    'Satin Midi Skirt',
    'Streetwear Hoodie'
  ];

  const navLinks = [
    { label: 'All Collection', path: '/women' },
    { label: 'Fashion Playlists', path: '/playlists', icon: Music2, highlight: true },
    { label: 'Build My Outfit', path: '/outfit-builder', icon: Layers, highlight: true },
    { label: 'AI LimeStylist', path: '/fashion-assistant', icon: Bot, isNew: true },
    { label: 'Moods', path: '/moods', icon: Compass },
    { label: 'Real Fit Gallery', path: '/real-fit', icon: User },
    { label: 'V-Mart Red Carpet', path: '/stores', icon: Camera },
    { label: 'Digital Wardrobe', path: '/wardrobe', icon: Shirt },
    { label: 'Fashion Calendar', path: '/calendar', icon: Calendar },
    { label: 'About Concept', path: '/about' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200/80 transition-all">
      {/* Topmost Concept & Omni Utility Bar */}
      <div className="bg-zinc-900 text-zinc-300 px-4 py-1.5 text-[11px] font-medium flex items-center justify-between border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[9px] tracking-wider uppercase border border-emerald-500/30">
            Independent Concept
          </span>
          <span className="text-zinc-300 hidden sm:inline">
            LimeRoad Reimagined UX/UI Prototype • Concept by Shashank Shekhar
          </span>
          <span className="text-zinc-400 sm:hidden">LimeRoad Concept • Shashank Shekhar</span>
        </div>

        <div className="flex items-center gap-4 text-zinc-400">
          <button
            onClick={() => setIsFashionDNAModalOpen(true)}
            className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
          >
            <Sparkles className="w-3 h-3 text-emerald-400" />
            <span>
              {fashionDNA.isCompleted ? 'Style DNA: Active (98%)' : 'Personalize Fashion DNA'}
            </span>
          </button>
          <span className="text-zinc-700 hidden md:inline">|</span>
          <Link
            to="/stores"
            className="hidden md:flex items-center gap-1 hover:text-white transition-colors"
          >
            <MapPin className="w-3 h-3 text-amber-400" />
            <span>V-Mart Omni Stores</span>
          </Link>
          <span className="text-zinc-700 hidden md:inline">|</span>
          <Link to="/about" className="hidden lg:inline hover:text-white transition-colors">
            Design Case Study
          </Link>
        </div>
      </div>

      {/* Primary Brand & Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-emerald-800 to-emerald-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <span className="font-serif font-black text-lg tracking-tight">L</span>
            <div className="w-1.5 h-1.5 rounded-full bg-lime-400 ml-0.5 -mt-2" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-serif font-black text-xl tracking-tight text-zinc-900 group-hover:text-emerald-800 transition-colors">
                LimeRoad
              </span>
              <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 px-1 py-0.2 rounded">
                2.0
              </span>
            </div>
            <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-400 block -mt-1">
              A V-Mart Experience
            </span>
          </div>
        </Link>

        {/* Global Search Bar */}
        <div className="relative flex-1 max-w-xl hidden md:block">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search by outfit, mood, occasion or fabric... (e.g. Sangeet Kurta)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-full bg-zinc-100/80 hover:bg-zinc-100 focus:bg-white border border-transparent focus:border-emerald-500 focus:outline-none transition-all"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-2.5" />
          </form>

          {/* Search suggestions dropdown */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-zinc-100 p-4 z-50 animate-fadeIn">
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                Popular Discoveries
              </span>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onMouseDown={() => {
                      setSearchQuery(term);
                      navigate(`/search?q=${encodeURIComponent(term)}`);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-emerald-50 hover:text-emerald-800 text-zinc-700 text-xs font-medium transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
              <div className="border-t border-zinc-100 pt-2 flex items-center justify-between text-xs text-zinc-500">
                <span>Browse by vibe:</span>
                <Link
                  to="/moods"
                  className="text-emerald-700 font-semibold hover:underline"
                  onMouseDown={() => navigate('/moods')}
                >
                  Explore 7 Fashion Moods →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Price Hide Pill */}
          <PriceHideControl compact />

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative p-2 rounded-xl text-zinc-700 hover:text-rose-600 hover:bg-zinc-100 transition-colors"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart Bag */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="relative flex items-center gap-2 p-2 sm:px-3 sm:py-2 rounded-xl bg-zinc-900 hover:bg-emerald-700 text-white transition-colors shadow-sm"
            title="View Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-xs font-bold hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-white text-[11px] font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-zinc-700 hover:bg-zinc-100"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="hidden md:block border-t border-zinc-100 bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'text-emerald-800 bg-emerald-50 shadow-2xs'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5 opacity-80" />}
                <span>{item.label}</span>
                {item.isNew && (
                  <span className="text-[9px] uppercase font-bold tracking-wider px-1 rounded bg-amber-100 text-amber-800">
                    AI
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white p-4 space-y-3 animate-fadeIn">
          {/* Mobile search */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search fashion, outfits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-zinc-100 border border-zinc-200"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
          </form>

          <div className="grid grid-cols-2 gap-2 pt-2">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50 border border-zinc-100 text-xs font-semibold text-zinc-800 hover:bg-emerald-50 hover:text-emerald-800"
                >
                  {Icon && <Icon className="w-4 h-4 text-emerald-600" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
