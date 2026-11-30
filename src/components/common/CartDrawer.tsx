import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, ShieldCheck, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';

export const CartDrawer: React.FC = () => {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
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

  if (!isCartDrawerOpen) return null;

  const freeDeliveryThreshold = 1499;
  const progressToFreeShipping = Math.min(100, (cartSubtotal / freeDeliveryThreshold) * 100);
  const amountNeededForFreeShipping = Math.max(0, freeDeliveryThreshold - cartSubtotal);

  const handleCheckout = () => {
    setIsCartDrawerOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartDrawerOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 animate-fadeIn"
      />

      {/* Drawer Container */}
      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white dark:bg-zinc-900 text-stone-900 dark:text-zinc-100 shadow-2xl flex flex-col z-10 animate-slideLeft border-l border-stone-200/80 dark:border-zinc-800">
        {/* Header */}
        <div className="p-4 border-b border-stone-100 dark:border-zinc-800 flex items-center justify-between bg-stone-50/70 dark:bg-zinc-850/50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
            <h3 className="font-bold text-stone-900 dark:text-white text-base">Shopping Bag</h3>
            <span className="text-xs bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full">
              {cart.length} {cart.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            onClick={() => setIsCartDrawerOpen(false)}
            className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-emerald-50/70 dark:bg-emerald-950/40 p-3 border-b border-emerald-100 dark:border-emerald-900/50 text-xs">
          {amountNeededForFreeShipping > 0 ? (
            <p className="text-stone-700 dark:text-zinc-300 font-medium">
              Add <strong className="text-emerald-700 dark:text-emerald-400 font-bold">₹{amountNeededForFreeShipping}</strong> more for{' '}
              <strong className="text-emerald-800 dark:text-emerald-300">FREE Delivery</strong>
            </p>
          ) : (
            <p className="text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> You unlocked FREE Express Delivery!
            </p>
          )}
          <div className="w-full h-1.5 bg-emerald-200/60 dark:bg-emerald-900/60 rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-500 rounded-full"
              style={{ width: `${progressToFreeShipping}%` }}
            />
          </div>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-zinc-800 flex items-center justify-center text-stone-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-stone-800 dark:text-zinc-200">Your bag is empty</h4>
              <p className="text-xs text-stone-500 dark:text-zinc-400 max-w-xs leading-relaxed">
                Explore our curated playlists, fashion edits, or new arrivals to discover pieces you'll love.
              </p>
              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/women');
                }}
                className="mt-2 px-5 py-2.5 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-semibold text-xs hover:bg-emerald-700 dark:hover:bg-zinc-200 transition-colors shadow-sm"
              >
                Start Exploring
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 rounded-2xl border border-stone-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-850 hover:border-stone-300 dark:hover:border-zinc-700 transition-all shadow-xs"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-24 object-cover object-top rounded-xl bg-stone-100 dark:bg-zinc-800 shrink-0"
                />

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <div>
                        <span className="text-[10px] font-bold text-stone-400 dark:text-zinc-500 uppercase tracking-wider block">
                          {item.product.brand}
                        </span>
                        <h4 className="text-xs font-semibold text-stone-900 dark:text-white line-clamp-1">
                          {item.product.name}
                        </h4>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-stone-400 hover:text-rose-500 p-1 transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-[11px] text-stone-500 dark:text-zinc-400">
                      <span>Color: {item.selectedColor}</span>
                      <span>•</span>
                      <select
                        value={item.selectedSize}
                        onChange={(e) => updateCartSize(item.id, e.target.value)}
                        className="bg-stone-100 dark:bg-zinc-800 text-stone-800 dark:text-zinc-200 rounded px-1.5 py-0.5 text-[11px] border-none font-medium focus:ring-1 focus:ring-emerald-500"
                      >
                        {item.product.sizes.map((s) => (
                          <option key={s} value={s}>
                            Size {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-bold text-xs text-stone-900 dark:text-white">
                        ₹{item.product.price * item.quantity}
                      </span>
                      {item.quantity > 1 && (
                        <span className="text-[10px] text-stone-400 dark:text-zinc-500">
                          (₹{item.product.price} each)
                        </span>
                      )}
                    </div>

                    <div className="flex items-center border border-stone-200 dark:border-zinc-700 rounded-lg overflow-hidden bg-stone-50 dark:bg-zinc-800">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-stone-200 dark:hover:bg-zinc-700 text-stone-600 dark:text-zinc-300 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold text-stone-800 dark:text-zinc-200">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-stone-200 dark:hover:bg-zinc-700 text-stone-600 dark:text-zinc-300 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-stone-100 dark:border-zinc-800 bg-stone-50/70 dark:bg-zinc-850/50 space-y-3">
            {/* Coupon field */}
            <div>
              {!appliedCoupon ? (
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-2.5 text-stone-400" />
                    <input
                      type="text"
                      placeholder="Coupon (e.g. LIMEFIRST)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-8 pr-2 py-1.5 text-xs rounded-xl border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-stone-900 dark:text-white uppercase focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                    />
                  </div>
                  <button
                    onClick={() => {
                      applyCoupon(couponCode);
                      setCouponCode('');
                    }}
                    className="px-3 py-1.5 bg-stone-800 dark:bg-zinc-700 hover:bg-stone-900 text-white rounded-xl text-xs font-semibold"
                  >
                    Apply
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-100/70 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-300">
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

            {/* Price breakdown */}
            <div className="space-y-1.5 text-xs text-stone-600 dark:text-zinc-400 pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900 dark:text-white">₹{cartSubtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-medium">
                  <span>Coupon Savings</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Delivery</span>
                <span>
                  {deliveryCharge === 0 ? (
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold uppercase text-[10px]">FREE</span>
                  ) : (
                    `₹${deliveryCharge}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-stone-900 dark:text-white pt-1.5 border-t border-stone-200 dark:border-zinc-800">
                <span>Total Amount</span>
                <span className="text-emerald-800 dark:text-emerald-400 text-base">₹{finalTotal}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="w-full py-3 px-4 rounded-xl bg-stone-900 dark:bg-emerald-600 hover:bg-emerald-700 dark:hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-stone-400 dark:text-zinc-500 pt-0.5">
              <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
              <span>Simulated Prototype Checkout • Safe & Secure</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
