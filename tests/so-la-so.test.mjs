import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const S = require("../so-la-so.js");

const a = { name: "Hiệp", gender: 1, birthDate: "1990-03-12", hour: 7, minute: 5, annualYear: 2027, tuHoaMethod: "toan_thu" };
const b = { name: "Bé", gender: -1, birthDate: "2024-06-01", hour: 23, minute: 30, annualYear: 2027, tuHoaMethod: "nam_phai_viet" };

test("sổ lá số: thêm, bỏ trùng, xóa, nhãn", () => {
  let ds = S.them([], a);
  ds = S.them(ds, b);
  assert.deepEqual(ds.map(h => h.name), ["Bé", "Hiệp"]);
  ds = S.them(ds, { ...a, annualYear: 2028 });
  assert.equal(ds.length, 2, "cùng người cùng giờ sinh thì thay, không nhân đôi");
  assert.equal(ds[0].annualYear, 2028);
  assert.equal(S.nhan(ds[1]), "Bé — 01/06/2024 23:30 — Nữ");
  assert.deepEqual(S.xoa(ds, 0).map(h => h.name), ["Bé"]);
  assert.throws(() => S.them(ds, { ...a, hour: 24 }));
  let nhieu = [];
  for (let i = 0; i < S.TOI_DA; i++) nhieu = S.them(nhieu, { ...b, name: "Người " + i });
  assert.throws(() => S.them(nhieu, { ...b, name: "Người mới" }), /Sổ đã đủ/, "đầy thì từ chối, không lặng lẽ bỏ người cũ");
  assert.equal(S.them(nhieu, { ...b, name: "Người 0", annualYear: 2030 }).length, S.TOI_DA, "người đã có vẫn cập nhật được");
  const gop = [...nhieu, { ...b, name: "Gộp từ tệp" }];
  assert.equal(S.them(gop, { ...b, name: "Người 1" }).length, S.TOI_DA + 1, "gộp quá số thì không cắt bớt ai");
});

test("sổ lá số: dữ liệu hỏng trong máy không làm vỡ app", () => {
  const kho = v => ({ getItem: () => v });
  assert.deepEqual(S.doc(kho("{hỏng")), []);
  assert.deepEqual(S.doc(kho('{"a":1}')), []);
  assert.deepEqual(S.doc(kho(JSON.stringify([a, { birthDate: "x" }]))).map(h => h.name), ["Hiệp"]);
});
