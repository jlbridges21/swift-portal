/**
 * Builds the partner kit screenshots: 9 topics x desktop / mobile / both (laptop + phone mockup),
 * as JPEGs in public/partner-kit/screens/{desktop,mobile,both}/<id>.jpg plus 640px thumbs.
 *
 * Sources are Coastal Light Media demo captures in the Remotion project (fake data only).
 *   node scripts/partner-kit/build-screens.mjs [sourceRoot]
 * sourceRoot defaults to ~/Desktop/ShootPortal Video/remotion/public. Files there may be iCloud
 * placeholders; open them once in Finder if sharp can't read them.
 */
import sharp from "sharp";
import { chromium } from "playwright";
import { mkdir, readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const SRC = process.argv[2] ?? join(homedir(), "Desktop/ShootPortal Video/remotion/public");
const OUT = join(process.cwd(), "public/partner-kit/screens");
const BG = join(process.cwd(), "public/partner-kit/aerial-under-bridge.jpg");

export const TOPICS = [
  { id: "dashboard", d: "landing/v3/admin-dashboard.png", m: "landing/v3/m-admin-dashboard.png" },
  { id: "media-library", d: "landing/v3/admin-media-filters.png", m: "landing/v3/m-admin-media.png" },
  { id: "project", d: "landing/v3/admin-project-media.png", m: "landing/v3/m-admin-project.png" },
  { id: "video-review", d: "landing/v3/admin-review.png", m: "landing/v3/m-admin-review.png" },
  { id: "client-portal", d: "landing/v3/client-complete.png", m: "landing/v3/m-client-project.png" },
  { id: "website", d: "growth/img/p-site-home-d.jpg", m: "growth/img/p-site-home-m.jpg" },
  { id: "town-page", d: "growth/img/p-city-d.jpg", m: "growth/img/p-city-m.jpg" },
  { id: "property-website", d: "growth/img/p-prop-harbor-d.jpg", m: "growth/img/p-prop-harbor-m.jpg" },
  { id: "request", d: "landing/v3/pub-request-desktop.png", m: "landing/captures/client-portal-request-phone.png" },
];

/** Top of the capture at a fixed aspect (w/h), resized to `width`. */
async function cropTop(file, aspect, width) {
  const img = sharp(file);
  const { width: w, height: h } = await img.metadata();
  const ch = Math.min(h, Math.round(w / aspect));
  return sharp(file).extract({ left: 0, top: 0, width: w, height: ch }).resize({ width }).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
}

async function thumb(buf, width) {
  return sharp(buf).resize({ width }).jpeg({ quality: 72, mozjpeg: true }).toBuffer();
}

function mockupHtml(desktopB64, mobileB64, bgB64, barColor) {
  return `<!doctype html><html><head><style>
  *{box-sizing:border-box;margin:0}
  body{width:2400px;height:1350px;overflow:hidden;background:#0b1124 url(data:image/jpeg;base64,${bgB64}) center/cover;position:relative;font-family:sans-serif}
  .shade{position:absolute;inset:0;background:linear-gradient(120deg,rgba(11,17,36,.82),rgba(11,17,36,.55))}
  .laptop{position:absolute;right:110px;top:120px;width:1820px}
  .lid{background:#111827;border-radius:36px 36px 0 0;padding:30px 30px 34px;box-shadow:0 40px 120px rgba(0,0,0,.55)}
  .lid img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:8px}
  .base{height:42px;margin:0 -70px;background:linear-gradient(#e5e7eb,#9ca3af);border-radius:0 0 40px 40px;position:relative}
  .base:after{content:"";position:absolute;left:50%;top:0;width:320px;height:16px;margin-left:-160px;background:#cbd5e1;border-radius:0 0 18px 18px}
  .phone{position:absolute;left:150px;bottom:90px;width:430px;background:#0a0a0a;border-radius:72px;padding:18px;box-shadow:0 40px 100px rgba(0,0,0,.6),0 0 0 3px #374151}
  .screen{border-radius:56px;overflow:hidden;background:${barColor}}
  .bar{height:58px;background:${barColor}}
  .phone img{display:block;width:100%;aspect-ratio:9/18.4;object-fit:cover;object-position:top}
  .notch{position:absolute;left:50%;top:32px;width:120px;height:34px;margin-left:-60px;background:#0a0a0a;border-radius:20px}
  </style></head><body><div class="shade"></div>
  <div class="laptop"><div class="lid"><img src="data:image/jpeg;base64,${desktopB64}"></div><div class="base"></div></div>
  <div class="phone"><div class="screen"><div class="bar"></div><img src="data:image/jpeg;base64,${mobileB64}"></div><div class="notch"></div></div>
  </body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 2400, height: 1350 } });
const bg = (await readFile(BG)).toString("base64");
for (const kind of ["desktop", "mobile", "both"]) {
  await mkdir(join(OUT, kind), { recursive: true });
  await mkdir(join(OUT, "thumbs", kind), { recursive: true });
}
for (const t of TOPICS) {
  const desktop = await cropTop(join(SRC, t.d), 16 / 10, 2400);
  const mobile = await cropTop(join(SRC, t.m), 9 / 19.5, 1080);
  await sharp(desktop).toFile(join(OUT, "desktop", `${t.id}.jpg`));
  await sharp(mobile).toFile(join(OUT, "mobile", `${t.id}.jpg`));
  const { data } = await sharp(mobile).extract({ left: 0, top: 0, width: 1080, height: 6 }).resize(1, 1).raw().toBuffer({ resolveWithObject: true });
  const bar = `rgb(${data[0]},${data[1]},${data[2]})`;
  await page.setContent(mockupHtml(desktop.toString("base64"), mobile.toString("base64"), bg, bar), { waitUntil: "load" });
  const both = await sharp(await page.screenshot({ type: "png" })).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  await sharp(both).toFile(join(OUT, "both", `${t.id}.jpg`));
  await sharp(await thumb(desktop, 640)).toFile(join(OUT, "thumbs", "desktop", `${t.id}.jpg`));
  await sharp(await thumb(mobile, 360)).toFile(join(OUT, "thumbs", "mobile", `${t.id}.jpg`));
  await sharp(await thumb(both, 640)).toFile(join(OUT, "thumbs", "both", `${t.id}.jpg`));
  console.log("built", t.id);
}
await browser.close();
