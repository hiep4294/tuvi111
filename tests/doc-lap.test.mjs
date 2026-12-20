// Kiểm thử đối chiếu với nguồn độc lập: công thức an sao trong sách, ngày Tết và tháng nhuận đã công bố,
// mốc can chi ngày, giờ tiết khí thiên văn, lịch vạn niên, bảng 64 quẻ Văn Vương, tinh bàn Huyền không, Bát trạch.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { refChart, engineChart } from "./doc-lap/an-sao-sach.mjs";
const require = createRequire(import.meta.url);

test("an sao: engine khớp công thức sách (Mệnh, Thân, Cục, ~60 sao, Tuần, Triệt, đại hạn, Tứ hóa)", () => {
  const sai = [];
  for (let y = 1984; y < 2044; y++) for (let m = 1; m <= 12; m++) for (let d = 1 + (y % 5); d <= 30; d += 9) for (let h = 1; h <= 12; h++) for (const g of [1, -1]) {
    const can = ((y - 4) % 10) + 1, chi = ((y - 4) % 12) + 1;
    const r = refChart(d, m, can, chi, h, g), e = engineChart(d, m, y, h, g), ex = `${d}/${m}/${y} giờ ${h} ${g}`;
    if (r.menh !== e.menh || r.than !== e.than) sai.push(`Mệnh/Thân ${ex}`);
    for (const [ten, pos] of Object.entries(r.S)) {
      const ep = [...(e.S[ten] || [])].sort((a, b) => a - b), rp = [...pos].sort((a, b) => a - b);
      const ok = ten === "Phúc đức" || ten === "Quan phù" ? rp.every((p) => ep.includes(p)) : ep.join() === rp.join();
      if (!ok) sai.push(`${ten} ${ex}`);
    }
    if ([...r.tuan].sort().join() !== [...e.tuan].sort().join() || [...r.triet].sort().join() !== [...e.triet].sort().join()) sai.push(`Tuần/Triệt ${ex}`);
    for (const [b, v] of Object.entries(r.daiHan)) if (e.daiHan[b] !== v) sai.push(`Đại hạn ${ex}`);
    ["Hóa lộc", "Hóa quyền", "Hóa khoa", "Hóa kỵ"].forEach((hn, i) => {
      const cs = e.hoa[hn] || [];
      if (cs.length !== 1 || !cs[0].cungSao.some((s) => s.saoTen === r.hoa[i])) sai.push(`${hn} ${ex}`);
    });
    if (sai.length > 5) break;
  }
  assert.deepEqual(sai.slice(0, 5), []);
});

test("âm lịch: ngày Tết và tháng nhuận đã công bố ở Việt Nam", () => {
  const L = require("../engine-js/lich-hnd.js"), L2 = require("../lich-ngay-tot.js");
  const tet = { 1968: [29, 1], 1985: [21, 1], 1990: [27, 1], 2000: [5, 2], 2007: [17, 2], 2020: [25, 1], 2023: [22, 1], 2024: [10, 2], 2025: [29, 1], 2026: [17, 2], 2027: [6, 2], 2028: [26, 1] };
  for (const [y, [d, m]] of Object.entries(tet)) {
    assert.deepEqual(L.L2S(1, 1, +y, 0, 7).slice(0, 2), [d, m], `Tết ${y}`);
    const s = L2.lunarToSolar(1, 1, +y, false); assert.deepEqual([s.day ?? s[0], s.month ?? s[1]], [d, m], `Tết ${y} (lịch ngày tốt)`);
  }
  for (const [y, m] of [[2004, 2], [2012, 4], [2014, 9], [2017, 6], [2020, 4], [2023, 2], [2025, 6], [2028, 5]]) assert.notEqual(L.L2S(1, m, y, 1, 7)[0], 0, `nhuận ${m}/${y}`);
});

