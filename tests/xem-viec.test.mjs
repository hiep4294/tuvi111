import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const X = require("../xem-viec.js");
const V = require("../van-han.js");
const L = require("../lich-ngay-tot.js");
const mau = { sinh: 1990, gioi: 1, nam: 2027, homNay: L.jdFromDate(1, 1, 2027) };
const xem = (viec, opts = {}) => X.xem({ ...mau, viec, ...opts });
const tet = y => L.jdFromDate(...L.lunarToSolar(1, 1, y, false));
const cam = /undefined|NaN|không nên chung sống|đuổi việc|sa thải|tai nạn|tang tóc|bệnh tật|mắc bệnh|chết chóc|đại họa|tai họa|giải hạn|vật phẩm|đồ cúng|chắc chắn|đầu tư vào/i;

test("23 việc, mỗi việc 300 bộ năm sinh, giới tính, năm xem và mốc tra trong năm", () => {
  const viec = Object.entries(X.VIEC);
  assert.equal(viec.length, 23);
  assert.equal(new Set(viec.map(([, v]) => v.nhom)).size, 6);
  for (let i = 0; i < 300; i++) {
    const nam = 1800 + i, sinh = nam - 20 - (i * 8) % 51, gioi = i % 2 ? 1 : -1;
    // Bao gồm đầu năm, giữa Tết, cuối năm còn rất ít ngày và tra lại năm cũ.
    const homNay = [tet(nam), tet(nam) + 4, tet(nam + 1) - 15, tet(nam + 1) - 2, tet(nam + 1)][i % 5];
    for (const [ma, v] of viec) {
      const them = v.max ? Array.from({ length: 1 + i % (v.max - 1) }, (_, j) => sinh + j - 3) : v.doi || (v.cungLam && i % 2) ? [sinh - 2] : [];
      const r = xem(ma, { sinh, gioi, nam, them, homNay });
      assert.ok(v.yeuTo && v.nguon && v.ten);
      assert.ok(r.lyDo.length && r.goiY.length && [...r.lyDo, ...r.goiY].every(Boolean), ma);
      assert.match(r.ketLuan, /^(Thuận|Làm được nhưng cần lưu ý|Nên cân nhắc năm khác)\.$/);
      const chu = JSON.stringify(r, (_, x) => x === undefined ? "undefined" : x);
      assert.doesNotMatch(chu, cam);
      if (v.chung) assert.equal(r.ghiChu, "Không có lệ riêng, chỉ tham khảo tuổi trong năm và ngày tốt");
      if (v.max) assert.equal(r.cap.length, them.length * (them.length + 1) / 2);
      if (["xay_nha", "sua_nha", "cuoi_hoi", "mua_nha", "khai_truong"].includes(ma)) {
        assert.equal(r.bang.length, 10);
        assert.ok(r.bang.every((x, j) => x.nam === nam + j && x.lyDo && typeof x.thuan === "boolean"));
        assert.equal(r.bang[0].thuan, r.ketLuan === "Thuận.");
      }
      if (v.purpose) {
        assert.ok(L.MUC_DICH[v.purpose]);
        assert.equal(r.lich.purpose, v.purpose);
        assert.ok(r.ngay.length <= 5);
        assert.ok(r.ngay.every((d, j) => d.muc === "Tốt" && d.ngay >= r.lich.tu && d.ngay <= r.lich.den && (!j || d.ngay > r.ngay[j - 1].ngay)));
      }
      if (ma === "xay_nha" || ma === "sua_nha") {
        assert.deepEqual(r.lamNha, V.xemLamNha(sinh, nam));
        if (!r.lamNha.tot) assert.deepEqual(r.muon, V.muonTuoi(nam));
        assert.deepEqual(r.bang.map(x => x.thuan), V.namLamNhaTot(sinh, nam, 10).map(x => x.tot));
      } else if (ma === "cuoi_hoi") {
        const ds = V.namCuoi(gioi === -1 ? sinh : them[0], nam, 10);
        assert.deepEqual(r.cuoi, ds[0]);
        assert.deepEqual(r.bang.map(x => x.thuan), ds.map(x => x.tot));
        assert.deepEqual(r.lich.birthLunarYears, [sinh, ...them]);
      } else if (ma === "sinh_con") {
        const [bo, me] = gioi === 1 ? [sinh, them[0]] : [them[0], sinh];
        assert.deepEqual(r.sinhCon, V.namSinhCon(bo, me, nam));
      } else if (ma === "xong_dat") assert.deepEqual(r.xongDat, V.xongDat(sinh, nam));
      if (v.chung) assert.doesNotMatch(chu, /Hoang ốc|Kim lâu/i);
    }
  }
});

test("xây nhà 1990, năm Mùi 2027, tuổi 38 chia 9 dư 2, cung (3 − 1 + 8) % 6 = 4", () => {
  const r = xem("xay_nha");
  assert.equal(r.ketLuan, "Nên cân nhắc năm khác.");
  assert.equal(r.lamNha.tuoi, 38);
  assert.equal(r.lamNha.kimLau.du, 2);
  assert.deepEqual(r.lamNha.loi, ["Hoang ốc: Ngũ Thọ Tử"]);
  assert.equal(r.bang.find(x => x.thuan).nam, 2032);
});

