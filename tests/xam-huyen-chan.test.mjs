// Bộ xăm Huyền Chân Linh Ứng 365 thẻ (Đạo Tạng): đủ thẻ, thơ đúng bản nguồn, âm đủ tiếng mỗi câu, hạng đúng.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const bo = require("../xam-huyen-chan.js");
const GX = require("../giai-xam.js");
const NGUON = Object.fromEntries(readFileSync(new URL("./fixtures/huyen-chan-nguon.txt", import.meta.url), "utf8").trim().split("\n").map((l) => { const [n, , ten, g, p] = l.split("|"); return [n, { ten, g, p }]; }));
const DAU = /[，。、；！？,]/g;
const HANG = { "上上": "Thượng thượng", "中平": "Trung bình", "下下": "Hạ hạ", "中下": "Trung hạ", "平平": "Bình bình", "中上": "Trung thượng", "一下": "Hạ hạ" };

test("đủ 365 thẻ, thơ khớp bản Đạo Tạng, âm đủ tiếng, hạng đúng", () => {
  assert.equal(bo.the.length, 365);
  assert.equal(bo.soThe, 365);
  for (let n = 1; n <= 365; n++) {
    const t = GX.docThe(bo, n);
    assert.equal(t.so, n);
    assert.equal(t.tho.join(""), NGUON[n].p.replace(DAU, ""), `thẻ ${n}`);
    t.tho.forEach((c, i) => assert.equal(t.am[i].trim().split(/\s+/).length, [...c].length, `thẻ ${n} câu ${i + 1}`));
    // Thẻ 57: nguồn đảo tên và hạng (平平 nằm ở chỗ tên); thẻ 269: nguồn không ghi hạng.
    const g = n === 57 ? "平平" : NGUON[n].g;
    if (n === 269) assert.equal(t.hang, "");
    else { assert.equal(t.hang, HANG[g], `thẻ ${n} hạng`); assert.ok(t.nhanHang, `thẻ ${n} thiếu nhận xét hạng`); }
    assert.ok(t.tich.includes(" · "), `thẻ ${n} thiếu tên thẻ`);
    assert.ok(t.y.length > 30, `thẻ ${n} thiếu ý`);
    assert.ok(t.khuyen.length > 15, `thẻ ${n} thiếu lời khuyên`);
  }
});

test("thẻ theo giờ: 12 giờ × 30 thẻ, 5 thẻ cuối là Ngũ hành", () => {
  assert.match(GX.docThe(bo, 1).tich, /^Giờ Tý, thẻ 1 · /);
  assert.match(GX.docThe(bo, 360).tich, /^Giờ Hợi, thẻ 30 · /);
  assert.match(GX.docThe(bo, 160).tich, /^Giờ Tỵ, thẻ 10 · /);
  ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"].forEach((h, i) => assert.match(GX.docThe(bo, 361 + i).tich, new RegExp(`^Hành ${h} · `)));
});

test("mỗi chữ Hán đọc thống nhất trong bộ (trừ chữ nhiều âm hoặc chữ nguồn chép nhầm)", () => {
  const NHIEU = new Set("為將長更行朝應看相中分易問大天強貴縱教使操難好少幾樂麻恩彼懼否早己逼處".split(""));
  const doc = new Map();
  for (let n = 1; n <= 365; n++) {
    const t = GX.docThe(bo, n);
    t.tho.forEach((cau, i) => [...cau].forEach((c, k) => {
      if (NHIEU.has(c) || c === "●") return;
      const a = t.am[i].trim().split(/\s+/)[k].toLowerCase();
      if (!doc.has(c)) doc.set(c, [a, n]);
      assert.equal(a, doc.get(c)[0], `chữ ${c} ở thẻ ${n} (thẻ ${doc.get(c)[1]} đọc ${doc.get(c)[0]})`);
    }));
  }
});

test("bộ có trong danh sách và ô chọn, ghi rõ một nguồn", () => {
  assert.ok(GX.timBo("huyen-chan"));
  assert.match(bo.nguon, /chỉ có một nguồn/);
  assert.match(readFileSync(new URL("../index.html", import.meta.url), "utf8"), /<option value="huyen-chan">/);
});