test("can chi ngày, tiết khí: mốc thiên văn và lịch sử", () => {
  const A = require("../engine-js/am-duong.js"), B = require("../engine-js/bazi.js"), P = require("../engine-js/py.js");
  const cc = (d, m, y) => { const [c, z] = A.canChiNgay(d, m, y, true, 7); return `${A.thienCan[c].tenCan} ${A.diaChi[z].tenChi}`; };
  assert.equal(cc(1, 10, 1949), "Giáp Tý");
  assert.equal(cc(1, 1, 2000), "Mậu Ngọ");
  assert.equal(P.isoMinutes(B.findLichun(2024)), "2024-02-04T15:27");
  assert.equal(P.isoMinutes(B.findLichun(2025)), "2025-02-03T21:10");
  const lech = (y, m, d, h, mi, deg) => { const l = B.solarLongitudeDeg(P.datetime(y, m, d, h, mi)); return Math.abs(((l - deg + 540) % 360) - 180) * 1461; };
  assert.ok(lech(2024, 12, 21, 16, 21, 270) < 2, "Đông chí 2024");
  assert.ok(lech(2025, 3, 20, 16, 1, 0) < 2, "Xuân phân 2025");
  assert.ok(lech(1990, 6, 21, 22, 33, 90) < 2, "Hạ chí 1990");
});

test("ngày tốt: 1/1/2024 khớp lịch vạn niên độc lập", () => {
  const a = require("../lich-ngay-tot.js").analyzeDay(1, 1, 2024);
  assert.equal(a.lunarText, "20/11 năm Quý Mão");
  assert.deepEqual([a.canChi.ngay, a.canChi.thang], ["Giáp Tý", "Giáp Tý"]);
  assert.deepEqual([a.than, a.hoangDao, a.truc.ten, a.sao.ten], ["Kim Quỹ", true, "Kiến", "Tất"]);
  assert.deepEqual(a.gioHoangDao.map((g) => g.ten), ["Tý", "Sửu", "Mão", "Ngọ", "Thân", "Dậu"]);
  assert.deepEqual(a.xuatHanh, { hyThan: "Đông Bắc", taiThan: "Đông Nam" });
});

test("Kinh Dịch: 64 quẻ đúng thứ tự Văn Vương và quẻ trên/dưới", () => {
  const K = require("../kinh-dich.js");
  const KW = "Càn/Càn Khôn/Khôn Khảm/Chấn Cấn/Khảm Khảm/Càn Càn/Khảm Khôn/Khảm Khảm/Khôn Tốn/Càn Càn/Đoài Khôn/Càn Càn/Khôn Càn/Ly Ly/Càn Khôn/Cấn Chấn/Khôn Đoài/Chấn Cấn/Tốn Khôn/Đoài Tốn/Khôn Ly/Chấn Cấn/Ly Cấn/Khôn Khôn/Chấn Càn/Chấn Cấn/Càn Cấn/Chấn Đoài/Tốn Khảm/Khảm Ly/Ly Đoài/Cấn Chấn/Tốn Càn/Cấn Chấn/Càn Ly/Khôn Khôn/Ly Tốn/Ly Ly/Đoài Khảm/Cấn Chấn/Khảm Cấn/Đoài Tốn/Chấn Đoài/Càn Càn/Tốn Đoài/Khôn Khôn/Tốn Đoài/Khảm Khảm/Tốn Đoài/Ly Ly/Tốn Chấn/Chấn Cấn/Cấn Tốn/Cấn Chấn/Đoài Chấn/Ly Ly/Cấn Tốn/Tốn Đoài/Đoài Tốn/Khảm Khảm/Đoài Tốn/Đoài Chấn/Cấn Khảm/Ly Ly/Khảm".split(" ");
  K.QUE.forEach(([so, , tren, duoi], i) => { assert.equal(so, i + 1); assert.equal(`${K.QUAI[tren].ten}/${K.QUAI[duoi].ten}`, KW[i], `quẻ ${so}`); });
  assert.equal(K.maiHoaThoiGian(0, 1, 1, 0).chu.tenDay, "Hỏa Lôi Phệ Hạp");
});

test("Huyền không và Bát trạch: các ví dụ chuẩn", () => {
  const H = require("../huyen-khong.js"), L = require("../lich-ngay-tot.js");
  assert.equal(H.tinhBan(180, 9).cuc.ten, "Song tinh đáo tọa");
  assert.equal(H.tinhBan(90, 9).cuc.ten, "Song tinh đáo hướng");
  assert.equal(H.tinhBan(180, 8).cuc.ten, "Song tinh đáo hướng");
  assert.equal(H.nienTinh(2024)[5], 3); assert.equal(H.nienTinh(2026)[5], 1);
  assert.deepEqual([1990, 1984, 2000].map((y) => [L.cungMenh(y, 1).cung, L.cungMenh(y, -1).cung]), [["Khảm", "Cấn"], ["Đoài", "Cấn"], ["Ly", "Càn"]]);
});
