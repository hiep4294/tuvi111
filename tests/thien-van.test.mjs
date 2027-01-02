// Lõi thiên văn (thien-van.js), dữ liệu sao (sao-troi.js) và số liệu của tab Bầu trời 3D.
// tests/fixtures/thien-van.json tính bằng astronomy-engine và geomagnetism (WMM2025), sinh lại bằng tools/mau-thien-van.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), ".."), require = createRequire(import.meta.url);
const T = require("../thien-van.js"), S = require("../sao-troi.js"), G = require("../gio-mat-troi.js"), L = require("../lich-ngay-tot.js");
globalThis.GioMatTroi = G; globalThis.LichNgayTot = L;
const BT = require("../bau-troi.js");
const M = JSON.parse(readFileSync(join(root, "tests/fixtures/thien-van.json"), "utf8"));
const goc = ([a, h], [b, k]) => { const v = T.vec(a, h), w = T.vec(b, k); return Math.acos(Math.min(1, v[0] * w[0] + v[1] * w[1] + v[2] * w[2])) * 180 / Math.PI; };

test("vị trí trên trời ở năm tỉnh, 1600–2600: khớp thư viện thiên văn độc lập", () => {
  const cho = { troi: 0.02, trang: 0.07, thuy: 0.05, kim: 0.05, hoa: 0.2, moc: 0.25, tho: 0.4 };
  for (const m of M.luc) {
    const n = T.noi(m.noi);
    for (const [ma, dung] of Object.entries(m.vat)) {
      const v = ma === "troi" ? T.matTroi(m.ms) : ma === "trang" ? T.matTrang(m.ms) : T.hanhTinh(ma, m.ms), nhin = T.nhinTu(v, m.ms, n.vi, n.kinh), lech = goc([nhin.huong, nhin.cao], dung);
      assert.ok(lech < cho[ma], `${ma} ${new Date(m.ms).toISOString()} ở ${m.noi}: lệch ${lech.toFixed(3)}°`);
    }
    assert.ok(Math.abs(T.lech(T.matTroi(m.ms).kinh, m.kinhTroi)) < 0.01);
    assert.ok(Math.abs(T.lech(T.phaTrang(m.ms).goc, m.pha)) < 0.05);
    // Ngoài 1900–2100, độ chênh ΔT giữa giờ đồng hồ và trái đất quay chỉ ước được, nên nới tới 0,2 phút.
    const nam = new Date(m.ms).getUTCFullYear(), d = Math.abs(T.gioMatTroiThat(m.ms, n.kinh) - m.gioThat); assert.ok(Math.min(d, 1440 - d) < (nam >= 1900 && nam < 2100 ? 0.06 : 0.2), `giờ mặt trời thật ${nam} lệch ${d} phút`);
  }
});

test("giờ mọc, lặn của mặt trời và mặt trăng lệch dưới 2 phút", () => {
  for (const m of M.mocLan) {
    const n = T.noi(m.noi);
    for (const [ma, tinh, ng] of [["troi", T.matTroi, T.MOC_LAN.matTroi], ["trang", T.matTrang, T.MOC_LAN.matTrang]]) {
      const q = T.mocLan(tinh, m.ms, n.vi, n.kinh, ng);
      [q.moc, q.lan].forEach((x, i) => { const dung = m[ma][i]; assert.equal(x === null, dung === null, `${ma} ${new Date(m.ms).toISOString()}`); if (x !== null) assert.ok(Math.abs(x - dung) < 120000, `${ma} lệch ${(x - dung) / 60000} phút`); });
    }
  }
});

test("độ từ thiên theo mô hình WMM2025: lệch dưới 0,03° trong 2025–2030", () => {
  for (const [nam, ten, dung] of M.tuThien) { const n = T.noi(ten), d = T.tuThien(n.vi, n.kinh, nam); assert.ok(Math.abs(d - dung) < 0.03, `${ten} ${nam}: ${d} so với ${dung}`); }
  assert.equal(T.NOI.length, 63); assert.equal(new Set(T.NOI.map((n) => n.ten)).size, 63);
  for (const [ten] of G.TINH) assert.ok(T.NOI.some((n) => n.ten === ten), ten);
});

