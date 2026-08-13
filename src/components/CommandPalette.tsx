import React, { useState, useEffect, useRef } from 'react';
import {
  Command,
  Search,
  KeyRound,
  ShieldCheck,
  ListOrdered,
  BookOpenCheck,
  Hash,
  Star,
  Lock,
  QrCode,
  Settings,
  Sun,
  Globe,
  Copy,
  Info,
} from 'lucide-react';
import { Language, NavSection, ThemeMode } from '../types';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: NavSection) => void;
  onToggleTheme?: () => void;
  onLanguageChange?: (lang: Language) => void;
  currentLang: Language;
  onCopyLatestPassword?: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  category: string;
  icon: React.FC<{ className?: string }>;
  action: () => void;
  shortcut?: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onToggleTheme,
  onLanguageChange,
  currentLang,
  onCopyLatestPassword,
}) => {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const t = currentLang === 'hi' ? hi : en;

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearch('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const commands: CommandItem[] = [
    {
      id: 'cmd-gen',
      label: t.navGenerator,
      category: 'Tools',
      icon: KeyRound,
      action: () => {
        onNavigate('generator');
        onClose();
      },
      shortcut: 'Ctrl+G',
    },
    {
      id: 'cmd-analyzer',
      label: t.navAnalyzer,
      category: 'Tools',
      icon: ShieldCheck,
      action: () => {
        onNavigate('analyzer');
        onClose();
      },
    },
    {
      id: 'cmd-bulk',
      label: t.navBulk,
      category: 'Tools',
      icon: ListOrdered,
      action: () => {
        onNavigate('bulk');
        onClose();
      },
    },
    {
      id: 'cmd-passphrase',
      label: t.navPassphrase,
      category: 'Tools',
      icon: BookOpenCheck,
      action: () => {
        onNavigate('passphrase');
        onClose();
      },
    },
    {
      id: 'cmd-pin',
      label: t.navPin,
      category: 'Tools',
      icon: Hash,
      action: () => {
        onNavigate('pin');
        onClose();
      },
    },
    {
      id: 'cmd-vault',
      label: t.navVault,
      category: 'Security',
      icon: Lock,
      action: () => {
        onNavigate('vault');
        onClose();
      },
    },
    {
      id: 'cmd-qr',
      label: t.navQr,
      category: 'Tools',
      icon: QrCode,
      action: () => {
        onNavigate('qr');
        onClose();
      },
    },
    {
      id: 'cmd-favs',
      label: t.navFavorites,
      category: 'Storage',
      icon: Star,
      action: () => {
        onNavigate('favorites');
        onClose();
      },
    },
    {
      id: 'cmd-settings',
      label: t.navSettings,
      category: 'System',
      icon: Settings,
      action: () => {
        onNavigate('settings');
        onClose();
      },
    },
    {
      id: 'cmd-theme',
      label: 'Toggle Theme (Dark / Light)',
      category: 'Preferences',
      icon: Sun,
      action: () => {
        if (onToggleTheme) onToggleTheme();
        onClose();
      },
    },
    {
      id: 'cmd-lang',
      label: currentLang === 'en' ? 'Switch Language to Hindi (हिंदी)' : 'Switch Language to English',
      category: 'Preferences',
      icon: Globe,
      action: () => {
        if (onLanguageChange) onLanguageChange(currentLang === 'en' ? 'hi' : 'en');
        onClose();
      },
    },
    {
      id: 'cmd-copy',
      label: 'Copy Active Password',
      category: 'Actions',
      icon: Copy,
      action: () => {
        if (onCopyLatestPassword) onCopyLatestPassword();
        onClose();
      },
      shortcut: 'Ctrl+C',
    },
    {
      id: 'cmd-about',
      label: t.navAbout,
      category: 'System',
      icon: Info,
      action: () => {
        onNavigate('about');
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.label.toLowerCase().includes(search.toLowerCase()) ||
      cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (filteredCommands.length || 1)) % (filteredCommands.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      {/* Backdrop click to close */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div
        className="relative w-full max-w-xl bg-slate-900 border border-cyan-500/30 rounded-2xl shadow-2xl shadow-cyan-950/80 overflow-hidden z-10 flex flex-col"
        onKeyDown={handleKeyDown}
      >
        {/* Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800 bg-slate-950/60">
          <Search className="w-5 h-5 text-cyan-400" />
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder={t.search}
            className="flex-1 bg-transparent text-white font-mono text-sm placeholder-slate-500 focus:outline-none"
          />
          <kbd className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-xs text-slate-400 font-mono">
            ESC
          </kbd>
        </div>

        {/* Commands List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1 divide-y divide-slate-800/40">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-slate-500 font-mono text-xs">{t.noResults}</div>
          ) : (
            filteredCommands.map((cmd, index) => {
              const Icon = cmd.icon;
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-mono text-xs transition-all ${
                    isSelected
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span>{cmd.label}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-500 uppercase px-1.5 py-0.5 rounded bg-slate-950">
                      {cmd.category}
                    </span>
                    {cmd.shortcut && (
                      <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400">
                        {cmd.shortcut}
                      </kbd>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Navigation Hints */}
        <div className="px-4 py-2 border-t border-slate-800 bg-slate-950/80 text-[11px] font-mono text-slate-500 flex items-center justify-between">
          <span>Navigation: ↑ ↓ to select, Enter to confirm</span>
          <span>SecureGen X Command Suite</span>
        </div>
      </div>
    </div>
  );
};
