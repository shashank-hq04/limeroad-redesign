import React, { useState, useEffect, useRef } from 'react';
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
  Shirt,
  Sun,
  Moon,
  Laptop,
  Scale,
  Settings,
  HelpCircle,
  ChevronDown,
  ArrowRight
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
    priceHideEnabled,
    themeMode,
    setThemeMode,
    effectiveTheme,
    comparisonIds,
    userProfile
  } = useShop();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();
  const location = useLocation();

  // Close menus on navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMoreMenuOpen(false);
  }, [location.pathname]);

  // Handle outside click for "More" menu
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target as Node)) {
        setIsMoreMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchFocused(false);
    }
  };

  const cycleTheme = () => {
    if (themeMode === 'system') {
      setThemeMode('light');
    } else if (themeMode === 'light') {
      setThemeMode('dark');
    } else {
      setThemeMode('system');
    }
  };

  const popularSearches = [
    'Chanderi Anarkali',
    'Linen Blazer',
    'V-Mart Denim',
    'Kundan Earrings',
    'Satin Midi Skirt',
    'College Hoodie'
  ];

  // Core high-intent navigation links
  const primaryNavLinks = [
    { label: 'All Collection', path: '/women' },
    { label: 'Playlists', path: '/playlists', icon: Music2 },
    { label: 'Outfit Studio', path: '/outfit-builder', icon: Layers },
    { label: 'Moods', path: '/moods', icon: Compass },
    { label: 'Real Fit', path: '/real-fit', icon: User },
    { label: 'AI Stylist', path: '/fashion-assistant', icon: Bot, isNew: true },
    { label: 'V-Mart Stores', path: '/stores', icon: MapPin }
  ];

  // Secondary tools grouped inside "More" to eliminate horizontal crowding
  const secondaryNavLinks = [
    { label: 'Digital Wardrobe', path: '/wardrobe', icon: Shirt, desc: 'Mix owned clothes with catalog' },
    { label: 'Garment Comparison', path: '/compare', icon: Scale, desc: 'Side-by-side spec comparison', badge: comparisonIds.length > 0 ? comparisonIds.length : undefined },
    { label: 'Occasion Calendar', path: '/calendar', icon: Calendar, desc: 'Upcoming weddings & festivals' },
    { label: 'Help & FAQs', path: '/help', icon: HelpCircle, desc: 'Shipping, returns & live support' },
    { label: 'Design Case Study', path: '/about', icon: Sparkles, desc: 'Project vision & credits' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-stone-200/70 dark:border-zinc-800/80 transition-colors duration-200">
      {/* 1. Sleek Editorial Top Utility Bar */}
      <div className="bg-stone-950 dark:bg-black text-stone-300 px-4 sm:px-6 py-1.5 text-[11px] font-medium flex items-center justify-between border-b border-stone-800/80">
        <div className="flex items-center gap-2.5">
          <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[9px] tracking-wider uppercase border border-emerald-500/30">
            Independent Concept
          </span>
          <span className="text-stone-300 hidden sm:inline">
            LimeRoad Reimagined UX/UI Prototype • Concept by Shashank Shekhar
          </span>
          <span className="text-stone-400 sm:hidden">LimeRoad • Shashank Shekhar</span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 text-stone-400">
          <button
            onClick={() => setIsFashionDNAModalOpen(true)}
            className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
          >
            <Sparkles className="w-3 h-3 text-emerald-400" />
            <span className="hidden sm:inline">
              {fashionDNA.isCompleted ? 'Style DNA: Active (98%)' : 'Personalize Style DNA'}
            </span>
          </button>
          
          <span className="text-stone-700 hidden md:inline">|</span>
          
          <Link
            to="/stores"
            className="hidden md:flex items-center gap-1 hover:text-white transition-colors"
          >
            <MapPin className="w-3 h-3 text-amber-400" />
            <span>400+ V-Mart Stores</span>
          </Link>
          
          <span className="text-stone-700 hidden md:inline">|</span>
          
          {/* Theme switcher */}
          <button
            onClick={cycleTheme}
            className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-800/70 hover:bg-stone-700 text-stone-300 transition-colors text-[10px]"
            title={`Current theme: ${themeMode} (${effectiveTheme}). Click to cycle.`}
          >
            {themeMode === 'system' ? (
              <>
                <Laptop className="w-3 h-3 text-sky-400" />
                <span>Auto</span>
              </>
            ) : themeMode === 'dark' ? (
              <>
                <Moon className="w-3 h-3 text-amber-400" />
                <span>Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3 h-3 text-amber-400" />
                <span>Light</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. Primary Brand & Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-800 via-emerald-700 to-emerald-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <span className="font-serif font-black text-lg tracking-tight">L</span>
            <div className="w-1.5 h-1.5 rounded-full bg-lime-400 ml-0.5 -mt-2" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-black text-xl tracking-tight text-stone-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                LimeRoad
              </span>
              <span className="text-[9px] uppercase font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-200 dark:border-emerald-800">
                2.0
              </span>
            </div>
            <span className="text-[9px] uppercase font-bold tracking-widest text-stone-400 dark:text-zinc-500 block -mt-1">
              A V-Mart Experience
            </span>
          </div>
        </Link>

        {/* Global Search Bar (Center) */}
        <div className="relative flex-1 max-w-lg hidden md:block">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search by outfit, mood, occasion or fabric... (e.g. Sangeet Kurta)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              className="w-full pl-9 pr-8 py-2 text-xs rounded-full bg-stone-100/80 dark:bg-zinc-900/90 hover:bg-stone-100 dark:hover:bg-zinc-850 focus:bg-white dark:focus:bg-zinc-900 text-stone-900 dark:text-zinc-100 border border-transparent focus:border-emerald-500/80 dark:focus:border-emerald-500/80 focus:outline-none transition-all shadow-inner"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {/* Search suggestions dropdown */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-stone-100 dark:border-zinc-800 p-4 z-50 animate-fadeIn">
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-2">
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
                    className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-emerald-800 dark:hover:text-emerald-300 text-stone-700 dark:text-zinc-300 text-xs font-medium transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
              <div className="border-t border-stone-100 dark:border-zinc-800 pt-2 flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
                <span>Browse by context:</span>
                <Link
                  to="/moods"
                  className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
                  onMouseDown={() => navigate('/moods')}
                >
                  Explore 7 Fashion Moods →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Action Controls (Right) */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Price Hide Switch: Compact & Modern */}
          <PriceHideControl compact />

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative p-2 rounded-xl text-stone-700 dark:text-zinc-300 hover:text-rose-600 hover:bg-stone-100 dark:hover:bg-zinc-900 transition-colors"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Account Profile Link */}
          <Link
            to="/account"
            className="p-1.5 rounded-xl hover:bg-stone-100 dark:hover:bg-zinc-900 text-stone-700 dark:text-zinc-300 flex items-center gap-1.5 transition-colors"
            title="My Account"
          >
            <img
              src={userProfile.avatar}
              alt={userProfile.name}
              className="w-7 h-7 rounded-full object-cover ring-2 ring-emerald-500/20"
            />
            <span className="text-xs font-semibold hidden xl:inline max-w-[80px] truncate text-stone-900 dark:text-zinc-200">
              {userProfile.name.split(' ')[0]}
            </span>
          </Link>

          {/* Cart Bag */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="relative flex items-center gap-2 p-2 sm:px-3 sm:py-2 rounded-xl bg-stone-900 dark:bg-white hover:bg-emerald-700 dark:hover:bg-emerald-400 text-white dark:text-stone-900 transition-colors shadow-sm"
            title="Shopping Bag"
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
            className="md:hidden p-2 rounded-xl text-stone-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 3. Streamlined Primary Navigation Bar (Zero Horizontal Clutter) */}
      <nav className="hidden md:block border-t border-stone-100 dark:border-zinc-850 bg-white/70 dark:bg-zinc-950/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between py-1">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {primaryNavLinks.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 shadow-2xs'
                      : 'text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100 hover:bg-stone-100 dark:hover:bg-zinc-900'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5 opacity-80" />}
                  <span>{item.label}</span>
                  {item.isNew && (
                    <span className="text-[9px] uppercase font-bold tracking-wider px-1 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                      AI
                    </span>
                  )}
                </Link>
              );
            })}

            {/* "More Tools" Dropdown to keep the primary bar clean & spacious */}
            <div className="relative" ref={moreMenuRef}>
              <button
                type="button"
                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isMoreMenuOpen || secondaryNavLinks.some(s => location.pathname === s.path)
                    ? 'text-emerald-800 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/40'
                    : 'text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100 hover:bg-stone-100 dark:hover:bg-zinc-900'
                }`}
              >
                <span>More</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isMoreMenuOpen ? 'rotate-180' : ''}`} />
                {comparisonIds.length > 0 && (
                  <span className="w-4 h-4 rounded-full bg-emerald-600 text-white text-[9px] font-bold flex items-center justify-center">
                    {comparisonIds.length}
                  </span>
                )}
              </button>

              {isMoreMenuOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-stone-200/80 dark:border-zinc-800 p-2 z-50 animate-fadeIn">
                  {secondaryNavLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsMoreMenuOpen(false)}
                        className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-stone-50 dark:hover:bg-zinc-800/60 transition-colors group"
                      >
                        <div className="w-7 h-7 rounded-lg bg-stone-100 dark:bg-zinc-800 flex items-center justify-center text-stone-600 dark:text-zinc-400 group-hover:text-emerald-600 shrink-0 mt-0.5">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-xs font-semibold text-stone-800 dark:text-zinc-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                            <span>{item.label}</span>
                            {item.badge !== undefined && (
                              <span className="px-1.5 py-0.2 rounded-full bg-emerald-600 text-white text-[9px] font-bold">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-stone-400 dark:text-zinc-500 line-clamp-1">{item.desc}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right quick link in nav: Occasion Lookbook shortcut */}
          <Link
            to="/calendar"
            className="text-[11px] font-medium text-stone-500 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-emerald-400 flex items-center gap-1"
          >
            <Calendar className="w-3.5 h-3.5 text-stone-400" />
            <span>Occasion Calendar</span>
          </Link>
        </div>
      </nav>

      {/* 4. Smooth Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-4 animate-fadeIn">
          {/* Mobile search */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search fashion, outfits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-stone-900 dark:text-white"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          </form>

          {/* Quick theme cycle */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 dark:bg-zinc-900/60 border border-stone-100 dark:border-zinc-800">
            <span className="text-xs font-semibold text-stone-700 dark:text-zinc-300">Appearance Mode</span>
            <button
              onClick={cycleTheme}
              className="px-3 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-zinc-800 text-stone-800 dark:text-white shadow-xs capitalize"
            >
              {themeMode}
            </button>
          </div>

          {/* Primary Discovery Links */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 dark:text-zinc-500 block mb-2 px-1">
              Shop & Discover
            </span>
            <div className="grid grid-cols-2 gap-2">
              {primaryNavLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-zinc-900/50 border border-stone-100 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-emerald-800"
                  >
                    {Icon && <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Extended Tools */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 dark:text-zinc-500 block mb-2 px-1">
              Account & Utilities
            </span>
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/account"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-zinc-900/50 border border-stone-100 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200"
              >
                <User className="w-4 h-4 text-emerald-600" />
                <span>My Account</span>
              </Link>
              <Link
                to="/orders"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-zinc-900/50 border border-stone-100 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200"
              >
                <ShoppingBag className="w-4 h-4 text-amber-600" />
                <span>Orders</span>
              </Link>
              <Link
                to="/compare"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-zinc-900/50 border border-stone-100 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200"
              >
                <Scale className="w-4 h-4 text-indigo-500" />
                <span>Compare</span>
              </Link>
              <Link
                to="/wardrobe"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-zinc-900/50 border border-stone-100 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200"
              >
                <Shirt className="w-4 h-4 text-rose-500" />
                <span>Wardrobe</span>
              </Link>
              <Link
                to="/help"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-zinc-900/50 border border-stone-100 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200"
              >
                <HelpCircle className="w-4 h-4 text-teal-600" />
                <span>Help & FAQs</span>
              </Link>
              <Link
                to="/settings"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-zinc-900/50 border border-stone-100 dark:border-zinc-800 text-xs font-semibold text-stone-800 dark:text-zinc-200"
              >
                <Settings className="w-4 h-4 text-stone-500" />
                <span>Settings</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
