"use client";

import type { CSSProperties, FormEvent } from "react";
import type { HomeCopy } from "./content";

const label: CSSProperties = { display: "block", fontWeight: 700, fontSize: 14, marginBottom: 6 };
const field: CSSProperties = { width: "100%", minHeight: 50, padding: "0 14px", border: "1px solid color-mix(in srgb, var(--primary) 45%, #FFFFFF)", borderRadius: 12, font: "inherit", background: "#FFFFFF", color: "var(--ink)" };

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
    <form onSubmit={onSubmit} style={{ background: "#FFFFFF", color: "var(--ink)", borderRadius: 20, padding: "clamp(20px, 3vw, 32px)", display: "grid", gap: 16 }}>
      <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label htmlFor="pc-name" style={label}>{t.name}</label>
          <input id="pc-name" name="name" type="text" autoComplete="name" required style={field} />
        </div>
        <div>
          <label htmlFor="pc-phone" style={label}>{t.phone}</label>
          <input id="pc-phone" name="phone" type="tel" autoComplete="tel" required style={field} />
        </div>
      </div>
      <div>
        <label htmlFor="pc-type" style={label}>{t.type}</label>
        <select id="pc-type" name="type" style={{ ...field, padding: "0 12px" }}>
          {t.types.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="pc-message" style={label}>{t.message}</label>
        <textarea id="pc-message" name="message" rows={4} placeholder={t.placeholder} style={{ ...field, minHeight: 0, padding: "12px 14px", resize: "vertical" }} />
      </div>
      <button type="submit" style={{ minHeight: 56, border: 0, borderRadius: 14, background: "var(--secondary)", color: "#FFFFFF", font: "inherit", fontWeight: 700, fontSize: 17, cursor: "pointer" }}>{t.submit}</button>
      <p style={{ margin: 0, fontSize: 13, color: "color-mix(in srgb, var(--ink) 78%, #FFFFFF)" }}>{t.note}</p>
    </form>
  );
}
