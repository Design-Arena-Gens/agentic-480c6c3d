"use client";
import Link from "next/link";
import { useI18n, Lang } from "./i18n/LanguageProvider";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="brand">{t("siteName")}</div>
      <nav className="nav">
        <Link href="/">{t("nav.home")}</Link>
        <Link href="/about">{t("nav.about")}</Link>
        <Link href="/contact">{t("nav.contact")}</Link>
        <Link href="/privacy-policy">{t("nav.privacy")}</Link>
        <Link href="/disclaimer">{t("nav.disclaimer")}</Link>
      </nav>
      <div className="controls">
        <label className="select">
          <span style={{ marginRight: 8 }}>{t("common.language")}:</span>
          <select
            aria-label="Language"
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            style={{ background: "transparent", color: "inherit", border: "none" }}
          >
            <option value="en">EN</option>
            <option value="hi">???</option>
            <option value="mr">???</option>
            <option value="de">DE</option>
            <option value="ne">NE</option>
            <option value="ru">RU</option>
          </select>
        </label>
        <button className="button" onClick={toggleTheme} aria-label="Toggle theme">
          {t("common.theme")} ? {theme === "dark" ? t("common.dark") : t("common.light")}
        </button>
      </div>
    </header>
  );
}
