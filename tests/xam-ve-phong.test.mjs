// Bộ xăm Cửu Thiên Vệ Phòng Thánh Mẫu 99 thẻ (Đạo Tạng): đủ thẻ, thơ đúng bản nguồn, âm đủ tiếng mỗi câu, ý thơ có lời giải gốc.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const bo = require("../xam-ve-phong.js");
const GX = require("../giai-xam.js");
const NGUON = Object.fromEntries(readFileSync(new URL("./fixtures/ve-phong-nguon.txt", import.meta.url), "utf8").trim().split("\n").map((l) => { const [n, p, j] = l.split("|"); return [n, { p, j }]; }));
const DAU = /[，。、；！？]/g;

test("đủ 99 thẻ, thơ khớp bản Đạo Tạng, âm đủ tiếng", () => {
  assert.equal(bo.the.length, 99);
  assert.equal(bo.soThe, 99);
  for (let n = 1; n <= 99; n++) {
    const t = GX.docThe(bo, n);
    assert.equal(t.so, n);
    assert.equal(t.tho.join(""), NGUON[n].p.replace(DAU, ""), `thẻ ${n}`);
    assert.equal(t.tho.length, 4, `thẻ ${n} số câu`);
    t.tho.forEach((c, i) => assert.equal(t.am[i].trim().split(/\s+/).length, [...c].length, `thẻ ${n} câu ${i + 1}`));
    assert.match(t.y, /Lời giải gốc/, `thẻ ${n} thiếu lời giải gốc`);
    assert.ok(t.khuyen.length > 15, `thẻ ${n} thiếu lời khuyên`);
  }
});

test("mỗi chữ Hán đọc thống nhất trong bộ (trừ chữ nhiều âm)", () => {
  const NHIEU = new Set("行將應朝更重長看兄救分為".split(""));
  const doc = new Map();
  for (let n = 1; n <= 99; n++) {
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
  assert.ok(GX.timBo("ve-phong"));
  assert.match(bo.nguon, /chỉ có một nguồn/);
  assert.match(readFileSync(new URL("../index.html", import.meta.url), "utf8"), /<option value="ve-phong">/);
});
