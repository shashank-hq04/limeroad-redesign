import React, { useState } from 'react';
import {
  Layers,
  Sparkles,
  ShoppingBag,
  RefreshCw,
  FolderPlus,
  Check,
  Plus,
  ArrowRight
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';

export const OutfitBuilderPage: React.FC = () => {
  const { products, addToCart, createPlaylist, addProductToPlaylist, showToast } = useShop();

  // Hero options
  const heroOptions = products.filter(
    (p) =>
      p.subcategory.includes('Suits') ||
      p.subcategory.includes('Shirts') ||
      p.subcategory.includes('Blazers') ||
      p.subcategory.includes('Dresses') ||
      p.subcategory.includes('Ethnic')
  );

  const [heroProduct, setHeroProduct] = useState<Product>(heroOptions[0] || products[0]);

  // Suggest complementary items based on hero product
  const bottomsOptions = products.filter(
    (p) =>
      p.subcategory.includes('Trousers') ||
      p.subcategory.includes('Jeans') ||
      p.subcategory.includes('Skirts') ||
      p.subcategory.includes('Sharara')
  );

  const footwearOptions = products.filter((p) => p.category === 'footwear');
  const accessoriesOptions = products.filter((p) => p.category === 'accessories');

  const [selectedBottom, setSelectedBottom] = useState<Product>(bottomsOptions[0] || products[1]);
  const [selectedFootwear, setSelectedFootwear] = useState<Product>(footwearOptions[0] || products[2]);
  const [selectedAccessory, setSelectedAccessory] = useState<Product>(accessoriesOptions[0] || products[3]);

  // Modal / selector states for swapping
  const [activeSwapSlot, setActiveSwapSlot] = useState<'bottom' | 'footwear' | 'accessory' | null>(null);

  // Bundle calculations
  const rawTotal =
    heroProduct.price + selectedBottom.price + selectedFootwear.price + selectedAccessory.price;
  const bundleDiscount = Math.round(rawTotal * 0.15); // 15% complete look discount
  const finalBundlePrice = rawTotal - bundleDiscount;

  const handleAddEntireOutfit = () => {
    addToCart(heroProduct);
    addToCart(selectedBottom);
    addToCart(selectedFootwear);
    addToCart(selectedAccessory);
    showToast('Complete 4-piece outfit added to bag with 15% look discount!', 'success');
  };

  const handleSaveAsPlaylist = () => {
    const title = `${heroProduct.subcategory} Coordinated Look`;
    const plId = createPlaylist(
      title,
      `Curated styling outfit centered around ${heroProduct.name}`,
      heroProduct.image
    );
    addProductToPlaylist(plId, heroProduct.id);
    addProductToPlaylist(plId, selectedBottom.id);
    addProductToPlaylist(plId, selectedFootwear.id);
    addProductToPlaylist(plId, selectedAccessory.id);
    showToast(`Outfit saved as playlist "${title}"!`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header */}
      <div className="bg-linear-to-r from-emerald-950 via-zinc-900 to-zinc-950 rounded-3xl p-8 sm:p-12 text-white border border-zinc-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>Interactive Styling Canvas</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            Build My Outfit
          </h1>
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
            Never wonder what to wear with that new purchase. Select your hero statement garment, and
            our coordination engine will instantly style complementary bottoms, footwear, and
            accessories.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-zinc-800/80 border border-zinc-700/70 text-right space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 block">
            Coordinated Bundle Discount
          </span>
          <div className="text-2xl font-extrabold text-white">Save 15% on Full Outfit</div>
          <p className="text-xs text-zinc-400">Bundle pricing automatically applied at checkout</p>
        </div>
      </div>

      {/* Step 1: Select Hero Product */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
          <div>
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white">Step 1: Choose Your Hero Garment</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">The centerpiece your entire look builds around.</p>
          </div>
          <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
            Active: {heroProduct.name.slice(0, 24)}...
          </span>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
          {heroOptions.map((p) => {
            const isSelected = p.id === heroProduct.id;
            return (
              <div
                key={p.id}
                onClick={() => setHeroProduct(p)}
                className={`w-36 shrink-0 rounded-2xl border overflow-hidden cursor-pointer transition-all ${
                  isSelected
                    ? 'border-emerald-600 ring-2 ring-emerald-500 shadow-md scale-102 bg-white dark:bg-zinc-900'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900'
                }`}
              >
                <div className="aspect-3/4 relative overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  {isSelected && (
                    <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                      ✓
                    </span>
                  )}
                </div>
                <div className="p-2 text-center bg-white dark:bg-zinc-900">
                  <p className="text-[11px] font-bold text-zinc-900 dark:text-zinc-100 truncate">{p.name}</p>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">₹{p.price}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 2: The Coordinated 4-Piece Canvas */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
          <div>
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white">Step 2: Recommended Coordinates</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Harmonized by color palette, occasion, and fabric drape.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Slot 1: Hero */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border-2 border-emerald-600/60 p-4 flex flex-col justify-between space-y-3 shadow-md relative">
            <span className="absolute -top-3 left-4 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
              Hero Piece
            </span>
            <div className="aspect-3/4 rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
              <img src={heroProduct.image} alt={heroProduct.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                {heroProduct.brand}
              </span>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-white line-clamp-1">{heroProduct.name}</h4>
              <p className="text-xs font-extrabold text-zinc-900 dark:text-white mt-1">₹{heroProduct.price}</p>
            </div>
          </div>

          {/* Slot 2: Bottom */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 p-4 flex flex-col justify-between space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                Bottoms Pairing
              </span>
              <button
                onClick={() => setActiveSwapSlot('bottom')}
                className="text-xs text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 font-bold flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Swap
              </button>
            </div>
            <div className="aspect-3/4 rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
              <img src={selectedBottom.image} alt={selectedBottom.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                {selectedBottom.brand}
              </span>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-white line-clamp-1">{selectedBottom.name}</h4>
              <p className="text-xs font-extrabold text-zinc-900 dark:text-white mt-1">₹{selectedBottom.price}</p>
            </div>
          </div>

          {/* Slot 3: Footwear */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 p-4 flex flex-col justify-between space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                Footwear Pairing
              </span>
              <button
                onClick={() => setActiveSwapSlot('footwear')}
                className="text-xs text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 font-bold flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Swap
              </button>
            </div>
            <div className="aspect-3/4 rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
              <img
                src={selectedFootwear.image}
                alt={selectedFootwear.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                {selectedFootwear.brand}
              </span>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-white line-clamp-1">{selectedFootwear.name}</h4>
              <p className="text-xs font-extrabold text-zinc-900 dark:text-white mt-1">₹{selectedFootwear.price}</p>
            </div>
          </div>

          {/* Slot 4: Accessory */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 p-4 flex flex-col justify-between space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                Statement Accessory
              </span>
              <button
                onClick={() => setActiveSwapSlot('accessory')}
                className="text-xs text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 font-bold flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Swap
              </button>
            </div>
            <div className="aspect-3/4 rounded-2xl overflow-hidden bg-zinc-100">
              <img
                src={selectedAccessory.image}
                alt={selectedAccessory.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                {selectedAccessory.brand}
              </span>
              <h4 className="text-xs font-bold text-zinc-900 line-clamp-1">{selectedAccessory.name}</h4>
              <p className="text-xs font-extrabold text-zinc-900 mt-1">₹{selectedAccessory.price}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Step 3: Bundle Summary & Actions */}
      <div className="p-6 rounded-3xl bg-zinc-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-zinc-800">
        <div className="space-y-1">
          <span className="text-xs text-zinc-400 font-medium">Complete 4-Piece Look Total</span>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-white">₹{finalBundlePrice}</span>
            <span className="text-sm text-zinc-400 line-through">₹{rawTotal}</span>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2.5 py-0.5 rounded border border-emerald-800">
              Save ₹{bundleDiscount} (15% Bundle Discount)
            </span>
          </div>
          <p className="text-[11px] text-zinc-400">Includes Free Express Delivery & 7-Day Exchange</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <button
            onClick={handleSaveAsPlaylist}
            className="flex-1 md:flex-none px-5 py-3 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs border border-zinc-700 flex items-center justify-center gap-2 transition-colors"
          >
            <FolderPlus className="w-4 h-4 text-emerald-400" />
            <span>Save as Playlist</span>
          </button>

          <button
            onClick={handleAddEntireOutfit}
            className="flex-1 md:flex-none px-7 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-900/40"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add Complete Outfit to Bag</span>
          </button>
        </div>
      </div>

      {/* Item Swap Modal */}
      {activeSwapSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-zinc-100 dark:border-zinc-800 space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="font-bold text-sm text-zinc-900 dark:text-white capitalize">
                Swap {activeSwapSlot} Alternative
              </h3>
              <button
                onClick={() => setActiveSwapSlot(null)}
                className="text-xs font-semibold text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto">
              {(activeSwapSlot === 'bottom'
                ? bottomsOptions
                : activeSwapSlot === 'footwear'
                ? footwearOptions
                : accessoriesOptions
              ).map((alt) => (
                <div
                  key={alt.id}
                  onClick={() => {
                    if (activeSwapSlot === 'bottom') setSelectedBottom(alt);
                    if (activeSwapSlot === 'footwear') setSelectedFootwear(alt);
                    if (activeSwapSlot === 'accessory') setSelectedAccessory(alt);
                    setActiveSwapSlot(null);
                  }}
                  className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 dark:hover:border-emerald-500 hover:bg-emerald-50/20 dark:hover:bg-emerald-950/20 cursor-pointer transition-all flex flex-col justify-between"
                >
                  <img src={alt.image} alt={alt.name} className="w-full aspect-3/4 object-cover rounded-xl" />
                  <p className="text-xs font-bold text-zinc-900 dark:text-white mt-2 truncate">{alt.name}</p>
                  <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">₹{alt.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
