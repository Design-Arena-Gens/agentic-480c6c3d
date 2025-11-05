import Link from "next/link";
import { useI18n } from "./i18n/LanguageProvider";

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div>
          ? {year} {t("siteName")}. {t("common.rights")}
        </div>
        <nav className="nav">
          <Link href="/about">{t("nav.about")}</Link>
          <Link href="/contact">{t("nav.contact")}</Link>
          <Link href="/privacy-policy">{t("nav.privacy")}</Link>
          <Link href="/disclaimer">{t("nav.disclaimer")}</Link>
        </nav>
      </div>
    </footer>
  );
}
