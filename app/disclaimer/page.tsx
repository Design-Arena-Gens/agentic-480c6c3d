"use client";
import { useI18n } from "../../components/i18n/LanguageProvider";

export default function DisclaimerPage() {
  const { t } = useI18n();
  return (
    <section className="section">
      <h1>{t("pages.disclaimer.title")}</h1>
      <div className="card" style={{ lineHeight: 1.8 }}>{t("pages.disclaimer.body")}</div>
    </section>
  );
}
