import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Music2,
  Plus,
  Heart,
  Sparkles,
  Share2,
  ArrowRight,
  FolderPlus,
  Layers,
  Check
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const PlaylistsPage: React.FC = () => {
  const { playlists, createPlaylist } = useShop();

  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const tags = [
    'all',
    'College Ready',
    'Wedding',
    'Minimalist',
    'Quiet Luxury',
    'Streetwear',
    'Under 1500'
  ];

  const filteredPlaylists = playlists.filter((pl) => {
    if (selectedTag === 'all') return true;
    return pl.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase());
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    createPlaylist(
      newTitle.trim(),
      newDescription.trim() || 'Curated fashion looks and outfit pairings.',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80'
    );
    setNewTitle('');
    setNewDescription('');
    setIsCreateModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header Banner */}
      <div className="bg-linear-to-r from-zinc-900 via-zinc-800 to-zinc-900 rounded-3xl p-8 sm:p-12 text-white border border-zinc-700/80 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <Music2 className="w-3.5 h-3.5" />
            <span>LimeRoad Scrapbook 2.0</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            Fashion Playlists
          </h1>
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
            Evolving LimeRoad’s historic Scrapbook legacy into a fluid, visual collection engine.
            Curate head-to-toe outfits just like audio tracks, shop entire looks in one click, and share
            via WhatsApp or Instagram stories.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-lg shadow-emerald-900/40 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Playlist</span>
        </button>
      </div>

      {/* Tag filters */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        <span className="text-xs text-zinc-400 dark:text-zinc-500 font-semibold mr-1">Vibe Filter:</span>
        {tags.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedTag(t)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedTag === t
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-xs'
                : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
            }`}
          >
            {t === 'all' ? 'All Community Edits' : t}
          </button>
        ))}
      </div>

      {/* Playlists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlaylists.map((pl) => (
          <Link
            key={pl.id}
            to={`/playlists/${pl.id}`}
            className="group bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-16/10 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                <img
                  src={pl.coverImage}
                  alt={pl.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <span className="bg-emerald-700/90 backdrop-blur-xs px-2.5 py-0.5 rounded-md font-bold text-[10px]">
                    {pl.productIds.length} Styled Items
                  </span>
                  <span className="flex items-center gap-1 font-medium text-[11px] drop-shadow-sm">
                    ❤️ {pl.likesCount}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex flex-wrap gap-1">
                  {pl.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                  {pl.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {pl.description}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={pl.creator.avatar}
                    alt={pl.creator.name}
                    className="w-6 h-6 rounded-full object-cover border border-emerald-500"
                  />
                  <span className="text-xs text-zinc-700 dark:text-zinc-300 font-semibold">{pl.creator.name}</span>
                </div>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 group-hover:underline flex items-center gap-1">
                  <span>View Look</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Create Playlist Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-zinc-100 dark:border-zinc-800 space-y-4 animate-scaleUp">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <FolderPlus className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              <h3 className="font-bold text-zinc-900 dark:text-white text-sm">Create Fashion Playlist</h3>
            </div>

            <form onSubmit={handleCreate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Playlist Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Minimalist Monsoon or Jaipur Wedding"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe the occasion, color palette, or styling vision..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="flex-1 py-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs"
                >
                  Publish Playlist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
