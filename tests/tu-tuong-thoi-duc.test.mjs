// Tứ tướng (四相) và Thời đức (時徳): đối chiếu 欽定協紀辨方書 quyển 5 với bảng 選擇要略; không đổi điểm ngày.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const L = require("../lich-ngay-tot.js");
// Bản số 協紀 viết 巳 thay 己 ở cặp 戊巳 (can ngày); chuẩn hóa trước khi so.
const NGUON = readFileSync(new URL("./fixtures/tu-tuong-thoi-duc-nguon.txt", import.meta.url), "utf8").replace(/戊巳/g, "戊己");
const CAN = "甲乙丙丁戊己庚辛壬癸", CHI = "子丑寅卯辰巳午未申酉戌亥";
const so = (s, bang) => [...s].map((c) => bang.indexOf(c)).filter((x) => x >= 0).sort((a, b) => a - b);

test("Tứ tướng, Thời đức: hai sách khớp theo mùa, áp đúng vào lịch 2026", () => {
  const tt = NGUON.match(/四相者[^○]*○歴例曰春(\S\S)夏(\S\S)秋(\S\S)冬(\S\S)○/);
  const td = NGUON.match(/四時天徳者[^○]*○歴例曰春(\S)夏(\S)秋(\S)冬(\S)○/);
  assert.ok(tt && td);
  const muaTT = [1, 2, 3, 4].map((i) => so(tt[i], CAN)), muaTD = [1, 2, 3, 4].map((i) => so(td[i], CHI));
  assert.match(NGUON, /亦名時徳/);
  const dong = NGUON.split("\n");
  const cot = (l) => l.replace(/^\|(rowspan=2\|)?/, "").split("||").map((x) => x.trim());
  assert.equal(cot(dong.find((l) => l.startsWith("|||正"))).length, 13);
  const i = dong.findIndex((l) => l.includes("|四相{{"));
  const a = cot(dong[i]).slice(1), b = cot(dong[i + 1]);
  const c = cot(dong.find((l) => l.startsWith("|時德{{"))).slice(1);
  assert.equal(a.length, 12); assert.equal(b.length, 12); assert.equal(c.length, 12);
  for (let m = 0; m < 12; m++) {
    assert.deepEqual(so(a[m] + b[m], CAN), muaTT[Math.floor(m / 3)], `四相 tháng ${m + 1}`);
    assert.deepEqual(so(c[m], CHI), muaTD[Math.floor(m / 3)], `時德 tháng ${m + 1}`);
  }
  const muaCua = (jd) => Math.floor(((L.kinhDoMatTroi(jd) - 315 + 360) % 360) / 90);
  const jd0 = L.jdFromDate(1, 1, 2026), jd1 = L.jdFromDate(31, 12, 2026);
  for (let jd = jd0; jd <= jd1; jd++) {
    const [d, m, y] = L.jdToDate(jd);
    const ak = L.analyzeDay(d, m, y).catKhac;
    const mua = muaCua(jd), can = (jd + 9) % 10, chi = (jd + 1) % 12;
    assert.equal(ak.some((k) => k.ten === "Tứ tướng"), muaTT[mua].includes(can), `Tứ tướng ${d}/${m}`);
    assert.equal(ak.some((k) => k.ten === "Thời đức"), muaTD[mua].includes(chi), `Thời đức ${d}/${m}`);
  }
  assert.doesNotMatch(readFileSync(new URL("../lich-ngay-tot.js", import.meta.url), "utf8").match(/function catKhac[\s\S]*?\n  }/)[0], /score/);
});
