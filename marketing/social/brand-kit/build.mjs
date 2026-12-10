// StationByte social brand kit: profile pictures, covers, banners, highlight covers and post templates, drawn from
// the site's own brand (ink, paper, signal blue, Geist, the 8-square mark). Text is converted to outlines with
// opentype.js, so the files don't depend on installed fonts. Output: marketing/social/out/brand-kit (gitignored).
// Run: node marketing/social/brand-kit/build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const out = path.join(root, "marketing/social/out/brand-kit");
fs.mkdirSync(out, { recursive: true });

// opentype.js is CommonJS: load it with require.
const { parse } = createRequire(import.meta.url)("opentype.js");
const font = (f) => parse(fs.readFileSync(path.join(root, "node_modules/geist/dist/fonts", f)).buffer);
const SEMI = font("geist-sans/Geist-SemiBold.ttf");
const REG = font("geist-sans/Geist-Regular.ttf");
const MONO = font("geist-mono/GeistMono-Medium.ttf");

const INK = "#0A0A0B";
const GRAPHITE = "#161618";
const EDGE = "#26262A";
const FOG = "#A1A1AA";
const PAPER = "#F6F6F4";
const SIGNAL = "#3046FF";
const SIGNAL_INK = "#7C8CFF";

const ok = (...n) => n.every(Number.isFinite);
const f2 = (n) => Math.round(n * 100) / 100;
function pathData(cmds) {
  let d = "";
  for (const c of cmds) {
    if (c.type === "M" && ok(c.x, c.y)) d += `M${f2(c.x)} ${f2(c.y)}`;
    else if (c.type === "L" && ok(c.x, c.y)) d += `L${f2(c.x)} ${f2(c.y)}`;
    else if (c.type === "Q" && ok(c.x1, c.y1, c.x, c.y)) d += `Q${f2(c.x1)} ${f2(c.y1)} ${f2(c.x)} ${f2(c.y)}`;
    else if (c.type === "C" && ok(c.x1, c.y1, c.x2, c.y2, c.x, c.y)) d += `C${f2(c.x1)} ${f2(c.y1)} ${f2(c.x2)} ${f2(c.y2)} ${f2(c.x)} ${f2(c.y)}`;
    else if (c.type === "Z") d += "Z";
  }
  return d;
}

/** Width of a line of text at a size, with tracking in em. */
const measure = (f, str, size, tracking = 0) => [...str].reduce((w, ch) => w + (f.charToGlyph(ch).advanceWidth / f.unitsPerEm) * size + tracking * size, 0);

/** Text as an SVG path. `align` is "start", "middle" or "end" around x. */
function text(f, str, x, y, size, fill, { tracking = 0, align = "start" } = {}) {
  const w = measure(f, str, size, tracking);
  let cursor = align === "middle" ? x - w / 2 : align === "end" ? x - w : x;
  const parts = [];
  for (const ch of str) {
    const g = f.charToGlyph(ch);
    parts.push(pathData(g.getPath(cursor, y, size).commands));
    cursor += (g.advanceWidth / f.unitsPerEm) * size + tracking * size;
  }
  return `<path d="${parts.join(" ")}" fill="${fill}"/>`;
}

/** Several lines, each a [string, fill] pair or a string. */
const lines = (f, rows, x, y, size, fill, lead = 1.08, opts) =>
  rows.map((r, i) => (Array.isArray(r) ? text(f, r[0], x, y + i * size * lead, size, r[1], opts) : text(f, r, x, y + i * size * lead, size, fill, opts))).join("");

/** The logo mark: 3×3 grid without the bottom-right tile, signal tile in the middle. */
function mark(x, y, tile, color = PAPER, centre = SIGNAL) {
  const gap = tile * (5 / 18);
  let s = "";
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) continue;
      s += `<rect x="${f2(x + c * (tile + gap))}" y="${f2(y + r * (tile + gap))}" width="${f2(tile)}" height="${f2(tile)}" rx="${f2(tile / 4)}" fill="${r === 1 && c === 1 ? centre : color}"/>`;
    }
  return s;
}
const markSize = (tile) => tile * 3 + tile * (5 / 18) * 2;

