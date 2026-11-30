import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserCheck, Star, Sparkles, Filter, ArrowRight, ShieldCheck } from 'lucide-react';
import { REAL_FIT_REVIEWS } from '../data/reviews';
import { useShop } from '../context/ShopContext';

export const RealFitPage: React.FC = () => {
  const { getProductById } = useShop();

  const [heightFilter, setHeightFilter] = useState<'all' | 'petite' | 'mid' | 'tall'>('all');
  const [verdictFilter, setVerdictFilter] = useState<'all' | 'True to Size' | 'Relaxed Fit'>('all');

  const filteredReviews = REAL_FIT_REVIEWS.filter((rev) => {
    if (verdictFilter !== 'all' && rev.fitVerdict !== verdictFilter) return false;
    if (heightFilter === 'petite' && !rev.height.includes("5'3\"") && !rev.height.includes("5'4\""))
      return false;
    if (heightFilter === 'tall' && !rev.height.includes("5'7\"") && !rev.height.includes("5'10\""))
      return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header Banner */}
      <div className="bg-linear-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white rounded-3xl p-8 sm:p-12 border border-zinc-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Confidence & Sizing Engine</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            Real Fit Customer Gallery
          </h1>
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
            Eliminating sizing anxiety and return friction. See verified Indian shoppers wearing real
            LimeRoad pieces with stated heights, sizes worn, and fabric drape verdicts.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-zinc-800/80 border border-zinc-700 text-xs text-zinc-300 space-y-1">
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Purchase Reviews</span>
          </div>
          <p className="text-[11px] text-zinc-400">All photos submitted by real customers.</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-400 dark:text-zinc-500 font-semibold mr-1">Filter by Height:</span>
          {[
            { id: 'all', label: 'All Heights' },
            { id: 'petite', label: "Petite (5'2\"–5'4\")" },
            { id: 'tall', label: "Tall (5'7\"+)" }
          ].map((h) => (
            <button
              key={h.id}
              onClick={() => setHeightFilter(h.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                heightFilter === h.id
                  ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 shadow-xs'
                  : 'bg-white dark:bg-zinc-850 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {h.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-400 dark:text-zinc-500 font-semibold mr-1">Fit Feel:</span>
          {['all', 'True to Size', 'Relaxed Fit'].map((v) => (
            <button
              key={v}
              onClick={() => setVerdictFilter(v as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                verdictFilter === v
                  ? 'bg-emerald-700 dark:bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-zinc-850 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {v === 'all' ? 'All Fits' : v}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredReviews.map((rev) => {
          const product = getProductById(rev.productId);
          return (
            <div
              key={rev.id}
              className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-3/4 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <img src={rev.image} alt={rev.customerName} className="w-full h-full object-cover" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <span className="bg-zinc-900/90 backdrop-blur-xs px-2.5 py-0.5 rounded-md font-bold text-[10px]">
                      Height: {rev.height} • Size {rev.sizePurchased}
                    </span>
                    <span className="bg-emerald-700/90 backdrop-blur-xs px-2 py-0.5 rounded-md font-bold text-[10px]">
                      {rev.fitVerdict}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{rev.customerName}</h4>
                      <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                        {rev.customerCity} • {rev.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-500 text-xs">
                      {'★'.repeat(rev.rating)}
                    </div>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-300 italic leading-relaxed">
                    "{rev.reviewText}"
                  </p>
                </div>
              </div>

              {/* Linked Product Card Snippet */}
              {product && (
                <div className="p-4 bg-zinc-50 dark:bg-zinc-850 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-10 h-12 object-cover rounded-lg bg-white shrink-0"
                    />
                    <div className="truncate">
                      <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">{product.name}</p>
                      <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">₹{product.price}</p>
                    </div>
                  </div>

                  <Link
                    to={`/product/${product.id}`}
                    className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-emerald-700 dark:bg-white dark:hover:bg-emerald-500 text-white dark:text-zinc-950 dark:hover:text-white font-bold text-xs transition-colors shrink-0 flex items-center gap-1 shadow-xs"
                  >
                    <span>Shop Look</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
