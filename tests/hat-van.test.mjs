import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const H = require("../hat-van.js");

test("mỗi bản văn có ít nhất hai nguồn đối chiếu và lời không rỗng", () => {
  assert.ok(H.BAI.length >= 1);
  for (const b of H.BAI) {
    assert.ok(b.nguon.length >= 2, b.ten);
    for (const k of b.nguon) assert.ok(H.NGUON[k], k);
    assert.ok(H.NHOM.includes(b.nhom), b.nhom);
    for (const x of b.ban) {
      assert.ok(x.loi.length >= 20, `${b.ten} ${x.ten}`);
      for (const c of x.loi) assert.ok(c.trim() && c.split(/\s+/).length <= 12, c);
    }
  }
});

test("Cô Đôi Thượng Ngàn khớp câu đầu, câu cuối của hai nguồn (daomautuphu.vn, Wikia Đạo Mẫu)", () => {
  const b = H.tim("co-doi-thuong-ngan");
  const [b1, b2] = b.ban;
  assert.equal(b1.loi.length, 68);
  assert.equal(b2.loi.length, 76);
  assert.equal(b1.loi[1], "Tấu Cô Đôi Thượng đại tài hái hoa");
  assert.equal(b1.loi.at(-1), "Độ cho đồng tử an khang đời đời.");
  assert.equal(b2.loi[0], "Đứng trên ngàn rừng xanh ngan ngát");
  assert.equal(b2.loi.at(-1), "Hây hây ngày Thuấn tháng Nghiêu thọ trường.");
  assert.ok(b.ghiChu.includes("Bồng Lai là cảnh Thiên Thai"));
});

test("lời văn được thoát ký tự HTML khi hiển thị", () => {
  const h = H.html({ ten: "<b>", ban: [{ ten: "x", loi: ["a<b"] }], nguon: ["dm", "fd"] });
  assert.ok(!h.includes("<b>") && h.includes("a&lt;b"));
});
