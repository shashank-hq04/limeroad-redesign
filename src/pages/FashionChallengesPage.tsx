import React, { useState } from 'react';
import { Trophy, Sparkles, ArrowRight, Music2, Check, Flame } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

export const FashionChallengesPage: React.FC = () => {
  const { showToast } = useShop();

  const challenges = [
    {
      id: 'ch-01',
      title: 'Style It Under ₹1,500',
      difficulty: 'Community Favorite',
      description: 'Build a head-to-toe high fashion aesthetic where every single garment stays strictly below ₹1,500.',
      entriesCount: 342,
      prize: '₹2,000 LimeRoad Credit + Featured Spotlight',
      coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
      tags: ['Budget Chic', 'Under 1500']
    },
    {
      id: 'ch-02',
      title: 'One Shirt, Three Personalities',
      difficulty: 'Styling Craft',
      description: 'Take one Mandarin Collar Slub Shirt and style it across three contrasting moods: Campus Casual, Weekend Date, and Indo-Western Evening.',
      entriesCount: 189,
      prize: 'Verified Stylist Badge + Store Spotlight',
      coverImage: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80',
      tags: ['Capsule Wardrobe', 'Versatility']
    },
    {
      id: 'ch-03',
      title: 'Avadh Modern Festive Challenge',
      difficulty: 'Heritage Fusion',
      description: 'Blend regal Indian handlooms like Chanderi silk or mirror work with modern accessories like western boots or structured blazers.',
      entriesCount: 412,
      prize: 'Exclusive V-Mart Co-Design Contract',
      coverImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80',
      tags: ['Ethnic Modern', 'Handloom']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header Banner */}
      <div className="bg-linear-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white rounded-3xl p-8 sm:p-12 border border-zinc-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold">
            <Trophy className="w-3.5 h-3.5" />
            <span>Community Styling Arena</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            Fashion Challenges
          </h1>
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-light">
            Push your creativity. Curate looks around thematic design prompts, submit your Fashion
            Playlists to the community, and win store styling credits and verified badges.
          </p>
        </div>
      </div>

      {/* Challenges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {challenges.map((c) => (
          <div
            key={c.id}
            className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-16/10 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                <img src={c.coverImage} alt={c.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-amber-500 text-zinc-950 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded shadow-sm">
                  {c.difficulty}
                </div>
                <div className="absolute bottom-3 right-3 bg-zinc-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                  {c.entriesCount} Look Submissions
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex flex-wrap gap-1">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white">{c.title}</h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">{c.description}</p>

                <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200/60 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 font-medium">
                  <strong>Reward:</strong> {c.prize}
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 space-y-2">
              <Link
                to="/playlists"
                className="w-full py-3 px-4 rounded-xl bg-zinc-900 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <span>Curate Look for This Challenge</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
