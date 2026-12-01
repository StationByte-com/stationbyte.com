"use client";

import type { CSSProperties, FormEvent } from "react";
import type { HomeCopy } from "./content";

const label: CSSProperties = { display: "block", fontWeight: 700, fontSize: 14, marginBottom: 6 };
const field: CSSProperties = { width: "100%", minHeight: 50, padding: "0 14px", border: "1px solid color-mix(in srgb, var(--ink) 48%, #FFFFFF)", borderRadius: 0, font: "inherit", background: "#FFFFFF", color: "var(--ink)" };

/** Adds the form text to the WhatsApp link (StationByte's number, which already says which demo this is). */
function withText(whatsapp: string, text: string) {
  return whatsapp.includes("text=") ? `${whatsapp}${encodeURIComponent(`\n\n${text}`)}` : whatsapp;
}

/** The quote form: UI only. On submit it opens WhatsApp with the form's text. */
export default function QuoteForm({ t, whatsapp }: { t: HomeCopy["contact"]["form"]; whatsapp: string }) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const lines = [t.intro, `${t.name}: ${d.get("name") ?? ""}`, `${t.phone}: ${d.get("phone") ?? ""}`, `${t.type}: ${d.get("type") ?? ""}`, String(d.get("message") ?? "")];
    window.open(withText(whatsapp, lines.filter(Boolean).join("\n")), "_blank", "noopener");
  }
  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 18, background: "color-mix(in srgb, var(--paper) 30%, #FFFFFF)", border: "1px solid color-mix(in srgb, var(--ink) 20%, var(--paper))", padding: "clamp(20px, 3vw, 40px)" }}>
      <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <div>
          <label htmlFor="pb-name" style={label}>{t.name}</label>
          <input id="pb-name" name="name" type="text" autoComplete="name" required style={field} />
        </div>
        <div>
          <label htmlFor="pb-phone" style={label}>{t.phone}</label>
          <input id="pb-phone" name="phone" type="tel" autoComplete="tel" required style={field} />
        </div>
      </div>
      <div>
        <label htmlFor="pb-type" style={label}>{t.type}</label>
        <select id="pb-type" name="type" style={{ ...field, padding: "0 12px" }}>
          {t.types.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="pb-message" style={label}>{t.message}</label>
        <textarea id="pb-message" name="message" rows={5} placeholder={t.placeholder} style={{ ...field, minHeight: 0, padding: "12px 14px", resize: "vertical" }} />
      </div>
      <button type="submit" style={{ minHeight: 56, border: 0, borderRadius: 999, background: "var(--primary)", color: "var(--on-primary)", font: "inherit", fontWeight: 700, fontSize: 17, cursor: "pointer" }}>{t.submit}</button>
      <p style={{ margin: 0, fontSize: 13, color: "color-mix(in srgb, var(--ink) 78%, #FFFFFF)" }}>{t.note}</p>
    </form>
  );
}
