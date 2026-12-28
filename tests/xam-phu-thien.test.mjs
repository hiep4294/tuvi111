// Bộ xăm Phù Thiên Quảng Thánh Như Ý 120 thẻ (Đạo Tạng): đủ thẻ, thơ đúng bản nguồn, âm đủ tiếng mỗi câu, ý có lời đoán gốc.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const bo = require("../xam-phu-thien.js");
const GX = require("../giai-xam.js");
const NGUON = Object.fromEntries(readFileSync(new URL("./fixtures/phu-thien-nguon.txt", import.meta.url), "utf8").trim().split("\n").map((l) => { const [n, g, p, j] = l.split("|"); return [n, { g, p, j }]; }));
const DAU = /[，。、；！？,]/g;
const HANG = { "上上": "Thượng thượng", "中平": "Trung bình", "下下": "Hạ hạ" };

test("đủ 120 thẻ, thơ khớp bản Đạo Tạng, âm đủ tiếng", () => {
  assert.equal(bo.the.length, 120);
  assert.equal(bo.soThe, 120);
  for (let n = 1; n <= 120; n++) {
    const t = GX.docThe(bo, n);
    assert.equal(t.so, n);
    assert.equal(t.tho.join(""), NGUON[n].p.replace(DAU, ""), `thẻ ${n}`);
    assert.equal(t.tho.length, 4, `thẻ ${n} số câu`);
    assert.equal(t.hang, HANG[NGUON[n].g], `thẻ ${n} hạng`);
    t.tho.forEach((c, i) => assert.equal(t.am[i].trim().split(/\s+/).length, [...c].length, `thẻ ${n} câu ${i + 1}`));
    assert.match(t.y, /Lời đoán gốc/, `thẻ ${n} thiếu lời đoán gốc`);
    assert.ok(t.khuyen.length > 15, `thẻ ${n} thiếu lời khuyên`);
  }
});

test("mỗi chữ Hán đọc thống nhất trong bộ (trừ chữ nhiều âm)", () => {
  const NHIEU = new Set("日中行食相".split(""));
  const doc = new Map();
  for (let n = 1; n <= 120; n++) {
    const t = GX.docThe(bo, n);
    t.tho.forEach((cau, i) => [...cau].forEach((c, k) => {
      if (NHIEU.has(c)) return;
      const a = t.am[i].trim().split(/\s+/)[k].toLowerCase();
      if (!doc.has(c)) doc.set(c, [a, n]);
      assert.equal(a, doc.get(c)[0], `chữ ${c} ở thẻ ${n} (thẻ ${doc.get(c)[1]} đọc ${doc.get(c)[0]})`);
    }));
  }
});

test("bộ có trong danh sách và ô chọn, ghi rõ một nguồn", () => {
  assert.ok(GX.timBo("phu-thien"));
  assert.match(bo.nguon, /chỉ có một nguồn/);
  assert.match(readFileSync(new URL("../index.html", import.meta.url), "utf8"), /<option value="phu-thien">/);
});
