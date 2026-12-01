"use client";

import type { CSSProperties, FormEvent } from "react";
import type { HomeCopy } from "./content";

/** The quote form (UI only): on submit it opens the demo's WhatsApp link, with the form's text added to the message. */
export default function QuoteForm({ t, whatsapp }: { t: HomeCopy["contact"]["form"]; whatsapp: string }) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const line = (label: string, key: string) => {
      const v = String(f.get(key) ?? "").trim();
      return v ? `${label}: ${v}` : "";
    };
    const text = [t.title, line(t.name, "name"), line(t.phone, "phone"), line(t.type, "type"), line(t.message, "message")].filter(Boolean).join("\n");
    const url = new URL(whatsapp, window.location.href);
    const intro = url.searchParams.get("text");
    if (intro !== null) url.searchParams.set("text", `${intro}\n\n${text}`);
    window.open(url.toString(), "_blank", "noopener");
  }

  const label: CSSProperties = { display: "grid", gap: 6, fontWeight: 500, fontSize: 15 };
  const field: CSSProperties = { minHeight: 48, padding: "0 14px", border: "1px solid #8A8374", borderRadius: 6, font: "inherit", background: "#FFFFFF", color: "var(--fb-ink)", width: "100%" };

  return (
    <form onSubmit={onSubmit} aria-label={t.title} style={{ background: "#FFFFFF", borderRadius: 8, padding: 30, display: "grid", gap: 16, border: "1px solid #D9D1C0", minWidth: 0 }}>
      <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <label style={label}>
          {t.name}
          <input type="text" name="name" autoComplete="name" style={field} />
        </label>
        <label style={label}>
          {t.phone}
          <input type="tel" name="phone" autoComplete="tel" style={field} />
        </label>
      </div>
      <label style={label}>
        {t.type}
        <select name="type" style={{ ...field, padding: "0 12px" }}>
          {t.options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label style={label}>
        {t.message}
        <textarea name="message" rows={4} placeholder={t.placeholder} style={{ ...field, minHeight: 0, padding: "12px 14px", resize: "vertical" }} />
      </label>
      <button type="submit" style={{ minHeight: 54, border: 0, borderRadius: 8, background: "var(--fb-ink)", color: "var(--fb-paper)", font: "inherit", fontWeight: 600, fontSize: 17, cursor: "pointer", padding: "0 16px" }}>
        {t.submit}
      </button>
      <p style={{ margin: 0, fontSize: 13, color: "#59635C" }}>{t.note}</p>
    </form>
  );
}
