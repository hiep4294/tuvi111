// Dữ liệu luận giải: đủ nghĩa cho mọi sao bộ máy an ra, đủ 14 chính tinh × 12 cung, cách cục, thông tin mở rộng của lá số.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const api = require("../engine-js/web-api.js");
const Y = require("../knowledge/y-nghia-sao.js");
const L = require("../knowledge/luan-cung.js");
const C = require("../cach-cuc.js");
const M = require("../la-so-mo-rong.js");
const V = require("../van-han.js");

const lap = (gender, year, month, day, hour, namXem = 2026) => api.generateChart({ name: "", gender, day, month, year, hour, minute: 30, annual_year: namXem }).chart;
// 384 lá số rải đều năm, tháng, giờ, giới tính, năm xem.
const MAU = [];
for (let y = 1980; y < 1996; y++) for (let h = 0; h < 24; h += 2) for (const g of [1, -1]) MAU.push(lap(g, y, 1 + ((y + h) % 12), 1 + ((y * 7 + h * 3) % 28), h, 2020 + (h / 2)));
// Từ tiếng Anh hay bị lẫn vào câu tiếng Việt.
const TIENG_ANH = /\b(the|and|node|modifier|baseline|score|check|rule|fact|warning|support|pressure)\b/i;

test("ý nghĩa sao: mọi sao trên lá số (kể cả sao lưu) đều tra được, hành của chính tinh khớp bộ máy", () => {
  const thieu = new Set(), gap = new Set();
  for (const c of MAU) for (const p of c.palaces) for (const s of [...p.stars, ...p.annual_stars]) {
    const o = Y.tim(s.saoTen); gap.add(s.saoTen);
    if (!o) { thieu.add(s.saoTen); continue; }
    if (o.nhom === "chinh") assert.equal(o.hanh, s.element_name, s.saoTen);
    if (s.nature === "main") assert.equal(o.nhom, "chinh", s.saoTen);
    if (s.nature === "trang_sinh") assert.equal(o.nhom, "ts", s.saoTen);
    if (s.saoDacTinh) assert.ok(Y.DO_SANG[s.saoDacTinh], s.saoDacTinh);
  }
  assert.deepEqual([...thieu], []);
  assert.equal(gap.size, 122); // 109 sao gốc và 13 sao lưu
  assert.equal(Y.tatCa().length, 109);
});

test("ý nghĩa sao: câu đủ chữ, không lẫn tiếng Anh; tìm kiếm không dấu và tên gọi khác", () => {
  for (const o of Y.tatCa()) {
    assert.ok(Y.NHOM[o.nhom], o.ten);
    for (const k of o.nhom === "chinh" ? ["biet", "hanh", "y", "sang", "toi", "hop", "xem"] : ["y", "xem"]) { assert.ok(o[k].length > 2, `${o.ten} ${k}`); assert.doesNotMatch(o[k], TIENG_ANH); }
  }
  assert.equal(Y.tim("Thiên Diêu").ten, "Thiên riêu");
  assert.equal(Y.tim("L.Hóa kỵ").goc, "Hóa kỵ"); assert.equal(Y.tim("Lưu hà").ten, "Lưu hà");
  assert.notEqual(Y.tim("Quan phủ").y, Y.tim("Quan phù").y);
  assert.equal(Y.goiY("tham lang")[0].ten, "Tham lang"); assert.equal(Y.goiY("DAO HOA")[0].ten, "Đào hoa");
  assert.equal(Y.tim("không có sao này"), null);
});

test("hai sao Quan phủ (vòng Lộc Tồn) và Quan phù (vòng Thái Tuế) có tên riêng, mỗi lá số đúng một sao", () => {
  for (const c of MAU) {
    const ds = c.palaces.flatMap((p) => p.stars).map((s) => s.saoTen);
    assert.equal(ds.filter((x) => x === "Quan phủ").length, 1); assert.equal(ds.filter((x) => x === "Quan phù").length, 1);
    assert.equal(new Set(ds).size, ds.length, "không còn hai sao trùng tên trong một lá số");
  }
});