test("tiết khí và tháng theo mặt trời khớp bộ lịch của app", () => {
  for (let i = 0; i < 400; i++) {
    const ms = Date.UTC(1900, 0, 1) + i * 183.37 * 86400000, d = new Date(ms + 7 * 3600000), jd = L.jdFromDate(d.getUTCDate(), d.getUTCMonth() + 1, d.getUTCFullYear());
    const a = T.matTroi(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - 7 * 3600000).kinh, b = L.kinhDoMatTroi(jd);
    assert.ok(Math.abs(T.lech(a, b)) < 1.05, `${d.toISOString()}: ${a} và ${b}`);
  }
  assert.deepEqual([0, 45, 90, 180, 270, 315].map((k) => [T.tiet(k + 0.01), T.chiThang(k + 0.01)]), [["Xuân phân", "Mão"], ["Lập hạ", "Tỵ"], ["Hạ chí", "Ngọ"], ["Thu phân", "Dậu"], ["Đông chí", "Tý"], ["Lập xuân", "Dần"]]);
});

test("danh mục sao: đủ 28 tú, mốc tú xếp theo vòng trời, mọi tọa độ hợp lệ", () => {
  assert.equal(S.SAO.length % 4, 0); assert.ok(S.SAO.length / 4 > 900);
  for (let i = 0; i < S.SAO.length; i += 4) assert.ok(S.SAO[i] >= 0 && S.SAO[i] <= 36000 && Math.abs(S.SAO[i + 1]) <= 9000);
  assert.equal(S.TU.map((t) => t.ten).join(" "), "Giác Cang Đê Phòng Tâm Vĩ Cơ Đẩu Ngưu Nữ Hư Nguy Thất Bích Khuê Lâu Vị Mão Tất Chủy Sâm Tỉnh Quỷ Liễu Tinh Trương Dực Chẩn");
  let vong = 0; S.TU.forEach((t, i) => { const d = T.v360(S.TU[(i + 1) % 28].moc[0] / 100 - t.moc[0] / 100); assert.ok(d > 0 && d < 40, `${t.ten} ${d}`); vong += d; }); assert.ok(Math.abs(vong - 360) < 1e-6);
  assert.ok(S.TU.every((t) => t.net.length && t.net.every((n) => n.length >= 4 && n.length % 2 === 0)));
});

test("bầu trời lúc sinh: đổi giờ đồng hồ qua các múi giờ cũ không mất phút nào, số liệu khớp đời thật", () => {
  const hn = T.noi("Hà Nội"), sg = T.noi("TP Hồ Chí Minh");
  for (const [o, n, mui] of [[{ year: 1990, month: 5, day: 15, hour: 9, minute: 30 }, hn, 7], [{ year: 1968, month: 1, day: 10, hour: 4, minute: 5 }, sg, 8], [{ year: 2027, month: 1, day: 2, hour: 0, minute: 0 }, hn, 7]]) {
    const ms = BT.tuDongHo(o, n), lai = BT.dongHo(ms, n);
    assert.deepEqual(lai, { ...o, mui }); assert.equal(ms, Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute) - mui * 3600000);
  }
  // Nhật thực toàn phần ngày 24/10/1995 thấy ở Phan Thiết (Bình Thuận) lúc gần 11 giờ: trăng và mặt trời phải trùng nhau.
  const pt = T.noi("Bình Thuận"), s = BT.soLieu(BT.tuDongHo({ year: 1995, month: 10, day: 24, hour: 11, minute: 12 }, pt), pt);
  assert.ok(goc([s.troi.huong, s.troi.cao], [s.trang.huong, s.trang.cao]) < 0.35, `cách nhau ${goc([s.troi.huong, s.troi.cao], [s.trang.huong, s.trang.cao])}°`);
  assert.equal(s.pha.ten, "Trăng non (sóc)"); assert.equal(s.tiet, "Sương giáng"); assert.equal(s.chiThang, "Tuất");
  assert.ok(s.hanh.every((h) => h.thay !== "thấy được bằng mắt thường" || h.cao > 5), "ban ngày không báo thấy hành tinh");
  // Rằm tháng Tám 2026 (25/9): trăng mọc quanh lúc mặt trời lặn.
  const r = BT.soLieu(BT.tuDongHo({ year: 2026, month: 9, day: 26, hour: 20, minute: 0 }, hn), hn);
  assert.ok(r.pha.sang > 0.97 && Math.abs(r.trangMoc.moc - r.troiMoc.lan) < 75 * 60000);
});

test("mọi id tab Bầu trời dùng đều có đúng một lần trong trang", () => {
  const ma = readFileSync(join(root, "bau-troi.js"), "utf8"), html = readFileSync(join(root, "index.html"), "utf8"), ids = new Set([...ma.matchAll(/\bel\("(bt[A-Za-z0-9]+)"\)/g)].map((m) => m[1]));
  assert.ok(ids.size > 8); for (const id of ids) assert.equal(html.split(`id="${id}"`).length - 1, 1, id);
});
