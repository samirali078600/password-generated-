import { AppSettings, HistoryItem, EncryptedVaultPayload } from '../types';

const SETTINGS_KEY = 'securegen_x_settings_v1';
const HISTORY_KEY = 'securegen_x_history_v1';
const FAVORITES_KEY = 'securegen_x_favorites_v1';
const VAULT_KEY = 'securegen_x_vault_payload_v1';
const STATS_KEY = 'securegen_x_stats_v1';

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  language: 'en',
  animations: true,
  background3D: {
    enabled: true,
    particleDensity: 'medium',
    animation: true,
    mouseParallax: true,
    performanceMode: false,
  },
  compactMode: false,
  historyEnabled: true,
  autoClearClipboard: 30, // 30 seconds
  hidePasswordByDefault: false,
  vaultLockTimeout: 5, // 5 minutes
  defaultOptions: {
    length: 18,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    avoidSimilar: false,
    avoidAmbiguous: false,
    excludeChars: '',
    customSymbols: '',
    requireEachGroup: true,
  },
  maxPasswordLength: 128,
  maxBulkCount: 100,
  enableVault: true,
};

export interface AppStats {
  totalGenerated: number;
  strongGenerated: number;
  totalLengthSum: number;
}

// ================= SETTINGS =================

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch (err) {
    console.error('Failed to load settings', err);
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error('Failed to save settings', err);
  }
}

// ================= STATS =================

export function loadStats(): AppStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return { totalGenerated: 0, strongGenerated: 0, totalLengthSum: 0 };
    return JSON.parse(raw);
  } catch {
    return { totalGenerated: 0, strongGenerated: 0, totalLengthSum: 0 };
  }
}

export function recordGeneratedPasswordStat(length: number, score: number): void {
  const stats = loadStats();
  stats.totalGenerated += 1;
  stats.totalLengthSum += length;
  if (score >= 70) {
    stats.strongGenerated += 1;
  }
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats', e);
  }
}

// ================= HISTORY =================

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addHistoryItem(item: Omit<HistoryItem, 'id' | 'timestamp'>): HistoryItem | null {
  const settings = loadSettings();
  if (!settings.historyEnabled) {
    // DO NOT store if history is OFF
    return null;
  }

  const history = loadHistory();
  const newItem: HistoryItem = {
    ...item,
    id: `hist_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    timestamp: Date.now(),
  };

  // Keep max 100 history items locally
  const updated = [newItem, ...history].slice(0, 100);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save history', e);
  }
  return newItem;
}

export function deleteHistoryItem(id: string): void {
  const history = loadHistory();
  const filtered = history.filter((item) => item.id !== id);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.error('Failed to delete history item', e);
  }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (e) {
    console.error('Failed to clear history', e);
  }
}

// ================= FAVORITES =================

export function loadFavorites(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleFavoriteItem(item: Omit<HistoryItem, 'id' | 'timestamp'>): boolean {
  const favs = loadFavorites();
  const existingIdx = favs.findIndex((f) => f.password === item.password);

  if (existingIdx >= 0) {
    // Remove
    favs.splice(existingIdx, 1);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
    } catch (e) {
      console.error('Failed to update favorites', e);
    }
    return false;
  } else {
    // Add
    const newFav: HistoryItem = {
      ...item,
      id: `fav_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      timestamp: Date.now(),
      isFavorite: true,
    };
    favs.unshift(newFav);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
    } catch (e) {
      console.error('Failed to update favorites', e);
    }
    return true;
  }
}

export function isPasswordFavorite(password: string): boolean {
  const favs = loadFavorites();
  return favs.some((f) => f.password === password);
}

// ================= ENCRYPTED VAULT PAYLOAD =================

export function loadVaultPayload(): EncryptedVaultPayload | null {
  try {
    const raw = localStorage.getItem(VAULT_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveVaultPayload(payload: EncryptedVaultPayload): void {
  try {
    localStorage.setItem(VAULT_KEY, JSON.stringify(payload));
  } catch (e) {
    console.error('Failed to save vault payload', e);
  }
}

export function deleteVaultPayload(): void {
  try {
    localStorage.removeItem(VAULT_KEY);
  } catch (e) {
    console.error('Failed to delete vault payload', e);
  }
}

// ================= CLEAR ALL DATA =================

export function clearAllLocalData(): void {
  try {
    localStorage.removeItem(SETTINGS_KEY);
    localStorage.removeItem(HISTORY_KEY);
    localStorage.removeItem(FAVORITES_KEY);
    localStorage.removeItem(VAULT_KEY);
    localStorage.removeItem(STATS_KEY);
  } catch (e) {
    console.error('Failed to clear local data', e);
  }
}
