import assert from "node:assert/strict";
import { test } from "node:test";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const VK = require("../van-khan.js");
const info = (o = {}) => ({ hoTen: "Đoàn Văn A", diaChi: "Số 1 phố X", lunar: { day: 15, month: 1, year: 2026, leap: false }, canChiNam: "Bính Ngọ", ...o });

test("văn khấn: mỗi bài điền đủ tên, địa chỉ, ngày âm lịch", () => {
  for (const b of VK.BAI) {
    const r = VK.soan(b.ma, info());
    const chu = VK.vanBan(r);
    assert.match(chu, /Đoàn Văn A/, b.ma);
    assert.match(chu, /Số 1 phố X/, b.ma);
    assert.match(chu, /tháng Giêng năm Bính Ngọ/, b.ma);
    assert.ok(!/undefined|NaN|null/.test(chu), b.ma);
  }
});

test("văn khấn: để trống thì có chỗ tự điền, tên ngày âm đúng", () => {
  const r = VK.soan("mung1-ram", info({ hoTen: "", diaChi: " ", lunar: { day: 1, month: 12, year: 2026 } }));
  assert.match(VK.vanBan(r), /Tín chủ con là …+, ngụ tại …+\./);
  assert.match(VK.vanBan(r), /ngày mùng Một tháng Chạp/);
  assert.equal(r.goiY, "");
  assert.ok(VK.soan("mung1-ram", info({ lunar: { day: 7, month: 3, year: 2026 } })).goiY);
  assert.equal(VK.tenNgay(15), "Rằm");
  assert.equal(VK.tenNgay(10), "mùng Mười");
  assert.equal(VK.tenNgay(23), "23");
  assert.equal(VK.soan("khong-co", info()), null);
});

test("văn khấn: nhớ tên, địa chỉ trên máy và xóa được", () => {
  const m = new Map();
  const kho = { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
  assert.equal(VK.docNguoi(kho), null);
  VK.luuNguoi(kho, { hoTen: "A", diaChi: "B", khac: "x" });
  assert.deepEqual(VK.docNguoi(kho), { hoTen: "A", diaChi: "B" });
  VK.xoaNguoi(kho);
  assert.equal(VK.docNguoi(kho), null);
});