test("luận cung: đủ 14 chính tinh × 12 cung, Tứ Hóa × 12, cung trống, Tuần Triệt, đại hạn, các cặp sao", () => {
  const chinh = Y.tatCa().filter((o) => o.nhom === "chinh").map((o) => o.ten), doan = new Set();
  for (const s of chinh) for (const c of L.CUNG) { const t = L.chinhTinh(s, c); assert.ok(t.length > 30, `${s} ${c}`); assert.doesNotMatch(t, TIENG_ANH); doan.add(t); }
  assert.equal(doan.size, 168, "168 đoạn không trùng nhau");
  for (const c of L.CUNG) {
    for (const h of ["Hóa lộc", "Hóa quyền", "Hóa khoa", "Hóa kỵ"]) assert.ok(L.tuHoa(h, c), `${h} ${c}`);
    for (const f of ["voChinhDieu", "tuanTriet", "daiHan", "yCung"]) assert.ok(L[f](c), `${f} ${c}`);
  }
  for (const [ten, cap] of Object.entries(L.CAP)) { assert.equal(cap.cung.length, 12, ten); for (const s of cap.sao) assert.ok(Y.tim(s), s); }
  // Tên cung của bộ máy viết hoa khác nhau (Tật Ách, Tài Bạch) vẫn tra được.
  for (const p of MAU[0].palaces) { assert.ok(L.yCung(p.palace_name), p.palace_name); assert.ok(L.CUNG.includes(L.tenCung(p.palace_name))); }
  for (const c of MAU) { const than = c.palaces.find((p) => p.is_body); assert.ok(L.thanCu(than.palace_name), than.palace_name); }
});

test("luận cung: đúng 24 cặp chính tinh đồng cung mà bộ máy có thể an ra, cặp nào cũng có lời", () => {
  const gap = new Set();
  for (const c of MAU) for (const p of c.palaces) {
    const m = p.stars.filter((s) => s.nature === "main").map((s) => s.saoTen);
    assert.ok(m.length <= 2);
    if (m.length === 2) { const d = L.dongCung(m); assert.ok(d, m.join(" ")); gap.add(d.ten); } else assert.equal(L.dongCung(m), null);
  }
  assert.equal(gap.size, 24); assert.equal(L.DONG_CUNG.length, 24);
});

test("cách cục: tên và lời không trùng, lý do nêu đúng vị trí sao thật trên lá số", () => {
  assert.equal(new Set(C.DANH_SACH.map((x) => x.ma)).size, C.DANH_SACH.length);
  for (const x of C.DANH_SACH) { assert.ok(["tot", "xau", "tuy"].includes(x.loai)); assert.ok(x.y.length > 20); assert.doesNotMatch(x.y, TIENG_ANH); }
  let tong = 0;
  for (const c of MAU) {
    const cho = new Map(); for (const p of c.palaces) for (const s of p.stars) cho.set(s.saoTen.toLowerCase(), p.branch_name);
    const ds = C.timCachCuc(c); tong += ds.length;
    assert.equal(new Set(ds.map((x) => x.ma)).size, ds.length);
    for (const x of ds) for (const [, sao, chi] of x.vi.matchAll(/(?:^|, )([^,()]+?) ở (Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi)/g)) if (cho.has(sao.toLowerCase())) assert.equal(cho.get(sao.toLowerCase()), chi, `${x.ten}: ${x.vi}`);
  }
  assert.ok(tong / MAU.length > 2);
});

