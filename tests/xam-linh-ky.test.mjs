// Linh Kỳ Kinh: đủ 125 quẻ, âm đủ tiếng mỗi câu, cách gieo 12 quân ra đúng số quẻ.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const bo = require("../xam-linh-ky.js");
const GX = require("../giai-xam.js");

test("đủ 125 quẻ, âm đủ tiếng từng câu, có ý và lời khuyên riêng", () => {
  assert.equal(bo.the.length, 125);
  assert.equal(bo.soThe, 125);
  const khuyen = new Set(), ten = new Set();
  for (let n = 1; n <= 125; n++) {
    const t = GX.docThe(bo, n);
    assert.equal(t.so, n);
    assert.match(t.tich, /^Quẻ .+ \(\p{Script=Han}+卦\), tượng .+ \(\p{Script=Han}+之象\), /u, `quẻ ${n}`);
    assert.equal(t.tho.length, t.am.length, `quẻ ${n}`);
    assert.ok(t.tho.length >= 8, `quẻ ${n}`);
    t.tho.forEach((c, i) => {
      assert.match(c, /^\p{Script=Han}+$/u, `quẻ ${n} câu ${i + 1}`);
      assert.equal(t.am[i].split(" ").length, [...c].length, `quẻ ${n} câu ${i + 1}`);
    });
    assert.ok(t.y.length > 40 && t.khuyen.length > 40, `quẻ ${n}`);
    khuyen.add(t.khuyen); ten.add(t.tich);
  }
  assert.equal(khuyen.size, 125);
  assert.equal(ten.size, 125);
});

test("số quân ngửa ra đúng số quẻ, mỗi thế một quẻ", () => {
  const thay = new Set();
  for (let a = 0; a <= 4; a++) for (let b = 0; b <= 4; b++) for (let c = 0; c <= 4; c++) {
    const so = GX.queTuQuan(a, b, c);
    thay.add(so);
    const the = [[a, "thượng"], [b, "trung"], [c, "hạ"]].filter(([k]) => k).map(([k, x]) => `${k} ${x}`).join(" ") || "cả 12 quân úp";
    assert.ok(GX.docThe(bo, so).tich.endsWith(`, ${the}`), `${a}${b}${c} ra ${so}`);
  }
  assert.equal(thay.size, 125);
  assert.equal(Math.max(...thay), 125);
});

test("gieo quân: tất cả úp ra quẻ 125, tất cả ngửa ra quẻ 64, bộ khác vẫn rút đều", () => {
  const info = GX.timBo("linh-ky");
  assert.equal(GX.rutThe(info, () => 0), 125);
  assert.equal(GX.rutThe(info, () => 0.99), 64);
  assert.equal(GX.rutThe(GX.timBo("quan-am"), () => 0.99), 100);
});

test("bộ có trong danh sách, ô chọn và tệp ngoại tuyến", () => {
  const doc = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
  assert.match(doc("../index.html"), /<option value="linh-ky">/);
  assert.match(doc("../service-worker.js"), /xam-linh-ky\.js/);
  assert.match(GX.timBo("linh-ky").xacMinh, /^Đã đối chiếu hai bản/);
});
