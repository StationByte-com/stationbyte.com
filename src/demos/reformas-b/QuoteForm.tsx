"use client";

import type { CSSProperties, FormEvent } from "react";
import type { DemoBrand } from "../types";
import type { HomeCopy } from "./content";

const label: CSSProperties = { display: "block", fontSize: 14, fontWeight: 600, marginBottom: 6 };
const field: CSSProperties = { width: "100%", boxSizing: "border-box", minHeight: 48, padding: "10px 0", border: 0, borderBottom: "1.5px solid var(--ink)", background: "transparent", color: "var(--ink)" };

/** Adds the form's text to the WhatsApp link (which already says which demo this is). */
function withText(url: string, text: string) {
  if (!/^https?:/.test(url)) return url;
  const u = new URL(url);
  u.searchParams.set("text", `${u.searchParams.get("text") ?? ""}\n\n${text}`.trim());
  return u.toString();
}

/** The contact block's quote form. UI only: sending it opens WhatsApp with the answers written out. `display` is the serif font. */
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
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 20, maxWidth: 520 }}>
      <h3 style={{ margin: "0 0 4px", fontFamily: display, fontWeight: 500, fontSize: 28 }}>{t.title}</h3>
      <div>
        <label htmlFor="b-nombre" style={label}>{t.name}</label>
        <input id="b-nombre" name="nombre" type="text" autoComplete="name" style={field} />
      </div>
      <div>
        <label htmlFor="b-tel" style={label}>{t.phone}</label>
        <input id="b-tel" name="telefono" type="tel" autoComplete="tel" style={field} />
      </div>
      <div>
        <label htmlFor="b-tipo" style={label}>{t.type}</label>
        <select id="b-tipo" name="tipo" style={field}>
          {t.types.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="b-msg" style={label}>{t.message}</label>
        <textarea id="b-msg" name="mensaje" rows={3} placeholder={t.messagePh} style={{ ...field, minHeight: undefined, resize: "vertical" }} />
      </div>
      <button type="submit" style={{ justifySelf: "start", minHeight: 54, padding: "0 32px", border: 0, borderRadius: 999, background: brand.primary, color: brand.onPrimary, fontWeight: 700, fontSize: 17, cursor: "pointer" }}>
        {t.submit}
      </button>
      <p style={{ margin: 0, fontSize: 14, color: "#5C554C" }}>{t.note}</p>
    </form>
  );
}
