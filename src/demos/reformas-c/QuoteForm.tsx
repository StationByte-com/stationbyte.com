"use client";

import type { CSSProperties, FormEvent } from "react";
import type { DemoBrand } from "../types";
import type { HomeCopy } from "./content";

const label: CSSProperties = { display: "block", fontWeight: 700, fontSize: 15, marginBottom: 6 };
const field: CSSProperties = { width: "100%", boxSizing: "border-box", minHeight: 50, padding: "10px 14px", borderRadius: 14, border: "1.5px solid #9DB3B4", background: "#FFFDF9", color: "var(--ink)" };

/** Adds the form's text to the WhatsApp link (which already says which demo this is). */
function withText(url: string, text: string) {
  if (!/^https?:/.test(url)) return url;
  const u = new URL(url);
  u.searchParams.set("text", `${u.searchParams.get("text") ?? ""}\n\n${text}`.trim());
  return u.toString();
}

/** "Cuéntame tu reforma". UI only: sending it opens WhatsApp with the answers written out. */
export default function QuoteForm({ t, whatsapp, waLabel, brand }: { t: HomeCopy["form"]; whatsapp: string; waLabel: string; brand: DemoBrand }) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      t.waIntro,
      `${t.name}: ${f.get("nombre") ?? ""}`,
      `${t.phone}: ${f.get("telefono") ?? ""}`,
      `${t.type} ${f.get("tipo") ?? ""}`,
      String(f.get("mensaje") ?? ""),
    ].filter((l) => l.trim());
    window.open(withText(whatsapp, lines.join("\n")), "_blank", "noopener");
  }
  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 16 }}>
      <div>
        <label htmlFor="c-nombre" style={label}>{t.name}</label>
        <input id="c-nombre" name="nombre" type="text" autoComplete="name" style={field} />
      </div>
      <div>
        <label htmlFor="c-tel" style={label}>{t.phone}</label>
        <input id="c-tel" name="telefono" type="tel" autoComplete="tel" style={field} />
      </div>
      <div>
        <label htmlFor="c-tipo" style={label}>{t.type}</label>
        <select id="c-tipo" name="tipo" style={field}>
          {t.types.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="c-msg" style={label}>{t.message}</label>
        <textarea id="c-msg" name="mensaje" rows={3} placeholder={t.messagePh} style={{ ...field, minHeight: undefined, resize: "vertical" }} />
      </div>
      <button type="submit" style={{ minHeight: 56, border: 0, borderRadius: 16, background: brand.primary, color: brand.onPrimary, fontWeight: 700, fontSize: 18, cursor: "pointer" }}>
        {t.submit}
      </button>
      <p style={{ margin: 0, fontSize: 14, color: "#4F6F72" }}>
        {t.notePrefix}{" "}
        <a href={whatsapp} target="_blank" rel="noopener" className="lk" style={{ fontWeight: 700, textDecoration: "underline" }}>{waLabel}</a>. {t.noteSuffix}
      </p>
    </form>
  );
}
