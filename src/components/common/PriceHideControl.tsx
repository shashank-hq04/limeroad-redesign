import React, { useState } from 'react';
import { EyeOff, Eye, SlidersHorizontal, Info } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const PriceHideControl: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { priceHideEnabled, setPriceHideEnabled, budgetFilter, setBudgetFilter } = useShop();
  const [showBudgetPicker, setShowBudgetPicker] = useState(false);

  const budgetOptions = [
    { label: 'Under ₹1,000', range: [0, 1000] as [number, number] },
    { label: '₹1,000 – ₹1,500', range: [1000, 1500] as [number, number] },
    { label: '₹1,500 – ₹2,500', range: [1500, 2500] as [number, number] },
    { label: '₹2,500+', range: [2500, 8000] as [number, number] },
    { label: 'All Budgets', range: [0, 10000] as [number, number] }
  ];

  if (compact) {
    return (
      <div className="relative inline-flex items-center">
        <button
          onClick={() => setPriceHideEnabled(!priceHideEnabled)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border ${
            priceHideEnabled
              ? 'bg-emerald-900 text-emerald-100 border-emerald-700 shadow-sm'
              : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-zinc-300'
          }`}
          title="Toggle Price Hide to shop for aesthetics without price bias"
        >
          {priceHideEnabled ? (
            <>
              <EyeOff className="w-3.5 h-3.5 text-emerald-400" />
              <span>Price Hide: ON</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-zinc-400" />
              <span>Price: ON</span>
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="relative bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-4 sm:p-5 shadow-xs transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors ${
              priceHideEnabled
                ? 'bg-emerald-600 text-white shadow-emerald-200 dark:shadow-none shadow-md'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            {priceHideEnabled ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                Price-Free Aesthetic Discovery
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                Signature UX
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Browse by silhouette & cut within your budget without premature price anxiety
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {priceHideEnabled && (
            <button
              onClick={() => setShowBudgetPicker(!showBudgetPicker)}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" />
              <span>
                Budget: ₹{budgetFilter[0]}–₹{budgetFilter[1]}
              </span>
            </button>
          )}

          {/* Toggle pill */}
          <div className="flex items-center p-0.5 bg-zinc-100 dark:bg-zinc-800 rounded-full border border-zinc-200 dark:border-zinc-700">
            <button
              type="button"
              onClick={() => setPriceHideEnabled(false)}
              className={`px-3.5 py-1 text-xs font-semibold rounded-full transition-all ${
                !priceHideEnabled
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
              }`}
            >
              Price On
            </button>
            <button
              type="button"
              onClick={() => setPriceHideEnabled(true)}
              className={`flex items-center gap-1 px-3.5 py-1 text-xs rounded-full transition-all ${
                priceHideEnabled
                  ? 'bg-emerald-600 text-white font-bold shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
              }`}
            >
              <EyeOff className="w-3.5 h-3.5" />
              Price Hide
            </button>
          </div>
        </div>
      </div>

      {/* Budget popover / dropdown */}
      {priceHideEnabled && (
        <div className="mt-3.5 pt-3.5 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
            <Info className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              Prices are masked while browsing. Tap any covered tag to reveal or check true price in cart.
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-zinc-400 font-medium mr-1">Target Budget:</span>
            {budgetOptions.map((opt) => {
              const isSelected =
                budgetFilter[0] === opt.range[0] && budgetFilter[1] === opt.range[1];
              return (
                <button
                  key={opt.label}
                  onClick={() => setBudgetFilter(opt.range)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                    isSelected
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
