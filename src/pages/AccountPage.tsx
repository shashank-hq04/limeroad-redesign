import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Package, 
  Heart, 
  MapPin, 
  Settings, 
  Sparkles, 
  RotateCcw, 
  ChevronRight, 
  Plus, 
  Edit3, 
  Trash2, 
  Check, 
  ShoppingBag, 
  CreditCard, 
  Compass, 
  HelpCircle,
  Clock,
  Shirt,
  ShieldCheck
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { UserAddress } from '../types';

export const AccountPage: React.FC = () => {
  const { 
    userProfile, 
    updateUserProfile, 
    addresses, 
    addAddress, 
    updateAddress, 
    deleteAddress, 
    setDefaultAddress,
    orders,
    wishlist,
    wardrobe,
    fashionDNA,
    resetAllState
  } = useShop();

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'addresses' | 'style'>('overview');
  
  // Profile edit modal
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);

  // Address edit modal
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [addressForm, setAddressForm] = useState<Omit<UserAddress, 'id'>>({
    fullName: '',
    phone: '',
    streetAddress: '',
    city: '',
    state: '',
    pinCode: '',
    isDefault: false,
    type: 'home'
  });

  // Reset confirmation
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, email, phone });
    setIsEditingProfile(false);
  };

  const handleOpenAddAddress = () => {
    setEditingAddressId(null);
    setAddressForm({
      fullName: userProfile.name,
      phone: userProfile.phone,
      streetAddress: '',
      city: 'Gurugram',
      state: 'Haryana',
      pinCode: '122002',
      isDefault: addresses.length === 0,
      type: 'home'
    });
    setAddressModalOpen(true);
  };

  const handleOpenEditAddress = (addr: UserAddress) => {
    setEditingAddressId(addr.id);
    setAddressForm({
      fullName: addr.fullName,
      phone: addr.phone,
      streetAddress: addr.streetAddress,
      city: addr.city,
      state: addr.state,
      pinCode: addr.pinCode,
      isDefault: addr.isDefault,
      type: addr.type
    });
    setAddressModalOpen(true);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAddressId) {
      updateAddress({
        id: editingAddressId,
        ...addressForm
      });
    } else {
      addAddress(addressForm);
    }
    setAddressModalOpen(false);
  };

  return (
    <div className="min-vh-screen bg-stone-50 dark:bg-zinc-950 text-stone-900 dark:text-zinc-100 py-10 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-stone-500 dark:text-zinc-400 mb-6 space-x-2">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-stone-900 dark:text-zinc-200 font-medium">My Account</span>
        </nav>

        {/* Profile Header Banner */}
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-stone-200 dark:border-zinc-800 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="relative group">
                <img 
                  src={userProfile.avatar} 
                  alt={userProfile.name} 
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-4 ring-primary/20 dark:ring-primary/40 shadow-inner"
                />
                <button 
                  onClick={() => setIsEditingProfile(true)}
                  className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full shadow hover:bg-primary-dark transition-all"
                  title="Edit Avatar"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-stone-900 dark:text-white">
                    {userProfile.name}
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    V-Mart Red Carpet VIP
                  </span>
                </div>
                <p className="text-sm text-stone-500 dark:text-zinc-400 flex flex-wrap items-center gap-3">
                  <span>{userProfile.email}</span>
                  <span>•</span>
                  <span>{userProfile.phone}</span>
                  <span>•</span>
                  <span className="text-xs text-stone-400 dark:text-zinc-500">Member since {userProfile.memberSince}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:self-center">
              <button
                onClick={() => setIsEditingProfile(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-zinc-800 hover:bg-stone-200 dark:hover:bg-zinc-700 text-stone-700 dark:text-zinc-200 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit Profile
              </button>
              <Link
                to="/settings"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-zinc-800 hover:bg-stone-200 dark:hover:bg-zinc-700 text-stone-700 dark:text-zinc-200 transition-colors"
              >
                <Settings className="w-3.5 h-3.5" />
                Preferences
              </Link>
            </div>
          </div>

          {/* Quick Metrics Counter */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-stone-100 dark:border-zinc-800/80">
            <Link to="/orders" className="group p-3 rounded-2xl bg-stone-50 dark:bg-zinc-800/40 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors">
              <div className="text-2xl font-display font-semibold text-stone-900 dark:text-white group-hover:text-primary transition-colors">
                {orders.length}
              </div>
              <div className="text-xs text-stone-500 dark:text-zinc-400 flex items-center justify-between mt-1">
                <span>Total Orders</span>
                <ChevronRight className="w-3 h-3 text-stone-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            <Link to="/wishlist" className="group p-3 rounded-2xl bg-stone-50 dark:bg-zinc-800/40 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors">
              <div className="text-2xl font-display font-semibold text-stone-900 dark:text-white group-hover:text-primary transition-colors">
                {wishlist.length}
              </div>
              <div className="text-xs text-stone-500 dark:text-zinc-400 flex items-center justify-between mt-1">
                <span>Saved Looks</span>
                <ChevronRight className="w-3 h-3 text-stone-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            <Link to="/wardrobe" className="group p-3 rounded-2xl bg-stone-50 dark:bg-zinc-800/40 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors">
              <div className="text-2xl font-display font-semibold text-stone-900 dark:text-white group-hover:text-primary transition-colors">
                {wardrobe.length}
              </div>
              <div className="text-xs text-stone-500 dark:text-zinc-400 flex items-center justify-between mt-1">
                <span>Wardrobe Pieces</span>
                <ChevronRight className="w-3 h-3 text-stone-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            <div className="p-3 rounded-2xl bg-stone-50 dark:bg-zinc-800/40">
              <div className="text-2xl font-display font-semibold text-primary">
                ₹850
              </div>
              <div className="text-xs text-stone-500 dark:text-zinc-400 mt-1">
                V-Mart Store Credits
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-200 dark:border-zinc-800 mb-8 space-x-2 sm:space-x-4 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: User },
            { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
            { id: 'addresses', label: `Address Book (${addresses.length})`, icon: MapPin },
            { id: 'style', label: 'Style DNA', icon: Sparkles },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 pb-3 px-3 text-sm font-semibold transition-all border-b-2 whitespace-nowrap ${
                  active 
                    ? 'border-primary text-primary dark:text-rose-400' 
                    : 'border-transparent text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-stone-200 dark:border-zinc-800 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4">
                    <Package className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-stone-900 dark:text-white mb-1">Recent Orders</h3>
                  <p className="text-xs text-stone-500 dark:text-zinc-400 mb-4">
                    Track current parcels, inspect order breakdowns, or simulate exchanges.
                  </p>
                </div>
                <div className="space-y-2">
                  {orders.slice(0, 2).map(ord => (
                    <Link
                      key={ord.id}
                      to={`/orders/${ord.id}`}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800/60 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors text-xs"
                    >
                      <div>
                        <div className="font-semibold text-stone-800 dark:text-zinc-200">{ord.id}</div>
                        <div className="text-[11px] text-stone-400 dark:text-zinc-500">₹{ord.total} • {ord.items.length} items</div>
                      </div>
                      <span className="capitalize px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400">
                        {ord.status.replace('_', ' ')}
                      </span>
                    </Link>
                  ))}
                  <Link 
                    to="/orders"
                    className="block text-center text-xs font-semibold text-primary dark:text-rose-400 hover:underline pt-2"
                  >
                    View All Orders →
                  </Link>
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-stone-200 dark:border-zinc-800 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-stone-900 dark:text-white mb-1">Saved Addresses</h3>
                  <p className="text-xs text-stone-500 dark:text-zinc-400 mb-4">
                    Manage home, office, and physical store click & collect destinations.
                  </p>
                </div>
                <div>
                  {addresses.find(a => a.isDefault) ? (
                    <div className="p-3 rounded-2xl bg-stone-50 dark:bg-zinc-800/60 text-xs mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-stone-900 dark:text-zinc-100">
                          {addresses.find(a => a.isDefault)?.fullName}
                        </span>
                        <span className="text-[10px] uppercase font-bold text-primary">Default</span>
                      </div>
                      <p className="text-stone-500 dark:text-zinc-400 truncate">
                        {addresses.find(a => a.isDefault)?.streetAddress}, {addresses.find(a => a.isDefault)?.city}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-stone-400 mb-3">No default address selected.</p>
                  )}
                  <button
                    onClick={() => setActiveTab('addresses')}
                    className="w-full py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-zinc-800 hover:bg-stone-200 dark:hover:bg-zinc-700 text-stone-700 dark:text-zinc-200 transition-colors"
                  >
                    Manage Addresses
                  </button>
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-stone-200 dark:border-zinc-800 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-stone-900 dark:text-white mb-1">Fashion DNA Profile</h3>
                  <p className="text-xs text-stone-500 dark:text-zinc-400 mb-3">
                    Your calibrated style aesthetics, fit preferences, and palette selections.
                  </p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {fashionDNA.selectedStyles.slice(0, 3).map((st, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-lg text-xs bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
                        {st}
                      </span>
                    ))}
                    {fashionDNA.favoriteColors.slice(0, 2).map((col, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-lg text-xs bg-stone-100 dark:bg-zinc-800 text-stone-600 dark:text-zinc-300">
                        {col}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveTab('style')}
                    className="w-full py-2 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-primary-dark transition-colors"
                  >
                    Tune Style Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Links Suite */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-zinc-800 shadow-sm">
              <h2 className="text-lg font-display font-semibold text-stone-900 dark:text-white mb-4">
                Exclusive Features & Tools
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Link
                  to="/wardrobe"
                  className="flex flex-col items-center p-4 rounded-2xl bg-stone-50 dark:bg-zinc-800/40 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors text-center group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                    <Shirt className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-stone-800 dark:text-zinc-200">Digital Wardrobe</span>
                  <span className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">Remix your closet</span>
                </Link>

                <Link
                  to="/outfit-builder"
                  className="flex flex-col items-center p-4 rounded-2xl bg-stone-50 dark:bg-zinc-800/40 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors text-center group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-stone-800 dark:text-zinc-200">Outfit Studio</span>
                  <span className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">3-Piece look combos</span>
                </Link>

                <Link
                  to="/stores"
                  className="flex flex-col items-center p-4 rounded-2xl bg-stone-50 dark:bg-zinc-800/40 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors text-center group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-stone-800 dark:text-zinc-200">V-Mart Hubs</span>
                  <span className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">Click & Collect Hubs</span>
                </Link>

                <Link
                  to="/help"
                  className="flex flex-col items-center p-4 rounded-2xl bg-stone-50 dark:bg-zinc-800/40 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors text-center group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                    <HelpCircle className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-stone-800 dark:text-zinc-200">Help Center</span>
                  <span className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">24/7 Order assistance</span>
                </Link>
              </div>
            </div>

            {/* Danger Zone: Demo State Reset */}
            <div className="p-6 rounded-3xl border border-red-200 dark:border-red-950/60 bg-red-50/50 dark:bg-red-950/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-red-900 dark:text-red-300">Prototype Demo Data Control</h4>
                <p className="text-xs text-red-700 dark:text-red-400 mt-0.5">
                  Reset orders, wardrobe additions, theme overrides, and price hide settings back to initial factory demo state.
                </p>
              </div>
              {confirmReset ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      resetAllState();
                      setConfirmReset(false);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors shadow"
                  >
                    Confirm Reset
                  </button>
                  <button
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded-xl bg-stone-200 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmReset(true)}
                  className="px-4 py-2 rounded-xl border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-semibold hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                >
                  Reset Demo State
                </button>
              )}
            </div>
          </div>
        )}

        {/* Tab Content: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-display font-semibold text-stone-900 dark:text-white">
                Purchase History ({orders.length})
              </h2>
              <Link
                to="/orders"
                className="text-xs font-semibold text-primary dark:text-rose-400 hover:underline"
              >
                Detailed Tracking Center →
              </Link>
            </div>

            {orders.length === 0 ? (
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-12 text-center border border-stone-200 dark:border-zinc-800">
                <Package className="w-12 h-12 mx-auto text-stone-300 dark:text-zinc-600 mb-3" />
                <h3 className="text-base font-semibold text-stone-800 dark:text-zinc-200">No orders yet</h3>
                <p className="text-xs text-stone-500 dark:text-zinc-400 mt-1 mb-6">Discover curated fashion looks and place your first order.</p>
                <Link to="/products" className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold">
                  Browse Catalog
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div
                    key={order.id}
                    className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-stone-200 dark:border-zinc-800 shadow-sm transition-all hover:border-stone-300 dark:hover:border-zinc-700"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 dark:border-zinc-800 gap-2 mb-4">
                      <div>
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
                        </div>
                        <p className="text-xs text-stone-500 dark:text-zinc-400 mt-0.5">
                          Placed on {order.date} • {order.deliveryMode === 'store' ? 'V-Mart Store Pickup' : 'Express Home Delivery'}
                        </p>
                      </div>

                      <div className="text-right sm:text-right">
                        <div className="text-base font-bold text-stone-900 dark:text-white">
                          ₹{order.total}
                        </div>
                        <div className="text-[11px] text-stone-400">
                          {order.paymentMethod}
                        </div>
                      </div>
                    </div>

                    {/* Order items preview rail */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-4">
                      {order.items.map((it, idx) => (
                        <div key={idx} className="flex gap-2 items-center bg-stone-50 dark:bg-zinc-800/40 p-2 rounded-xl">
                          <img 
                            src={it.product.gallery?.[0] || it.product.image} 
                            alt={it.product.name} 
                            className="w-12 h-14 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="overflow-hidden">
                            <p className="text-[11px] font-semibold text-stone-800 dark:text-zinc-200 truncate">
                              {it.product.name}
                            </p>
                            <p className="text-[10px] text-stone-500 dark:text-zinc-400">
                              Sz: {it.selectedSize} • Qty: {it.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="text-xs text-stone-500 dark:text-zinc-400 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-stone-400" />
                        <span>Est. Delivery: <strong>{order.estimatedDelivery}</strong></span>
                      </div>
                      <Link
                        to={`/orders/${order.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary dark:text-rose-400 hover:underline"
                      >
                        Track & View Receipt
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab Content: ADDRESS BOOK */}
        {activeTab === 'addresses' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-display font-semibold text-stone-900 dark:text-white">
                  Address Book
                </h2>
                <p className="text-xs text-stone-500 dark:text-zinc-400">
                  Manage shipping addresses for fast 1-click checkout.
                </p>
              </div>
              <button
                onClick={handleOpenAddAddress}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition-colors shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                Add New Address
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map(addr => (
                <div
                  key={addr.id}
                  className={`bg-white dark:bg-zinc-900 rounded-3xl p-6 border shadow-sm flex flex-col justify-between transition-all ${
                    addr.isDefault 
                      ? 'border-primary dark:border-rose-500 ring-2 ring-primary/10 dark:ring-rose-500/20' 
                      : 'border-stone-200 dark:border-zinc-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-stone-900 dark:text-white text-sm">
                          {addr.fullName}
                        </span>
                        <span className="capitalize px-2 py-0.5 rounded text-[10px] font-bold bg-stone-100 dark:bg-zinc-800 text-stone-600 dark:text-zinc-400">
                          {addr.type}
                        </span>
                      </div>
                      {addr.isDefault && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary dark:text-rose-400">
                          <Check className="w-3.5 h-3.5" />
                          Default Address
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-600 dark:text-zinc-300 leading-relaxed mb-2">
                      {addr.streetAddress}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-zinc-400">
                      {addr.city}, {addr.state} - {addr.pinCode}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-zinc-400 mt-1">
                      Phone: <span className="font-medium text-stone-700 dark:text-zinc-300">{addr.phone}</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-stone-100 dark:border-zinc-800">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleOpenEditAddress(addr)}
                        className="text-xs font-semibold text-stone-600 dark:text-zinc-300 hover:text-primary transition-colors flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" />
                        Edit
                      </button>
                      {addresses.length > 1 && (
                        <button
                          onClick={() => deleteAddress(addr.id)}
                          className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
                      )}
                    </div>

                    {!addr.isDefault && (
                      <button
                        onClick={() => setDefaultAddress(addr.id)}
                        className="text-xs font-semibold text-primary dark:text-rose-400 hover:underline"
                      >
                        Make Default
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: STYLE DNA */}
        {activeTab === 'style' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-zinc-800 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-display font-semibold text-stone-900 dark:text-white">
                    Fashion DNA Calibrator
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-zinc-400">
                    Personalized machine-learning heuristics guiding your homepage feed, playlist suggestions, and AI assistant.
                  </p>
                </div>
                <Link
                  to="/settings"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-primary-dark transition-colors"
                >
                  Adjust In Settings
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div className="p-4 rounded-2xl bg-stone-50 dark:bg-zinc-800/40">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400 mb-3">
                    Style Aesthetics
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {fashionDNA.selectedStyles.map((style, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-700 text-stone-800 dark:text-zinc-100 shadow-sm">
                        {style}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-stone-50 dark:bg-zinc-800/40">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400 mb-3">
                    Favorite Color Palettes
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {fashionDNA.favoriteColors.map((col, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-700 text-stone-800 dark:text-zinc-100 shadow-sm">
                        {col}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-stone-50 dark:bg-zinc-800/40">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400 mb-3">
                    Target Occasions
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {fashionDNA.occasions.map((occ, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-700 text-stone-800 dark:text-zinc-100 shadow-sm">
                        {occ}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Profile Edit Modal */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 max-w-md w-full border border-stone-200 dark:border-zinc-800 shadow-2xl">
            <h3 className="text-lg font-display font-semibold text-stone-900 dark:text-white mb-4">
              Edit Account Profile
            </h3>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-600 dark:text-zinc-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 dark:text-zinc-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 dark:text-zinc-300 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 hover:bg-stone-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-primary-dark shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Address Form Modal */}
      {addressModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-stone-200 dark:border-zinc-800 shadow-2xl">
            <h3 className="text-lg font-display font-semibold text-stone-900 dark:text-white mb-4">
              {editingAddressId ? 'Edit Address' : 'Add New Shipping Address'}
            </h3>
            <form onSubmit={handleSaveAddress} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 dark:text-zinc-300 mb-1">Contact Name</label>
                  <input
                    type="text"
                    value={addressForm.fullName}
                    onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 dark:text-zinc-300 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={addressForm.phone}
                    onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 dark:text-zinc-300 mb-1">Street Address / House / Flat</label>
                <input
                  type="text"
                  value={addressForm.streetAddress}
                  onChange={(e) => setAddressForm({ ...addressForm, streetAddress: e.target.value })}
                  required
                  placeholder="Apartment, Street, Landmark"
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-sm"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 dark:text-zinc-300 mb-1">City</label>
                  <input
                    type="text"
                    value={addressForm.city}
                    onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 dark:text-zinc-300 mb-1">State</label>
                  <input
                    type="text"
                    value={addressForm.state}
                    onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 dark:text-zinc-300 mb-1">PIN Code</label>
                  <input
                    type="text"
                    value={addressForm.pinCode}
                    onChange={(e) => setAddressForm({ ...addressForm, pinCode: e.target.value })}
                    required
                    maxLength={6}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800 text-stone-900 dark:text-white text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <label className="text-xs font-semibold text-stone-600 dark:text-zinc-300">Address Type:</label>
                {(['home', 'work', 'other'] as const).map(type => (
                  <label key={type} className="inline-flex items-center gap-1.5 text-xs text-stone-700 dark:text-zinc-300 capitalize cursor-pointer">
                    <input
                      type="radio"
                      name="addrType"
                      checked={addressForm.type === type}
                      onChange={() => setAddressForm({ ...addressForm, type })}
                      className="text-primary focus:ring-primary"
                    />
                    {type}
                  </label>
                ))}
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-stone-700 dark:text-zinc-300 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={addressForm.isDefault}
                  onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                  className="rounded text-primary focus:ring-primary"
                />
                Make this my default shipping address
              </label>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setAddressModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-300 hover:bg-stone-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-primary-dark shadow-sm"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
