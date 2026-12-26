// Cách cục Bát Tự: bốn ví dụ tính tay, rồi so với cách lấy cách viết riêng dùng tàng can và thập thần do bộ máy tính.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const CH = require("../engine-js/chart.js"), B = require("../bat-tu-mo-rong.js");
const lap = (d, m, y, h) => CH.generateChart({ name: "", gender: 1, calendar_type: "solar", day: d, month: m, year: y, hour: h, minute: 0, annual_year: 2026 });

test("ví dụ tính tay", () => {
  // Kỷ Mão ngày, tháng Mão: Ất khắc Kỷ, cùng âm → Thất sát; Ất không lộ, lấy bản khí.
  assert.equal(B.moRong(lap(15, 3, 1990, 10).bazi).cachCuc.cach, "Thất Sát");
  // Giáp Tý ngày, tháng Dậu: Tân khắc Giáp, khác dấu → Chính quan.
  assert.equal(B.moRong(lap(1, 10, 1949, 12).bazi).cachCuc.cach, "Chính Quan");
  // Canh Thân ngày, tháng Mùi: bản khí Kỷ lộ ở trụ giờ → Chính ấn.
  const c3 = B.moRong(lap(20, 7, 1985, 6).bazi).cachCuc;
  assert.deepEqual([c3.cach, c3.can, c3.lo], ["Chính Ấn", "Kỷ", true]);
  // Nhâm Tuất ngày, tháng Tý: Quý là Kiếp tài, Tý là Đế vượng của Nhâm → Dương nhận.
  assert.equal(B.moRong(lap(5, 1, 2000, 22).bazi).cachCuc.cach, "Dương nhận");
});

test("1.000 lá số: khớp cách lấy viết riêng từ tàng can và thập thần của bộ máy", () => {
  const LOC = { Giáp: "Dần", Ất: "Mão", Bính: "Tỵ", Đinh: "Ngọ", Mậu: "Tỵ", Kỷ: "Ngọ", Canh: "Thân", Tân: "Dậu", Nhâm: "Hợi", Quý: "Tý" };
  const NHAN = { Giáp: "Mão", Bính: "Ngọ", Mậu: "Ngọ", Canh: "Dậu", Nhâm: "Tý" };
  let s = 3; const r = (n) => { s = (s * 1103515245 + 12345) % 2147483648; return s % n; };
  const sai = [];
  for (let i = 0; i < 1000 && sai.length < 5; i++) {
    const b = lap(1 + r(28), 1 + r(12), 1930 + r(90), r(24)).bazi, [n, t, d, g] = b.pillars;
    const lo = [n.stem, t.stem, g.stem], tang = t.hidden_stems, ban = tang[0].ten_god;
    let mong;
    if (ban === "Tỷ Kiên" || ban === "Kiếp Tài") mong = LOC[d.stem] === t.branch ? "Kiến lộc" : NHAN[d.stem] === t.branch ? "Dương nhận" : "Nguyệt kiếp";
    else mong = (tang.find((h) => lo.includes(h.stem) && !["Tỷ Kiên", "Kiếp Tài"].includes(h.ten_god)) || tang[0]).ten_god;
    const ra = B.moRong(b).cachCuc.cach;
    if (ra !== mong) sai.push(`${b.pillars.map((p) => p.text).join(" ")}: ${ra} ≠ ${mong}`);
  }
  assert.deepEqual(sai, []);
});

test("bảng tàng can giống bảng của bộ máy, mọi cách đều có lời giải", () => {
  const b = B.moRong(lap(15, 3, 1990, 10).bazi);
  assert.ok(b.cachCuc.y.length > 20);
  for (let y = 1990; y < 1992; y++) for (let m = 1; m <= 12; m++) {
    const p = lap(10, m, y, 8).bazi.pillars[1];
    assert.deepEqual(B.TANG_CAN[p.branch_id].map((c) => B.CAN[c]), p.hidden_stems.map((h) => h.stem), p.branch);
  }
});
