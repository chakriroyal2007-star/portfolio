import { ProfileType, SessionHistoryItem } from '../types';

const STORAGE_KEY_PROFILE = 'chakri_selected_profile';
const STORAGE_KEY_HISTORY = 'chakri_continue_exploring';
const STORAGE_KEY_MYLIST = 'chakri_my_watchlist';

export function getSavedProfile(): ProfileType | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
    if (saved === 'recruiter' || saved === 'developer' || saved === 'stalker' || saved === 'adventurer') {
      return saved as ProfileType;
    }
  } catch {
    // ignore
  }
  return null;
}

export function saveProfile(profile: ProfileType) {
  try {
    localStorage.setItem(STORAGE_KEY_PROFILE, profile);
  } catch {
    // ignore
  }
}

export function getSessionHistory(): SessionHistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY_HISTORY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // ignore
  }
  return [];
}

export function addToSessionHistory(projectId: string) {
  try {
    const history = getSessionHistory().filter(item => item.projectId !== projectId);
    // Add new item to front with random simulated progress between 40% and 90%
    const progressPercent = Math.floor(Math.random() * 50) + 40;
    const updated: SessionHistoryItem[] = [
      { projectId, timestamp: Date.now(), progressPercent },
      ...history
    ].slice(0, 8); // Keep up to 8 items
    sessionStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

export function clearSessionHistory() {
  try {
    sessionStorage.removeItem(STORAGE_KEY_HISTORY);
  } catch {
    // ignore
  }
}

export function getMyWatchlist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MYLIST);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return ['cybertrace', 'parcelproof'];
}

export function toggleWatchlist(projectId: string): boolean {
  try {
    const list = getMyWatchlist();
    const exists = list.includes(projectId);
    const updated = exists ? list.filter(id => id !== projectId) : [...list, projectId];
    localStorage.setItem(STORAGE_KEY_MYLIST, JSON.stringify(updated));
    return !exists;
  } catch {
    return false;
  }
}
