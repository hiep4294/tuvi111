// Thuận lý / nghịch lý và tên nạp âm. Năm ca dưới đây đối chiếu với lá số lập trên tracuutuvi.com (12/2026, ngày sinh giả):
// trang đó xét âm dương NĂM SINH với âm dương CUNG MỆNH, không xét giới tính.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const api = require("../engine-js/web-api.js");
const A = require("../engine-js/am-duong.js");
const V = require("../van-han.js");

const lap = (gender, year, month, day, hour) => api.generateChart({ name: "", gender, day, month, year, hour, minute: 30, annual_year: 2026 }).chart;

test("thuận lý: khớp 5 lá số TraCuuTuVi, có cả Dương nữ và Âm nam", () => {
  const ca = [
    [-1, 1990, 5, 15, 8, "Canh Ngọ", "Sửu", "nghịch"], // Dương nữ
    [1, 1990, 5, 15, 8, "Canh Ngọ", "Sửu", "nghịch"],
    [1, 1991, 8, 20, 0, "Tân Mùi", "Thân", "nghịch"], // Âm nam
    [1, 1991, 8, 20, 2, "Tân Mùi", "Mùi", "thuận"], // Âm nam
    [-1, 1990, 5, 15, 10, "Canh Ngọ", "Tý", "thuận"], // Dương nữ
  ];
  for (const [g, y, m, d, h, nam, menh, ket] of ca) {
    const c = lap(g, y, m, d, h);
    assert.equal(c.heaven.year_can_chi, nam);
    assert.equal(c.palaces.find((p) => p.palace_name === "Mệnh").branch_name, menh);
    assert.equal(c.heaven.am_duong_menh, `Âm dương ${ket} lý`, `${nam} giới ${g} Mệnh ${menh}`);
  }
});

test("thuận lý: cùng ngày giờ thì nam nữ như nhau, đúng với mọi năm và mọi giờ", () => {
  for (let y = 1984; y < 1996; y++) for (let h = 0; h < 24; h += 2) {
    const nam = lap(1, y, 6, 10, h).heaven, nu = lap(-1, y, 6, 10, h).heaven;
    assert.equal(nam.am_duong_menh, nu.am_duong_menh);
    const cungDuong = nam.menh_branch % 2 === 1, namDuong = nam.am_duong_year === "Dương";
    assert.equal(nam.am_duong_menh, cungDuong === namDuong ? "Âm dương thuận lý" : "Âm dương nghịch lý");
  }
});

test("nạp âm: đủ 60 hoa giáp, đúng tên như bảng của van-han.js, không còn chữ Đ sai mã", () => {
  for (let i = 0; i < 60; i++) {
    const ten = A.nguHanhNapAm((i % 12) + 1, (i % 10) + 1, true);
    assert.ok(!ten.includes("\u00d0"), ten);
    assert.equal(ten, V.napAm(1984 + i).ten.toLocaleUpperCase("vi"), `hoa giáp thứ ${i + 1}`);
  }
});
