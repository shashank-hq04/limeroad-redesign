import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, FashionPlaylist, CartItem, WardrobeItem, FashionDNA } from '../types';
import { PRODUCTS } from '../data/products';
import { INITIAL_PLAYLISTS } from '../data/playlists';

interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface ShopContextType {
  // Products
  products: Product[];
  getProductById: (id: string) => Product | undefined;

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

  // Price Hide Feature
  priceHideEnabled: boolean;
  setPriceHideEnabled: (enabled: boolean) => void;
  revealedProductPrices: Record<string, boolean>;
  revealProductPrice: (productId: string) => void;
  budgetFilter: [number, number];
  setBudgetFilter: (range: [number, number]) => void;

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

  // UI States
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;

  // Reset demo
  resetDemoData: () => void;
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
  // Products
  const [products] = useState<Product[]>(PRODUCTS);

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('lr_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lr_wishlist');
      return saved ? JSON.parse(saved) : ['lr-eth-01', 'lr-wst-01'];
    } catch {
      return ['lr-eth-01', 'lr-wst-01'];
    }
  });

  // Price Hide Feature
  const [priceHideEnabled, setPriceHideEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('lr_price_hide') === 'true';
    } catch {
      return false;
    }
  });
  const [revealedProductPrices, setRevealedProductPrices] = useState<Record<string, boolean>>({});
  const [budgetFilter, setBudgetFilter] = useState<[number, number]>([500, 3500]);

  // Fashion Playlists
  const [playlists, setPlaylists] = useState<FashionPlaylist[]>(() => {
    try {
      const saved = localStorage.getItem('lr_playlists');
      return saved ? JSON.parse(saved) : INITIAL_PLAYLISTS;
    } catch {
      return INITIAL_PLAYLISTS;
    }
  });

  // Fashion DNA
  const [fashionDNA, setFashionDNA] = useState<FashionDNA>(() => {
    try {
      const saved = localStorage.getItem('lr_fashion_dna');
      return saved ? JSON.parse(saved) : DEFAULT_FASHION_DNA;
    } catch {
      return DEFAULT_FASHION_DNA;
    }
  });
  const [isFashionDNAModalOpen, setIsFashionDNAModalOpen] = useState(false);

  // Digital Wardrobe
  const [wardrobe, setWardrobe] = useState<WardrobeItem[]>(() => {
    try {
      const saved = localStorage.getItem('lr_wardrobe');
      return saved ? JSON.parse(saved) : INITIAL_WARDROBE;
    } catch {
      return INITIAL_WARDROBE;
    }
  });

  // Coupon
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent: number } | null>(null);

  // UI States
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  // LocalStorage Persistence
  useEffect(() => {
    localStorage.setItem('lr_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('lr_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('lr_price_hide', String(priceHideEnabled));
  }, [priceHideEnabled]);

  useEffect(() => {
    localStorage.setItem('lr_playlists', JSON.stringify(playlists));
  }, [playlists]);

  useEffect(() => {
    localStorage.setItem('lr_fashion_dna', JSON.stringify(fashionDNA));
  }, [fashionDNA]);

  useEffect(() => {
    localStorage.setItem('lr_wardrobe', JSON.stringify(wardrobe));
  }, [wardrobe]);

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
      showToast('Removed from saved items', 'info');
    } else {
      setWishlist((prev) => [...prev, productId]);
      showToast('Saved to your Wishlist ❤️', 'success');
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Price Hide Operations
  const revealProductPrice = (productId: string) => {
    setRevealedProductPrices((prev) => ({ ...prev, [productId]: true }));
  };

  // Fashion Playlist Operations
  const createPlaylist = (title: string, description: string, coverImage?: string, isPublic = true) => {
    const id = `pl-user-${Date.now()}`;
    const newPlaylist: FashionPlaylist = {
      id,
      title,
      description,
      coverImage: coverImage || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
      creator: {
        name: 'You (Curator)',
        handle: 'user_style',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        isVerified: true
      },
      productIds: [],
      isPublic,
      likesCount: 1,
      createdAt: new Date().toISOString().split('T')[0],
      tags: ['Personal Edit']
    };
    setPlaylists((prev) => [newPlaylist, ...prev]);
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

  // Digital Wardrobe Operations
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

  // Reset Demo State
  const resetDemoData = () => {
    localStorage.clear();
    setCart([]);
    setWishlist(['lr-eth-01', 'lr-wst-01']);
    setPriceHideEnabled(false);
    setRevealedProductPrices({});
    setPlaylists(INITIAL_PLAYLISTS);
    setFashionDNA(DEFAULT_FASHION_DNA);
    setWardrobe(INITIAL_WARDROBE);
    setAppliedCoupon(null);
    showToast('Prototype state restored to clean demo defaults', 'info');
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        getProductById,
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
        priceHideEnabled,
        setPriceHideEnabled,
        revealedProductPrices,
        revealProductPrice,
        budgetFilter,
        setBudgetFilter,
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
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        quickViewProduct,
        setQuickViewProduct,
        toasts,
        showToast,
        dismissToast,
        resetDemoData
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
