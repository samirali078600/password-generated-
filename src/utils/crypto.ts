import { GeneratorOptions, EncryptedVaultPayload } from '../types';

// Character Pools
export const UPPERCASE_SET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const LOWERCASE_SET = 'abcdefghijklmnopqrstuvwxyz';
export const NUMBERS_SET = '0123456789';
export const SYMBOLS_SET = '!@#$%^&*()_+-=[]{}|;:,.<>?/';

export const SIMILAR_CHARS = new Set(['i', 'l', '1', 'L', 'o', '0', 'O', 'I']);
export const AMBIGUOUS_CHARS = new Set(['{', '}', '[', ']', '(', ')', '/', '\\', '\'', '"', '~', ',', ';', '.', '<', '>']);

// EFF-Style Curated Wordlist for Passphrases (300+ distinct words)
export const EFF_WORDLIST = [
  'ability', 'account', 'actor', 'adapter', 'address', 'agent', 'airship', 'algebra', 'alliance', 'almanac',
  'amber', 'anchor', 'angel', 'animal', 'anthem', 'apollo', 'aquarium', 'arcade', 'arch', 'archive',
  'arctic', 'arena', 'armored', 'array', 'arrow', 'artwork', 'aspect', 'asset', 'asteroid', 'atlas',
  'atom', 'atrium', 'aurora', 'avatar', 'avenue', 'aviation', 'azimuth', 'badger', 'balance', 'balcony',
  'ballot', 'bamboo', 'banner', 'beacon', 'bedrock', 'bison', 'bitnet', 'blanket', 'blizzard', 'blossom',
  'blueprint', 'boulder', 'breeze', 'bridge', 'bronze', 'buffer', 'cactus', 'calibre', 'camper', 'canyon',
  'capital', 'capsule', 'caravan', 'cascade', 'castle', 'catalyst', 'cavern', 'celestial', 'center', 'channel',
  'chariot', 'chime', 'circuit', 'citadel', 'claw', 'climate', 'clover', 'cluster', 'cobalt', 'code',
  'coffee', 'comet', 'compass', 'concept', 'condor', 'conduit', 'copper', 'coral', 'cosmos', 'crater',
  'crest', 'crystal', 'cubit', 'cypress', 'cyber', 'dagger', 'data', 'daybreak', 'beacon', 'delta',
  'denim', 'desert', 'desk', 'dialect', 'diamond', 'digital', 'diorama', 'diplomat', 'disk', 'dock',
  'dolphin', 'domain', 'dragon', 'drift', 'dune', 'eagle', 'echo', 'eclipse', 'ecology', 'egret',
  'element', 'elemental', 'ellipse', 'emerald', 'engine', 'entropy', 'enzyme', 'epilogue', 'epoch', 'equation',
  'equinox', 'escape', 'ether', 'evolution', 'exodus', 'expedition', 'factor', 'falcon', 'fathom', 'feather',
  'fender', 'field', 'filter', 'firefly', 'fjord', 'flame', 'flask', 'flicker', 'flight', 'flint',
  'flora', 'flow', 'flux', 'flywheel', 'focus', 'forest', 'forge', 'fortress', 'fossil', 'fountain',
  'fractal', 'frequency', 'front', 'frost', 'fuel', 'fusion', 'galaxy', 'gambia', 'garnet', 'gateway',
  'gauge', 'gear', 'gemini', 'genesis', 'geode', 'glacier', 'glider', 'glow', 'granite', 'grid',
  'grove', 'guardian', 'gyro', 'harbor', 'harvest', 'haven', 'hawk', 'hazel', 'headline', 'helix',
  'helmet', 'heron', 'horizon', 'hub', 'husky', 'hybrid', 'hyper', 'iceberg', 'icon', 'ignite',
  'impact', 'impulse', 'index', 'indigo', 'infinity', 'ingress', 'inlet', 'input', 'insight', 'isotope',
  'ivory', 'jade', 'jaguar', 'journal', 'jungle', 'jupiter', 'keystone', 'kinetic', 'lagoon', 'lambda',
  'lantern', 'laser', 'latitude', 'lattice', 'lava', 'legacy', 'lens', 'leopard', 'level', 'beacon',
  'lighthouse', 'limit', 'linear', 'link', 'lion', 'liquid', 'lithium', 'logic', 'lunar', 'magnet',
  'mammoth', 'manifest', 'mantle', 'marble', 'matrix', 'meadow', 'mercury', 'meridian', 'meteor', 'metric',
  'micro', 'midway', 'mineral', 'mirror', 'momentum', 'monolith', 'monsoon', 'moonlight', 'mosaic', 'mountain',
  'nebula', 'neon', 'network', 'neutron', 'nexus', 'noble', 'nomad', 'nova', 'oasis', 'obsidian',
  'ocean', 'octane', 'odyssey', 'offset', 'olive', 'omega', 'omni', 'onyx', 'opal', 'open',
  'optics', 'oracle', 'orbit', 'orchard', 'origin', 'orion', 'osprey', 'outline', 'output', 'overlook',
  'oxygen', 'ozone', 'pacific', 'packet', 'paladin', 'palette', 'panther', 'paradox', 'parallel', 'parameter',
  'park', 'pathway', 'peak', 'pelican', 'pendant', 'penguin', 'perimeter', 'perspective', 'phantom', 'phase',
  'phoenix', 'photon', 'physics', 'pinnacle', 'pioneer', 'pipeline', 'pixel', 'planet', 'plasma', 'plateau',
  'plaza', 'polar', 'pollen', 'polygon', 'portal', 'prism', 'protocol', 'pulse', 'pyramid', 'quantum',
  'quartz', 'radar', 'radian', 'radius', 'rainforest', 'ranger', 'raster', 'ray', 'realm', 'recon',
  'vector', 'velocity', 'venture', 'vertex', 'vessel', 'vortex', 'vulcan', 'wave', 'zenith', 'zero'
];

