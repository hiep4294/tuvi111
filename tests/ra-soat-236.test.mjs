// Rà soát v2.36: lọc di tích theo tỉnh, nhóm tab trên điện thoại, không tải sẵn dữ liệu di tích.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const D = require("../dinh-den-chua.js");
const doc = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const ds = ["bac", "trung", "nam"].flatMap((v) => require(`../dinh-den-chua-ds-${v}.js`));
const gop = D.gopDuLieu(require("../dinh-den-chua-data.js"), require("../dinh-den-chua-co.js"), require("../dinh-den-chua-mo-rong.js"), ds);

test("tỉnh: tên cuối địa chỉ thắng, tên cũ quy về tỉnh mới, không nhầm tên xã", () => {
  assert.equal(D.TINH.length, 34);
  for (const [noi, tinh] of [["Thái Nguyên, Thái Thụy, Hưng Yên", "Hưng Yên"], ["Khánh Hòa, Yên Khánh, Ninh Bình", "Ninh Bình"], ["Quy Nhơn, Bình Định", "Gia Lai"],
    ["Ninh Hoà, Khánh Hoà", "Khánh Hòa"], ["xã Tân Long, Đồng Tháp (trước đây là xã Tân Huề, huyện Thanh Bình)", "Đồng Tháp"], ["Thành phố Hồ Chí Minh; nay không còn", "Hồ Chí Minh"], ["Văn Giang", ""], ["Indonesia", ""]]) assert.equal(D.tinhCua(noi), tinh, noi);
});
test("lọc theo tỉnh: đủ 34 tỉnh có mục, tổng khớp, gần như không sót địa chỉ", () => {
  const dem = D.TINH.map((t) => { const k = D.loc(gop, { tinh: t }); assert.ok(k.length, t); assert.ok(k.every((m) => D.tinhCua(m.noi) === t)); return k.length; });
  const sot = gop.diTich.filter((m) => !D.tinhCua(m.noi));
  assert.equal(dem.reduce((a, b) => a + b, 0) + sot.length, gop.diTich.length);
  assert.ok(sot.length <= 3, sot.map((m) => m.noi).join("; "));
  assert.equal(D.loc(gop, { loaiMuc: "tucLe", tinh: "Huế" }).length, gop.tucLe.length, "mục không có địa chỉ thì bỏ qua lọc tỉnh");
});
test("bốn nhóm tab chứa đủ mọi tab, mỗi tab đúng một lần", () => {
  const tab = [...doc("index.html").matchAll(/class="tab-button[^"]*" data-tab="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(require("../tab-a11y.js").NHOM.flatMap(([, t]) => t).sort(), tab.sort());
});
test("dữ liệu di tích không nằm trong phần nạp nền", () => {
  assert.match(doc("tab-lazy.js"), /KHONG_NAP_NEN = \[[^\]]*"ditich"/);
});
