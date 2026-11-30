import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Trash2, ShoppingBag, Heart, ArrowRight, Check, X, ShieldCheck, Truck } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ImageWithFallback } from '../components/common/ImageWithFallback';

export const ComparisonPage: React.FC = () => {
  const {
    comparisonIds,
    getProductById,
    removeFromComparison,
    clearComparison,
    addToCart,
    isInWishlist,
    toggleWishlist
  } = useShop();

  const comparedProducts = comparisonIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (comparedProducts.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 mx-auto">
          <Scale className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-zinc-900 dark:text-zinc-100">
          No Pieces in Comparison
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
          Tap the scale icon on any product card in our catalog to compare cuts, fabrics, prices, and
          customer fit verdicts side-by-side.
        </p>
        <Link
          to="/women"
          className="inline-block px-6 py-3 bg-zinc-900 dark:bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8 animate-fadeIn text-zinc-900 dark:text-zinc-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h1 className="text-3xl font-serif font-bold">Compare Fashion Coordinates</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Comparing <strong className="text-zinc-900 dark:text-zinc-100">{comparedProducts.length}</strong>{' '}
            selected pieces across fabric, silhouette, pricing, and sizing specs.
          </p>
        </div>

        <button
          onClick={clearComparison}
          className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <Trash2 className="w-3.5 h-3.5 text-zinc-500" />
          <span>Clear Comparison</span>
        </button>
      </div>

      {/* Comparison Grid Table */}
      <div className="overflow-x-auto no-scrollbar pb-6">
        <div className="inline-grid min-w-full grid-cols-1 divide-y divide-zinc-200 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-white dark:bg-zinc-900 shadow-xs">
          {/* Row 1: Header / Product Cards */}
          <div className="grid grid-cols-5 p-5 gap-4 items-end">
            <div className="font-bold text-xs uppercase tracking-wider text-zinc-400">
              Product Overview
            </div>
            {comparedProducts.map((p) => (
              <div key={p.id} className="space-y-3 relative">
                <button
                  onClick={() => removeFromComparison(p.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-rose-100 text-zinc-500 hover:text-rose-600 flex items-center justify-center text-xs shadow-xs"
                  title="Remove from compare"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <div className="aspect-3/4 rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <ImageWithFallback
                    src={p.image}
                    alt={p.name}
                    fallbackCategory={p.category}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                    {p.brand}
                  </span>
                  <h4 className="font-bold text-xs mt-1 line-clamp-1">{p.name}</h4>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: Price & Discount */}
          <div className="grid grid-cols-5 p-4 gap-4 items-center bg-zinc-50/50 dark:bg-zinc-800/30 text-xs">
            <div className="font-bold text-zinc-400 uppercase text-[10px]">Price & Savings</div>
            {comparedProducts.map((p) => (
              <div key={p.id} className="space-y-0.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-extrabold text-sm text-zinc-900 dark:text-zinc-100">
                    ₹{p.price}
                  </span>
                  <span className="text-[11px] text-zinc-400 line-through">₹{p.originalPrice}</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                  {p.discountPercent}% OFF
                </span>
              </div>
            ))}
          </div>

          {/* Row 3: Fabric & Silhouette */}
          <div className="grid grid-cols-5 p-4 gap-4 text-xs">
            <div className="font-bold text-zinc-400 uppercase text-[10px]">Material & Cut</div>
            {comparedProducts.map((p) => (
              <div key={p.id} className="space-y-1">
                <p className="font-semibold">{p.material}</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{p.fit}</p>
              </div>
            ))}
          </div>

          {/* Row 4: Pattern & Occasion */}
          <div className="grid grid-cols-5 p-4 gap-4 text-xs bg-zinc-50/50 dark:bg-zinc-800/30">
            <div className="font-bold text-zinc-400 uppercase text-[10px]">Pattern & Vibe</div>
            {comparedProducts.map((p) => (
              <div key={p.id} className="space-y-1">
                <p className="font-semibold">{p.pattern}</p>
                <span className="inline-block px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-700 text-[10px] font-medium capitalize">
                  {p.occasion}
                </span>
              </div>
            ))}
          </div>

          {/* Row 5: Available Sizes */}
          <div className="grid grid-cols-5 p-4 gap-4 text-xs">
            <div className="font-bold text-zinc-400 uppercase text-[10px]">Sizes</div>
            {comparedProducts.map((p) => (
              <div key={p.id} className="text-zinc-600 dark:text-zinc-300 font-medium">
                {p.sizes.join(', ')}
              </div>
            ))}
          </div>

          {/* Row 6: Rating */}
          <div className="grid grid-cols-5 p-4 gap-4 text-xs bg-zinc-50/50 dark:bg-zinc-800/30">
            <div className="font-bold text-zinc-400 uppercase text-[10px]">Customer Rating</div>
            {comparedProducts.map((p) => (
              <div key={p.id} className="flex items-center gap-1 font-bold">
                <span className="text-amber-500">★</span>
                <span>{p.rating}</span>
                <span className="text-zinc-400 font-normal text-[10px]">({p.reviewCount} ratings)</span>
              </div>
            ))}
          </div>

          {/* Row 7: Action CTA */}
          <div className="grid grid-cols-5 p-5 gap-4 items-center">
            <div className="font-bold text-zinc-400 uppercase text-[10px]">Bag & Wishlist</div>
            {comparedProducts.map((p) => (
              <div key={p.id} className="space-y-2">
                <button
                  onClick={() => addToCart(p)}
                  className="w-full py-2.5 bg-zinc-900 dark:bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Bag</span>
                </button>
                <button
                  onClick={() => toggleWishlist(p.id)}
                  className={`w-full py-1.5 rounded-xl border text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors ${
                    isInWishlist(p.id)
                      ? 'border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-600'
                      : 'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300'
                  }`}
                >
                  <Heart className={`w-3 h-3 ${isInWishlist(p.id) ? 'fill-rose-500' : ''}`} />
                  <span>{isInWishlist(p.id) ? 'Saved' : 'Wishlist'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
