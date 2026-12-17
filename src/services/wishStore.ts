import { INITIAL_WISHES, type WishEntry } from '../data/weddingData';

const STORAGE_KEY = 'wedding_invitation_wishes_v1';

function isValidStoredWish(item: unknown): item is WishEntry {
  if (!item || typeof item !== 'object') return false;
  const record = item as Record<string, unknown>;
  return (
    typeof record.id === 'string' &&
    typeof record.name === 'string' &&
    typeof record.message === 'string' &&
    typeof record.createdAt === 'string' &&
    (record.attendance === 'hadir' ||
      record.attendance === 'tidak_hadir' ||
      record.attendance === 'ragu')
  );
}

export function loadWishes(): WishEntry[] {
  if (typeof window === 'undefined') return INITIAL_WISHES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_WISHES;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_WISHES;
    const valid = parsed.filter(isValidStoredWish);
    return valid;
  } catch {
    return INITIAL_WISHES;
  }
}

export function saveWishes(wishes: readonly WishEntry[]): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    return true;
  } catch {
    return false;
  }
}

export function createWishId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `wish-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