/** The full logo (mark + wordmark) from public/brand/logo-light.svg, placed at x,y with height h. */
const LOGO = fs.readFileSync(path.join(root, "public/brand/logo-light.svg"), "utf8");
const LOGO_DARK = fs.readFileSync(path.join(root, "public/brand/logo.svg"), "utf8");
const logo = (x, y, h, dark = false) => {
  const src = dark ? LOGO_DARK : LOGO;
  const inner = src.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<title>.*?<\/title>/, "");
  return `<svg x="${x}" y="${y}" width="${(h * 401) / 64}" height="${h}" viewBox="0 0 401 64">${inner}</svg>`;
};

/** A faint field of brand tiles, used as texture behind covers. */
function tileField(w, h, tile, { opacity = 0.06, signalEvery = 0, seed = 7 } = {}) {
  const gap = tile * (5 / 18);
  let s = `<g opacity="${opacity}">`;
  let n = seed;
  for (let y = -tile / 2; y < h; y += tile + gap)
    for (let x = -tile / 2; x < w; x += tile + gap) {
      n = (n * 9301 + 49297) % 233280;
      const lit = signalEvery && n % signalEvery === 0;
      s += `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(tile)}" height="${f2(tile)}" rx="${f2(tile / 4)}" fill="${lit ? SIGNAL : PAPER}" ${lit ? 'opacity="6"' : ""}/>`;
    }
  return s + "</g>";
}

const svg = (w, h, body, bg = INK) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;

async function save(name, w, h, body, { bg = INK, composites = [], overlay = "", format = "png" } = {}) {
  const file = path.join(out, `${name}.${format}`);
  let img = sharp(Buffer.from(svg(w, h, body, bg)));
  // Overlay (labels such as the EXAMPLE chip) goes above the screenshots.
  const layers = [...composites];
  if (overlay) layers.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${overlay}</svg>`), left: 0, top: 0 });
  if (layers.length) img = sharp(await img.png().toBuffer()).composite(layers);
  if (format === "jpg") await img.jpeg({ quality: 92, mozjpeg: true }).toFile(file);
  else await img.png().toFile(file);
  return file;
}

/** A demo screenshot with rounded corners, scaled to width w. */
async function shot(file, w, r = 18, h) {
  const src = sharp(path.join(root, "public/images/websites/examples", file));
  const img = await (h ? src.resize(w, h, { fit: "cover", position: "top" }) : src.resize(w)).png().toBuffer();
  const m = await sharp(img).metadata();
  const mask = Buffer.from(`<svg width="${m.width}" height="${m.height}"><rect width="${m.width}" height="${m.height}" rx="${r}"/></svg>`);
  return { buf: await sharp(img).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer(), w: m.width, h: m.height };
}

/** The "EXAMPLE" chip every demo image carries on social (demo businesses are labelled as examples). */
const chip = (x, y, label, size = 22) => {
  const w = measure(MONO, label, size, 0.08) + size * 1.4;
  return `<rect x="${x}" y="${y}" width="${f2(w)}" height="${size * 1.9}" rx="${size * 0.95}" fill="${INK}" opacity=".86"/>${text(MONO, label, x + size * 0.7, y + size * 1.3, size, PAPER, { tracking: 0.08 })}`;
};

const files = [];
const add = async (...a) => files.push(path.relative(root, await save(...a)));

// 1. Profile picture (Instagram, Facebook, YouTube, TikTok, Threads, LinkedIn): the mark on ink, sized for the circle crop.
{
  const W = 1080;
  const t = 160;
  const s = markSize(t);
  await add("avatar-1080", W, W, mark((W - s) / 2, (W - s) / 2, t));
  const L = 400;
  const tl = 72;
  await add("linkedin-logo-400", L, L, mark((L - markSize(tl)) / 2, (L - markSize(tl)) / 2, tl));
}

// 2. YouTube watermark 150×150: the mark on transparent paper tiles (shows on any video).
{
  const W = 150;
  const t = 38;
  const body = `<rect x="6" y="6" width="138" height="138" rx="30" fill="${INK}"/>${mark((W - markSize(t)) / 2, (W - markSize(t)) / 2, t)}`;
  const file = path.join(out, "youtube-watermark-150.png");
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}">${body}</svg>`)).png().toFile(file);
  files.push(path.relative(root, file));
}

