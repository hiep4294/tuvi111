// Tab La bàn: 24 sơn, tuyến, phân kim, sao theo tuổi, đọc số độ, đổi góc cảm biến, bộ lọc rung, và khớp với các tab khác.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const B = require("../la-ban.js"), H = require("../huyen-khong.js"), L = require("../lich-ngay-tot.js"), V = require("../van-han.js"), T = require("../bat-tu-mo-rong.js");
const doc = (f) => readFileSync(join(root, f), "utf8");
const lech = (a, b) => Math.abs(B.lechGoc(a, b));

test("24 sơn: tên đứng đúng độ, mọi góc khớp với tab Huyền không", () => {
  assert.equal(B.SON.map((s) => s.ten).join(" "), "Tý Quý Sửu Cấn Dần Giáp Mão Ất Thìn Tốn Tỵ Bính Ngọ Đinh Mùi Khôn Thân Canh Dậu Tân Tuất Càn Hợi Nhâm");
  assert.equal(B.SON.map((s) => s.han).join(""), "子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬");
  for (let k = 0; k < 7200; k++) {
    const d = k / 20, b = B.sonTai(d), h = H.sonTheoDo(d);
    assert.deepEqual([b.ten, b.cung.ten, b.cung.huong], [h.ten, h.cung.quai, h.cung.huong], `${d}°`);
  }
  // Ranh giới thuộc sơn đứng sau; ngoài 0–360 vẫn quy về đúng.
  assert.deepEqual([352.4, 352.5, 7.4, 7.5, -10, 370].map((d) => B.sonTai(d).ten), ["Nhâm", "Tý", "Tý", "Quý", "Nhâm", "Quý"]);
});

test("vị trí trong sơn: chính hướng, kiêm hướng, tiểu và đại không vong", () => {
  const ta = (d) => B.taTuyen(B.tuyenTai(d));
  assert.deepEqual([180, 183, 177, 184.1, 175.9, 187, 173].map(ta), ["chính hướng", "chính hướng", "chính hướng", "kiêm Đinh 4,1°", "kiêm Bính 4,1°", "tiểu không vong", "tiểu không vong"]);
  // 202,5° là ranh giới cung Ly và cung Khôn; 337,5° là ranh giới cung Càn và cung Khảm.
  assert.deepEqual([201.5, 203.5, 337, 338].map(ta), ["đại không vong", "đại không vong", "đại không vong", "đại không vong"]);
  assert.equal(B.taToaHuong(B.phanTich(184.1, null)), "Tọa Tý hướng Ngọ, kiêm Đinh 4,1°");
});

test("120 phân kim: năm ô của sơn Tý, mỗi sơn đúng hai ô dùng được là Bính Đinh hoặc Canh Tân", () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((o) => B.phanKim(0, o).ten), ["Giáp Tý", "Bính Tý", "Mậu Tý", "Canh Tý", "Nhâm Tý"]);
  assert.deepEqual([0, 1, 2, 3, 4].map((o) => B.phanKim(1, o).ten), ["Giáp Tý", "Bính Tý", "Mậu Tý", "Canh Tý", "Nhâm Tý"], "Quý dùng địa chi Tý");
  assert.deepEqual([0, 1, 2, 3, 4].map((o) => B.phanKim(3, o).ten), ["Ất Sửu", "Đinh Sửu", "Kỷ Sửu", "Tân Sửu", "Quý Sửu"], "Cấn dùng địa chi Sửu");
  for (const s of B.SON) {
    const dung = [0, 1, 2, 3, 4].map((o) => B.phanKim(s.i, o)).filter((p) => p.vuong);
    assert.deepEqual(dung.map((p) => p.ten.split(" ")[0]).sort(), Math.floor(s.i / 2) % 2 ? ["Tân", "Đinh"].sort() : ["Bính", "Canh"].sort(), s.ten);
  }
  // Ranh giới các ô 3° trong sơn Ngọ (172,5°–187,5°).
  assert.deepEqual([173, 176, 180, 184, 187].map((d) => B.phanKimTai(d).ten), ["Giáp Ngọ", "Bính Ngọ", "Mậu Ngọ", "Canh Ngọ", "Nhâm Ngọ"]);
  assert.equal(B.phanKimTai(176).napAm, "Thiên Hà Thủy");
});

