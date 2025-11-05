"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "./locales/en";
import hi from "./locales/hi";
import mr from "./locales/mr";
import de from "./locales/de";
import ne from "./locales/ne";
import ru from "./locales/ru";

export type Lang = "en" | "hi" | "mr" | "de" | "ne" | "ru";

const DICTS: Record<Lang, any> = { en, hi, mr, de, ne, ru };

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("hl_lang") as Lang | null;
      if (stored) setLangState(stored);
    } catch {}
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("hl_lang", l); } catch {}
  };

  const t = (key: string) => {
    const dict = DICTS[lang] || en;
    const parts = key.split(".");
    let cur: any = dict;
    for (const p of parts) cur = cur?.[p];
    if (typeof cur === "string") return cur;
    // fallback to en
    let curEn: any = en;
    for (const p of parts) curEn = curEn?.[p];
    return typeof curEn === "string" ? curEn : key;
  };

  const value = useMemo(() => ({ lang, setLang, t }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
