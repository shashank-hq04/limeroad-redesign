import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, Sparkles, ArrowRight, Heart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';

export const MoodsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeMoodId = searchParams.get('mood') || 'minimal';
  const { products } = useShop();

  const moodsList = [
    {
      id: 'minimal',
      title: 'Feeling Minimal',
      tagline: 'Quiet Luxury & Architecture Casual',
      description: 'Clean architectural lines, neutral French linens, and monochrome tailored aesthetics.',
      heroImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
      productIds: ['lr-wst-01', 'lr-men-02', 'lr-wst-04', 'lr-acc-01', 'lr-foot-02']
    },
    {
      id: 'college',
      title: 'College Ready',
      tagline: 'Effortless Campus Fits & Streetwear',
      description: 'Heavyweight hoodies, relaxed wide-leg vintage denims, and all-day walking sneakers.',
      heroImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
      productIds: ['lr-men-01', 'lr-wst-05', 'lr-foot-02', 'lr-men-04', 'lr-wst-03']
    },
    {
      id: 'festive',
      title: 'Festive Mood',
      tagline: 'Royal Indian Craftsmanship & Zari',
      description: 'Pure Chanderi silks, gota patti embroidery, Rajasthani Kundan chandbalis, and bite-free velvet mojaris.',
      heroImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=80',
      productIds: ['lr-eth-01', 'lr-eth-02', 'lr-acc-02', 'lr-foot-01', 'lr-men-03', 'lr-eth-03']
    },
    {
      id: 'date-night',
      title: 'Date Night Chic',
      tagline: 'Sensual Textures & Evening Silhouettes',
      description: 'Liquid champagne satin slip skirts, relaxed tailored blazers, and ergonomic crescent shoulder bags.',
      heroImage: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=1200&q=80',
      productIds: ['lr-wst-04', 'lr-wst-01', 'lr-acc-01', 'lr-wst-02']
    },
    {
      id: 'weekend',
      title: 'Weekend Casual',
      tagline: 'Sun-Drenched Resort & Getaways',
      description: 'Breathable poplin sundresses, textured slub shirts, and sun-bleached linen coordinates.',
      heroImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80',
      productIds: ['lr-wst-02', 'lr-men-01', 'lr-foot-02', 'lr-acc-01']
    }
  ];

  const currentMood = moodsList.find((m) => m.id === activeMoodId) || moodsList[0];

  const moodProducts = currentMood.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Mood Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <span className="text-xs text-zinc-400 dark:text-zinc-500 font-semibold mr-1">Choose Mood:</span>
        {moodsList.map((m) => (
          <button
            key={m.id}
            onClick={() => setSearchParams({ mood: m.id })}
            className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
              currentMood.id === m.id
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 shadow-sm'
                : 'bg-white dark:bg-zinc-850 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700'
            }`}
          >
            {m.title}
          </button>
        ))}
      </div>

      {/* Mood Hero Presentation */}
      <div className="relative rounded-3xl overflow-hidden bg-zinc-950 text-white border border-zinc-800 shadow-xl aspect-16/7 sm:aspect-16/6 flex items-end">
        <img
          src={currentMood.heroImage}
          alt={currentMood.title}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

        <div className="relative z-10 p-6 sm:p-10 space-y-2 max-w-2xl">
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
            {currentMood.tagline}
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            {currentMood.title}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
            {currentMood.description}
          </p>
        </div>
      </div>

      {/* Products matching this mood */}
      <div className="space-y-4">
        <div className="flex justify-between items-end border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <div>
            <h2 className="text-xl font-serif font-bold text-zinc-900 dark:text-white">
              Curated Wardrobe for {currentMood.title} ({moodProducts.length} Pieces)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Stylist-approved pairings tailored to this vibe.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {moodProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};
