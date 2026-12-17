import type { AttendanceStatus, WishEntry } from '../data/weddingData';

export type AttendanceFilter = 'semua' | AttendanceStatus;

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export interface WishDraft {
  name: string;
  message: string;
  attendance: AttendanceStatus;
}

export interface WishValidationErrors {
  name?: string;
  message?: string;
  attendance?: string;
}

export interface WishValidationResult {
  valid: boolean;
  errors: WishValidationErrors;
  sanitized: WishDraft;
}

export interface AttendanceSummary {
  hadir: number;
  tidakHadir: number;
  ragu: number;
  total: number;
}

export interface CalendarEventInput {
  title: string;
  description: string;
  location: string;
  startIso: string;
  endIso: string;
  uid?: string;
}

export const WISH_NAME_MAX = 60;
export const WISH_MESSAGE_MAX = 320;
const GUEST_NAME_MAX = 80;
const VALID_ATTENDANCE: ReadonlySet<string> = new Set(['hadir', 'tidak_hadir', 'ragu']);

export function padTwo(value: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
  return safe < 10 ? `0${safe}` : String(safe);
}

export function parseGuestName(search: string, fallback = 'Tamu Undangan'): string {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const raw = params.get('to') ?? params.get('kepada') ?? params.get('guest') ?? '';
  const cleaned = raw.replace(/\s+/g, ' ').trim().slice(0, GUEST_NAME_MAX);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function hasCustomGuestName(search: string): boolean {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const raw = params.get('to') ?? params.get('kepada') ?? params.get('guest') ?? '';
  return raw.replace(/\s+/g, ' ').trim().length > 0;
}

export function isAutostartEnabled(search: string): boolean {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const val = (params.get('autostart') ?? '').trim().toLowerCase();
  return val === '1' || val === 'true';
}

export function computeCountdown(targetIso: string, nowMs: number): CountdownState {
  const targetMs = Date.parse(targetIso);
  if (!Number.isFinite(targetMs) || targetMs <= nowMs) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const totalSeconds = Math.floor((targetMs - nowMs) / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isPast: false };
}

export function validateWishInput(input: WishDraft): WishValidationResult {
  const name = input.name.replace(/\s+/g, ' ').trim();
  const message = input.message.replace(/\r\n/g, '\n').trim();
  const attendance = input.attendance;
  const errors: WishValidationErrors = {};

  if (name.length < 2) {
    errors.name = 'Mohon isi nama Anda minimal 2 karakter.';
  } else if (name.length > WISH_NAME_MAX) {
    errors.name = `Nama maksimal ${WISH_NAME_MAX} karakter.`;
  }

  if (message.length < 4) {
    errors.message = 'Mohon tuliskan ucapan atau doa singkat terlebih dahulu.';
  } else if (message.length > WISH_MESSAGE_MAX) {
    errors.message = `Ucapan maksimal ${WISH_MESSAGE_MAX} karakter.`;
  }

  if (!VALID_ATTENDANCE.has(attendance)) {
    errors.attendance = 'Pilih status konfirmasi kehadiran yang valid.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, message, attendance },
  };
}

export function summarizeAttendance(wishes: readonly WishEntry[]): AttendanceSummary {
  let hadir = 0;
  let tidakHadir = 0;
  let ragu = 0;
  for (const wish of wishes) {
    if (wish.attendance === 'hadir') hadir += 1;
    else if (wish.attendance === 'tidak_hadir') tidakHadir += 1;
    else if (wish.attendance === 'ragu') ragu += 1;
  }
  return { hadir, tidakHadir, ragu, total: wishes.length };
}

export function filterWishes(
  wishes: readonly WishEntry[],
  filter: AttendanceFilter,
): WishEntry[] {
  if (filter === 'semua') return [...wishes];
  return wishes.filter((item) => item.attendance === filter);
}

export function formatAttendanceLabel(status: AttendanceStatus): string {
  switch (status) {
    case 'hadir':
      return 'Hadir';
    case 'tidak_hadir':
      return 'Tidak Hadir';
    case 'ragu':
      return 'Masih Ragu';
  }
}

export function formatRelativeTimeId(timestampIso: string, nowMs: number): string {
  const parsed = Date.parse(timestampIso);
  if (!Number.isFinite(parsed)) return 'Baru saja';
  const diffSec = Math.max(0, Math.floor((nowMs - parsed) / 1000));
  if (diffSec < 60) return 'Baru saja';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} jam lalu`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) return `${diffDay} hari lalu`;
  const diffMonth = Math.floor(diffDay / 30);
  if (diffMonth < 12) return `${diffMonth} bulan lalu`;
  const diffYear = Math.floor(diffMonth / 12);
  return `${diffYear} tahun lalu`;
}

export function formatAccountDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function buildGuestInviteUrl(baseUrl: string, guestName: string): string {
  const cleaned = guestName.replace(/\s+/g, ' ').trim().slice(0, GUEST_NAME_MAX);
  try {
    const url = new URL(baseUrl);
    url.searchParams.delete('autostart');
    url.searchParams.delete('kepada');
    url.searchParams.delete('guest');
    if (cleaned.length > 0) {
      url.searchParams.set('to', cleaned);
    } else {
      url.searchParams.delete('to');
    }
    return url.toString();
  } catch {
    if (!cleaned) return baseUrl;
    const sep = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${sep}to=${encodeURIComponent(cleaned)}`;
  }
}

function toIcsUtcStamp(iso: string): string {
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) {
    throw new Error(`Invalid ISO date for ICS: ${iso}`);
  }
  const yyyy = date.getUTCFullYear();
  const mm = padTwo(date.getUTCMonth() + 1);
  const dd = padTwo(date.getUTCDate());
  const hh = padTwo(date.getUTCHours());
  const mi = padTwo(date.getUTCMinutes());
  const ss = padTwo(date.getUTCSeconds());
  return `${yyyy}${mm}${dd}T${hh}${mi}${ss}Z`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function buildWeddingIcs(event: CalendarEventInput): string {
  const uid = event.uid ?? 'wedding-invitation-event@undangan';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Undangan Pernikahan Digital//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${toIcsUtcStamp(event.startIso)}`,
    `DTSTART:${toIcsUtcStamp(event.startIso)}`,
    `DTEND:${toIcsUtcStamp(event.endIso)}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return `${lines.join('\r\n')}\r\n`;
}
