export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

export function uid(prefix = 'id'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-3)}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const days = Math.floor((now.getTime() - d.getTime()) / 86_400_000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export type UrlKind = 'youtube' | 'tiktok' | 'instagram' | 'other';

export interface UrlCheck {
  ok: boolean;
  kind?: UrlKind;
  label?: string;
  message?: string;
}

const hostMap: { match: RegExp; kind: UrlKind; label: string }[] = [
  { match: /(^|\.)youtube\.com$|(^|\.)youtu\.be$|(^|\.)youtube-nocookie\.com$/, kind: 'youtube', label: 'YouTube' },
  { match: /(^|\.)tiktok\.com$/, kind: 'tiktok', label: 'TikTok' },
  { match: /(^|\.)instagram\.com$/, kind: 'instagram', label: 'Instagram' },
  { match: /(^|\.)vimeo\.com$/, kind: 'other', label: 'Vimeo' },
];

export function checkVideoUrl(raw: string): UrlCheck {
  const value = raw.trim();
  if (!value) return { ok: false, message: 'Paste a video link to continue.' };
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return { ok: false, message: 'That does not look like a full link. It should start with https://' };
  }
  if (!/^https?:$/.test(url.protocol)) {
    return { ok: false, message: 'Only http and https links are supported.' };
  }
  if (!url.hostname.includes('.')) return { ok: false, message: 'That link is missing a domain name.' };
  const known = hostMap.find((h) => h.match.test(url.hostname));
  if (known) return { ok: true, kind: known.kind, label: known.label };
  return {
    ok: true,
    kind: 'other',
    label: url.hostname.replace(/^www\./, ''),
    message:
      'This platform is not verified. Public links may be blocked by the source — uploading the clip works best.',
  };
}

export const MAX_UPLOAD_BYTES = 250 * 1024 * 1024;

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function hostLabel(url?: string): string {
  if (!url) return 'External source';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'External source';
  }
}
