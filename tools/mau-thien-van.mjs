/* Sinh tests/fixtures/thien-van.json: số đối chiếu cho thien-van.js, tính bằng hai thư viện độc lập (không có trong repo):
 *   astronomy-engine 2.1.19 (MIT) cho vị trí, mọc lặn, pha trăng; geomagnetism 0.2.0 (WMM2025) cho độ từ thiên.
 * Chạy:  node tools/mau-thien-van.mjs <thư mục astronomy-engine> <thư mục geomagnetism> */
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
const require = createRequire(import.meta.url), [ae, gm] = process.argv.slice(2).map((p) => resolve(p));
const A = require(join(ae, "astronomy.js")), G = require(join(gm, "index.js")), T = require("../thien-van.js");
let hat = 20270102; const ngau = () => (hat = (hat * 16807) % 2147483647) / 2147483647, tron = (x, n) => Number(x.toFixed(n));
const VAT = { troi: "Sun", trang: "Moon", thuy: "Mercury", kim: "Venus", hoa: "Mars", moc: "Jupiter", tho: "Saturn" };
const noi = ["Hà Nội", "Đà Nẵng", "TP Hồ Chí Minh", "Cà Mau", "Điện Biên"].map((t) => T.noi(t));
const luc = Array.from({ length: 80 }, (_, i) => {
  const [a, b] = i < 50 ? [1900, 2100] : [1600, 2600], ms = Math.round(Date.UTC(a, 0, 1) + ngau() * (b - a) * 365.25 * 864e5), n = noi[i % 5], o = new A.Observer(n.vi, n.kinh, 0), t = A.MakeTime(new Date(ms));
  const vat = {}; for (const [k, ten] of Object.entries(VAT)) { const e = A.Equator(A.Body[ten], t, o, true, true), h = A.Horizon(t, o, e.ra, e.dec, null); vat[k] = [tron(h.azimuth, 3), tron(h.altitude, 3)]; }
  return { ms, noi: n.ten, vat, kinhTroi: tron(A.SunPosition(t).elon, 4), pha: tron(A.MoonPhase(t), 3), gioThat: tron(((A.HourAngle(A.Body.Sun, t, o) + 12) % 24) * 60, 2) };
});
const mocLan = Array.from({ length: 24 }, (_, i) => {
  const ms = Date.UTC(1950, 0, 1) + Math.floor(ngau() * 36500) * 864e5 - 7 * 36e5, n = noi[i % 5], o = new A.Observer(n.vi, n.kinh, 0), f = (v, d) => A.SearchRiseSet(A.Body[v], o, d, new Date(ms), 1)?.date.getTime() ?? null;
  return { ms, noi: n.ten, troi: [f("Sun", 1), f("Sun", -1)], trang: [f("Moon", 1), f("Moon", -1)] };
});
const tuThien = [2025.5, 2027.4, 2029.5].flatMap((nam) => { const d = new Date(Date.UTC(Math.floor(nam), 0, 1) + (nam % 1) * 365.25 * 864e5), m = G.model(d); return noi.map((n) => [nam, n.ten, tron(m.point([n.vi, n.kinh]).decl, 3)]); });
writeFileSync(new URL("../tests/fixtures/thien-van.json", import.meta.url), JSON.stringify({ luc, mocLan, tuThien }).replace(/\},\{"ms"/g, '},\n{"ms"') + "\n");
console.log(luc.length, mocLan.length, tuThien.length);
