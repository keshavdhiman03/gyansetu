import { Injectable, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  theme = signal<ThemeMode>('light');

  constructor() {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('gyansetu-theme') : null;
    const initial: ThemeMode = saved === 'dark' || saved === 'light' ? saved : 'light';
    this.setTheme(initial);
  }

  toggleTheme() {
    this.setTheme(this.theme() === 'light' ? 'dark' : 'light');
  }

  setTheme(mode: ThemeMode) {
    this.theme.set(mode);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', mode);
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('gyansetu-theme', mode);
    }
  }
}
