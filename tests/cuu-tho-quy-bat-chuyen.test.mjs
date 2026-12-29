// Cửu thổ quỷ (玉匣記 ↔ 選擇要略) và Bát chuyên (協紀辨方書 quyển 5 ↔ 選擇要略): đối chiếu bản gốc; không đổi điểm ngày.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const L = require("../lich-ngay-tot.js");
const S = require("../sao-ngay.js");
// 玉匣記 bản số viết 醜 thay 丑; chuẩn hóa trước khi so.
const NGUON = readFileSync(new URL("./fixtures/cuu-tho-quy-bat-chuyen-nguon.txt", import.meta.url), "utf8").replace(/醜/g, "丑");
const C = "甲乙丙丁戊己庚辛壬癸", Z = "子丑寅卯辰巳午未申酉戌亥";
const so = (s) => (s.replace(/\{\{.*?\}\}/g, "").match(new RegExp(`[${C}][${Z}]`, "g")) || []).map((x) => { const c = C.indexOf(x[0]), z = Z.indexOf(x[1]); for (let i = 0; i < 60; i++) if (i % 10 === c && i % 12 === z) return i; }).sort((a, b) => a - b);
const dong = NGUON.split("\n");

test("Cửu thổ quỷ: 玉匣記 khớp 選擇要略, app báo đúng 9 ngày", () => {
  const yxj = so(dong[dong.indexOf("== 民俗吉凶日篇　九土鬼日 ==") + 1]);
  const yl = so(dong.find((l) => l.startsWith("|九土鬼{{")));
  assert.equal(yxj.length, 9);
  assert.deepEqual(yxj, yl);
  for (let x = 0; x < 60; x++) {
    const day = { can: x % 10, chi: x % 12 };
    const co = L.kyNgocHap(0, day, { can: -1, chi: -1 }, null).some((k) => k.ten === "Cửu thổ quỷ");
    assert.equal(co, yxj.includes(x), `ngày số ${x}`);
  }
});

test("Bát chuyên: 協紀 (曾門經) khớp 選擇要略, sao xấu trong app đúng 5 ngày", () => {
  const hk = so(dong.find((l) => l.includes("曾門經曰八專日")).replace(/.*忌出軍嫁娶/, ""));
  const yl = so(dong.find((l) => l.startsWith("|八專{{")));
  assert.equal(hk.length, 5);
  assert.deepEqual(hk, yl);
  const sao = S.XAU.find((t) => t[0] === "bat-chuyen");
  assert.ok(sao);
  for (let m = 1; m <= 12; m++) for (let x = 0; x < 60; x++) assert.equal(sao[3]({ m, can: x % 10, chi: x % 12 }), hk.includes(x));
});
