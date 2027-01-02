// Các mặt la bàn (la-kinh.js, la-ban-mat.js): số liệu từng vòng, hoàng tuyền, bát sát, sát phương năm, giờ nắng, và mọi mặt đều vẽ được.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), ".."), require = createRequire(import.meta.url), doc = (f) => readFileSync(join(root, f), "utf8");
const B = require("../la-ban.js"), K = require("../la-kinh.js"), M = require("../la-ban-mat.js"), H = require("../huyen-khong.js"), T = require("../thien-van.js"), V = require("../van-han.js");
const son = (t) => B.SON.find((s) => s.ten === t).tam;

test("ba bàn châm: nhân bàn lệch 7,5° ngược kim, thiên bàn lệch 7,5° thuận kim", () => {
  for (const s of B.SON) { assert.equal(K.trungCham(s.tam - 7.5).ten, s.ten); assert.equal(K.phungCham(s.tam + 7.5).ten, s.ten); }
  for (let d = 0; d < 360; d += 0.5) { assert.equal(K.trungCham(d).ten, B.sonTai(d + 7.5).ten); assert.equal(K.phungCham(d).ten, B.sonTai(d - 7.5).ten); }
});

test("72 long, 60 long: đủ 60 hoa giáp, đúng chỗ bắt đầu, ô trống nằm giữa can và quái", () => {
  const o72 = Array.from({ length: 72 }, (_, k) => K.xuyenSon(k)), o60 = Array.from({ length: 60 }, (_, k) => K.thauDia(k));
  for (const ds of [o72.filter((o) => o.ten), o60]) { assert.equal(ds.length, 60); assert.equal(new Set(ds.map((o) => o.ten)).size, 60); for (const o of ds) assert.deepEqual([o.ten, o.napAm], [V.canChiNam(1984 + o.i), V.napAm(1984 + o.i).ten]); }
  const trong = o72.filter((o) => !o.ten).map((o) => B.sonTai(o.tu + 2.5));
  assert.deepEqual(trong.map((s) => s.ten).sort(), B.SON.filter((s) => s.chi === undefined).map((s) => s.ten).sort());
  assert.deepEqual([350, 355, 0, 5, 10, 15, 20].map((d) => K.xuyenSonTai(d).ten), ["Giáp Tý", "Bính Tý", "Mậu Tý", "Canh Tý", "Nhâm Tý", "", "Ất Sửu"]);
  assert.deepEqual([338, 344, 350, 356, 2, 8].map((d) => K.thauDiaTai(d).ten), ["Giáp Tý", "Bính Tý", "Mậu Tý", "Canh Tý", "Nhâm Tý", "Ất Sửu"]);
  // Chi của long luôn đi cùng chi của sơn đang đứng (sơn chi), và chỉ dùng tuần Bính Tý, Canh Tý.
  for (const o of o72) { const s = B.sonTai(o.tu + 2.5); if (s.chi !== undefined) assert.equal(o.i % 12, s.chi, o.ten); if (o.ten) assert.equal(o.dung, Math.floor(o.i / 12) === 1 || Math.floor(o.i / 12) === 3); }
});

test("28 tú phủ kín vòng tròn, mỗi chi đúng nhóm; Tiên thiên đối đủ tám quẻ", () => {
  assert.equal(new Set(K.TU_CHI.map((t) => t.ten)).size, 28); assert.ok(Math.abs(K.TU_CHI.reduce((a, t) => a + t.rong, 0) - 360) < 1e-9);
  const cua = (c) => [...new Set([-14, -5, 0, 5, 14].map((x) => K.tuTai(son(c) + x).ten))].sort().join(" ");
  assert.deepEqual(["Tý", "Ngọ", "Mão", "Dậu"].map(cua), ["Hư Nguy Nữ", "Liễu Tinh Trương", "Phòng Tâm Đê", "Mão Tất Vị"]);
  // Hai quẻ đối nhau trong Tiên thiên có ba hào ngược nhau.
  K.TIEN_THIEN.forEach((q, i) => assert.deepEqual(q.hao.map((h) => 1 - h), K.TIEN_THIEN[(i + 4) % 8].hao));
  assert.equal(K.docVong(180).tienThien, "Càn"); assert.equal(K.docVong(180).hauThien, "Ly"); assert.equal(K.docVong(180).lac, 9);
});

test("hoàng tuyền đối xứng hai chiều; bát sát đủ tám cung", () => {
  for (const [a, ds] of Object.entries(K.HOANG_TUYEN)) for (const b of ds) assert.ok(K.HOANG_TUYEN[b].includes(a), `${a} và ${b}`);
  assert.equal(Object.keys(K.HOANG_TUYEN).length, 12);
  assert.deepEqual(K.kyNuoc(son("Đinh")).hoangTuyen.map((s) => s.ten), ["Khôn"]); assert.deepEqual(K.kyNuoc(son("Khôn")).hoangTuyen.map((s) => s.ten), ["Canh", "Đinh"]); assert.deepEqual(K.kyNuoc(son("Ngọ")).hoangTuyen, []);
  assert.deepEqual(B.CUNG.map((c) => K.BAT_SAT[c.ten]), ["Thìn", "Dần", "Thân", "Dậu", "Hợi", "Mão", "Tỵ", "Ngọ"]);
  assert.equal(K.kyNuoc(180).batSat.ten, "Thìn", "nhà tọa Tý (cung Khảm) kỵ Thìn");
});

