import React, { createContext, useContext, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import * as Localization from "expo-localization";

type Language = "en" | "fr" | "ar";

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: boolean;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();
  const [language, setLanguageState] = useState<Language>("en");
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    // Get device language
    const deviceLang = Localization.getLocales()[0]?.languageCode || "en";
    const supportedLangs = ["en", "fr", "ar"];
    const lang = (supportedLangs.includes(deviceLang) ? deviceLang : "en") as Language;

    setLanguageState(lang);
    i18n.changeLanguage(lang);
    setIsRTL(lang === "ar");
  }, [i18n]);

  const handleSetLanguage = (lang: Language) => {
    setLanguageState(lang);
    i18n.changeLanguage(lang);
    setIsRTL(lang === "ar");
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage: handleSetLanguage, isRTL }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}
