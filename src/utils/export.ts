import { HistoryItem, VaultEntry } from '../types';

/**
 * Downloads a string file to user machine
 */
export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Export Passwords List to TXT
 */
export function exportPasswordsToTxt(passwords: string[], title = 'SecureGen_X_Passwords'): void {
  const content = [
    `============================================================`,
    `SECUREGEN X - GENERATED PASSWORDS EXPORT`,
    `Date: ${new Date().toISOString()}`,
    `WARNING: Keep this file secure! It contains plain text credentials.`,
    `============================================================\n`,
    ...passwords.map((p, idx) => `[${idx + 1}] ${p}`),
  ].join('\n');

  downloadFile(content, `${title}_${Date.now()}.txt`, 'text/plain;charset=utf-8');
}

/**
 * Export Passwords List to CSV
 */
export function exportPasswordsToCsv(items: Array<{ password: string; type?: string; score?: number }>): void {
  const headers = ['Index', 'Password', 'Type', 'Security Score'];
  const rows = items.map((item, idx) => [
    idx + 1,
    `"${item.password.replace(/"/g, '""')}"`,
    item.type || 'password',
    item.score || 'N/A',
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  downloadFile(csvContent, `SecureGen_X_Export_${Date.now()}.csv`, 'text/csv;charset=utf-8');
}

/**
 * Export Vault or History Entries to JSON
 */
export function exportToJSON(data: any, filename: string): void {
  const content = JSON.stringify(data, null, 2);
  downloadFile(content, `${filename}_${Date.now()}.json`, 'application/json;charset=utf-8');
}
