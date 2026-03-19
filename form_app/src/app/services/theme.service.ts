import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkModeStatus = new BehaviorSubject<boolean>(this.getInitialTheme());
  darkMode$ = this.darkModeStatus.asObservable();

  constructor() {
    this.applyTheme(this.darkModeStatus.value);
  }

  private getInitialTheme(): boolean {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme !== null) {
      return savedTheme === 'true';
    }
    // Optional: check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  setTheme(isDark: boolean) {
    if (this.darkModeStatus.value === isDark) return;
    this.darkModeStatus.next(isDark);
    localStorage.setItem('darkMode', isDark.toString());
    this.applyTheme(isDark);
  }

  toggleTheme() {
    this.setTheme(!this.darkModeStatus.value);
  }

  private applyTheme(isDark: boolean) {
    if (isDark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }

  get isDarkMode(): boolean {
    return this.darkModeStatus.value;
  }
}
