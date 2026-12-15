import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const L = require("../lich-ngay-tot.js");
const KD = require("../kinh-dich.js");

// Tết Nguyên Đán (Việt Nam, múi giờ +7). 1985 lệch Trung Quốc một tháng.
for (const [d, m, y, ly] of [[27, 1, 1990, 1990], [21, 1, 1985, 1985], [10, 2, 2024, 2024], [29, 1, 2025, 2025], [17, 2, 2026, 2026]]) {
  const lu = L.solarToLunar(d, m, y);
  assert.deepEqual([lu.day, lu.month, lu.year, lu.leap], [1, 1, ly, false], `Tết ${ly}`);
  assert.deepEqual(L.lunarToSolar(1, 1, ly, false), [d, m, y]);
}
// Tháng nhuận: 6 nhuận năm Ất Tỵ 2025, 4 nhuận năm Canh Tý 2020.
assert.deepEqual(L.lunarToSolar(1, 6, 2025, true), [25, 7, 2025]);
assert.equal(L.solarToLunar(25, 7, 2025).leap, true);
assert.equal(L.lunarToSolar(1, 6, 2024, true), null);
assert.equal(L.solarToLunar(22, 6, 2020).month, 5);

// Đối chiếu lịch vạn niên (xemlicham.com, ngaydep.com, baohatinh.vn).
const ref = [
  [13, 12, 2026, "5/11 năm Bính Ngọ", "Tân Dậu", "Canh Tý", "Minh Đường", "Thu", "Phòng", ["Tý", "Dần", "Mão", "Ngọ", "Mùi", "Dậu"]],
  [20, 12, 2026, "12/11 năm Bính Ngọ", "Mậu Thìn", "Canh Tý", "Thiên Lao", "Định", "Hư", ["Dần", "Thìn", "Tỵ", "Thân", "Dậu", "Hợi"]],
  [29, 1, 2025, "1/1 năm Ất Tỵ", "Mậu Tuất", "Mậu Dần", "Tư Mệnh", "Thu", "Sâm", ["Dần", "Thìn", "Tỵ", "Thân", "Dậu", "Hợi"]],
  [4, 2, 2026, "17/12 năm Ất Tỵ", "Kỷ Dậu", "Kỷ Sửu", "Câu Trần", "Nguy", "Chẩn", ["Tý", "Dần", "Mão", "Ngọ", "Mùi", "Dậu"]],
];
for (const [d, m, y, lunar, ngay, thang, than, truc, sao, gio] of ref) {
  const a = L.analyzeDay(d, m, y);
  assert.equal(a.lunarText, lunar);
  assert.equal(a.canChi.ngay, ngay);
  assert.equal(a.canChi.thang, thang);
  assert.equal(a.than, than);
  assert.equal(a.truc.ten, truc, `Trực ${d}/${m}/${y}`);
  assert.equal(a.sao.ten, sao, `Sao ${d}/${m}/${y}`);
  assert.deepEqual(a.gioHoangDao.map((g) => g.ten), gio);
}
assert.equal(L.analyzeDay(1, 1, 2000).canChi.ngay, "Mậu Ngọ");
assert.deepEqual(L.analyzeDay(13, 12, 2026).ky, ["Nguyệt kỵ"]);
assert.deepEqual(L.huongXuatHanh(7), { hyThan: "Tây Nam", taiThan: "Tây Nam" });

// Xung tuổi: ngày Tân Dậu xung tuổi Mão; Ất Mão là thiên khắc địa xung.
const xung = L.analyzeDay(13, 12, 2026, { birthLunarYear: 1975 });
assert.equal(xung.rating, "xau");
assert.match(xung.tuoi.notes.join(), /Thiên khắc địa xung/);

// Bát trạch: đủ 8 hướng, Phục vị là hướng của quái, quan hệ đối xứng.
const HUONG = { 1: "Bắc", 2: "Tây Nam", 3: "Đông", 4: "Đông Nam", 6: "Tây Bắc", 7: "Tây", 8: "Đông Bắc", 9: "Nam" };
const back = Object.fromEntries(Object.entries(HUONG).map(([k, v]) => [v, Number(k)]));
for (const [k, row] of Object.entries(L.BAT_TRACH)) {
  assert.equal(new Set(row).size, 8);
  assert.equal(row[3], HUONG[k]);
  row.forEach((h, i) => assert.equal(L.BAT_TRACH[back[h]][i], HUONG[k]));
}
assert.equal(L.cungMenh(1990, 1).cung, "Khảm");
assert.equal(L.cungMenh(1990, -1).cung, "Cấn");
assert.equal(L.cungMenh(1985, 1).cung, "Càn");
assert.equal(L.cungMenh(1987, -1).cung, "Khôn");
assert.equal(L.cungMenh(2000, 1).cung, "Ly");

