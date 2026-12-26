// Lời phụ tinh theo cung: mỗi bộ đủ 12 cung, tên sao đúng tên bộ máy an, và lá số thật gọi ra đúng câu của cung.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const L = require("../knowledge/luan-cung.js"), CH = require("../engine-js/chart.js");

const MOI = ["Thiên hình", "Thiên riêu", "Đại hao, Tiểu hao", "Tang môn, Bạch hổ", "Thiên khốc, Thiên hư", "Cô thần, Quả tú", "Long trì, Phượng các", "Tam thai, Bát tọa", "Ân quang, Thiên quý", "Thai phụ, Phong cáo", "Thiên quan, Thiên phúc", "Thiên giải, Địa giải, Giải thần"];

test("12 bộ phụ tinh mới có đủ 12 câu, không câu trống, không trùng trong một bộ", () => {
  for (const k of MOI) {
    const c = L.CAP[k];
    assert.ok(c, k);
    assert.equal(c.cung.length, 12, k);
    assert.ok(c.cung.every((x) => x.trim().length > 10), k);
    assert.equal(new Set(c.cung).size, 12, `${k} có câu trùng`);
  }
});

test("tên sao trong các bộ khớp tên bộ máy an, tốt xấu khớp loại sao", () => {
  const ten = new Map();
  for (let y = 1940; y < 2020; y += 3) for (let h = 0; h < 24; h += 4) {
    const c = CH.generateChart({ name: "", gender: y % 2 ? 1 : -1, calendar_type: "solar", day: 1 + (y % 28), month: 1 + (y % 12), year: y, hour: h, minute: 0, annual_year: 2026 });
    for (const p of c.palaces) for (const s of p.stars) ten.set(s.saoTen, s.nature);
  }
  for (const k of MOI) for (const s of L.CAP[k].sao) {
    assert.ok(ten.has(s), `bộ máy không có sao ${s}`);
    assert.equal(ten.get(s) === "good", L.CAP[k].tot, `${s} sai nhóm tốt xấu`);
  }
});

test("lá số thật: cung có sao nào thì cap() trả câu đúng của cung đó", () => {
  const c = CH.generateChart({ name: "", gender: 1, calendar_type: "solar", day: 15, month: 3, year: 1990, hour: 10, minute: 30, annual_year: 2026 });
  let dem = 0;
  for (const p of c.palaces) {
    const ds = L.cap(p.stars.map((s) => s.saoTen), p.palace_name), i = L.CUNG.indexOf(L.tenCung(p.palace_name));
    for (const k of MOI) {
      const co = L.CAP[k].sao.filter((s) => p.stars.some((x) => x.saoTen === s));
      const ra = ds.find((x) => x.ten === k);
      if (co.length) { dem++; assert.equal(ra?.y, L.CAP[k].cung[i], `${k} ở ${p.palace_name}`); assert.deepEqual(ra.co, co); }
      else assert.equal(ra, undefined);
    }
  }
  assert.ok(dem >= 10);
});
