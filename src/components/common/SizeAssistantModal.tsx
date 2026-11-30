import React, { useState } from 'react';
import { Ruler, X, Sparkles, CheckCircle2, Info } from 'lucide-react';
import { Product } from '../../types';

interface SizeAssistantModalProps {
  product: Product;
  onClose: () => void;
  onSelectSize: (size: string) => void;
}

export const SizeAssistantModal: React.FC<SizeAssistantModalProps> = ({
  product,
  onClose,
  onSelectSize
}) => {
  const [height, setHeight] = useState("5'4\"");
  const [bust, setBust] = useState('36');
  const [waist, setWaist] = useState('30');
  const [fitPreference, setFitPreference] = useState<'Standard' | 'Relaxed' | 'Snug'>('Standard');
  const [calculatedSize, setCalculatedSize] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const bustNum = parseFloat(bust);
    let size = 'M';
    if (bustNum <= 33) size = 'XS';
    else if (bustNum <= 35) size = 'S';
    else if (bustNum <= 37) size = 'M';
    else if (bustNum <= 40) size = 'L';
    else size = 'XL';

    if (fitPreference === 'Relaxed' && size !== 'XL') {
      const sizesOrder = ['XS', 'S', 'M', 'L', 'XL'];
      const nextIdx = Math.min(sizesOrder.length - 1, sizesOrder.indexOf(size) + 1);
      size = sizesOrder[nextIdx];
    }
    setCalculatedSize(size);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-zinc-100 dark:border-zinc-800 space-y-5 animate-scaleUp max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <Ruler className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm">Size & Fit Assistant</h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Calibrated for {product.brand} ({product.subcategory})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Calculator Form */}
        <form onSubmit={handleCalculate} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold block mb-1">Your Height</label>
              <select
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
              >
                {["5'0\"", "5'2\"", "5'4\"", "5'6\"", "5'8\"", "5'10\"", "6'0\"+"].map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold block mb-1">Fit Preference</label>
              <select
                value={fitPreference}
                onChange={(e) => setFitPreference(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
              >
                <option value="Standard">Standard True to Size</option>
                <option value="Relaxed">Relaxed / Flowing</option>
                <option value="Snug">Tailored / Form-Fitting</option>
              </select>
            </div>

            <div>
              <label className="font-semibold block mb-1">Bust / Chest (inches)</label>
              <input
                type="number"
                min={28}
                max={50}
                value={bust}
                onChange={(e) => setBust(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
              />
            </div>

            <div>
              <label className="font-semibold block mb-1">Waist (inches)</label>
              <input
                type="number"
                min={24}
                max={46}
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-zinc-900 dark:bg-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Calculate Best Size</span>
          </button>
        </form>

        {/* Calculated Result */}
        {calculatedSize && (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 space-y-2 animate-fadeIn text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Recommended Size: <strong className="text-base font-extrabold">{calculatedSize}</strong>
              </span>
              <button
                onClick={() => {
                  onSelectSize(calculatedSize);
                  onClose();
                }}
                className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg font-bold text-[11px]"
              >
                Apply Size {calculatedSize}
              </button>
            </div>
            <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
              Based on your {bust}" bust measurement and {fitPreference.toLowerCase()} preference,
              size {calculatedSize} matches standard Indian sizing specifications.
            </p>
          </div>
        )}

        {/* Standard Measurement Matrix Table */}
        <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px]">
          <span className="font-bold uppercase tracking-wider text-zinc-400 block">
            Brand Sizing Matrix (Inches)
          </span>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-700 text-zinc-400">
                  <th className="py-1">Size</th>
                  <th className="py-1">Bust</th>
                  <th className="py-1">Waist</th>
                  <th className="py-1">Hips</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 text-zinc-600 dark:text-zinc-300">
                <tr>
                  <td className="py-1 font-bold text-zinc-900 dark:text-zinc-100">XS</td>
                  <td className="py-1">32–33"</td>
                  <td className="py-1">26–27"</td>
                  <td className="py-1">35–36"</td>
                </tr>
                <tr>
                  <td className="py-1 font-bold text-zinc-900 dark:text-zinc-100">S</td>
                  <td className="py-1">34–35"</td>
                  <td className="py-1">28–29"</td>
                  <td className="py-1">37–38"</td>
                </tr>
                <tr>
                  <td className="py-1 font-bold text-zinc-900 dark:text-zinc-100">M</td>
                  <td className="py-1">36–37"</td>
                  <td className="py-1">30–31"</td>
                  <td className="py-1">39–40"</td>
                </tr>
                <tr>
                  <td className="py-1 font-bold text-zinc-900 dark:text-zinc-100">L</td>
                  <td className="py-1">38–40"</td>
                  <td className="py-1">32–34"</td>
                  <td className="py-1">41–43"</td>
                </tr>
                <tr>
                  <td className="py-1 font-bold text-zinc-900 dark:text-zinc-100">XL</td>
                  <td className="py-1">41–43"</td>
                  <td className="py-1">35–37"</td>
                  <td className="py-1">44–46"</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
