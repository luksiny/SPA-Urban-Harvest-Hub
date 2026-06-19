import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LanguageSelector = () => {
    const { i18n, t } = useTranslation();

    const languages = [
        { code: 'en', name: 'English' },
        { code: 'ta', name: 'தமிழ் (Tamil)' },
        { code: 'si', name: 'සිංහල (Sinhala)' }
    ];

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    return (
        <div className="relative group z-50">
            <button
                className="flex items-center space-x-1 hover:bg-eco-green-600 px-3 py-2 rounded-full transition-colors text-white"
                aria-label={t('language_selector')}
                aria-haspopup="true"
            >
                <Globe className="h-5 w-5" />
                <span className="hidden lg:inline text-sm font-medium uppercase">{i18n.language.split('-')[0]}</span>
            </button>
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl py-2 hidden group-hover:block border border-gray-100 overflow-hidden ring-1 ring-black ring-opacity-5">
                {languages.map((lng) => (
                    <button
                        key={lng.code}
                        onClick={() => changeLanguage(lng.code)}
                        className={`block w-full text-left px-4 py-3 text-sm hover:bg-eco-green-50 transition-colors ${i18n.language === lng.code ? 'font-bold text-eco-green-700 bg-eco-green-50' : 'text-gray-700'}`}
                        lang={lng.code}
                    >
                        {lng.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default LanguageSelector;
