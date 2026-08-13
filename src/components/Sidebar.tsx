import React from 'react';
import {
  LayoutDashboard,
  KeyRound,
  ListOrdered,
  BookOpenCheck,
  Hash,
  ShieldCheck,
  History,
  Star,
  Lock,
  Wrench,
  QrCode,
  GraduationCap,
  Settings,
  Info,
  ChevronRight,
} from 'lucide-react';
import { Language, NavSection } from '../types';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface SidebarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  currentLang: Language;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onNavigate,
  currentLang,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const t = currentLang === 'hi' ? hi : en;

  const navItems: Array<{ id: NavSection; label: string; icon: React.FC<{ className?: string }>; badge?: string }> = [
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { id: 'generator', label: t.navGenerator, icon: KeyRound, badge: 'PRO' },
    { id: 'bulk', label: t.navBulk, icon: ListOrdered },
    { id: 'passphrase', label: t.navPassphrase, icon: BookOpenCheck },
    { id: 'pin', label: t.navPin, icon: Hash },
    { id: 'analyzer', label: t.navAnalyzer, icon: ShieldCheck },
    { id: 'history', label: t.navHistory, icon: History },
    { id: 'favorites', label: t.navFavorites, icon: Star },
    { id: 'vault', label: t.navVault, icon: Lock, badge: 'AES' },
    { id: 'tools', label: t.navTools, icon: Wrench },
    { id: 'qr', label: t.navQr, icon: QrCode },
    { id: 'learn', label: t.navLearn, icon: GraduationCap },
    { id: 'settings', label: t.navSettings, icon: Settings },
    { id: 'about', label: t.navAbout, icon: Info },
  ];

  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        id="desktop-sidebar"
        className="hidden md:flex flex-col w-64 border-r border-slate-800/80 bg-slate-950/70 backdrop-blur-md min-h-[calc(100vh-4rem)] p-4 space-y-1 select-none sticky top-16"
      >
        <div className="px-3 py-2 text-[11px] font-mono tracking-wider text-cyan-400/70 uppercase">
          Navigation Suite
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                id={`nav-${item.id}`}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-mono text-xs transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/10 border border-cyan-500/40 text-cyan-300 font-semibold shadow-md shadow-cyan-950/40'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/80 hover:border-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isActive ? 'text-cyan-400 scale-110' : 'text-slate-400 group-hover:text-cyan-300'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider ${
                      isActive
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-cyan-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Security Status Box */}
        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-emerald-400 font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Engine Status
            </span>
            <span>ACTIVE</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight">
            Crypto Web API active. Local memory isolated.
          </p>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />

          {/* Drawer Content */}
          <div className="relative flex-1 max-w-xs w-full bg-slate-950 border-r border-slate-800 p-4 flex flex-col space-y-3 z-10 overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">
                SecureGen X Menu
              </span>
              <button
                onClick={onCloseMobile}
                className="p-1 rounded bg-slate-900 text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <nav className="space-y-1.5 flex-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-mono text-xs transition-all ${
                      isActive
                        ? 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-cyan-400" />
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 opacity-50" />
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
};
