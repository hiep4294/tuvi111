// Bát Tự mở rộng. Mẫu dưới đây lấy từ hai thư viện độc lập (lunar-javascript: trường sinh, tuần không, thai nguyên, mệnh cung;
// cantian-tymext: sao trong trụ), trước khi đưa vào đã so 4.000 lá số ngẫu nhiên không lệch.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const B = require("../bat-tu-mo-rong.js");
const api = require("../engine-js/web-api.js");

// [bốn trụ, trường sinh của từng trụ, tuần không, thai nguyên, mệnh cung, sao của từng trụ (không kể Dương Nhận)]
const MAU = [
  ["Giáp Ngọ, Bính Dần, Đinh Mùi, Tân Sửu", "Lâm quan, Tử, Quan đới, Mộ", "Dần Mão", "Đinh Tỵ", "Bính Dần",
    ["Lộc thần, Thái Cực quý nhân", "Nguyệt Đức, Quốc Ấn, Vong Thần", "Hồng Diễm, Thiên Đức, Thiên Ất quý nhân", "Thiên Y, Thiên Ất quý nhân"]],
  ["Quý Mão, Bính Thìn, Nhâm Ngọ, Quý Mão", "Tử, Mộ, Thai, Tử", "Thân Dậu", "Đinh Mùi", "Nhâm Tuất",
    ["Thiên Y, Thiên Ất quý nhân, Văn Xương, Đào Hoa", "", "Nguyệt Đức, Thiên Hỷ, Thiên Đức", "Thiên Y, Thiên Ất quý nhân, Tướng Tinh, Văn Xương, Đào Hoa"]],
  ["Nhâm Tý, Bính Ngọ, Canh Thìn, Tân Tỵ", "Tử, Mộc dục, Dưỡng, Trường sinh", "Thân Dậu", "Đinh Dậu", "Bính Ngọ",
    ["Tướng Tinh", "Nguyệt Đức", "Hoa Cái, Khôi Canh, Quốc Ấn", "Kiếp Sát, Thiên Y, Thiên Ất quý nhân, Thái Cực quý nhân"]],
  ["Tân Dậu, Bính Thân, Đinh Sửu, Đinh Mùi", "Trường sinh, Mộc dục, Mộ, Quan đới", "Thân Dậu", "Đinh Hợi", "Canh Dần",
    ["Thiên Ất quý nhân, Thái Cực quý nhân, Tướng Tinh, Văn Xương", "Kim Dư, Vong Thần", "Hoa Cái", "Hồng Diễm, Quả Tú, Thiên Y"]],
  ["Canh Ngọ, Ất Dậu, Giáp Thìn, Quý Dậu", "Tử, Thai, Suy, Thai", "Dần Mão", "Bính Tý", "Đinh Hợi",
    ["Hồng Diễm, Nguyệt Đức, Thái Cực quý nhân", "Hồng Loan, Đào Hoa", "Kim Dư, Quả Tú, Quốc Ấn", "Hồng Loan, Đào Hoa"]],
  ["Kỷ Mão, Bính Tý, Tân Sửu, Kỷ Hợi", "Tuyệt, Trường sinh, Dưỡng, Mộc dục", "Thìn Tỵ", "Đinh Mão", "Canh Ngọ",
    ["", "Hồng Loan, Thiên Ất quý nhân, Văn Xương, Đào Hoa", "Quả Tú, Thái Cực quý nhân", "Dịch Mã, Kim Dư, Thiên Y, Thái Cực quý nhân"]],
  ["Đinh Hợi, Quý Sửu, Quý Hợi, Giáp Dần", "Đế vượng, Quan đới, Đế vượng, Mộc dục", "Tý Sửu", "Giáp Thìn", "Nhâm Dần",
    ["Thiên Ất quý nhân", "", "Thiên Ất quý nhân", "Cô Thần, Kim Dư, Quốc Ấn, Vong Thần"]],
  ["Đinh Dậu, Nhâm Dần, Mậu Tý, Bính Thìn", "Tử, Trường sinh, Thai, Quan đới", "Ngọ Mùi", "Quý Tỵ", "Tân Hợi",
    ["Thiên Đức, Thiên Ất quý nhân, Thái Cực quý nhân, Văn Xương, Đào Hoa", "Dịch Mã, Kiếp Sát, Quốc Ấn", "Thiên Hỷ", "Hoa Cái, Hồng Diễm, Nguyệt Đức, Thái Cực quý nhân"]],
  ["Bính Ngọ, Quý Tỵ, Ất Dậu, Nhâm Ngọ", "Trường sinh, Mộc dục, Tuyệt, Trường sinh", "Ngọ Mùi", "Giáp Thân", "Giáp Ngọ",
    ["Hồng Diễm, Thái Cực quý nhân, Văn Xương, Đào Hoa", "Kim Dư, Vong Thần", "Hồng Loan, Thiên Ất quý nhân, Thái Cực quý nhân", "Hồng Diễm, Thái Cực quý nhân, Tướng Tinh, Văn Xương, Đào Hoa"]],
  ["Ất Mão, Quý Mùi, Nhâm Ngọ, Mậu Thân", "Tử, Dưỡng, Thai, Trường sinh", "Thân Dậu", "Giáp Tuất", "Mậu Dần",
    ["Thiên Ất quý nhân, Đào Hoa", "Hoa Cái, Quốc Ấn", "Thiên Hỷ, Thiên Y, Thái Cực quý nhân, Văn Xương", "Dịch Mã, Kiếp Sát, Thiên Ất quý nhân, Thái Cực quý nhân"]],
  ["Mậu Tý, Tân Dậu, Bính Thìn, Mậu Tuất", "Thai, Tử, Quan đới, Mộ", "Tý Sửu", "Nhâm Tý", "Nhâm Tuất",
    ["Tướng Tinh", "Thiên Hỷ, Thiên Ất quý nhân, Thái Cực quý nhân, Đào Hoa", "Hoa Cái, Thái Cực quý nhân", "Quả Tú, Thái Cực quý nhân"]],
  ["Giáp Thân, Giáp Tuất, Canh Dần, Bính Tý", "Lâm quan, Suy, Tuyệt, Tử", "Ngọ Mùi", "Ất Sửu", "Tân Mùi",
    ["Dịch Mã, Lộc thần", "Hoa Cái, Hồng Diễm, Kim Dư, Quốc Ấn", "Dịch Mã, Thái Cực quý nhân", "Nguyệt Đức, Thiên Đức, Thái Cực quý nhân, Tướng Tinh"]],
];
const doc = (s) => s.split(", ").map((t) => { const [c, h] = t.split(" "); return { can: B.CAN.indexOf(c), chi: B.CHI.indexOf(h) }; });

