// Xúc thủy long (觸水龍): đối chiếu 欽定協紀辨方書 quyển 5, 9 với 選擇要略.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const S = require("../sao-ngay.js");
const src = readFileSync(new URL("./fixtures/xuc-thuy-long-nguon.txt", import.meta.url), "utf8");
const C = "甲乙丙丁戊己庚辛壬癸", Z = "子丑寅卯辰巳午未申酉戌亥";
const so = (s) => (s.replace(/\{\{.*?\}\}/g, "").match(new RegExp(`[${C}][${Z}]`, "g")) || []).map((x) => { const c = C.indexOf(x[0]), z = Z.indexOf(x[1]); for (let i = 0; i < 60; i++) if (i % 10 === c && i % 12 === z) return i; }).sort((a, b) => a - b);

test("Xúc thủy long: ba bản cùng 3 ngày, sao xấu trong app khớp", () => {
  const q5 = so(src.match(/觸水龍者(\S+?)也/)[1]);
  const dong = src.split("\n");
  const q9 = so(dong.find((l) => l.trim().startsWith("觸水龍　")));
  const yl = so(dong.find((l) => l.startsWith("|觸水龍{{")));
  assert.equal(q5.length, 3);
  assert.deepEqual(q9, q5); assert.deepEqual(yl, q5);
  assert.match(src, /忌乘船渡水涉江河/);
  const sao = S.XAU.find((t) => t[0] === "xuc-thuy-long");
  assert.ok(sao);
  for (let m = 1; m <= 12; m++) for (let x = 0; x < 60; x++) assert.equal(sao[3]({ m, can: x % 10, chi: x % 12 }), q5.includes(x));
});
