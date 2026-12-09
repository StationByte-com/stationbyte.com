# Plan: StationByte social media launch (2026-12-09)

Spec: [`docs/specs/2026-12-09-social-launch.md`](../specs/2026-12-09-social-launch.md). Branch `feat/social-launch`.
Every provider change gets a ledger entry (`docs/social-ledger/ledger.json`).

## Steps

- [x] 1. Audit of the Calenspot system and of StationByte's accounts, repo and site; owner decisions D1-D11.
- [x] 2. Meta: portfolio 675558588299908 renamed "SkedEz" → "StationByte"; `@stationbyte` was already in it (S-0007).
- [x] 3. Owner account steps (agent opens each page). Done 2026-12-09 except LinkedIn (waits for D12) and YouTube phone verification:
  - create the Facebook Page "StationByte" (category Website designer / Software company);
  - create the YouTube channel "StationByte", handle `@stationbyte` (under contact@stationbyte.com), and verify it
    by phone (Advanced features: custom thumbnails, own audio tracks);
  - create the LinkedIn company page `linkedin.com/company/stationbyte` (needs a personal LinkedIn admin);
  - create TikTok `@stationbyte` (Business account);
  - activate Threads from `@stationbyte`;
  - give the WhatsApp number for the site and the profiles.
- [ ] 4. (review page published, awaiting approval: https://claude.ai/artifact/DyngdtZRWdjbJEtcobBXJp) Brand kit and English profile copy (ES and PT reference translations) on a review page. **Gate: owner
      approval.**
- [ ] 5. Apply the approved kit and copy to every profile; screenshot each; ledger entry per change.
- [ ] 6. Toolkit: port Calenspot's `marketing/social/` into this repo (brief, renderer, recorder for the demo sites,
      voice + Whisper gate with the StationByte lexicon, captions, music mix, QA, UTM builder, review page) with
      tests. Pick the English and Portuguese voices on a review page.
- [ ] 7. Website PR: GA4 + Consent Mode v2 + consent banner (9 languages) + privacy page; `websites_cta` to GA4;
      `NEXT_PUBLIC_WEBSITES_WHATSAPP` in Coolify; `sameAs`; footer links after design approval (390/1200/1700).
- [ ] 8. Launch batch: a 6-post starter grid plus week 1 (Reel, carousel, Story) on a review page → approval →
      scheduled in Meta Business Suite, YouTube Studio, LinkedIn and TikTok; post URLs in the ledger.
- [x] 9. Scheduled task `stationbyte-social-weekly`, Tuesdays 10:00 Madrid.