/**
 * Generates an unbiased cryptographically random integer in [0, max - 1].
 * Avoids modulo bias via rejection sampling.
 */
export function getCryptoRandomInt(max: number): number {
  if (max <= 0) return 0;
  if (max === 1) return 0;

  const array = new Uint32Array(1);
  const maxUint32 = 0xffffffff;
  const limit = maxUint32 - (maxUint32 % max);

  while (true) {
    crypto.getRandomValues(array);
    if (array[0] < limit) {
      return array[0] % max;
    }
  }
}

/**
 * Generates an unbiased cryptographically random integer in [min, max] inclusive.
 */
export function getCryptoRandomRange(min: number, max: number): number {
  if (min >= max) return min;
  const range = max - min + 1;
  return min + getCryptoRandomInt(range);
}

/**
 * Cryptographically secure array shuffle using Fisher-Yates
 */
export function secureShuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = getCryptoRandomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Main Cryptographic Password Generator
 */
export function generateSecurePassword(options: GeneratorOptions): string {
  const {
    length,
    uppercase,
    lowercase,
    numbers,
    symbols,
    avoidSimilar,
    avoidAmbiguous,
    excludeChars,
    customSymbols,
    requireEachGroup,
  } = options;

  // Build character pools
  let uSet = uppercase ? UPPERCASE_SET : '';
  let lSet = lowercase ? LOWERCASE_SET : '';
  let nSet = numbers ? NUMBERS_SET : '';
  let sSet = symbols ? (customSymbols.trim() ? customSymbols.trim() : SYMBOLS_SET) : '';

  // Filter helper
  const filterSet = (str: string): string => {
    const excluded = new Set(excludeChars.split(''));
    return str
      .split('')
      .filter((ch) => {
        if (excluded.has(ch)) return false;
        if (avoidSimilar && SIMILAR_CHARS.has(ch)) return false;
        if (avoidAmbiguous && AMBIGUOUS_CHARS.has(ch)) return false;
        return true;
      })
      .join('');
  };

  uSet = filterSet(uSet);
  lSet = filterSet(lSet);
  nSet = filterSet(nSet);
  sSet = filterSet(sSet);

  const activeGroups = [uSet, lSet, nSet, sSet].filter((group) => group.length > 0);

  if (activeGroups.length === 0) {
    // Fallback if user excluded everything
    return 'SelectAtLeastOneCharGroup';
  }

  const combinedPool = activeGroups.join('');
  const passwordChars: string[] = [];

  // Guarantee at least 1 character from each active group if requested
  if (requireEachGroup && length >= activeGroups.length) {
    for (const group of activeGroups) {
      const charIndex = getCryptoRandomInt(group.length);
      passwordChars.push(group[charIndex]);
    }
  }

  // Fill remaining length
  while (passwordChars.length < length) {
    const charIndex = getCryptoRandomInt(combinedPool.length);
    passwordChars.push(combinedPool[charIndex]);
  }

  // Cryptographically shuffle to prevent structured placement of guaranteed group chars
  return secureShuffle(passwordChars).slice(0, length).join('');
}

