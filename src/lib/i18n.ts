import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import enLang from '../locales/en.json';
import viLang from '../locales/vi.json';
import jaLang from '../locales/jp.json';

const savedLanguage = localStorage.getItem('ameecine_language') || 'en';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enLang },
      vi: { translation: viLang },
      ja: { translation: jaLang },
    },
    lng: savedLanguage,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    }
  });

export default i18n;
