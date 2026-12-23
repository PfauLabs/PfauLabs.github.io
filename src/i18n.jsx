// UI language: English by default, Russian and Japanese on request. Choice is kept in localStorage.
import { createContext, useContext, useEffect, useState } from "react";
import { DICT, LANGS, LOCALES } from "./i18n-dict.js";

export { LANGS };

const Ctx = createContext(null);

const saved = () => {
  try {
    const l = localStorage.getItem("lang");
    return l in LANGS ? l : "en";
  } catch {
    return "en"; // storage blocked
  }
};

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(saved);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {} // storage blocked: language still switches, just isn't remembered
  };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

// t("English text", { n: 3 }) → translated text with {n} filled in; date(iso) → localized date
export function useT() {
  const { lang, setLang } = useContext(Ctx);
  const t = (s, vars = {}) => (DICT[lang]?.[s] ?? s).replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  const date = (d) =>
    new Date(d).toLocaleDateString(LOCALES[lang], { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return { t, date, lang, setLang };
}
