import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  MapPin
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartPage: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    updateCartSize,
    cartSubtotal,
    deliveryCharge,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount,
    finalTotal
  } = useShop();

  const [couponCode, setCouponCode] = useState('');
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-20 h-20 rounded-full bg-zinc-100 dark:bg-zinc-800 mx-auto flex items-center justify-center text-zinc-400">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white">Your Shopping Bag is Empty</h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
          Looks like you haven't added any pieces yet. Explore our community Fashion Playlists or
          browse the new arrivals to curate your look.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            to="/women"
            className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-sm"
          >
            Explore Catalog
          </Link>
          <Link
            to="/playlists"
            className="px-6 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold text-xs hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            Browse Playlists
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 dark:text-white">
          Shopping Bag ({cart.length} {cart.length === 1 ? 'Item' : 'Items'})
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Review your selected pieces and apply savings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Cart Items List (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-xs flex flex-col sm:flex-row gap-4 justify-between"
            >
              <div className="flex gap-4">
                <Link to={`/product/${item.product.id}`} className="shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-24 h-32 sm:w-28 sm:h-36 object-cover object-top rounded-2xl bg-zinc-100 dark:bg-zinc-800"
                  />
                </Link>

                <div className="space-y-1.5 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                    {item.product.brand}
                  </span>
                  <Link
                    to={`/product/${item.product.id}`}
                    className="font-bold text-sm text-zinc-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 block transition-colors"
                  >
                    {item.product.name}
                  </Link>

                  <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 pt-1">
                    <span>Shade: {item.selectedColor}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <span>Size:</span>
                      <select
                        value={item.selectedSize}
                        onChange={(e) => updateCartSize(item.id, e.target.value)}
                        className="bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-lg px-2 py-0.5 font-bold text-xs border-none focus:ring-1 focus:ring-emerald-500"
                      >
                        {item.product.sizes.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <p className="text-[11px] text-zinc-400 dark:text-zinc-500">{item.product.material}</p>
                </div>
              </div>

              {/* Price & Quantity Controls */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between pt-3 sm:pt-0 border-t sm:border-t-0 border-zinc-100 dark:border-zinc-800">
                <div className="text-right">
                  <div className="text-base sm:text-lg font-extrabold text-zinc-900 dark:text-white">
                    ₹{item.product.price * item.quantity}
                  </div>
                  {item.quantity > 1 && (
                    <span className="text-[11px] text-zinc-400 dark:text-zinc-500">₹{item.product.price} each</span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-800">
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold text-zinc-800 dark:text-zinc-200">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Order Summary Box (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-xs space-y-5">
            <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white">Order Summary</h3>

            {/* Coupon application */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">Apply Promo Coupon</label>
              {!appliedCoupon ? (
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-2.5 text-zinc-400" />
                    <input
                      type="text"
                      placeholder="e.g. LIMEFIRST or FASHION20"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-8 pr-2 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white uppercase font-mono focus:ring-1 focus:ring-emerald-500 placeholder-zinc-400 dark:placeholder-zinc-500"
                    />
                  </div>
                  <button
                    onClick={() => {
                      applyCoupon(couponCode);
                      setCouponCode('');
                    }}
                    className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-white rounded-xl text-xs font-semibold transition-colors"
                  >
                    Apply
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-300">
                  <div className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                    <span className="font-bold">{appliedCoupon.code}</span>
                    <span>({appliedCoupon.discountPercent}% off applied)</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-rose-600 dark:text-rose-400 font-bold hover:underline text-[11px]"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Cost Breakdown */}
            <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
              <div className="flex justify-between">
                <span>Bag Subtotal</span>
                <span className="font-semibold text-zinc-900 dark:text-white">₹{cartSubtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-semibold">
                  <span>Coupon Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping & Handling</span>
                <span>
                  {deliveryCharge === 0 ? (
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold uppercase text-[10px]">FREE</span>
                  ) : (
                    `₹${deliveryCharge}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-zinc-900 dark:text-white pt-3 border-t border-zinc-200 dark:border-zinc-800">
                <span>Total Payable</span>
                <span className="text-emerald-800 dark:text-emerald-400 text-xl">₹{finalTotal}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-4 px-6 rounded-2xl bg-zinc-900 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>100% Secure Simulated Checkout</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>7-Day Return & Size Exchange Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
