"use client";
import React from "react";
import { useI18n } from "../../components/i18n/LanguageProvider";

export default function ContactPage() {
  const { t } = useI18n();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  function onSave() {
    const item = { name, email, message, ts: Date.now() };
    try {
      const key = "hl_contact_msgs";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.unshift(item);
      localStorage.setItem(key, JSON.stringify(prev));
      alert(t("pages.contact.save"));
      setName(""); setEmail(""); setMessage("");
    } catch {}
  }

  return (
    <section className="section">
      <h1>{t("pages.contact.title")}</h1>
      <p className="text-muted">{t("pages.contact.body")}</p>
      <div className="grid">
        <div className="col-6"><label>{t("pages.contact.name")}<input className="input" value={name} onChange={e=>setName(e.target.value)} /></label></div>
        <div className="col-6"><label>{t("pages.contact.email")}<input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} /></label></div>
        <div className="col-12"><label>{t("pages.contact.message")}<textarea className="textarea" rows={6} value={message} onChange={e=>setMessage(e.target.value)} /></label></div>
        <div className="col-12"><button className="button" onClick={onSave}>{t("pages.contact.save")}</button></div>
      </div>
    </section>
  );
}
