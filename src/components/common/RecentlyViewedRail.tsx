import React from 'react';
import { History, Trash2, ArrowRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from './ProductCard';

export const RecentlyViewedRail: React.FC = () => {
  const { recentlyViewedIds, getProductById, clearRecentlyViewed } = useShop();

  const recentProducts = recentlyViewedIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (recentProducts.length === 0) return null;

  return (
    <section className="space-y-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-zinc-100">
            Recently Explored Pieces
          </h3>
          <span className="text-xs text-zinc-400 font-medium">({recentProducts.length})</span>
        </div>

        <button
          onClick={clearRecentlyViewed}
          className="text-xs text-zinc-400 hover:text-rose-600 flex items-center gap-1 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear History</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {recentProducts.slice(0, 5).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
