# Spec: StationByte social media launch and always-on content (2026-12-09)

Plan: [`docs/plans/2026-12-09-social-launch.md`](../plans/2026-12-09-social-launch.md).
Ledger: [`docs/social-ledger/ledger.json`](../social-ledger/ledger.json) (`npm run social:ledger`).
Model: the Calenspot system (Calenspot landing repo, `docs/specs/2026-11-09-social-relaunch.md`, toolkit
`marketing/social/`, weekly task `calenspot-social-weekly`). We copy its process (approval gate, ledger, weekly
task, review pages, native schedulers) with a lighter content format.

## Problem (audit, 2026-12-09)

- Instagram `@stationbyte` exists (created by the owner): professional account, category "Product/service", public
  email contact@stationbyte.com. It is empty: no photo, bio or website, 0 posts, no WhatsApp or phone. Accounts
  Center shows it as a lone profile, not linked to any Facebook Page or Meta business portfolio.
- The only Meta business portfolio (675558588299908) is named "SkedEz", although its legal name is StationByte, LLC
  and its website is stationbyte.com. It holds only the Calenspot Page and Instagram.
- There is no StationByte Facebook Page, YouTube channel, LinkedIn company page, TikTok or Threads. The handle
  `stationbyte` was free on YouTube, TikTok and LinkedIn (company slug) on 2026-12-09.
- stationbyte.com links to no profile, and the Organization in its JSON-LD has no `sameAs`.
- stationbyte.com has no analytics. `WhatsAppCta` sends `websites_cta` to Plausible or Umami if present; neither
  is loaded.
- Production has no `NEXT_PUBLIC_WEBSITES_WHATSAPP` (Coolify app `l4osggs4o00okk44c8kkk00c`), so every WhatsApp
  button on `/websites` and the demos falls back to `/contact`.
- The same Chrome profile (contact@stationbyte.com) runs both Calenspot and StationByte accounts.

## Owner decisions (2026-12-09)

| # | Topic | Decision |
| --- | --- | --- |
| D1 | Offer | Lead with `/websites` (local-business websites, fixed monthly price, WhatsApp). The software studio (AI, SaaS, web and mobile) is the second theme. |
| D2 | Languages | English first, with Spanish (Spain) and Portuguese (Brazil). One global account per platform. |
| D3 | Platforms | All: Instagram, Facebook Page, LinkedIn company page, YouTube, TikTok, plus Threads (comes with Instagram). Account creation is the owner's step; the agent opens each page. |
| D4 | Meta portfolio | Use the existing portfolio 675558588299908, rename it "StationByte", and add `@stationbyte` (and the new Page) to it. |
| D5 | Voice and face | AI voice, no face, for now. |
| D6 | Volume | 3 posts a week: 1 Reel (cut to Shorts and TikTok), 1 carousel (also a LinkedIn document post), 1 Story. |
| D7 | Approval | Every batch goes on a review page; nothing is published or scheduled until the owner approves that batch (same rule as Calenspot). |
| D8 | Analytics | Google Analytics 4 on stationbyte.com, with consent (see Website). |
| D9 | Profile | Bio link to `/websites` with UTM; Instagram, Facebook and WhatsApp buttons use the same WhatsApp number as the site. |
| D10 | Paid | Organic only. No boosting, ads or spend. |
| D11 | Weekly run | Tuesday 10:00 Madrid (Calenspot runs Monday 10:00 in the same Chrome profile). |

### Defaults the agent chose (owner may change)

- **How three languages share one account:** the English version is the master. Captions are English, followed by
  a short Spanish and a short Portuguese version after a separator. Burned-in subtitles are English. Platform
  translation is turned on where it exists (Meta Reels translation, YouTube auto dubbing), and YouTube gets ES and
  PT titles, descriptions and subtitles. LinkedIn posts are English only. Every fourth week the Reel can be a
  Spanish or Portuguese master aimed at that market's demo (`/es/websites`, `/pt-br/websites`).
- **Handle:** `stationbyte` everywhere (`@stationbyte`, `linkedin.com/company/stationbyte`).
- **Links:** `https://stationbyte.com/websites?utm_source=<platform>&utm_medium=organic-social&utm_campaign=brand-always-on`
  (`<platform>` = instagram, facebook, linkedin, youtube, tiktok, threads). Spanish and Portuguese posts link to
  `/es/websites` and `/pt-br/websites`. Instagram captions say "link in bio".
- **Voices:** English uses an adult, natural, plain read (picked on a review page before the first batch). Spanish
  uses the approved Calenspot library voices (lucia for Reels). Portuguese uses a Brazilian voice picked on the
  same review page. Every line passes the Whisper gate, and "StationByte" must be heard as one word (STAY-shun-byte).
