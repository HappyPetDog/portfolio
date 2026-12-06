import { Injectable, computed, signal } from '@angular/core';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'yuki-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly themeSignal = signal<Theme>(readInitialTheme());

  readonly theme = this.themeSignal.asReadonly();
  readonly isDark = computed(() => this.themeSignal() === 'dark');

  constructor() {
    applyTheme(this.themeSignal());
  }

  toggle(): void {
    const next: Theme = this.themeSignal() === 'dark' ? 'light' : 'dark';
    this.themeSignal.set(next);
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in private browsing; the toggle still works.
    }
  }
}

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') {
    return 'light';
  }

  const fromDocument = document.documentElement.dataset['theme'];
  if (fromDocument === 'dark' || fromDocument === 'light') {
    return fromDocument;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
  } catch {
    // Ignore storage access errors.
  }

  return typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function applyTheme(theme: Theme): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.dataset['theme'] = theme;
  document.documentElement.style.colorScheme = theme;
}
