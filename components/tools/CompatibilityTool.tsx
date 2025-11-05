"use client";
import React, { useState } from "react";
import { useI18n } from "../i18n/LanguageProvider";

const SIGNS = [
  "Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"
];

function hash(s: string) {
  let h = 0;
  for (let i=0;i<s.length;i++) h = Math.imul(31, h) + s.charCodeAt(i) | 0;
  return Math.abs(h);
}

export function CompatibilityTool() {
  const { t } = useI18n();
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [sign1, setSign1] = useState("");
  const [sign2, setSign2] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [desc, setDesc] = useState<string>("");

  function onCheck() {
    const seed = hash(name1 + sign1 + name2 + sign2);
    const pct = (seed % 61) + 40; // 40..100
    setScore(pct);
    let d = "";
    if (pct > 85) d = "A magnetic pairing with effortless flow.";
    else if (pct > 70) d = "Strong resonance; nurture communication for brilliance.";
    else if (pct > 55) d = "Balanced chemistry; intention turns sparks into flame.";
    else d = "Different rhythms; patience and curiosity reveal harmony.";
    setDesc(d);
  }

  return (
    <div className="card">
      <h3>{t("tools.compatibility.title")}</h3>
      <div className="grid">
        <div className="col-6"><label>{t("tools.compatibility.name1")}<input className="input" value={name1} onChange={e=>setName1(e.target.value)} /></label></div>
        <div className="col-6"><label>{t("tools.compatibility.name2")}<input className="input" value={name2} onChange={e=>setName2(e.target.value)} /></label></div>
        <div className="col-6"><label>{t("tools.compatibility.zodiac1")}<select className="select" value={sign1} onChange={e=>setSign1(e.target.value)}><option value="">-</option>{SIGNS.map(s=>(<option key={s} value={s}>{s}</option>))}</select></label></div>
        <div className="col-6"><label>{t("tools.compatibility.zodiac2")}<select className="select" value={sign2} onChange={e=>setSign2(e.target.value)}><option value="">-</option>{SIGNS.map(s=>(<option key={s} value={s}>{s}</option>))}</select></label></div>
        <div className="col-12"><button className="button" onClick={onCheck}>{t("tools.compatibility.check")}</button></div>
      </div>
      {score !== null && (
        <div className="section">
          <div className="card" style={{ background: 'transparent' }}>
            <div style={{ fontSize: 28, fontWeight: 800 }}>{score}%</div>
            <div className="text-muted">{desc}</div>
          </div>
        </div>
      )}
    </div>
  );
}
