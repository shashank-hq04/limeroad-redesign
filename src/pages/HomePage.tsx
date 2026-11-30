import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  EyeOff,
  Eye,
  Music2,
  Layers,
  Compass,
  MapPin,
  Heart,
  TrendingUp,
  ShoppingBag,
  Star,
  Camera,
  Shirt,
  CheckCircle2,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';
import { CREATORS } from '../data/creators';
import { REAL_FIT_REVIEWS } from '../data/reviews';
import { RecentlyViewedRail } from '../components/common/RecentlyViewedRail';

export const HomePage: React.FC = () => {
  const { 
    products, 
    playlists, 
    fashionDNA, 
    setIsFashionDNAModalOpen, 
    priceHideEnabled,
    setPriceHideEnabled,
    budgetFilter
  } = useShop();

  // Highlighted collections
  const trendingProducts = products.filter((p) => p.trendingScore >= 94).slice(0, 8);
  const featuredPlaylists = playlists.slice(0, 3);
  const featuredCreators = CREATORS.slice(0, 4);

  const moods = [
    {
      id: 'minimal',
      title: 'Feeling Minimal',
      desc: 'Clean lines, neutral linens, monochrome tailoring',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80',
      tag: 'Quiet Luxury'
    },
    {
      id: 'college',
      title: 'College Ready',
      desc: 'Oversized tees, vintage washed denim, retro sneakers',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
      tag: 'Under ₹1,500'
    },
    {
      id: 'festive',
      title: 'Festive Mood',
      desc: 'Chanderi silks, gota patti handwork, Kundan jewels',
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80',
      tag: 'Royal Avadh'
    },
    {
      id: 'date-night',
      title: 'Date Night Chic',
      desc: 'Satin bias skirts, structured blazers, evening gold',
      image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80',
      tag: 'Sunset Tones'
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      
      {/* 1. Hero Editorial Section: Clean, Cinematic, High-Fashion */}
      <section className="relative overflow-hidden bg-gradient-to-b from-stone-950 via-zinc-950 to-stone-900 text-white rounded-3xl mx-4 sm:mx-6 mt-4 p-8 sm:p-14 lg:p-16 border border-stone-800 shadow-2xl">
        {/* Subtle background fashion visual */}
        <div className="absolute inset-0 opacity-25 mix-blend-luminosity pointer-events-none overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80"
            alt="Hero Visual"
            className="w-full h-full object-cover object-top filter contrast-125"
          />
        </div>
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>LimeRoad 2.0 • Scrapbook Reimagined</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-white leading-[1.12]">
            Discover outfits you never knew you needed.
          </h1>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-2xl font-light">
            Step away from generic discount grids. Explore user-curated Fashion Playlists, browse
            aesthetics without price bias, and experience V-Mart's 400+ physical stores seamlessly
            connected to your phone.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/women"
              className="px-6 sm:px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-emerald-950/50 flex items-center gap-2 group"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/outfit-builder"
              className="px-6 sm:px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-bold text-xs sm:text-sm transition-all flex items-center gap-2"
            >
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>Outfit Studio (15% Bundle)</span>
            </Link>

            <button
              onClick={() => setIsFashionDNAModalOpen(true)}
              className="px-4 sm:px-5 py-3.5 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 text-xs font-semibold transition-all flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{fashionDNA.isCompleted ? 'DNA: Active (98%)' : 'Personalize Style'}</span>
            </button>
          </div>

          {/* Quick value markers */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap gap-6 text-xs text-stone-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Price-Free Aesthetic Discovery
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Spotify-Style Playlists
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 400+ V-Mart Hubs Linked
            </span>
          </div>
        </div>
      </section>

      {/* 2. Sleek Aesthetic Discovery Ribbon (Replaces cluttered stacked banners) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200/80 dark:border-zinc-800 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4 transition-colors">
          
          {/* Left: Price Hide Switcher */}
          <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-start">
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setPriceHideEnabled(!priceHideEnabled)}
                className={`p-2 rounded-xl transition-all ${
                  priceHideEnabled
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-stone-100 dark:bg-zinc-800 text-stone-600 dark:text-zinc-400'
                }`}
                title="Toggle Price Hide to evaluate silhouettes without discount prejudice"
              >
                {priceHideEnabled ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-stone-900 dark:text-white">
                    Aesthetic Mode {priceHideEnabled ? 'Active' : 'Off'}
                  </span>
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                    Signature UX
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 dark:text-zinc-400">
                  {priceHideEnabled
                    ? `Masking prices within ₹${budgetFilter[0]}–₹${budgetFilter[1]} budget`
                    : 'Browse by silhouette without price bias'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setPriceHideEnabled(!priceHideEnabled)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                priceHideEnabled
                  ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                  : 'bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300'
              }`}
            >
              {priceHideEnabled ? 'Prices Masked' : 'Turn On'}
            </button>
          </div>

          {/* Center: Quick Mood Context Shortcuts */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto py-1">
            <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider hidden sm:inline mr-1">
              Vibes:
            </span>
            {moods.map((m) => (
              <Link
                key={m.id}
                to={`/moods?mood=${m.id}`}
                className="px-3 py-1 rounded-full text-xs font-medium bg-stone-100 dark:bg-zinc-800/80 hover:bg-stone-200 dark:hover:bg-zinc-700 text-stone-700 dark:text-zinc-300 whitespace-nowrap transition-colors"
              >
                {m.title}
              </Link>
            ))}
          </div>

          {/* Right: Style DNA Status Pill */}
          <button
            onClick={() => setIsFashionDNAModalOpen(true)}
            className="flex items-center gap-2 text-xs font-semibold text-stone-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{fashionDNA.isCompleted ? 'Style DNA: Calibrated' : 'Calibrate Style DNA'}</span>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          </button>
        </div>
      </section>

      {/* 3. Trending Curations - Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-stone-200/80 dark:border-zinc-800 pb-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Handpicked by Curators</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-white mt-1">
              Trending Pieces This Week
            </h2>
          </div>
          <Link
            to="/women"
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 group"
          >
            <span>View All {products.length} Designs</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Clean, clutter-free grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Fashion Playlists (Scrapbook 2.0) - High Fashion Album Format */}
      <section className="bg-stone-950 dark:bg-black text-white py-16 px-4 sm:px-6 rounded-3xl mx-4 sm:mx-6 space-y-10 border border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
              <Music2 className="w-3.5 h-3.5" />
              <span>Scrapbook 2.0 Innovation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
              LimeRoad Spotlight: Fashion Playlists
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm mt-1 max-w-xl font-light">
              Curate outfits like playlists. Shop entire looks in one click, share with friends on
              WhatsApp, or export editorial 9:16 story cards.
            </p>
          </div>
          <Link
            to="/playlists"
            className="px-5 py-2.5 rounded-xl bg-white text-stone-950 hover:bg-emerald-400 font-bold text-xs transition-colors shrink-0 flex items-center gap-1.5"
          >
            <span>Explore All Playlists</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Playlist Cards Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPlaylists.map((pl) => (
            <Link
              key={pl.id}
              to={`/playlists/${pl.id}`}
              className="group bg-stone-900/80 hover:bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col shadow-lg hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-stone-950">
                <img
                  src={pl.coverImage}
                  alt={pl.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                  <span className="bg-emerald-600/90 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                    {pl.productIds.length} Styled Pieces
                  </span>
                  <span className="text-stone-300 text-[11px] font-medium flex items-center gap-1">
                    ❤️ {pl.likesCount}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-bold text-white text-base group-hover:text-emerald-400 transition-colors line-clamp-1">
                    {pl.title}
                  </h3>
                  <p className="text-xs text-stone-400 mt-1 line-clamp-2 leading-relaxed font-light">
                    {pl.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={pl.creator.avatar}
                      alt={pl.creator.name}
                      className="w-6 h-6 rounded-full object-cover border border-emerald-500"
                    />
                    <span className="text-xs text-stone-300 font-medium">{pl.creator.name}</span>
                  </div>
                  <span className="text-emerald-400 font-bold text-xs group-hover:underline">
                    Listen to Look →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Shop by Fashion Mood */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-stone-200/80 dark:border-zinc-800 pb-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Contextual Discovery</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-white mt-1">
              Shop by Fashion Mood
            </h2>
          </div>
          <Link to="/moods" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
            View All 7 Moods →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {moods.map((m) => (
            <Link
              key={m.id}
              to={`/moods?mood=${m.id}`}
              className="group relative aspect-4/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
            >
              <img
                src={m.image}
                alt={m.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-stone-900 backdrop-blur-xs">
                  {m.tag}
                </span>
              </div>
              <div className="absolute bottom-5 inset-x-5 text-white space-y-1">
                <h3 className="font-serif font-bold text-xl group-hover:text-emerald-300 transition-colors">
                  {m.title}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2 font-light">{m.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. V-Mart In-Store Red Carpet Bridge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="px-3 py-1 rounded-full bg-black/20 text-white text-xs font-bold uppercase tracking-wider border border-white/20">
              V-Mart × LimeRoad Omni-Channel
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold leading-tight">
              The In-Store "Red Carpet" Studio Experience
            </h2>
            <p className="text-amber-100 text-xs sm:text-sm leading-relaxed font-light">
              Try on outfits inside your local V-Mart store. Step into the branded Red Carpet photo
              booth, scan the in-store QR code, and get featured in the community LimeRoad Spotlight
              feed with full consent controls.
            </p>

            <div className="flex flex-wrap gap-3 pt-3">
              <Link
                to="/stores"
                className="px-6 py-3 rounded-xl bg-stone-950 text-white font-bold text-xs hover:bg-stone-900 transition-colors shadow-md flex items-center gap-2"
              >
                <Camera className="w-4 h-4 text-amber-400" />
                <span>Experience Red Carpet Studio</span>
              </Link>
              <Link
                to="/stores"
                className="px-5 py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white font-semibold text-xs transition-colors backdrop-blur-md"
              >
                Find Nearest V-Mart Store
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Real Fit Customer Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex justify-between items-end border-b border-stone-200/80 dark:border-zinc-800 pb-4">
          <div>
            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              Confidence & Fit
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-white mt-1">
              Real Fit Gallery
            </h2>
            <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
              Verified customer looks with height and size parameters to eliminate return anxiety.
            </p>
          </div>
          <Link to="/real-fit" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
            View All Reviews ({REAL_FIT_REVIEWS.length}) →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {REAL_FIT_REVIEWS.slice(0, 3).map((rev) => (
            <div
              key={rev.id}
              className="bg-white dark:bg-zinc-900 rounded-2xl border border-stone-200/80 dark:border-zinc-800 p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="flex gap-3">
                <img
                  src={rev.image}
                  alt={rev.customerName}
                  className="w-16 h-20 object-cover object-top rounded-xl bg-stone-100 dark:bg-zinc-800 shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-amber-500">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <h4 className="font-bold text-xs text-stone-900 dark:text-white">{rev.customerName}</h4>
                  <div className="text-[11px] text-stone-500 dark:text-zinc-400 flex flex-wrap gap-1">
                    <span className="bg-stone-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">Height: {rev.height}</span>
                    <span className="bg-stone-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">Size: {rev.sizePurchased}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-stone-600 dark:text-zinc-300 italic leading-relaxed">
                "{rev.reviewText}"
              </p>

              <div className="pt-2 border-t border-stone-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-stone-500 dark:text-zinc-400">
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">{rev.fitVerdict}</span>
                <span>Verified Buyer • {rev.customerCity}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Recently Viewed Rail */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <RecentlyViewedRail />
      </section>

      {/* 9. Interactive Outfit Builder Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-stone-950 dark:bg-zinc-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-stone-800 shadow-xl">
          <div className="space-y-3 max-w-xl">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              Styling Engine
            </span>
            <h2 className="text-3xl font-serif font-bold">
              Build a complete outfit. Save 15% automatically.
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-light">
              Pick a hero piece like our Chanderi Anarkali or French Linen Blazer. We'll automatically
              suggest matching trousers, footwear, and handcrafted jewellery.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/outfit-builder"
              className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-lg flex items-center gap-2"
            >
              <Layers className="w-4 h-4" />
              <span>Launch Outfit Canvas</span>
            </Link>
            <Link
              to="/wardrobe"
              className="px-5 py-3.5 rounded-xl bg-stone-900 hover:bg-stone-850 text-stone-200 font-semibold text-xs transition-colors border border-stone-800 flex items-center gap-2"
            >
              <Shirt className="w-4 h-4" />
              <span>Digital Wardrobe</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