test("theo tuổi: du niên bằng tab Hướng hợp, sao bằng phần Bát Tự, quan hệ địa chi bằng tab Tuổi hợp", () => {
  for (let nam = 1900; nam < 2030; nam++) for (const g of [1, -1]) {
    const t = B.tuoi(nam, g), m = L.cungMenh(nam, g);
    for (const h of [...m.huongTot, ...m.huongXau]) assert.deepEqual([t.duNien[h.huong].ten, t.duNien[h.huong].tot], [h.ten, h.tot], `${nam} ${h.huong}`);
    assert.equal(Object.keys(t.duNien).length, 8);
  }
  const TEN = { "Quý nhân": "Thiên Ất quý nhân", "Văn xương": "Văn Xương", "Lộc": "Lộc thần", "Dịch mã": "Dịch Mã" };
  for (let k = 0; k < 60; k++) {
    const can = k % 10, chi = k % 12;
    for (const s of B.SON.filter((x) => x.chi !== undefined)) {
      const dau = B.dauCuaSon(s, { can, chi }), co = (ten) => dau.some((d) => d.ten === ten);
      // Đặt can năm = can ngày = can tuổi, chi năm = chi tuổi; trụ giờ mang địa chi của sơn.
      const tru = [{ can, chi }, { can, chi }, { can, chi }, { can: s.chi % 2, chi: s.chi }], sao = T.saoTrongTru(tru)[3];
      for (const [ngan, dai] of Object.entries(TEN)) assert.equal(co(ngan), sao.includes(dai), `${V.CAN[can]} ${V.CHI[chi]}, sơn ${s.ten}: ${ngan}`);
      const chu = V.soChi(s.chi, chi).ket;
      for (const [ngan, dai] of [["Tam hợp", "Tam hợp"], ["Lục hợp", "Lục hợp"], ["Xung", "Lục xung"], ["Hại", "Lục hại"], ["Hình", "Tương hình"], ["Tự hình", "Tự hình"]]) {
        assert.equal(co(ngan), chu.split(", ").includes(dai), `tuổi ${V.CHI[chi]}, sơn ${s.ten}: ${ngan}`);
      }
    }
    for (const s of B.SON.filter((x) => x.can !== undefined)) {
      const ket = V.soCan(s.can, can).ket, dau = B.dauCuaSon(s, { can, chi }).map((d) => d.ten);
      assert.deepEqual(dau, { "Tương hợp": ["Can hợp"], "Tương xung": ["Can xung"], "Bình hòa": [] }[ket], `can ${V.CAN[can]}, sơn ${s.ten}`);
    }
  }
  assert.ok(B.SON.filter((s) => s.can === undefined && s.chi === undefined).every((s) => !B.dauCuaSon(s, { can: 0, chi: 0 }).length));
});

test("một số đo đầy đủ: nam 1994 đo nhà hướng 184,1°", () => {
  const t = B.tuoi(1994, 1), s = B.phanTich(184.1, t);
  assert.deepEqual([t.tenNam, t.menh.ten, t.nhom, t.napAm.ten], ["Giáp Tuất", "Càn", "Tây tứ", "Sơn Đầu Hỏa"]);
  assert.deepEqual([s.theoTuoi.duNien.ten, s.theoTuoi.duNien.hang, s.theoTuoi.cungNhom], ["Tuyệt mệnh", 8, false]);
  assert.deepEqual(s.theoTuoi.dauHuong.map((d) => d.ten), ["Tam hợp"]);
  assert.deepEqual([s.phanKim.ten, s.phanKim.loai, s.theoTuoi.phanKim.tot], ["Canh Tý", "vượng tướng", false]);
  assert.equal(B.banChu(s, t, new Date(2026, 11, 5, 7, 3)), [
    "Hướng 184,1° (Bắc từ): tọa Tý hướng Ngọ, kiêm Đinh 4,1°",
    "Cung Ly (Nam). Phân kim tọa Canh Tý, Bích Thượng Thổ: dùng được",
    "Tuổi Giáp Tuất 1994, nam, mệnh Càn: Tuyệt mệnh (hướng xấu)",
    "Sơn hướng: Tam hợp. Sơn tọa: bình thường",
    "Đo lúc 07:03 ngày 5/12/2026",
  ].join("\n"));
  assert.equal(B.banChu(B.phanTich(0, null), null, new Date(2026, 0, 1)).split("\n").length, 3, "chưa có tuổi thì không ghi dòng tuổi");
  assert.deepEqual(B.luuY(B.phanTich(202, B.tuoi(1985, 1))), ["Đại không vong, sát ranh giới cung Ly và Khôn: nên tránh"]);
});

