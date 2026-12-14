import assert from "node:assert/strict";
import { test } from "node:test";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const H = require("../huyen-khong.js");
const T = require("../than-so-hoc.js");

// Ô theo thứ tự lưới Nam ở trên: ĐN, N, TN, Đ, giữa, T, ĐB, B, TB; mỗi ô là "sơn tinh hướng tinh".
const luoi = (t) => [4, 9, 2, 3, 5, 7, 8, 1, 6].map((c) => `${t.sonBan[c]}${t.huongBan[c]}`).join(" ");

test("vận và 24 sơn", () => {
  assert.equal(H.vanCuaNam(2023), 8);
  assert.equal(H.vanCuaNam(2024), 9);
  assert.equal(H.vanCuaNam(1984), 7);
  assert.equal(H.sonTheoDo(0).ten, "Tý");
  assert.equal(H.sonTheoDo(344).ten, "Nhâm");
  assert.equal(H.sonTheoDo(353).ten, "Tý");
  assert.equal(H.sonTheoDo(225).ten, "Khôn");
  assert.equal(H.sonTheoDo(270).ten, "Dậu");
  assert.ok(H.sonTheoDo(52).canhRanh < 3);
});

test("tinh bàn các cục đã biết", () => {
  // Vận 8 tọa Tý hướng Ngọ: song tinh đáo hướng (8 8 ở Nam).
  const a = H.tinhBan(180, 8);
  assert.equal(a.cuc.ten, "Song tinh đáo hướng");
  assert.equal(luoi(a), "34 88 16 25 43 61 79 97 52");
  // Vận 8 tọa Sửu hướng Mùi: vượng sơn vượng hướng.
  assert.equal(H.tinhBan(210, 8).cuc.ten, "Vượng sơn vượng hướng");
  // Vận 8: 6 cục vượng sơn vượng hướng và 6 cục thượng sơn hạ thủy theo bảng phổ biến.
  const cuc = (deg) => H.tinhBan(deg, 8).cuc.ten;
  for (const d of [30, 135, 150, 210, 315, 330]) assert.equal(cuc(d), "Vượng sơn vượng hướng", `hướng ${d}`);
  for (const d of [45, 60, 120, 225, 240, 300]) assert.equal(cuc(d), "Thượng sơn hạ thủy", `hướng ${d}`);
  // Vận 9 tọa Tý hướng Ngọ: song tinh đáo tọa.
  assert.equal(H.tinhBan(180, 9).cuc.ten, "Song tinh đáo tọa");
  // Vận bàn vận 9: 9 ở giữa, 1 ở Tây Bắc, 5 ở Bắc.
  assert.deepEqual([a.vanBan[5], H.tinhBan(0, 9).vanBan[6], H.tinhBan(0, 9).vanBan[1]], [8, 1, 5]);
});

test("niên tinh, nguyệt tinh, sát năm", () => {
  assert.deepEqual([2024, 2025, 2026, 2027].map(H.saoNam), [3, 2, 1, 9]);
  const n = H.nienTinh(2026);
  assert.equal(n[9], 5); // Ngũ Hoàng ở Nam năm 2026
  assert.equal(n[6], 2); // Nhị Hắc ở Tây Bắc
  assert.equal(H.nguyetTinh(2026, 1)[5], 8); // tháng Dần năm Ngọ: 8 nhập trung
  assert.equal(H.nguyetTinh(2025, 1)[5], 2); // năm Tỵ (nhóm Dần Thân Tỵ Hợi): 2 nhập trung
  assert.equal(H.nguyetTinh(2024, 1)[5], 5); // năm Thìn: 5 nhập trung
  assert.deepEqual(H.namThangTiet(3, 2, 2026), { nam: 2025, thang: 12 });
  assert.deepEqual(H.namThangTiet(5, 2, 2026), { nam: 2026, thang: 1 });
  assert.equal(H.satNam(2026).tamSat, "Bắc");
  assert.equal(H.satNam(2026).thaiTue, "Nam (Ngọ)");
});

