import { Injectable, effect, signal } from '@angular/core';

export type AppTheme = 'cream' | 'slate' | 'forest';

const THEME_STORAGE_KEY = 'rovique_ui_theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly themeSignal = signal<AppTheme>(this.readInitialTheme());

  readonly theme = this.themeSignal.asReadonly();

  constructor() {
    effect(() => {
      const active = this.themeSignal();
      document.documentElement.setAttribute('data-theme', active);
      localStorage.setItem(THEME_STORAGE_KEY, active);
    });
  }

  setTheme(theme: AppTheme): void {
    this.themeSignal.set(theme);
  }

  private readInitialTheme(): AppTheme {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'cream' || saved === 'slate' || saved === 'forest') {
      return saved;
    }
    return 'cream';
  }
}
