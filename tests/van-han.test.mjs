import assert from "node:assert/strict";
import { test } from "node:test";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const V = require("../van-han.js");

// Sao và hạn năm 2026, đối chiếu bảng ngaydep.com (năm sinh → nam sao, nam hạn, nữ sao, nữ hạn).
test("sao Cửu diệu và Bát hạn năm 2026", () => {
  const rows = [
    [1945, "La Hầu", "Tam Kheo", "Kế Đô", "Thiên Tinh"],
    [1948, "Kế Đô", "Diêm Vương", "Thái Dương", "Thiên La"],
    [1949, "Vân Hớn", "Địa Võng", "La Hầu", "Địa Võng"],
    [1960, "Thái Bạch", "Toán Tận", "Thái Âm", "Huỳnh Tuyền"],
    [1974, "Thái Âm", "Diêm Vương", "Thái Bạch", "Thiên La"],
    [1985, "Vân Hớn", "Thiên La", "La Hầu", "Diêm Vương"],
    [1986, "Thái Dương", "Toán Tận", "Thổ Tú", "Huỳnh Tuyền"],
    [1990, "La Hầu", "Tam Kheo", "Kế Đô", "Thiên Tinh"],
    [1997, "Thủy Diệu", "Ngũ Mộ", "Mộc Đức", "Ngũ Mộ"],
    [2000, "Mộc Đức", "Huỳnh Tuyền", "Thủy Diệu", "Toán Tận"],
    [2007, "Thổ Tú", "Tam Kheo", "Vân Hớn", "Thiên Tinh"],
  ];
  for (const [y, ns, nh, fs, fh] of rows) {
    const a = V.vanHanNam(y, 1, 2026), b = V.vanHanNam(y, -1, 2026);
    assert.deepEqual([a.sao.ten, a.han.ten, b.sao.ten, b.han.ten], [ns, nh, fs, fh], `sinh ${y}`);
  }
});

test("tuổi tròn chục giữ hạn của tuổi trước", () => {
  for (const t of [20, 30, 40, 50, 60, 70, 80, 90]) {
    assert.equal(V.batHan(t, 1).ten, V.batHan(t - 1, 1).ten, `nam ${t}`);
    assert.equal(V.batHan(t, -1).ten, V.batHan(t - 1, -1).ten, `nữ ${t}`);
  }
});

test("Tam tai, Kim lâu, Hoang ốc", () => {
  // Tuổi Ngọ (Dần Ngọ Tuất) gặp Tam tai các năm Thân, Dậu, Tuất.
  assert.deepEqual(V.tamTai(1990, 2028), { pham: true, namThu: 1, cacNam: ["Thân", "Dậu", "Tuất"] });
  assert.equal(V.tamTai(1990, 2026).pham, false);
  // Kim lâu: tuổi mụ chia 9 dư 1, 3, 6, 8.
  assert.deepEqual([12, 15, 17, 19, 21, 37].map((t) => V.kimLau(t).pham), [true, true, true, true, true, true]);
  assert.deepEqual([18, 20, 22, 25].map((t) => V.kimLau(t).pham), [false, false, false, false]);
  // Hoang ốc: 10 Nhất Cát, 15 Lục Hoang Ốc, 20 Nhì Nghi, 30 Tam Địa Sát, 33 Lục Hoang Ốc, 70 Nhất Cát.
  assert.deepEqual([10, 15, 20, 30, 33, 70].map((t) => V.hoangOc(t).ten),
    ["Nhất Cát", "Lục Hoang Ốc", "Nhì Nghi", "Tam Địa Sát", "Lục Hoang Ốc", "Nhất Cát"]);
});

test("nạp âm và Đẩu quân", () => {
  assert.equal(V.napAm(1984).ten, "Hải Trung Kim");
  assert.equal(V.napAm(1990).ten, "Lộ Bàng Thổ");
  assert.equal(V.napAm(2026).ten, "Thiên Hà Thủy");
  // Năm Ngọ (7), sinh tháng 3 giờ Thìn (5): 7 − 2 + 4 = 9 (Thân).
  const dq = V.dauQuan(7, 3, 5);
  assert.equal(dq.start, 9);
  assert.equal(dq.thang[11].branch, 8);
});

