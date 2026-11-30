import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X, Scale } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const ComparisonFloatingDock: React.FC = () => {
  const { comparisonIds, getProductById, removeFromComparison, clearComparison } = useShop();

  if (comparisonIds.length === 0) return null;

  const comparedProducts = comparisonIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-zinc-900/95 dark:bg-zinc-800/95 backdrop-blur-md text-white px-5 py-3.5 rounded-3xl shadow-2xl border border-zinc-700/80 flex items-center gap-4 animate-slideUp max-w-xl w-[92%] sm:w-auto">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0">
          <Scale className="w-4 h-4" />
        </div>
        <div className="hidden sm:block">
          <span className="text-xs font-bold block leading-tight">Compare Coordinates</span>
          <span className="text-[11px] text-zinc-400">
            {comparisonIds.length} of 4 items selected
          </span>
        </div>
      </div>

      {/* Thumbnails preview */}
      <div className="flex items-center gap-2 overflow-x-auto">
        {comparedProducts.map((p) => (
          <div key={p.id} className="relative group shrink-0">
            <img
              src={p.image}
              alt={p.name}
              className="w-10 h-12 object-cover object-top rounded-lg border border-zinc-600 bg-zinc-800"
            />
            <button
              onClick={() => removeFromComparison(p.id)}
              className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
              title="Remove"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Link
          to="/compare"
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
        >
          <span>Compare Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <button
          onClick={clearComparison}
          className="text-zinc-400 hover:text-white p-1 text-xs"
          title="Clear all"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
