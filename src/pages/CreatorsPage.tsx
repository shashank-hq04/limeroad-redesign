import React from 'react';
import { Link } from 'react-router-dom';
import { UserCheck, Sparkles, ArrowRight, Heart, Music2 } from 'lucide-react';
import { CREATORS } from '../data/creators';

export const CreatorsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Banner */}
      <div className="bg-linear-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white rounded-3xl p-8 sm:p-12 border border-zinc-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Community Stylists</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            Creator Collections
          </h1>
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
            Real fashion stylists, architects, students, and Indian handloom enthusiasts curating
            editorial wardrobes and everyday lookbooks. Follow their aesthetic and shop their edits.
          </p>
        </div>
      </div>

      {/* Creators Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {CREATORS.map((creator) => (
          <div
            key={creator.id}
            className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-16/7 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                <img
                  src={creator.coverImage}
                  alt={creator.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
              </div>

              <div className="px-6 pb-6 pt-0 relative">
                <div className="flex justify-between items-end -mt-10 mb-3">
                  <img
                    src={creator.avatar}
                    alt={creator.name}
                    className="w-20 h-20 rounded-2xl object-cover border-4 border-white dark:border-zinc-900 shadow-md"
                  />
                  <Link
                    to={`/creator/${creator.id}`}
                    className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-xs"
                  >
                    View Looks & Bio
                  </Link>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white">{creator.name}</h3>
                    <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-1.5 py-0.2 rounded-md">
                      Verified
                    </span>
                  </div>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">@{creator.handle}</span>
                  <div className="pt-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                      {creator.styleAesthetic}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 pt-2 leading-relaxed">{creator.bio}</p>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-zinc-50 dark:bg-zinc-850 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 font-semibold">
              <span>{creator.followers} Community Followers</span>
              <span>{creator.looksCount} Curated Looks</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
