export type ThemeMode = 'system' | 'light' | 'dark';
export type EffectiveTheme = 'light' | 'dark';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'women' | 'men' | 'ethnic' | 'western' | 'accessories' | 'footwear';
  subcategory: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  image: string;
  gallery: string[];
  colors: ProductColor[];
  sizes: string[];
  pattern: string;
  material: string;
  fit: string;
  occasion: 'casual' | 'party' | 'wedding' | 'work' | 'festive' | 'college';
  rating: number;
  reviewCount: number;
  description: string;
  tags: string[];
  inStock: boolean;
  isVMartExclusive?: boolean;
  trendingScore: number;
  stylePersona: string[];
}

export interface FashionPlaylist {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  creator: {
    name: string;
    handle: string;
    avatar: string;
    isVerified?: boolean;
    isStaffPick?: boolean;
  };
  productIds: string[];
  isPublic: boolean;
  likesCount: number;
  createdAt: string;
  tags: string[];
}

export interface Creator {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  coverImage: string;
  bio: string;
  styleAesthetic: string;
  followers: string;
  looksCount: number;
  featuredPlaylistIds: string[];
  curatedProductIds: string[];
}

export interface RealFitReview {
  id: string;
  productId: string;
  customerName: string;
  customerCity: string;
  height: string;
  sizePurchased: string;
  fitVerdict: 'True to Size' | 'Slightly Snug' | 'Relaxed Fit';
  reviewText: string;
  rating: number;
  image: string;
  date: string;
}

export interface StoreLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  pinCode: string;
  address: string;
  distance: string;
  phone: string;
  hours: string;
  hasRedCarpetHub: boolean;
  featuredPlaylistTitle: string;
}

export interface FashionDNA {
  selectedStyles: string[];
  favoriteColors: string[];
  preferredFits: string[];
  budgetRange: [number, number];
  occasions: string[];
  isCompleted: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface WardrobeItem {
  id: string;
  name: string;
  category: 'Tops' | 'Bottoms' | 'Ethnic' | 'Dresses' | 'Footwear' | 'Layers' | 'Accessories';
  image: string;
  color: string;
  brand: string;
  dateAdded: string;
  isFromLimeRoad: boolean;
}

export interface OutfitLook {
  id: string;
  title: string;
  heroCategory: string;
  heroProduct: Product;
  companionProducts: Product[];
  occasion: string;
  savingPercent: number;
}

export interface OrderTimelineStep {
  stage: string;
  label: string;
  timestamp: string;
  done: boolean;
  current?: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  status: 'placed' | 'confirmed' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';
  deliveryMode: 'home' | 'store';
  deliveryAddress: {
    fullName: string;
    phone: string;
    streetAddress: string;
    city: string;
    state: string;
    pinCode: string;
  };
  pickupStoreName?: string;
  paymentMethod: string;
  trackingNumber: string;
  estimatedDelivery: string;
  timeline: OrderTimelineStep[];
  returnStatus?: 'none' | 'requested' | 'approved' | 'completed';
  returnReason?: string;
}

export interface UserAddress {
  id: string;
  fullName: string;
  phone: string;
  streetAddress: string;
  city: string;
  state: string;
  pinCode: string;
  isDefault: boolean;
  type: 'home' | 'work' | 'other';
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  memberSince: string;
}

export interface FAQItem {
  id: string;
  category: 'Orders' | 'Delivery' | 'Returns' | 'Payments' | 'Sizes' | 'Playlists' | 'V-Mart';
  question: string;
  answer: string;
}

export interface AccessibilitySettings {
  reducedMotion: boolean;
  highContrast: boolean;
  fontSize: 'normal' | 'large';
}

export interface PrivacySettings {
  publicPlaylists: boolean;
  allowShareTracking: boolean;
}

export interface NotificationSettings {
  promoAlerts: boolean;
  orderUpdates: boolean;
  stylistPicks: boolean;
}

export interface AnalyticsEvent {
  name: string;
  timestamp: string;
  payload?: Record<string, any>;
}
