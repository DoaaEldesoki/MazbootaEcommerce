import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageToggleSimple = () => {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  const changeLanguage = (languageCode) => {
    i18n.changeLanguage(languageCode);
    // Update document direction for Arabic
    document.documentElement.dir = languageCode === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = languageCode;
  };

  const toggleLanguage = () => {
    const newLanguage = isArabic ? 'en' : 'ar';
    changeLanguage(newLanguage);
  };

  return (
    <div className="flex items-center space-x-3">
      {/* Language Labels */}
      <span 
        className={`text-sm font-medium transition-colors duration-200 ${
          !isArabic ? 'text-blue-600' : 'text-gray-500'
        }`}
      >
        EN
      </span>
      
      {/* Toggle Switch */}
      <button
        onClick={toggleLanguage}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 hover:opacity-80 ${
          isArabic ? 'bg-blue-600' : 'bg-gray-300'
        }`}
        aria-label="Toggle language"
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform duration-200 ${
            isArabic ? '-translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
      
      <span 
        className={`text-sm font-medium transition-colors duration-200 ${
          isArabic ? 'text-blue-600' : 'text-gray-500'
        }`}
      >
        ع
      </span>
    </div>
  );
};

export default LanguageToggleSimple;

