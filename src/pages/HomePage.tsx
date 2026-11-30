import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  EyeOff,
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
  CheckCircle2
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';
import { PriceHideControl } from '../components/common/PriceHideControl';
import { CREATORS } from '../data/creators';
import { REAL_FIT_REVIEWS } from '../data/reviews';
import { RecentlyViewedRail } from '../components/common/RecentlyViewedRail';

export const HomePage: React.FC = () => {
  const { products, playlists, fashionDNA, setIsFashionDNAModalOpen, priceHideEnabled } = useShop();

  // Highlighted collections
  const trendingProducts = products.filter((p) => p.trendingScore >= 94).slice(0, 8);
  const vmartExclusives = products.filter((p) => p.isVMartExclusive);
  const featuredPlaylists = playlists.slice(0, 3);
  const featuredCreators = CREATORS.slice(0, 4);

  const moods = [
    {
      id: 'minimal',
      title: 'Feeling Minimal',
      desc: 'Clean lines, neutral linens, monochrome elegance',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80',
      tag: 'Quiet Luxury'
    },
    {
      id: 'college',
      title: 'College Ready',
      desc: 'Oversized tees, vintage washed denim, chunky sneakers',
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
      desc: 'Satin bias skirts, tailored blazers, micro shoulder bags',
      image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80',
      tag: 'Sunset Tones'
    }
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* 1. Hero Editorial Section */}
      <section className="relative overflow-hidden bg-linear-to-b from-emerald-950/20 via-zinc-900 to-zinc-950 text-white rounded-3xl mx-4 sm:mx-6 mt-4 p-8 sm:p-14 border border-zinc-800/80 shadow-2xl">
        {/* Background glow and subtle fashion image watermark */}
        <div className="absolute top-0 right-0 w-full h-full opacity-35 mix-blend-overlay pointer-events-none overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80"
            alt="Hero Background"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>LimeRoad Reimagined • Scrapbook 2.0 Era</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-white leading-[1.15]">
            Discover outfits you never knew you needed.
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl font-light">
            Step away from generic discount grids. Explore user-curated Fashion Playlists, shop
            design-first with Price-Free browsing, and experience V-Mart's real-world stores seamlessly
            connected to your phone.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/women"
              className="px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-emerald-900/40 flex items-center gap-2 group"
            >
              <span>Explore New Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/outfit-builder"
              className="px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-bold text-xs sm:text-sm transition-all flex items-center gap-2"
            >
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>Interactive Outfit Builder</span>
            </Link>

            <button
              onClick={() => setIsFashionDNAModalOpen(true)}
              className="px-5 py-3.5 rounded-2xl bg-zinc-800/80 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 text-xs font-semibold transition-all flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Personalize My Style</span>
            </button>
          </div>

          {/* Quick value props */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap gap-6 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Price Hide Discovery
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Spotify-Style Playlists
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 400+ V-Mart Stores Linked
            </span>
          </div>
        </div>
      </section>

      {/* 2. Interactive Price Hide Experience Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <PriceHideControl />
      </section>

      {/* 3. Personalized Style DNA Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="p-5 rounded-3xl bg-linear-to-r from-emerald-50 via-teal-50 to-white border border-emerald-200/80 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-zinc-900 text-sm">
                  {fashionDNA.isCompleted ? 'Your Style DNA is Active' : 'Discover Your Fashion DNA'}
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-200 text-emerald-800">
                  {fashionDNA.isCompleted ? '98% Match' : 'Recommended'}
                </span>
              </div>
              <p className="text-xs text-zinc-600 mt-0.5">
                {fashionDNA.isCompleted
                  ? `Prioritizing ${fashionDNA.selectedStyles.join(', ')} • ${fashionDNA.favoriteColors.join(', ')}`
                  : 'Answer 3 quick style questions to get tailored look recommendations across catalog.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsFashionDNAModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-xs"
            >
              {fashionDNA.isCompleted ? 'Adjust Style DNA' : 'Take 30-Sec Style Quiz'}
            </button>
            <Link
              to="/fashion-assistant"
              className="px-4 py-2 rounded-xl bg-white hover:bg-zinc-100 text-zinc-800 border border-zinc-200 font-semibold text-xs transition-colors"
            >
              Ask AI LimeStylist
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Trending Now - Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-zinc-200 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Community Favorites</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
              Trending Pieces This Week
            </h2>
          </div>
          <Link
            to="/women"
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 group"
          >
            <span>View All Curated Pieces ({products.length})</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. LimeRoad Spotlight: Fashion Playlists (Scrapbook 2.0) */}
      <section className="bg-zinc-900 text-white py-16 px-4 sm:px-6 rounded-3xl mx-4 sm:mx-6 space-y-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
              <Music2 className="w-3.5 h-3.5" />
              <span>Scrapbook 2.0 Innovation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
              LimeRoad Spotlight: Fashion Playlists
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1 max-w-xl">
              Curate outfits like playlists. Shop entire looks in one click, share with friends on
              WhatsApp, or post to Instagram story format.
            </p>
          </div>
          <Link
            to="/playlists"
            className="px-5 py-2.5 rounded-xl bg-white text-zinc-900 hover:bg-emerald-400 font-bold text-xs transition-colors shrink-0 flex items-center gap-1.5"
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
              className="group bg-zinc-800/80 hover:bg-zinc-800 border border-zinc-700/70 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col shadow-lg hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-zinc-900">
                <img
                  src={pl.coverImage}
                  alt={pl.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                  <span className="bg-emerald-600/90 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                    {pl.productIds.length} Styled Items
                  </span>
                  <span className="text-zinc-300 text-[11px] font-medium flex items-center gap-1">
                    ❤️ {pl.likesCount}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-bold text-white text-base group-hover:text-emerald-400 transition-colors line-clamp-1">
                    {pl.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                    {pl.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-zinc-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={pl.creator.avatar}
                      alt={pl.creator.name}
                      className="w-6 h-6 rounded-full object-cover border border-emerald-500"
                    />
                    <span className="text-xs text-zinc-300 font-medium">{pl.creator.name}</span>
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

      {/* 6. Mood-Based Shopping */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-zinc-200 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Contextual Curation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
              Shop by Fashion Mood
            </h2>
          </div>
          <Link to="/moods" className="text-xs font-bold text-emerald-700 hover:underline">
            View All 7 Moods →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {moods.map((m) => (
            <Link
              key={m.id}
              to={`/moods?mood=${m.id}`}
              className="group relative aspect-4/5 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all"
            >
              <img
                src={m.image}
                alt={m.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-zinc-900 backdrop-blur-xs">
                  {m.tag}
                </span>
              </div>
              <div className="absolute bottom-5 inset-x-5 text-white space-y-1">
                <h3 className="font-serif font-bold text-xl group-hover:text-emerald-300 transition-colors">
                  {m.title}
                </h3>
                <p className="text-xs text-zinc-300 line-clamp-2 font-light">{m.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. V-Mart In-Store Red Carpet Bridge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-linear-to-br from-amber-500 via-amber-600 to-amber-700 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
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
                className="px-6 py-3 rounded-xl bg-zinc-950 text-white font-bold text-xs hover:bg-zinc-800 transition-colors shadow-md flex items-center gap-2"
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

      {/* 8. Verified Stylists & Creators */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex justify-between items-end border-b border-zinc-200 pb-4">
          <div>
            <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
              Creator Community
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
              Curated by Verified Stylists
            </h2>
          </div>
          <Link to="/creators" className="text-xs font-bold text-emerald-700 hover:underline">
            View All Creators →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredCreators.map((creator) => (
            <Link
              key={creator.id}
              to={`/creator/${creator.id}`}
              className="group p-5 rounded-3xl bg-white border border-zinc-200/80 hover:border-emerald-500 hover:shadow-xl transition-all flex flex-col items-center text-center space-y-3"
            >
              <div className="relative">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-emerald-500 shadow-sm group-hover:scale-105 transition-transform"
                />
                <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center border-2 border-white">
                  ✓
                </span>
              </div>

              <div>
                <h3 className="font-bold text-zinc-900 text-sm group-hover:text-emerald-700 transition-colors">
                  {creator.name}
                </h3>
                <span className="text-[11px] text-zinc-400">@{creator.handle}</span>
                <p className="text-[11px] text-zinc-600 mt-1 line-clamp-2 leading-relaxed">
                  {creator.bio}
                </p>
              </div>

              <div className="w-full pt-3 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500 font-medium">
                <span>{creator.followers} followers</span>
                <span className="text-emerald-700 font-bold">{creator.looksCount} looks</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. Real Fit Customer Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex justify-between items-end border-b border-zinc-200 pb-4">
          <div>
            <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
              Confidence & Fit
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
              Real Fit Gallery
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              See real Indian shoppers, verify sizing, and eliminate return anxiety.
            </p>
          </div>
          <Link to="/real-fit" className="text-xs font-bold text-emerald-700 hover:underline">
            View All Reviews ({REAL_FIT_REVIEWS.length}) →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {REAL_FIT_REVIEWS.slice(0, 3).map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl border border-zinc-200/80 p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="flex gap-3">
                <img
                  src={rev.image}
                  alt={rev.customerName}
                  className="w-16 h-20 object-cover object-top rounded-xl bg-zinc-100 shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-amber-500">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <h4 className="font-bold text-xs text-zinc-900">{rev.customerName}</h4>
                  <div className="text-[11px] text-zinc-500 flex flex-wrap gap-1">
                    <span className="bg-zinc-100 px-1.5 py-0.5 rounded">Height: {rev.height}</span>
                    <span className="bg-zinc-100 px-1.5 py-0.5 rounded">Size: {rev.sizePurchased}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-zinc-600 italic leading-relaxed">
                "{rev.reviewText}"
              </p>

              <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-500">
                <span className="font-semibold text-emerald-700">{rev.fitVerdict}</span>
                <span>Verified Buyer • {rev.customerCity}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9.5 Recently Viewed Rail */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <RecentlyViewedRail />
      </section>

      {/* 10. Interactive Outfit Builder Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-zinc-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-zinc-800 shadow-xl">
          <div className="space-y-3 max-w-xl">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              Styling Engine
            </span>
            <h2 className="text-3xl font-serif font-bold">
              Build a complete outfit. Save 15% automatically.
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              Pick a hero piece like our Chanderi Anarkali or French Linen Blazer. We'll automatically
              suggest matching trousers, footwear, and handcrafted jewellery.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/outfit-builder"
              className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-lg flex items-center gap-2"
            >
              <Layers className="w-4 h-4" />
              <span>Launch Outfit Canvas</span>
            </Link>
            <Link
              to="/wardrobe"
              className="px-5 py-3.5 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs transition-colors border border-zinc-700 flex items-center gap-2"
            >
              <Shirt className="w-4 h-4" />
              <span>My Digital Wardrobe</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
