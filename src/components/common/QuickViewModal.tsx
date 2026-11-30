import React, { useState } from 'react';
import { X, Star, ShoppingBag, Heart, Music2, Check, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { AddToPlaylistModal } from './AddToPlaylistModal';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, isInWishlist, toggleWishlist } = useShop();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [pinCode, setPinCode] = useState('');
  const [pinChecked, setPinChecked] = useState(false);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isFavorited = isInWishlist(product.id);
  const activeSize = selectedSize || product.sizes[0] || 'Free Size';
  const activeColor = selectedColor || product.colors[0]?.name || 'Standard';

  const handleClose = () => {
    setQuickViewProduct(null);
    setPinChecked(false);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
        <div className="bg-white dark:bg-zinc-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-zinc-100 dark:border-zinc-800 animate-scaleUp">
          {/* Left: Gallery */}
          <div className="w-full md:w-1/2 bg-zinc-100 dark:bg-zinc-800 flex flex-col">
            <div className="relative aspect-4/5 overflow-hidden">
              <img
                src={product.gallery[selectedImageIndex] || product.image}
                alt={product.name}
                className="w-full h-full object-cover object-top"
              />
              <button
                onClick={handleClose}
                className="md:hidden absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-200 flex items-center justify-center shadow-md"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail selector */}
            {product.gallery.length > 1 && (
              <div className="p-3 flex gap-2 overflow-x-auto bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200/60 dark:border-zinc-800">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-14 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      selectedImageIndex === idx
                        ? 'border-emerald-600 dark:border-emerald-500 scale-105'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Angle" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details & Buying Actions */}
          <div className="w-full md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-900/40 px-2.5 py-1 rounded-md">
                  {product.brand}
                </span>
                <button
                  onClick={handleClose}
                  className="hidden md:flex p-1.5 rounded-full text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2 className="text-xl font-bold text-zinc-900 dark:text-white leading-snug">{product.name}</h2>

              {/* Rating & reviews */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/40 px-2 py-0.5 rounded text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {product.reviewCount} Verified Customer Ratings
                </span>
              </div>

              {/* Pricing (Always fully transparent in QuickView / PDP!) */}
              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="text-2xl font-extrabold text-zinc-900 dark:text-white">₹{product.price}</span>
                <span className="text-sm text-zinc-400 dark:text-zinc-500 line-through">₹{product.originalPrice}</span>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                  {product.discountPercent}% OFF
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">Inclusive of all taxes</p>

              {/* Color selection */}
              <div className="mt-5">
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-2">
                  Select Shade: <span className="font-normal text-zinc-500 dark:text-zinc-400">{activeColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs transition-all ${
                        activeColor === c.name
                          ? 'border-zinc-900 dark:border-white bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 font-medium shadow-xs'
                          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/50"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size selection */}
              <div className="mt-5">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Select Size</label>
                  <span className="text-[11px] text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer font-medium">
                    Fit & Size Guide
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`w-11 h-10 rounded-xl text-xs font-semibold transition-all border ${
                        activeSize === s
                          ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                          : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fabric & Fit highlights */}
              <div className="mt-5 p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-800 text-xs space-y-1">
                <p className="text-zinc-700 dark:text-zinc-300">
                  <strong className="font-semibold text-zinc-900 dark:text-white">Fabric:</strong> {product.material}
                </p>
                <p className="text-zinc-700 dark:text-zinc-300">
                  <strong className="font-semibold text-zinc-900 dark:text-white">Silhouette Fit:</strong> {product.fit}
                </p>
              </div>

              {/* Delivery check */}
              <div className="mt-4">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="Enter 6-digit PIN Code"
                    value={pinCode}
                    onChange={(e) => {
                      setPinCode(e.target.value);
                      setPinChecked(false);
                    }}
                    className="w-44 px-3 py-1.5 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-zinc-400 dark:placeholder-zinc-500"
                  />
                  <button
                    onClick={() => {
                      if (pinCode.length >= 6) setPinChecked(true);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-xl transition-colors"
                  >
                    Check PIN
                  </button>
                </div>
                {pinChecked && (
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium mt-1 flex items-center gap-1">
                    <Check className="w-3 h-3" /> Delivery by 2-3 days • Cash on Delivery available
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 mt-6 space-y-2.5">
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    addToCart(product, activeSize, activeColor);
                    handleClose();
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-zinc-900 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 rounded-xl border transition-colors ${
                    isFavorited
                      ? 'border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                      : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
                <button
                  onClick={() => setShowPlaylistModal(true)}
                  className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:border-emerald-300 transition-colors"
                  title="Add to Fashion Playlist"
                >
                  <Music2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex justify-between items-center text-[11px] text-zinc-500 dark:text-zinc-400 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> 100% Authentic Quality
                </span>
                <span className="flex items-center gap-1">
                  <RotateCcw className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> 7-Day Hassle-Free Returns
                </span>
                <Link
                  to={`/product/${product.id}`}
                  onClick={handleClose}
                  className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
                >
                  Full Details & Reviews →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showPlaylistModal && (
        <AddToPlaylistModal product={product} onClose={() => setShowPlaylistModal(false)} />
      )}
    </>
  );
};
