import { Injectable, signal, effect } from '@angular/core';

export type Language = 'en' | 'mr';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly STORAGE_KEY = 'preferred_language';
  
  // Signal to hold the current language
  language = signal<Language>(this.getInitialLanguage());

  constructor() {
    // Effect to persist language changes to localStorage
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, this.language());
    });
  }

  setLanguage(lang: Language) {
    this.language.set(lang);
  }

  toggleLanguage() {
    this.language.update(current => current === 'en' ? 'mr' : 'en');
  }

  private getInitialLanguage(): Language {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved === 'en' || saved === 'mr') {
      return saved;
    }
    // Default to Marathi if browser language matches or default to English
    return navigator.language.startsWith('mr') ? 'mr' : 'en';
  }

  // Helper to get translated text (simplified version)
  // In a real app, this would probably load JSON files
  translate(key: string, translations: { [key in Language]: string }): string {
    return translations[this.language()] || key;
  }
}
