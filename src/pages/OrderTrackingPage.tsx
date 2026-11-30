import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  AlertCircle, 
  ChevronRight, 
  ArrowLeft, 
  RotateCcw, 
  XCircle, 
  Phone, 
  FileText, 
  ShoppingBag,
  ExternalLink,
  ShieldCheck,
  Building
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Order } from '../types';

export const OrderTrackingPage: React.FC = () => {
  const { orderId } = useParams<{ orderId?: string }>();
  const navigate = useNavigate();
  const { orders, cancelOrder, requestReturn } = useShop();

  const [filter, setFilter] = useState<'all' | 'active' | 'delivered' | 'cancelled'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Cancel modal state
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelOrderId, setCancelOrderId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('Found a better price elsewhere');

  // Return modal state
  const [returnModalOpen, setReturnModalOpen] = useState(false);
  const [returnOrderId, setReturnOrderId] = useState<string | null>(null);
  const [returnReason, setReturnReason] = useState('Size is too small');
  const [returnActionType, setReturnActionType] = useState<'exchange' | 'refund'>('exchange');

  const selectedOrder = orderId ? orders.find(o => o.id === orderId) : null;

  const handleOpenCancel = (id: string) => {
    setCancelOrderId(id);
    setCancelModalOpen(true);
  };

  const handleConfirmCancel = () => {
    if (cancelOrderId) {
      cancelOrder(cancelOrderId, cancelReason);
      setCancelModalOpen(false);
      setCancelOrderId(null);
    }
  };

  const handleOpenReturn = (id: string) => {
    setReturnOrderId(id);
    setReturnModalOpen(true);
  };

  const handleConfirmReturn = () => {
    if (returnOrderId) {
      requestReturn(returnOrderId, `${returnActionType.toUpperCase()}: ${returnReason}`);
      setReturnModalOpen(false);
      setReturnOrderId(null);
    }
  };

  // Filtered orders list
  const filteredOrders = orders.filter(ord => {
    const matchesSearch = ord.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.items.some(i => i.product.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (!matchesSearch) return false;
    if (filter === 'all') return true;
    if (filter === 'active') return !['delivered', 'cancelled'].includes(ord.status);
    if (filter === 'delivered') return ord.status === 'delivered';
    if (filter === 'cancelled') return ord.status === 'cancelled';
    return true;
  });

  return (
    <div className="min-vh-screen bg-stone-50 dark:bg-zinc-950 text-stone-900 dark:text-zinc-100 py-10 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-stone-500 dark:text-zinc-400 mb-6 space-x-2">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/account" className="hover:text-primary transition-colors">My Account</Link>
          <span>/</span>
          <span className="text-stone-900 dark:text-zinc-200 font-medium">
            {selectedOrder ? `Order ${selectedOrder.id}` : 'Order Tracking & History'}
          </span>
        </nav>

        {selectedOrder ? (
          /* ================= SINGLE ORDER DETAIL VIEW ================= */
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <button
                  onClick={() => navigate('/orders')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 dark:text-zinc-400 hover:text-primary mb-2"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to All Orders
                </button>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl sm:text-3xl font-display font-semibold text-stone-900 dark:text-white">
                    Order {selectedOrder.id}
                  </h1>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                    selectedOrder.status === 'delivered'
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                      : selectedOrder.status === 'cancelled'
                      ? 'bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400'
                      : 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400'
                  }`}>
                    {selectedOrder.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-xs text-stone-500 dark:text-zinc-400 mt-1">
                  Placed on {selectedOrder.date} • Courier AWB: <span className="font-mono font-bold text-stone-800 dark:text-zinc-200">{selectedOrder.trackingNumber}</span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Simulated Cancel Button for active orders */}
                {!['delivered', 'cancelled'].includes(selectedOrder.status) && (
                  <button
                    onClick={() => handleOpenCancel(selectedOrder.id)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border border-red-300 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                  >
                    Cancel Order
                  </button>
                )}

                {/* Simulated Return / Exchange Button for delivered orders */}
                {selectedOrder.status === 'delivered' && selectedOrder.returnStatus === 'none' && (
                  <button
                    onClick={() => handleOpenReturn(selectedOrder.id)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-stone-900 dark:bg-white text-white dark:text-stone-900 hover:bg-stone-800 transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Exchange / Return
                  </button>
                )}

                {selectedOrder.returnStatus && selectedOrder.returnStatus !== 'none' && (
                  <div className="px-3 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-xs font-semibold text-amber-800 dark:text-amber-300">
                    Return: {selectedOrder.returnStatus.toUpperCase()}
                  </div>
                )}
              </div>
            </div>

            {/* Tracking Progress Timeline Card */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-zinc-800 shadow-sm">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-stone-100 dark:border-zinc-800">
                <div>
                  <h3 className="text-base font-semibold text-stone-900 dark:text-white">
                    Fulfillment & Delivery Progress
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-zinc-400">
                    {selectedOrder.status === 'cancelled'
                      ? 'This order has been cancelled.'
                      : selectedOrder.status === 'delivered'
                      ? `Delivered on ${selectedOrder.estimatedDelivery}`
                      : `Estimated delivery date: ${selectedOrder.estimatedDelivery}`}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-zinc-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>LimeRoad Buyer Guarantee</span>
                </div>
              </div>

              {/* Step indicator */}
              <div className="relative">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {selectedOrder.timeline.map((step, idx) => {
                    const isDone = step.done;
                    const isCurrent = step.current;
                    return (
                      <div key={idx} className="relative flex flex-col items-center md:items-start text-center md:text-left">
                        {/* Dot indicator */}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs mb-2 transition-all ${
                          isCurrent
                            ? 'bg-primary text-white ring-4 ring-primary/20 dark:ring-primary/40'
                            : isDone
                            ? 'bg-emerald-500 text-white'
                            : 'bg-stone-200 dark:bg-zinc-800 text-stone-500 dark:text-zinc-400'
                        }`}>
                          {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                        </div>
                        <span className={`text-xs font-semibold ${
                          isCurrent 
                            ? 'text-primary dark:text-rose-400' 
                            : isDone 
                            ? 'text-stone-900 dark:text-zinc-100' 
                            : 'text-stone-400 dark:text-zinc-600'
                        }`}>
                          {step.label}
                        </span>
                        <span className="text-[10px] text-stone-400 dark:text-zinc-500 mt-0.5">
                          {step.timestamp || 'Pending'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Split Details: Items Breakdown & Delivery Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Ordered Items List (2 Cols) */}
              <div className="lg:col-span-2 bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-zinc-800 shadow-sm space-y-4">
                <h3 className="text-base font-semibold text-stone-900 dark:text-white mb-2">
                  Items in this Order ({selectedOrder.items.length})
                </h3>
                <div className="divide-y divide-stone-100 dark:divide-zinc-800">
                  {selectedOrder.items.map((it, idx) => (
                    <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center gap-4">
                      <img 
                        src={it.product.gallery?.[0] || it.product.image} 
                        alt={it.product.name} 
                        className="w-16 h-20 object-cover rounded-2xl flex-shrink-0 border border-stone-100 dark:border-zinc-800"
                      />
                      <div className="flex-1">
                        <Link 
                          to={`/product/${it.product.id}`}
                          className="text-sm font-semibold text-stone-900 dark:text-white hover:text-primary line-clamp-1"
                        >
                          {it.product.name}
                        </Link>
                        <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
                          Brand: {it.product.brand} • Size: <span className="font-semibold text-stone-700 dark:text-zinc-300">{it.selectedSize}</span> • Qty: {it.quantity}
                        </p>
                        <div className="text-xs font-mono font-bold text-stone-900 dark:text-white mt-1">
                          ₹{it.product.price * it.quantity}
                        </div>
                      </div>
                      <Link
                        to={`/product/${it.product.id}`}
                        className="text-xs font-semibold text-stone-600 dark:text-zinc-400 hover:text-primary transition-colors flex items-center gap-1"
                      >
                        Buy Again
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery & Payment Summary Card */}
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-zinc-800 shadow-sm space-y-6">
                <div>
                  <h3 className="text-base font-semibold text-stone-900 dark:text-white mb-3">
                    Shipping & Destination
                  </h3>
                  {selectedOrder.deliveryMode === 'store' ? (
                    <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-300 mb-1">
                        <Building className="w-4 h-4" />
                        V-Mart Click & Collect Hub
                      </div>
                      <p className="text-xs text-amber-800 dark:text-amber-200 font-medium">
                        {selectedOrder.pickupStoreName || 'V-Mart Red Carpet Hub - Sector 29, Gurugram'}
                      </p>
                      <p className="text-[11px] text-amber-700 dark:text-amber-400 mt-1">
                        Show order ID & OTP at counter for 2-hour priority trial room access.
                      </p>
                    </div>
                  ) : (
                    <div className="text-xs text-stone-600 dark:text-zinc-300 space-y-1">
                      <div className="font-semibold text-stone-900 dark:text-white">
                        {selectedOrder.deliveryAddress.fullName}
                      </div>
                      <div>{selectedOrder.deliveryAddress.streetAddress}</div>
                      <div>{selectedOrder.deliveryAddress.city}, {selectedOrder.deliveryAddress.state} - {selectedOrder.deliveryAddress.pinCode}</div>
                      <div className="text-stone-500 pt-1">Phone: {selectedOrder.deliveryAddress.phone}</div>
                    </div>
                  )}
                </div>

                <div className="border-t border-stone-100 dark:border-zinc-800 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400 mb-3">
                    Payment Breakdown
                  </h4>
                  <div className="text-xs space-y-2 text-stone-600 dark:text-zinc-400">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{selectedOrder.subtotal}</span>
                    </div>
                    {selectedOrder.discount > 0 && (
                      <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                        <span>Coupon / Savings</span>
                        <span>-₹{selectedOrder.discount}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Shipping Fee</span>
                      <span>{selectedOrder.deliveryCharge === 0 ? 'FREE' : `₹${selectedOrder.deliveryCharge}`}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-stone-900 dark:text-white pt-2 border-t border-stone-100 dark:border-zinc-800">
                      <span>Total Paid</span>
                      <span className="text-primary dark:text-rose-400">₹{selectedOrder.total}</span>
                    </div>
                    <p className="text-[11px] text-stone-400 pt-1">
                      Paid via {selectedOrder.paymentMethod}
                    </p>
                  </div>
                </div>

                <div className="border-t border-stone-100 dark:border-zinc-800 pt-4">
                  <Link
                    to="/help"
                    className="w-full py-2.5 rounded-xl border border-stone-200 dark:border-zinc-700 text-stone-700 dark:text-zinc-300 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-zinc-800 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Need Help with this Order?
                  </Link>
                </div>
              </div>

            </div>
          </div>
        ) : (
          /* ================= ALL ORDERS LIST VIEW ================= */
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-semibold text-stone-900 dark:text-white">
                  Order Tracking & Purchases
                </h1>
                <p className="text-xs text-stone-500 dark:text-zinc-400 mt-1">
                  View real-time live dispatch updates, return requests, and digital invoices.
                </p>
              </div>

              {/* Search box */}
              <div className="w-full sm:w-72">
                <input
                  type="text"
                  placeholder="Search by order ID or item name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-stone-900 dark:text-white text-xs placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                />
              </div>
            </div>

            {/* Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(['all', 'active', 'delivered', 'cancelled'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition-all ${
                    filter === f
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-stone-600 dark:text-zinc-400 hover:border-stone-300'
                  }`}
                >
                  {f === 'all' ? `All Orders (${orders.length})` : f}
                </button>
              ))}
            </div>

            {/* Orders Feed */}
            {filteredOrders.length === 0 ? (
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-12 text-center border border-stone-200 dark:border-zinc-800">
                <Package className="w-12 h-12 mx-auto text-stone-300 dark:text-zinc-600 mb-3" />
                <h3 className="text-base font-semibold text-stone-800 dark:text-zinc-200">No orders match criteria</h3>
                <p className="text-xs text-stone-500 dark:text-zinc-400 mt-1 mb-6">
                  Try adjusting your search terms or filters.
                </p>
                <button
                  onClick={() => { setFilter('all'); setSearchQuery(''); }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map(order => (
                  <div
                    key={order.id}
                    className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-stone-200 dark:border-zinc-800 shadow-sm transition-all hover:border-primary/40 dark:hover:border-primary/40"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 dark:border-zinc-800 gap-2 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-stone-900 dark:text-white text-sm">
                          {order.id}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                          order.status === 'delivered'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                            : order.status === 'cancelled'
                            ? 'bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400'
                            : 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400'
                        }`}>
                          {order.status.replace('_', ' ')}
                        </span>
                        {order.deliveryMode === 'store' && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
                            Store Pickup
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-base font-bold text-stone-900 dark:text-white">
                            ₹{order.total}
                          </div>
                          <div className="text-[11px] text-stone-400">
                            {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                          </div>
                        </div>
                        <Link
                          to={`/orders/${order.id}`}
                          className="px-4 py-2 rounded-xl bg-stone-100 dark:bg-zinc-800 hover:bg-stone-200 dark:hover:bg-zinc-700 text-stone-800 dark:text-zinc-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                        >
                          Track Order
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 items-center">
                      {order.items.map((it, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-stone-50 dark:bg-zinc-800/40 p-2 rounded-xl">
                          <img
                            src={it.product.gallery?.[0] || it.product.image}
                            alt={it.product.name}
                            className="w-12 h-14 object-cover rounded-lg"
                          />
                          <div className="max-w-[120px]">
                            <p className="text-[11px] font-semibold text-stone-800 dark:text-zinc-200 truncate">
                              {it.product.name}
                            </p>
                            <p className="text-[10px] text-stone-500 dark:text-zinc-400">
                              Sz: {it.selectedSize}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 mt-3 text-xs text-stone-500 dark:text-zinc-400">
                      <span>Order Date: <strong>{order.date}</strong></span>
                      <span>Est. Delivery: <strong>{order.estimatedDelivery}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* Cancel Order Confirmation Modal */}
      {cancelModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 max-w-md w-full border border-stone-200 dark:border-zinc-800 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center mb-4">
              <XCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-semibold text-stone-900 dark:text-white mb-2">
              Cancel Order {cancelOrderId}?
            </h3>
            <p className="text-xs text-stone-500 dark:text-zinc-400 mb-4">
              Once cancelled, reserved inventory will be released and any prepayments will be credited immediately back to your original source.
            </p>

            <div className="mb-6">
              <label className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-2">
                Reason for cancellation:
              </label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-xs"
              >
                <option value="Found a better price elsewhere">Found a better price elsewhere</option>
                <option value="Ordered by mistake">Ordered by mistake</option>
                <option value="Delivery time is too long">Delivery time is too long</option>
                <option value="Need to change shipping address">Need to change shipping address</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setCancelModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300"
              >
                Keep Order
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-red-600 text-white hover:bg-red-700 shadow-sm"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Return / Exchange Request Modal */}
      {returnModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 max-w-md w-full border border-stone-200 dark:border-zinc-800 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
              <RotateCcw className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-semibold text-stone-900 dark:text-white mb-2">
              Request Return or Size Exchange
            </h3>
            <p className="text-xs text-stone-500 dark:text-zinc-400 mb-4">
              Eligible for 7-day hassle-free doorstep exchange or return via courier or at any V-Mart retail counter.
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-2">
                  Action Requested:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setReturnActionType('exchange')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      returnActionType === 'exchange'
                        ? 'border-primary bg-primary/10 text-primary dark:text-rose-400'
                        : 'border-stone-200 dark:border-zinc-700 text-stone-600 dark:text-zinc-400'
                    }`}
                  >
                    Size Exchange (Fastest)
                  </button>
                  <button
                    type="button"
                    onClick={() => setReturnActionType('refund')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      returnActionType === 'refund'
                        ? 'border-primary bg-primary/10 text-primary dark:text-rose-400'
                        : 'border-stone-200 dark:border-zinc-700 text-stone-600 dark:text-zinc-400'
                    }`}
                  >
                    Full Refund
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-zinc-300 mb-2">
                  Primary Reason:
                </label>
                <select
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-xs"
                >
                  <option value="Size is too small">Size is too small</option>
                  <option value="Size is too loose">Size is too loose</option>
                  <option value="Fabric / material not as expected">Fabric / material not as expected</option>
                  <option value="Color varies from photograph">Color varies from photograph</option>
                  <option value="Received damaged or defective piece">Received damaged or defective piece</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setReturnModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReturn}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-primary-dark shadow-sm"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
