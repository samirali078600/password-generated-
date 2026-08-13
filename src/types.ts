export type ThemeMode = 'dark' | 'light' | 'system';
export type Language = 'en' | 'hi';

export type NavSection =
  | 'dashboard'
  | 'generator'
  | 'bulk'
  | 'passphrase'
  | 'pin'
  | 'analyzer'
  | 'history'
  | 'favorites'
  | 'vault'
  | 'tools'
  | 'qr'
  | 'learn'
  | 'settings'
  | 'about';

export interface GeneratorOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  avoidSimilar: boolean; // e.g. i, l, 1, L, o, 0, O
  avoidAmbiguous: boolean; // e.g. {} [] () / \ ' " ~ , ; . < >
  excludeChars: string;
  customSymbols: string;
  requireEachGroup: boolean;
}

export interface PasswordAnalysis {
  password: string;
  score: number; // 0 - 100
  rating: 'Very Weak' | 'Weak' | 'Fair' | 'Strong' | 'Very Strong';
  length: number;
  poolSize: number;
  entropy: number; // in bits
  diversityCount: number;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumbers: boolean;
  hasSymbols: boolean;
  repeatedChars: string[];
  sequentialPatterns: string[];
  commonPatterns: string[];
  breakdown: {
    lengthScore: number;
    complexityScore: number;
    uniquenessScore: number;
    patternScore: number;
  };
  recommendations: string[];
  warnings: string[];
}

export interface HistoryItem {
  id: string;
  password: string;
  type: 'password' | 'passphrase' | 'pin' | 'bulk' | 'string';
  timestamp: number;
  score: number;
  rating: string;
  isFavorite?: boolean;
}

export interface VaultEntry {
  id: string;
  title: string;
  username: string;
  password: string;
  url?: string;
  notes?: string;
  category?: 'login' | 'card' | 'note' | 'api';
  createdAt: number;
  updatedAt: number;
}

export interface EncryptedVaultPayload {
  salt: string; // base64
  iv: string;   // base64
  ciphertext: string; // base64
  updatedAt: number;
}

export interface Background3DOptions {
  enabled: boolean;
  particleDensity: 'low' | 'medium' | 'high';
  animation: boolean;
  mouseParallax: boolean;
  performanceMode: boolean;
}

export interface AppSettings {
  theme: ThemeMode;
  language: Language;
  
  // Interface
  animations: boolean;
  background3D: Background3DOptions;
  compactMode: boolean;

  // Security
  historyEnabled: boolean;
  autoClearClipboard: number; // in seconds (0 = never, 30, 60, 300)
  hidePasswordByDefault: boolean;
  vaultLockTimeout: number; // in minutes (1, 5, 15, 0 = never)

  // Default Generation Settings
  defaultOptions: GeneratorOptions;

  // Advanced / Dev Controls
  maxPasswordLength: number;
  maxBulkCount: number;
  enableVault: boolean;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

export type ToastMessage = Toast;

export interface AppStats {
  totalGenerated: number;
  strongGenerated: number;
  totalLengthSum: number;
}