test("thần số học: số chủ đạo, tên, biểu đồ, đỉnh cao", () => {
  assert.equal(T.chuDao(12, 3, 1990), 7);
  assert.equal(T.chuDao(29, 9, 1992), 5);
  assert.equal(T.chuDao(1, 1, 1991), 22);
  assert.equal(T.chuDao(2, 9, 1980), 11);
  assert.deepEqual(T.soTen("Nguyễn Văn Hiệp"), { ten: "NGUYEN VAN HIEP", suMenh: 8, linhHon: 5, nhanCach: 3 });
  assert.equal(T.boDau("Đoàn Thị Ngọc Ánh"), "DOAN THI NGOC ANH");
  const b = T.bieuDo(12, 3, 1990);
  assert.deepEqual(b.day.map((x) => x.day), ["Kế hoạch"]);
  assert.deepEqual(b.trong.map((x) => x.trong), ["Uất giận"]);
  assert.deepEqual(T.dinhCao(12, 3, 1990).map((p) => [p.tuoi, p.so]), [[29, 6], [38, 4], [47, 1], [56, 4]]);
  assert.equal(T.namCaNhan(12, 3, 2026), 7);
  assert.equal(T.thangCaNhan(12, 3, 2026, 1), 8);
});

test("âm lịch: Tết riêng của Việt Nam (giờ GMT+7) và đổi qua lại", () => {
  const L = require("../lich-ngay-tot.js");
  // Các năm Tết Việt Nam khác Trung Quốc do lệch múi giờ.
  for (const [d, m, y] of [[29, 1, 1968], [21, 1, 1985], [17, 2, 2007], [2, 2, 2030]]) {
    const r = L.solarToLunar(d, m, y);
    assert.deepEqual([r.day, r.month, r.year], [1, 1, y], `Tết ${y}`);
  }
  for (let jd = L.jdFromDate(1, 1, 1900); jd < L.jdFromDate(1, 1, 2101); jd += 37) {
    const [d, m, y] = L.jdToDate(jd);
    const r = L.solarToLunar(d, m, y);
    assert.deepEqual(L.lunarToSolar(r.day, r.month, r.year, r.leap), [d, m, y]);
  }
});

test("ngày tốt đối chiếu hai tuổi: xung tuổi nào cũng là ngày xấu", () => {
  const L = require("../lich-ngay-tot.js");
  // 13/12/2026 là ngày Tân Dậu: xung tuổi Mão (1987 Đinh Mão), hợp tuổi Thìn (1988 Mậu Thìn, Lục hợp).
  const mot = L.analyzeDay(13, 12, 2026, { birthLunarYear: 1988 });
  const hai = L.analyzeDay(13, 12, 2026, { birthLunarYear: 1988, birthLunarYears: [1987] });
  assert.notEqual(mot.rating, "xau");
  assert.equal(hai.rating, "xau");
  assert.deepEqual(hai.tuoiList.map((t) => t.canChi), ["Mậu Thìn", "Đinh Mão"]);
  assert.equal(hai.tuoi.canChi, "Mậu Thìn");
});

test("thế quái: khẩu quyết 24 sơn và thay sao nhập trung", () => {
  assert.equal(Object.keys(H.THE_QUAI).length, 24);
  assert.deepEqual(["Tý", "Khôn", "Càn", "Cấn", "Ngọ"].map((x) => H.THE_QUAI[x]), [1, 2, 6, 7, 9]);
  // Vận 8 tọa Tý hướng Ngọ kiêm: sao 4 ở tọa thay bằng 6 (sơn Tốn), sao 3 ở hướng thay bằng 2 (sơn Mão), chiều bay giữ nguyên.
  const t = H.tinhBan(186, 8, { theQuai: true });
  assert.equal(luoi(t), "53 17 35 44 62 89 98 26 71");
  assert.equal(t.cuc.ten, "Sao vượng không ở tọa, hướng");
  // Vận 9 Dậu Mão: sao thay trùng sao gốc nên tinh bàn không đổi.
  assert.equal(luoi(H.tinhBan(96, 9, { theQuai: true })), luoi(H.tinhBan(96, 9)));
  // Không bật thế quái thì vẫn là hạ quái.
  assert.equal(luoi(H.tinhBan(186, 8)), "34 88 16 25 43 61 79 97 52");
});

test("hóa giải chỉ cho sao 2,3,5,7 khi không đắc vận", () => {
  const H = require("../huyen-khong.js");
  for (const s of [1, 4, 6, 8, 9]) assert.equal(H.hoaGiai(s, 9), null);
  assert.ok(H.hoaGiai(5, 9));
  assert.equal(H.hoaGiai(2, 9), null); // Nhị Hắc là sinh khí ở vận 9
  assert.ok(H.hoaGiai(2, 8));
  assert.equal(H.hoaGiai(2, 2), null); // Nhị Hắc vượng ở vận 2
  assert.equal(H.hoaGiai(7, 7), null);
  assert.ok(H.hoaGiai(7, 9)); // Thất Xích suy ở vận 9
  assert.ok(H.hoaGiai(5));
});
