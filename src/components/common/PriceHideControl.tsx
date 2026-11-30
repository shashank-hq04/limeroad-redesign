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
              : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300'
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
    <div className="relative bg-white/90 backdrop-blur-md border border-zinc-200/80 rounded-2xl p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              priceHideEnabled ? 'bg-emerald-600 text-white shadow-emerald-200 shadow-md' : 'bg-zinc-100 text-zinc-600'
            }`}
          >
            {priceHideEnabled ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-zinc-900">Price-Free Discovery</span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                Signature UX
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              Browse by design & silhouette within your budget without price bias
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {priceHideEnabled && (
            <button
              onClick={() => setShowBudgetPicker(!showBudgetPicker)}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 rounded-lg transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-500" />
              <span>
                Budget: ₹{budgetFilter[0]}–₹{budgetFilter[1]}
              </span>
            </button>
          )}

          {/* Toggle pill */}
          <div className="flex items-center p-0.5 bg-zinc-100 rounded-full border border-zinc-200">
            <button
              type="button"
              onClick={() => setPriceHideEnabled(false)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
                !priceHideEnabled
                  ? 'bg-white text-zinc-900 shadow-sm font-semibold'
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              Price On
            </button>
            <button
              type="button"
              onClick={() => setPriceHideEnabled(true)}
              className={`flex items-center gap-1 px-3 py-1 text-xs rounded-full transition-all ${
                priceHideEnabled
                  ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <EyeOff className="w-3 h-3" />
              Price Hide
            </button>
          </div>
        </div>
      </div>

      {/* Budget popover / dropdown */}
      {priceHideEnabled && (
        <div className="mt-3 pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-zinc-500">
            <Info className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Prices are hidden on cards. Tap any covered tag to reveal or proceed to product view.</span>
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
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                    isSelected
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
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
