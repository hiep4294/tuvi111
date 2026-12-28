// Tiểu Tượng 64 quẻ: đủ hào, chữ Hán khớp bản nguồn, âm Hán Việt khớp từng chữ, khớp lời hào và hiện ở tab Kinh Dịch.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const TT = require("../kinh-dich-tuong.js"), H = require("../kinh-dich-hao.js");

// Tên quẻ theo thứ tự Văn Vương, như bản nguồn đặt tên trang.
const TEN = "乾 坤 屯 蒙 需 訟 師 比 小畜 履 泰 否 同人 大有 謙 豫 隨 蠱 臨 觀 噬嗑 賁 剝 復 无妄 大畜 頤 大過 坎 離 咸 恒 遯 大壯 晉 明夷 家人 睽 蹇 解 損 益 夬 姤 萃 升 困 井 革 鼎 震 艮 漸 歸妹 豐 旅 巽 兌 渙 節 中孚 小過 既濟 未濟".split(" ");
// Chỗ đổi so với bản nguồn: chữ chú dị bản, chữ giản thể về phồn thể.
const DOI = [["大轝車", "大車"], ["庸墉", "墉"], ["剛柔济", "剛柔際"], ["群丑", "群醜"], ["可丑", "可醜"], ["得愿", "得願"], ["中心愿", "中心願"], ["得所愿", "得所願"], ["密云", "密雲"], ["系小子", "係小子"], ["系丈夫", "係丈夫"], ["系于金柅", "繫于金柅"]];
const NGUON = Object.fromEntries(readFileSync(new URL("./fixtures/tieu-tuong-nguon.txt", import.meta.url), "utf8").trim().split("\n").map((l) => { const [k, v] = l.split("="); return [k, v.split("/")]; }));
const HAN = /[\u4e00-\u9fff]/g;

test("đủ 64 quẻ, mỗi quẻ 6 hào (Càn, Khôn 7), không mục trống", () => {
  assert.equal(TT.TUONG.length, 64);
  TT.TUONG.forEach((q, i) => {
    assert.equal(q.length, i < 2 ? 7 : 6, `quẻ ${i + 1}`);
    q.forEach((s, j) => { const t = TT.tieuTuong(i + 1, j + 1); assert.ok(t.han && t.am && t.y && s.split("|").length === 3, `quẻ ${i + 1} hào ${j + 1}`); });
  });
  assert.equal(TT.tieuTuong(3, 7), null);
  assert.equal(TT.tieuTuong(65, 1), null);
});

test("chữ Hán đúng bản nguồn từng câu, chỉ khác ở các chỗ đã ghi", () => {
  let doi = 0;
  TEN.forEach((ten, i) => NGUON[ten].forEach((goc, j) => {
    let s = goc;
    for (const [a, b] of DOI) if (s.includes(a)) { s = s.replace(a, b); doi++; }
    assert.equal(TT.tieuTuong(i + 1, j + 1).han, s, `quẻ ${i + 1} hào ${j + 1}`);
  }));
  assert.equal(doi, DOI.length);
});

test("âm Hán Việt có đúng số chữ như chữ Hán, và mỗi chữ đọc thống nhất", () => {
  const doc = new Map();
  const NHIEU = new Set("見長當次載亨易莫說且和何".split("")); // chữ nhiều âm, đọc theo nghĩa
  for (let so = 1; so <= 64; so++) for (let i = 1; i <= (so <= 2 ? 7 : 6); i++) {
    const t = TT.tieuTuong(so, i), chu = t.han.match(HAN), am = t.am.match(/[^\s,.;:!?]+/g);
    assert.equal(am.length, chu.length, `quẻ ${so} hào ${i}`);
    chu.forEach((c, k) => { if (NHIEU.has(c)) return; const a = am[k].toLowerCase(); if (!doc.has(c)) doc.set(c, a); assert.equal(a, doc.get(c), `chữ ${c} ở quẻ ${so} hào ${i}`); });
  }
});

test("Tiểu Tượng nhắc lại lời hào cùng vị trí (hai âm đầu có trong lời hào) ở hầu hết các hào", () => {
  const bo = (s) => s.toLowerCase().replace(/[^\p{L}\s]/gu, " ").split(/\s+/).filter(Boolean);
  let khop = 0, tong = 0;
  for (let so = 1; so <= 64; so++) for (let i = 1; i <= (so <= 2 ? 7 : 6); i++) {
    const tu = bo(TT.tieuTuong(so, i).am), hao = bo(H.HAO[so - 1][i - 1].split("|")[0]);
    tong++; if (tu.slice(0, 2).every((w) => hao.includes(w))) khop++;
  }
  assert.ok(khop / tong > 0.75, `${khop}/${tong}`);
});

test("tab Kinh Dịch tải tệp Tiểu Tượng và hiện dưới từng hào", () => {
  assert.match(readFileSync(new URL("../tab-lazy.js", import.meta.url), "utf8"), /"kinh-dich-tuong\.js\?v=1\.5\.0", "kinh-dich\.js\?v=1\.10\.0"/);
  const kd = readFileSync(new URL("../kinh-dich.js", import.meta.url), "utf8");
  assert.match(kd, /tieuTuong\(so, i\)/);
  assert.match(kd, /haoHtml\(H\(\)\?\.loiHao\(m\.so, m\.hao, m\.duong\), m\.so\)/);
  assert.match(kd, /haoHtml\(x\.loiHao\(h\.so, i \+ 1, h\.lines\[i\]\), h\.so\)/);
  assert.match(readFileSync(new URL("../service-worker.js", import.meta.url), "utf8"), /"\.\/kinh-dich-tuong\.js"/);
});
