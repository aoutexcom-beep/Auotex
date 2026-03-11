"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export type Locale = "en" | "es" | "hi";

const translations: Record<
  Locale,
  {
    nav: { trade: string; aboutUs: string; faq: string; bonus: string; home: string };
    auth: { signUp: string; login: string };
    lang: string;
  }
> = {
  en: {
    nav: { trade: "Trade", aboutUs: "About Us", faq: "FAQ", bonus: "Bonus", home: "Home" },
    auth: { signUp: "Sign Up", login: "Login" },
    lang: "EN",
  },
  es: {
    nav: { trade: "Operar", aboutUs: "Nosotros", faq: "Preguntas", bonus: "Bonificación", home: "Inicio" },
    auth: { signUp: "Registrarse", login: "Entrar" },
    lang: "ES",
  },
  hi: {
    nav: { trade: "ट्रेड", aboutUs: "हमारे बारे में", faq: "सवाल", bonus: "बोनस", home: "होम" },
    auth: { signUp: "साइन अप", login: "लॉगिन" },
    lang: "हिन्दी",
  },
};

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof translations)["en"];
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const t = useMemo(() => translations[locale], [locale]);
  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t]
  );
  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
