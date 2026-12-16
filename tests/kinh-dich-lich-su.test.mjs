import assert from "node:assert/strict";
import { test } from "node:test";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const K = require("../kinh-dich.js");

test("lịch sử quẻ Kinh Dịch: lưu rồi mở lại ra đúng quẻ", () => {
  const m = new Map();
  const kho = { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
  const r1 = K.maiHoaTheoSo(12, 7, 3);
  const r2 = K.gieoDongXu([6, 7, 8, 9, 7, 8]);
  K.themLichSu(kho, r1, 1);
  K.themLichSu(kho, r2, 2);
  const ds = K.docLichSu(kho);
  assert.equal(ds.length, 2);
  const a = K.moLaiLichSu(ds[1]), b = K.moLaiLichSu(ds[0]);
  assert.equal(a.chu.so, r1.chu.so);
  assert.deepEqual(a.dong, r1.dong);
  assert.equal(a.bien?.so, r1.bien?.so);
  assert.deepEqual(a.soLieu, r1.soLieu);
  assert.equal(b.chu.so, r2.chu.so);
  assert.deepEqual(b.tosses, r2.tosses);
  for (let i = 0; i < 25; i++) K.themLichSu(kho, r1, 10 + i);
  assert.equal(K.docLichSu(kho).length, 20);
  m.set("tuvi.kinhdich.lichsu", JSON.stringify([{ t: 1, cach: "x", lines: "012101", dong: [], soLieu: {} }, { t: 1, cach: "x", lines: "010101", dong: [7], soLieu: {} }]));
  assert.deepEqual(K.docLichSu(kho), []);
  K.xoaLichSu(kho);
  assert.deepEqual(K.docLichSu(kho), []);
});
