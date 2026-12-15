import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const CS = require("../chia-se.js");

test("link lá số: mã hóa rồi giải mã giữ nguyên thông tin", () => {
  const info = { birthDate: "1990-03-12", hour: 7, minute: 5, gender: 1, annualYear: 2027, tuHoaMethod: "toan_thu", name: "Nguyễn Văn Hiệp" };
  const khongTen = CS.giaiMa(CS.maHoa(info));
  assert.deepEqual(khongTen, { ...info, name: "" });
  const coTen = CS.giaiMa(CS.maHoa(info, { kemTen: true }));
  assert.deepEqual(coTen, info);
});

test("link lá số: từ chối dữ liệu sai hoặc lạ", () => {
  const ok = { birthDate: "2000-02-29", hour: 23, minute: 59, gender: -1, annualYear: 2026, tuHoaMethod: "nam_phai_viet" };
  assert.ok(CS.giaiMa(CS.maHoa(ok)));
  for (const sai of [
    { birthDate: "2001-02-29" }, { birthDate: "1990-13-01" }, { hour: 24 }, { minute: 60 },
    { gender: 0 }, { annualYear: 1500 }, { hour: "7.5" },
  ]) assert.equal(CS.giaiMa(CS.maHoa({ ...ok, ...sai })), null, JSON.stringify(sai));
  assert.equal(CS.giaiMa("#khac=1"), null);
  assert.equal(CS.giaiMa("#la-so=%E0%A4%A"), null);
  const la = CS.giaiMa(CS.maHoa({ ...ok, tuHoaMethod: "x" }));
  assert.equal(la.tuHoaMethod, "nam_phai_viet");
  const ten = CS.giaiMa(CS.maHoa({ ...ok, name: "<b>A</b>" }, { kemTen: true }));
  assert.equal(ten.name, "bA/b");
});
