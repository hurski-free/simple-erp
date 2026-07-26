// src/i18n.js
import { createI18n } from 'vue-i18n';

import en from './locales/en.json';
import ru from './locales/ru.json';

const messages = { en, ru };

const locale = localStorage.getItem('preferred-locale') || navigator.language?.substring(0, 2) || 'ru';

const i18n = createI18n({
  legacy: false, // Composition API
  locale,
  fallbackLocale: 'en',
  messages,
});

export default i18n;

export const LOCALES = ['en', 'ru'] as const;

export function changePreferredLocale(locale: string) {
  localStorage.setItem('preferred-locale', locale);
}