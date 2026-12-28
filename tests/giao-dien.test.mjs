// Nền tối: theo máy mặc định, chọn được Sáng/Tối, lưu lựa chọn; tệp được tải sớm và có trong service worker.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { KIEU } from "../dong-goi.mjs";
const doc = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");

function chay(mayToi, luu = null) {
  const lop = new Set(), kho = new Map(luu ? [["tuvi-giao-dien", luu]] : []), meta = { content: "", setAttribute(k, v) { this[k] = v; } };
  const nut = { textContent: "", setAttribute() {}, addEventListener() {} };
  const window = {
    localStorage: { getItem: (k) => kho.get(k) ?? null, setItem: (k, v) => kho.set(k, v) },
    matchMedia: () => ({ matches: mayToi, addEventListener() {} }),
    document: { documentElement: { classList: { toggle: (c, b) => (b ? lop.add(c) : lop.delete(c)) } }, querySelector: () => meta, getElementById: () => nut, addEventListener() {} },
  };
  vm.runInNewContext(doc("giao-dien.js"), { window, globalThis: window });
  return { G: window.GiaoDien, lop, kho, meta, nut };
}

test("mặc định theo máy: máy tối thì tối, máy sáng thì sáng", () => {
  assert.ok(chay(true).lop.has("toi"));
  assert.ok(!chay(false).lop.has("toi"));
  assert.equal(chay(true).nut.textContent, "Nền: Theo máy");
});

test("bấm nút đổi vòng Theo máy → Sáng → Tối → Theo máy, lưu lại", () => {
  const r = chay(true);
  r.G.doi(); assert.equal(r.kho.get("tuvi-giao-dien"), "sang"); assert.ok(!r.lop.has("toi"));
  r.G.doi(); assert.equal(r.kho.get("tuvi-giao-dien"), "toi"); assert.ok(r.lop.has("toi")); assert.equal(r.meta.content, "#1f1b19");
  r.G.doi(); assert.equal(r.kho.get("tuvi-giao-dien"), "may");
  assert.ok(!chay(true, "sang").lop.has("toi"));
  assert.ok(chay(false, "toi").lop.has("toi"));
});

test("tải sớm trong head, có trong service worker, mọi luật tối nằm dưới html.toi", () => {
  const html = doc("index.html"), head = html.slice(0, html.indexOf("</head>"));
  assert.match(head, /<script src="giao-dien\.js\?v=1\.\d+\.\d+"><\/script>/);
  assert.match(head, /goi-trang\.css\?v=[\d.]+/); assert.equal(KIEU.at(-1), "styles-dark.css");
  const sw = doc("service-worker.js");
  for (const f of ["goi-trang.css", "giao-dien.js"]) { assert.ok(sw.includes(`"./${f}?v=`), f); assert.ok(sw.includes(f.replace(".", "\\.")), f); }
  const css = doc("styles-dark.css").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const m of css.matchAll(/([^{}]+)\{/g)) {
    const sel = m[1].trim();
    if (/^\.(topbar-phai|nut-giao-dien)$/.test(sel)) continue;
    for (const s of sel.split(",")) assert.match(s.trim(), /^html\.toi\b/, `luật không nằm dưới html.toi: ${s.trim()}`);
  }
});
