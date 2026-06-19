import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import translationEN from './locales/en/translation.json';
import translationTA from './locales/ta/translation.json';
import translationSI from './locales/si/translation.json';

const resources = {
    en: {
        translation: translationEN
    },
    ta: {
        translation: translationTA
    },
    si: {
        translation: translationSI
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        supportedLngs: ['en', 'ta', 'si'],
        debug: false,
        interpolation: {
            escapeValue: false
        },
        react: {
            useSuspense: true
        }
    });

export default i18n;
