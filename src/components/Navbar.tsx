import React from 'react';
import { Shield, ShieldAlert, Command, Sun, Moon, Globe, Menu, X, Sparkles } from 'lucide-react';
import { Language, NavSection, ThemeMode } from '../types';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface NavbarProps {
  currentLang: Language;
  onLanguageChange?: (lang: Language) => void;
  onToggleLang?: () => void;
  theme?: ThemeMode;
  themeMode?: ThemeMode;
  onThemeChange?: (theme: ThemeMode) => void;
  onToggleTheme?: () => void;
  onOpenCommandPalette: () => void;
  onOpenShortcuts?: () => void;
  isMobileMenuOpen?: boolean;
  onToggleMobileMenu?: () => void;
  activeSection?: NavSection;
  currentSection?: NavSection;
  onNavigate: (section: NavSection) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  onLanguageChange,
  onToggleLang,
  theme,
  themeMode,
  onThemeChange,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenShortcuts,
  isMobileMenuOpen = false,
  onToggleMobileMenu,
  activeSection,
  currentSection,
  onNavigate,
}) => {
  const t = currentLang === 'hi' ? hi : en;
  const activeTheme = themeMode || theme || 'dark';

  const handleLangChange = (lang: Language) => {
    if (onLanguageChange) {
      onLanguageChange(lang);
    } else if (onToggleLang) {
      if (lang !== currentLang) {
        onToggleLang();
      }
    }
  };

  const handleThemeChange = () => {
    const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
    if (onToggleTheme) {
      onToggleTheme();
    } else if (onThemeChange) {
      onThemeChange(nextTheme);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Badge */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg p-1"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-lg font-bold tracking-wider text-white font-mono flex items-center gap-1.5">
                SECURE<span className="text-cyan-400">GEN</span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-sans">X</span>
              </span>
              <span className="text-[10px] tracking-widest text-cyan-400/80 font-mono hidden sm:inline-block uppercase">
                {t.tagline}
              </span>
            </div>
          </button>

          {/* Privacy Badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {t.badgePrivate}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Command Palette Trigger */}
          <button
            onClick={onOpenCommandPalette}
            id="btn-command-palette"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-white text-xs font-mono transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            title={t.commandPalette}
          >
            <Command className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>Search & Cmds</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] text-slate-400 font-sans">
              Ctrl+K
            </kbd>
          </button>

          {/* Language Switcher */}
          <div className="flex items-center rounded-lg bg-slate-900 border border-slate-800 p-0.5">
            <button
              onClick={() => handleLangChange('en')}
              id="btn-lang-en"
              className={`px-2.5 py-1 text-xs font-mono rounded-md transition-all ${
                currentLang === 'en'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => handleLangChange('hi')}
              id="btn-lang-hi"
              className={`px-2.5 py-1 text-xs font-mono rounded-md transition-all ${
                currentLang === 'hi'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              हिन्दी
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={handleThemeChange}
            id="btn-theme-toggle"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            title={`Switch to ${activeTheme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {activeTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => onToggleMobileMenu && onToggleMobileMenu()}
            id="btn-mobile-menu"
            className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
