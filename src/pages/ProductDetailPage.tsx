import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  Music2,
  ShoppingBag,
  Star,
  Check,
  ShieldCheck,
  RotateCcw,
  Truck,
  MapPin,
  Sparkles,
  ArrowRight,
  Info,
  Ruler,
  Share2
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';
import { AddToPlaylistModal } from '../components/common/AddToPlaylistModal';
import { REAL_FIT_REVIEWS } from '../data/reviews';
import { STORES } from '../data/stores';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    getProductById,
    products,
    addToCart,
    isInWishlist,
    toggleWishlist,
    showToast
  } = useShop();

  const product = getProductById(id || '');

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [pinCode, setPinCode] = useState('');
  const [pinChecked, setPinChecked] = useState(false);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [selectedStoreCheck, setSelectedStoreCheck] = useState<string>(STORES[0].name);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-zinc-900">Product Not Found</h2>
        <p className="text-xs text-zinc-500">
          The fashion item you are looking for may have been moved or archived.
        </p>
        <Link
          to="/women"
          className="inline-block px-5 py-2.5 rounded-xl bg-zinc-900 text-white font-semibold text-xs"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const activeSize = selectedSize || product.sizes[0] || 'M';
  const activeColor = selectedColor || product.colors[0]?.name || 'Standard';

  // Real fit reviews relevant to this item
  const productFitReviews = REAL_FIT_REVIEWS.filter((r) => r.productId === product.id);

  // Companion / Complete the look recommendations
  const companionProducts = products
    .filter((p) => p.id !== product.id && p.category !== product.category)
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, activeSize, activeColor);
    navigate('/checkout');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!', 'success');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-zinc-400 flex items-center gap-1.5 flex-wrap">
        <Link to="/" className="hover:text-zinc-700">
          Home
        </Link>
        <span>/</span>
        <Link to={`/category/${product.category}`} className="hover:text-zinc-700 capitalize">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-zinc-800 font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Gallery (7 Cols on desktop) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {product.gallery.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className="relative aspect-3/4 rounded-3xl overflow-hidden bg-zinc-100 border border-zinc-200/60 shadow-xs cursor-zoom-in group"
              >
                <img
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Buy Box & Product Intelligence (5 Cols on desktop) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Brand & Title */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                {product.brand}
              </span>
              <button
                onClick={handleShare}
                className="text-zinc-400 hover:text-zinc-700 p-1 flex items-center gap-1 text-xs"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-2 leading-tight">
              {product.name}
            </h1>

            {/* Ratings & review link */}
            <div className="flex items-center gap-2 mt-2.5">
              <div className="flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200/60 px-2 py-0.5 rounded text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{product.rating}</span>
              </div>
              <span className="text-xs text-zinc-500">
                {product.reviewCount} Ratings • Verified Buyers
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-zinc-900">₹{product.price}</span>
              <span className="text-sm text-zinc-400 line-through">₹{product.originalPrice}</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                {product.discountPercent}% OFF
              </span>
            </div>
            <p className="text-[11px] text-zinc-400">Inclusive of all GST and standard duties</p>
          </div>

          {/* Color Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-900 block">
              Color Tone: <span className="font-normal text-zinc-500">{activeColor}</span>
            </label>
            <div className="flex gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs transition-all ${
                    activeColor === c.name
                      ? 'border-zinc-900 bg-zinc-900 text-white font-medium shadow-xs'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-white/50"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-900">Select Size</label>
              <button
                type="button"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
                className="text-xs text-emerald-700 font-semibold hover:underline flex items-center gap-1"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Size & Fit Guide</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`w-12 h-11 rounded-xl text-xs font-bold transition-all border ${
                    activeSize === s
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                      : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {showSizeGuide && (
              <div className="p-3 bg-zinc-100 rounded-xl text-xs text-zinc-700 space-y-1.5 animate-fadeIn">
                <p className="font-bold text-zinc-900">Standard Brand Size Spec:</p>
                <p>• Size S: Bust 34", Waist 28", Hip 38"</p>
                <p>• Size M: Bust 36", Waist 30", Hip 40"</p>
                <p>• Size L: Bust 38", Waist 32", Hip 42"</p>
                <p className="text-[11px] text-zinc-500">True to standard Indian retail measurements.</p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <button
                onClick={() => addToCart(product, activeSize, activeColor)}
                className="flex-1 py-3.5 px-6 rounded-2xl bg-zinc-900 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Shopping Bag</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-700/20"
              >
                <span>Instant Buy Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                  isFavorited
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{isFavorited ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>

              <button
                onClick={() => setShowPlaylistModal(true)}
                className="flex-1 py-2.5 rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:text-emerald-700 hover:border-emerald-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Music2 className="w-4 h-4 text-emerald-600" />
                <span>Add to Fashion Playlist</span>
              </button>
            </div>
          </div>

          {/* PIN code delivery check */}
          <div className="p-4 rounded-2xl bg-white border border-zinc-200/80 space-y-2">
            <label className="text-xs font-bold text-zinc-900 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-emerald-700" />
              <span>Delivery & Store Pickup Availability</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                placeholder="Enter 6-digit PIN Code"
                value={pinCode}
                onChange={(e) => {
                  setPinCode(e.target.value);
                  setPinChecked(false);
                }}
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button
                onClick={() => {
                  if (pinCode.length >= 6) setPinChecked(true);
                  else showToast('Please enter a valid 6-digit PIN', 'info');
                }}
                className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-semibold rounded-xl"
              >
                Check
              </button>
            </div>
            {pinChecked && (
              <div className="text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-xl space-y-1">
                <p className="font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Express Delivery in 2–3 Business Days
                </p>
                <p className="text-[11px] text-zinc-600">
                  Cash on Delivery & Instant 7-Day Doorstep Returns Available.
                </p>
              </div>
            )}
          </div>

          {/* V-Mart Store Availability Check */}
          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2 text-xs">
            <div className="flex items-center gap-1.5 text-amber-900 font-bold">
              <MapPin className="w-4 h-4 text-amber-700" />
              <span>Check In-Store Stock at V-Mart Retail</span>
            </div>
            <p className="text-[11px] text-zinc-600">
              Want to try before buying? Select a local V-Mart store to simulate inventory.
            </p>
            <select
              value={selectedStoreCheck}
              onChange={(e) => setSelectedStoreCheck(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white border border-amber-200 text-xs font-medium"
            >
              {STORES.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} ({s.city})
                </option>
              ))}
            </select>
            <p className="text-emerald-800 font-semibold text-[11px] flex items-center gap-1 pt-1">
              <Check className="w-3 h-3 text-emerald-600" /> Available in Size {activeSize} at this store!
              (Simulated stock: 3 units)
            </p>
          </div>

          {/* Description & Specifications */}
          <div className="pt-4 border-t border-zinc-200 space-y-3">
            <h3 className="font-bold text-xs uppercase tracking-wider text-zinc-900">
              Product Story & Craftsmanship
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">{product.description}</p>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2">
              <div className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <span className="text-[10px] uppercase font-bold text-zinc-400 block">Fabric</span>
                <span className="font-semibold text-zinc-800">{product.material}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <span className="text-[10px] uppercase font-bold text-zinc-400 block">Silhouette</span>
                <span className="font-semibold text-zinc-800">{product.fit}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <span className="text-[10px] uppercase font-bold text-zinc-400 block">Pattern</span>
                <span className="font-semibold text-zinc-800">{product.pattern}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <span className="text-[10px] uppercase font-bold text-zinc-400 block">Occasion</span>
                <span className="font-semibold text-zinc-800 capitalize">{product.occasion}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real Fit Customer Reviews for this specific piece */}
      {productFitReviews.length > 0 && (
        <section className="pt-8 border-t border-zinc-200 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Confidence Engine
              </span>
              <h2 className="text-2xl font-serif font-bold text-zinc-900 mt-0.5">
                Real Fit Customer Reviews for This Piece
              </h2>
            </div>
            <Link to="/real-fit" className="text-xs font-bold text-emerald-700 hover:underline">
              Browse All Customer Looks →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {productFitReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-3xl border border-zinc-200/80 p-5 shadow-xs flex gap-4"
              >
                <img
                  src={rev.image}
                  alt={rev.customerName}
                  className="w-24 h-32 object-cover object-top rounded-2xl shrink-0"
                />
                <div className="space-y-1.5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-amber-500 text-xs">
                      {'★'.repeat(rev.rating)}
                    </div>
                    <h4 className="font-bold text-xs text-zinc-900">{rev.customerName}</h4>
                    <div className="text-[11px] text-zinc-500 flex gap-2">
                      <span>Height: {rev.height}</span>
                      <span>•</span>
                      <span>Size: {rev.sizePurchased}</span>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-600 italic">"{rev.reviewText}"</p>
                  <div className="text-[11px] font-semibold text-emerald-700">
                    Verdict: {rev.fitVerdict}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Complete the Look / Recommended Pairings */}
      <section className="pt-8 border-t border-zinc-200 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
              Stylist Recommendations
            </span>
            <h2 className="text-2xl font-serif font-bold text-zinc-900 mt-0.5">
              Complete the Look
            </h2>
          </div>
          <Link
            to="/outfit-builder"
            className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
          >
            <span>Open in Interactive Outfit Builder</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {companionProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Playlist Modal */}
      {showPlaylistModal && (
        <AddToPlaylistModal product={product} onClose={() => setShowPlaylistModal(false)} />
      )}
    </div>
  );
};
