// So bộ máy JavaScript (engine-js/) với bộ máy Python gốc (engine.zip) trên cùng đầu vào ngẫu nhiên có hạt giống cố định.
// Mỗi kết quả phải giống hệt, kể cả trường hợp báo lỗi.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { PYTHON, PY_ENV } from "./ho-tro-python.mjs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

function soVoiPython(mod, jsMod, lenh) {
  const py = JSON.parse(execFileSync(PYTHON, [join(root, "tools", "engine-ref.py")], { env: PY_ENV, input: JSON.stringify(lenh.map(([fn, args]) => ({ mod, fn, args }))), maxBuffer: 1 << 28 }));
  const sai = [];
  lenh.forEach(([fn, args], i) => {
    let j;
    try { j = { ok: true, v: jsMod[fn](...args) }; } catch (_) { j = { ok: false }; }
    const r = py[i];
    if (r.ok !== j.ok || (r.ok && JSON.stringify(r.v) !== JSON.stringify(j.v))) sai.push(`${fn}(${JSON.stringify(args)}): py=${JSON.stringify(r.v ?? r.e)} js=${JSON.stringify(j.v)}`);
  });
  assert.deepEqual(sai.slice(0, 5), [], `${sai.length}/${lenh.length} kết quả khác`);
}
function rng(seed) { return (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; }; }

test("engine-js: âm lịch Hồ Ngọc Đức khớp bản Python", () => {
  const L = require("../engine-js/lich-hnd.js"), rnd = rng(12345), lenh = [["S2L", [7, 5, 2054, 7]], ["S2L", [9, 4, 2062, 7]]]; // hai ngày từng ra "ngày 0"
  for (let i = 0; i < 1500; i++) {
    const y = 1800 + rnd(300);
    lenh.push(["S2L", [1 + rnd(28), 1 + rnd(12), y, 7]]);
    lenh.push(["L2S", [1 + rnd(30), 1 + rnd(12), y, rnd(5) === 0 ? 1 : 0, 7]]);
  }
  soVoiPython("tuvi_engine.legacy.Lich_HND", L, lenh);
});

test("engine-js: AmDuong (can chi, nạp âm, an sao gốc) khớp bản Python", () => {
  const A = require("../engine-js/am-duong.js"), rnd = rng(7), lenh = [];
  for (let i = 0; i < 300; i++) {
    const y = 1850 + rnd(250), m = 1 + rnd(12), d = 1 + rnd(28);
    lenh.push(["ngayThangNam", [d, m, y, true, 7]], ["canChiNgay", [d, m, y, true, 7, false]], ["canChiNgay", [d, m, y, false, 7, false]],
      ["ngayThangNamCanChi", [d, m, y, true, 7]], ["ngayThangNamCanChi", [d, m, y, false, 7]]);
  }
  for (let c = 0; c <= 13; c++) for (let n = 0; n <= 12; n++) lenh.push(["nguHanhNapAm", [n, c]], ["nguHanhNapAm", [n, c, true]], ["timCuc", [n, c]]);
  for (const h of ["K", "M", "T", "H", "O", "Kim", "Moc", "X"]) lenh.push(["nguHanh", [h]]);
  for (let a = -30; a < 30; a += 3) for (let b = -5; b < 30; b += 4) lenh.push(["dichCung", [a, b]], ["dichCung", [a, b, -b]], ["khoangCachCung", [a, b]], ["khoangCachCung", [a, b, -1]]);
  for (const cuc of [1, 2, 3, 4, 5, 6, 7]) for (let d = 1; d <= 30; d++) lenh.push(["timTuVi", [cuc, d]]);
  for (let c = 0; c <= 7; c++) lenh.push(["timTrangSinh", [c]]);
  for (let chi = 0; chi <= 13; chi++) {
    for (let g = 1; g <= 12; g++) for (const gt of [1, -1]) for (const ad of [1, -1, 0]) lenh.push(["timHoaLinh", [chi, g, gt, ad]]);
    lenh.push(["timCoThan", [chi]], ["timThienMa", [chi]], ["timPhaToai", [chi]], ["timPhaToai", [chi, "tracuutuvi_reference"]]);
  }
  for (let c = 0; c <= 11; c++) {
    lenh.push(["timThienKhoi", [c]], ["timThienQuanThienPhuc", [c]], ["timTriet", [c]], ["timLuuTru", [c]]);
    for (let chi = 0; chi <= 13; chi++) lenh.push(["timTuan", [c, chi]]);
  }
  soVoiPython("tuvi_engine.legacy.AmDuong", A, lenh);
});

