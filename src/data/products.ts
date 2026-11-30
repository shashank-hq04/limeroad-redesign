import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'lr-eth-01',
    name: 'Chanderi Silk Floral Anarkali Set with Organza Dupatta',
    brand: 'Gulmohar Jaipur',
    category: 'ethnic',
    subcategory: 'Anarkali Suits',
    price: 2199,
    originalPrice: 4399,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Sage Green', hex: '#84A98C' },
      { name: 'Dusty Rose', hex: '#D4A373' },
      { name: 'Ivory Cream', hex: '#FDFBF7' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    pattern: 'Hand Block Floral',
    material: 'Pure Chanderi Silk with Cotton Mulmul Lining',
    fit: 'Flared A-Line Kalidar',
    occasion: 'festive',
    rating: 4.8,
    reviewCount: 342,
    description: 'Bask in timeless Indian craftsmanship with this Chanderi Silk Anarkali set. Adorned with delicate gota patti handwork along the neckline and cuffs, accompanied by a featherlight printed organza dupatta.',
    tags: ['Festive', 'Wedding Guest', 'Silk', 'Bestseller'],
    inStock: true,
    isVMartExclusive: false,
    trendingScore: 98,
    stylePersona: ['Ethnic Modern', 'Festive Glam', 'Minimalist']
  },
  {
    id: 'lr-eth-02',
    name: 'Mirror-Work Georgette Tiered Sharara Suit',
    brand: 'Riwaaz by V-Mart',
    category: 'ethnic',
    subcategory: 'Sharara Sets',
    price: 1899,
    originalPrice: 3799,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1596783049970-2a819b165b53?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1596783049970-2a819b165b53?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Teal Peacock', hex: '#005F73' },
      { name: 'Marigold Yellow', hex: '#EE9B00' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    pattern: 'Foil Mirror Accents',
    material: 'Flowing Poly Georgette',
    fit: 'Fitted Peplum with Flared Sharara',
    occasion: 'party',
    rating: 4.6,
    reviewCount: 189,
    description: 'Designed in collaboration with V-Mart flagship stores, this festive tiered sharara combines traditional mirror embroidery with lightweight modern movement.',
    tags: ['V-Mart Exclusive', 'Sangeet Ready', 'Sharara'],
    inStock: true,
    isVMartExclusive: true,
    trendingScore: 94,
    stylePersona: ['Festive Glam', 'Ethnic Modern']
  },
  {
    id: 'lr-wst-01',
    name: 'Bespoke Linen-Blend Relaxed Trench Blazer',
    brand: 'Atelier Noir',
    category: 'women',
    subcategory: 'Blazers & Jackets',
    price: 2499,
    originalPrice: 4999,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Almond Beige', hex: '#E6D7C3' },
      { name: 'Midnight Charcoal', hex: '#1C1917' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    pattern: 'Solid Matte',
    material: '60% European Linen, 40% Viscose',
    fit: 'Tailored Relaxed Fit',
    occasion: 'work',
    rating: 4.9,
    reviewCount: 275,
    description: 'An architectural silhouette crafted for boardroom presence and Parisian cafe ease. Double-breasted tortoise buttons with fluid back vent.',
    tags: ['Workwear', 'Quiet Luxury', 'Linen', 'Trending'],
    inStock: true,
    isVMartExclusive: false,
    trendingScore: 97,
    stylePersona: ['Minimalist', 'Smart Casual']
  },
  {
    id: 'lr-wst-02',
    name: 'Smocked Bodice Tiered Cotton Poplin Maxi Dress',
    brand: 'Meadow & Sol',
    category: 'women',
    subcategory: 'Dresses',
    price: 1599,
    originalPrice: 3199,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Terracotta Rust', hex: '#C86D51' },
      { name: 'Sky Azure', hex: '#90E0EF' },
      { name: 'Olive Drab', hex: '#606C38' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    pattern: 'Ditsy Floral Sprig',
    material: '100% Breathable Organic Cotton Poplin',
    fit: 'Fitted Bodice, Flowy Tiered Skirt',
    occasion: 'casual',
    rating: 4.7,
    reviewCount: 420,
    description: 'A summer daydream manifested in pure breathable cotton. Features an elasticated smocked chest that accommodates all silhouettes with romantic puff sleeves.',
    tags: ['Vacation', 'Brunch', 'Cotton', 'Summer'],
    inStock: true,
    isVMartExclusive: false,
    trendingScore: 92,
    stylePersona: ['Minimalist', 'Contemporary']
  },
  {
    id: 'lr-men-01',
    name: 'Mandarin Collar Slub Cotton Casual Shirt',
    brand: 'V-Mart StreetCraft',
    category: 'men',
    subcategory: 'Casual Shirts',
    price: 999,
    originalPrice: 1999,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Indigo Washed', hex: '#2B4C7E' },
      { name: 'Olive Green', hex: '#588157' },
      { name: 'Natural Khaki', hex: '#DDB892' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    pattern: 'Textured Slub Weave',
    material: '100% Breathable Slub Cotton',
    fit: 'Slim Modern Fit',
    occasion: 'casual',
    rating: 4.5,
    reviewCount: 512,
    description: 'A staple of effortless urban dressing. Soft pre-washed slub cotton with minimalist wooden buttons and roll-up sleeve tabs.',
    tags: ['V-Mart Exclusive', 'Under 1000', 'College Ready'],
    inStock: true,
    isVMartExclusive: true,
    trendingScore: 96,
    stylePersona: ['Casual', 'Streetwear', 'Smart Casual']
  },
  {
    id: 'lr-men-02',
    name: 'Straight-Fit Pleated Linen-Tencel Trousers',
    brand: 'Kavalier & Co.',
    category: 'men',
    subcategory: 'Trousers',
    price: 1799,
    originalPrice: 3499,
    discountPercent: 49,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Sand Dune', hex: '#E2D4B7' },
      { name: 'Slate Gray', hex: '#4A5568' }
    ],
    sizes: ['30', '32', '34', '36'],
    pattern: 'Solid Fine Weave',
    material: '55% Linen, 45% Tencel Lyocell',
    fit: 'Single-Pleat Relaxed Straight',
    occasion: 'work',
    rating: 4.8,
    reviewCount: 167,
    description: 'Elevate your tailoring rotation. High-rise tailored waist with clean front pleats and concealed adjustable side adjusters.',
    tags: ['Old Money', 'Linen', 'Smart Casual'],
    inStock: true,
    isVMartExclusive: false,
    trendingScore: 91,
    stylePersona: ['Minimalist', 'Smart Casual']
  },
  {
    id: 'lr-men-03',
    name: 'Embroidered Raw Silk Kurta with Churidars',
    brand: 'Jharokha Heritage',
    category: 'men',
    subcategory: 'Ethnic Wear',
    price: 2799,
    originalPrice: 5599,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Royal Mustard', hex: '#DDA15E' },
      { name: 'Deep Wine', hex: '#581845' }
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    pattern: 'Zari Thread Border Work',
    material: 'Art Raw Silk with Cotton Voile Inner',
    fit: 'Straight Regular Fit',
    occasion: 'festive',
    rating: 4.9,
    reviewCount: 230,
    description: 'Command the festive room in rich jewel-toned silk, highlighted by precise resham embroidery across the placket and cuffs.',
    tags: ['Diwali Special', 'Groom Squad', 'Silk'],
    inStock: true,
    isVMartExclusive: false,
    trendingScore: 95,
    stylePersona: ['Ethnic Modern', 'Festive Glam']
  },
  {
    id: 'lr-acc-01',
    name: 'Handcrafted Vegan Leather Crescent Shoulder Bag',
    brand: 'Verre Studio',
    category: 'accessories',
    subcategory: 'Bags & Totes',
    price: 1399,
    originalPrice: 2799,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Espresso Tan', hex: '#78350F' },
      { name: 'Obsidian Black', hex: '#18181B' }
    ],
    sizes: ['One Size'],
    pattern: 'Smooth Grain Textured',
    material: 'Premium Scratch-Resistant Microfiber Vegan Leather',
    fit: 'Underarm Ergonomic Curve',
    occasion: 'casual',
    rating: 4.7,
    reviewCount: 388,
    description: 'The viral 90s silhouette reborn. Gold-brushed metal zipper, modular adjustable strap, and roomy satin-lined interior.',
    tags: ['Trending Bag', 'Vegan', 'Everyday Essential'],
    inStock: true,
    isVMartExclusive: false,
    trendingScore: 99,
    stylePersona: ['Minimalist', 'Contemporary', 'Streetwear']
  },
  {
    id: 'lr-acc-02',
    name: 'Antique Gold Kundan Chandbali Earrings',
    brand: 'Zaveri by LimeRoad',
    category: 'accessories',
    subcategory: 'Jewellery',
    price: 799,
    originalPrice: 1999,
    discountPercent: 60,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Kundan Gold & Pearls', hex: '#D4AF37' }
    ],
    sizes: ['One Size'],
    pattern: 'Floral Filigree with Pearl Drops',
    material: 'Brass Alloy with 18k Matte Micron Plating',
    fit: 'Post Back Closure',
    occasion: 'wedding',
    rating: 4.8,
    reviewCount: 640,
    description: 'Turn heads with timeless Rajasthani Kundan artistry. Intricate meenakari enameling on the reverse side with clustered seed pearls.',
    tags: ['Wedding', 'Festive', 'Under 1000'],
    inStock: true,
    isVMartExclusive: true,
    trendingScore: 93,
    stylePersona: ['Ethnic Modern', 'Festive Glam']
  },
  {
    id: 'lr-foot-01',
    name: 'Hand-Embroidered Velvet Mojaris / Juttis',
    brand: 'Amritsar Loom',
    category: 'footwear',
    subcategory: 'Ethnic Footwear',
    price: 1199,
    originalPrice: 2399,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Emerald Velvet', hex: '#064E3B' },
      { name: 'Crimson Velvet', hex: '#991B1B' }
    ],
    sizes: ['36', '37', '38', '39', '40', '41'],
    pattern: 'Dabka & Zardozi Handwork',
    material: 'Genuine Soft Leather Sole with Padded Velvet Upper',
    fit: 'Double Foam Cushioned Insole (Bite-Free)',
    occasion: 'wedding',
    rating: 4.6,
    reviewCount: 310,
    description: 'Authentic Punjabi jutti craftsmanship engineered with modern double memory-foam padding to guarantee zero shoe bites across marathon wedding celebrations.',
    tags: ['Bite Free', 'Wedding Footwear', 'Handcrafted'],
    inStock: true,
    isVMartExclusive: false,
    trendingScore: 89,
    stylePersona: ['Ethnic Modern', 'Festive Glam']
  },
  {
    id: 'lr-wst-03',
    name: 'Oversized Boxy Knit Ribbed Cardigan',
    brand: 'V-Mart Knitwear Lab',
    category: 'western',
    subcategory: 'Winter & Sweaters',
    price: 1299,
    originalPrice: 2599,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Oatmeal Heather', hex: '#D6CEBE' },
      { name: 'Matcha Green', hex: '#A3B18A' }
    ],
    sizes: ['Free Size (S-XL)'],
    pattern: 'Chunky English Rib Knit',
    material: 'Soft Acrylic & Cotton Blend',
    fit: 'Slouchy Dropped Shoulder',
    occasion: 'college',
    rating: 4.8,
    reviewCount: 450,
    description: 'The quintessential layer for chilly mornings and library study sessions. Big horn-style buttons with deep patch pockets.',
    tags: ['Cozy Core', 'V-Mart Exclusive', 'Under 1500'],
    inStock: true,
    isVMartExclusive: true,
    trendingScore: 97,
    stylePersona: ['Minimalist', 'Casual', 'Streetwear']
  },
  {
    id: 'lr-eth-03',
    name: 'Handloom Cotton Mulmul Saree with Contrast Blouse',
    brand: 'Bengal Weaves',
    category: 'ethnic',
    subcategory: 'Sarees',
    price: 1699,
    originalPrice: 3399,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1610030469668-93510cb67655?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1610030469668-93510cb67655?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Indigo Jamdani', hex: '#1E3A8A' },
      { name: 'Sunset Ochre', hex: '#D97706' }
    ],
    sizes: ['5.5m + 0.8m Blouse Piece'],
    pattern: 'Woven Geometric Pallu',
    material: '100s Count Superfine Mulmul Cotton',
    fit: 'Fluid Soft Drape',
    occasion: 'festive',
    rating: 4.9,
    reviewCount: 520,
    description: 'Feels like second skin. Spun from breathable high-count Bengal cotton that drapes like liquid poetry, ideal for sweltering summer ceremonies or casual artistic flair.',
    tags: ['Handloom', 'Saree Love', 'Pure Cotton'],
    inStock: true,
    isVMartExclusive: false,
    trendingScore: 96,
    stylePersona: ['Ethnic Modern', 'Minimalist']
  },
  {
    id: 'lr-men-04',
    name: 'Heavyweight French Terry Oversized Graphic Hoodie',
    brand: 'District 93',
    category: 'men',
    subcategory: 'Streetwear',
    price: 1499,
    originalPrice: 2999,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Washed Charcoal', hex: '#27272A' },
      { name: 'Bone White', hex: '#F4F4F5' }
    ],
    sizes: ['M', 'L', 'XL'],
    pattern: 'Puff Print Typography',
    material: '380 GSM 100% Combed Cotton Terry',
    fit: 'Drop-Shoulder Boxy Silhouette',
    occasion: 'college',
    rating: 4.7,
    reviewCount: 390,
    description: 'Premium heavyweight streetwear hoodie engineered with double-lined hood that stands tall, ribbed side gussets, and soft brushed interior.',
    tags: ['Streetwear', 'Graphic Hoodie', '380 GSM'],
    inStock: true,
    isVMartExclusive: false,
    trendingScore: 94,
    stylePersona: ['Streetwear', 'Casual']
  },
  {
    id: 'lr-wst-04',
    name: 'Satin Bias-Cut Midi Slip Skirt in Champagne',
    brand: 'Studio Drape',
    category: 'western',
    subcategory: 'Skirts',
    price: 1349,
    originalPrice: 2699,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Champagne Gold', hex: '#F5E6CA' },
      { name: 'Olive Green', hex: '#588157' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    pattern: 'Liquid Sheen Satin',
    material: 'Heavyweight Viscose Satin',
    fit: 'Bias Cut with Elasticated Waistband',
    occasion: 'party',
    rating: 4.8,
    reviewCount: 290,
    description: 'The hardest working piece in any capsule wardrobe. Skims hips smoothly without clinging. Dress it down with an oversized tee or dress it up with heels.',
    tags: ['Capsule Wardrobe', 'Satin', 'Date Night'],
    inStock: true,
    isVMartExclusive: false,
    trendingScore: 92,
    stylePersona: ['Minimalist', 'Contemporary', 'Smart Casual']
  },
  {
    id: 'lr-foot-02',
    name: 'Minimalist Chunky White Leather Platform Sneakers',
    brand: 'V-Mart NeoUrban',
    category: 'footwear',
    subcategory: 'Sneakers',
    price: 1499,
    originalPrice: 2999,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Chalk White', hex: '#FAFAFA' }
    ],
    sizes: ['38', '39', '40', '41', '42', '43'],
    pattern: 'Monochrome Clean Lines',
    material: 'Breathable Eco Vegan Leather with Vulcanized Rubber Sole',
    fit: 'Ergonomic Arch Support',
    occasion: 'college',
    rating: 4.6,
    reviewCount: 780,
    description: 'An all-day walking sneaker that pairs seamlessly with denim, oversized suits, or flirty summer dresses. Extra soft collar eliminates heel friction.',
    tags: ['Everyday Sneaker', 'V-Mart Exclusive', 'Best Seller'],
    inStock: true,
    isVMartExclusive: true,
    trendingScore: 98,
    stylePersona: ['Streetwear', 'Casual', 'Minimalist']
  },
  {
    id: 'lr-wst-05',
    name: 'Wide-Leg High-Waist Vintage Washed Denim Jeans',
    brand: 'V-Mart Denim Co.',
    category: 'women',
    subcategory: 'Jeans & Denims',
    price: 1299,
    originalPrice: 2599,
    discountPercent: 50,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [
      { name: 'Vintage Light Indigo', hex: '#779ECB' },
      { name: 'Washed Charcoal', hex: '#374151' }
    ],
    sizes: ['26', '28', '30', '32', '34'],
    pattern: 'Stone Washed Clean',
    material: '99% Cotton, 1% Comfort Stretch Elastane',
    fit: 'High-Rise Relaxed Wide Leg',
    occasion: 'college',
    rating: 4.7,
    reviewCount: 610,
    description: 'Retro 90s aesthetic cut with modern comfort stretch. Elongates legs effortlessly while staying ultra-soft against the skin throughout 12-hour days.',
    tags: ['Wide Leg', 'Vintage Denim', 'V-Mart Exclusive'],
    inStock: true,
    isVMartExclusive: true,
    trendingScore: 95,
    stylePersona: ['Streetwear', 'Casual']
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All Collection', count: 16 },
  { id: 'ethnic', name: 'Ethnic Wear', count: 4, icon: 'Sparkles' },
  { id: 'women', name: 'Western Women', count: 4, icon: 'Shirt' },
  { id: 'men', name: 'Men Fashion', count: 4, icon: 'User' },
  { id: 'footwear', name: 'Footwear', count: 2, icon: 'Footprints' },
  { id: 'accessories', name: 'Bags & Jewellery', count: 2, icon: 'Gem' },
];
