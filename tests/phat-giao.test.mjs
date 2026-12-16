import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const P = require("../phat-giao.js");

test("ngày vía khớp lịch thật", () => {
  // Vu Lan 2025: 15/7 âm = 6/9/2025; Phật Đản 2025: 15/4 âm = 12/5/2025; Tết Đinh Mùi = 6/2/2027.
  assert.deepEqual(P.thongTinNgay(6, 9, 2025).via.map((v) => v.ten), ["Lễ Vu Lan, rằm tháng Bảy (Trung nguyên)"]);
  assert.deepEqual(P.thongTinNgay(12, 5, 2025).via.map((v) => v.ten), ["Lễ Phật Đản"]);
  assert.deepEqual(P.thongTinNgay(6, 2, 2027).via.map((v) => v.ten), ["Vía Đức Phật Di Lặc"]);
  assert.deepEqual(P.thongTinNgay(7, 9, 2025).via, []);
});

test("vía ngày 30 lùi về 29 khi tháng thiếu; tháng nhuận không có vía", () => {
  assert.equal(P.viaTrongNgay({ day: 29, month: 7, leap: false }, false)[0].ten, "Vía Địa Tạng Vương Bồ Tát");
  assert.deepEqual(P.viaTrongNgay({ day: 29, month: 7, leap: false }, true), []);
  assert.deepEqual(P.viaTrongNgay({ day: 15, month: 7, leap: true }, true), []);
});

test("ngày chay theo tháng đủ, tháng thiếu", () => {
  const ten = (d, du) => P.ngayChay(d, du).map((c) => c.ma);
  assert.deepEqual(ten(15, true), ["nhi", "tu", "luc", "thap"]);
  assert.deepEqual(ten(18, true), ["thap"]);
  assert.deepEqual(ten(30, true), ["tu", "luc", "thap"]);
  assert.deepEqual(ten(29, false), ["tu", "luc", "thap"]);
  assert.deepEqual(ten(27, false), ["thap"]);
  assert.deepEqual(ten(27, true), []);
  assert.deepEqual(ten(2, true), []);
  // Thập trai luôn đủ 10 ngày dù tháng đủ hay thiếu.
  for (const du of [true, false]) assert.equal(Array.from({ length: 30 }, (_, i) => i + 1).filter((d) => P.ngayChay(d, du).some((c) => c.ma === "thap")).length, 10);
});

test("tuần thất tính cả ngày mất là ngày thứ nhất", () => {
  const list = P.tuanThat({ d: 1, m: 1, y: 2026 }, { d: 7, m: 1, y: 2026 });
  assert.equal(list.length, 8);
  const ngay = list.map((x) => `${x.d}/${x.m}/${x.y}`);
  assert.deepEqual(ngay, ["7/1/2026", "14/1/2026", "21/1/2026", "28/1/2026", "4/2/2026", "11/2/2026", "18/2/2026", "10/4/2026"]);
  assert.equal(list[0].conNgay, 0);
  assert.equal(list[6].ten, "Chung thất (49 ngày)");
  assert.deepEqual([list[6].am.day, list[6].am.month], [2, 1]); // 18/2/2026 là mùng 2 Tết Bính Ngọ
  // Qua năm, qua tháng: mỗi mốc cách ngày mất đúng (n − 1) ngày.
  const l2 = P.tuanThat({ d: 20, m: 12, y: 2026 });
  assert.deepEqual(l2.map((x) => x.jd - l2[0].jd + 7), [7, 14, 21, 28, 35, 42, 49, 100]);
});

test("ngày vía sắp tới theo thứ tự, có số ngày còn lại", () => {
  const list = P.viaSapToi({ d: 16, m: 12, y: 2026 }, 60);
  assert.deepEqual(list.map((v) => `${v.d}/${v.m}/${v.y}`), ["25/12/2026", "15/1/2027", "6/2/2027"]);
  assert.equal(list[0].conNgay, 9);
});
