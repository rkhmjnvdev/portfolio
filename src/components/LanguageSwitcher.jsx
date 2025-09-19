import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageSwitcher = () => {
  const { language, changeLanguage } = useLanguage();

  const languages = [
    { code: 'en', name: 'EN',  },
    { code: 'uz', name: 'UZ',  },
    { code: 'ru', name: 'RU',  }
  ];

  return (
    <div className="btn-languages fixed  right-4 z-50">
      <div className="bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
        <div className=" langs-switch flex space-x-1">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`lang-btn ${language === lang.code ? 'active' : ''}`}
            >
              <span>{lang.flag}</span>
              <span className="text-sm font-medium">{lang.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageSwitcher;