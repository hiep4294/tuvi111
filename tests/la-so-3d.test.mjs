import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { TRANG } from "../dong-goi.mjs";
const require = createRequire(import.meta.url);
const L = require("../la-so-3d.js"), TL = require("../tab-lazy.js");
const { quanHe, mucSang, gocToi, toaDo, CSS } = L._tinh;
const doc = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");

test("3D nhẹ, chỉ nạp khi bấm, vẫn lưu ngoại tuyến", () => {
  assert.ok(statSync(new URL("../la-so-3d.js", import.meta.url)).size < 25 * 1024);
  assert.ok(!TRANG.includes("la-so-3d.js"));
  assert.ok(!Object.values(TL.NHOM).flat().some((s) => s.startsWith("la-so-3d")), "không được nạp nền");
  assert.ok(!doc("index.html").includes("la-so-3d.js"));
  assert.ok(doc("service-worker.js").includes(`"./${TL.LA_SO_3D}"`));
  assert.match(doc("service-worker.js"), /isVersionedCore = .*la-so-3d\\\.js/);
  assert.match(doc("index.html"), /id="nut3D"[^>]*aria-pressed="false"/);
});

test("tam hợp cách bốn cung, xung chiếu cách sáu cung", () => {
  assert.deepEqual(quanHe(1), { tamHop: [5, 9], xung: 7 }); // Tý: Thìn, Thân; Ngọ
  assert.deepEqual(quanHe(12), { tamHop: [4, 8], xung: 6 }); // Hợi: Mão, Mùi; Tỵ
});

test("độ cao theo sao chính sáng nhất, không tính sao phụ", () => {
  const s = (saoDacTinh, nature = "main") => ({ saoDacTinh, nature });
  assert.equal(mucSang({ stars: [s("H"), s("M")] }), 4);
  assert.equal(mucSang({ stars: [s("H"), s("M", "good")] }), 0);
  assert.equal(mucSang({ stars: [] }), 0);
});

test("xoay đưa đúng cung ra trước theo đường ngắn nhất", () => {
  for (let b = 1; b <= 12; b++) for (const x of [0, 95, -400, 721]) {
    const g = gocToi(b, x), p = toaDo(b, g, 40, 100, 0);
    assert.ok(Math.abs(g - x) <= 180);
    assert.ok(Math.abs(p.x) < 1e-6 && p.z > 0);
  }
});

test("chiều các cung giống bản phẳng; cao hơn thì nổi lên trên", () => {
  // Bản phẳng: Tý ở dưới, Mão bên trái, Ngọ ở trên, Dậu bên phải.
  assert.ok(toaDo(4, 0, 0, 100, 0).x < -99 && toaDo(10, 0, 0, 100, 0).x > 99);
  assert.ok(toaDo(1, 0, 0, 100, 0).y > 99 && toaDo(7, 0, 0, 100, 0).y < -99);
  assert.ok(toaDo(1, 0, 40, 100, 50).y < toaDo(1, 0, 40, 100, 0).y);
});

test("bản in dùng bản phẳng; tôn trọng giảm chuyển động; dừng khi khuất", () => {
  assert.match(CSS, /@media print\{\.ls3d\{display:none!important\}\}/);
  assert.match(CSS, /@media screen\{\.dang-3d \.tuvi-board/);
  const ma = doc("la-so-3d.js");
  for (const t of ["prefers-reduced-motion", "IntersectionObserver", "visibilitychange"]) assert.ok(ma.includes(t), t);
});
