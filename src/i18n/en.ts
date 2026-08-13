export const en = {
  // Brand
  appName: 'SecureGen X',
  tagline: 'Generate. Protect. Control.',
  badgePrivate: 'PRIVATE • LOCAL • SECURE',

  // Nav
  navDashboard: 'Dashboard',
  navGenerator: 'Password Generator',
  navBulk: 'Bulk Generator',
  navPassphrase: 'Passphrase',
  navPin: 'PIN Generator',
  navAnalyzer: 'Password Analyzer',
  navHistory: 'Password History',
  navFavorites: 'Saved Passwords',
  navVault: 'Local Vault',
  navTools: 'Security Tools',
  navQr: 'Secure QR Code',
  navLearn: 'Learn Security',
  navSettings: 'Settings',
  navAbout: 'About',

  // Common actions
  generate: 'Generate Secure Password',
  copy: 'Copy',
  copied: 'Copied to Clipboard!',
  copiedWithTimeout: 'Copied! Will clear from clipboard in {sec}s',
  reveal: 'Reveal',
  hide: 'Hide',
  regenerate: 'Regenerate',
  favorite: 'Favorite',
  unfavorite: 'Unfavorite',
  delete: 'Delete',
  clear: 'Clear',
  clearAll: 'Clear All',
  export: 'Export',
  import: 'Import',
  save: 'Save',
  cancel: 'Cancel',
  confirm: 'Confirm',
  search: 'Search...',
  close: 'Close',
  lock: 'Lock Vault',
  unlock: 'Unlock Vault',

  // Hero
  heroHeading: 'Create Strong Passwords Without Sending Them Anywhere.',
  heroSubtitle: 'Generate cryptographic passwords, analyze entropy, and protect your accounts directly inside your browser.',
  heroBtnGenerate: 'Generate Password',
  heroBtnTools: 'Explore Security Tools',
  stat256Bit: '256-bit Browser Security',
  statLocal: '100% Local Generation',
  statNoAccount: 'No Account Required',
  statNoApi: 'No API Required',

  // Generator
  length: 'Password Length',
  uppercase: 'Uppercase (A-Z)',
  lowercase: 'Lowercase (a-z)',
  numbers: 'Numbers (0-9)',
  symbols: 'Symbols (!@#$%^&*)',
  avoidSimilar: 'Avoid Similar Characters (i, l, 1, L, o, 0, O)',
  avoidAmbiguous: 'Avoid Ambiguous Symbols ({ } [ ] / \\ \' " ~ , ; . < >)',
  requireEachGroup: 'Require at least one character from each selected group',
  excludeChars: 'Exclude Specific Characters',
  customSymbols: 'Custom Symbol Set',
  advancedOptions: 'Advanced Options',

  // Analyzer
  strength: 'Strength',
  veryWeak: 'Very Weak',
  weak: 'Weak',
  fair: 'Fair',
  strong: 'Strong',
  veryStrong: 'Very Strong',
  entropyLabel: 'Estimated Entropy',
  entropyBits: '{bits} bits',
  poolSize: 'Character Pool',
  diversity: 'Character Variety',
  recommendations: 'Recommendations',
  warnings: 'Warnings',
  localAnalysisNotice: 'Analysis happens 100% locally in your browser. Passwords are never transmitted.',

  // Bulk
  bulkTitle: 'Bulk Password Generator',
  bulkQuantity: 'Number of Passwords',
  copyAll: 'Copy All',
  downloadTxt: 'Download TXT',
  downloadCsv: 'Download CSV',
  downloadWarning: 'Downloading generated passwords creates an unencrypted file on your local storage. Handle with care.',

  // Passphrase
  passphraseTitle: 'Secure Passphrase Generator',
  wordCount: 'Number of Words',
  separator: 'Separator',
  capitalize: 'Capitalize Words',
  addNumber: 'Include Random Number',
  addSymbol: 'Include Random Symbol',

  // PIN
  pinTitle: 'Cryptographic PIN Generator',
  pinDigits: 'PIN Length',
  avoidRepeatedDigits: 'Avoid Repeated Digits',
  avoidSequentialDigits: 'Avoid Sequential Digits (e.g. 1234, 9876)',

  // History & Favorites
  historyTitle: 'Password History',
  historyDisabledNotice: 'Password history is currently disabled. Passwords generated will not be saved.',
  historyWarning: 'Password history can expose sensitive credentials. Disable history or clear regularly when generating real passwords.',
  favoritesTitle: 'Saved Passwords',
  favoritesWarning: 'Local storage may expose saved passwords to anyone with physical or administrative access to this browser profile.',

  // Vault
  vaultTitle: 'Encrypted Local Vault',
  vaultNotice: 'Local vault security relies on PBKDF2 key derivation and AES-GCM 256-bit Web Crypto encryption inside your browser memory. Security depends on your device health.',
  masterPassword: 'Master Password',
  setMasterPassword: 'Set Master Password',
  enterMasterPassword: 'Enter Master Password',
  unlockVault: 'Unlock Vault',
  lockVault: 'Lock Vault',
  addVaultEntry: 'Add New Entry',
  website: 'Website / App',
  username: 'Username / Email',
  password: 'Password',
  notes: 'Notes',
  deleteVaultWarning: 'Are you sure you want to delete the entire Local Vault? All encrypted entries will be permanently deleted.',

  // Tools
  randomString: 'Random String Generator',
  randomNumber: 'Random Number Generator',
  minVal: 'Minimum Value',
  maxVal: 'Maximum Value',
  secureQr: 'Secure QR Code Generator',
  qrWarning: 'Do not place passwords or highly sensitive secrets into QR codes unless you understand physical and visual exposure risks.',

  // Dashboard Overview
  overviewTitle: 'Security Command Dashboard',
  passwordsGenerated: 'Passwords Generated',
  strongRate: 'Strong Passwords Rate',
  avgLength: 'Average Length',
  historyCount: 'History Items',
  favoriteCount: 'Saved Favorites',
  overallScore: 'Security Score',
  localPrivacyBadge: '100% Local Privacy Guaranteed',

  // Settings
  settingsTitle: 'Settings Center',
  theme: 'Theme',
  dark: 'Dark',
  light: 'Light',
  system: 'System',
  language: 'Language',
  english: 'English',
  hindi: 'Hindi (हिंदी)',
  autoClear: 'Auto Clear Clipboard',
  never: 'Never',
  sec30: '30 Seconds',
  sec60: '60 Seconds',
  min5: '5 Minutes',
  clearData: 'Clear All Local Data',
  clearDataConfirm: 'This will permanently delete local history, favorites, settings, and vault data from this browser.',
  devControls: 'Local Developer / Advanced Settings',

  // Learn
  learnTitle: 'Cybersecurity Education & Entropy Guide',
  whatIsEntropy: 'What is Password Entropy?',
  entropyExplanation: 'Entropy measures the unpredictability of a password in bits. Each additional bit of entropy doubles the number of guesses required to brute-force a password.',
  
  // Footer / About
  aboutTitle: 'About SecureGen X',
  disclaimerText: 'SecureGen X operates purely client-side using the Web Crypto API. No passwords, statistics, or vault data are ever transmitted to external servers.',
  disclaimerNotice: 'SecureGen X does not guarantee that any password is unbreakable. Security depends on account service policies, MFA enforcement, device hygiene, and user behavior.',

  // Command palette
  commandPalette: 'Command Palette',
  pressToOpen: 'Press Ctrl + K to open command palette',
  noResults: 'No commands found.',
};

export type TranslationKey = keyof typeof en;
