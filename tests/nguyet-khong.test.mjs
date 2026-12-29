// Nguyệt không (月空): đối chiếu 欽定協紀辨方書 quyển 5 với bảng 選擇要略.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const S = require("../sao-ngay.js");
const src = readFileSync(new URL("./fixtures/nguyet-khong-nguon.txt", import.meta.url), "utf8");
const CAN = "甲乙丙丁戊己庚辛壬癸", CHI = "子丑寅卯辰巳午未申酉戌亥";

test("Nguyệt không: quy tắc tam hợp của 協紀 khớp bảng 選擇要略 và sao trong app", () => {
  // 協紀: 寅午戌月壬 亥卯未月庚 申子辰月丙 巳酉丑月甲 → can theo chi tháng; tháng giêng là Dần.
  const r = src.match(/厯例曰(\S{3})月(\S)(\S{3})月(\S)(\S{3})月(\S)(\S{3})月(\S)○/);
  assert.ok(r);
  const theoChi = {};
  for (let i = 0; i < 4; i++) for (const c of r[1 + 2 * i]) theoChi[CHI.indexOf(c)] = CAN.indexOf(r[2 + 2 * i]);
  assert.equal(Object.keys(theoChi).length, 12);
  assert.match(src, /月空自北而西壬庚丙甲/);
  const dong = src.split("\n");
  const bang = dong.find((l) => l.startsWith("|月空||")).split("||").slice(1).map((x) => CAN.indexOf(x.trim()));
  assert.ok(dong.some((l) => l.startsWith("|||正||二")));
  assert.equal(bang.length, 12);
  for (let m = 1; m <= 12; m++) assert.equal(bang[m - 1], theoChi[(m + 1) % 12], `tháng ${m}`);
  const sao = S.TOT.find((t) => t[0] === "nguyet-khong");
  assert.ok(sao);
  for (let m = 1; m <= 12; m++) for (let x = 0; x < 60; x++) {
    const d = { m, can: x % 10, chi: x % 12 };
    assert.equal(sao[3](d), d.can === bang[m - 1], `tháng ${m}, ngày số ${x}`);
  }
});
