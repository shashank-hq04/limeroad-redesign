import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Share2, Music2, Heart, Shirt, Trophy } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

export const FashionWrappedPage: React.FC = () => {
  const { fashionDNA, wishlist, playlists, wardrobe, showToast } = useShop();
  const [slide, setSlide] = useState(0);

  const slides = [
    {
      title: 'Your 2026 Fashion Persona',
      subtitle: 'Style Archetype',
      heroMetric: fashionDNA.selectedStyles[0] || 'Quiet Luxury Minimalist',
      badge: '98% Style Affinity',
      detail:
        'You avoided fast-fashion noise and gravitated towards architectural tailoring, breathability, and versatile capsule coordinates.',
      bgColor: 'from-emerald-950 via-zinc-900 to-zinc-950',
      accentColor: 'text-emerald-400'
    },
    {
      title: 'Your Signature Color Harmony',
      subtitle: 'Color Palette',
      heroMetric: fashionDNA.favoriteColors.slice(0, 3).join(' • ') || 'Sage Green • Almond Beige • Indigo',
      badge: 'Tone Spectrum',
      detail:
        'Your mood-board favored earth neutrals and organic botanical washes that effortlessly transition from boardroom meetings to weekend dinners.',
      bgColor: 'from-amber-950 via-zinc-900 to-zinc-950',
      accentColor: 'text-amber-400'
    },
    {
      title: 'Curation & Social Styling Activity',
      subtitle: 'Scrapbook 2.0 Impact',
      heroMetric: `${playlists.length} Playlists • ${wishlist.length} Saved Looks`,
      badge: 'Community Curator',
      detail:
        'You styled outfits that inspired community shoppers across college campus edits and festive ceremonies.',
      bgColor: 'from-purple-950 via-zinc-900 to-zinc-950',
      accentColor: 'text-purple-400'
    },
    {
      title: 'Your Digitized Closet Health',
      subtitle: 'Wardrobe Longevity',
      heroMetric: `${wardrobe.length} Wardrobe Staples Tracked`,
      badge: 'Smart Consumer',
      detail:
        'By utilizing the Digital Wardrobe and Price-Free discovery, you prioritized silhouette quality and pairing versatility over impulsive discount shopping.',
      bgColor: 'from-teal-950 via-zinc-900 to-zinc-950',
      accentColor: 'text-teal-400'
    }
  ];

  const current = slides[slide];

  const handleShareCard = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Fashion Wrapped 2026 card link copied!', 'success');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8 animate-fadeIn">
      {/* Slide Deck Container */}
      <div
        className={`bg-linear-to-b ${current.bgColor} text-white rounded-3xl p-8 sm:p-14 border border-zinc-800 shadow-2xl relative overflow-hidden min-h-[460px] flex flex-col justify-between`}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
              LimeRoad Wrapped 2026 • Slide {slide + 1} of {slides.length}
            </span>
            <span
              className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 ${current.accentColor}`}
            >
              {current.badge}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-zinc-400 font-semibold">{current.subtitle}</span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white">{current.title}</h2>
          </div>

          <div className="py-6">
            <div className={`text-2xl sm:text-4xl font-extrabold ${current.accentColor} leading-tight`}>
              {current.heroMetric}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed max-w-xl">
            {current.detail}
          </p>
        </div>

        {/* Progress Bar & Navigation Controls */}
        <div className="pt-8 border-t border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 flex-1">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 flex-1 ${
                  i === slide ? 'bg-white' : i < slide ? 'bg-white/50' : 'bg-white/20'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSlide((prev) => Math.max(0, prev - 1))}
              disabled={slide === 0}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSlide((prev) => Math.min(slides.length - 1, prev + 1))}
              disabled={slide === slides.length - 1}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Share action */}
      <div className="flex justify-between items-center text-xs text-zinc-500 dark:text-zinc-400">
        <Link to="/women" className="hover:text-zinc-800 dark:hover:text-zinc-200 font-semibold transition-colors">
          ← Back to Catalog
        </Link>
        <button
          onClick={handleShareCard}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-sm"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share Wrapped Summary</span>
        </button>
      </div>
    </div>
  );
};
