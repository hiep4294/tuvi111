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
  const core = [...block.matchAll(/"\.\/([^"]*)"/g)].map((m) => m[1].split("?")[0]);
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

test("điện thoại: chừa chỗ cho tai thỏ, cả hàng của mục bấm mở đều chạm được", () => {
  assert.match(html, /viewport-fit=cover/);
  assert.match(readFileSync(join(root, "styles.css"), "utf8"), /body \{ padding-left: env\(safe-area-inset-left\); padding-right: env\(safe-area-inset-right\); \}/);
  const css = readFileSync(join(root, "styles-lich.css"), "utf8");
  for (const lop of ["kd-item", "lich-giai-thich"]) { // lề âm của summary phải đúng bằng lề của khung
    const khung = css.match(new RegExp(`\\.${lop} \\{ padding: (\\d+)px (\\d+)px`)), tieuDe = css.match(new RegExp(`\\.${lop} > summary \\{ margin: -(\\d+)px -(\\d+)px; padding: (\\d+)px (\\d+)px`));
    assert.deepEqual([tieuDe[1], tieuDe[2], tieuDe[3], tieuDe[4]], [khung[1], khung[2], khung[1], khung[2]], lop);
  }
});

test("bản in: lá số thu vừa một trang, nét quẻ và thanh Ngũ Hành không mất, phần cần đọc tự mở", () => {
  const css = readFileSync(join(root, "styles-lich.css"), "utf8"), print = css.slice(css.lastIndexOf("@media print"));
  for (const [huong, tran] of [["portrait", 0.75], ["landscape", 0.55]]) {
    const z = Number(css.match(new RegExp(`@media print and \\(orientation: ${huong}\\) \\{ #tab-chart \\.tuvi-board \\{ zoom: (\\.\\d+)`))?.[1]);
    assert.ok(z > 0.4 && z <= tran, `${huong}: ${z}`);
  }
  const giuMau = print.match(/([^{}]+)\{[^}]*print-color-adjust: exact/)[1];
  for (const lop of [".kd-line span", ".element-fill", ".lich-badge", ".lt-cell"]) assert.ok(giuMau.includes(lop), lop);
  assert.match(readFileSync(join(root, "offline-summary.js"), "utf8"), /beforeprint[\s\S]{0,260}\.luan-phan[^"]*\.in-mo/);
  for (const tep of ["van-han-ui.js", "kinh-dich.js"]) assert.match(readFileSync(join(root, tep), "utf8"), /<details class="[^"]*\bin-mo\b/, tep);
  // Nút in tự báo beforeprint, vì có máy không phát sự kiện này.
  const app = readFileSync(join(root, "app.js"), "utf8");
  assert.match(app, /new Event\("beforeprint"\)\);\s*window\.print\(\)/); assert.equal(app.match(/window\.print\(\)/g).length, 1);
  // Hai tab dạng lưới: thanh chọn không in ra (lớp lich-form) và giữ nhiều cột trên khổ A4.
  for (const [tab, luoi] of [["relations", ".relation-grid"], ["combined", ".th-cot"]]) {
    assert.match(html, new RegExp(`id="tab-${tab}"[^>]*>\\s*<div class="[^"]*\\blich-form\\b`), tab);
    assert.match(print, new RegExp(`#tab-${tab} \\${luoi} \\{ grid-template-columns: (?:repeat\\(3|1fr 1fr)`), luoi);
  }
});