test("sát phương của năm khớp tab Huyền không suốt 120 năm", () => {
  for (let n = 1950; n < 2070; n++) {
    const a = K.satNam(n), b = H.satNam(n), ten = (k) => a.sat.find((s) => s.ten === k).son, ta = (s) => `${s.cung.huong} (${s.ten})`, tinh = H.nienTinh(n);
    assert.equal(ta(ten("Thái Tuế")), b.thaiTue); assert.equal(ta(ten("Tuế phá")), b.tuePha); assert.equal(ten("Tai sát").cung.huong, b.tamSat);
    // Ba sát là ba địa chi liền nhau, không chi nào thuộc nhóm tam hợp của năm.
    const c = ["Kiếp sát", "Tai sát", "Tuế sát"].map((k) => ten(k).chi); assert.deepEqual([(c[1] - c[0] + 12) % 12, (c[2] - c[1] + 12) % 12], [1, 1]); assert.ok(!c.some((x) => x % 4 === ((n - 4) % 12) % 4), String(n));
    a.sao.forEach((o, i) => assert.equal(o.so, tinh[K.SO_LAC[i]]));
  }
  assert.deepEqual(K.satTai(0, 2026).sat.map((s) => s.ten), ["Tuế phá", "Tai sát"]);
});

test("hàng hải và giờ nắng chiếu mặt tiền", () => {
  assert.deepEqual([0, 45, 90, 184.1, 359.9].map((d) => K.hangHai(d).gio), ["N", "NE", "E", "S", "N"]); assert.equal(K.hangHai(90).lyGiac, "15-00"); assert.equal(K.hangHai(184.1, -1.7).that.toFixed(1), "182.4");
  const hn = T.noi("Hà Nội"), D = T.tuThien(hn.vi, hn.kinh, 2027), ngay = (m, d) => Date.UTC(2027, m - 1, d, 5), tong = (h, ms) => K.nangMatTien(h, ms, hn, D).reduce((a, [x, y]) => a + y - x, 0);
  // Hà Nội nằm dưới chí tuyến Bắc một chút: hạ chí nắng ở phía bắc, đông chí ở phía nam. Nhà hướng tây có nắng chiều quanh năm.
  assert.equal(tong(180, ngay(6, 21)), 0); assert.ok(tong(0, ngay(6, 21)) > 700); assert.equal(tong(0, ngay(12, 22)), 0); assert.ok(tong(180, ngay(12, 22)) > 560);
  for (const ms of [ngay(3, 21), ngay(6, 21), ngay(12, 22)]) { const t = K.nangMatTien(270, ms, hn, D); assert.ok(t.length === 1 && t[0][0] > 690 && t[0][1] > 1020, JSON.stringify(t)); }
});

test("mọi mặt vẽ được ở mọi hướng, không có số hỏng; mã mặt và màu không trùng", () => {
  assert.equal(M.MAT.length, 8); assert.equal(new Set(M.MAT.map((m) => m.ma)).size, 8); assert.equal(new Set(M.MAU.map((m) => m[0])).size, 5);
  const tuoi = B.tuoi(1990, 1), noi = T.noi("Hà Nội");
  for (const m of M.MAT) for (let h = 0; h < 360; h += 24.3) for (const [t, chuHan] of [[null, false], [tuoi, true]]) {
    const bc = { h, s: B.phanTich(h, t), tuoi: t, chuHan, phanKim: true, van: 1 + Math.floor(h / 24.3) % 9, nam: 2020 + Math.floor(h / 24.3), noi, ms: Date.UTC(2027, 5, 21, Math.floor(h / 15)) };
    const html = M.dungDia(m, bc) + (m.tin?.(bc) || "") + JSON.stringify(m.ket?.(bc) || {});
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(html), `${m.ma} ở ${h}°: ${/.{30}(NaN|undefined|Infinity|\[object).{10}/.exec(html)?.[0]}`);
    assert.equal((html.match(/<svg/g) || []).length, (html.match(/<\/svg>/g) || []).length);
  }
  assert.equal(M.timMat("khong-co").ma, "battrach", "lựa chọn cũ không còn thì về mặt mặc định");
});

test("chữ Hán trên la kinh đều có trong bộ chữ kèm theo (24 sơn), tên sao và tú viết bằng chữ Việt", () => {
  const han = new Set(B.SON.map((s) => s.han)), bc = { h: 10, s: B.phanTich(10, null), tuoi: null, chuHan: true, phanKim: false, van: 9, nam: 2026, noi: T.noi("Hà Nội"), ms: 0 };
  for (const m of M.MAT) for (const c of M.dungDia(m, bc).match(/[一-鿿]/g) || []) assert.ok(han.has(c), `${m.ma}: ${c}`);
  assert.match(doc("la-ban-ui.js"), /typeof o\?\.\[k\] === typeof tuyChon\[k\]/);
});
