"use client";

import type { CSSProperties, FormEvent } from "react";
import { useId } from "react";
import type { FormCopy } from "./content";

export type FormStyles = {
  form: CSSProperties;
  title?: CSSProperties;
  label: CSSProperties;
  field: CSSProperties;
  button: CSSProperties;
  privacy: CSSProperties;
};

/** Quote form, UI only: on submit it opens the demo's WhatsApp link (StationByte's), with the form's text appended. */
export default function QuoteForm({ copy, whatsapp, styles, rows = 4 }: { copy: FormCopy; whatsapp: string; styles: FormStyles; rows?: number }) {
  const id = useId();
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const lines = [
      copy.intro,
      `${copy.name}: ${String(d.get("name") ?? "")}`,
      `${copy.phone}: ${String(d.get("phone") ?? "")}`,
      `${copy.type}: ${String(d.get("type") ?? "")}`,
      String(d.get("message") ?? ""),
    ].filter((l) => l.trim() !== "");
    const url = whatsapp.includes("text=") ? `${whatsapp}${encodeURIComponent(`\n\n${lines.join("\n")}`)}` : whatsapp;
    window.open(url, "_blank", "noopener");
  }
  return (
    <form onSubmit={onSubmit} style={styles.form}>
      {copy.title && <h3 style={styles.title}>{copy.title}</h3>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        <label htmlFor={`${id}-name`} style={styles.label}>
          {copy.name}
          <input id={`${id}-name`} type="text" name="name" autoComplete="name" style={styles.field} />
        </label>
        <label htmlFor={`${id}-phone`} style={styles.label}>
          {copy.phone}
          <input id={`${id}-phone`} type="tel" name="phone" autoComplete="tel" style={styles.field} />
        </label>
      </div>
      <label htmlFor={`${id}-type`} style={styles.label}>
        {copy.type}
        <select id={`${id}-type`} name="type" style={{ ...styles.field, paddingRight: 12 }}>
          {copy.options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label htmlFor={`${id}-message`} style={styles.label}>
        {copy.message}
        <textarea id={`${id}-message`} name="message" rows={rows} style={{ ...styles.field, minHeight: 0, paddingTop: 12, paddingBottom: 12, resize: "vertical" }} />
      </label>
      <button type="submit" style={styles.button}>
        {copy.submit}
      </button>
      <p style={styles.privacy}>{copy.privacy}</p>
    </form>
  );
}
