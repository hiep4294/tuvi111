// So giờ sinh theo mốc đời: ví dụ tính tay, rồi so với cách tính viết riêng (theo tên sao, theo tuổi mụ) trên nhiều lá số.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
globalThis.LaSoMoRong = require("../la-so-mo-rong.js");
const G = require("../gio-sinh.js"), CH = require("../engine-js/chart.js");

test("ví dụ tính tay: nam 15/3/1990 10:30, cưới 2018 được 3 điểm, sinh con 2020 được 0", () => {
  // 2018: 29 tuổi, đại hạn 25–34 ở Tý, tam hợp với Phu thê ở Thân (+1); tiểu hạn Tuất nằm ở Thân (+2); Thái Tuế Tuất không chạm; Tứ Hóa Mậu không vào Thân.
  // 2020: đại hạn Tý, tiểu hạn Tý nằm ở Tuất, Thái Tuế Tý, đều không chạm Tử tức ở Mùi; Tứ Hóa Canh không vào Mùi.
  const c = CH.generateChart({ name: "", gender: 1, calendar_type: "solar", day: 15, month: 3, year: 1990, hour: 10, minute: 30, annual_year: 2026 });
  const r = G.chamSuKien(c, [{ loai: "cuoi", nam: 2018 }, { loai: "con", nam: 2020 }]);
  assert.deepEqual(r.chiTiet.map((x) => x.diem), [3, 0]);
  assert.deepEqual([r.diem, r.toiDa], [3, 16]);
  assert.match(r.chiTiet[0].loi, /tiểu hạn vào đúng cung Phu thê/);
});

const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const HOA = { 0: ["Liêm trinh", "Phá quân", "Vũ khúc", "Thái Dương"], 1: ["Thiên cơ", "Thiên lương", "Tử vi", "Thái âm"], 2: ["Thiên đồng", "Thiên cơ", "Văn xương", "Liêm trinh"], 3: ["Thái âm", "Thiên đồng", "Thiên cơ", "Cự môn"], 4: ["Tham lang", "Thái âm", "Hữu bật", "Thiên cơ"], 5: ["Vũ khúc", "Tham lang", "Thiên lương", "Văn Khúc"], 6: ["Thái Dương", "Vũ khúc", "Thiên đồng", "Thái âm"], 7: ["Cự môn", "Thái Dương", "Văn Khúc", "Văn xương"], 8: ["Thiên lương", "Tử vi", "Tả phù", "Vũ khúc"], 9: ["Phá quân", "Cự môn", "Thái âm", "Tham lang"] };
const CUNG = { cuoi: "phu thê", con: "tử tức", viec: "quan lộc", tien: "tài bạch", nha: "điền trạch", tang: "phụ mẫu", anhem: "huynh đệ", benh: "tật ách", xa: "thiên di" };
function tuTinh(c, loai, nam) {
  const p = c.palaces.find((x) => x.palace_name.toLowerCase() === CUNG[loai]), sinh = c.normalized.chart_lunar_year, tuoi = nam - sinh + 1;
  const kc = (a) => { const d = ((a - p.branch_id) % 12 + 12) % 12; return d === 0 ? 2 : (d === 4 || d === 8 || d === 6) ? 1 : 0; };
  const dh = c.palaces.find((x) => x.major_limit <= tuoi && tuoi < x.major_limit + 10), chi = CHI[((nam - 4) % 12 + 12) % 12];
  const th = c.palaces.find((x) => x.minor_limit === chi), tt = c.palaces.find((x) => x.branch_name === chi);
  const hoa = HOA[((nam - 4) % 10 + 10) % 10].filter((t) => p.stars.some((s) => s.saoTen === t && s.nature === "main" || s.saoTen === t && ["Văn xương", "Văn Khúc", "Tả phù", "Hữu bật"].includes(t))).length;
  return (dh ? kc(dh.branch_id) : 0) + kc(th.branch_id) + kc(tt.branch_id) + Math.min(2, hoa);
}

test("300 lá số, 9 loại việc: điểm khớp với cách tính viết riêng", () => {
  let s = 11; const r = (n) => { s = (s * 1103515245 + 12345) % 2147483648; return s % n; };
  const LOAI = Object.keys(CUNG), sai = [];
  for (let i = 0; i < 300 && sai.length < 5; i++) {
    const y = 1940 + r(70), c = CH.generateChart({ name: "", gender: r(2) ? 1 : -1, calendar_type: "solar", day: 1 + r(28), month: 1 + r(12), year: y, hour: r(24), minute: 0, annual_year: 2026 });
    const ev = Array.from({ length: 3 }, () => ({ loai: LOAI[r(9)], nam: y + 15 + r(50) }));
    const kq = G.chamSuKien(c, ev);
    ev.forEach((e, k) => { if (kq.chiTiet[k].diem !== tuTinh(c, e.loai, e.nam)) sai.push(`${y} ${e.loai} ${e.nam}: ${kq.chiTiet[k].diem} ≠ ${tuTinh(c, e.loai, e.nam)}`); });
  }
  assert.deepEqual(sai, []);
});

test("mốc trước năm sinh hoặc loại lạ bị bỏ qua", () => {
  const c = CH.generateChart({ name: "", gender: -1, calendar_type: "solar", day: 2, month: 9, year: 1985, hour: 7, minute: 0, annual_year: 2026 });
  assert.equal(G.chamSuKien(c, [{ loai: "cuoi", nam: 1970 }, { loai: "khac", nam: 2010 }]).chiTiet.length, 0);
});
