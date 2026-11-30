import React, { useState } from 'react';
import { Shirt, Plus, Trash2, Sparkles, Layers, ArrowRight, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { WardrobeItem } from '../types';
import { Link } from 'react-router-dom';

export const WardrobePage: React.FC = () => {
  const { wardrobe, addToWardrobe, removeFromWardrobe, products, showToast } = useShop();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New item form
  const [itemName, setItemName] = useState('');
  const [itemCategory, setItemCategory] = useState<WardrobeItem['category']>('Tops');
  const [itemColor, setItemColor] = useState('White');
  const [itemBrand, setItemBrand] = useState('My Closet');

  const categories = ['All', 'Tops', 'Bottoms', 'Footwear', 'Ethnic', 'Dresses', 'Accessories'];

  const filteredWardrobe = wardrobe.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim()) return;

    addToWardrobe({
      name: itemName.trim(),
      category: itemCategory,
      color: itemColor,
      brand: itemBrand.trim() || 'My Closet',
      image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80',
      isFromLimeRoad: false
    });

    setItemName('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header Banner */}
      <div className="bg-linear-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white rounded-3xl p-8 sm:p-12 border border-zinc-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <Shirt className="w-3.5 h-3.5" />
            <span>Smart Wardrobe Management</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            My Digital Wardrobe
          </h1>
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
            Catalogue the clothing you already own. When discovering new pieces on LimeRoad, our
            styling engine tests pairing compatibility with your existing closet staples.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-lg shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Owned Garment</span>
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-zinc-200 dark:border-zinc-800">
        <span className="text-xs text-zinc-400 dark:text-zinc-500 font-semibold mr-1">Filter Closet:</span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 shadow-xs'
                : 'bg-white dark:bg-zinc-850 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Wardrobe Items Grid */}
      <div className="space-y-4">
        <div className="flex justify-between items-center text-xs text-zinc-500 dark:text-zinc-400">
          <span>{filteredWardrobe.length} Pieces in your digitized wardrobe</span>
          <Link to="/outfit-builder" className="text-emerald-700 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1">
            <span>Mix with LimeRoad Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {filteredWardrobe.length === 0 ? (
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-12 text-center space-y-3">
            <Shirt className="w-8 h-8 text-zinc-400 dark:text-zinc-500 mx-auto" />
            <h3 className="font-bold text-zinc-800 dark:text-zinc-200 text-sm">No items in this category</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Tap "Add Owned Garment" to start digitizing pieces you wear everyday.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {filteredWardrobe.map((item) => (
              <div
                key={item.id}
                className="group relative bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden shadow-xs hover:shadow-lg transition-all p-3 space-y-2.5 flex flex-col justify-between"
              >
                <div className="aspect-3/4 rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  {item.isFromLimeRoad && (
                    <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-xs">
                      LimeRoad Order
                    </span>
                  )}
                  <button
                    onClick={() => removeFromWardrobe(item.id)}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 dark:bg-zinc-800/90 text-zinc-500 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-400 shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 block">
                    {item.category} • {item.color}
                  </span>
                  <h4 className="font-bold text-xs text-zinc-900 dark:text-white truncate mt-0.5">{item.name}</h4>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">{item.brand}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-zinc-100 dark:border-zinc-800 space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <Shirt className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                <h3 className="font-bold text-sm text-zinc-900 dark:text-white">Add Item to Digital Closet</h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddItem} className="space-y-3.5 text-xs">
              <div>
                <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">Garment Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Crisp White Poplin Shirt"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-zinc-400 dark:placeholder-zinc-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">Category</label>
                  <select
                    value={itemCategory}
                    onChange={(e) => setItemCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {categories.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">Color Shade</label>
                  <input
                    type="text"
                    value={itemColor}
                    onChange={(e) => setItemColor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">Brand or Origin</label>
                <input
                  type="text"
                  value={itemBrand}
                  onChange={(e) => setItemBrand(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2.5 text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl font-bold shadow-xs transition-colors"
                >
                  Save to Wardrobe
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