/**
 * Passphrase Generator
 */
export function generatePassphrase(
  wordCount: number,
  separator: string,
  capitalize: boolean,
  addNumber: boolean,
  addSymbol: boolean
): string {
  const words: string[] = [];

  for (let i = 0; i < wordCount; i++) {
    const wordIdx = getCryptoRandomInt(EFF_WORDLIST.length);
    let word = EFF_WORDLIST[wordIdx];
    if (capitalize) {
      word = word.charAt(0).toUpperCase() + word.slice(1);
    }
    words.push(word);
  }

  let result = words.join(separator);

  if (addNumber) {
    const num = getCryptoRandomRange(10, 99);
    result += `${separator}${num}`;
  }

  if (addSymbol) {
    const symbols = '!@#$%^&*';
    const sym = symbols[getCryptoRandomInt(symbols.length)];
    result += `${separator}${sym}`;
  }

  return result;
}

/**
 * Secure PIN Generator
 */
export function generatePin(
  digits: number,
  avoidRepeated: boolean,
  avoidSequential: boolean
): string {
  let pin = '';
  let attempts = 0;

  while (pin.length < digits && attempts < 1000) {
    attempts++;
    const nextDigit = getCryptoRandomInt(10).toString();

    if (avoidRepeated && pin.includes(nextDigit)) {
      continue;
    }

    if (avoidSequential && pin.length > 0) {
      const prevDigit = parseInt(pin[pin.length - 1], 10);
      const current = parseInt(nextDigit, 10);
      // Check ascending or descending consecutive
      if (Math.abs(current - prevDigit) === 1) {
        continue;
      }
    }

    pin += nextDigit;
  }

  // Fallback if tight conditions couldn't be satisfied
  if (pin.length < digits) {
    pin = '';
    for (let i = 0; i < digits; i++) {
      pin += getCryptoRandomInt(10).toString();
    }
  }

  return pin;
}

/**
 * Secure Random String Generator
 */
export function generateRandomString(
  length: number,
  charset: string
): string {
  if (!charset) return '';
  const result: string[] = [];
  for (let i = 0; i < length; i++) {
    result.push(charset[getCryptoRandomInt(charset.length)]);
  }
  return result.join('');
}

// ======================= WEB CRYPTO VAULT ENCRYPTION =======================

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Derives AES-GCM Key using PBKDF2 (100,000 iterations)
 */
async function deriveVaultKey(masterPassword: string, salt: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const passwordKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(masterPassword),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    passwordKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * Encrypts data object into encrypted payload
 */
export async function encryptVaultData(masterPassword: string, data: any): Promise<EncryptedVaultPayload> {
  const salt = new Uint8Array(16);
  const iv = new Uint8Array(12);
  crypto.getRandomValues(salt);
  crypto.getRandomValues(iv);

  const key = await deriveVaultKey(masterPassword, salt);
  const enc = new TextEncoder();
  const jsonString = JSON.stringify(data);

  const encryptedBuffer = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: iv },
    key,
    enc.encode(jsonString)
  );

  return {
    salt: arrayBufferToBase64(salt.buffer),
    iv: arrayBufferToBase64(iv.buffer),
    ciphertext: arrayBufferToBase64(encryptedBuffer),
    updatedAt: Date.now(),
  };
}

/**
 * Decrypts encrypted payload using master password
 */
export async function decryptVaultData(
  masterPassword: string,
  encryptedPayload: { salt: string; iv: string; ciphertext: string }
): Promise<any> {
  const salt = new Uint8Array(base64ToArrayBuffer(encryptedPayload.salt));
  const iv = new Uint8Array(base64ToArrayBuffer(encryptedPayload.iv));
  const ciphertextBuffer = base64ToArrayBuffer(encryptedPayload.ciphertext);

  const key = await deriveVaultKey(masterPassword, salt);

  const decryptedBuffer = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: iv },
    key,
    ciphertextBuffer
  );

  const dec = new TextDecoder();
  const jsonString = dec.decode(decryptedBuffer);
  return JSON.parse(jsonString);
}