test("Bát Tự mở rộng: khớp 12 lá số mẫu của hai thư viện độc lập", () => {
  for (const [tru4, ts, khong, thai, menh, sao] of MAU) {
    const tru = doc(tru4);
    assert.equal(tru.map((t) => B.truongSinh(tru[2].can, t.chi)).join(", "), ts, tru4);
    assert.equal(B.tuanKhong(tru[2].can, tru[2].chi).map((c) => B.CHI[c]).join(" "), khong, tru4);
    assert.equal(B.ten(B.thaiNguyen(tru[1])), thai, tru4);
    assert.equal(B.ten(B.menhCung(tru[0], tru[1], tru[3])), menh, tru4);
    B.saoTrongTru(tru).forEach((ds, i) => assert.equal(ds.filter((x) => x !== "Dương Nhận").sort((a, b) => (a < b ? -1 : 1)).join(", "), sao[i], `${tru4} trụ ${i}`));
  }
});

test("thập thần: khớp bộ máy ở cả can lộ và can tàng; can tàng giống can ngày là Tỷ Kiên, không gọi là Nhật chủ", () => {
  for (let y = 1980; y < 2000; y++) for (const h of [0, 8, 16]) {
    const b = api.generateChart({ name: "", gender: 1, day: 5 + (y % 20), month: 1 + (y % 12), year: y, hour: h, minute: 30, annual_year: 2026 }).chart.bazi;
    const ngay = b.pillars[2].stem_id;
    b.pillars.forEach((p, i) => {
      if (i !== 2) assert.equal(p.ten_god, B.thapThan(ngay, p.stem_id));
      for (const t of p.hidden_stems) { assert.equal(t.ten_god, B.thapThan(ngay, t.stem_id)); assert.notEqual(t.ten_god, "Nhật chủ"); }
    });
    assert.ok(!("Nhật chủ" in b.ten_god_distribution));
    for (const k of Object.keys(b.ten_god_distribution)) assert.ok(B.THAP_THAN[k], k);
  }
});

test("hợp xung hình hại: các quan hệ kinh điển đều nhận ra, có tên trụ và hành", () => {
  const q = (s) => B.quanHe(doc(s)).map((x) => `${x.loai} ${x.chu}${x.hanh ? ` ${x.hanh}` : ""}`);
  assert.deepEqual(q("Giáp Tý, Kỷ Sửu, Bính Thân, Bính Thìn").sort(), ["Can hợp Giáp Kỷ Thổ", "Lục hợp Tý Sửu Thổ", "Phá Sửu Thìn", "Tam hợp Thân Tý Thìn Thủy"].sort());
  assert.ok(q("Canh Dần, Giáp Thân, Tân Hợi, Ất Mùi").includes("Lục xung Dần Thân"));
  assert.ok(q("Canh Dần, Giáp Thân, Tân Hợi, Ất Mùi").includes("Can xung Canh Giáp"));
  assert.ok(q("Giáp Dần, Mậu Thìn, Ất Mão, Bính Tý").includes("Tam hội Dần Mão Thìn Mộc"));
  assert.ok(q("Canh Thìn, Canh Thìn, Giáp Ngọ, Canh Ngọ").includes("Tự hình Ngọ Ngọ"));
  assert.equal(B.tamKy(doc("Ất Sửu, Bính Tuất, Đinh Mão, Canh Tý")), "Ất, Bính, Đinh");
  assert.equal(B.tamKy(doc("Ất Sửu, Bính Tuất, Mậu Tý, Đinh Tỵ")), "");
});

test("moRong: chạy với lá số của bộ máy, đủ 4 trụ và 10 năm, mọi tên sao và quan hệ đều có lời giải", () => {
  const c = api.generateChart({ name: "", gender: 1, day: 15, month: 5, year: 1990, hour: 8, minute: 30, annual_year: 2026 }).chart;
  const r = B.moRong(c.bazi, 2026);
  assert.deepEqual(r.tru.map((t) => t.text), c.bazi.pillars.map((p) => p.text));
  assert.equal(r.muoiNam.length, 10); assert.equal(r.namXem.text, "Bính Ngọ"); assert.equal(r.namXem.thapThan, "Thất Sát");
  for (const t of [...r.tru, ...r.muoiNam]) { assert.ok(B.TS_Y[t.truongSinh]); for (const s of t.sao) assert.ok(B.SAO_Y[s], s); }
  assert.equal(B.moRong(null, 2026), null); assert.equal(B.moRong({ pillars: [] }, 2026), null);
});