test("engine-js: địa bàn, thiên bàn và an sao (lapDiaBan) khớp bản Python", () => {
  const D = require("../engine-js/dia-ban.js"), rnd = rng(99), cmds = [], js = [];
  const chay = (f) => { try { return { ok: true, v: JSON.parse(JSON.stringify(f())) }; } catch (_) { return { ok: false }; } };
  for (let i = 0; i < 300; i++) {
    const y = 1900 + rnd(160), m = 1 + rnd(12), d = 1 + rnd(28), g = 1 + rnd(12), gt = rnd(2) ? 1 : -1;
    const tuHoa = ["nam_phai_viet", "toan_tap", "toan_thu"][rnd(3)], prof = rnd(4) ? "tracuutuvi_reference" : "legacy_v1", dl = rnd(5) !== 0;
    cmds.push({ fn: "__lapDiaBan", args: [d, m, y, g, gt, dl, 7, tuHoa, prof] });
    js.push(chay(() => D.lapDiaBan(d, m, y, g, gt, dl, 7, tuHoa, prof)));
    cmds.push({ fn: "__lapThienBan", args: [d, m, y, g, gt, "Tên " + i, dl, 7, tuHoa, prof] });
    js.push(chay(() => D.lapThienBan(d, m, y, g, gt, "Tên " + i, D.lapDiaBan(d, m, y, g, gt, dl, 7, tuHoa, prof), dl, 7)));
  }
  const py = JSON.parse(execFileSync(PYTHON, [join(root, "tools", "engine-ref.py")], { env: PY_ENV, input: JSON.stringify(cmds), maxBuffer: 1 << 29 }));
  const sai = py.filter((r, i) => r.ok !== js[i].ok || (r.ok && JSON.stringify(r.v) !== JSON.stringify(js[i].v))).length;
  assert.equal(sai, 0, `${sai}/${py.length} lá địa bàn khác bản Python`);
});

test("engine-js: chuẩn hóa ngày sinh và Bát Tự (tiết khí VSOP87, đại vận) khớp bản Python", () => {
  const C = require("../engine-js/chart-core.js"), B = require("../engine-js/bazi.js"), rnd = rng(2027), ds = [];
  for (let i = 0; i < 400; i++) {
    const lunar = i % 11 === 0;
    ds.push({ name: "x", gender: rnd(2) ? 1 : -1, calendar_type: lunar ? "lunar" : "solar", day: 1 + rnd(i % 7 === 0 ? 31 : 28), month: 1 + rnd(12),
      year: i % 10 === 0 ? 1600 + rnd(1000) : 1900 + rnd(160), hour: rnd(24), minute: rnd(60), is_leap_month: lunar && rnd(4) === 0,
      bazi_month_method: i % 9 === 0 ? "lunar" : "jieqi", tu_hoa_method: "nam_phai_viet", placement_profile: "tracuutuvi_reference", annual_year: 2026 });
  }
  const py = JSON.parse(execFileSync(PYTHON, [join(root, "tools", "engine-ref.py")], { env: PY_ENV, input: JSON.stringify(ds.flatMap((d) => [{ fn: "__normalize", args: [d] }, { fn: "__bazi", args: [d] }])), maxBuffer: 1 << 28 }));
  const sai = [];
  ds.forEach((d, i) => {
    let j;
    try { const n = C.normalizeBirth(d); j = [C.normalizedToDict(n), B.generateBazi(d, n)]; } catch (_) { j = null; }
    for (let k = 0; k < 2; k++) {
      const r = py[2 * i + k];
      if (r.ok !== (j !== null) || (r.ok && JSON.stringify(r.v) !== JSON.stringify(j[k]))) sai.push(`${k ? "bazi" : "normalize"} ${JSON.stringify(d)}`);
    }
  });
  assert.deepEqual(sai.slice(0, 5), [], `${sai.length}/${ds.length * 2} kết quả khác`);
});

test("engine-js: lá số đầy đủ và 5 loại lời nhắc AI khớp từng chữ với bản Python", () => {
  const CH = require("../engine-js/chart.js"), PR = require("../engine-js/prompts.js"), rnd = rng(99), ds = [];
  const TH = ["nam_phai_viet", "toan_thu", "toan_tap"];
  const lenh = [["relations_all", 0], ["full", 0], ["relation", 0], ["relation", 13], ["combined", 7], ["auto_report_part", 15]];
  for (let i = 1; i <= 12; i++) lenh.push(["relation", i]);
  for (let i = 0; i < 7; i++) lenh.push(["combined", i]);
  for (let i = 0; i < 15; i++) lenh.push(["auto_report_part", i]);
  for (let i = 0; i < 40; i++) ds.push({ name: i % 4 ? "Lê Văn " + i : "", gender: rnd(2) ? 1 : -1, calendar_type: i % 7 === 0 ? "lunar" : "solar", day: 1 + rnd(28), month: 1 + rnd(12),
    year: i % 10 === 0 ? 1600 + rnd(1000) : 1900 + rnd(160), hour: rnd(24), minute: rnd(60), is_leap_month: false, bazi_month_method: i % 9 === 0 ? "lunar" : "jieqi",
    tu_hoa_method: TH[rnd(3)], placement_profile: i % 6 === 0 ? "legacy_v1" : "tracuutuvi_reference", annual_year: 1990 + rnd(60) });
  const py = JSON.parse(execFileSync(PYTHON, [join(root, "tools", "engine-ref.py")], { env: PY_ENV, input: JSON.stringify(ds.flatMap((d) => [{ fn: "__chart", args: [d] }, { fn: "__prompts", args: [d, lenh] }])), maxBuffer: 1 << 30 }));
  const sai = [];
  ds.forEach((d, i) => {
    const c = CH.generateChart(d);
    if (!py[2 * i].ok || JSON.stringify(py[2 * i].v) !== JSON.stringify(c)) sai.push(`chart ${JSON.stringify(d)}`);
    lenh.forEach(([k, idx], j) => {
      const r = py[2 * i + 1].v[j]; let v = null;
      try { v = PR.buildPrompt(c, k, idx); } catch (_) { v = null; }
      if (r.ok ? v !== r.v : v !== null) sai.push(`${k}(${idx}) ${JSON.stringify(d)}`);
    });
  });
  assert.deepEqual(sai.slice(0, 5), [], `${sai.length} kết quả khác`);
});
