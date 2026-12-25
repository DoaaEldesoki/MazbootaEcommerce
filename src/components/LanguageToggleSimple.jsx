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
    <button
      type="button"
      onClick={toggleLanguage}
      className="h-10 min-w-10 px-2 rounded-md border border-gray-200 text-sm font-medium text-gray-700 hover:text-primary"
      lang={isArabic ? 'en' : 'ar'}
    >
      {isArabic ? 'English' : 'عربي'}
    </button>
  );
};

export default LanguageToggleSimple;

