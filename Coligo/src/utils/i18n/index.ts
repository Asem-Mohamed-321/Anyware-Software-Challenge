import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enLang from './locals/en/en.json'
import arLang from './locals/ar/ar.json'


i18n
  .use(LanguageDetector) // detects language from browser
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    lng:'en',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: enLang
      },
      ar: {
        translation: arLang
      }
    }
  });

export default i18n;
