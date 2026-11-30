import { FashionPlaylist } from '../types';

export const INITIAL_PLAYLISTS: FashionPlaylist[] = [
  {
    id: 'pl-college-core',
    title: 'Campus Casuals: Effortless College Fits',
    description: 'No more morning wardrobe paralysis. Breathable cottons, relaxed wide-leg denims, and chunky walking sneakers that withstand 8-hour campus days.',
    coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    creator: {
      name: 'Riya Singhania',
      handle: 'riya_campusstyle',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      isVerified: true,
      isStaffPick: true
    },
    productIds: ['lr-men-01', 'lr-wst-05', 'lr-foot-02', 'lr-men-04', 'lr-wst-03'],
    isPublic: true,
    likesCount: 1420,
    createdAt: '2026-11-20',
    tags: ['College Ready', 'Under 1500', 'Streetwear']
  },
  {
    id: 'pl-wedding-guest',
    title: 'The Sangeet & Reception Edit: Regal Elegance',
    description: 'Jewel tones, shimmering gota patti, and artisanal Kundan earrings that look royal in candlelight without weighing you down on the dance floor.',
    coverImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80',
    creator: {
      name: 'Meera Sen',
      handle: 'meera_heritage',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      isVerified: true,
      isStaffPick: true
    },
    productIds: ['lr-eth-01', 'lr-acc-02', 'lr-foot-01', 'lr-eth-02', 'lr-men-03'],
    isPublic: true,
    likesCount: 2890,
    createdAt: '2026-11-18',
    tags: ['Wedding', 'Festive Glam', 'Silk']
  },
  {
    id: 'pl-quiet-luxury',
    title: 'Quiet Luxury Capsule: Monochromatic Neutrals',
    description: 'Clean architectural tailoring, flowing viscose satins, and French linen that whisper sophistication across client meetings and Sunday brunches.',
    coverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80',
    creator: {
      name: 'Ananya Rao',
      handle: 'ananya_minimal',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      isVerified: true,
      isStaffPick: false
    },
    productIds: ['lr-wst-01', 'lr-wst-04', 'lr-men-02', 'lr-acc-01'],
    isPublic: true,
    likesCount: 3105,
    createdAt: '2026-11-22',
    tags: ['Minimalist', 'Quiet Luxury', 'Workwear']
  },
  {
    id: 'pl-weekend-getaway',
    title: 'Sunset Escapes: Resort & Weekend Getaway',
    description: 'Breathable poplins and terracotta sunset palettes made for coastal breezes, hill-station cafes, and golden hour snapshots.',
    coverImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80',
    creator: {
      name: 'Kabir Varma',
      handle: 'kabirstyle',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      isVerified: true,
      isStaffPick: false
    },
    productIds: ['lr-wst-02', 'lr-men-01', 'lr-acc-01', 'lr-foot-02'],
    isPublic: true,
    likesCount: 940,
    createdAt: '2026-11-25',
    tags: ['Weekend Casual', 'Vacation', 'Comfort']
  }
];
