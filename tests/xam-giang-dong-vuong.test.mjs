// Bộ xăm Giang Đông Vương 100 thẻ (Đạo Tạng): đủ thẻ, thơ đúng từng chữ bản nguồn, âm 7 tiếng mỗi câu, có ý thơ và lời khuyên, có trong danh sách bộ.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const bo = require("../xam-giang-dong-vuong.js");
const GX = require("../giai-xam.js");
const NGUON = Object.fromEntries(readFileSync(new URL("./fixtures/giang-dong-vuong-nguon.txt", import.meta.url), "utf8").trim().split("\n").map((l) => { const [n, p] = l.split("|"); return [n, p]; }));

test("đủ 100 thẻ, thơ khớp bản Đạo Tạng từng chữ", () => {
  assert.equal(bo.the.length, 100);
  for (let n = 1; n <= 100; n++) {
    const t = GX.docThe(bo, n);
    assert.equal(t.tho.length, 4, `thẻ ${n}`);
    assert.equal(t.tho.join(""), NGUON[n].replace(/[，。,]/g, ""), `thẻ ${n}`);
    assert.equal(t.am.length, 4);
    for (const c of t.am) assert.equal(c.trim().split(/\s+/).length, 7, `thẻ ${n} âm "${c}"`);
    assert.ok(t.y && t.y.length > 20 && t.khuyen && t.khuyen.length > 20, `thẻ ${n} thiếu lời`);
  }
});

test("mỗi chữ Hán đọc thống nhất trong bộ (trừ chữ nhiều âm)", () => {
  const NHIEU = new Set("相子將行見應分稱強乾".split(""));
  const doc = new Map();
  for (let n = 1; n <= 100; n++) {
    const t = GX.docThe(bo, n);
    t.tho.forEach((cau, i) => [...cau].forEach((c, k) => {
      if (NHIEU.has(c)) return;
      const a = t.am[i].trim().split(/\s+/)[k].toLowerCase().replace(/[,.;:!?]/g, "");
      if (!doc.has(c)) doc.set(c, a);
      assert.equal(a, doc.get(c), `chữ ${c} ở thẻ ${n}`);
    }));
  }
});

test("bộ có trong danh sách và ô chọn", () => {
  assert.ok(GX.timBo("giang-dong-vuong"));
  assert.match(readFileSync(new URL("../index.html", import.meta.url), "utf8"), /<option value="giang-dong-vuong">/);
});
