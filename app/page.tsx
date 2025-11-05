"use client";
import Hero3D from "../components/Hero3D";
import { useI18n } from "../components/i18n/LanguageProvider";
import { HoroscopeTool } from "../components/tools/HoroscopeTool";
import { CompatibilityTool } from "../components/tools/CompatibilityTool";
import { FAQ } from "../components/FAQ";

export default function HomePage() {
  const { t } = useI18n();
  return (
    <>
      <div className="section">
        <div className="hero" style={{ position: 'relative' }}>
          <Hero3D />
          <div className="heroOverlay">
            <div>
              <h1 className="heroTitle">{t("hero.title")}</h1>
              <p className="heroSubtitle">{t("hero.subtitle")}</p>
              <a href="#tools" className="button" style={{ display: 'inline-block', marginTop: 12 }}>{t("hero.cta")}</a>
            </div>
          </div>
        </div>
      </div>

      <section id="tools" className="section">
        <h2>{t("tools.title")}</h2>
        <div className="grid">
          <div className="col-6"><HoroscopeTool /></div>
          <div className="col-6"><CompatibilityTool /></div>
        </div>
      </section>

      <FAQ />
    </>
  );
}
