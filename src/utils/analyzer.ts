import { PasswordAnalysis } from '../types';

const KEYBOARD_PATTERNS = [
  'qwertyuiop', 'asdfghjkl', 'zxcvbnm',
  '1234567890', '0987654321', 'poiuytrewq', 'lkjhgfdsa', 'mnbvcxz'
];

const COMMON_SEQS = [
  'abc', 'bcd', 'cde', 'def', 'efg', 'fgh', 'ghi', 'hij', 'ijk', 'jkl', 'klm', 'lmn',
  'mno', 'nop', 'opq', 'pqr', 'qrs', 'rst', 'stu', 'tuv', 'uvw', 'vwx', 'wxy', 'xyz',
  '012', '123', '234', '345', '456', '567', '678', '789', '890'
];

export function analyzePassword(password: string): PasswordAnalysis {
  if (!password) {
    return {
      password: '',
      score: 0,
      rating: 'Very Weak',
      length: 0,
      poolSize: 0,
      entropy: 0,
      diversityCount: 0,
      hasUppercase: false,
      hasLowercase: false,
      hasNumbers: false,
      hasSymbols: false,
      repeatedChars: [],
      sequentialPatterns: [],
      commonPatterns: [],
      breakdown: {
        lengthScore: 0,
        complexityScore: 0,
        uniquenessScore: 0,
        patternScore: 100,
      },
      recommendations: ['Enter a password to begin analysis.'],
      warnings: [],
    };
  }

  const length = password.length;

  // Diversity checks
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSymbols = /[^A-Za-z0-9]/.test(password);

  let poolSize = 0;
  if (hasLowercase) poolSize += 26;
  if (hasUppercase) poolSize += 26;
  if (hasNumbers) poolSize += 10;
  if (hasSymbols) poolSize += 33;

  let diversityCount = 0;
  if (hasUppercase) diversityCount++;
  if (hasLowercase) diversityCount++;
  if (hasNumbers) diversityCount++;
  if (hasSymbols) diversityCount++;

  // Entropy = length * log2(poolSize)
  const entropy = poolSize > 0 ? Math.round(length * Math.log2(poolSize) * 10) / 10 : 0;

  // Repeated character detection
  const repeatedChars: string[] = [];
  const charMap: Record<string, number> = {};
  for (const ch of password) {
    charMap[ch] = (charMap[ch] || 0) + 1;
  }
  for (const [ch, count] of Object.entries(charMap)) {
    if (count > 2) {
      repeatedChars.push(`'${ch}' appears ${count} times`);
    }
  }

  // Consecutive repeats
  for (let i = 0; i < password.length - 2; i++) {
    if (password[i] === password[i + 1] && password[i + 1] === password[i + 2]) {
      const seq = password.slice(i, i + 3);
      if (!repeatedChars.includes(`Consecutive '${seq}'`)) {
        repeatedChars.push(`Consecutive '${seq}'`);
      }
    }
  }

  // Sequential pattern detection
  const lowerPass = password.toLowerCase();
  const sequentialPatterns: string[] = [];

  for (const seq of COMMON_SEQS) {
    if (lowerPass.includes(seq)) {
      sequentialPatterns.push(`Sequential sequence: "${seq}"`);
    }
    const rev = seq.split('').reverse().join('');
    if (lowerPass.includes(rev)) {
      sequentialPatterns.push(`Reverse sequence: "${rev}"`);
    }
  }

  // Keyboard pattern detection
  const commonPatterns: string[] = [];
  for (const keyRow of KEYBOARD_PATTERNS) {
    for (let i = 0; i <= keyRow.length - 4; i++) {
      const sub = keyRow.slice(i, i + 4);
      if (lowerPass.includes(sub)) {
        commonPatterns.push(`Keyboard pattern: "${sub}"`);
      }
    }
  }

  // Detect common years (1970 - 2030)
  const yearMatch = password.match(/(19[7-9]\d|20[0-3]\d)/);
  if (yearMatch) {
    commonPatterns.push(`Year detected: "${yearMatch[0]}"`);
  }

  // Calculate Sub-scores (0 - 100)
  // Length score: 12+ chars is good, 16+ is ideal
  let lengthScore = Math.min(100, Math.round((length / 16) * 100));

  // Complexity score based on diversity and pool
  let complexityScore = Math.round((diversityCount / 4) * 100);

  // Uniqueness score based on unique character ratio vs total length
  const uniqueCount = Object.keys(charMap).length;
  let uniquenessScore = Math.round((uniqueCount / length) * 100);

  // Pattern penalty
  let patternPenalties = 0;
  patternPenalties += repeatedChars.length * 15;
  patternPenalties += sequentialPatterns.length * 20;
  patternPenalties += commonPatterns.length * 25;
  let patternScore = Math.max(0, 100 - patternPenalties);

  // Weighted overall score
  // Entropy plays a huge role: 60 bits = fair (50), 80 bits = strong (80), 100+ bits = very strong (100)
  let entropyScore = Math.min(100, Math.round((entropy / 80) * 100));

  let rawScore = Math.round(
    lengthScore * 0.25 +
    complexityScore * 0.20 +
    uniquenessScore * 0.15 +
    patternScore * 0.15 +
    entropyScore * 0.25
  );

  const score = Math.max(0, Math.min(100, rawScore));

  // Rating threshold
  let rating: PasswordAnalysis['rating'] = 'Very Weak';
  if (score >= 90) rating = 'Very Strong';
  else if (score >= 70) rating = 'Strong';
  else if (score >= 50) rating = 'Fair';
  else if (score >= 30) rating = 'Weak';

  // Recommendations and Warnings
  const recommendations: string[] = [];
  const warnings: string[] = [];

  if (length < 12) {
    recommendations.push('Increase length to at least 14-16 characters for significantly higher security.');
  } else {
    recommendations.push('✓ Great length for strong resistance against brute-force attacks.');
  }

  if (diversityCount < 3) {
    recommendations.push('Mix uppercase letters, lowercase letters, numbers, and special symbols.');
  } else {
    recommendations.push('✓ Excellent character variety across multiple groups.');
  }

  if (entropy < 60) {
    warnings.push(`Entropy is only ${entropy} bits. Aim for at least 60-80 bits of entropy.`);
  }

  if (repeatedChars.length > 0) {
    warnings.push('Avoid repeating identical characters or consecutive key pairs.');
  }

  if (sequentialPatterns.length > 0) {
    warnings.push('Sequential characters (like 123, abc) make passwords easier to guess.');
  }

  if (commonPatterns.length > 0) {
    warnings.push('Keyboard walks (like qwerty) or birth years are easily targeted by dictionary attacks.');
  }

  return {
    password,
    score,
    rating,
    length,
    poolSize,
    entropy,
    diversityCount,
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSymbols,
    repeatedChars,
    sequentialPatterns,
    commonPatterns,
    breakdown: {
      lengthScore,
      complexityScore,
      uniquenessScore,
      patternScore,
    },
    recommendations,
    warnings,
  };
}
