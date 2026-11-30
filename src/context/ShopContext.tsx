import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Product,
  FashionPlaylist,
  CartItem,
  WardrobeItem,
  FashionDNA,
  ThemeMode,
  EffectiveTheme,
  Order,
  UserAddress,
  UserProfile,
  AccessibilitySettings,
  PrivacySettings,
  NotificationSettings,
  AnalyticsEvent
} from '../types';
import { PRODUCTS } from '../data/products';
import { INITIAL_PLAYLISTS } from '../data/playlists';
import { INITIAL_ORDERS, INITIAL_ADDRESSES, DEFAULT_PROFILE } from '../data/mockData';

interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface ShopContextType {
  // Products
  products: Product[];
  getProductById: (id: string) => Product | undefined;

  // Theme System (System, Light, Dark)
  themeMode: ThemeMode;
  effectiveTheme: EffectiveTheme;
  setThemeMode: (mode: ThemeMode) => void;

  // Price Hide Feature (Repaired State Machine)
  priceHideEnabled: boolean;
  setPriceHideEnabled: (enabled: boolean) => void;
  revealedProductIds: string[];
  togglePriceReveal: (productId: string) => void;
  isProductPriceHidden: (productId: string) => boolean;
  budgetFilter: [number, number];
  setBudgetFilter: (range: [number, number]) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, size?: string, color?: string, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  updateCartSize: (cartItemId: string, size: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  deliveryCharge: number;
  appliedCoupon: { code: string; discountPercent: number } | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  discountAmount: number;
  finalTotal: number;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Product Comparison
  comparisonIds: string[];
  addToComparison: (productId: string) => void;
  removeFromComparison: (productId: string) => void;
  clearComparison: () => void;
  isCompared: (productId: string) => boolean;

  // Recently Viewed
  recentlyViewedIds: string[];
  addRecentlyViewed: (productId: string) => void;
  clearRecentlyViewed: () => void;

  // Fashion Playlists / Scrapbook 2.0
  playlists: FashionPlaylist[];
  createPlaylist: (title: string, description: string, coverImage?: string, isPublic?: boolean) => string;
  deletePlaylist: (playlistId: string) => void;
  addProductToPlaylist: (playlistId: string, productId: string) => void;
  removeProductFromPlaylist: (playlistId: string, productId: string) => void;
  togglePlaylistLike: (playlistId: string) => void;

  // Fashion DNA Personalization
  fashionDNA: FashionDNA;
  saveFashionDNA: (dna: Partial<FashionDNA>) => void;
  isFashionDNAModalOpen: boolean;
  setIsFashionDNAModalOpen: (open: boolean) => void;

  // Digital Wardrobe
  wardrobe: WardrobeItem[];
  addToWardrobe: (item: Omit<WardrobeItem, 'id' | 'dateAdded'>) => void;
  removeFromWardrobe: (id: string) => void;

  // Orders & Post-Purchase
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'date' | 'timeline' | 'trackingNumber'>) => string;
  cancelOrder: (orderId: string, reason?: string) => void;
  requestReturn: (orderId: string, reason: string) => void;

  // Addresses & Profile
  addresses: UserAddress[];
  addAddress: (address: Omit<UserAddress, 'id'>) => void;
  editAddress: (id: string, address: Partial<UserAddress>) => void;
  updateAddress: (address: UserAddress) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  profile: UserProfile;
  userProfile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;

  // Saved Searches
  savedSearches: string[];
  saveSearchQuery: (query: string) => void;
  removeSavedSearch: (query: string) => void;

  // Preferences & Settings
  accessibility: AccessibilitySettings;
  updateAccessibility: (settings: Partial<AccessibilitySettings>) => void;
  privacy: PrivacySettings;
  updatePrivacy: (settings: Partial<PrivacySettings>) => void;
  notifications: NotificationSettings;
  updateNotifications: (settings: Partial<NotificationSettings>) => void;

  // Analytics Event Bus
  trackEvent: (name: string, payload?: Record<string, any>) => void;

  // UI States & Toasts
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;

  // Demo Reset
  resetDemoData: () => void;
  resetAllState: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const DEFAULT_FASHION_DNA: FashionDNA = {
  selectedStyles: ['Minimalist', 'Ethnic Modern'],
  favoriteColors: ['Sage Green', 'Almond Beige', 'Indigo Washed'],
  preferredFits: ['Relaxed Fit', 'A-Line'],
  budgetRange: [999, 2999],
  occasions: ['casual', 'festive', 'work'],
  isCompleted: false
};

const INITIAL_WARDROBE: WardrobeItem[] = [
  {
    id: 'wb-01',
    name: 'Classic White Crisp Linen Shirt',
    category: 'Tops',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80',
    color: 'Pure White',
    brand: 'LimeRoad Basics',
    dateAdded: '2026-10-12',
    isFromLimeRoad: true
  },
  {
    id: 'wb-02',
    name: 'Raw Indigo Straight-Leg Selvedge Jeans',
    category: 'Bottoms',
    image: 'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=600&q=80',
    color: 'Dark Indigo',
    brand: 'V-Mart Denim',
    dateAdded: '2026-11-01',
    isFromLimeRoad: true
  },
  {
    id: 'wb-03',
    name: 'Tan Leather Chelsea Boots',
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80',
    color: 'Cognac Tan',
    brand: 'Heritage Craft',
    dateAdded: '2026-09-18',
    isFromLimeRoad: false
  }
];

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(PRODUCTS);

  // 1. Advanced Theme System (System, Light, Dark)
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('lr_theme_mode');
      return (saved as ThemeMode) || 'system';
    } catch {
      return 'system';
    }
  });

  const [systemIsDark, setSystemIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemIsDark(e.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const effectiveTheme: EffectiveTheme =
    themeMode === 'system' ? (systemIsDark ? 'dark' : 'light') : themeMode;

  useEffect(() => {
    try {
      localStorage.setItem('lr_theme_mode', themeMode);
    } catch {
      // storage error
    }

    const root = document.documentElement;
    if (effectiveTheme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  }, [themeMode, effectiveTheme]);

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
    showToast(`Appearance changed to ${mode.toUpperCase()} mode`, 'info');
  };

  // 2. Price Hide State Machine Repair
  const [priceHideEnabled, setPriceHideEnabledState] = useState<boolean>(() => {
    try {
      return localStorage.getItem('lr_price_hide') === 'true';
    } catch {
      return false;
    }
  });

  const [revealedProductIds, setRevealedProductIds] = useState<string[]>([]);
  const [budgetFilter, setBudgetFilter] = useState<[number, number]>([500, 3500]);

  const setPriceHideEnabled = (enabled: boolean) => {
    setPriceHideEnabledState(enabled);
    // CRITICAL BUG FIX: When turning Price Hide ON or OFF, wipe revealed products!
    setRevealedProductIds([]);
    try {
      localStorage.setItem('lr_price_hide', String(enabled));
    } catch {}
    if (enabled) {
      showToast('Price Hide active. Discovering styles within budget.', 'info');
    } else {
      showToast('Price visibility restored.', 'info');
    }
  };

  const togglePriceReveal = (productId: string) => {
    setRevealedProductIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const isProductPriceHidden = useCallback(
    (productId: string) => {
      if (!priceHideEnabled) return false;
      return !revealedProductIds.includes(productId);
    },
    [priceHideEnabled, revealedProductIds]
  );

  // 3. Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('lr_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 4. Wishlist State
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lr_wishlist');
      return saved ? JSON.parse(saved) : ['lr-eth-01', 'lr-wst-01'];
    } catch {
      return ['lr-eth-01', 'lr-wst-01'];
    }
  });

  // 5. Product Comparison State
  const [comparisonIds, setComparisonIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lr_compare');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const addToComparison = (productId: string) => {
    setComparisonIds((prev) => {
      if (prev.includes(productId)) {
        showToast('Item already in comparison dock', 'info');
        return prev;
      }
      if (prev.length >= 4) {
        showToast('Maximum 4 items can be compared at once', 'info');
        return prev;
      }
      showToast('Added piece to comparison', 'success');
      return [...prev, productId];
    });
  };

  const removeFromComparison = (productId: string) => {
    setComparisonIds((prev) => prev.filter((id) => id !== productId));
    showToast('Removed piece from comparison', 'info');
  };

  const clearComparison = () => {
    setComparisonIds([]);
  };

  const isCompared = (productId: string) => comparisonIds.includes(productId);

  // 6. Recently Viewed State
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lr_recent_views');
      return saved ? JSON.parse(saved) : ['lr-eth-01', 'lr-wst-01', 'lr-men-01'];
    } catch {
      return ['lr-eth-01', 'lr-wst-01', 'lr-men-01'];
    }
  });

  const addRecentlyViewed = (productId: string) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 10);
    });
  };

  const clearRecentlyViewed = () => {
    setRecentlyViewedIds([]);
    showToast('Browsing history cleared', 'info');
  };

  // 7. Fashion Playlists State
  const [playlists, setPlaylists] = useState<FashionPlaylist[]>(() => {
    try {
      const saved = localStorage.getItem('lr_playlists');
      return saved ? JSON.parse(saved) : INITIAL_PLAYLISTS;
    } catch {
      return INITIAL_PLAYLISTS;
    }
  });

  // 8. Fashion DNA State
  const [fashionDNA, setFashionDNA] = useState<FashionDNA>(() => {
    try {
      const saved = localStorage.getItem('lr_fashion_dna');
      return saved ? JSON.parse(saved) : DEFAULT_FASHION_DNA;
    } catch {
      return DEFAULT_FASHION_DNA;
    }
  });
  const [isFashionDNAModalOpen, setIsFashionDNAModalOpen] = useState(false);

  // 9. Digital Wardrobe State
  const [wardrobe, setWardrobe] = useState<WardrobeItem[]>(() => {
    try {
      const saved = localStorage.getItem('lr_wardrobe');
      return saved ? JSON.parse(saved) : INITIAL_WARDROBE;
    } catch {
      return INITIAL_WARDROBE;
    }
  });

  // 10. Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('lr_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  // 11. Addresses State
  const [addresses, setAddresses] = useState<UserAddress[]>(() => {
    try {
      const saved = localStorage.getItem('lr_addresses');
      return saved ? JSON.parse(saved) : INITIAL_ADDRESSES;
    } catch {
      return INITIAL_ADDRESSES;
    }
  });

  // 12. User Profile State
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('lr_profile');
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  // 13. Saved Searches State
  const [savedSearches, setSavedSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lr_saved_searches');
      return saved ? JSON.parse(saved) : ['Chanderi Anarkali', 'Linen Blazer'];
    } catch {
      return ['Chanderi Anarkali', 'Linen Blazer'];
    }
  });

  // 14. Accessibility Settings State
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem('lr_accessibility');
      return saved
        ? JSON.parse(saved)
        : { reducedMotion: false, highContrast: false, fontSize: 'normal' };
    } catch {
      return { reducedMotion: false, highContrast: false, fontSize: 'normal' };
    }
  });

  // 15. Privacy Settings State
  const [privacy, setPrivacy] = useState<PrivacySettings>(() => {
    try {
      const saved = localStorage.getItem('lr_privacy');
      return saved ? JSON.parse(saved) : { publicPlaylists: true, allowShareTracking: true };
    } catch {
      return { publicPlaylists: true, allowShareTracking: true };
    }
  });

  // 16. Notification Settings State
  const [notifications, setNotifications] = useState<NotificationSettings>(() => {
    try {
      const saved = localStorage.getItem('lr_notifications');
      return saved
        ? JSON.parse(saved)
        : { promoAlerts: true, orderUpdates: true, stylistPicks: true };
    } catch {
      return { promoAlerts: true, orderUpdates: true, stylistPicks: true };
    }
  });

  // UI States
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent: number } | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  // LocalStorage Synchronization
  useEffect(() => {
    localStorage.setItem('lr_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('lr_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('lr_compare', JSON.stringify(comparisonIds));
  }, [comparisonIds]);

  useEffect(() => {
    localStorage.setItem('lr_recent_views', JSON.stringify(recentlyViewedIds));
  }, [recentlyViewedIds]);

  useEffect(() => {
    localStorage.setItem('lr_playlists', JSON.stringify(playlists));
  }, [playlists]);

  useEffect(() => {
    localStorage.setItem('lr_fashion_dna', JSON.stringify(fashionDNA));
  }, [fashionDNA]);

  useEffect(() => {
    localStorage.setItem('lr_wardrobe', JSON.stringify(wardrobe));
  }, [wardrobe]);

  useEffect(() => {
    localStorage.setItem('lr_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('lr_addresses', JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem('lr_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('lr_saved_searches', JSON.stringify(savedSearches));
  }, [savedSearches]);

  useEffect(() => {
    localStorage.setItem('lr_accessibility', JSON.stringify(accessibility));
  }, [accessibility]);

  useEffect(() => {
    localStorage.setItem('lr_privacy', JSON.stringify(privacy));
  }, [privacy]);

  useEffect(() => {
    localStorage.setItem('lr_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Analytics Event Logger
  const trackEvent = (name: string, payload?: Record<string, any>) => {
    const event: AnalyticsEvent = {
      name,
      timestamp: new Date().toISOString(),
      payload
    };
    if (import.meta.env.DEV) {
      console.log(`[LimeRoad Analytics] ${name}`, payload);
    }
  };

  // Toast System
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Product Helper
  const getProductById = (id: string) => products.find((p) => p.id === id);

  // Cart Operations
  const addToCart = (product: Product, size?: string, color?: string, quantity: number = 1) => {
    const selectedSize = size || product.sizes[0] || 'Free Size';
    const selectedColor = color || product.colors[0]?.name || 'Standard';
    const cartItemId = `${product.id}-${selectedSize}-${selectedColor}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          product,
          selectedSize,
          selectedColor,
          quantity
        }
      ];
    });

    trackEvent('add_to_cart', { productId: product.id, price: product.price, size: selectedSize });
    showToast(`Added "${product.name.slice(0, 32)}..." to your bag`, 'success');
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Item removed from shopping bag', 'info');
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const updateCartSize = (cartItemId: string, newSize: string) => {
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, selectedSize: newSize } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryCharge = cartSubtotal >= 1499 || cartSubtotal === 0 ? 0 : 99;

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'LIMEFIRST' || clean === 'VMART10') {
      setAppliedCoupon({ code: clean, discountPercent: 10 });
      showToast(`Coupon ${clean} applied! You saved 10%`, 'success');
      return { success: true, message: 'Coupon applied successfully!' };
    } else if (clean === 'FASHION20' || clean === 'SHASHANK20') {
      setAppliedCoupon({ code: clean, discountPercent: 20 });
      showToast(`VIP Promo ${clean} applied! You saved 20%`, 'success');
      return { success: true, message: 'VIP Promo applied successfully!' };
    }
    showToast('Invalid coupon code. Try LIMEFIRST or FASHION20', 'error');
    return { success: false, message: 'Invalid or expired coupon' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  };

  const discountAmount = appliedCoupon
    ? Math.round((cartSubtotal * appliedCoupon.discountPercent) / 100)
    : 0;

  const finalTotal = Math.max(0, cartSubtotal - discountAmount + deliveryCharge);

  // Wishlist Operations
  const toggleWishlist = (productId: string) => {
    const exists = wishlist.includes(productId);
    if (exists) {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      trackEvent('remove_from_wishlist', { productId });
      showToast('Removed from saved items', 'info');
    } else {
      setWishlist((prev) => [...prev, productId]);
      trackEvent('add_to_wishlist', { productId });
      showToast('Saved to your Wishlist ❤️', 'success');
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Playlists Operations
  const createPlaylist = (title: string, description: string, coverImage?: string, isPublic = true) => {
    const id = `pl-user-${Date.now()}`;
    const newPlaylist: FashionPlaylist = {
      id,
      title,
      description,
      coverImage: coverImage || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
      creator: {
        name: profile.name,
        handle: 'curator_shashank',
        avatar: profile.avatar,
        isVerified: true
      },
      productIds: [],
      isPublic,
      likesCount: 1,
      createdAt: new Date().toISOString().split('T')[0],
      tags: ['Personal Edit']
    };
    setPlaylists((prev) => [newPlaylist, ...prev]);
    trackEvent('create_playlist', { playlistId: id, title });
    showToast(`Playlist "${title}" created!`, 'success');
    return id;
  };

  const deletePlaylist = (playlistId: string) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== playlistId));
    showToast('Playlist deleted', 'info');
  };

  const addProductToPlaylist = (playlistId: string, productId: string) => {
    setPlaylists((prev) =>
      prev.map((p) => {
        if (p.id === playlistId) {
          if (p.productIds.includes(productId)) {
            showToast('Product already in this playlist', 'info');
            return p;
          }
          showToast(`Added to playlist "${p.title}"`, 'success');
          return { ...p, productIds: [...p.productIds, productId] };
        }
        return p;
      })
    );
  };

  const removeProductFromPlaylist = (playlistId: string, productId: string) => {
    setPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId
          ? { ...p, productIds: p.productIds.filter((id) => id !== productId) }
          : p
      )
    );
    showToast('Item removed from playlist', 'info');
  };

  const togglePlaylistLike = (playlistId: string) => {
    setPlaylists((prev) =>
      prev.map((p) => (p.id === playlistId ? { ...p, likesCount: p.likesCount + 1 } : p))
    );
    showToast('Liked playlist! Added to community buzz', 'success');
  };

  // Fashion DNA Operations
  const saveFashionDNA = (dnaUpdate: Partial<FashionDNA>) => {
    setFashionDNA((prev) => ({ ...prev, ...dnaUpdate, isCompleted: true }));
    showToast('Fashion DNA updated! Recommendations refreshed', 'success');
  };

  // Wardrobe Operations
  const addToWardrobe = (itemData: Omit<WardrobeItem, 'id' | 'dateAdded'>) => {
    const newItem: WardrobeItem = {
      ...itemData,
      id: `wb-item-${Date.now()}`,
      dateAdded: new Date().toISOString().split('T')[0]
    };
    setWardrobe((prev) => [newItem, ...prev]);
    showToast(`Added "${newItem.name}" to your Digital Wardrobe`, 'success');
  };

  const removeFromWardrobe = (id: string) => {
    setWardrobe((prev) => prev.filter((i) => i.id !== id));
    showToast('Item removed from wardrobe', 'info');
  };

  // Orders Operations
  const createOrder = (orderData: Omit<Order, 'id' | 'date' | 'timeline' | 'trackingNumber'>) => {
    const id = `LR-VM-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const newOrder: Order = {
      ...orderData,
      id,
      date: dateStr,
      trackingNumber: `DTDC-DEL-${Math.floor(1000000 + Math.random() * 9000000)}`,
      timeline: [
        { stage: 'placed', label: 'Order Placed', timestamp: 'Just now', done: true },
        { stage: 'confirmed', label: 'Confirmed by Seller', timestamp: 'Expected within 1 hr', done: true, current: true },
        { stage: 'packed', label: 'Packed & Dispatched', timestamp: 'Tomorrow', done: false },
        { stage: 'shipped', label: 'In Transit', timestamp: 'In 2 days', done: false },
        { stage: 'out_for_delivery', label: 'Out for Doorstep Delivery', timestamp: 'In 3 days', done: false },
        { stage: 'delivered', label: 'Delivered', timestamp: 'In 3 days', done: false }
      ]
    };
    setOrders((prev) => [newOrder, ...prev]);
    trackEvent('complete_demo_order', { orderId: id, total: orderData.total });
    return id;
  };

  const cancelOrder = (orderId: string, reason?: string) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: 'cancelled' } : ord))
    );
    showToast(`Order #${orderId} has been cancelled`, 'info');
  };

  const requestReturn = (orderId: string, reason: string) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? { ...ord, returnStatus: 'requested', returnReason: reason }
          : ord
      )
    );
    showToast(`Return request initiated for Order #${orderId}`, 'success');
  };

  // Address Operations
  const addAddress = (addrData: Omit<UserAddress, 'id'>) => {
    const newAddr: UserAddress = {
      ...addrData,
      id: `addr-${Date.now()}`
    };
    if (newAddr.isDefault) {
      setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: false })).concat(newAddr));
    } else {
      setAddresses((prev) => [...prev, newAddr]);
    }
    showToast('New delivery address saved', 'success');
  };

  const editAddress = (id: string, addrData: Partial<UserAddress>) => {
    setAddresses((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...addrData } : a))
    );
    showToast('Address updated', 'success');
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast('Address removed', 'info');
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
    showToast('Default address updated', 'success');
  };

  const updateProfile = (profileData: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...profileData }));
    showToast('Profile information saved', 'success');
  };

  // Saved Searches
  const saveSearchQuery = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setSavedSearches((prev) => {
      if (prev.includes(trimmed)) return prev;
      showToast(`Saved search "${trimmed}" to your quick list`, 'success');
      return [trimmed, ...prev].slice(0, 8);
    });
  };

  const removeSavedSearch = (query: string) => {
    setSavedSearches((prev) => prev.filter((q) => q !== query));
    showToast('Search query removed', 'info');
  };

  // Accessibility & Privacy & Notifications
  const updateAccessibility = (settings: Partial<AccessibilitySettings>) => {
    setAccessibility((prev) => ({ ...prev, ...settings }));
    showToast('Accessibility preferences updated', 'success');
  };

  const updatePrivacy = (settings: Partial<PrivacySettings>) => {
    setPrivacy((prev) => ({ ...prev, ...settings }));
    showToast('Privacy preferences updated', 'success');
  };

  const updateNotifications = (settings: Partial<NotificationSettings>) => {
    setNotifications((prev) => ({ ...prev, ...settings }));
    showToast('Notification settings saved', 'success');
  };

  // Safe Demo Reset
  const resetDemoData = () => {
    localStorage.clear();
    setCart([]);
    setWishlist(['lr-eth-01', 'lr-wst-01']);
    setComparisonIds([]);
    setRecentlyViewedIds(['lr-eth-01', 'lr-wst-01', 'lr-men-01']);
    setPriceHideEnabledState(false);
    setRevealedProductIds([]);
    setPlaylists(INITIAL_PLAYLISTS);
    setFashionDNA(DEFAULT_FASHION_DNA);
    setWardrobe(INITIAL_WARDROBE);
    setOrders(INITIAL_ORDERS);
    setAddresses(INITIAL_ADDRESSES);
    setProfile(DEFAULT_PROFILE);
    setSavedSearches(['Chanderi Anarkali', 'Linen Blazer']);
    setAppliedCoupon(null);
    setThemeModeState('system');
    showToast('Prototype state restored to clean demo defaults', 'info');
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        getProductById,
        themeMode,
        effectiveTheme,
        setThemeMode,
        priceHideEnabled,
        setPriceHideEnabled,
        revealedProductIds,
        togglePriceReveal,
        isProductPriceHidden,
        budgetFilter,
        setBudgetFilter,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        updateCartSize,
        clearCart,
        cartCount,
        cartSubtotal,
        deliveryCharge,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        discountAmount,
        finalTotal,
        wishlist,
        toggleWishlist,
        isInWishlist,
        comparisonIds,
        addToComparison,
        removeFromComparison,
        clearComparison,
        isCompared,
        recentlyViewedIds,
        addRecentlyViewed,
        clearRecentlyViewed,
        playlists,
        createPlaylist,
        deletePlaylist,
        addProductToPlaylist,
        removeProductFromPlaylist,
        togglePlaylistLike,
        fashionDNA,
        saveFashionDNA,
        isFashionDNAModalOpen,
        setIsFashionDNAModalOpen,
        wardrobe,
        addToWardrobe,
        removeFromWardrobe,
        orders,
        createOrder,
        cancelOrder,
        requestReturn,
        addresses,
        addAddress,
        editAddress,
        updateAddress: (addr: UserAddress) => editAddress(addr.id, addr),
        deleteAddress,
        setDefaultAddress,
        profile,
        userProfile: profile,
        updateProfile,
        updateUserProfile: updateProfile,
        savedSearches,
        saveSearchQuery,
        removeSavedSearch,
        accessibility,
        updateAccessibility,
        privacy,
        updatePrivacy,
        notifications,
        updateNotifications,
        trackEvent,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        quickViewProduct,
        setQuickViewProduct,
        toasts,
        showToast,
        dismissToast,
        resetDemoData,
        resetAllState: resetDemoData
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
