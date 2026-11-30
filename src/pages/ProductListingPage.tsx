import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  SlidersHorizontal,
  X,
  RotateCcw,
  Sparkles,
  ChevronDown,
  Check,
  EyeOff
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';
import { PriceHideControl } from '../components/common/PriceHideControl';
import { CATEGORIES } from '../data/products';

export const ProductListingPage: React.FC<{ initialCategory?: string }> = ({
  initialCategory
}) => {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const catParam = searchParams.get('cat') || initialCategory || 'all';

  const { products, priceHideEnabled, budgetFilter } = useShop();

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState<string>(catParam);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [onlyVMartExclusive, setOnlyVMartExclusive] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'trending' | 'price-low' | 'price-high' | 'rating'>('trending');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Available filter options extracted from catalog
  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => {
      p.colors.forEach((c) => map.set(c.name, c.hex));
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products]);

  const availableSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '38', '39', '40'];

  const occasions = [
    { id: 'all', label: 'All Occasions' },
    { id: 'casual', label: 'Casual Daywear' },
    { id: 'festive', label: 'Festive & Cultural' },
    { id: 'wedding', label: 'Wedding Guest' },
    { id: 'work', label: 'Work & Professional' },
    { id: 'college', label: 'Campus & Street' },
    { id: 'party', label: 'Evening & Party' }
  ];

  // Filtering & Sorting
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search query
        if (queryParam) {
          const q = queryParam.toLowerCase();
          const match =
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.subcategory.toLowerCase().includes(q) ||
            p.material.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q));
          if (!match) return false;
        }

        // Category
        if (selectedCategory !== 'all') {
          if (selectedCategory === 'ethnic' && p.category !== 'ethnic') return false;
          if (selectedCategory === 'women' && p.category !== 'women' && p.category !== 'western')
            return false;
          if (selectedCategory === 'men' && p.category !== 'men') return false;
          if (selectedCategory === 'footwear' && p.category !== 'footwear') return false;
          if (selectedCategory === 'accessories' && p.category !== 'accessories') return false;
        }

        // V-Mart Exclusive
        if (onlyVMartExclusive && !p.isVMartExclusive) return false;

        // Occasion
        if (selectedOccasion !== 'all' && p.occasion !== selectedOccasion) return false;

        // Color
        if (selectedColors.length > 0) {
          const hasColor = p.colors.some((c) => selectedColors.includes(c.name));
          if (!hasColor) return false;
        }

        // Size
        if (selectedSizes.length > 0) {
          const hasSize = p.sizes.some((s) => selectedSizes.includes(s));
          if (!hasSize) return false;
        }

        // Price Hide budget ceiling check
        if (priceHideEnabled) {
          if (p.price < budgetFilter[0] || p.price > budgetFilter[1]) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'trending') return b.trendingScore - a.trendingScore;
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [
    products,
    queryParam,
    selectedCategory,
    onlyVMartExclusive,
    selectedOccasion,
    selectedColors,
    selectedSizes,
    priceHideEnabled,
    budgetFilter,
    sortBy
  ]);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedOccasion('all');
    setOnlyVMartExclusive(false);
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedColors.length > 0 ||
    selectedSizes.length > 0 ||
    selectedOccasion !== 'all' ||
    onlyVMartExclusive;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Banner / Price Hide Control */}
      <PriceHideControl />

      {/* Title & Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 dark:text-white">
            {queryParam
              ? `Search Results for "${queryParam}"`
              : selectedCategory === 'ethnic'
              ? 'Ethnic & Festive Collection'
              : selectedCategory === 'men'
              ? 'Men’s Contemporary Fashion'
              : 'Curated Fashion Catalog'}
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Showing <strong className="text-zinc-900 dark:text-zinc-100">{filteredProducts.length}</strong> fashion-first
            pieces
            {priceHideEnabled && (
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold ml-1.5">
                • Within ₹{budgetFilter[0]}–₹{budgetFilter[1]} budget
              </span>
            )}
          </p>
        </div>

        {/* Sort and mobile filter button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-semibold"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters {hasActiveFilters && '• Active'}</span>
          </button>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-zinc-400 dark:text-zinc-500 hidden sm:inline">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 font-medium text-xs focus:ring-1 focus:ring-emerald-500 cursor-pointer shadow-2xs"
            >
              <option value="trending">Trending & Spotlight</option>
              <option value="rating">Customer Rating</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-1 pb-2">
          <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium mr-1">Active:</span>

          {selectedCategory !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-medium">
              Category: {selectedCategory}
              <button onClick={() => setSelectedCategory('all')}>
                <X className="w-3 h-3 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200" />
              </button>
            </span>
          )}

          {onlyVMartExclusive && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 text-xs font-medium">
              V-Mart Exclusive
              <button onClick={() => setOnlyVMartExclusive(false)}>
                <X className="w-3 h-3 text-amber-500 hover:text-amber-800 dark:hover:text-amber-200" />
              </button>
            </span>
          )}

          {selectedOccasion !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-medium">
              Occasion: {selectedOccasion}
              <button onClick={() => setSelectedOccasion('all')}>
                <X className="w-3 h-3 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200" />
              </button>
            </span>
          )}

          {selectedColors.map((col) => (
            <span
              key={col}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-medium"
            >
              Color: {col}
              <button
                onClick={() => setSelectedColors(selectedColors.filter((c) => c !== col))}
              >
                <X className="w-3 h-3 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200" />
              </button>
            </span>
          ))}

          {selectedSizes.map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs font-medium"
            >
              Size: {s}
              <button onClick={() => setSelectedSizes(selectedSizes.filter((x) => x !== s))}>
                <X className="w-3 h-3 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200" />
              </button>
            </span>
          ))}

          <button
            onClick={clearAllFilters}
            className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline ml-2"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Grid & Sidebar Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block space-y-6 p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-xs sticky top-36">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-white">
              <SlidersHorizontal className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>Filters & Refinements</span>
            </div>
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:underline"
              >
                Reset
              </button>
            )}
          </div>

          {/* Categories */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider block">
              Categories
            </label>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500">({cat.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* V-Mart Exclusive Toggle */}
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className="text-xs font-bold text-zinc-900 dark:text-white block">V-Mart Exclusive</span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400">In-store & value retail lines</span>
              </div>
              <input
                type="checkbox"
                checked={onlyVMartExclusive}
                onChange={(e) => setOnlyVMartExclusive(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
            </label>
          </div>

          {/* Occasion */}
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
            <label className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider block">
              Occasion
            </label>
            <div className="space-y-1">
              {occasions.map((occ) => (
                <button
                  key={occ.id}
                  onClick={() => setSelectedOccasion(occ.id)}
                  className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                    selectedOccasion === occ.id
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <span>{occ.label}</span>
                  {selectedOccasion === occ.id && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Color filter */}
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
            <label className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider block">
              Palette & Color
            </label>
            <div className="flex flex-wrap gap-1.5">
              {availableColors.map((col) => {
                const isSelected = selectedColors.includes(col.name);
                return (
                  <button
                    key={col.name}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedColors(selectedColors.filter((c) => c !== col.name));
                      } else {
                        setSelectedColors([...selectedColors, col.name]);
                      }
                    }}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] transition-all ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-semibold'
                        : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/10"
                      style={{ backgroundColor: col.hex }}
                    />
                    <span>{col.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size filter */}
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
            <label className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider block">
              Size & Fit
            </label>
            <div className="flex flex-wrap gap-1.5">
              {availableSizes.map((size) => {
                const isSelected = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedSizes(selectedSizes.filter((s) => s !== size));
                      } else {
                        setSelectedSizes([...selectedSizes, size]);
                      }
                    }}
                    className={`w-9 h-8 rounded-lg border text-xs font-medium flex items-center justify-center transition-all ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-600 text-white font-bold'
                        : 'border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="md:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 p-12 text-center space-y-4 shadow-xs">
              <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-800 mx-auto flex items-center justify-center text-zinc-400">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">No pieces match your filters</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                {priceHideEnabled
                  ? `There are no pieces within your current budget of ₹${budgetFilter[0]}–₹${budgetFilter[1]}. Try adjusting your budget or clearing filters.`
                  : 'Try loosening your color, size, or occasion filters to see more results.'}
              </p>
              <button
                onClick={clearAllFilters}
                className="px-5 py-2.5 rounded-xl bg-zinc-900 dark:bg-white hover:bg-emerald-700 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-semibold text-xs transition-colors shadow-xs"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white dark:bg-zinc-900 p-6 animate-slideUp">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <h3 className="font-bold text-base text-zinc-900 dark:text-white">Filter Products</h3>
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="p-1 rounded-full text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-4 space-y-6">
            <div>
              <span className="font-bold text-xs uppercase text-zinc-500 dark:text-zinc-400 block mb-2">Category</span>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCategory(c.id)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold ${
                      selectedCategory === c.id
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="font-bold text-xs uppercase text-zinc-500 dark:text-zinc-400 block mb-2">Occasion</span>
              <div className="grid grid-cols-2 gap-2">
                {occasions.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setSelectedOccasion(o.id)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold ${
                      selectedOccasion === o.id
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex gap-2">
            <button
              onClick={clearAllFilters}
              className="flex-1 py-3 text-xs font-semibold text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 rounded-xl"
            >
              Reset
            </button>
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="flex-1 py-3 text-xs font-bold text-white bg-zinc-900 dark:bg-emerald-600 rounded-xl"
            >
              Apply ({filteredProducts.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
