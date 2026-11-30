import { FAQItem, Order, UserAddress, UserProfile } from '../types';
import { PRODUCTS } from './products';

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-01',
    category: 'Orders',
    question: 'How do I track my LimeRoad order status?',
    answer: 'You can track all active orders directly in your Account under "My Orders". Each order features a real-time status timeline tracking every stage from Confirmation and Packing to Out-for-Delivery.'
  },
  {
    id: 'faq-02',
    category: 'Delivery',
    question: 'What are the delivery timelines and shipping charges?',
    answer: 'Standard Express delivery takes 2–3 business days across Indian metros and Tier-II cities. Shipping is completely FREE on orders of ₹1,499 and above. For orders below ₹1,499, a flat ₹99 fee applies.'
  },
  {
    id: 'faq-03',
    category: 'Returns',
    question: 'What is LimeRoad’s return and exchange policy?',
    answer: 'We provide a hassle-free 7-day doorstep return and size exchange guarantee. Garments must be unworn with original tags attached. You can initiate a return or exchange in 1 click from your Order Details page.'
  },
  {
    id: 'faq-04',
    category: 'Payments',
    question: 'Which payment methods are accepted?',
    answer: 'We accept all major Indian payment gateways: UPI (Google Pay, PhonePe, Paytm, BHIM), Credit/Debit cards (Visa, MasterCard, RuPay), NetBanking, and Cash on Delivery (COD).'
  },
  {
    id: 'faq-05',
    category: 'V-Mart',
    question: 'How does V-Mart Store Click & Collect work?',
    answer: 'Choose "V-Mart Store Click & Collect" during checkout to pick up your styled order at your nearest V-Mart store counter on the same day. Simply show your Order ID and photo verification.'
  },
  {
    id: 'faq-06',
    category: 'Sizes',
    question: 'How do I know which size will fit me best?',
    answer: 'Every product page includes our interactive "Size & Fit Assistant" along with the "Real Fit Customer Gallery", where you can view photos of real shoppers with your exact height and body profile wearing the garment.'
  },
  {
    id: 'faq-07',
    category: 'Playlists',
    question: 'What is a Fashion Playlist (Scrapbook 2.0)?',
    answer: 'Fashion Playlists are the modern evolution of LimeRoad’s historic Scrapbook tool. They allow you to curate multi-piece outfits, share them with friends via WhatsApp or Instagram story format, or purchase the entire coordinated look in one click.'
  }
];

export const INITIAL_ADDRESSES: UserAddress[] = [
  {
    id: 'addr-01',
    fullName: 'Shashank Shekhar',
    phone: '9876543210',
    streetAddress: '42, Regal Building, Inner Circle, Connaught Place',
    city: 'New Delhi',
    state: 'Delhi',
    pinCode: '110001',
    isDefault: true,
    type: 'home'
  },
  {
    id: 'addr-02',
    fullName: 'Shashank Shekhar',
    phone: '9876543210',
    streetAddress: 'Plot 18, Block B, Film City, Sector 16A',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pinCode: '201301',
    isDefault: false,
    type: 'work'
  }
];

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Shashank Shekhar',
  email: 'shashank.concept@limeroad-design.dev',
  phone: '9876543210',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  memberSince: 'October 2026'
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'LR-VM-984210',
    date: '2026-11-26',
    items: [
      {
        id: 'lr-eth-01-M-Sage Green',
        product: PRODUCTS[0],
        selectedSize: 'M',
        selectedColor: 'Sage Green',
        quantity: 1
      },
      {
        id: 'lr-acc-02-One Size-Kundan Gold & Pearls',
        product: PRODUCTS[8],
        selectedSize: 'One Size',
        selectedColor: 'Kundan Gold',
        quantity: 1
      }
    ],
    subtotal: 2998,
    discount: 300,
    deliveryCharge: 0,
    total: 2698,
    status: 'shipped',
    deliveryMode: 'home',
    deliveryAddress: INITIAL_ADDRESSES[0],
    paymentMethod: 'UPI (Google Pay)',
    trackingNumber: 'DTDC-DEL-8849102',
    estimatedDelivery: 'Tomorrow, by 7:00 PM',
    timeline: [
      { stage: 'placed', label: 'Order Placed', timestamp: '26 Nov, 02:30 PM', done: true },
      { stage: 'confirmed', label: 'Confirmed by Seller', timestamp: '26 Nov, 03:15 PM', done: true },
      { stage: 'packed', label: 'Quality Checked & Packed', timestamp: '27 Nov, 10:00 AM', done: true },
      { stage: 'shipped', label: 'In Transit via DTDC Express', timestamp: '28 Nov, 08:45 AM', done: true, current: true },
      { stage: 'out_for_delivery', label: 'Out for Doorstep Delivery', timestamp: 'Expected 1 Dec', done: false },
      { stage: 'delivered', label: 'Delivered', timestamp: 'Expected 1 Dec', done: false }
    ],
    returnStatus: 'none'
  },
  {
    id: 'LR-VM-771249',
    date: '2026-11-15',
    items: [
      {
        id: 'lr-wst-01-S-Almond Beige',
        product: PRODUCTS[2],
        selectedSize: 'S',
        selectedColor: 'Almond Beige',
        quantity: 1
      }
    ],
    subtotal: 2499,
    discount: 0,
    deliveryCharge: 0,
    total: 2499,
    status: 'delivered',
    deliveryMode: 'home',
    deliveryAddress: INITIAL_ADDRESSES[0],
    paymentMethod: 'Credit Card',
    trackingNumber: 'BLUEDART-883192',
    estimatedDelivery: '18 Nov 2026',
    timeline: [
      { stage: 'placed', label: 'Order Placed', timestamp: '15 Nov, 11:20 AM', done: true },
      { stage: 'confirmed', label: 'Confirmed by Seller', timestamp: '15 Nov, 12:00 PM', done: true },
      { stage: 'packed', label: 'Packed & Dispatched', timestamp: '16 Nov, 09:30 AM', done: true },
      { stage: 'shipped', label: 'Arrived at City Hub', timestamp: '17 Nov, 04:00 PM', done: true },
      { stage: 'out_for_delivery', label: 'Out for Delivery', timestamp: '18 Nov, 09:15 AM', done: true },
      { stage: 'delivered', label: 'Delivered to Customer', timestamp: '18 Nov, 01:45 PM', done: true }
    ],
    returnStatus: 'none'
  }
];
