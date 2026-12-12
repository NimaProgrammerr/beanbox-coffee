import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  translations,
  type Language,
  type Translation,
} from "../i18n/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translation;
  direction: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({
  children,
}: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem("beanbox-language");

    if (
      savedLanguage === "en" ||
      savedLanguage === "fa" ||
      savedLanguage === "tr" ||
      savedLanguage === "de" ||
      savedLanguage === "ar"
    ) {
      return savedLanguage;
    }

    return "en";
  });

  const direction: "ltr" | "rtl" =
    language === "fa" || language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    localStorage.setItem("beanbox-language", language);

    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language, direction]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    direction,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}