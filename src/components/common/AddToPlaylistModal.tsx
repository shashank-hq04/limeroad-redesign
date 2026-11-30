import React, { useState } from 'react';
import { X, Plus, Check, Music2, FolderPlus } from 'lucide-react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';

interface AddToPlaylistModalProps {
  product: Product;
  onClose: () => void;
}

export const AddToPlaylistModal: React.FC<AddToPlaylistModalProps> = ({ product, onClose }) => {
  const { playlists, addProductToPlaylist, createPlaylist } = useShop();
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const handleCreateAndAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const newId = createPlaylist(
      newTitle.trim(),
      newDescription.trim() || `Curated outfits featuring ${product.name}`,
      product.image
    );
    addProductToPlaylist(newId, product.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-zinc-100 dark:border-zinc-800 animate-scaleUp">
        {/* Header */}
        <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <Music2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-white text-sm">Add to Fashion Playlist</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Scrapbook 2.0 Collection</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product mini preview */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-850 border-b border-zinc-100 dark:border-zinc-800 flex items-center gap-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-12 h-14 object-cover rounded-lg shadow-xs"
          />
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-semibold text-zinc-900 dark:text-white truncate">{product.name}</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{product.brand}</p>
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">₹{product.price}</p>
          </div>
        </div>

        {/* Content list or create form */}
        <div className="p-4 max-h-72 overflow-y-auto">
          {!isCreatingNew ? (
            <div className="space-y-2">
              <button
                onClick={() => setIsCreatingNew(true)}
                className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/30 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-semibold text-xs transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Fashion Playlist</span>
              </button>

              <div className="pt-2">
                <span className="text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block mb-2">
                  Select Existing Playlist
                </span>
                {playlists.map((playlist) => {
                  const alreadyIn = playlist.productIds.includes(product.id);
                  return (
                    <div
                      key={playlist.id}
                      onClick={() => {
                        if (!alreadyIn) {
                          addProductToPlaylist(playlist.id, product.id);
                          onClose();
                        }
                      }}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                        alreadyIn
                          ? 'bg-zinc-50 dark:bg-zinc-850 border-zinc-200 dark:border-zinc-800 opacity-70 cursor-default'
                          : 'border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-emerald-500 dark:hover:border-emerald-500 hover:bg-emerald-50/30 dark:hover:bg-zinc-800/80'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={playlist.coverImage}
                          alt={playlist.title}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div>
                          <h5 className="text-xs font-semibold text-zinc-900 dark:text-white">{playlist.title}</h5>
                          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {playlist.productIds.length} items • by {playlist.creator.name}
                          </span>
                        </div>
                      </div>

                      {alreadyIn ? (
                        <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                          <Check className="w-3 h-3" /> Added
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline">
                          + Add
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <form onSubmit={handleCreateAndAdd} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Playlist Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sangeet Glam or Monochromatic Office"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-zinc-400 dark:placeholder-zinc-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Description (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="What is the mood, occasion, or style vibe?"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-zinc-400 dark:placeholder-zinc-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreatingNew(false)}
                  className="flex-1 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  Save & Add Item
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
