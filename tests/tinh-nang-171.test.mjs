// v1.71: lời phụ tinh theo cung phải ra tới báo cáo, tab Tra cứu, và cầu nối AI vẫn đọc được báo cáo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";
import { TRANG } from "../dong-goi.mjs";
const require = createRequire(import.meta.url);
const P = require("../knowledge/phu-tinh-cung.js"), L = require("../knowledge/luan-cung.js"), W = require("../engine-js/web-api.js");
const lap = (o) => W.generateChart({ name: "", gender: 1, day: 15, month: 3, year: 1990, hour: 10, minute: 30, annual_year: 2026, ...o }).chart;

const ctx = { console, setTimeout, addEventListener() {}, document: { getElementById: () => null, querySelector: () => null, addEventListener() {} } };
ctx.window = ctx; ctx.self = ctx; vm.createContext(ctx);
for (const f of TRANG.filter((x) => /^(knowledge\/|cach-cuc|la-so-mo-rong|bat-tu-mo-rong|offline-summary)/.test(x))) vm.runInContext(readFileSync(new URL(`../${f}`, import.meta.url), "utf8"), ctx, { filename: f });

test("báo cáo: phụ tinh lẻ và vòng Tràng Sinh dùng đúng câu của cung", () => {
  let dem = 0;
  for (let i = 0; i < 24; i++) {
    const c = lap({ gender: i % 2 ? 1 : -1, day: 1 + i, month: 1 + (i % 12), year: 1950 + i * 2, hour: i });
    const doc = ctx.OfflineReading.buildOfflineReading(c);
    for (const p of c.palaces) {
      const md = doc.phan.find((x) => x.cung === p.branch_id).md;
      for (const s of p.stars) { const loi = P.loi(s.saoTen, p.palace_name); if (loi) { dem++; assert.ok(md.includes(loi), `${s.saoTen} ở ${p.palace_name}`); } }
    }
    assert.doesNotMatch(doc.markdown, /undefined|chưa có lời giải thích/);
    assert.equal((doc.markdown.match(/^## [IVX]+\. CUNG [^\n–]+ – \S+$/gm) || []).length, 12);
  }
  assert.ok(dem > 1000, String(dem));
});

test("tab Tra cứu: sao nào cũng có lời theo cung", () => {
  Object.assign(globalThis, { YNghiaSao: require("../knowledge/y-nghia-sao.js"), LuanCung: L, PhuTinhCung: P });
  const T = require("../tra-sao.js"), ds = T.tatCa(null), Y = globalThis.YNghiaSao;
  for (const o of Y.tatCa()) {
    const x = ds.find((d) => d.ten === o.ten && d.nhom === o.nhom), n = x.y.filter(([k]) => k.startsWith("Ở cung")).length;
    assert.equal(n, P.CO_DINH[o.ten] ? 1 : 12, o.ten);
  }
});
