import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const FashionDNAModal: React.FC = () => {
  const { isFashionDNAModalOpen, setIsFashionDNAModalOpen, fashionDNA, saveFashionDNA } = useShop();

  const [step, setStep] = useState(1);
  const [selectedStyles, setSelectedStyles] = useState<string[]>(fashionDNA.selectedStyles || []);
  const [favoriteColors, setFavoriteColors] = useState<string[]>(fashionDNA.favoriteColors || []);
  const [preferredFits, setPreferredFits] = useState<string[]>(fashionDNA.preferredFits || []);
  const [budgetRange, setBudgetRange] = useState<[number, number]>(fashionDNA.budgetRange || [999, 2999]);

  if (!isFashionDNAModalOpen) return null;

  const styleOptions = [
    { id: 'Minimalist', title: 'Quiet Minimalist', desc: 'Neutral tones, clean tailoring, capsule staples' },
    { id: 'Ethnic Modern', title: 'Ethnic Modern', desc: 'Handloom fabrics, contemporary kurtas, artisanal jewellery' },
    { id: 'Streetwear', title: 'Urban Streetwear', desc: 'Drop-shoulder hoodies, chunky sneakers, vintage denim' },
    { id: 'Festive Glam', title: 'Festive Glam', desc: 'Silk anarkalis, mirror work, Kundan earrings, royal velvets' },
    { id: 'Smart Casual', title: 'Smart Casual', desc: 'Linen blazers, relaxed pleated trousers, sharp loafers' },
    { id: 'Contemporary', title: 'Contemporary Chic', desc: 'Satin slip skirts, tiered poplins, sculptural silhouettes' }
  ];

  const colorOptions = [
    { name: 'Sage Green', hex: '#84A98C' },
    { name: 'Almond Beige', hex: '#E6D7C3' },
    { name: 'Terracotta Rust', hex: '#C86D51' },
    { name: 'Obsidian Black', hex: '#1C1917' },
    { name: 'Indigo Washed', hex: '#2B4C7E' },
    { name: 'Champagne Gold', hex: '#F5E6CA' },
    { name: 'Teal Peacock', hex: '#005F73' },
    { name: 'Emerald Green', hex: '#064E3B' }
  ];

  const fitOptions = [
    'Tailored Relaxed',
    'Flared Kalidar',
    'High-Rise Wide Leg',
    'Drop-Shoulder Boxy',
    'Single-Pleat Straight',
    'Body-Skimming Bias'
  ];

  const toggleItem = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleFinish = () => {
    saveFashionDNA({
      selectedStyles,
      favoriteColors,
      preferredFits,
      budgetRange,
      isCompleted: true
    });
    setIsFashionDNAModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-zinc-900 rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-zinc-100 dark:border-zinc-800 flex flex-col animate-scaleUp">
        {/* Top bar */}
        <div className="p-4 px-6 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-900/80">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-zinc-900 dark:text-white text-sm">Personalize Your Fashion DNA</h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Step {step} of 3 • 30-Second Discovery Setup</p>
            </div>
          </div>
          <button
            onClick={() => setIsFashionDNAModalOpen(false)}
            className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step indicator */}
        <div className="w-full h-1 bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Step Body */}
        <div className="p-6 overflow-y-auto max-h-[65vh]">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-zinc-900 dark:text-white">Which aesthetic personas define you?</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Select all styles that match your everyday vibe.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {styleOptions.map((opt) => {
                  const isSelected = selectedStyles.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleItem(selectedStyles, setSelectedStyles, opt.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/60 dark:bg-emerald-950/40 shadow-xs ring-1 ring-emerald-500'
                          : 'border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-850 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-zinc-900 dark:text-white">{opt.title}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 leading-snug">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-zinc-900 dark:text-white">What shades do you gravitate towards?</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">We'll prioritize outfits tuned to your chosen palette.</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                {colorOptions.map((col) => {
                  const isSelected = favoriteColors.includes(col.name);
                  return (
                    <button
                      key={col.name}
                      type="button"
                      onClick={() => toggleItem(favoriteColors, setFavoriteColors, col.name)}
                      className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/40 shadow-xs'
                          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-850 hover:border-zinc-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      <span
                        className="w-8 h-8 rounded-full border border-black/10 shadow-inner flex items-center justify-center"
                        style={{ backgroundColor: col.hex }}
                      >
                        {isSelected && <Check className="w-4 h-4 text-white drop-shadow-sm" />}
                      </span>
                      <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 text-center">{col.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h4 className="text-base font-bold text-zinc-900 dark:text-white">Preferred silhouettes & shopping budget</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Fine-tunes fit and price parameters for your profile.</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-2">Favorite Silhouettes</label>
                <div className="flex flex-wrap gap-2">
                  {fitOptions.map((fit) => {
                    const isSelected = preferredFits.includes(fit);
                    return (
                      <button
                        key={fit}
                        type="button"
                        onClick={() => toggleItem(preferredFits, setPreferredFits, fit)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                          isSelected
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        {fit}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2">
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-2">
                  Preferred Price Bracket: <span className="text-emerald-700 dark:text-emerald-400 font-bold">₹{budgetRange[0]} – ₹{budgetRange[1]}</span>
                </label>
                <div className="flex gap-2">
                  {[
                    { label: 'Budget Under ₹1,500', range: [500, 1500] as [number, number] },
                    { label: 'Sweet Spot ₹1,000–₹2,500', range: [1000, 2500] as [number, number] },
                    { label: 'Premium ₹2,500+', range: [2500, 8000] as [number, number] }
                  ].map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() => setBudgetRange(b.range)}
                      className={`flex-1 p-2.5 text-xs rounded-xl border text-center font-medium transition-all ${
                        budgetRange[0] === b.range[0] && budgetRange[1] === b.range[1]
                          ? 'border-zinc-900 dark:border-white bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 shadow-xs'
                          : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="p-4 px-6 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/80 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              if (step > 1) setStep(step - 1);
              else setIsFashionDNAModalOpen(false);
            }}
            className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white px-3 py-2 transition-colors"
          >
            {step > 1 ? (
              <>
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </>
            ) : (
              'Skip for now'
            )}
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-emerald-700 dark:bg-zinc-100 dark:hover:bg-emerald-500 dark:text-zinc-900 dark:hover:text-white text-white font-semibold text-xs transition-colors shadow-sm"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Apply My Fashion DNA</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