// 3. Facebook cover 1640×624: text and devices inside the centre band phones keep (about x 250–1390).
{
  const W = 1640;
  const H = 624;
  const mac = await shot("reformas-b-en-mac.webp", 520, 14);
  const phone = await shot("reformas-b-en-iphone.webp", 140, 20);
  const x0 = 270;
  const body =
    tileField(W, H, 40, { opacity: 0.05 }) +
    `<defs><linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="${INK}" stop-opacity=".2"/><stop offset=".5" stop-color="${INK}" stop-opacity=".95"/><stop offset="1" stop-color="${INK}" stop-opacity=".5"/></linearGradient></defs>` +
    `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#fade)"/>` +
    text(MONO, "WEBSITES FOR LOCAL BUSINESSES", x0, 220, 19, SIGNAL_INK, { tracking: 0.12 }) +
    lines(SEMI, ["Your website.", ["No hidden fees.", FOG]], x0, 292, 60, PAPER, 1.08, { tracking: -0.03 }) +
    text(REG, "Live in 48 hours  ·  From $29/month", x0, 430, 22, FOG);
  await add("facebook-cover-1640x624", W, H, body, {
    format: "jpg",
    composites: [
      { input: mac.buf, left: 800, top: 160 },
      { input: phone.buf, left: 1250, top: 200 },
    ],
    overlay: chip(816, 176, "EXAMPLE", 13),
  });
}

// 4. YouTube banner 2560×1440: text and logo inside the 1235×338 area every device shows.
{
  const W = 2560;
  const H = 1440;
  const sx = (W - 1235) / 2;
  const sy = (H - 338) / 2;
  const body =
    tileField(W, H, 56, { opacity: 0.05 }) +
    `<rect x="${sx - 140}" y="${sy - 40}" width="${1235 + 280}" height="${338 + 80}" fill="${INK}" opacity=".92"/>` +
    logo(sx + 10, sy + 70, 64) +
    text(SEMI, "Websites for local businesses, live in 48 hours.", sx + 10, sy + 212, 46, PAPER, { tracking: -0.02 }) +
    text(REG, "No hidden fees  ·  From $29/month  ·  New videos every week", sx + 10, sy + 272, 28, FOG);
  await add("youtube-banner-2560x1440", W, H, body, { format: "jpg" });
}

// 5. LinkedIn company cover 1128×191 (the logo covers the bottom-left corner on desktop, so text sits right of centre).
// LinkedIn is the studio track (spec D12): no local-websites offer here.
{
  const W = 1128;
  const H = 191;
  const body =
    tileField(W, H, 22, { opacity: 0.06 }) +
    `<rect x="300" y="0" width="${W - 300}" height="${H}" fill="${INK}" opacity=".9"/>` +
    text(MONO, "SOFTWARE STUDIO  ·  AI  ·  SAAS  ·  WEB  ·  MOBILE", 340, 70, 13, SIGNAL_INK, { tracking: 0.12 }) +
    text(SEMI, "We build software that ships.", 340, 116, 34, PAPER, { tracking: -0.02 }) +
    text(REG, "For founders and growing teams, from first prototype to production  ·  stationbyte.com", 340, 150, 15, FOG);
  await add("linkedin-cover-1128x191", W, H, body, { format: "jpg" });
}

