import React, { useState } from 'react';
import { Heart, Eye, Music2, ShoppingBag, Star, EyeOff, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { AddToPlaylistModal } from './AddToPlaylistModal';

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
    priceHideEnabled,
    revealedProductPrices,
    revealProductPrice,
    fashionDNA
  } = useShop();

  const [isHovered, setIsHovered] = useState(false);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');

  const isFavorited = isInWishlist(product.id);
  const isPriceRevealed = revealedProductPrices[product.id];
  const shouldHidePrice = priceHideEnabled && !isPriceRevealed;

  // Check if product matches user's fashion DNA
  const matchesDNA =
    fashionDNA.isCompleted &&
    product.stylePersona.some((style) => fashionDNA.selectedStyles.includes(style));

  return (
    <>
      <div
        className="group relative bg-white rounded-2xl border border-zinc-200/70 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-3/4 overflow-hidden bg-zinc-100">
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img
              src={isHovered && product.gallery[1] ? product.gallery[1] : product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          </Link>

          {/* Badges Overlay */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {product.isVMartExclusive && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase bg-amber-500 text-white shadow-xs">
                V-Mart Exclusive
              </span>
            )}
            {matchesDNA && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase bg-emerald-600 text-white shadow-xs">
                <Sparkles className="w-2.5 h-2.5" />
                {matchScore || 96}% DNA Match
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 ${
              isFavorited
                ? 'bg-rose-50 text-rose-600 shadow-md scale-110'
                : 'bg-white/90 text-zinc-600 hover:text-rose-500 shadow-xs'
            }`}
            aria-label="Add to wishlist"
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>

          {/* Floating Actions on Hover */}
          <div
            className={`absolute bottom-3 inset-x-3 flex items-center gap-1.5 transition-all duration-300 z-10 ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
            }`}
          >
            <button
              onClick={() => setQuickViewProduct(product)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-white/95 backdrop-blur-xs hover:bg-white text-zinc-800 rounded-xl text-xs font-semibold shadow-md transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              Quick View
            </button>
            <button
              onClick={() => setShowPlaylistModal(true)}
              className="w-9 h-9 flex items-center justify-center bg-white/95 backdrop-blur-xs hover:bg-emerald-50 hover:text-emerald-700 text-zinc-700 rounded-xl shadow-md transition-colors"
              title="Add to Fashion Playlist"
            >
              <Music2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Product Details */}
        <div className="p-3.5 flex flex-col flex-1 justify-between gap-2">
          <div>
            <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
              <span className="font-semibold tracking-wide uppercase text-[10px] text-zinc-400">
                {product.brand}
              </span>
              <div className="flex items-center gap-0.5 bg-zinc-50 border border-zinc-200/60 px-1.5 py-0.5 rounded text-[11px] font-medium text-zinc-700">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span>{product.rating}</span>
                <span className="text-zinc-400 text-[10px]">({product.reviewCount})</span>
              </div>
            </div>

            <Link
              to={`/product/${product.id}`}
              className="font-medium text-xs text-zinc-900 hover:text-emerald-700 transition-colors line-clamp-2 leading-relaxed"
            >
              {product.name}
            </Link>

            <p className="text-[11px] text-zinc-500 truncate mt-0.5">{product.material}</p>
          </div>

          {/* Color swatches & sizes */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1">
              {product.colors.slice(0, 3).map((col) => (
                <span
                  key={col.name}
                  className="w-3 h-3 rounded-full border border-zinc-300 shadow-2xs"
                  style={{ backgroundColor: col.hex }}
                  title={col.name}
                />
              ))}
              {product.colors.length > 3 && (
                <span className="text-[9px] text-zinc-400 font-medium">+{product.colors.length - 3}</span>
              )}
            </div>

            <span className="text-[10px] font-medium text-zinc-400">
              {product.sizes.slice(0, 3).join(', ')}
            </span>
          </div>

          {/* Price & Add to Bag Area */}
          <div className="pt-2 border-t border-zinc-100 flex items-center justify-between">
            {shouldHidePrice ? (
              <button
                type="button"
                onClick={() => revealProductPrice(product.id)}
                className="group/reveal flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition-colors border border-emerald-200 text-xs"
                title="Click to reveal individual price"
              >
                <EyeOff className="w-3 h-3 text-emerald-600 group-hover/reveal:text-emerald-700" />
                <span className="font-semibold text-[11px]">Price Masked</span>
                <span className="text-[10px] text-emerald-600 underline ml-0.5">Reveal</span>
              </button>
            ) : (
              <div className="flex items-baseline gap-1.5">
                <span className="font-bold text-sm text-zinc-900">₹{product.price}</span>
                <span className="text-[11px] text-zinc-400 line-through">₹{product.originalPrice}</span>
                <span className="text-[10px] font-bold text-emerald-700">
                  {product.discountPercent}% OFF
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => addToCart(product, selectedSize)}
              className="p-2 rounded-xl bg-zinc-900 hover:bg-emerald-600 text-white transition-colors shadow-xs"
              title="Add to Bag"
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