- **AI disclosure:** "AI voice. Example businesses and data." in captions (ES "Voz generada con IA. Negocios y datos
  de ejemplo.", PT "Voz gerada por IA. Negócios e dados de exemplo."). YouTube "AI use: Yes".

## Content pillars

1. **Demo walkthroughs**: real-usage screen recordings of the live demo sites (`/demos`) on Mac and iPhone frames:
   scroll, tap the WhatsApp button, switch language. Never plain screenshots (Calenspot motion rule).
2. **Price and promise**: what each plan includes, no setup fee, cancel terms, as animated carousels. Only figures
   from `src/content/websites.ts` and the live site.
3. **How it works**: the 4 steps from `/websites` (message, example link, changes, live).
4. **Tips for local businesses**: Google profile, WhatsApp button, mobile speed, reviews. General advice, no
   invented statistics.
5. **Studio work** (second theme): Calenspot case study and the studio's services, from `/work` and `/services`.

## Scope

1. **Brand kit** (owner approval gate): avatar from `public/brand/mark.svg`, covers (Facebook 1640x624, YouTube
   banner 2560x1440 with the 1235x338 safe area, LinkedIn 1128x191), YouTube watermark 150x150, 5 Instagram
   highlight covers, and templates for Reel cover, carousel slide, Story and YouTube thumbnail. Uses the site's own
   tokens (`src/app/globals.css`) and fonts.
2. **Profiles** in English with the D9 links: Instagram (name, bio, link, category, contact buttons, highlights),
   Facebook (cover, About, WhatsApp button, Instagram mirror), LinkedIn (logo, cover, tagline, about, website),
   YouTube (banner, avatar, watermark, description, links, playlists, auto dubbing), TikTok and Threads.
3. **Toolkit** under `marketing/social/` in this repo, ported from Calenspot's `marketing/social/` (brief schema,
   scene renderer, recorder, voice and Whisper gate, captions, music mix, QA, UTM builder, review page). Local only,
   never deployed. Rendered media in `marketing/social/out/` (gitignored).
4. **Ledger**: `docs/social-ledger/ledger.json`, the same format as Calenspot's (ids `S-0001`...), validated by
   `npm run social:ledger`. Never delete entries; mark them superseded.
5. **Weekly operation**: scheduled task `stationbyte-social-weekly`, Tuesdays 10:00 Madrid: go-live check, KPIs,
   comment triage (drafts only), schedule approved batches, draft and render next week's batch, publish a new review
   page, monthly competitor teardown (first Tuesday), ledger entry and commit.
6. **Website**:
   - GA4 with Google Consent Mode v2 (default denied, a consent banner in all 9 languages, privacy page updated),
     and the existing `websites_cta` event sent to GA4.
   - `NEXT_PUBLIC_WEBSITES_WHATSAPP` set in production (needs the owner's number).
   - Organization `sameAs` with the live profile URLs once they exist.
   - Footer social links after the owner approves the design, checked at 390/1200/1700.

## Rules (binding, from Calenspot and the owner)

- Approval: a batch is approved only when its `batch.json` has `"status": "approved"` with an `"approved"` object
  quoting the owner's own words. Review pages, drafts and renders need no approval.
- Account identity: every run confirms the Google account at myaccount.google.com (contact@stationbyte.com) and
  the acting profile on each platform (`@stationbyte`, not `@calenspot`) before any change.
- Claims only from `src/content/` and the live site. No invented clients, reviews or numbers. Demo businesses are
  labelled as examples.
- Music: muted posts (carousels, static posts) use Meta's licensed library only, 3 to 5 options with playable
  previews on the review page. Voiced Reels get none.
- Uploads are the agent's job (Claude in Chrome `file_upload` up to 10 MB; Browser Control `setInputFiles` above).
- Owner-only actions (creating accounts, passwords, phone or ID verification, app-only settings): open the exact page
  and name the single action.

## Non-goals

Paid promotion; the owner's face or voice; X, Pinterest; separate market accounts; photorealistic AI people.

## Acceptance criteria

1. The brand kit and English profile copy are approved by the owner, and every profile matches them.
2. All six platforms exist under `stationbyte`, carry the UTM link and the approved assets, and are recorded in the
   ledger.
3. `@stationbyte` and the StationByte Page are in the renamed "StationByte" portfolio and can be scheduled in Meta
   Business Suite.
4. GA4 receives `organic-social` sessions with consent, and `websites_cta` clicks.
5. The first batch is approved, scheduled and goes live; the weekly task runs once end to end and records itself.
6. The site's `sameAs` lists the live profiles; the footer links ship after design approval.