test("tuổi hợp vợ chồng và làm ăn", () => {
  // Giáp Tý 1984 nam – Kỷ Sửu 1985... dùng Ất Sửu 1985 nữ: Tý Sửu lục hợp, Giáp Ất bình hòa.
  const r = V.xemTuoi({ year: 1984, gender: 1 }, { year: 1985, gender: -1 }, "vo_chong");
  assert.equal(r.items.length, 5);
  assert.equal(r.items[2].ket, "Lục hợp");
  assert.equal(r.items[1].ket, "Bình hòa");
  // Giáp Tý – Canh Ngọ: can xung, chi lục xung.
  const x = V.xemTuoi({ year: 1984, gender: 1 }, { year: 1990, gender: 1 }, "lam_an");
  assert.equal(x.items.length, 3);
  assert.equal(x.items[1].ket, "Tương xung");
  assert.equal(x.items[2].ket, "Lục xung");
  // Giáp – Kỷ hợp; Dần – Ngọ tam hợp.
  assert.equal(V.soCan(0, 5).ket, "Tương hợp");
  assert.equal(V.soChi(2, 6).ket, "Tam hợp");
});

test("làm nhà, mượn tuổi, màu số tên", () => {
  // Sinh 1990, năm 2026: tuổi mụ 37, Kim lâu thân → không nên tự đứng tên.
  const r = V.xemLamNha(1990, 2026);
  assert.equal(r.tuoi, 37);
  assert.equal(r.kimLau.pham, true);
  assert.equal(r.tot, false);
  const muon = V.muonTuoi(2026);
  assert.ok(muon.length > 0);
  for (const m of muon) assert.equal(V.xemLamNha(m.birthYear, 2026).tot, true);
  const ms = V.mauSoHop("Thổ");
  assert.equal(ms.hanhSinh, "Hỏa");
  assert.equal(ms.hanhKhac, "Mộc");
  assert.deepEqual(ms.soHop, [5, 0, 2, 7]);
  const ten = V.phanHanhTen("Nguyễn Minh Lâm");
  assert.deepEqual(ten.map((t) => t.hanh), [null, "Hỏa", "Mộc"]);
});

test("phạm Thái Tuế năm 2026 Bính Ngọ theo chi tuổi", () => {
  const V2 = require("../van-han.js");
  assert.deepEqual(V2.thaiTue(1990, 2026).loai, ["Trực Thái Tuế (năm tuổi)", "Hình Thái Tuế"]);
  assert.deepEqual(V2.thaiTue(1984, 2026).loai, ["Xung Thái Tuế"]);
  assert.deepEqual(V2.thaiTue(1987, 2026).loai, ["Phá Thái Tuế"]);
  assert.deepEqual(V2.thaiTue(1985, 2026).loai, ["Hại Thái Tuế"]);
  assert.equal(V2.thaiTue(1988, 2026).pham, false);
  assert.equal(V2.vanHanNam(1984, 1, 2026).thaiTue.pham, true);
});

test("cúng sao giải hạn: đủ 9 sao, ngày trong tháng âm, kèm theo sao chiếu mệnh", () => {
  const V2 = require("../van-han.js");
  assert.equal(Object.keys(V2.CUNG_SAO).length, 9);
  for (const ten of Object.keys(V2.CUU_DIEU)) {
    const c = V2.CUNG_SAO[ten];
    assert.ok(c && c.ngay >= 1 && c.ngay <= 30 && c.den > 0 && c.vi.includes("Tinh Quân"), ten);
  }
  const s = V2.saoCuuDieu(37, 1);
  assert.equal(s.ten, "La Hầu");
  assert.equal(s.cung.ngay, 8);
  assert.equal(s.cung.den, 9);
});

test("tam nguyên cửu vận", () => {
  assert.deepEqual(V.tamNguyen(2026), { nguyen: "Hạ nguyên", van: 9, tu: 2024, den: 2043, sao: "Cửu Tử (Hỏa, quẻ Ly)" });
  assert.equal(V.tamNguyen(2023).van, 8);
  assert.equal(V.tamNguyen(1864).nguyen, "Thượng nguyên");
  assert.equal(V.tamNguyen(2044).van, 1);
  assert.equal(V.tamNguyen(2044).nguyen, "Thượng nguyên");
});

test("lưu nhật đếm thuận từ cung lưu nguyệt", () => {
  const dq = V.dauQuan(7, 3, 5); // năm Ngọ, sinh tháng 3, giờ Thìn
  const a = V.luuNhat(3, 5, { year: 2026, month: 4, day: 1 });
  assert.equal(a.thangBranch, dq.thang[3].branch);
  assert.equal(a.branch, a.thangBranch);
  assert.equal(V.luuNhat(3, 5, { year: 2026, month: 4, day: 13 }).branch, a.branch);
  assert.equal(V.luuNhat(3, 5, { year: 2026, month: 4, day: 2 }).branch, (a.branch % 12) + 1);
});
