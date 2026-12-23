import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const doc = (f) => readFileSync(join(root, f), "utf8");

test("mọi nơi ghi phiên bản đều khớp package.json", () => {
  const { version } = JSON.parse(doc("package.json"));
  const ngan = version.split(".").slice(0, 2).join(".");
  const html = doc("index.html"), app = doc("app.js");
  const noi = {
    "tiêu đề trang": html.match(/<title>[^<]*Web v([\d.]+)<\/title>/),
    "đầu trang": html.match(/class="eyebrow">WEB v([\d.]+) /),
    "thẻ Hiep TuVi": html.match(/class="tag">v([\d.]+) · LOCAL/),
    "chân trang": html.match(/<p>Web v([\d.]+) ·/),
    "WEB_VERSION trong app.js": app.match(/const WEB_VERSION = "([\d.]+)"/),
    "đăng ký service worker": app.match(/service-worker\.js\?v=([\d.]+)"/),
    "tên cache": doc("service-worker.js").match(/const CACHE = "tuvi-battu-web-v([\d.]+)-/),
  };
  for (const [ten, m] of Object.entries(noi)) assert.equal(m?.[1], ngan, ten);
  // Không còn số phiên bản web cũ nào sót trong trang.
  for (const m of html.matchAll(/\bv(1\.\d+)\b/gi)) assert.equal(m[1], ngan, `index.html còn ghi v${m[1]}`);
});
