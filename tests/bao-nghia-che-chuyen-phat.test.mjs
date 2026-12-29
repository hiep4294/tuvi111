// Bảo, Nghĩa, Chế, Chuyên, Phạt nhật: đối chiếu 欽定協紀辨方書 quyển 9 với 選擇要略; mỗi ngày trong 60 thuộc đúng một loại.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const L = require("../lich-ngay-tot.js");
const NGUON = readFileSync(new URL("./fixtures/bao-nghia-che-chuyen-phat-nguon.txt", import.meta.url), "utf8").replace(/夘/g, "卯");
const C = "甲乙丙丁戊己庚辛壬癸", Z = "子丑寅卯辰巳午未申酉戌亥";
const cap = (s) => (s.replace(/\{\{.*?\}\}/g, "").match(new RegExp(`[${C}][${Z}]`, "g")) || []).map((x) => `${L.CAN[C.indexOf(x[0])]} ${L.CHI[Z.indexOf(x[1])]}`).sort();
const [hk, yl] = NGUON.split("# 選擇要略");
const LOAI = [["寶日", "Bảo nhật"], ["義日", "Nghĩa nhật"], ["制日", "Chế nhật"], ["專日", "Chuyên nhật"], ["伐日", "Phạt nhật"]];

test("Bảo/Nghĩa/Chế/Chuyên/Phạt nhật: hai sách cùng danh sách, phủ đủ 60 ngày, app khớp", () => {
  const theoHK = {}, theoYL = {};
  const dongHK = hk.split("\n"), dongYL = yl.split("\n");
  for (const [han] of LOAI) {
    const i = dongHK.findIndex((l) => l.trim().startsWith(han));
    theoHK[han] = cap(dongHK[i] + dongHK[i + 1]);
    const j = dongYL.findIndex((l) => l.replace(/^\|/, "").startsWith(han));
    theoYL[han] = cap(han === "伐日" ? dongYL[j].replace(/^\|伐日/, "") : dongYL[j + 1]);
    assert.equal(theoHK[han].length, 12, han);
    assert.deepEqual(theoHK[han], theoYL[han], han);
  }
  assert.equal(new Set(Object.values(theoHK).flat()).size, 60);
  for (let x = 0; x < 60; x++) {
    const day = { can: x % 10, chi: x % 12 };
    const ten = `${L.CAN[day.can]} ${L.CHI[day.chi]}`;
    const [, vi] = LOAI.find(([han]) => theoHK[han].includes(ten));
    assert.equal(L.loaiNgay(day).ten, vi, ten);
  }
  const a = L.analyzeDay(1, 1, 2026);
  assert.equal(a.loaiNgay.ten, "Nghĩa nhật"); // Ất Hợi
  assert.doesNotMatch(readFileSync(new URL("../lich-ngay-tot.js", import.meta.url), "utf8").match(/function loaiNgay[\s\S]*?\n  }/)[0], /score/);
});