// 6. Instagram highlight covers (1080×1920; Instagram shows the centre circle): a line icon on ink.
{
  const W = 1080;
  const H = 1920;
  const cx = W / 2;
  const cy = H / 2;
  const st = `fill="none" stroke="${PAPER}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"`;
  const icons = {
    websites: `<rect x="${cx - 190}" y="${cy - 140}" width="380" height="260" rx="26" ${st}/><path d="M${cx - 190} ${cy - 70}H${cx + 190}" ${st}/><circle cx="${cx - 140}" cy="${cy - 105}" r="10" fill="${SIGNAL}"/><path d="M${cx - 80} ${cy + 200}H${cx + 80}" ${st}/>`,
    prices: `<path d="M${cx - 170} ${cy - 30}L${cx - 30} ${cy - 170}H${cx + 160}V${cy + 20}L${cx + 20} ${cy + 160}Z" ${st}/><circle cx="${cx + 90}" cy="${cy - 100}" r="26" fill="${SIGNAL}"/>`,
    "how-it-works": `<circle cx="${cx - 150}" cy="${cy}" r="44" ${st}/><circle cx="${cx}" cy="${cy}" r="44" ${st}/><circle cx="${cx + 150}" cy="${cy}" r="44" fill="${SIGNAL}" stroke="${SIGNAL}" stroke-width="22"/><path d="M${cx - 106} ${cy}H${cx - 44}M${cx + 44} ${cy}H${cx + 106}" ${st}/>`,
    demos: `<rect x="${cx - 200}" y="${cy - 120}" width="300" height="200" rx="22" ${st}/><rect x="${cx + 60}" y="${cy - 60}" width="140" height="230" rx="26" fill="${INK}" stroke="${SIGNAL}" stroke-width="22"/><path d="M${cx - 230} ${cy + 140}H${cx + 30}" ${st}/>`,
    contact: `<path d="M${cx - 180} ${cy - 120}H${cx + 180}A30 30 0 0 1 ${cx + 210} ${cy - 90}V${cy + 70}A30 30 0 0 1 ${cx + 180} ${cy + 100}H${cx - 60}L${cx - 150} ${cy + 180}V${cy + 100}H${cx - 180}A30 30 0 0 1 ${cx - 210} ${cy + 70}V${cy - 90}A30 30 0 0 1 ${cx - 180} ${cy - 120}Z" ${st}/><circle cx="${cx - 80}" cy="${cy - 10}" r="18" fill="${PAPER}"/><circle cx="${cx}" cy="${cy - 10}" r="18" fill="${SIGNAL}"/><circle cx="${cx + 80}" cy="${cy - 10}" r="18" fill="${PAPER}"/>`,
  };
  let i = 1;
  for (const [k, icon] of Object.entries(icons)) await add(`highlight-${i++}-${k}`, W, H, `<circle cx="${cx}" cy="${cy}" r="400" fill="${GRAPHITE}"/>${icon}`);
}

// 7. Post templates, filled with week-1 copy so the review shows them real.
// Carousel slide, 1080×1350 (4:5): cover slide and a content slide.
{
  const W = 1080;
  const H = 1350;
  const mac = await shot("pintura-a-en-mac.webp", 900, 20);
  const coverBody =
    text(MONO, "WEBSITES FOR LOCAL BUSINESSES", 90, 150, 26, SIGNAL_INK, { tracking: 0.12 }) +
    lines(SEMI, ["What a $29/month", "website includes", ["(and what it doesn’t).", FOG]], 90, 260, 78, PAPER, 1.08, { tracking: -0.03 }) +
    mark(90, 1230, 14) +
    text(MONO, "SWIPE →", W - 90, 1262, 24, FOG, { tracking: 0.1, align: "end" });
  await add("template-carousel-cover-1080x1350", W, H, coverBody, { composites: [{ input: mac.buf, left: 90, top: 560 }], overlay: chip(114, 584, "EXAMPLE", 20) });

  const rows = ["Full website: your logo, colors, photos", "Call and WhatsApp buttons", "Estimate request form", "Hosting, SSL and legal pages", "One small change every month"];
  const contentBody =
    text(MONO, "ESSENTIAL  ·  $29/MONTH", 90, 150, 26, SIGNAL_INK, { tracking: 0.12 }) +
    lines(SEMI, ["What’s included"], 90, 250, 72, PAPER, 1.08, { tracking: -0.03 }) +
    rows.map((r, i) => `<rect x="90" y="${360 + i * 140}" width="900" height="112" rx="22" fill="${GRAPHITE}" stroke="${EDGE}" stroke-width="2"/><rect x="124" y="${398 + i * 140}" width="36" height="36" rx="9" fill="${SIGNAL}"/>` + text(REG, r, 190, 428 + i * 140, 36, PAPER)).join("") +
    text(REG, "12-month minimum. No setup fee. Prices from stationbyte.com/websites", 90, 1150, 26, FOG) +
    mark(90, 1230, 14) +
    text(MONO, "2 / 5", W - 90, 1262, 24, FOG, { tracking: 0.1, align: "end" });
  await add("template-carousel-slide-1080x1350", W, H, contentBody);
}

