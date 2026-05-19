import React from "react";
import i18n from "../i18n";
import { useEffect } from "react";

const LanguageSwitcher = () => {
  const toggleLanguage = () => {
    const nextLanguage =
      i18n.language === "fr"
        ? "en"
        : i18n.language === "en"
        ? "ar"
        : "fr";

    i18n.changeLanguage(nextLanguage);
  };
  useEffect(() => {
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);

  return (
    <button onClick={toggleLanguage} className="language-switcher">
      {i18n.language.toUpperCase()}
    </button>
  );
};

export default LanguageSwitcher;
