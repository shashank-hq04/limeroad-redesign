import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  Share2,
  Copy,
  Check,
  ShoppingBag,
  Sparkles,
  ArrowLeft,
  Trash2,
  Camera,
  Music2,
  X
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';

export const PlaylistDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    playlists,
    getProductById,
    addToCart,
    togglePlaylistLike,
    removeProductFromPlaylist,
    showToast
  } = useShop();

  const playlist = playlists.find((p) => p.id === id);

  const [copiedLink, setCopiedLink] = useState(false);
  const [showStoryModal, setShowStoryModal] = useState(false);

  if (!playlist) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-zinc-900">Playlist Not Found</h2>
        <p className="text-xs text-zinc-500">The fashion playlist could not be retrieved.</p>
        <Link
          to="/playlists"
          className="inline-block px-5 py-2.5 rounded-xl bg-zinc-900 text-white font-semibold text-xs"
        >
          Browse All Playlists
        </Link>
      </div>
    );
  }

  const playlistProducts = playlist.productIds
    .map((pid) => getProductById(pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const totalBundlePrice = playlistProducts.reduce((sum, item) => sum + item.price, 0);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      showToast('Playlist link copied to clipboard!', 'success');
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleWhatsAppShare = () => {
    const text = `Check out this styled LimeRoad Fashion Playlist: "${playlist.title}" by ${playlist.creator.name}!\n${window.location.href}`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleShopEntirePlaylist = () => {
    playlistProducts.forEach((p) => addToCart(p));
    showToast(`Added all ${playlistProducts.length} playlist items to your shopping bag!`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Back button */}
      <div>
        <Link
          to="/playlists"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Playlists</span>
        </Link>
      </div>

      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-zinc-900 text-white border border-zinc-800 shadow-xl flex flex-col md:flex-row">
        {/* Cover Photo */}
        <div className="w-full md:w-5/12 aspect-16/10 md:aspect-auto relative overflow-hidden bg-zinc-950">
          <img
            src={playlist.coverImage}
            alt={playlist.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t md:bg-linear-to-r from-zinc-950/80 via-transparent to-transparent" />
        </div>

        {/* Hero Metadata */}
        <div className="w-full md:w-7/12 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                Fashion Playlist
              </span>
              {playlist.tags.map((t) => (
                <span key={t} className="text-zinc-400 text-xs font-medium">
                  • {t}
                </span>
              ))}
            </div>

            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white leading-tight">
              {playlist.title}
            </h1>

            <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
              {playlist.description}
            </p>

            {/* Creator Card */}
            <div className="flex items-center gap-3 pt-2">
              <img
                src={playlist.creator.avatar}
                alt={playlist.creator.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500"
              />
              <div>
                <h4 className="font-bold text-xs text-white">{playlist.creator.name}</h4>
                <p className="text-[11px] text-zinc-400">
                  @{playlist.creator.handle} • Published {playlist.createdAt}
                </p>
              </div>
            </div>
          </div>

          {/* Social Share & Action Bar */}
          <div className="pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => togglePlaylistLike(playlist.id)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold transition-colors border border-zinc-700"
              >
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                <span>{playlist.likesCount}</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs font-medium transition-colors border border-zinc-700"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
              </button>

              <button
                onClick={handleWhatsAppShare}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors shadow-xs"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>

              <button
                onClick={() => setShowStoryModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-semibold transition-colors shadow-xs"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>IG Story Card</span>
              </button>
            </div>

            {/* 1-Click Shop Playlist */}
            {playlistProducts.length > 0 && (
              <button
                onClick={handleShopEntirePlaylist}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs flex items-center gap-2 transition-all shadow-md shadow-emerald-500/20"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Entire Look (₹{totalBundlePrice})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Styled Items in Playlist */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <div>
            <h2 className="text-xl font-serif font-bold text-zinc-900 dark:text-white">
              Styled Coordinates in This Playlist ({playlistProducts.length})
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Each piece complements the complete editorial look.</p>
          </div>

          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            Total Look Cost: <strong className="text-zinc-900 dark:text-white font-bold">₹{totalBundlePrice}</strong>
          </div>
        </div>

        {playlistProducts.length === 0 ? (
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-12 text-center space-y-3">
            <Music2 className="w-8 h-8 text-zinc-400 mx-auto" />
            <h3 className="font-bold text-zinc-800 dark:text-zinc-200 text-sm">This playlist has no items yet</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Browse our catalog and use the "Add to Playlist" button to curate pieces here.
            </p>
            <Link
              to="/women"
              className="inline-block px-4 py-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold"
            >
              Discover Pieces
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {playlistProducts.map((product) => (
              <div key={product.id} className="relative group/item">
                <ProductCard product={product} />
                {playlist.creator.handle === 'user_style' && (
                  <button
                    onClick={() => removeProductFromPlaylist(playlist.id, product.id)}
                    className="absolute top-2 right-12 z-20 w-8 h-8 rounded-full bg-white text-zinc-600 hover:text-rose-600 shadow-md flex items-center justify-center opacity-0 group-hover/item:opacity-100 transition-opacity"
                    title="Remove from this playlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Instagram Story Card Modal */}
      {showStoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl flex flex-col animate-scaleUp">
            <div className="p-3 bg-zinc-900 text-white flex items-center justify-between text-xs font-bold">
              <span>Instagram Story Preview</span>
              <button onClick={() => setShowStoryModal(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Editorial 9:16 Mock Card */}
            <div className="p-4 bg-zinc-950 text-white flex flex-col justify-between aspect-9/16 relative overflow-hidden">
              <div className="relative z-10 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500 flex items-center justify-center text-xs font-serif font-black text-white">
                    L
                  </div>
                  <span className="font-serif font-bold text-sm tracking-tight">LimeRoad</span>
                  <span className="text-[9px] uppercase tracking-widest text-emerald-400">
                    Fashion Playlist
                  </span>
                </div>
                <h3 className="font-serif font-bold text-lg leading-tight">{playlist.title}</h3>
                <p className="text-[10px] text-zinc-400">Curated by @{playlist.creator.handle}</p>
              </div>

              {/* Outfit Mini Collage */}
              <div className="relative z-10 grid grid-cols-2 gap-2 my-2">
                {playlistProducts.slice(0, 4).map((p) => (
                  <div key={p.id} className="aspect-3/4 rounded-xl overflow-hidden border border-white/20">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>

              {/* Bottom Card Footer */}
              <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between text-[10px]">
                <span>Tap sticker to shop on LimeRoad</span>
                <span className="bg-emerald-600 px-2 py-0.5 rounded text-white font-bold">
                  ₹{totalBundlePrice} Complete Look
                </span>
              </div>
            </div>

            <div className="p-4 bg-zinc-50 border-t border-zinc-200 flex justify-between items-center gap-2">
              <span className="text-[11px] text-zinc-500">Ready for Story screenshot & sharing</span>
              <button
                onClick={() => {
                  showToast('Story format captured! Ready to upload to Instagram Stories.', 'success');
                  setShowStoryModal(false);
                }}
                className="px-4 py-2 bg-zinc-900 text-white rounded-xl text-xs font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