test("khai trương mùng 1 Tết 2027, Kim Quỹ +2, Mãn +2, Đê −1, Nguyệt đức +1, Thiên phú +1, Thiên tặc −1", () => {
  const r = xem("khai_truong");
  assert.equal(r.ketLuan, "Thuận."); // Ngọ gặp Mùi, ngoài Tam tai Thân Dậu Tuất, không phạm Thái Tuế
  assert.equal(r.bang[1].thuan, false);
  assert.match(r.bang[1].lyDo, /Tam tai năm thứ 1/);
  assert.equal(r.lich.purpose, "khai_truong");
  assert.deepEqual([r.ngay[0].ngay, r.ngay[0].truc, r.ngay[0].diem], ["2027-02-06", "Mãn", 4]);
  const ngay = xem("khai_truong", { homNay: tet(2027) + 1 });
  assert.equal(ngay.lich.tu, "2027-02-07");
  assert.equal(ngay.lich.den, "2028-01-25");
  const tatCa = L.scanRange(ngay.lich.tu, ngay.lich.den, { purpose: "khai_truong", birthLunarYear: 1990 });
  assert.deepEqual(ngay.ngay.map(x => x.canChi), tatCa.filter(x => x.rating === "tot").slice(0, 5).map(x => x.canChi.ngay));
});

test("hùn vốn, mệnh + can + chi được 5, 4, 1 trên 6 và quy về thang 10", () => {
  const r = xem("hun_von", { them: [1985, 1996] });
  assert.deepEqual(r.cap.map(c => [c.ten, c.diem]), [["1985 – 1996", 8.3], ["1985 – 1990", 6.7], ["1990 – 1996", 1.7]]);
  assert.match(r.lyDo.join(" "), /thuận nhất là 1985 – 1996.*nhường nhau hơn là 1990 – 1996/);
  for (const ma of ["hun_von", "ca_nha"]) {
    for (const team of [[1985, 1990, 1996], [1990, 1990, 1991, 1992, 1992]]) {
      const go = ([sinh, ...them]) => xem(ma, { sinh, them });
      assert.deepEqual(go(team), go([...team].reverse()));
      assert.deepEqual(go(team), go([...team.slice(1), team[0]]));
    }
  }
});

test("xuất hành mùng 1 Bính Thìn và mùng 10 Ất Sửu, không nâng ngày Khá lên Tốt", () => {
  const r = xem("xuat_hanh");
  assert.equal(r.dauNam.length, 10);
  assert.deepEqual(r.ngay, []);
  assert.equal(r.ketLuan, "Làm được nhưng cần lưu ý.");
  const [a, b] = [r.dauNam[0], r.dauNam[9]];
  assert.deepEqual([a.ngay, a.canChi, a.hyThan, a.taiThan], ["2027-02-06", "Bính Thìn", "Tây Nam", "Đông"]);
  assert.match(a.gio, /Thìn \(7–9h\)/);
  assert.deepEqual([b.ngay, b.canChi, b.hyThan, b.taiThan], ["2027-02-15", "Ất Sửu", "Tây Bắc", "Đông Nam"]);
  for (const [i, d] of r.dauNam.entries()) {
    assert.equal(d.am, i + 1);
    assert.deepEqual({ hyThan: d.hyThan, taiThan: d.taiThan }, L.huongXuatHanh((2 + i) % 10));
  }
});

test("hai biên năm và thông báo nhập sai", () => {
  for (const nam of [1600, 2600]) {
    for (const [ma, v] of Object.entries(X.VIEC)) {
      const r = xem(ma, { sinh: 1600, nam, them: v.doi || v.max ? [1600] : [] });
      assert.ok(r.ketLuan && r.lyDo[0]);
      assert.doesNotMatch(JSON.stringify(r), cam);
    }
  }
  for (const sai of [{ sinh: 1599 }, { sinh: 1990.1 }, { sinh: "1990" }, { nam: 2601 }, { nam: 1989 }, { gioi: 0 }]) {
    assert.throws(() => xem("mua_xe", sai), /năm sinh|Năm xem|giới tính/);
  }
  assert.throws(() => X.xem(null), /chọn việc/);
  assert.deepEqual(xem("tuyen_nguoi", { them: [1986] }).lich.birthLunarYears, [1990, 1986]);
  assert.throws(() => xem("toString"), /chọn việc/);
  assert.throws(() => xem("ca_nha"), /2 đến 6/);
  assert.throws(() => xem("hun_von", { them: Array(5).fill(1990) }), /2 đến 5/);
  assert.throws(() => xem("cuoi_hoi"), /người còn lại/);
  assert.throws(() => xem("sinh_con", { them: [2050] }), /không sau năm xem/);
  assert.throws(() => xem("ca_nha", { them: null }), /danh sách/);
  for (const ma of ["mua_xe", "doi_viec", "thi_cu"]) assert.equal(xem(ma).ghiChu, X.CHUNG);
  assert.doesNotMatch(X.CUOI + X.CHU_THICH + JSON.stringify(X.VIEC), cam);
});
