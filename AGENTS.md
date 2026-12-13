<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Languages (i18n)

The site is published in every language listed in `src/i18n/locales.ts` with next-intl (spec: `docs/i18n/SPEC.md`).
- Never hard-code visitor-facing text in components: add it to `messages/en.json` and to every other `messages/<locale>.json`, written as native copy for that market (see `docs/i18n/TRANSLATION_BRIEF.md`), then run `npm run i18n:check`.
- Internal links use `Link`/`usePathname` from `@/i18n/navigation`, never `next/link`, so the language prefix is kept.
- New pages: put them under `src/app/[locale]/`, call `loadLocale(params)` first, and build metadata with `pageMetadata({ locale, ... })` so canonical and hreflang are set. Add the path to `src/app/sitemap.ts`.
- After changing a page headline, run `npm run og:build` to refresh social images in every language.


## Social media (owner rule, 2026-12-09)

StationByte's profiles (`stationbyte` on Instagram, Facebook, LinkedIn, YouTube, TikTok and Threads) follow
`docs/specs/2026-12-09-social-launch.md`; every change, post and reading goes in `docs/social-ledger/ledger.json`
(`npm run social:ledger`; never delete entries, mark them superseded).
- Every batch of generated content (images, videos, captions, links) goes to the owner on a review page first.
  Nothing is published or scheduled until the owner approves that batch, recorded in its `batch.json`. Profile
  settings, the toolkit, renders and the ledger need no approval.
- English first, with Spanish (Spain) and Portuguese (Brazil). AI voice, no face. Organic only, no spend.
- LinkedIn is its own track (spec D12): the software studio for founders and growing teams, English only, never
  the `/websites` offer.
- Claims only from `src/content/` and the live site; no invented clients, reviews or numbers.
- Media lives on the Kingston SSD (owner rule, 2026-12-13): `marketing/social/out` is a link to
  `/Volumes/Kingston/Media/Squad/stationbyte/toolkit-out`, and posted files are kept in
  `/Volumes/Kingston/Media/Squad/stationbyte/<run>/`. Never render or keep media, takes, music or voice on the
  Mac's own disk. If `/Volumes/Kingston` is not connected, stop and ask the owner to connect it. Never run
  `git worktree remove --force` on a worktree that holds renders: it deletes gitignored files.
- The Chrome profile signed in as contact@stationbyte.com also runs Calenspot's accounts: confirm the acting profile
  is `@stationbyte`/StationByte before any change, and never touch `@calenspot` from StationByte work.
- Owner-only actions (creating accounts, passwords, phone or ID verification, app-only settings): open the exact
  page and name the single action.
