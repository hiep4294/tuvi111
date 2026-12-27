// Bộ xăm Chú Sinh Đường 64 thẻ (Đạo Tạng): đủ thẻ, thơ và hạng đúng bản nguồn, âm 7 tiếng mỗi câu, có ý thơ và lời khuyên.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const bo = require("../xam-chu-sinh-duong.js");
const GX = require("../giai-xam.js");
const NGUON = Object.fromEntries(readFileSync(new URL("./fixtures/chu-sinh-duong-nguon.txt", import.meta.url), "utf8").trim().split("\n").map((l) => { const [n, g, p] = l.split("|"); return [n, { g, p }]; }));
const HANG = { "上吉": "Thượng cát", "中平": "Trung bình", "中下": "Trung hạ", "下下": "Hạ hạ", "大吉": "Đại cát", "下": "Hạ", "上上": "Thượng thượng", "上大吉": "Thượng đại cát", "平": "Bình", "吉": "Cát", "中上": "Trung thượng", "中": "Trung", "上中": "Thượng trung", "中中": "Trung trung", "下上": "Hạ thượng", "下中": "Hạ trung", "": "" };

test("đủ 64 thẻ, thơ và hạng khớp bản Đạo Tạng", () => {
  assert.equal(bo.the.length, 64);
  assert.equal(bo.soThe, 64);
  for (let n = 1; n <= 64; n++) {
    const t = GX.docThe(bo, n);
    assert.equal(t.tho.join("，"), NGUON[n].p, `thẻ ${n}`);
    assert.equal(t.hang, HANG[NGUON[n].g], `thẻ ${n} hạng`);
    for (const c of t.am) assert.equal(c.trim().split(/\s+/).length, 7, `thẻ ${n} âm "${c}"`);
    assert.ok(t.y.length > 20 && t.khuyen.length > 20, `thẻ ${n} thiếu lời`);
  }
});

test("mỗi chữ Hán đọc thống nhất trong bộ (trừ chữ nhiều âm)", () => {
  const NHIEU = new Set("問為應兔綠".split(""));
  const doc = new Map();
  for (let n = 1; n <= 64; n++) {
    const t = GX.docThe(bo, n);
    t.tho.forEach((cau, i) => [...cau].forEach((c, k) => {
      if (NHIEU.has(c)) return;
      const a = t.am[i].trim().split(/\s+/)[k].toLowerCase().replace(/[,.;:!?]/g, "");
      if (!doc.has(c)) doc.set(c, a);
      assert.equal(a, doc.get(c), `chữ ${c} ở thẻ ${n}`);
    }));
  }
});

test("bộ có trong danh sách và ô chọn, ghi rõ một nguồn", () => {
  assert.ok(GX.timBo("chu-sinh-duong"));
  assert.match(bo.nguon, /chỉ có một nguồn/);
  assert.match(readFileSync(new URL("../index.html", import.meta.url), "utf8"), /<option value="chu-sinh-duong">/);
});
