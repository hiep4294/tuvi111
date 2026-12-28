// Văn Ngôn Càn, Khôn: đủ đoạn, chữ Hán đúng bản nguồn, âm Hán Việt khớp từng chữ và đọc thống nhất, hiện ở tab Kinh Dịch.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const TT = require("../kinh-dich-tuong.js");
const NGUON = readFileSync(new URL("./fixtures/van-ngon-nguon.txt", import.meta.url), "utf8").trim().split("\n").map((l) => l.slice(l.indexOf("=") + 1).split("/"));
const HAN = /[\u4e00-\u9fff]/g;

test("Càn 28 đoạn, Khôn 7 đoạn, chữ Hán đúng bản nguồn; quẻ khác không có", () => {
  [1, 2].forEach((so) => {
    const ds = TT.vanNgon(so);
    assert.equal(ds.length, NGUON[so - 1].length);
    ds.forEach((d, i) => { assert.equal(d.han, NGUON[so - 1][i], `quẻ ${so} đoạn ${i + 1}`); assert.ok(d.am && d.y.length > 10); });
  });
  assert.equal(TT.vanNgon(1).length, 28);
  assert.equal(TT.vanNgon(2).length, 7);
  assert.equal(TT.vanNgon(3), null);
});

test("âm Hán Việt đủ số chữ và đọc thống nhất với Thoán truyện, Tiểu Tượng", () => {
  const NHIEU = new Set("見長當次載亨易莫說且和何知難惡樂行夫".split(""));
  const doc = new Map();
  const xet = (han, am, ten) => {
    const chu = han.match(HAN), tu = am.match(/[^\s,.;:!?"']+/g);
    assert.equal(tu.length, chu.length, ten);
    chu.forEach((c, k) => { if (NHIEU.has(c)) return; const a = tu[k].toLowerCase(); if (!doc.has(c)) doc.set(c, a); assert.equal(a, doc.get(c), `chữ ${c} ở ${ten}`); });
  };
  for (let so = 1; so <= 64; so++) {
    const t = TT.thoanTruyen(so); xet(t.han, t.am, `Thoán truyện ${so}`);
    for (let i = 1; i <= (so <= 2 ? 7 : 6); i++) { const h = TT.tieuTuong(so, i); xet(h.han, h.am, `Tiểu Tượng ${so}.${i}`); }
  }
  [1, 2].forEach((so) => TT.vanNgon(so).forEach((d, i) => xet(d.han, d.am, `Văn Ngôn ${so}.${i + 1}`)));
});

test("tab Kinh Dịch hiện Văn Ngôn ở Càn, Khôn", () => {
  const kd = readFileSync(new URL("../kinh-dich.js", import.meta.url), "utf8");
  assert.match(kd, /\$\{thoanTruyenHtml\(h\.so\)\}\$\{vanNgonHtml\(h\.so\)\}(\$\{tuTapHtml\(h\.so\)\})?<\/div>/);
});
