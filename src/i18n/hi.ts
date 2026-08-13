import { TranslationKey } from './en';

export const hi: Record<TranslationKey, string> = {
  // Brand
  appName: 'SecureGen X',
  tagline: 'जनरेट करें। सुरक्षित करें। नियंत्रित करें।',
  badgePrivate: 'निजी • स्थानीय • सुरक्षित',

  // Nav
  navDashboard: 'डैशबोर्ड',
  navGenerator: 'पासवर्ड जनरेटर',
  navBulk: 'बल्क जनरेटर',
  navPassphrase: 'पासफ्रेज (Passphrase)',
  navPin: 'पिन जनरेटर',
  navAnalyzer: 'पासवर्ड विश्लेषक',
  navHistory: 'पासवर्ड इतिहास',
  navFavorites: 'सहेजे गए पासवर्ड',
  navVault: 'स्थानीय तिजोरी (Vault)',
  navTools: 'सुरक्षा उपकरण',
  navQr: 'सुरक्षित क्यूआर कोड',
  navLearn: 'सुरक्षा सीखें',
  navSettings: 'सेटिंग्स',
  navAbout: 'हमारे बारे में',

  // Common actions
  generate: 'सुरक्षित पासवर्ड जनरेट करें',
  copy: 'कॉपी करें',
  copied: 'क्लिपबोर्ड पर कॉपी हो गया!',
  copiedWithTimeout: 'कॉपी हुआ! {sec} सेकंड में क्लिपबोर्ड से हट जाएगा',
  reveal: 'दिखाएं',
  hide: 'छिपाएं',
  regenerate: 'पुनः जनरेट करें',
  favorite: 'पसंदीदा में जोड़ें',
  unfavorite: 'पसंदीदा से हटाएं',
  delete: 'हटाएं',
  clear: 'साफ़ करें',
  clearAll: 'सभी साफ़ करें',
  export: 'निर्यात (Export)',
  import: 'आयात (Import)',
  save: 'सहेजें',
  cancel: 'रद्द करें',
  confirm: 'पुष्टि करें',
  search: 'खोजें...',
  close: 'बंद करें',
  lock: 'तिजोरी लॉक करें',
  unlock: 'तिजोरी अनलॉक करें',

  // Hero
  heroHeading: 'मजबूत पासवर्ड बनाएं, बिना किसी सर्वर को भेजे।',
  heroSubtitle: 'अपने ब्राउज़र में ही क्रिप्टोग्राफिक पासवर्ड बनाएं, एंट्रॉपी का विश्लेषण करें और खातों को सुरक्षित रखें।',
  heroBtnGenerate: 'पासवर्ड जनरेट करें',
  heroBtnTools: 'सुरक्षा उपकरण देखें',
  stat256Bit: '256-बिट ब्राउज़र सुरक्षा',
  statLocal: '100% स्थानीय जनरेशन',
  statNoAccount: 'खाते की आवश्यकता नहीं',
  statNoApi: 'API की आवश्यकता नहीं',

  // Generator
  length: 'पासवर्ड की लंबाई',
  uppercase: 'बड़े अक्षर (A-Z)',
  lowercase: 'छोटे अक्षर (a-z)',
  numbers: 'संख्याएं (0-9)',
  symbols: 'प्रतीक (!@#$%^&*)',
  avoidSimilar: 'समान दिखने वाले वर्णों से बचें (i, l, 1, L, o, 0, O)',
  avoidAmbiguous: 'अस्पष्ट प्रतीकों से बचें ({ } [ ] / \\ \' " ~ , ; . < >)',
  requireEachGroup: 'प्रत्येक चयनित समूह से कम से कम एक वर्ण आवश्यक है',
  excludeChars: 'विशेष वर्णों को बाहर रखें',
  customSymbols: 'कस्टम प्रतीक सेट',
  advancedOptions: 'उन्नत विकल्प',

  // Analyzer
  strength: 'मजबूती',
  veryWeak: 'बहुत कमजोर',
  weak: 'कमजोर',
  fair: 'सामान्य',
  strong: 'मजबूत',
  veryStrong: 'अत्यंत मजबूत',
  entropyLabel: 'अनुमानित एंट्रॉपी',
  entropyBits: '{bits} बिट्स',
  poolSize: 'वर्ण पूल का आकार',
  diversity: 'वर्ण विविधता',
  recommendations: 'सुझाव',
  warnings: 'चेतावनी',
  localAnalysisNotice: 'विश्लेषण 100% आपके ब्राउज़र में होता है। पासवर्ड कभी भी कहीं नहीं भेजे जाते।',

  // Bulk
  bulkTitle: 'बल्क पासवर्ड जनरेटर',
  bulkQuantity: 'पासवर्ड की संख्या',
  copyAll: 'सभी कॉपी करें',
  downloadTxt: 'TXT डाउनलोड करें',
  downloadCsv: 'CSV डाउनलोड करें',
  downloadWarning: 'डाउनलोड की गई फाइलें आपकी स्थानीय स्टोरेज में अनएन्क्रिप्टेड रहेंगी। सावधानी बरतें।',

  // Passphrase
  passphraseTitle: 'सुरक्षित पासफ्रेज जनरेटर',
  wordCount: 'शब्दों की संख्या',
  separator: 'विभाजक (Separator)',
  capitalize: 'अक्षरों को बड़ा करें',
  addNumber: 'यादृच्छिक संख्या जोड़ें',
  addSymbol: 'यादृच्छिक प्रतीक जोड़ें',

  // PIN
  pinTitle: 'क्रिप्टोग्राफिक पिन जनरेटर',
  pinDigits: 'पिन की लंबाई',
  avoidRepeatedDigits: 'दोहराए गए अंकों से बचें',
  avoidSequentialDigits: 'क्रमबद्ध अंकों से बचें (जैसे 1234, 9876)',

  // History & Favorites
  historyTitle: 'पासवर्ड इतिहास',
  historyDisabledNotice: 'पासवर्ड इतिहास वर्तमान में बंद है। जनरेट किए गए पासवर्ड सहेजे नहीं जाएंगे।',
  historyWarning: 'पासवर्ड इतिहास संवेदनशील डेटा को उजागर कर सकता है। असली पासवर्ड बनाते समय इसे साफ़ करें या बंद रखें।',
  favoritesTitle: 'सहेजे गए पासवर्ड',
  favoritesWarning: 'स्थानीय स्टोरेज सहेजे गए पासवर्ड को उजागर कर सकती है। केवल सुरक्षित उपकरणों पर ही उपयोग करें।',

  // Vault
  vaultTitle: 'एन्क्रिप्टेड लोकल वॉल्ट',
  vaultNotice: 'लोकल वॉल्ट सुरक्षा PBKDF2 कुंजी निष्कर्षण और AES-GCM 256-बिट एन्क्रिप्शन पर आधारित है।',
  masterPassword: 'मास्टर पासवर्ड',
  setMasterPassword: 'मास्टर पासवर्ड सेट करें',
  enterMasterPassword: 'मास्टर पासवर्ड दर्ज करें',
  unlockVault: 'वॉल्ट अनलॉक करें',
  lockVault: 'वॉल्ट लॉक करें',
  addVaultEntry: 'नया प्रविष्टि जोड़ें',
  website: 'वेबसाइट / ऐप',
  username: 'उपयोगकर्ता नाम / ईमेल',
  password: 'पासवर्ड',
  notes: 'नोट्स',
  deleteVaultWarning: 'क्या आप वाकई संपूर्ण वॉल्ट हटाना चाहते हैं? सभी सहेजी गई जानकारी स्थायी रूप से हटा दी जाएगी।',

  // Tools
  randomString: 'रैंडम स्ट्रिंग जनरेटर',
  randomNumber: 'रैंडम नंबर जनरेटर',
  minVal: 'न्यूनतम मान',
  maxVal: 'अधिकतम मान',
  secureQr: 'सुरक्षित क्यूआर कोड जनरेटर',
  qrWarning: 'पासवर्ड या अति-संवेदनशील जानकारी को क्यूआर कोड में रखने से बचें जब तक कि आप जोखिम न समझते हों।',

  // Dashboard Overview
  overviewTitle: 'सुरक्षा कमांड डैशबोर्ड',
  passwordsGenerated: 'जनरेट किए गए पासवर्ड',
  strongRate: 'मजबूत पासवर्ड दर',
  avgLength: 'औसत लंबाई',
  historyCount: 'इतिहास आइटम',
  favoriteCount: 'सहेजे गए पसंदीदा',
  overallScore: 'सुरक्षा स्कोर',
  localPrivacyBadge: '100% स्थानीय गोपनीयता की गारंटी',

  // Settings
  settingsTitle: 'सेटिंग्स केंद्र',
  theme: 'थीम',
  dark: 'डार्क',
  light: 'लाइट',
  system: 'सिस्टम',
  language: 'भाषा',
  english: 'English',
  hindi: 'हिंदी (Hindi)',
  autoClear: 'ऑटो क्लिपबोर्ड साफ़ करें',
  never: 'कभी नहीं',
  sec30: '30 सेकंड',
  sec60: '60 सेकंड',
  min5: '5 मिनट',
  clearData: 'सभी स्थानीय डेटा साफ़ करें',
  clearDataConfirm: 'यह इस ब्राउज़र से इतिहास, पसंदीदा, सेटिंग्स और वॉल्ट डेटा को स्थायी रूप से हटा देगा।',
  devControls: 'स्थानीय डेवलपर / उन्नत सेटिंग्स',

  // Learn
  learnTitle: 'साइबर सुरक्षा शिक्षा और एंट्रॉपी गाइड',
  whatIsEntropy: 'पासवर्ड एंट्रॉपी क्या है?',
  entropyExplanation: 'एंट्रॉपी पासवर्ड की अप्रत्याशितता को बिट्स में मापती है। प्रत्येक अतिरिक्त बिट एंट्रॉपी पासवर्ड का अनुमान लगाना दोगुना कठिन बना देती है।',

  // Footer / About
  aboutTitle: 'SecureGen X के बारे में',
  disclaimerText: 'SecureGen X पूरी तरह से वेब क्रिप्टो एपीआई का उपयोग करके आपके ब्राउज़र में काम करता है। कोई पासवर्ड या डेटा सर्वर पर नहीं भेजा जाता।',
  disclaimerNotice: 'SecureGen X किसी भी पासवर्ड के अटूट होने की गारंटी नहीं देता है। सुरक्षा आपके खाते की सेटिंग्स और डिवाइस स्वच्छता पर भी निर्भर करती है।',

  // Command palette
  commandPalette: 'कमांड पैलेट',
  pressToOpen: 'कमांड पैलेट खोलने के लिए Ctrl + K दबाएं',
  noResults: 'कोई परिणाम नहीं मिला।',
};
