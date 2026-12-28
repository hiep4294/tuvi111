// Tệp gộp phải khớp tệp nguồn, đủ mọi tệp, chạy được, và một tệp lỗi không kéo cả trang dừng theo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { BO_MAY, KIEU, TRANG, lech } from "../dong-goi.mjs";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const doc = (f) => readFileSync(join(root, f), "utf8").replace(/\r\n/g, "\n");

test("đã gộp lại sau lần sửa cuối (nếu hỏng: chạy node dong-goi.mjs)", () => {
  assert.deepEqual(lech().map(([f]) => f), []);
});

test("gói chứa nguyên văn từng tệp nguồn, mỗi tệp một lần, đúng thứ tự", () => {
  for (const [goi, ds] of [["goi-trang.js", TRANG], ["goi-trang.css", KIEU], ["goi-bo-may.js", BO_MAY]]) {
    const chu = doc(goi); let sau = -1;
    assert.equal(new Set(ds).size, ds.length);
    for (const f of ds) { const i = chu.indexOf(`\n/* ${f} */\n`); assert.ok(i > sau, `${goi}: ${f}`); assert.ok(chu.includes(doc(f)), f); sau = i; }
  }
});

test("bộ máy trong gói: không gọi importScripts, cho lá số y hệt bản tệp lẻ", async () => {
  const tin = [], ctx = { console, postMessage: (m) => tin.push(m), importScripts() { throw new Error("không được tải thêm tệp"); } };
  ctx.self = ctx; vm.createContext(ctx); vm.runInContext(doc("goi-bo-may.js"), ctx);
  assert.equal(tin[0].type, "ready");
  const payload = { name: "", gender: 1, day: 15, month: 3, year: 1990, hour: 10, minute: 30, annual_year: 2026 };
  ctx.onmessage({ data: { id: 1, action: "generate", payload } });
  const W = (await import("../engine-js/web-api.js")).default;
  assert.equal(JSON.stringify(tin[1].chart), JSON.stringify(W.generateChart(payload).chart));
});

test("gói trang: tệp lỗi lúc khởi động không chặn tệp sau, lỗi vẫn hiện ra", () => {
  const loi = [], ctx = { console: { warn() {}, log() {}, error() {} }, setTimeout: (f) => { try { f(); } catch (e) { loi.push(e); } } };
  ctx.self = ctx; ctx.window = ctx; vm.createContext(ctx);
  // Bỏ app.js vì tệp này cần trang thật; các tệp cần document sẽ lỗi, các tệp sau vẫn phải nạp.
  const chu = doc("goi-trang.js"), a = chu.indexOf("\n/* app.js */\n"), b = chu.indexOf("\n/* tong-hop.js */\n");
  vm.runInContext(chu.slice(0, a) + chu.slice(b), ctx);
  assert.ok(loi.length > 0);
  for (const t of ["YNghiaSao", "LuanCung", "CachCuc", "TongHop", "TabLazy", "LichNgayTot", "SaoNgay"]) assert.ok(ctx[t], t);
});