test("cách cục: kiểm bằng công thức viết lại độc lập (Sát Phá Tham, Tử Phủ Vũ Tướng, vô chính diệu, Tam Hóa, Lộc Mã)", () => {
  for (const c of MAU) {
    const menh = c.heaven.menh_branch, o = (t) => c.palaces.find((p) => p.stars.some((s) => s.saoTen === t)).branch_id;
    const chieu = (t) => [0, 4, 6, 8].includes((o(t) - menh + 12) % 12), co = new Set(C.timCachCuc(c).filter((x) => x.cung === "Mệnh").map((x) => x.ma));
    assert.equal(co.has("sat-pha-tham"), ["Thất sát", "Phá quân", "Tham lang"].some((t) => o(t) === menh));
    assert.equal(co.has("tu-phu-vu-tuong"), ["Tử vi", "Thiên phủ", "Vũ khúc", "Thiên tướng"].every(chieu));
    assert.equal(co.has("tam-hoa"), ["Hóa lộc", "Hóa quyền", "Hóa khoa"].every(chieu));
    assert.equal(co.has("vo-chinh-dieu") || co.has("tam-khong"), !c.palaces.find((p) => p.branch_id === menh).stars.some((s) => s.nature === "main"));
    const ma = c.palaces.find((p) => p.branch_id === o("Thiên mã"));
    assert.equal(co.has("loc-ma"), chieu("Thiên mã") && (chieu("Hóa lộc") || chieu("Lộc tồn")) && !ma.has_tuan && !ma.has_triet);
  }
  assert.deepEqual(C.timCachCuc(null), []);
});

test("mở rộng lá số: can cung, lai nhân, cân lượng khớp lá số TraCuuTuVi", () => {
  // Lá số tham chiếu (ngày sinh giả): Canh Ngọ, can cung Mậu Dần, Kỷ Mão, Canh Thìn … Đinh Hợi, Mậu Tý, Kỷ Sửu; Lai nhân ở Điền trạch.
  const c = lap(-1, 1990, 5, 15, 8), r = M.moRong(c);
  assert.equal([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2].map((b) => r.canCung[b]).join(" "), "Mậu Kỷ Canh Tân Nhâm Quý Giáp Ất Bính Đinh Mậu Kỷ");
  assert.equal(r.laiNhan.cung, "Điền trạch"); assert.equal(r.napAm.ten, "Lộ Bàng Thổ"); assert.equal(r.napAm.y, "đất ven đường");
  assert.deepEqual(M.thangTheoTieuHan(c, 2026).thang, [6, 7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5]); // tháng Giêng ở Tỵ
  // [năm, tháng, ngày, giờ, chỉ]: tổng cân lượng đọc trên trang tham chiếu.
  for (const [y, m, d, h, t] of [[1990, 5, 15, 8, 37], [1991, 8, 20, 0, 42], [1991, 8, 20, 2, 32], [1990, 5, 15, 10, 44], [2009, 6, 15, 8, 30], [1983, 6, 15, 8, 37]]) { const k = M.canLuong(lap(1, y, m, d, h)); assert.equal(k.tong, t, `${y}`); assert.equal(k.khac, null); }
  // Ba chỗ bảng của trang đó ghi khác: hiện cả hai kết quả.
  for (const [y, m, d, t, khac] of [[1994, 6, 15, 37, 27], [1973, 6, 15, 31, 29], [1990, 11, 25, 34, 44]]) { const k = M.canLuong(lap(1, y, m, d, 8)); assert.equal(k.tong, t); assert.equal(k.khac.tong, khac); }
});

test("mở rộng lá số: mọi lá số đều có đủ thông tin, cân lượng trong 2,1–7,1; đại hạn liền nhau và có đúng một hạn đang đi", () => {
  for (const t of V.NAP_AM) assert.ok(M.nghiaNapAm(t), t);
  for (const c of MAU) {
    const r = M.moRong(c);
    assert.ok(r.laiNhan && r.napAm.y && r.cucMenh.y && r.thuanLy.y && r.thaiTueMenh, JSON.stringify(c.heaven).slice(0, 80));
    assert.ok(r.canLuong.tong >= 21 && r.canLuong.tong <= 71 && r.canLuong.y);
    const d = M.daiHan(c, c.heaven.annual_year);
    assert.equal(d.length, 12); assert.equal(d[0].cung, "Mệnh");
    d.forEach((x, i) => { if (i) assert.equal(x.tu, d[i - 1].den + 1); assert.equal(x.denNam - x.tuNam, 9); });
    assert.equal(d.filter((x) => x.dangO).length, 1);
    const th = M.thangTheoTieuHan(c, c.heaven.annual_year); assert.equal(new Set(th.thang).size, 12);
  }
});
