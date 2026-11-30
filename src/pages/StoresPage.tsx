import React, { useState } from 'react';
import {
  MapPin,
  Camera,
  QrCode,
  Sparkles,
  Phone,
  Clock,
  CheckCircle2,
  Upload,
  ShieldCheck,
  Search,
  ExternalLink,
  Shirt,
  X
} from 'lucide-react';
import { STORES } from '../data/stores';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';

export const StoresPage: React.FC = () => {
  const { products, showToast } = useShop();

  const [searchCity, setSearchCity] = useState('');
  const [selectedStore, setSelectedStore] = useState(STORES[0]);

  // Scan & Shop Simulator
  const [scannedProduct, setScannedProduct] = useState<Product | null>(null);

  // Red Carpet Upload Simulator
  const [isRedCarpetModalOpen, setIsRedCarpetModalOpen] = useState(false);
  const [consentAgreed, setConsentAgreed] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [customerName, setCustomerName] = useState('Ananya S.');
  const [submittedPhotos, setSubmittedPhotos] = useState<
    { id: string; name: string; store: string; img: string; time: string }[]
  >([
    {
      id: 'sp-01',
      name: 'Rhea M.',
      store: 'V-Mart Connaught Place',
      img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
      time: '2 hours ago'
    },
    {
      id: 'sp-02',
      name: 'Varun K.',
      store: 'V-Mart Hazratganj Lucknow',
      img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80',
      time: 'Yesterday'
    }
  ]);

  const filteredStores = STORES.filter(
    (s) =>
      s.city.toLowerCase().includes(searchCity.toLowerCase()) ||
      s.pinCode.includes(searchCity) ||
      s.name.toLowerCase().includes(searchCity.toLowerCase())
  );

  const handleSimulateScan = () => {
    // Pick a random product from catalog as the scanned item
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    setScannedProduct(randomProduct);
    showToast(`Scanned in-store barcode: ${randomProduct.name.slice(0, 24)}...`, 'success');
  };

  const handleRedCarpetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentAgreed) {
      showToast('Please accept the photo consent terms to submit.', 'error');
      return;
    }
    setSubmitSuccess(true);
    setSubmittedPhotos([
      {
        id: `sp-${Date.now()}`,
        name: customerName,
        store: selectedStore.name,
        img: 'https://images.unsplash.com/photo-1596783049970-2a819b165b53?auto=format&fit=crop&w=600&q=80',
        time: 'Just now'
      },
      ...submittedPhotos
    ]);
    showToast('Look submitted to V-Mart Red Carpet review queue!', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Header Banner */}
      <div className="bg-linear-to-r from-amber-600 via-amber-700 to-amber-800 text-white rounded-3xl p-8 sm:p-12 border border-amber-500 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-xs">
            <MapPin className="w-3.5 h-3.5" />
            <span>Omni-Channel Retail Experience</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            V-Mart × LimeRoad Connected Stores
          </h1>
          <p className="text-amber-100 text-xs sm:text-sm leading-relaxed font-light">
            Connecting 400+ physical V-Mart retail stores with LimeRoad's digital curation. Scan
            tags in aisles, try on looks at the in-store Red Carpet Studio, and check real-time size
            availability.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <button
            onClick={handleSimulateScan}
            className="px-6 py-3.5 rounded-2xl bg-zinc-950 hover:bg-zinc-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
          >
            <QrCode className="w-4 h-4 text-amber-400" />
            <span>Simulate Scan & Shop</span>
          </button>
          <button
            onClick={() => {
              setIsRedCarpetModalOpen(true);
              setSubmitSuccess(false);
            }}
            className="px-6 py-3.5 rounded-2xl bg-white text-zinc-900 hover:bg-amber-50 font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
          >
            <Camera className="w-4 h-4 text-amber-600" />
            <span>Red Carpet Studio</span>
          </button>
        </div>
      </div>

      {/* Scanned Tag Result Modal / Banner */}
      {scannedProduct && (
        <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4 animate-scaleUp">
          <div className="flex items-center gap-4">
            <img
              src={scannedProduct.image}
              alt={scannedProduct.name}
              className="w-16 h-20 object-cover rounded-xl bg-white shadow-xs shrink-0"
            />
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider bg-emerald-200 px-2 py-0.5 rounded">
                Scanned In-Store Tag
              </span>
              <h4 className="font-bold text-sm text-zinc-900">{scannedProduct.name}</h4>
              <p className="text-xs text-zinc-600">
                In-store Price: <strong className="text-emerald-800">₹{scannedProduct.price}</strong> •
                Available Sizes in this store: {scannedProduct.sizes.join(', ')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                showToast('Look saved from in-store tag to your bag!', 'success');
                setScannedProduct(null);
              }}
              className="px-4 py-2 bg-zinc-900 text-white rounded-xl text-xs font-semibold hover:bg-emerald-700"
            >
              Add to Bag
            </button>
            <button
              onClick={() => setScannedProduct(null)}
              className="p-2 text-zinc-500 hover:text-zinc-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Feature Section: Red Carpet Community Spotlight */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-zinc-200 pb-4">
          <div>
            <div className="text-xs font-bold text-amber-700 uppercase tracking-wider">
              In-Store Social Bridge
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mt-1">
              V-Mart Red Carpet Spotlight
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Customers snapping their fitting room looks at our in-store photo stations with
              explicit consent.
            </p>
          </div>

          <button
            onClick={() => {
              setIsRedCarpetModalOpen(true);
              setSubmitSuccess(false);
            }}
            className="text-xs font-bold text-amber-700 hover:underline flex items-center gap-1"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Submit Your Fitting Room Look</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {submittedPhotos.map((photo) => (
            <div
              key={photo.id}
              className="group bg-white rounded-3xl border border-zinc-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all"
            >
              <div className="relative aspect-4/5 overflow-hidden bg-zinc-100">
                <img src={photo.img} alt={photo.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-zinc-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  Red Carpet Verified
                </div>
              </div>
              <div className="p-4 space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <h4 className="font-bold text-zinc-900">{photo.name}</h4>
                  <span className="text-[10px] text-zinc-400">{photo.time}</span>
                </div>
                <p className="text-[11px] text-zinc-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber-600" />
                  <span>{photo.store}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Store Finder Section */}
      <section className="space-y-6 pt-4 border-t border-zinc-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-serif font-bold text-zinc-900">Find a Local V-Mart Store</h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Search by city name, PIN code, or nearby landmark.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search Delhi, Lucknow, Jaipur..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>
        </div>

        {/* Store Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => (
            <div
              key={store.id}
              onClick={() => setSelectedStore(store)}
              className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                selectedStore.id === store.id
                  ? 'border-amber-600 bg-amber-50/30 shadow-md ring-1 ring-amber-500'
                  : 'border-zinc-200/80 bg-white hover:border-zinc-300'
              }`}
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                    {store.city}
                  </span>
                  {store.hasRedCarpetHub && (
                    <span className="text-[10px] font-bold text-white bg-zinc-900 px-2 py-0.5 rounded flex items-center gap-1">
                      <Camera className="w-2.5 h-2.5 text-amber-400" />
                      Red Carpet Hub
                    </span>
                  )}
                </div>

                <h3 className="font-serif font-bold text-base text-zinc-900">{store.name}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{store.address}</p>
                <p className="text-[11px] text-zinc-400">PIN Code: {store.pinCode}</p>
              </div>

              <div className="pt-3 border-t border-zinc-100 text-xs space-y-2 text-zinc-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{store.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{store.phone}</span>
                </div>
                <div className="text-[11px] font-semibold text-emerald-700 pt-1">
                  Store Curated Edit: "{store.featuredPlaylistTitle}"
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Red Carpet Submission Modal */}
      {isRedCarpetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-zinc-100 space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-sm text-zinc-900">V-Mart Red Carpet Studio</h3>
              </div>
              <button
                onClick={() => setIsRedCarpetModalOpen(false)}
                className="text-zinc-400 hover:text-zinc-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!submitSuccess ? (
              <form onSubmit={handleRedCarpetSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-zinc-700 block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200"
                  />
                </div>

                <div>
                  <label className="font-semibold text-zinc-700 block mb-1">Store Location</label>
                  <select
                    value={selectedStore.name}
                    onChange={(e) => {
                      const found = STORES.find((s) => s.name === e.target.value);
                      if (found) setSelectedStore(found);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-200"
                  >
                    {STORES.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Simulated Photo Preview */}
                <div className="border border-dashed border-zinc-300 rounded-2xl p-4 text-center bg-zinc-50 space-y-2">
                  <img
                    src="https://images.unsplash.com/photo-1596783049970-2a819b165b53?auto=format&fit=crop&w=400&q=80"
                    alt="Demo capture"
                    className="w-24 h-32 object-cover rounded-xl mx-auto shadow-xs"
                  />
                  <p className="text-[11px] text-zinc-500">
                    Photo captured at {selectedStore.name} photo station
                  </p>
                </div>

                {/* Explicit Consent Workflow */}
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-2 text-[11px] text-amber-900">
                  <div className="flex items-center gap-1.5 font-bold">
                    <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>Customer Privacy & Display Consent</span>
                  </div>
                  <label className="flex items-start gap-2 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={consentAgreed}
                      onChange={(e) => setConsentAgreed(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
                    />
                    <span>
                      I voluntarily consent to having my outfit photograph displayed in the LimeRoad
                      Spotlight and V-Mart store screens. I can request removal at any time.
                    </span>
                  </label>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsRedCarpetModalOpen(false)}
                    className="flex-1 py-2.5 text-zinc-600 bg-zinc-100 rounded-xl font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 text-white bg-amber-600 hover:bg-amber-700 rounded-xl font-bold shadow-xs"
                  >
                    Submit to Spotlight
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6 space-y-3 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-sm text-zinc-900">Submission Received!</h4>
                <p className="text-xs text-zinc-500 leading-relaxed max-w-xs mx-auto">
                  Your photo has been queued for editorial review and will appear on the community
                  board shortly.
                </p>
                <button
                  onClick={() => setIsRedCarpetModalOpen(false)}
                  className="px-5 py-2 bg-zinc-900 text-white rounded-xl text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
