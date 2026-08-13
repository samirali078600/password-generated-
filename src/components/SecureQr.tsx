import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import {
  QrCode,
  ShieldAlert,
  Download,
  Copy,
  Check,
  Globe,
  Wifi,
  FileText,
  Lock,
  EyeOff,
  AlertTriangle,
  User,
  CheckCircle2,
  Share2,
  FileCode,
  Sparkles,
} from 'lucide-react';
import { Language } from '../types';
import { en } from '../i18n/en';
import { hi } from '../i18n/hi';

interface SecureQrProps {
  currentLang: Language;
  onToast?: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
}

type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';
type PayloadMode = 'text' | 'url' | 'wifi' | 'vcard';

interface QrColorTheme {
  id: string;
  name: string;
  dark: string;
  light: string;
  isInverted?: boolean;
  isHighContrast?: boolean;
}

const COLOR_THEMES: QrColorTheme[] = [
  { id: 'classic', name: 'Classic (High Contrast)', dark: '#000000', light: '#ffffff', isHighContrast: true },
  { id: 'cyber_light', name: 'Cyber Ice Blue', dark: '#020617', light: '#a5f3fc', isHighContrast: true },
  { id: 'emerald_light', name: 'Emerald Mint', dark: '#022c22', light: '#a7f3d0', isHighContrast: true },
  { id: 'amber_light', name: 'Warm Amber', dark: '#451a03', light: '#fde68a', isHighContrast: true },
  { id: 'cyber_inverted', name: 'Cyber Neon (Inverted)', dark: '#38bdf8', light: '#020617', isInverted: true },
];

