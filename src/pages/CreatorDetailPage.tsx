import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, UserCheck, Heart, Music2, Share2 } from 'lucide-react';
import { CREATORS } from '../data/creators';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/common/ProductCard';

export const CreatorDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getProductById, playlists, showToast } = useShop();

  const creator = CREATORS.find((c) => c.id === id);

  if (!creator) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-3">
        <h2 className="text-xl font-bold text-zinc-900">Creator Not Found</h2>
        <Link
          to="/creators"
          className="inline-block px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-semibold"
        >
          Back to Creators
        </Link>
      </div>
    );
  }

  const curatedProducts = creator.curatedProductIds
    .map((pid) => getProductById(pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const creatorPlaylists = playlists.filter((pl) =>
    creator.featuredPlaylistIds.includes(pl.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      <Link
        to="/creators"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Creators</span>
      </Link>

      {/* Creator Profile Header */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden shadow-xs">
        <div className="relative aspect-16/6 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          <img src={creator.coverImage} alt={creator.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
        </div>

        <div className="p-6 sm:p-8 pt-0 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-16 mb-4">
            <div className="flex items-end gap-4">
              <img
                src={creator.avatar}
                alt={creator.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-4 border-white dark:border-zinc-900 shadow-xl"
              />
              <div className="space-y-0.5 pb-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-serif font-bold text-zinc-900 dark:text-white">
                    {creator.name}
                  </h1>
                  <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                    Verified Stylist
                  </span>
                </div>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">@{creator.handle}</p>
              </div>
            </div>

            <button
              onClick={() => showToast(`Followed @${creator.handle}! New looks will appear in your feed.`, 'success')}
              className="px-6 py-2.5 rounded-xl bg-zinc-900 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-sm self-start sm:self-auto"
            >
              Follow Creator ({creator.followers})
            </button>
          </div>

          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 max-w-2xl leading-relaxed">
            {creator.bio}
          </p>

          <div className="pt-4 flex flex-wrap gap-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            <span className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-lg text-zinc-800 dark:text-zinc-200">
              Aesthetic: {creator.styleAesthetic}
            </span>
            <span className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-lg text-zinc-800 dark:text-zinc-200">
              {creator.looksCount} Curated Outfits
            </span>
          </div>
        </div>
      </div>

      {/* Creator's Playlists */}
      {creatorPlaylists.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-serif font-bold text-zinc-900 dark:text-white">
            Signature Fashion Playlists by {creator.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {creatorPlaylists.map((pl) => (
              <Link
                key={pl.id}
                to={`/playlists/${pl.id}`}
                className="group p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-lg transition-all flex gap-4"
              >
                <img
                  src={pl.coverImage}
                  alt={pl.title}
                  className="w-24 h-28 object-cover rounded-2xl bg-zinc-100 dark:bg-zinc-800 shrink-0"
                />
                <div className="space-y-1.5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-sm text-zinc-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                      {pl.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">{pl.description}</p>
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    {pl.productIds.length} styled items • ❤️ {pl.likesCount}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Curated Products */}
      <div className="space-y-4">
        <h2 className="text-xl font-serif font-bold text-zinc-900 dark:text-white">
          Curated Wardrobe Picks ({curatedProducts.length})
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {curatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};
