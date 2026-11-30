import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  CheckCircle2,
  Truck,
  CreditCard,
  MapPin,
  Lock,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  QrCode
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { STORES } from '../data/stores';

export const CheckoutPage: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    deliveryCharge, 
    discountAmount, 
    finalTotal, 
    clearCart, 
    showToast,
    createOrder,
    addresses
  } = useShop();
  const navigate = useNavigate();

  // Form states
  const [deliveryMode, setDeliveryMode] = useState<'home' | 'store'>('home');
  const [selectedStore, setSelectedStore] = useState(STORES[0].name);

  const [address, setAddress] = useState({
    fullName: 'Shashank Shekhar',
    phone: '9876543210',
    pinCode: '110001',
    streetAddress: '42, Regal Building, Connaught Place',
    city: 'New Delhi',
    state: 'Delhi'
  });

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod' | 'netbanking'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsProcessing(true);

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);
    const formattedDeliveryDate = deliveryDate.toLocaleDateString('en-IN', {
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    });

    setTimeout(() => {
      const orderId = createOrder({
        items: cart,
        subtotal: cartSubtotal,
        discount: discountAmount,
        deliveryCharge: deliveryCharge,
        total: finalTotal,
        status: 'confirmed',
        deliveryMode: deliveryMode,
        deliveryAddress: address,
        pickupStoreName: deliveryMode === 'store' ? selectedStore : undefined,
        paymentMethod: paymentMethod.toUpperCase(),
        estimatedDelivery: formattedDeliveryDate
      });

      setIsProcessing(false);
      setConfirmedOrderId(orderId);
      clearCart();

      // Confetti celebration
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore if not supported in environment
      }

      showToast(`Order #${orderId} confirmed successfully!`, 'success');
    }, 1200);
  };

  // Order Confirmed Screen
  if (confirmedOrderId) {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);
    const formattedDeliveryDate = deliveryDate.toLocaleDateString('en-IN', {
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    });

    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-6 text-center animate-fadeIn">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-md animate-scaleUp">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            Simulated Prototype Order Placed
          </span>
          <h1 className="text-3xl font-serif font-bold text-zinc-900 mt-2">
            Thank you, {address.fullName}!
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Order ID: <strong className="text-zinc-900 font-mono">{confirmedOrderId}</strong>
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-zinc-200/80 shadow-xs text-left space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
            <div>
              <span className="text-[11px] text-zinc-400 font-medium block">
                Estimated Doorstep Delivery
              </span>
              <span className="text-sm font-bold text-zinc-900">{formattedDeliveryDate}</span>
            </div>
            <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-800">
              Express 3-Day
            </span>
          </div>

          <div className="text-xs text-zinc-600 space-y-1">
            <span className="font-bold text-zinc-900 block">
              {deliveryMode === 'home' ? 'Delivery Destination:' : 'V-Mart Store Pickup:'}
            </span>
            {deliveryMode === 'home' ? (
              <p>
                {address.streetAddress}, {address.city}, {address.state} — {address.pinCode}
              </p>
            ) : (
              <p>{selectedStore} (Collect with Order ID & photo ID)</p>
            )}
            <p className="text-zinc-500 text-[11px]">Contact: +91 {address.phone}</p>
          </div>

          <div className="pt-3 border-t border-zinc-100 flex justify-between items-center text-xs">
            <span className="font-semibold text-zinc-700">Payment Confirmed:</span>
            <span className="font-bold text-zinc-900 capitalize">
              {paymentMethod.toUpperCase()} (₹{finalTotal})
            </span>
          </div>
        </div>

        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <Link
            to={`/orders/${confirmedOrderId}`}
            className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 transition-colors shadow-sm flex items-center gap-1.5"
          >
            <Truck className="w-4 h-4" />
            <span>Track Order Live</span>
          </Link>
          <Link
            to="/women"
            className="px-6 py-3 rounded-xl bg-zinc-900 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shadow-sm"
          >
            Continue Shopping
          </Link>
          <Link
            to="/playlists"
            className="px-6 py-3 rounded-xl bg-zinc-100 text-zinc-800 font-bold text-xs hover:bg-zinc-200 transition-colors"
          >
            Browse Playlists
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-3">
        <h2 className="text-xl font-bold text-zinc-900">Your bag is empty</h2>
        <p className="text-xs text-zinc-500">Add pieces to your bag before proceeding to checkout.</p>
        <Link
          to="/women"
          className="inline-block px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-semibold"
        >
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400">
          <Link to="/cart" className="hover:text-zinc-700">
            Shopping Bag
          </Link>
          <span>/</span>
          <span className="text-zinc-900">Prototype Checkout</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
          Complete Your Order
        </h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Address & Payment (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {/* 1. Delivery Options */}
          <div className="p-6 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-zinc-900 flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-700" />
              <span>Step 1: Choose Delivery Method</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                onClick={() => setDeliveryMode('home')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                  deliveryMode === 'home'
                    ? 'border-emerald-600 bg-emerald-50/50 shadow-xs ring-1 ring-emerald-500'
                    : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-zinc-900">Standard Doorstep Delivery</span>
                    <span className="text-[10px] font-bold text-emerald-700 uppercase bg-emerald-100 px-2 py-0.5 rounded">
                      FREE
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">
                    Delivered to your home address in 2-3 business days.
                  </p>
                </div>
              </label>

              <label
                onClick={() => setDeliveryMode('store')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                  deliveryMode === 'store'
                    ? 'border-emerald-600 bg-emerald-50/50 shadow-xs ring-1 ring-emerald-500'
                    : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-zinc-900">
                      V-Mart Store Click & Collect
                    </span>
                    <span className="text-[10px] font-bold text-amber-700 uppercase bg-amber-100 px-2 py-0.5 rounded">
                      Fastest
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">
                    Pick up same day at any linked V-Mart retail store.
                  </p>
                </div>
              </label>
            </div>

            {deliveryMode === 'store' && (
              <div className="pt-2 animate-fadeIn space-y-1.5">
                <label className="text-xs font-semibold text-zinc-700 block">Select V-Mart Store:</label>
                <select
                  value={selectedStore}
                  onChange={(e) => setSelectedStore(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-medium"
                >
                  {STORES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} ({s.city})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* 2. Shipping Address */}
          <div className="p-6 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-zinc-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-700" />
              <span>Step 2: Shipping & Contact Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-zinc-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 block mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-zinc-700 block mb-1">
                  Street Address & Flat/House No. *
                </label>
                <input
                  type="text"
                  required
                  value={address.streetAddress}
                  onChange={(e) => setAddress({ ...address, streetAddress: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 block mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 block mb-1">6-Digit PIN Code *</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={address.pinCode}
                  onChange={(e) => setAddress({ ...address, pinCode: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* 3. Payment Method Simulation */}
          <div className="p-6 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-zinc-900 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-700" />
                <span>Step 3: Simulated Payment Method</span>
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded">
                Prototype Mode
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'upi', label: 'UPI / QR', desc: 'GPay, PhonePe, Paytm' },
                { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, MasterCard, RuPay' },
                { id: 'cod', label: 'Cash on Delivery', desc: 'Pay at Doorstep' },
                { id: 'netbanking', label: 'NetBanking', desc: 'All Indian Banks' }
              ].map((p) => {
                const isSelected = paymentMethod === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPaymentMethod(p.id as any)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/60 ring-1 ring-emerald-500 shadow-xs'
                        : 'border-zinc-200 hover:border-zinc-300 bg-white'
                    }`}
                  >
                    <span className="font-bold text-xs text-zinc-900 block">{p.label}</span>
                    <span className="text-[10px] text-zinc-500 block mt-0.5">{p.desc}</span>
                  </button>
                );
              })}
            </div>

            {paymentMethod === 'upi' && (
              <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-200/70 flex items-center gap-3 text-xs text-zinc-600 animate-fadeIn">
                <QrCode className="w-6 h-6 text-emerald-700 shrink-0" />
                <div>
                  <span className="font-bold text-zinc-900 block">Instant UPI Verification</span>
                  <span>Will simulate instant payment confirmation via Google Pay or PhonePe.</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Sticky Order Summary & Submit (4 cols) */}
        <div className="lg:col-span-4 space-y-6 sticky top-28">
          <div className="p-6 rounded-3xl bg-white border border-zinc-200/80 shadow-xs space-y-4">
            <h3 className="font-serif font-bold text-lg text-zinc-900">Final Order Review</h3>

            {/* Items summary */}
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 text-xs">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-12 h-14 object-cover object-top rounded-lg bg-zinc-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h5 className="font-semibold text-zinc-900 truncate">{item.product.name}</h5>
                    <span className="text-[11px] text-zinc-400">
                      Qty: {item.quantity} • Size: {item.selectedSize}
                    </span>
                    <div className="font-bold text-zinc-800">
                      ₹{item.product.price * item.quantity}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="pt-3 border-t border-zinc-100 space-y-1.5 text-xs text-zinc-600">
              <div className="flex justify-between">
                <span>Subtotal ({cart.length} items)</span>
                <span className="font-semibold text-zinc-900">₹{cartSubtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Discount Applied</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>
                  {deliveryCharge === 0 ? (
                    <span className="text-emerald-700 font-bold uppercase text-[10px]">FREE</span>
                  ) : (
                    `₹${deliveryCharge}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-zinc-900 pt-2 border-t border-zinc-200">
                <span>Total Amount</span>
                <span className="text-emerald-800 text-xl">₹{finalTotal}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 px-6 rounded-2xl bg-zinc-900 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Authorizing Simulated Order...</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Place Simulated Order (₹{finalTotal})</span>
                </>
              )}
            </button>

            <div className="text-[10px] text-zinc-400 text-center flex items-center justify-center gap-1.5 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Safe sandbox checkout • No real funds charged</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