export const SecureQr: React.FC<SecureQrProps> = ({ currentLang, onToast }) => {
  const t = currentLang === 'hi' ? hi : en;

  // Active payload mode
  const [mode, setMode] = useState<PayloadMode>('url');

  // Generic text / URL payload
  const [rawPayload, setRawPayload] = useState('https://securegen-x.local');

  // Wi-Fi form state
  const [wifiSsid, setWifiSsid] = useState('Guest_WiFi');
  const [wifiPassword, setWifiPassword] = useState('GuestPass123');
  const [wifiSecurity, setWifiSecurity] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [wifiHidden, setWifiHidden] = useState(false);

  // vCard form state
  const [vFirstName, setVFirstName] = useState('Alex');
  const [vLastName, setVLastName] = useState('Dev');
  const [vPhone, setVPhone] = useState('+1 555-0199');
  const [vEmail, setVEmail] = useState('alex@example.com');
  const [vOrg, setVOrg] = useState('CyberSec Systems');

  // QR Customizations
  const [selectedTheme, setSelectedTheme] = useState<string>('classic');
  const [ecLevel, setEcLevel] = useState<ErrorCorrectionLevel>('M');
  const [qrSize, setQrSize] = useState<number>(260);

  // Status & Feedback
  const [copiedText, setCopiedText] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Compute final effective string payload based on mode
  const effectivePayload = React.useMemo(() => {
    if (mode === 'url' || mode === 'text') {
      return rawPayload.trim();
    }
    if (mode === 'wifi') {
      const sec = wifiSecurity === 'nopass' ? 'nopass' : wifiSecurity;
      const pass = wifiSecurity === 'nopass' ? '' : wifiPassword;
      return `WIFI:S:${wifiSsid};T:${sec};P:${pass};H:${wifiHidden ? 'true' : 'false'};;`;
    }
    if (mode === 'vcard') {
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${vLastName};${vFirstName};;;`,
        `FN:${vFirstName} ${vLastName}`,
        vOrg ? `ORG:${vOrg}` : '',
        vPhone ? `TEL;TYPE=CELL:${vPhone}` : '',
        vEmail ? `EMAIL:${vEmail}` : '',
        'END:VCARD',
      ]
        .filter(Boolean)
        .join('\n');
    }
    return '';
  }, [
    mode,
    rawPayload,
    wifiSsid,
    wifiPassword,
    wifiSecurity,
    wifiHidden,
    vFirstName,
    vLastName,
    vPhone,
    vEmail,
    vOrg,
  ]);

  // Sensitive keyword and high-entropy detection for security warning
  const isLikelySecret = React.useMemo(() => {
    if (!effectivePayload) return false;
    const lower = effectivePayload.toLowerCase();
    const hasSecretKeywords =
      lower.includes('password=') ||
      lower.includes('secret=') ||
      lower.includes('bearer ') ||
      lower.includes('sk_live_') ||
      lower.includes('api_key') ||
      lower.includes('private_key');

    const isHighEntropy =
      effectivePayload.length >= 16 &&
      /[A-Z]/.test(effectivePayload) &&
      /[a-z]/.test(effectivePayload) &&
      /[0-9]/.test(effectivePayload) &&
      /[^A-Za-z0-9]/.test(effectivePayload);

    return hasSecretKeywords || isHighEntropy;
  }, [effectivePayload]);

  const activeThemeObj = COLOR_THEMES.find((item) => item.id === selectedTheme) || COLOR_THEMES[0];

  // Generate QR Code via canvas and Data URL whenever inputs change
  useEffect(() => {
    setGenError(null);
    if (!effectivePayload) {
      setQrDataUrl('');
      return;
    }

    const options = {
      width: qrSize,
      margin: 2,
      errorCorrectionLevel: ecLevel,
      color: {
        dark: activeThemeObj.dark,
        light: activeThemeObj.light,
      },
    };

    // Render to canvas element
    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, effectivePayload, options, (err) => {
        if (err) {
          console.error('QR Canvas error:', err);
          setGenError('Payload too long for selected Error Correction Level');
        }
      });
    }

    // Generate Data URL for image tag & download
    QRCode.toDataURL(effectivePayload, options)
      .then((dataUrl) => {
        setQrDataUrl(dataUrl);
      })
      .catch((err) => {
        console.error('QR DataURL error:', err);
        setGenError('Failed to generate QR Data URL');
      });
  }, [effectivePayload, activeThemeObj, ecLevel, qrSize]);

  // Copy raw payload text
  const handleCopyText = () => {
    if (!effectivePayload) return;
    navigator.clipboard.writeText(effectivePayload);
    setCopiedText(true);
    if (onToast) onToast('Copied QR payload text to clipboard', 'success');
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Copy QR image to clipboard
  const handleCopyImage = async () => {
    if (!canvasRef.current) return;
    try {
      canvasRef.current.toBlob(async (blob) => {
        if (!blob) {
          if (onToast) onToast('Could not convert canvas to image blob', 'error');
          return;
        }
        try {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          setCopiedImage(true);
          if (onToast) onToast('QR Code image copied to clipboard!', 'success');
          setTimeout(() => setCopiedImage(false), 2000);
        } catch {
          if (onToast) onToast('Clipboard image write not supported by browser', 'warning');
        }
      });
    } catch (e) {
      if (onToast) onToast('Failed to copy QR image', 'error');
    }
  };

  // Download PNG file
  const handleDownloadPng = (size: number = qrSize) => {
    if (!effectivePayload) return;
    QRCode.toDataURL(effectivePayload, {
      width: size,
      margin: 2,
      errorCorrectionLevel: ecLevel,
      color: {
        dark: activeThemeObj.dark,
        light: activeThemeObj.light,
      },
    })
      .then((url) => {
        const a = document.createElement('a');
        a.href = url;
        a.download = `secure-qr-${size}px-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        if (onToast) onToast(`Downloaded PNG (${size}x${size}px)`, 'success');
      })
      .catch(() => {
        if (onToast) onToast('Failed to download PNG', 'error');
      });
  };

  // Download Vector SVG file
  const handleDownloadSvg = () => {
    if (!effectivePayload) return;
    QRCode.toString(effectivePayload, {
      type: 'svg',
      margin: 2,
      errorCorrectionLevel: ecLevel,
      color: {
        dark: activeThemeObj.dark,
        light: activeThemeObj.light,
      },
    })
      .then((svgString) => {
        const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `secure-qr-vector-${Date.now()}.svg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        if (onToast) onToast('Downloaded Vector SVG file', 'success');
      })
      .catch(() => {
        if (onToast) onToast('Failed to generate SVG vector file', 'error');
      });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white font-mono tracking-tight flex items-center gap-2">
                {t.secureQr || 'Secure QR Code Generator'}
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Generate 100% offline, camera-scannable vector QR codes for non-sensitive data.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-cyan-400 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            100% Client-Side Offline
          </span>
        </div>
      </div>

      {/* Requirement 21 Security Warning Banner */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 space-y-2 shadow-lg">
        <div className="flex items-center gap-2.5 font-mono text-sm font-bold text-amber-400">
          <ShieldAlert className="w-5 h-5 shrink-0 text-amber-400" />
          <span>Requirement 21 Warning: Non-Sensitive Data Only</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed font-sans">
          {t.qrWarning ||
            'Do not place passwords, private master keys, or highly sensitive secrets into QR codes unless you understand physical and visual exposure risks.'}{' '}
          Physical printed paper and display screens can be easily photographed, scanned by shoulder-surfers, or recorded by camera feeds.
        </p>
      </div>

      {/* High-entropy secret detection alert */}
      {isLikelySecret && (
        <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-200 flex items-start gap-3 shadow-lg">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <span className="font-bold font-mono text-rose-300 block">
              Warning: Sensitive Data Pattern Detected!
            </span>
            <p className="text-slate-300">
              This payload appears to contain a password, token, or high-entropy key. Generating QR codes for secrets increases exposure risks. Verify that this payload is safe to display visually.
            </p>
          </div>
        </div>
      )}

      {/* Main Grid: Controls & Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Controls & Modes */}
        <div className="lg:col-span-7 space-y-5">
          {/* Mode Selector Tabs */}
          <div className="p-1.5 rounded-2xl bg-slate-900 border border-slate-800 grid grid-cols-4 gap-1 text-xs font-mono">
            <button
              type="button"
              onClick={() => setMode('url')}
              className={`py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                mode === 'url'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>URL</span>
            </button>

            <button
              type="button"
              onClick={() => setMode('text')}
              className={`py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                mode === 'text'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Text</span>
            </button>

            <button
              type="button"
              onClick={() => setMode('wifi')}
              className={`py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                mode === 'wifi'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Wifi className="w-3.5 h-3.5" />
              <span>Wi-Fi</span>
            </button>

            <button
              type="button"
              onClick={() => setMode('vcard')}
              className={`py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                mode === 'vcard'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>vCard</span>
            </button>
          </div>

          {/* Form Input depending on mode */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            {mode === 'url' && (
              <div className="space-y-2 font-mono text-xs">
                <label className="text-slate-300 font-bold block">Website / Resource URL:</label>
                <input
                  type="url"
                  value={rawPayload}
                  onChange={(e) => setRawPayload(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 focus:outline-none focus:border-cyan-500"
                />
              </div>
            )}

            {mode === 'text' && (
              <div className="space-y-2 font-mono text-xs">
                <div className="flex justify-between text-slate-300 font-bold">
                  <span>Plain Text Payload:</span>
                  <span className="text-slate-500">{rawPayload.length} chars</span>
                </div>
                <textarea
                  value={rawPayload}
                  onChange={(e) => setRawPayload(e.target.value)}
                  rows={4}
                  placeholder="Enter text string..."
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>
            )}

            {mode === 'wifi' && (
              <div className="space-y-3 font-mono text-xs">
                <span className="text-slate-300 font-bold block">Wi-Fi Network Configuration:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1">Network SSID:</label>
                    <input
                      type="text"
                      value={wifiSsid}
                      onChange={(e) => setWifiSsid(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Security Type:</label>
                    <select
                      value={wifiSecurity}
                      onChange={(e) => setWifiSecurity(e.target.value as any)}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300"
                    >
                      <option value="WPA">WPA/WPA2/WPA3</option>
                      <option value="WEP">WEP</option>
                      <option value="nopass">None (Open)</option>
                    </select>
                  </div>
                </div>

                {wifiSecurity !== 'nopass' && (
                  <div>
                    <label className="text-slate-400 block mb-1">Wi-Fi Password:</label>
                    <input
                      type="text"
                      value={wifiPassword}
                      onChange={(e) => setWifiPassword(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300"
                    />
                  </div>
                )}

                <label className="flex items-center gap-2 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={wifiHidden}
                    onChange={(e) => setWifiHidden(e.target.checked)}
                    className="rounded bg-slate-950 border-slate-800 text-cyan-500"
                  />
                  <span className="text-slate-400">Hidden SSID Network</span>
                </label>
              </div>
            )}

            {mode === 'vcard' && (
              <div className="space-y-3 font-mono text-xs">
                <span className="text-slate-300 font-bold block">Contact Details (vCard):</span>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={vFirstName}
                    onChange={(e) => setVFirstName(e.target.value)}
                    className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={vLastName}
                    onChange={(e) => setVLastName(e.target.value)}
                    className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={vPhone}
                    onChange={(e) => setVPhone(e.target.value)}
                    className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={vEmail}
                    onChange={(e) => setVEmail(e.target.value)}
                    className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Organization / Company"
                  value={vOrg}
                  onChange={(e) => setVOrg(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300"
                />
              </div>
            )}
          </div>

          {/* QR Settings & Color Themes */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <span className="text-xs font-mono font-bold text-slate-300 block">
              Visual Themes & Scannability
            </span>

            {/* Color Palette Selector */}
            <div className="space-y-2">
              <label className="text-[11px] font-mono text-slate-400">Color Palette:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                {COLOR_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedTheme(theme.id)}
                    className={`p-2.5 rounded-xl border flex items-center justify-between transition-all ${
                      selectedTheme === theme.id
                        ? 'border-cyan-500 bg-cyan-500/10 text-white font-bold'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-5 h-5 rounded-md border border-slate-700 flex items-center justify-center text-[9px] font-bold shrink-0"
                        style={{ backgroundColor: theme.light, color: theme.dark }}
                      >
                        ■
                      </div>
                      <span>{theme.name}</span>
                    </div>

                    {theme.isHighContrast && (
                      <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        Scannable
                      </span>
                    )}
                    {theme.isInverted && (
                      <span className="text-[10px] text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">
                        Inverted
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Error Correction & Dimension Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-2">
                <label className="text-[11px] font-mono text-slate-400 block">
                  Error Correction Level:
                </label>
                <div className="grid grid-cols-4 gap-1.5 text-xs font-mono">
                  {(['L', 'M', 'Q', 'H'] as ErrorCorrectionLevel[]).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setEcLevel(level)}
                      className={`p-2 rounded-xl border text-center transition-all ${
                        ecLevel === level
                          ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300 font-bold'
                          : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-mono">
                  <label className="text-slate-400">Dimension:</label>
                  <span className="text-cyan-400">{qrSize} px</span>
                </div>
                <input
                  type="range"
                  min={180}
                  max={400}
                  step={20}
                  value={qrSize}
                  onChange={(e) => setQrSize(Number(e.target.value))}
                  className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400 mt-2"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Scannable Preview & Downloads */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl flex flex-col items-center justify-center space-y-5 text-center">
            {/* Scannability status badge */}
            <div className="w-full flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-slate-400 uppercase tracking-wider">QR Preview</span>
              {activeThemeObj.isHighContrast ? (
                <span className="text-[11px] text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  <CheckCircle2 className="w-3 h-3" />
                  100% Scannable
                </span>
              ) : (
                <span className="text-[11px] text-amber-400 flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
                  <AlertTriangle className="w-3 h-3" />
                  Inverted Mode
                </span>
              )}
            </div>

            {/* QR Canvas / Image Render Box */}
            <div
              className="p-5 rounded-2xl border shadow-2xl flex flex-col items-center justify-center min-h-[250px] w-full transition-all"
              style={{ backgroundColor: activeThemeObj.light, borderColor: '#334155' }}
            >
              {genError ? (
                <div className="text-rose-600 text-xs font-mono p-4">
                  <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-rose-500" />
                  <span>{genError}</span>
                </div>
              ) : effectivePayload && qrDataUrl ? (
                <div className="space-y-3">
                  <img
                    src={qrDataUrl}
                    alt="QR Code"
                    className="max-w-full h-auto mx-auto shadow-md rounded-lg"
                  />
                  {/* Hidden canvas for clipboard copy */}
                  <canvas ref={canvasRef} className="hidden" />
                </div>
              ) : (
                <div className="text-slate-500 text-xs font-mono flex flex-col items-center gap-2 py-10">
                  <QrCode className="w-10 h-10 stroke-1" />
                  <span>Enter data to generate QR</span>
                </div>
              )}
            </div>

            {/* Notice for inverted theme if selected */}
            {activeThemeObj.isInverted && (
              <p className="text-[11px] text-amber-300 font-mono bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/30 text-left">
                ⚠️ Note: Some phone camera apps require standard dark modules on a white background to detect QR codes. Use <strong>Classic</strong> if your camera fails to read inverted codes.
              </p>
            )}

            {/* Download & Copy Action Buttons */}
            <div className="w-full space-y-2 font-mono text-xs">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadPng(qrSize)}
                  disabled={!effectivePayload || !!genError}
                  className="py-3 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-extrabold uppercase transition-all flex items-center justify-center gap-1.5 shadow-lg"
                >
                  <Download className="w-4 h-4" />
                  <span>PNG Image</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  disabled={!effectivePayload || !!genError}
                  className="py-3 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 disabled:opacity-50 text-slate-200 font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <FileCode className="w-4 h-4 text-cyan-400" />
                  <span>SVG Vector</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyImage}
                  disabled={!effectivePayload || !!genError}
                  className="py-2.5 px-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {copiedImage ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Copy Image</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyText}
                  disabled={!effectivePayload}
                  className="py-2.5 px-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Offline guarantee footnote */}
            <div className="pt-2 text-[10px] font-mono text-slate-500 flex items-center justify-center gap-1">
              <EyeOff className="w-3 h-3 text-cyan-500/60" />
              <span>Offline generation via JS Canvas & Vector SVG</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
