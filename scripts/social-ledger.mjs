// Validates docs/social-ledger/ledger.json: the append-only record of every social change, post, reading and decision.
// Same entry format as the Calenspot social ledger. Run with `npm run social:ledger`.
import { readFileSync } from "node:fs";

const file = new URL("../docs/social-ledger/ledger.json", import.meta.url);
const KINDS = ["change", "post", "publish", "asset", "test", "kpi", "finding", "decision"];
const PLATFORMS = ["instagram", "facebook", "linkedin", "youtube", "tiktok", "threads", "site", "all"];
const STATUSES = ["live", "scheduled", "draft", "superseded", "open", "done", "historical"];
const FIELDS = ["id", "date", "kind", "platform", "summary", "before", "after", "evidence", "status", "supersedes"];
const ID = /^S-\d{4,}$/;

const data = JSON.parse(readFileSync(file, "utf8"));
const errors = [];
if (!Array.isArray(data.entries)) errors.push('ledger must have an "entries" list');
const seen = new Set();
for (const [i, e] of (data.entries ?? []).entries()) {
  const id = e?.id ?? `#${i}`;
  const bad = (m) => errors.push(`${id}: ${m}`);
  for (const k of ["id", "date", "kind", "platform", "summary", "evidence", "status"]) if (!(k in e)) bad(`missing ${k}`);
  for (const k of Object.keys(e)) if (!FIELDS.includes(k)) bad(`unknown field ${k}`);
  if (!ID.test(e.id ?? "")) bad("id must look like S-0001");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date ?? "") || Number.isNaN(Date.parse(e.date))) bad(`bad date ${e.date}`);
  if (!KINDS.includes(e.kind)) bad(`kind must be one of ${KINDS.join(", ")}`);
  if (!PLATFORMS.includes(e.platform)) bad(`platform must be one of ${PLATFORMS.join(", ")}`);
  if (!STATUSES.includes(e.status)) bad(`status must be one of ${STATUSES.join(", ")}`);
  if (typeof e.summary !== "string" || !e.summary) bad("summary must be text");
  if (!Array.isArray(e.evidence) || e.evidence.some((x) => typeof x !== "string" || !x)) bad("evidence must be a list of text");
  if (seen.has(e.id)) bad("duplicate id");
  seen.add(e.id);
}
for (const e of data.entries ?? []) if (e.supersedes && !seen.has(e.supersedes)) errors.push(`${e.id}: supersedes unknown ${e.supersedes}`);

if (errors.length) {
  console.error(`social ledger invalid:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`social ledger ok: ${data.entries.length} entries`);
