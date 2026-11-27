import { UserProgress } from '../types/quiz';

const PROGRESS_KEY = 'tracnghiem_progress_v1';
const THEME_KEY = 'tracnghiem_theme_v1';

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        answered: parsed.answered || {},
        bookmarks: parsed.bookmarks || {},
      };
    }
  } catch {
    // ignore corrupted storage
  }
  return { answered: {}, bookmarks: {} };
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

export function loadDarkMode(): boolean {
  try {
    const val = localStorage.getItem(THEME_KEY);
    if (val !== null) return val === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  } catch {
    return false;
  }
}

export function saveDarkMode(isDark: boolean): void {
  try {
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  } catch {
    // ignore
  }
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
