import React, { useState, useEffect } from 'react';
import { History, Star, Copy, Trash2, AlertTriangle, ShieldAlert, Check, Search } from 'lucide-react';
import { HistoryItem, Language } from '../types';
import {
  loadHistory,
  deleteHistoryItem,
  clearHistory,
  loadFavorites,
  toggleFavoriteItem,
  loadSettings,
} from '../utils/storage';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface HistoryViewProps {
  currentLang: Language;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  initialTab?: 'history' | 'favorites';
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  currentLang,
  onToast,
  initialTab = 'history',
}) => {
  const t = currentLang === 'hi' ? hi : en;

  const [activeTab, setActiveTab] = useState<'history' | 'favorites'>(initialTab);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  const [favoriteItems, setFavoriteItems] = useState<HistoryItem[]>([]);
  const [historyEnabled, setHistoryEnabled] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const refreshData = () => {
    setHistoryItems(loadHistory());
    setFavoriteItems(loadFavorites());
    const settings = loadSettings();
    setHistoryEnabled(settings.historyEnabled);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleCopy = (pwd: string) => {
    navigator.clipboard.writeText(pwd);
    onToast(t.copied, 'success');
  };

  const handleDeleteHistory = (id: string) => {
    deleteHistoryItem(id);
    refreshData();
    onToast('Removed from history', 'info');
  };

  const handleClearAllHistory = () => {
    clearHistory();
    refreshData();
    onToast('History cleared', 'info');
  };

  const handleToggleFav = (item: HistoryItem) => {
    toggleFavoriteItem(item);
    refreshData();
    onToast('Updated favorites', 'info');
  };

  const currentList = (activeTab === 'history' ? historyItems : favoriteItems).filter((i) =>
    searchTerm ? i.password.toLowerCase().includes(searchTerm.toLowerCase()) || i.type.toLowerCase().includes(searchTerm.toLowerCase()) : true
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title & Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            {activeTab === 'history' ? (
              <History className="w-6 h-6 text-cyan-400" />
            ) : (
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
            )}
            {activeTab === 'history' ? t.historyTitle : t.favoritesTitle}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Local browser storage manager for generated credentials.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800 font-mono text-xs">
          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-all ${
              activeTab === 'history'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>History ({historyItems.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-all ${
              activeTab === 'favorites'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            <span>Favorites ({favoriteItems.length})</span>
          </button>
        </div>
      </div>

      {/* Warnings Banner */}
      {!historyEnabled && activeTab === 'history' && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 text-amber-400" />
          <span>{t.historyDisabledNotice}</span>
        </div>
      )}

      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 text-slate-300 font-mono text-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-1 max-w-sm px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 focus-within:border-cyan-500">
          <Search className="w-4 h-4 text-slate-500 shrink-0" />
          <input
            type="text"
            placeholder="Search saved items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-slate-200 placeholder-slate-600 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <p className="text-[11px] text-slate-400">
            ⚠️ {activeTab === 'history' ? t.historyWarning : t.favoritesWarning}
          </p>

          {activeTab === 'history' && historyItems.length > 0 && (
            <button
              onClick={handleClearAllHistory}
              id="btn-clear-all-history"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-bold shrink-0 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t.clearAll}
            </button>
          )}
        </div>
      </div>

      {/* List items */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-2">
        {currentList.length === 0 ? (
          <div className="p-12 text-center text-slate-500 font-mono text-xs">
            No {activeTab === 'history' ? 'history items' : 'saved favorites'} stored locally.
          </div>
        ) : (
          currentList.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 hover:border-cyan-500/30 font-mono text-xs transition-colors"
            >
              <div className="flex flex-col gap-1 overflow-hidden pr-2">
                <span className="text-cyan-300 font-bold text-sm tracking-wider truncate select-all">
                  {item.password}
                </span>
                <div className="flex items-center gap-2 text-[10px] text-slate-500">
                  <span className="uppercase px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    {item.type}
                  </span>
                  <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
                  <span className="text-emerald-400">{item.rating} ({item.score}/100)</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleToggleFav(item)}
                  className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-amber-400 transition-colors"
                  title={t.favorite}
                >
                  <Star className={`w-4 h-4 ${item.isFavorite ? 'text-amber-400 fill-amber-400' : ''}`} />
                </button>

                <button
                  onClick={() => handleCopy(item.password)}
                  className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                  title={t.copy}
                >
                  <Copy className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleDeleteHistory(item.id)}
                  className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
                  title={t.delete}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