// Kinh Dịch: đủ 64 quẻ, không trùng, tên đúng quy ước.
assert.equal(new Set(KD.QUE.map((q) => `${q[2]}-${q[3]}`)).size, 64);
assert.equal(KD.fromTrigrams(6, 4).tenDay, "Thủy Lôi Truân");
assert.equal(KD.fromTrigrams(8, 1).so, 11);
assert.equal(KD.fromTrigrams(3, 6).tenDay, "Hỏa Thủy Vị Tế");
const coin = KD.gieoDongXu([9, 8, 8, 8, 8, 8]);
assert.equal(coin.chu.so, 24); // Địa Lôi Phục
assert.equal(coin.bien.so, 2);  // hào 1 động thành Thuần Khôn
const mh = KD.maiHoaThoiGian(6, 11, 5, 5); // năm Ngọ, tháng 11, ngày 5, giờ Tỵ
assert.equal(mh.dong.length, 1);
assert.ok(mh.theDung);

console.log("PASS: lịch âm, ngày tốt, hướng hợp, Kinh Dịch");

{ // giờ hiện tại: đúng chi theo khung giờ, khớp danh sách giờ hoàng đạo
  // Ngày Tý: hoàng đạo ở Tý, Sửu, Mão, Ngọ, Thân, Dậu.
  assert.deepEqual(L.gioHoangDao(0).map((g) => g.ten), ["Tý", "Sửu", "Mão", "Ngọ", "Thân", "Dậu"]);
  assert.equal(L.gioHienTai(0, 23).ten, "Tý");
  assert.equal(L.gioHienTai(0, 0).ten, "Tý");
  assert.equal(L.gioHienTai(0, 1).ten, "Sửu");
  assert.equal(L.gioHienTai(0, 12).tot, true);
  assert.equal(L.gioHienTai(0, 9).ten, "Tỵ");
  assert.equal(L.gioHienTai(0, 9).tot, false);
  for (let chi = 0; chi < 12; chi++) {
    const tot = new Set(L.gioHoangDao(chi).map((g) => g.chi));
    for (let h = 0; h < 24; h++) {
      const g = L.gioHienTai(chi, h);
      assert.equal(g.tot, tot.has(g.chi), `ngày chi ${chi}, ${h}h`);
    }
  }
}

{ // tệp .ics cho một ngày tốt: đúng ngày, CRLF, dòng ≤ 75 byte, có giờ hoàng đạo
  const a = L.analyzeDay(31, 12, 2026, { purpose: "cuoi_hoi" });
  const ics = L.icsNgay(a, "20261214T000000Z");
  assert.ok(ics.endsWith("\r\n") && !/[^\r]\n/.test(ics));
  assert.match(ics, /DTSTART;VALUE=DATE:20261231/);
  assert.match(ics, /DTEND;VALUE=DATE:20270101/);
  const unfolded = ics.replace(/\r\n /g, "");
  assert.match(unfolded, /SUMMARY:Cưới hỏi/);
  assert.match(unfolded, /Giờ hoàng đạo: /);
  const enc = new TextEncoder();
  for (const dong of ics.split("\r\n")) assert.ok(enc.encode(dong).length <= 75, dong);
}

// Đổi ngày âm, dương: đổi đi đổi lại phải khớp, tháng nhuận sai trả null
{
  for (const [d, m, y] of [[1, 1, 2026], [17, 2, 2026], [31, 12, 2026], [29, 2, 2024], [15, 8, 1990]]) {
    const am = L.solarToLunar(d, m, y);
    const back = L.lunarToSolar(am.day, am.month, am.year, am.leap);
    assert.equal(JSON.stringify(back), JSON.stringify([d, m, y]));
  }
  assert.equal(JSON.stringify(L.lunarToSolar(1, 1, 2026, false)), JSON.stringify([17, 2, 2026]));
  assert.equal(L.lunarToSolar(1, 3, 2026, true), null);
  assert.equal(L.lunarMonthLength(3, 2026, true), 0);
  const ui = require("node:fs").readFileSync(new URL("../lich-ui.js", import.meta.url), "utf8");
  assert.match(ui, /doiAmForm/);
  assert.match(ui, /chỉ có \$\{len\} ngày/);
}
