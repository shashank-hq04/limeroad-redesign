import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/common/CartDrawer';
import { QuickViewModal } from './components/common/QuickViewModal';
import { FashionDNAModal } from './components/modals/FashionDNAModal';
import { ToastContainer } from './components/common/ToastContainer';

// Pages
import { HomePage } from './pages/HomePage';
import { ProductListingPage } from './pages/ProductListingPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { PlaylistsPage } from './pages/PlaylistsPage';
import { PlaylistDetailPage } from './pages/PlaylistDetailPage';
import { OutfitBuilderPage } from './pages/OutfitBuilderPage';
import { CreatorsPage } from './pages/CreatorsPage';
import { CreatorDetailPage } from './pages/CreatorDetailPage';
import { MoodsPage } from './pages/MoodsPage';
import { RealFitPage } from './pages/RealFitPage';
import { StoresPage } from './pages/StoresPage';
import { FashionAssistantPage } from './pages/FashionAssistantPage';
import { WardrobePage } from './pages/WardrobePage';
import { FashionCalendarPage } from './pages/FashionCalendarPage';
import { FashionChallengesPage } from './pages/FashionChallengesPage';
import { FashionWrappedPage } from './pages/FashionWrappedPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ShopProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-zinc-900">
          <Header />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/women" element={<ProductListingPage initialCategory="women" />} />
              <Route path="/men" element={<ProductListingPage initialCategory="men" />} />
              <Route path="/category/:cat" element={<ProductListingPage />} />
              <Route path="/search" element={<ProductListingPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/playlists" element={<PlaylistsPage />} />
              <Route path="/playlists/:id" element={<PlaylistDetailPage />} />
              <Route path="/outfit-builder" element={<OutfitBuilderPage />} />
              <Route path="/creators" element={<CreatorsPage />} />
              <Route path="/creator/:id" element={<CreatorDetailPage />} />
              <Route path="/moods" element={<MoodsPage />} />
              <Route path="/real-fit" element={<RealFitPage />} />
              <Route path="/stores" element={<StoresPage />} />
              <Route path="/fashion-assistant" element={<FashionAssistantPage />} />
              <Route path="/wardrobe" element={<WardrobePage />} />
              <Route path="/calendar" element={<FashionCalendarPage />} />
              <Route path="/challenges" element={<FashionChallengesPage />} />
              <Route path="/wrapped" element={<FashionWrappedPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          <Footer />

          {/* Global Modals & Drawers */}
          <CartDrawer />
          <QuickViewModal />
          <FashionDNAModal />
          <ToastContainer />
        </div>
      </ShopProvider>
    </BrowserRouter>
  );
};

export default App;
