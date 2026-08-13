import React, { useState } from 'react';
import {
  Settings,
  Sun,
  Moon,
  Globe,
  Monitor,
  Shield,
  Trash2,
  Sliders,
  Sparkles,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';
import { AppSettings, Background3DOptions, Language, ThemeMode } from '../types';
import { clearAllLocalData, DEFAULT_SETTINGS } from '../utils/storage';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  currentLang: Language;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  currentLang,
  onToast,
}) => {
  const t = currentLang === 'hi' ? hi : en;

  const [showClearDataModal, setShowClearDataModal] = useState(false);

  const update = (updater: (prev: AppSettings) => AppSettings) => {
    const updated = updater(settings);
    onUpdateSettings(updated);
    onToast('Settings saved', 'info');
  };

  const handleConfirmClearAll = () => {
    clearAllLocalData();
    onUpdateSettings(DEFAULT_SETTINGS);
    setShowClearDataModal(false);
    onToast('All local data cleared & reset to defaults', 'info');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-cyan-400" />
            {t.settingsTitle}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Configure local generation defaults, interface parameters, and privacy thresholds.
          </p>
        </div>
      </div>

      <div className="space-y-6 font-mono text-xs">
        
        {/* 1. GENERAL */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider text-cyan-400">
            General Preferences
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Theme */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold">{t.theme}</label>
              <div className="flex gap-2">
                {(['dark', 'light'] as ThemeMode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => update((s) => ({ ...s, theme: m }))}
                    className={`flex-1 py-2 rounded-xl border capitalize transition-all ${
                      settings.theme === m
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {m === 'dark' ? t.dark : t.light}
                  </button>
                ))}
              </div>
            </div>

            {/* Language */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-bold">{t.language}</label>
              <div className="flex gap-2">
                {[
                  { id: 'en' as const, label: t.english },
                  { id: 'hi' as const, label: t.hindi },
                ].map((l) => (
                  <button
                    key={l.id}
                    onClick={() => update((s) => ({ ...s, language: l.id }))}
                    className={`flex-1 py-2 rounded-xl border transition-all ${
                      settings.language === l.id
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. INTERFACE & 3D BACKGROUND */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider text-cyan-400">
            Interface & 3D Environment Controls
          </h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer select-none">
              <span className="text-slate-200">3D Background Scene (Three.js)</span>
              <input
                type="checkbox"
                checked={settings.background3D.enabled}
                onChange={(e) =>
                  update((s) => ({
                    ...s,
                    background3D: { ...s.background3D, enabled: e.target.checked },
                  }))
                }
                className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500"
              />
            </label>

            {settings.background3D.enabled && (
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-3 animate-fade-in">
                
                <div className="space-y-1">
                  <label className="text-slate-400 font-bold">Particle Density</label>
                  <div className="flex gap-2">
                    {(['low', 'medium', 'high'] as Background3DOptions['particleDensity'][]).map((d) => (
                      <button
                        key={d}
                        onClick={() =>
                          update((s) => ({
                            ...s,
                            background3D: { ...s.background3D, particleDensity: d },
                          }))
                        }
                        className={`flex-1 py-1.5 rounded-lg border capitalize ${
                          settings.background3D.particleDensity === d
                            ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={settings.background3D.animation}
                      onChange={(e) =>
                        update((s) => ({
                          ...s,
                          background3D: { ...s.background3D, animation: e.target.checked },
                        }))
                      }
                      className="rounded bg-slate-900 border-slate-700 text-cyan-500"
                    />
                    <span className="text-slate-300">Animation ON</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={settings.background3D.mouseParallax}
                      onChange={(e) =>
                        update((s) => ({
                          ...s,
                          background3D: { ...s.background3D, mouseParallax: e.target.checked },
                        }))
                      }
                      className="rounded bg-slate-900 border-slate-700 text-cyan-500"
                    />
                    <span className="text-slate-300">Mouse Parallax</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none col-span-2">
                    <input
                      type="checkbox"
                      checked={settings.background3D.performanceMode}
                      onChange={(e) =>
                        update((s) => ({
                          ...s,
                          background3D: { ...s.background3D, performanceMode: e.target.checked },
                        }))
                      }
                      className="rounded bg-slate-900 border-slate-700 text-cyan-500"
                    />
                    <span className="text-slate-300">Performance Mode (Lower GPU load)</span>
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. SECURITY */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider text-cyan-400">
            Security & Memory Controls
          </h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer select-none">
              <div>
                <span className="text-slate-200 block font-bold">Enable Password History</span>
                <span className="text-[10px] text-slate-500">
                  Save generated items to local browser history
                </span>
              </div>
              <input
                type="checkbox"
                checked={settings.historyEnabled}
                onChange={(e) => update((s) => ({ ...s, historyEnabled: e.target.checked }))}
                className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-cyan-500"
              />
            </label>

            <div className="space-y-1.5 p-3 rounded-xl bg-slate-950 border border-slate-800">
              <label className="text-slate-300 font-bold block">{t.autoClear}</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: t.never, sec: 0 },
                  { label: t.sec30, sec: 30 },
                  { label: t.sec60, sec: 60 },
                  { label: t.min5, sec: 300 },
                ].map((opt) => (
                  <button
                    key={opt.sec}
                    onClick={() => update((s) => ({ ...s, autoClearClipboard: opt.sec }))}
                    className={`py-2 rounded-lg border text-center transition-all ${
                      settings.autoClearClipboard === opt.sec
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4. ADVANCED & DATA RESET */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider text-cyan-400">
            {t.devControls}
          </h3>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => update(() => DEFAULT_SETTINGS)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Settings to Default
            </button>

            <button
              onClick={() => setShowClearDataModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-bold"
            >
              <Trash2 className="w-4 h-4" />
              {t.clearData}
            </button>
          </div>
        </div>
      </div>

      {/* Clear All Data Modal */}
      {showClearDataModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="max-w-md w-full p-6 rounded-2xl bg-slate-900 border border-rose-500/40 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-400 font-mono font-bold text-sm">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <span>Confirm Data Reset</span>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {t.clearDataConfirm}
            </p>

            <div className="flex justify-end gap-3 pt-2 font-mono text-xs">
              <button
                onClick={() => setShowClearDataModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleConfirmClearAll}
                className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold"
              >
                Permanently Delete All Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