test("số độ gõ tay và cách viết số", () => {
  for (const [go, ra] of [["184,1", 184.1], [" 90 ", 90], ["184.1°", 184.1], ["184°30'", 184.5], ["360", 0], ["0", 0]]) assert.equal(B.docDo(go), ra, go);
  for (const go of ["", "abc", "-5", "361", "1e2", "184°60'", "12,5°30'", "1 2", null, undefined]) assert.equal(B.docDo(go), null, String(go));
  // Số đưa sang tab Huyền không, chép ra bản chữ: không được lẻ kiểu 184.10000000000002.
  for (let k = 0; k < 3600; k++) for (const lech of [0, 0.03, -0.03, 360, -360]) { const t = String(B.lamTron(k / 10 + lech)); assert.equal(t, String(k / 10)); }
  assert.equal(B.lamTron(359.97), 0); assert.equal(B.chuanGoc(184.1), 184.1);
  assert.deepEqual([359.96, 0.04, 184.06, -0.02].map(B.doChu), ["0,0°", "0,0°", "184,1°", "0,0°"]);
});

test("góc cảm biến: máy nằm phẳng theo đỉnh máy, máy dựng đứng theo camera sau; lọc rung qua mốc 0° không quay ngược", () => {
  for (let d = 0; d < 360; d += 7) {
    assert.ok(lech(B.huongTuEuler((360 - d) % 360, 0, 0), d) < 1e-9, `phẳng ${d}`);
    assert.ok(lech(B.huongTuEuler((360 - d) % 360, 90, 0), d) < 1e-6, `đứng ${d}`);
    assert.ok(lech(B.huongTuEuler((360 - d) % 360, 12, 0), d) < 1e-9, `hơi ngửa ${d}`);
  }
  const loc = new B.BoLoc();
  let g = loc.cap(359, 0), xa = 0;
  for (let t = 20; t < 4000; t += 20) { g = loc.cap(t % 40 ? 1.5 : 0.5, t); xa = Math.max(xa, lech(g, 0)); }
  assert.ok(xa < 1.6, `đi vòng xa ${xa}°`); assert.ok(lech(g, 1) < 0.3, `dừng ở ${g}°`);
  const nhanh = new B.BoLoc(); nhanh.cap(0, 0);
  for (let t = 20; t <= 400; t += 20) g = nhanh.cap(90, t);
  assert.ok(lech(g, 90) < 3, `quay 90° sau 0,4 giây còn cách ${lech(g, 90)}°`);
  assert.ok(lech(new B.BoLoc().cap(200, 5000), 200) < 1e-9, "số đầu tiên lấy ngay");
});

test("năm tính từ Lập xuân: đúng ở ngày giáp ranh, chỉ khác năm âm lịch quanh Tết", () => {
  for (const [d, m, y, ra] of [[3, 2, 1994, 1993], [4, 2, 1994, 1994], [3, 2, 2021, 2021], [2, 2, 2021, 2020], [31, 12, 1993, 1993], [1, 1, 1994, 1993], [15, 8, 1990, 1990]]) assert.equal(L.namLapXuan(d, m, y), ra, `${d}/${m}/${y}`);
  assert.equal(L.solarToLunar(6, 2, 1994).year, 1993); assert.equal(L.namLapXuan(6, 2, 1994), 1994);
});

