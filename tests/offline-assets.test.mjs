import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");
const sw = readFileSync(join(root, "service-worker.js"), "utf8");

test("mọi script và stylesheet của trang đều có trong cache offline", () => {
  const refs = [...html.matchAll(/(?:src|href)="([^"#:]+?)(?:\?[^"]*)?"/g)].map((m) => m[1].replace(/^\.\//, ""));
  const block = sw.slice(sw.indexOf("CORE_ASSETS"), sw.indexOf("];"));
  const core = [...block.matchAll(/"\.\/([^"]*)"/g)].map((m) => m[1]);
  for (const r of new Set(refs)) assert.ok(core.includes(r), `${r} chưa có trong CORE_ASSETS`);
  for (const c of core.filter(Boolean)) assert.ok(existsSync(join(root, c)), `${c} không tồn tại`);
});

test("mỗi tab có đúng một khung nội dung", () => {
  const tabs = [...html.matchAll(/data-tab="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(tabs).size, tabs.length);
  for (const t of tabs) assert.equal((html.match(new RegExp(`id="tab-${t}"`, "g")) || []).length, 1, t);
});

test("in, lưu PDF in tab đang mở chứ không luôn in lá số", () => {
  const css = readFileSync(join(root, "styles-lich.css"), "utf8");
  const print = css.slice(css.lastIndexOf("@media print"));
  assert.match(print, /\.tab-panel\.active\s*\{\s*display:\s*block !important;/);
  assert.match(print, /#tab-chart:not\(\.active\)\s*\{\s*display:\s*none !important;/);
});
