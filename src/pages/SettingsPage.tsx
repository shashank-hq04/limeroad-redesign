import React, { useState } from 'react';
import {
  Sun,
  Moon,
  Laptop,
  Check,
  Shield,
  Eye,
  Bell,
  Sparkles,
  RotateCcw,
  Sliders,
  Type,
  Trash2,
  Lock,
  ArrowRight
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ThemeMode } from '../types';

export const SettingsPage: React.FC = () => {
  const {
    themeMode,
    effectiveTheme,
    setThemeMode,
    fashionDNA,
    saveFashionDNA,
    accessibility,
    updateAccessibility,
    privacy,
    updatePrivacy,
    notifications,
    updateNotifications,
    clearRecentlyViewed,
    resetDemoData,
    showToast
  } = useShop();

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const themeOptions: { id: ThemeMode; label: string; desc: string; icon: React.FC<any> }[] = [
    {
      id: 'system',
      label: 'System Default',
      desc: 'Synchronizes automatically with operating system appearance.',
      icon: Laptop
    },
    {
      id: 'light',
      label: 'Editorial Light',
      desc: 'Crisp alabaster surfaces optimized for daylight shopping.',
      icon: Sun
    },
    {
      id: 'dark',
      label: 'Obsidian Dark',
      desc: 'Deep slate tones with high contrast for comfortable evening browsing.',
      icon: Moon
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10 animate-fadeIn text-zinc-900 dark:text-zinc-100">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif font-bold">Preferences & Settings</h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          Customize your visual appearance, style parameters, accessibility, and local prototype controls.
        </p>
      </div>

      {/* 1. Appearance Section (System, Light, Dark) */}
      <section className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200/80 dark:border-zinc-800 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold flex items-center gap-2">
            <Sun className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Theme & Visual Appearance</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Active: <strong className="capitalize">{themeMode}</strong> (Resolved Effective:{' '}
            <strong className="capitalize">{effectiveTheme}</strong>)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          {themeOptions.map((opt) => {
            const isSelected = themeMode === opt.id;
            const Icon = opt.icon;
            return (
              <button
                key={opt.id}
                onClick={() => setThemeMode(opt.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-2 ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/40 ring-1 ring-emerald-500 shadow-xs'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-zinc-50/50 dark:bg-zinc-800/40'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-bold text-xs">{opt.label}</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                </div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">{opt.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Shopping & Style DNA Preferences */}
      <section className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200/80 dark:border-zinc-800 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Fashion DNA & Shopping Profile</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Informs personalized recommendations and DNA matching badges across product listings.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700 space-y-1.5">
            <span className="font-bold uppercase tracking-wider text-zinc-400 block text-[10px]">
              Active Style Aesthetics
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {fashionDNA.selectedStyles.map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold rounded-md text-[11px]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700 space-y-1.5">
            <span className="font-bold uppercase tracking-wider text-zinc-400 block text-[10px]">
              Target Shopping Budget
            </span>
            <p className="font-extrabold text-sm text-zinc-900 dark:text-zinc-100 pt-1">
              ₹{fashionDNA.budgetRange[0]} – ₹{fashionDNA.budgetRange[1]}
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Used as default bracket for Price-Free browsing mode.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Accessibility Settings */}
      <section className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200/80 dark:border-zinc-800 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold flex items-center gap-2">
            <Type className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Accessibility & Usability</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Enhances contrast, motion sensitivity, and touch usability.
          </p>
        </div>

        <div className="space-y-3 pt-1 text-xs">
          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-700 cursor-pointer">
            <div>
              <span className="font-bold block">Reduce Motion & Animations</span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Disables complex transforms, scales, and floating animations.
              </span>
            </div>
            <input
              type="checkbox"
              checked={accessibility.reducedMotion}
              onChange={(e) => updateAccessibility({ reducedMotion: e.target.checked })}
              className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-700 cursor-pointer">
            <div>
              <span className="font-bold block">High Contrast Highlights</span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Increases border visibility and focus indicator contrast.
              </span>
            </div>
            <input
              type="checkbox"
              checked={accessibility.highContrast}
              onChange={(e) => updateAccessibility({ highContrast: e.target.checked })}
              className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
            />
          </label>
        </div>
      </section>

      {/* 4. Privacy & Prototype Data Controls */}
      <section className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200/80 dark:border-zinc-800 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Privacy & Local Prototype Controls</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            All shopping activity, cart items, and playlists remain strictly stored on your browser.
          </p>
        </div>

        <div className="space-y-3 pt-1 text-xs">
          <label className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-700 cursor-pointer">
            <div>
              <span className="font-bold block">Allow Public Community Playlists</span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Newly created Fashion Playlists will be shareable via WhatsApp & Instagram story links.
              </span>
            </div>
            <input
              type="checkbox"
              checked={privacy.publicPlaylists}
              onChange={(e) => updatePrivacy({ publicPlaylists: e.target.checked })}
              className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
            />
          </label>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={clearRecentlyViewed}
              className="px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-semibold text-xs transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5 text-zinc-500" />
              <span>Clear Browsing History</span>
            </button>

            <button
              onClick={() => setConfirmResetOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-400 font-semibold text-xs border border-rose-200 dark:border-rose-800 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5 text-rose-600" />
              <span>Reset Entire Prototype State</span>
            </button>
          </div>
        </div>
      </section>

      {/* Confirmation Modal for Reset */}
      {confirmResetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-zinc-200 dark:border-zinc-800 space-y-4 animate-scaleUp">
            <h3 className="font-bold text-base text-rose-600">Reset Demo Data?</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              This will restore all cart items, wishlist, created playlists, custom orders, and
              preferences to clean prototype default data.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setConfirmResetOpen(false)}
                className="flex-1 py-2.5 text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  resetDemoData();
                  setConfirmResetOpen(false);
                }}
                className="flex-1 py-2.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-xs"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