test("giao diện: mọi ô mà la-ban-ui.js dùng đều có trong trang, cảm biến tắt khi rời tab", () => {
  const html = doc("index.html"), js = doc("la-ban-ui.js");
  const dung = new Set([...js.matchAll(/\bel\("([^"]+)"\)|\bghi\("([^"]+)"/g)].map((m) => m[1] || m[2]));
  for (const ds of js.matchAll(/for \(const (?:id|\[id, k\]) of (\[.*?\])\) /g)) for (const m of ds[1].matchAll(/"(lb[A-Za-z]+)"/g)) dung.add(m[1]);
  assert.ok(dung.size > 20);
  for (const id of dung) assert.equal((html.match(new RegExp(`id="${id}"`, "g")) || []).length, 1, id);
  assert.match(js, /if \(!mo\) \{ tatCamBien\(\); return; \}/);
  assert.match(js, /addEventListener\("visibilitychange", capNhat\)/);
  for (const [tep, nut] of [["lich-ui.js", "huongLaBan"], ["tien-ich-3-ui.js", "hkLaBan"]]) { assert.ok(html.includes(`id="${nut}"`)); assert.match(doc(tep), new RegExp(`el\\("${nut}"\\)`)); }
  assert.equal(require("../tab-lazy.js").tabTheoHash("#laban"), "laban");
  assert.equal(JSON.parse(doc("manifest.webmanifest")).shortcuts[0].url, "./#laban");
});

test("khớp từng số với app la bàn riêng: 24 sơn, 8 cung, 120 phân kim, 60 tuổi nam nữ, góc nghiêng, bộ lọc", () => {
  // Bộ số sinh từ mã nguồn app la bàn riêng (viết bằng TypeScript); riêng "loc" là ảnh chụp bộ lọc của trang này.
  const G = JSON.parse(doc("tests/doc-lap/la-ban-goc.json")), gan = (a, b) => lech(a, b) < 2e-4;
  assert.deepEqual(B.SON.map((s) => [s.ten, s.han, s.hanh, s.can ?? "", s.chi ?? "", s.tam, s.cung.ten, s.cung.huong]), G.son);
  assert.deepEqual(B.CUNG.map((c) => [c.ten, c.huong, c.hao.join(""), c.nhom, c.tam]), G.cung);
  assert.deepEqual(B.SON.flatMap((s) => [0, 1, 2, 3, 4].map((o) => { const p = B.phanKimTai(s.tam - 6 + 3 * o); return [p.ten, p.napAm, p.hanh, p.vuong ? 1 : 0, p.loai].join("|"); })), G.phanKim);
  for (const [d, son, loai, ke, l, pk] of G.bien) { const t = B.tuyenTai(d); assert.deepEqual([B.sonTai(d).ten, t.loai, t.ke.ten, Math.round(t.lech * 1e4) / 1e4, B.phanKimTai(d).ten], [son, loai, ke, l, pk], `${d}°`); }
  G.tuoi.forEach(([ten, napAm, hanh, cungNam, cungNu, ds], i) => {
    const t = B.tuoi(1984 + i, 1), u = B.tuoi(1984 + i, -1);
    assert.deepEqual([t.tenNam, t.napAm.ten, t.napAm.hanh, t.menh.ten, u.menh.ten], [ten, napAm, hanh, cungNam, cungNu]);
    ds.split(";").forEach((x, k) => {
      const a = B.phanTich(B.SON[k].tam, t).theoTuoi, b = B.phanTich(B.SON[k].tam, u).theoTuoi;
      assert.equal(`${a.dauHuong.map((d) => d.ten + (d.tot ? "+" : "-")).join(",")}/${a.duNien.ten.toLowerCase()}/${b.duNien.ten.toLowerCase()}/${a.cungNhom ? 1 : 0}${a.phanKim.tot ? 1 : 0}`, x, `${ten}, sơn ${B.SON[k].ten}`);
    });
  });
  for (const [a, b, g, ra] of G.euler) assert.ok(gan(B.huongTuEuler(a, b, g), ra), `góc ${a} ${b} ${g}`);
  const loc = new B.BoLoc(); for (const [g, t, ra] of G.loc) assert.ok(gan(loc.cap(g, t), ra), `lọc ${t}`);
});
