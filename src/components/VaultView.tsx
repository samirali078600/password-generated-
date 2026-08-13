import React, { useState, useEffect } from 'react';
import {
  Lock,
  Unlock,
  KeyRound,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Copy,
  AlertTriangle,
  Globe,
  User,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Search,
  Pencil,
} from 'lucide-react';
import { VaultEntry, EncryptedVaultPayload, Language } from '../types';
import { encryptVaultData, decryptVaultData } from '../utils/crypto';
import { loadVaultPayload, saveVaultPayload, deleteVaultPayload } from '../utils/storage';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface VaultViewProps {
  currentLang: Language;
  onToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

export const VaultView: React.FC<VaultViewProps> = ({ currentLang, onToast }) => {
  const t = currentLang === 'hi' ? hi : en;

  const [vaultPayload, setVaultPayload] = useState<EncryptedVaultPayload | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [masterPassword, setMasterPassword] = useState('');
  const [unlockedEntries, setUnlockedEntries] = useState<VaultEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Form states for adding/editing entry
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [url, setUrl] = useState('');
  const [notes, setNotes] = useState('');

  const [revealedPasswords, setRevealedPasswords] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const payload = loadVaultPayload();
    setVaultPayload(payload);
  }, []);

  // Unlock Vault
  const handleUnlock = async () => {
    if (!masterPassword) return;
    if (!vaultPayload) {
      // First time setup! Initialize vault with master password
      const initialEntries: VaultEntry[] = [];
      try {
        const payload = await encryptVaultData(masterPassword, initialEntries);
        saveVaultPayload(payload);
        setVaultPayload(payload);
        setUnlockedEntries(initialEntries);
        setIsUnlocked(true);
        onToast('Local Vault initialized & unlocked', 'success');
      } catch (e) {
        onToast('Failed to initialize vault', 'error');
      }
      return;
    }

    try {
      const data = await decryptVaultData(masterPassword, vaultPayload);
      setUnlockedEntries(data);
      setIsUnlocked(true);
      onToast('Vault unlocked successfully', 'success');
    } catch (err) {
      onToast('Invalid Master Password', 'error');
    }
  };

  // Lock Vault
  const handleLock = () => {
    setIsUnlocked(false);
    setUnlockedEntries([]);
    setMasterPassword('');
    setShowAddForm(false);
    setEditingId(null);
    onToast('Vault locked', 'info');
  };

  // Start editing entry
  const handleStartEdit = (entry: VaultEntry) => {
    setEditingId(entry.id);
    setTitle(entry.title);
    setUsername(entry.username);
    setPassword(entry.password);
    setUrl(entry.url || '');
    setNotes(entry.notes || '');
    setShowAddForm(true);
  };

  // Add or Update Vault Entry
  const handleSaveEntry = async () => {
    if (!title || !password) {
      onToast('Title and Password are required', 'warning');
      return;
    }

    let updated: VaultEntry[];

    if (editingId) {
      updated = unlockedEntries.map((e) =>
        e.id === editingId
          ? { ...e, title, username, password, url, notes, updatedAt: Date.now() }
          : e
      );
    } else {
      const newEntry: VaultEntry = {
        id: `v_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        title,
        username,
        password,
        url,
        notes,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      updated = [newEntry, ...unlockedEntries];
    }

    try {
      const payload = await encryptVaultData(masterPassword, updated);
      saveVaultPayload(payload);
      setVaultPayload(payload);
      setUnlockedEntries(updated);

      // Reset form
      setTitle('');
      setUsername('');
      setPassword('');
      setUrl('');
      setNotes('');
      setShowAddForm(false);
      setEditingId(null);

      onToast(editingId ? 'Vault entry updated' : 'Vault entry encrypted & saved', 'success');
    } catch (e) {
      onToast('Failed to encrypt entry', 'error');
    }
  };

  // Delete Vault Entry
  const handleDeleteEntry = async (id: string) => {
    const updated = unlockedEntries.filter((e) => e.id !== id);
    try {
      const payload = await encryptVaultData(masterPassword, updated);
      saveVaultPayload(payload);
      setVaultPayload(payload);
      setUnlockedEntries(updated);
      onToast('Entry deleted', 'info');
    } catch (e) {
      onToast('Failed to update vault', 'error');
    }
  };

  // Delete Entire Vault
  const handleDeleteVault = () => {
    if (confirm(t.deleteVaultWarning)) {
      deleteVaultPayload();
      setVaultPayload(null);
      setIsUnlocked(false);
      setUnlockedEntries([]);
      setMasterPassword('');
      onToast('Vault permanently deleted', 'info');
    }
  };

  const toggleReveal = (id: string) => {
    setRevealedPasswords((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyText = (txt: string) => {
    navigator.clipboard.writeText(txt);
    onToast(t.copied, 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title & Lock Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
            <Lock className="w-6 h-6 text-cyan-400" />
            {t.vaultTitle}
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Client-side encrypted local credentials vault using PBKDF2 SHA-256 and AES-GCM Web Crypto.
          </p>
        </div>

        {isUnlocked && (
          <button
            onClick={handleLock}
            id="btn-lock-vault"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-mono text-xs font-bold transition-all shadow"
          >
            <Lock className="w-4 h-4" />
            {t.lockVault}
          </button>
        )}
      </div>

      {/* Security Notice */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 font-mono text-xs space-y-1">
        <div className="flex items-center gap-2 text-cyan-400 font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>AES-GCM 256-bit Web Crypto Architecture</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          {t.vaultNotice}
        </p>
      </div>

      {/* Locked State: Master Password Login / Setup */}
      {!isUnlocked ? (
        <div className="p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl max-w-md mx-auto space-y-5 text-center">
          
          <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="font-mono font-bold text-base text-white">
              {vaultPayload ? t.enterMasterPassword : t.setMasterPassword}
            </h3>
            <p className="text-xs text-slate-400 font-sans">
              {vaultPayload
                ? 'Enter master password to derive decryption key.'
                : 'Create a strong master password to initialize your encrypted vault.'}
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs text-left">
            <input
              type="password"
              value={masterPassword}
              onChange={(e) => setMasterPassword(e.target.value)}
              placeholder="Master Password..."
              onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 placeholder-slate-600 focus:outline-none focus:border-cyan-500 text-sm"
            />

            <button
              onClick={handleUnlock}
              id="btn-unlock-vault"
              className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold uppercase tracking-wider transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              <span>{vaultPayload ? t.unlockVault : 'Initialize Vault'}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Unlocked State: Vault Toolbar & List */
        <div className="space-y-4 animate-fade-in">
          
          {/* Vault Controls Header & Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs">
            <div className="flex items-center gap-2 flex-1 max-w-sm px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 focus-within:border-cyan-500">
              <Search className="w-4 h-4 text-slate-500 shrink-0" />
              <input
                type="text"
                placeholder="Search vault entries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent text-slate-200 placeholder-slate-600 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2">
              <span className="text-slate-400">Stored: {unlockedEntries.length}</span>

              <button
                onClick={() => {
                  setEditingId(null);
                  setTitle('');
                  setUsername('');
                  setPassword('');
                  setUrl('');
                  setNotes('');
                  setShowAddForm(!showAddForm);
                }}
                id="btn-add-vault-entry"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-colors"
              >
                <Plus className="w-4 h-4" />
                {t.addVaultEntry}
              </button>

              <button
                onClick={handleDeleteVault}
                id="btn-delete-vault"
                className="p-2 rounded-xl bg-slate-800 hover:bg-rose-900/40 text-slate-400 hover:text-rose-400 transition-colors"
                title="Wipe Vault"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Add / Edit Entry Form */}
          {showAddForm && (
            <div className="p-5 rounded-2xl bg-slate-900 border border-cyan-500/40 shadow-xl space-y-3 font-mono text-xs animate-fade-in">
              <h4 className="font-bold text-white text-sm">
                {editingId ? 'Edit Encrypted Entry' : 'New Encrypted Entry'}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Website / App Title (e.g. GitHub)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 focus:outline-none focus:border-cyan-500"
                />

                <input
                  type="text"
                  placeholder="Username / Email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 focus:outline-none focus:border-cyan-500"
                />

                <input
                  type="text"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 focus:outline-none focus:border-cyan-500"
                />

                <input
                  type="text"
                  placeholder="URL (optional)"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <textarea
                placeholder="Notes (optional)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 focus:outline-none focus:border-cyan-500"
              />

              <div className="flex justify-end gap-2 pt-1">
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingId(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  {t.cancel}
                </button>
                <button
                  onClick={handleSaveEntry}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold"
                >
                  {editingId ? 'Update Entry' : 'Encrypt & Save'}
                </button>
              </div>
            </div>
          )}

          {/* Entries Grid */}
          <div className="space-y-3">
            {unlockedEntries.length === 0 ? (
              <div className="p-12 text-center text-slate-500 font-mono text-xs rounded-2xl bg-slate-900 border border-slate-800">
                Your vault is empty. Click "+ Add New Entry" to store credentials safely.
              </div>
            ) : (
              unlockedEntries
                .filter((e) => {
                  if (!searchTerm) return true;
                  const term = searchTerm.toLowerCase();
                  return (
                    e.title.toLowerCase().includes(term) ||
                    e.username.toLowerCase().includes(term) ||
                    (e.url && e.url.toLowerCase().includes(term))
                  );
                })
                .map((entry) => (
                  <div
                    key={entry.id}
                    className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/30 space-y-2 font-mono text-xs transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-sm">{entry.title}</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleStartEdit(entry)}
                          className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                          title="Edit Entry"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteEntry(entry.id)}
                          className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
                          title={t.delete}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  {entry.username && (
                    <div className="flex items-center gap-2 text-slate-300">
                      <User className="w-3.5 h-3.5 text-slate-500" />
                      <span className="select-all">{entry.username}</span>
                      <button onClick={() => copyText(entry.username)} className="p-1 hover:text-cyan-400">
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-cyan-300">
                    <KeyRound className="w-3.5 h-3.5 text-slate-500" />
                    <span className="font-bold tracking-wider">
                      {revealedPasswords[entry.id] ? entry.password : '••••••••••••'}
                    </span>
                    <button
                      onClick={() => toggleReveal(entry.id)}
                      className="p-1 hover:text-cyan-400"
                    >
                      {revealedPasswords[entry.id] ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    </button>
                    <button onClick={() => copyText(entry.password)} className="p-1 hover:text-cyan-400">
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>

                  {entry.notes && (
                    <p className="text-[11px] text-slate-400 bg-slate-950 p-2 rounded-lg mt-1">
                      {entry.notes}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
