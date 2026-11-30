import React, { useState } from 'react';
import { Calendar, Sparkles, ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';

export const FashionCalendarPage: React.FC = () => {
  const { products } = useShop();

  const events = [
    {
      id: 'wedding-season',
      title: 'Winter Wedding Season',
      dateRange: 'Dec 15 – Jan 20',
      description: 'Royal Chanderi silks, gota patti embroidery, and handcrafted Kundan chandbalis for Sangeet nights.',
      tag: 'Festive & Regal',
      productIds: ['lr-eth-01', 'lr-acc-02', 'lr-foot-01', 'lr-eth-02', 'lr-men-03']
    },
    {
      id: 'college-fest',
      title: 'Annual College Fest & Concerts',
      dateRange: 'Jan 10 – Jan 25',
      description: 'High-impact streetwear, 380 GSM drop-shoulder hoodies, chunky platform sneakers, and vintage denim.',
      tag: 'Youth & Street',
      productIds: ['lr-men-04', 'lr-wst-05', 'lr-foot-02', 'lr-men-01']
    },
    {
      id: 'boardroom-summit',
      title: 'Annual Corporate Summit & Presentations',
      dateRange: 'Feb 01 – Feb 10',
      description: 'Bespoke European linen blazers, single-pleat straight trousers, and structured vegan leather totes.',
      tag: 'Quiet Luxury Workwear',
      productIds: ['lr-wst-01', 'lr-men-02', 'lr-acc-01', 'lr-wst-04']
    },
    {
      id: 'spring-getaway',
      title: 'Holi Long-Weekend & Coastal Getaway',
      dateRange: 'March 18 – March 23',
      description: 'Organic cotton poplin tier dresses, washed slub shirts, and effortless sun-drenched resortwear.',
      tag: 'Vacation & Resort',
      productIds: ['lr-wst-02', 'lr-men-01', 'lr-acc-01', 'lr-foot-02']
    }
  ];

  const [activeEventId, setActiveEventId] = useState(events[0].id);
  const activeEvent = events.find((e) => e.id === activeEventId) || events[0];

  const eventProducts = activeEvent.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Banner */}
      <div className="bg-linear-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white rounded-3xl p-8 sm:p-12 border border-zinc-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <Calendar className="w-3.5 h-3.5" />
            <span>Occasion Intelligence</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            Occasion Fashion Calendar
          </h1>
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
            Plan your outfits ahead of India's cultural milestones. From winter wedding sangeets to
            college fest concerts and boardroom summits, discover curated wardrobes scheduled by date.
          </p>
        </div>
      </div>

      {/* Calendar Timeline Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {events.map((ev) => {
          const isSelected = ev.id === activeEventId;
          return (
            <button
              key={ev.id}
              onClick={() => setActiveEventId(ev.id)}
              className={`p-5 rounded-3xl border text-left transition-all flex flex-col justify-between space-y-3 ${
                isSelected
                  ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 shadow-md ring-1 ring-emerald-500'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                  {ev.dateRange}
                </span>
                <h3 className="font-serif font-bold text-base text-zinc-900 dark:text-white pt-1">{ev.title}</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">{ev.description}</p>
              </div>

              <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500">{ev.tag}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Event Wardrobe Grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <div>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              {activeEvent.dateRange}
            </span>
            <h2 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white mt-0.5">
              Curated Outfits for {activeEvent.title}
            </h2>
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">{eventProducts.length} Styled Pieces</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {eventProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
