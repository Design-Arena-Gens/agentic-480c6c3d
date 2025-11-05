"use client";
import { useI18n } from "../../components/i18n/LanguageProvider";

export default function PrivacyPage() {
  const { t } = useI18n();
  return (
    <section className="section">
      <h1>{t("pages.privacy.title")}</h1>
      <div className="card" style={{ lineHeight: 1.8 }}>{t("pages.privacy.body")}</div>
    </section>
  );
}