// Reel cover and Story, 1080×1920; Instagram's grid crops the Reel cover to the centre 1080×1440.
{
  const W = 1080;
  const H = 1920;
  const raw = await shot("fontaneria-a-en-iphone.webp", 520, 46);
  // The demo's star rating is sample data: blur it and label it, as in the posts (owner, 2026-12-10).
  const rating = { left: 14, top: 792, width: 350, height: 52 };
  const blurred = await sharp(raw.buf).extract(rating).blur(9).png().toBuffer();
  const phone = { ...raw, buf: await sharp(raw.buf).composite([{ input: blurred, left: rating.left, top: rating.top }]).png().toBuffer() };
  const reel =
    text(MONO, "60-SECOND TOUR", 90, 330, 28, SIGNAL_INK, { tracking: 0.12 }) +
    lines(SEMI, ["A plumber’s website,", ["built in 48 hours.", FOG]], 90, 430, 76, PAPER, 1.08, { tracking: -0.03 }) +
    mark(90, 1720, 16);
  await add("template-reel-cover-1080x1920", W, H, reel, { composites: [{ input: phone.buf, left: 280, top: 600 }], overlay: chip(310, 630, "EXAMPLE", 22) + chip(300, 1400, "SAMPLE RATING", 16) });

  const story =
    `<rect x="70" y="250" width="940" height="1420" rx="48" fill="${GRAPHITE}" stroke="${EDGE}" stroke-width="3"/>` +
    text(MONO, "QUICK QUESTION", 140, 380, 28, SIGNAL_INK, { tracking: 0.12 }) +
    lines(SEMI, ["Does your business", "show up when people", "search on their phone?"], 140, 480, 64, PAPER, 1.12, { tracking: -0.02 }) +
    `<rect x="140" y="800" width="800" height="130" rx="65" fill="${PAPER}"/>` + text(SEMI, "Yes, we have a website", 540, 882, 38, INK, { align: "middle" }) +
    `<rect x="140" y="960" width="800" height="130" rx="65" fill="${SIGNAL}"/>` + text(SEMI, "Not yet", 540, 1042, 38, PAPER, { align: "middle" }) +
    text(REG, "(poll sticker goes here in the app)", 540, 1160, 28, FOG, { align: "middle" }) +
    logo(140, 1540, 44);
  await add("template-story-1080x1920", W, H, story);
}

// YouTube thumbnail 1280×720.
{
  const W = 1280;
  const H = 720;
  const mac = await shot("electricidad-a-en-mac.webp", 640, 16);
  const body =
    text(MONO, "WEBSITES FOR LOCAL BUSINESSES", 70, 150, 22, SIGNAL_INK, { tracking: 0.12 }) +
    lines(SEMI, ["Electrician", "website", ["tour", SIGNAL_INK]], 70, 260, 96, PAPER, 1.02, { tracking: -0.03 }) +
    mark(70, 610, 16);
  await add("template-youtube-thumbnail-1280x720", W, H, body, { format: "jpg", composites: [{ input: mac.buf, left: 600, top: 180 }], overlay: chip(616, 196, "EXAMPLE", 16) });
}

// LinkedIn document post (studio track, D12): cover slide, 1080×1350.
{
  const W = 1080;
  const H = 1350;
  const steps = [["01", "Discover", "Scope, risks and what done looks like"], ["02", "Design", "A prototype you can tap through"], ["03", "Build", "Weekly releases to a staging link"], ["04", "Operate", "Launch, monitoring, iteration"]];
  const body =
    text(MONO, "HOW WE BUILD  ·  STATIONBYTE", 90, 150, 26, SIGNAL_INK, { tracking: 0.12 }) +
    lines(SEMI, ["From idea to running", ["software in four", FOG], ["stages.", FOG]], 90, 260, 76, PAPER, 1.08, { tracking: -0.03 }) +
    steps.map(([n, t, d], i) => `<rect x="90" y="${560 + i * 150}" width="900" height="124" rx="22" fill="${GRAPHITE}" stroke="${EDGE}" stroke-width="2"/>` + text(MONO, n, 130, 634 + i * 150, 30, SIGNAL_INK) + text(SEMI, t, 210, 612 + i * 150, 38, PAPER) + text(REG, d, 210, 656 + i * 150, 28, FOG)).join("") +
    mark(90, 1230, 14) +
    text(MONO, "SWIPE →", W - 90, 1262, 24, FOG, { tracking: 0.1, align: "end" });
  await add("linkedin-document-cover-1080x1350", W, H, body);
}

console.log(files.join("\n"));
