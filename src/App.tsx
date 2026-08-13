import React, { useState, useEffect, useCallback } from 'react';
import { NavSection, Language, ToastMessage, AppSettings } from './types';
import { loadSettings, saveSettings } from './utils/storage';
import { Background3D } from './components/Background3D';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/ToastContainer';
import { CommandPalette } from './components/CommandPalette';
import { ShortcutsModal } from './components/modals/ShortcutsModal';

// Views
import { Dashboard } from './components/Dashboard';
import { Generator } from './components/Generator';
import { PassphraseGen } from './components/PassphraseGen';
import { PinGenerator } from './components/PinGenerator';
import { AnalyzerView } from './components/AnalyzerView';
import { VaultView } from './components/VaultView';
import { BulkGenerator } from './components/BulkGenerator';
import { SecurityTools } from './components/SecurityTools';
import { SecureQr } from './components/SecureQr';
import { LearnSecurity } from './components/LearnSecurity';
import { HistoryView } from './components/HistoryView';
import { SettingsView } from './components/SettingsView';
import { AboutView } from './components/AboutView';

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(loadSettings);
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentLang: Language = settings.language;
  const isDarkMode = settings.theme === 'dark';

  // Apply dark class to document body/html
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Handle toast notifications
  const handleToast = useCallback((message: string, type: 'success' | 'warning' | 'error' | 'info' = 'info') => {
    const newToast: ToastMessage = {
      id: `toast_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      message,
      type,
    };
    setToasts((prev) => [...prev, newToast]);

    // If autoClearClipboard is enabled and it's a copy toast, clear clipboard after timeout
    if (type === 'success' && message.toLowerCase().includes('copied') && settings.autoClearClipboard > 0) {
      setTimeout(() => {
        navigator.clipboard.writeText('');
        setToasts((prev) => [
          ...prev,
          {
            id: `toast_clear_${Date.now()}`,
            message: `Clipboard auto-cleared after ${settings.autoClearClipboard}s`,
            type: 'info',
          },
        ]);
      }, settings.autoClearClipboard * 1000);
    }
  }, [settings.autoClearClipboard]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Handle settings update
  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  // Toggle or Set Language
  const handleSetLang = (lang?: Language) => {
    const nextLang: Language = lang || (currentLang === 'en' ? 'hi' : 'en');
    const updated = { ...settings, language: nextLang };
    handleUpdateSettings(updated);
    handleToast(`Language switched to ${nextLang === 'en' ? 'English' : 'Hindi (हिंदी)'}`, 'info');
  };

  // Toggle Theme
  const handleToggleTheme = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    const updated = { ...settings, theme: nextTheme };
    handleUpdateSettings(updated);
  };

  // Keyboard Shortcuts (Ctrl+K, etc.)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'g') {
        e.preventDefault();
        setActiveSection('generator');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative overflow-x-hidden ${isDarkMode ? 'dark' : 'light'}`}>
      
      {/* Three.js Animated 3D Cyber Background */}
      <Background3D options={settings.background3D} isDarkMode={isDarkMode} />

      {/* Top Fixed Navigation Header */}
      <Navbar
        activeSection={activeSection}
        currentSection={activeSection}
        onNavigate={setActiveSection}
        currentLang={currentLang}
        onLanguageChange={(lang) => handleSetLang(lang)}
        onToggleLang={() => handleSetLang()}
        theme={settings.theme}
        themeMode={settings.theme}
        onThemeChange={() => handleToggleTheme()}
        onToggleTheme={handleToggleTheme}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      {/* Main Responsive Body Layout */}
      <div className="flex-1 flex pt-16 relative z-10">
        
        {/* Desktop Sidebar Navigation */}
        <Sidebar
          activeSection={activeSection}
          onNavigate={setActiveSection}
          currentLang={currentLang}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Dynamic View Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full pb-24 md:pb-12">
          {activeSection === 'dashboard' && (
            <Dashboard currentLang={currentLang} onNavigate={setActiveSection} />
          )}

          {activeSection === 'generator' && (
            <Generator
              currentLang={currentLang}
              defaultOptions={settings.defaultOptions}
              autoClearSec={settings.autoClearClipboard}
              onToast={handleToast}
              maxLen={settings.maxPasswordLength}
            />
          )}

          {activeSection === 'passphrase' && (
            <PassphraseGen currentLang={currentLang} onToast={handleToast} />
          )}

          {activeSection === 'pin' && (
            <PinGenerator currentLang={currentLang} onToast={handleToast} />
          )}

          {activeSection === 'analyzer' && (
            <AnalyzerView currentLang={currentLang} />
          )}

          {activeSection === 'vault' && (
            <VaultView currentLang={currentLang} onToast={handleToast} />
          )}

          {activeSection === 'bulk' && (
            <BulkGenerator
              currentLang={currentLang}
              defaultOptions={settings.defaultOptions}
              onToast={handleToast}
              maxBulkLimit={settings.maxBulkCount}
            />
          )}

          {activeSection === 'tools' && (
            <SecurityTools currentLang={currentLang} onToast={handleToast} />
          )}

          {activeSection === 'qr' && (
            <SecureQr currentLang={currentLang} onToast={handleToast} />
          )}

          {activeSection === 'learn' && (
            <LearnSecurity currentLang={currentLang} />
          )}

          {activeSection === 'history' && (
            <HistoryView currentLang={currentLang} onToast={handleToast} initialTab="history" />
          )}

          {activeSection === 'favorites' && (
            <HistoryView currentLang={currentLang} onToast={handleToast} initialTab="favorites" />
          )}

          {activeSection === 'settings' && (
            <SettingsView
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              currentLang={currentLang}
              onToast={handleToast}
            />
          )}

          {activeSection === 'about' && (
            <AboutView currentLang={currentLang} />
          )}
        </main>
      </div>

      {/* Toast Notification Layer */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Global Command Palette Modal */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={setActiveSection}
        currentLang={currentLang}
        onToggleTheme={handleToggleTheme}
        onLanguageChange={(lang) => handleSetLang(lang)}
      />

      {/* Keyboard Shortcuts Dialog */}
      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
        currentLang={currentLang}
      />
    </div>
  );
}
