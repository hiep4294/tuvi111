// Biểu tượng ứng dụng và thẻ xem trước khi chia sẻ link: tệp có thật, đúng cỡ, dùng được khi mất mạng.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const doc = (p) => readFileSync(join(root, p), "utf8");
function coPng(p) {
  const b = readFileSync(join(root, p));
  assert.equal(b.toString("latin1", 1, 4), "PNG", p);
  return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`;
}

test("manifest: có biểu tượng 192, 512 và bản cắt theo khung máy, đúng cỡ, đã lưu sẵn", () => {
  const m = JSON.parse(doc("manifest.webmanifest")), sw = doc("service-worker.js");
  assert.deepEqual(m.icons.map((i) => `${i.sizes} ${i.purpose}`), ["192x192 any", "512x512 any", "512x512 maskable"]);
  for (const i of m.icons) { assert.equal(coPng(i.src), i.sizes, i.src); assert.ok(sw.includes(`"./${i.src}"`), i.src); assert.ok(statSync(join(root, i.src)).size < 40_000, `${i.src} quá nặng`); }
  assert.equal(m.id, undefined, "đặt id sẽ làm máy đã cài coi đây là ứng dụng khác");
});

test("trang chính: biểu tượng iPhone 180, thẻ chia sẻ trỏ đúng ảnh 1200x630", () => {
  const html = doc("index.html");
  assert.equal(coPng(html.match(/rel="apple-touch-icon" href="([^"]+)"/)[1]), "180x180");
  const anh = html.match(/property="og:image" content="https:\/\/hiep4294\.github\.io\/tuvi111\/([^"]+)"/)[1];
  assert.ok(existsSync(join(root, anh))); assert.equal(coPng(anh), "1200x630");
  for (const k of ["og:title", "og:description", "og:url"]) assert.match(html, new RegExp(`property="${k}" content="[^"]{8,}"`));
});
