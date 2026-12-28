// Thoán truyện 64 quẻ: đủ, chữ Hán đúng bản nguồn, âm Hán Việt khớp từng chữ và đọc thống nhất với Tiểu Tượng, hiện ở tab Kinh Dịch.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const TT = require("../kinh-dich-tuong.js");

const TEN = "乾 坤 屯 蒙 需 訟 師 比 小畜 履 泰 否 同人 大有 謙 豫 隨 蠱 臨 觀 噬嗑 賁 剝 復 无妄 大畜 頤 大過 坎 離 咸 恒 遯 大壯 晉 明夷 家人 睽 蹇 解 損 益 夬 姤 萃 升 困 井 革 鼎 震 艮 漸 歸妹 豐 旅 巽 兌 渙 節 中孚 小過 既濟 未濟".split(" ");
const NGUON = Object.fromEntries(readFileSync(new URL("./fixtures/thoan-truyen-nguon.txt", import.meta.url), "utf8").trim().split("\n").map((l) => { const i = l.indexOf("="); return [l.slice(0, i), l.slice(i + 1)]; }));
const HAN = /[\u4e00-\u9fff]/g;

test("đủ 64 quẻ, chữ Hán đúng bản nguồn", () => {
  assert.equal(TT.THOAN_TRUYEN.length, 64);
  TEN.forEach((ten, i) => {
    const t = TT.thoanTruyen(i + 1);
    assert.equal(t.han, NGUON[ten], `quẻ ${i + 1}`);
    assert.ok(t.am.length > 10 && t.y.length > 20, `quẻ ${i + 1}`);
  });
  assert.equal(TT.thoanTruyen(65), null);
});

test("âm Hán Việt đủ số chữ, mỗi chữ đọc thống nhất cả ở Tiểu Tượng", () => {
  const NHIEU = new Set("見長當次載亨易莫說且和何知難惡".split(""));
  const doc = new Map();
  const xet = (han, am, ten) => {
    const chu = han.match(HAN), tu = am.match(/[^\s,.;:!?]+/g);
    assert.equal(tu.length, chu.length, ten);
    chu.forEach((c, k) => { if (NHIEU.has(c)) return; const a = tu[k].toLowerCase(); if (!doc.has(c)) doc.set(c, a); assert.equal(a, doc.get(c), `chữ ${c} ở ${ten}`); });
  };
  for (let so = 1; so <= 64; so++) {
    const t = TT.thoanTruyen(so); xet(t.han, t.am, `Thoán truyện quẻ ${so}`);
    for (let i = 1; i <= (so <= 2 ? 7 : 6); i++) { const h = TT.tieuTuong(so, i); xet(h.han, h.am, `Tiểu Tượng quẻ ${so} hào ${i}`); }
  }
});

test("tab Kinh Dịch hiện Thoán truyện dưới Đại Tượng", () => {
  const kd = readFileSync(new URL("../kinh-dich.js", import.meta.url), "utf8");
  assert.match(kd, /thoanTruyen\(so\)/);
  assert.match(kd, /\$\{thoanTruyenHtml\(h\.so\)\}(\$\{vanNgonHtml\(h\.so\)\})?(\$\{tuTapHtml\(h\.so\)\})?<\/div>/);
});
