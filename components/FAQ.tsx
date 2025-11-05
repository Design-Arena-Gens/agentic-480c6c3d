import { useI18n } from "./i18n/LanguageProvider";

export function FAQ() {
  const { t } = useI18n();
  const items = [
    { q: t("faq.q1.q"), a: t("faq.q1.a") },
    { q: t("faq.q2.q"), a: t("faq.q2.a") },
    { q: t("faq.q3.q"), a: t("faq.q3.a") }
  ];
  return (
    <section className="section">
      <h2>{t("faq.title")}</h2>
      <div className="grid">
        {items.map((it, idx) => (
          <div className="col-12" key={idx}>
            <details className="card">
              <summary style={{ cursor: 'pointer' }}>{it.q}</summary>
              <div style={{ marginTop: 8 }} className="text-muted">{it.a}</div>
            </details>
          </div>
        ))}
      </div>
    </section>
  );
}
