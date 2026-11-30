import React, { useState } from 'react';
import { Heart, Eye, Music2, ShoppingBag, Star, EyeOff, Sparkles, Scale, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { AddToPlaylistModal } from './AddToPlaylistModal';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductCardProps {
  product: Product;
  matchScore?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, matchScore }) => {
  const {
    isInWishlist,
    toggleWishlist,
    addToCart,
    setQuickViewProduct,
    isProductPriceHidden,
    togglePriceReveal,
    fashionDNA,
    addToComparison,
    removeFromComparison,
    isCompared,
    addRecentlyViewed
  } = useShop();

  const [isHovered, setIsHovered] = useState(false);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const isHidden = isProductPriceHidden(product.id);
  const itemIsCompared = isCompared(product.id);

  // Check if product matches user's fashion DNA
  const matchesDNA =
    fashionDNA.isCompleted &&
    product.stylePersona.some((style) => fashionDNA.selectedStyles.includes(style));

  const handleCardClick = () => {
    addRecentlyViewed(product.id);
  };

  return (
    <>
      <div
        className="group relative bg-white dark:bg-zinc-900 rounded-2xl border border-stone-200/70 dark:border-zinc-800/80 overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_32px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_16px_32px_rgba(0,0,0,0.3)] transition-all duration-300 flex flex-col justify-between"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-3/4 overflow-hidden bg-stone-100 dark:bg-zinc-850">
          <Link
            to={`/product/${product.id}`}
            onClick={handleCardClick}
            className="block w-full h-full"
          >
            <ImageWithFallback
              src={isHovered && product.gallery[1] ? product.gallery[1] : product.image}
              alt={product.name}
              fallbackCategory={product.category}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </Link>

          {/* Minimal Tag: Single pill to avoid visual clutter */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10 pointer-events-none">
            {product.isVMartExclusive ? (
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-amber-500/90 text-white backdrop-blur-md shadow-xs">
                V-Mart
              </span>
            ) : matchesDNA ? (
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-emerald-700/90 text-white backdrop-blur-md shadow-xs flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                {matchScore || 98}% Match
              </span>
            ) : null}
          </div>

          {/* Top-Right Wishlist Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 z-10 ${
              isFavorited
                ? 'bg-rose-50 text-rose-600 shadow-md scale-105'
                : 'bg-white/85 dark:bg-zinc-900/85 text-stone-600 dark:text-zinc-300 hover:text-rose-500 hover:scale-105 shadow-xs backdrop-blur-md'
            }`}
            aria-label="Add to wishlist"
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>

          {/* Frosted Action Dock on Hover: Clean & uncluttered */}
          <div
            className={`absolute bottom-2.5 inset-x-2.5 flex items-center gap-1.5 transition-all duration-300 z-10 ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
            }`}
          >
            <button
              onClick={() => setQuickViewProduct(product)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md hover:bg-white dark:hover:bg-zinc-800 text-stone-800 dark:text-zinc-100 rounded-xl text-xs font-semibold shadow-md transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-stone-500 dark:text-zinc-400" />
              <span>Quick View</span>
            </button>

            <button
              onClick={() => setShowPlaylistModal(true)}
              className="w-8 h-8 flex items-center justify-center bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md hover:bg-emerald-50 dark:hover:bg-emerald-950/60 hover:text-emerald-700 text-stone-700 dark:text-zinc-300 rounded-xl shadow-md transition-colors"
              title="Add to Fashion Playlist"
            >
              <Music2 className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (itemIsCompared) {
                  removeFromComparison(product.id);
                } else {
                  addToComparison(product.id);
                }
              }}
              className={`w-8 h-8 flex items-center justify-center backdrop-blur-md rounded-xl shadow-md transition-colors ${
                itemIsCompared
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white/95 dark:bg-zinc-900/95 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 hover:text-emerald-700 text-stone-700 dark:text-zinc-300'
              }`}
              title={itemIsCompared ? 'Remove from comparison' : 'Compare with other garments'}
            >
              {itemIsCompared ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Product Details Area: Refined Editorial Hierarchy */}
        <div className="p-3.5 flex flex-col flex-1 justify-between gap-2">
          <div>
            <div className="flex items-center justify-between text-[10px] text-stone-400 dark:text-zinc-500 font-semibold uppercase tracking-wider mb-0.5">
              <span>{product.brand}</span>
              <div className="flex items-center gap-0.5 text-stone-600 dark:text-zinc-400 normal-case">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span>{product.rating}</span>
              </div>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={handleCardClick}
              className="font-medium text-xs sm:text-sm text-stone-900 dark:text-zinc-100 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors line-clamp-1"
            >
              {product.name}
            </Link>

            <p className="text-[11px] text-stone-500 dark:text-zinc-400 truncate mt-0.5">
              {product.material} • {product.fit}
            </p>
          </div>

          {/* Pricing & Add to Bag Area */}
          <div className="pt-2 border-t border-stone-100 dark:border-zinc-800/80 flex items-center justify-between">
            {isHidden ? (
              <button
                type="button"
                onClick={() => togglePriceReveal(product.id)}
                className="group/reveal flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/50 transition-colors"
                title="Click to reveal individual price tag"
              >
                <EyeOff className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Aesthetic Mode</span>
                <span className="text-[10px] text-emerald-700 dark:text-emerald-300 underline font-semibold ml-0.5">
                  Reveal
                </span>
              </button>
            ) : (
              <div className="flex items-baseline gap-1.5">
                <span className="font-bold text-sm text-stone-900 dark:text-zinc-100">
                  ₹{product.price}
                </span>
                <span className="text-[11px] text-stone-400 dark:text-zinc-500 line-through">
                  ₹{product.originalPrice}
                </span>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  {product.discountPercent}% off
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => addToCart(product)}
              className="w-8 h-8 rounded-xl bg-stone-900 dark:bg-zinc-100 hover:bg-emerald-700 dark:hover:bg-emerald-500 text-white dark:text-stone-900 flex items-center justify-center transition-all duration-200 shadow-xs hover:scale-105"
              title="Add to Shopping Bag"
              aria-label="Add to cart"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Playlist modal */}
      {showPlaylistModal && (
        <AddToPlaylistModal product={product} onClose={() => setShowPlaylistModal(false)} />
      )}
    </>
  );
};
