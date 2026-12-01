"use client";

import type { CSSProperties, FormEvent } from "react";
import type { DemoBrand } from "../types";
import type { HomeCopy } from "./content";

const label: CSSProperties = { display: "block", fontWeight: 700, fontSize: 15, marginBottom: 6 };
const field: CSSProperties = { width: "100%", boxSizing: "border-box", minHeight: 48, padding: "10px 14px", border: "1px solid #8C9396", background: "#FBFAF7", color: "var(--ink)" };

/** Adds the form's text to the WhatsApp link (which already says which demo this is). */
function withText(url: string, text: string) {
  if (!/^https?:/.test(url)) return url;
  const u = new URL(url);
  u.searchParams.set("text", `${u.searchParams.get("text") ?? ""}\n\n${text}`.trim());
  return u.toString();
}

/** The hero quote form. UI only: sending it opens StationByte's WhatsApp with the answers written out. `display` is the heading font. */
export default function QuoteForm({ t, whatsapp, display, brand }: { t: HomeCopy["form"]; whatsapp: string; display: string; brand: DemoBrand }) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      t.waIntro,
      `${t.name}: ${f.get("nombre") ?? ""}`,
      `${t.phone}: ${f.get("telefono") ?? ""}`,
      `${t.type}: ${f.get("tipo") ?? ""}`,
      String(f.get("mensaje") ?? ""),
    ].filter((l) => l.trim());
    window.open(withText(whatsapp, lines.join("\n")), "_blank", "noopener");
  }
  return (
    <form onSubmit={onSubmit} className="pad-m" style={{ padding: 26, display: "grid", gap: 16 }}>
      <div>
        <label htmlFor="a-nombre" style={label}>{t.name}</label>
        <input id="a-nombre" name="nombre" type="text" autoComplete="name" placeholder={t.namePh} style={field} />
      </div>
      <div>
        <label htmlFor="a-tel" style={label}>{t.phone}</label>
        <input id="a-tel" name="telefono" type="tel" autoComplete="tel" placeholder={t.phonePh} style={field} />
      </div>
      <div>
        <label htmlFor="a-tipo" style={label}>{t.type}</label>
        <select id="a-tipo" name="tipo" style={field}>
          {t.types.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="a-msg" style={label}>{t.message}</label>
        <textarea id="a-msg" name="mensaje" rows={3} placeholder={t.messagePh} style={{ ...field, minHeight: undefined, resize: "vertical" }} />
      </div>
      <button type="submit" style={{ minHeight: 54, border: 0, background: brand.primary, color: brand.onPrimary, fontFamily: display, fontWeight: 800, fontSize: 18, cursor: "pointer" }}>
        {t.submit}
      </button>
      <p style={{ margin: 0, fontSize: 14, color: "#4A5559" }}>{t.note}</p>
    </form>
  );
}
