// Giờ mặt trời thật: so phương trình thời gian với công thức NOAA (viết riêng ở đây), kinh độ 63 tỉnh nằm trong lãnh thổ,
// và vài ví dụ tính tay. Mặc định tắt: lá số cũ không đổi.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const G = require("../gio-mat-troi.js");

// NOAA (Spencer 1971): γ = 2π/365·(N−1); EoT = 229,18·(0,000075 + 0,001868cosγ − 0,032077sinγ − 0,014615cos2γ − 0,040849sin2γ).
function eotNoaa(y, m, d) {
  const N = (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 86400000, g = (2 * Math.PI / 365) * (N - 1 + 0.5 - 7 / 24);
  return 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
}

test("phương trình thời gian khớp công thức NOAA trong 1,5 phút suốt năm", () => {
  let maxLech = 0;
  for (let i = 0; i < 366; i++) {
    const t = new Date(Date.UTC(2024, 0, 1) + i * 86400000), y = t.getUTCFullYear(), m = t.getUTCMonth() + 1, d = t.getUTCDate();
    maxLech = Math.max(maxLech, Math.abs(G.phuongTrinhTG(y, m, d) - eotNoaa(y, m, d)));
  }
  assert.ok(maxLech < 1.5, `lệch tối đa ${maxLech.toFixed(2)} phút`);
  // Đỉnh quen thuộc: khoảng +16 phút đầu tháng 11, khoảng −14 phút giữa tháng 2.
  assert.ok(Math.abs(G.phuongTrinhTG(2024, 11, 3) - 16.4) < 0.7);
  assert.ok(Math.abs(G.phuongTrinhTG(2024, 2, 11) + 14.2) < 0.7);
});

test("63 tỉnh, kinh độ trong khoảng 102°–110° Đông, không trùng tên", () => {
  assert.equal(G.TINH.length, 63);
  assert.equal(new Set(G.TINH.map((x) => x[0])).size, 63);
  for (const [t, kd] of G.TINH) assert.ok(kd >= 102 && kd <= 110, t);
});

test("ví dụ tính tay: Điện Biên 103° ngày 15/3/1990 lúc 00:05 thành 23:48 ngày 14/3", () => {
  // Kinh độ: (103 − 105) × 4 = −8 phút. Theo mùa ngày 15/3/1990 là −9,1 phút (astronomy-engine cũng ra −9,1; công thức gần đúng trước v2.40 ra −9,7). Tổng −17 phút.
  const h = G.hieuChinh({ year: 1990, month: 3, day: 15, hour: 0, minute: 5 }, G.kinhDoTinh("Điện Biên"));
  assert.deepEqual([h.year, h.month, h.day, h.hour, h.minute, h.lech, h.kinhDo], [1990, 3, 14, 23, 48, -17, -8]);
  // Khánh Hòa 109,2° đầu tháng 11: +16,8 + 16,4 ≈ +33 phút.
  const k = G.hieuChinh({ year: 2000, month: 11, day: 3, hour: 23, minute: 40 }, G.kinhDoTinh("Khánh Hòa"));
  assert.deepEqual([k.day, k.hour], [4, 0]);
  assert.ok(k.lech >= 32 && k.lech <= 34);
});

test("mặc định tắt: ô chọn không đánh dấu sẵn, ô nhập và dữ liệu lưu giữ giờ đồng hồ", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8"), app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.match(html, /<input type="checkbox" id="gioThat">/);
  assert.match(app, /callWorker\("generate", apGioThat\(parseForm\(\)\)\)/);
  assert.match(app, /ghiMay\("tuvi-web-last-input", JSON\.stringify\(\{ \.\.\.parseForm\(\), nam_luu: namHienTaiVN\(\) \}\)\)/);
});

test("múi giờ cũ miền Nam khớp dữ liệu múi giờ của trình chạy (Intl, Asia/Ho_Chi_Minh) từ 1912 đến 2000", () => {
  const fmt = new Intl.DateTimeFormat("en", { timeZone: "Asia/Ho_Chi_Minh", timeZoneName: "shortOffset" });
  const lechCua = (ms) => Number(/GMT([+-]\d+)/.exec(fmt.format(new Date(ms)))?.[1] ?? 0);
  const sai = [];
  for (let ms = Date.UTC(1912, 0, 1); ms < Date.UTC(2000, 0, 1); ms += 5 * 3600000 + 7 * 60000) {
    const o = lechCua(ms);
    if (lechCua(ms - 3 * 3600000) !== o || lechCua(ms + 3 * 3600000) !== o) continue; // bỏ mấy giờ sát lúc đổi múi (giờ lặp lại)
    const t = new Date(ms + o * 3600000), f = { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate(), hour: t.getUTCHours(), minute: t.getUTCMinutes() };
    if (G.muiGio(f, "nam") !== o) sai.push(`${t.toISOString()} ${G.muiGio(f, "nam")} ≠ ${o}`);
    if (sai.length > 5) break;
  }
  assert.deepEqual(sai, []);
});

test("miền Bắc giữ UTC+7 từ 1/7/1955; bật giờ mặt trời thật thì trừ múi giờ cũ", () => {
  assert.equal(G.muiGio({ year: 1965, month: 6, day: 1, hour: 10, minute: 0 }, "bac"), 7);
  assert.equal(G.muiGio({ year: 1950, month: 6, day: 1, hour: 10, minute: 0 }, "bac"), 8);
  assert.equal(G.mienTinh("Quảng Trị"), "nam");
  assert.equal(G.mienTinh("Quảng Bình"), "bac");
  // Sài Gòn 1/6/1965 lúc 10:00 đồng hồ (UTC+8): trừ 60 phút, kinh độ +6,8, theo mùa +2,3 → 09:09.
  const h = G.hieuChinh({ year: 1965, month: 6, day: 1, hour: 10, minute: 0 }, G.kinhDoTinh("TP Hồ Chí Minh"), "nam");
  assert.deepEqual([h.hour, h.minute, h.truMuiGio], [9, 9, 60]);
  // Không truyền miền thì như cũ.
  assert.equal(G.hieuChinh({ year: 1965, month: 6, day: 1, hour: 10, minute: 0 }, 106.7).truMuiGio, 0);
});
