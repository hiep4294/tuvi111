// Kinh Dịch: đủ lời 384 hào, nạp giáp theo Kinh Phòng, lệ đọc hào động, xem gọn theo dụng thần.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
require("../sao-ngay.js"); require("../lich-ngay-tot.js");
const H = require("../kinh-dich-hao.js"), K = require("../kinh-dich.js");
const TIENG_ANH = /\b(the|and|line|moving|check|score|rule|undefined|null)\b|\[object/i;
const que = (so) => { const x = K.QUE[so - 1]; return K.fromTrigrams(x[2], x[3]); };
const theoTen = (ten) => que(K.QUE.find((x) => x[1] === ten)[0]);
const NGAY = { canNgay: 3, chiNgay: 9, chiThang: 11 }; // ngày Đinh Dậu, tháng Hợi

test("đủ 384 hào, Dụng cửu, Dụng lục và gợi ý ba việc cho 64 quẻ", () => {
  assert.equal(H.HAO.length, 64); assert.equal(H.HAO.flat().length, 386); assert.equal(H.VIEC.length, 64);
  H.HAO.forEach((q, i) => assert.equal(q.length, i < 2 ? 7 : 6, `quẻ ${i + 1}`));
  for (let so = 1; so <= 64; so++) {
    const h = que(so);
    H.HAO[so - 1].forEach((_, i) => {
      const l = H.loiHao(so, i + 1, h.lines[i]);
      assert.ok(l.han.length > 5 && l.y.length > 12 && l.y.length < 230, `${so}.${i + 1}`);
      assert.doesNotMatch(l.y + l.han, TIENG_ANH); assert.match(l.y, /[.)]$/, `${so}.${i + 1} phải trọn câu`); assert.match(l.han, /\.$/);
    });
    const v = H.viec(so); for (const k of ["congViec", "tienBac", "tinhCam"]) assert.ok(v[k].length > 8, `${so} ${k}`);
  }
  assert.deepEqual([H.loiHao(1, 1, 1).ten, H.loiHao(1, 7).ten, H.loiHao(2, 2, 0).ten, H.loiHao(2, 6, 0).ten, H.loiHao(2, 7).ten], ["Sơ cửu", "Dụng cửu", "Lục nhị", "Thượng lục", "Dụng lục"]);
  assert.equal(H.loiHao(1, 1, 1).han, "Tiềm long, vật dụng."); assert.match(H.loiHao(47, 3, 0).han, /^Khốn vu thạch/); assert.equal(H.loiHao(3, 7), null); assert.equal(H.loiHao(65, 1), null);
});

test("64 quẻ chia đúng 8 cung, đúng Thế và Ứng", () => {
  const BANG = { Càn: "Càn Cấu Độn Bĩ Quan Bác Tấn Đại_Hữu", Khảm: "Khảm Tiết Truân Ký_Tế Cách Phong Minh_Di Sư", Cấn: "Cấn Bí Đại_Súc Tổn Khuê Lý Trung_Phu Tiệm", Chấn: "Chấn Dự Giải Hằng Thăng Tỉnh Đại_Quá Tùy",
    Tốn: "Tốn Tiểu_Súc Gia_Nhân Ích Vô_Vọng Phệ_Hạp Di Cổ", Ly: "Ly Lữ Đỉnh Vị_Tế Mông Hoán Tụng Đồng_Nhân", Khôn: "Khôn Phục Lâm Thái Đại_Tráng Quải Nhu Tỷ", Đoài: "Đoài Khốn Tụy Hàm Kiển Khiêm Tiểu_Quá Quy_Muội" };
  for (const [cung, ds] of Object.entries(BANG)) ds.split(" ").forEach((t, i) => {
    const h = theoTen(t.replace("_", " ")), n = K.napGiap(K.build(h.lines, []), NGAY);
    assert.equal(n.cung, cung, t); assert.equal(n.the, [6, 1, 2, 3, 4, 5, 4, 3][i], t); assert.equal(Math.abs(n.the - n.ung), 3);
    assert.equal(n.doi, ["Bát thuần", "Đời 1", "Đời 2", "Đời 3", "Đời 4", "Đời 5", "Du hồn", "Quy hồn"][i]);
  });
});

