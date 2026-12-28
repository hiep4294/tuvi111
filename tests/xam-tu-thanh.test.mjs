// Bộ xăm Tứ Thánh Chân Quân 49 thẻ (Đạo Tạng): đủ thẻ, thơ đúng bản nguồn, âm đủ tiếng mỗi câu, ý có Thánh ý.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const bo = require("../xam-tu-thanh.js");
const GX = require("../giai-xam.js");
const NGUON = Object.fromEntries(readFileSync(new URL("./fixtures/tu-thanh-nguon.txt", import.meta.url), "utf8").trim().split("\n").map((l) => { const [n, , g, , p] = l.split("|"); return [n, { g, p }]; }));
const DAU = /[，。、；！？,]/g;
const HANG = { "上上": "Thượng thượng", "大吉": "Đại cát", "中平": "Trung bình", "下下": "Hạ hạ" };

test("đủ 49 thẻ, thơ khớp bản Đạo Tạng, âm đủ tiếng, hạng đúng", () => {
  assert.equal(bo.the.length, 49);
  assert.equal(bo.soThe, 49);
  for (let n = 1; n <= 49; n++) {
    const t = GX.docThe(bo, n);
    assert.equal(t.so, n);
    assert.equal(t.tho.join(""), NGUON[n].p.replace(DAU, ""), `thẻ ${n}`);
    assert.equal(t.tho.length, 12, `thẻ ${n} số câu`);
    assert.equal(t.hang, HANG[NGUON[n].g], `thẻ ${n} hạng`);
    assert.ok(t.nhanHang, `thẻ ${n} thiếu nhận xét hạng`);
    t.tho.forEach((c, i) => assert.equal(t.am[i].trim().split(/\s+/).length, [...c].length, `thẻ ${n} câu ${i + 1}`));
    assert.match(t.y, /Thánh ý/, `thẻ ${n} thiếu Thánh ý`);
    assert.ok(t.khuyen.length > 15, `thẻ ${n} thiếu lời khuyên`);
  }
});

test("mỗi chữ Hán đọc thống nhất trong bộ (trừ chữ nhiều âm hoặc chữ nguồn chép nhầm)", () => {
  const NHIEU = new Set("為將長更行朝應看相中分易問大天強貴縱教使操坊".split(""));
  const doc = new Map();
  for (let n = 1; n <= 49; n++) {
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
  assert.ok(GX.timBo("tu-thanh"));
  assert.match(bo.nguon, /chỉ có một nguồn/);
  assert.match(readFileSync(new URL("../index.html", import.meta.url), "utf8"), /<option value="tu-thanh">/);
});