test("nạp giáp: chi, lục thân, lục thú, tuần không, phục thần, hào biến", () => {
  const goc = (ten) => K.napGiap(K.build(theoTen(ten).lines, []), NGAY).hao.map((x) => `${x.can} ${K.CHI[x.chi]}`).join(", ");
  assert.equal(goc("Càn"), "Giáp Tý, Giáp Dần, Giáp Thìn, Nhâm Ngọ, Nhâm Thân, Nhâm Tuất"); assert.equal(goc("Khôn"), "Ất Mùi, Ất Tỵ, Ất Mão, Quý Sửu, Quý Hợi, Quý Dậu");
  assert.equal(goc("Chấn"), "Canh Tý, Canh Dần, Canh Thìn, Canh Ngọ, Canh Thân, Canh Tuất"); assert.equal(goc("Tốn"), "Tân Sửu, Tân Hợi, Tân Dậu, Tân Mùi, Tân Tỵ, Tân Mão");
  assert.equal(goc("Khảm"), "Mậu Dần, Mậu Thìn, Mậu Ngọ, Mậu Thân, Mậu Tuất, Mậu Tý"); assert.equal(goc("Ly"), "Kỷ Mão, Kỷ Sửu, Kỷ Hợi, Kỷ Dậu, Kỷ Mùi, Kỷ Tỵ");
  assert.equal(goc("Cấn"), "Bính Thìn, Bính Ngọ, Bính Thân, Bính Tuất, Bính Tý, Bính Dần"); assert.equal(goc("Đoài"), "Đinh Tỵ, Đinh Mão, Đinh Sửu, Đinh Hợi, Đinh Dậu, Đinh Mùi");
  // Ký Tế động hào 1 và 4, ngày Đinh Dậu tháng Hợi.
  const r = K.gieoDongXu([9, 8, 7, 6, 7, 8]), n = K.napGiap(r, NGAY);
  assert.equal(`${r.chu.ten} → ${r.bien.ten}`, "Ký Tế → Hàm"); assert.equal(n.khong.map((c) => K.CHI[c]).join(" "), "Thìn Tỵ");
  assert.equal(n.hao.map((x) => `${K.CHI[x.chi]} ${x.than} ${x.thu}`).join("; "), "Mão Tử tôn Chu Tước; Sửu Quan quỷ Câu Trần; Hợi Huynh đệ Đằng Xà; Thân Phụ mẫu Bạch Hổ; Tuất Quan quỷ Huyền Vũ; Tý Huynh đệ Thanh Long");
  assert.deepEqual(n.hao.filter((x) => x.phuc).map((x) => `${x.hao} ${x.phuc.than} ${K.CHI[x.phuc.chi]}`), ["3 Thê tài Ngọ"]);
  assert.deepEqual(n.hao.filter((x) => x.bien).map((x) => `${x.hao} ${K.CHI[x.bien.chi]} ${x.bien.than}`), ["1 Thìn Quan quỷ", "4 Hợi Huynh đệ"]);
  const TK = { "Giáp Tý": "Tuất Hợi", "Quý Dậu": "Tuất Hợi", "Giáp Tuất": "Thân Dậu", "Giáp Thân": "Ngọ Mùi", "Giáp Ngọ": "Thìn Tỵ", "Giáp Thìn": "Dần Mão", "Giáp Dần": "Tý Sửu", "Quý Hợi": "Tý Sửu" };
  for (const [ng, k] of Object.entries(TK)) { const [c, d] = ng.split(" "); assert.equal(K.tuanKhong(K.CAN.indexOf(c), K.CHI.indexOf(d)).map((x) => K.CHI[x]).join(" "), k, ng); }
});

test("lệ đọc hào động: từ 0 đến 6 hào", () => {
  const doc = (so, dong) => K.loiCanDoc(K.build(que(so).lines, dong)).muc.map((m) => `${m.que} ${m.so}.${m.hao}`).join(", ");
  assert.equal(doc(3, []), ""); assert.equal(doc(3, [4]), "Quẻ chủ 3.4"); assert.equal(doc(3, [2, 5]), "Quẻ chủ 3.5, Quẻ chủ 3.2"); assert.equal(doc(3, [1, 2, 3]), "");
  assert.equal(doc(1, [1, 2, 3, 4]), "Quẻ biến 20.5, Quẻ biến 20.6"); assert.equal(doc(1, [1, 2, 3, 4, 5]), "Quẻ biến 23.6"); assert.equal(doc(3, [1, 2, 3, 4, 5, 6]), "");
  assert.equal(doc(1, [1, 2, 3, 4, 5, 6]), "Quẻ chủ 1.7"); assert.equal(doc(2, [1, 2, 3, 4, 5, 6]), "Quẻ chủ 2.7");
});

test("xem theo việc: quẻ nào, ngày nào cũng ra kết luận; đủ tháng và ngày nâng thì thuận, bị khắc thì khó", () => {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; const dem = {};
  for (let i = 0; i < 1500; i++) {
    const r = K.gieoDongXu(null, rnd), can = Math.floor(rnd() * 10), chi = (can + 2 * Math.floor(rnd() * 6)) % 12, n = K.napGiap(r, { canNgay: can, chiNgay: chi, chiThang: Math.floor(rnd() * 12) });
    for (const t of K.LUC_THAN) assert.ok(n.hao.some((x) => x.than === t || x.phuc?.than === t), "lục thân nào cũng hiện hoặc ẩn");
    for (const h of Object.keys(K.HOI)) { const x = K.xemViec(n, h); assert.ok(x.ly.length >= 2 && x.hao >= 1 && x.hao <= 6); assert.doesNotMatch(x.ket + x.ly.join(), TIENG_ANH); dem[x.muc] = (dem[x.muc] || 0) + 1; if (K.HOI[h][1]) assert.equal(x.than, K.HOI[h][1]); }
  }
  for (const m of [-1, 0, 1, 2]) assert.ok(dem[m] > 1500, `mức ${m}: ${dem[m]}`);
  const kham = K.build(theoTen("Khảm").lines, []); // hào Thế là Tý Thủy
  assert.equal(K.xemViec(K.napGiap(kham, { canNgay: 6, chiNgay: 8, chiThang: 0 }), "minh").muc, 2); assert.equal(K.xemViec(K.napGiap(kham, { canNgay: 0, chiNgay: 10, chiThang: 7 }), "minh").muc, -1);
  assert.equal(K.xemViec(K.napGiap(kham, null), "minh"), null);
});

test("thời điểm lập quẻ: từ 23:00 sang ngày hôm sau, tháng theo tiết khí", () => {
  const a = K.ngayGio(new Date(2026, 11, 24, 23, 5)), b = K.ngayGio(new Date(2026, 11, 25, 0, 5));
  assert.deepEqual(a, b); assert.equal(a.hourChi, 0); assert.notDeepEqual(K.ngayGio(new Date(2026, 11, 24, 22, 55)).lunar, a.lunar);
  assert.equal(K.CHI[K.ngayGio(new Date(2026, 1, 2, 9)).chiThang], "Sửu"); assert.equal(K.CHI[K.ngayGio(new Date(2026, 1, 6, 9)).chiThang], "Dần");
  assert.equal(K.CHI[K.ngayGio(new Date(2026, 10, 19, 9)).chiThang], "Hợi");
});
