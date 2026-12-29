// Phần mở rộng của mục Đình đền chùa: đủ số lượng, đúng trường, mỗi mục có nguồn và nhãn chưa xác minh.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const data = require("../dinh-den-chua-mo-rong.js");
const goc = require("../dinh-den-chua-data.js");
const co = require("../dinh-den-chua-co.js");
const LOAI = new Set(["chua", "den", "dinh", "phu", "mieu", "khac"]);

test("đủ số mục, mã không trùng trong và ngoài phần mở rộng", () => {
  assert.ok(data.diTich.length >= 380, String(data.diTich.length));
  assert.ok(data.than.length >= 35 && data.dienTich.length >= 25 && data.leHoi.length >= 14);
  for (const nhom of ["diTich", "than", "dienTich", "leHoi"]) {
    const ma = [goc, co, data].flatMap((b) => (b[nhom] || []).map((m) => m.ma));
    assert.equal(new Set(ma).size, ma.length, nhom);
  }
});

test("mỗi mục có tên, nội dung, nguồn HTTPS và nhãn xác minh", () => {
  for (const [nhom, truong] of [["diTich", "lichSu"], ["than", "suTich"], ["dienTich", "ke"], ["leHoi", "ke"]]) {
    for (const m of data[nhom]) {
      assert.match(m.ma, /^[a-z0-9-]+$/, m.ma);
      assert.ok(m.ten && typeof m[truong] === "string" && (m[truong] || m.truyenThuyet || m.leHoi || m.tho?.length), m.ma);
      assert.match(m.xacMinh, /^(Chưa xác minh|Đã đối chiếu)/, m.ma);
      assert.ok(m.nguon.length && m.nguon.every((n) => n.ten && /^https:\/\//.test(n.url)), m.ma);
      assert.doesNotMatch(JSON.stringify(m), /undefined|\[\[|\{\{|<ref|\bnull\b/, m.ma);
      if (nhom === "diTich") assert.ok(LOAI.has(m.loai) && m.noi && Array.isArray(m.tho), m.ma);
    }
  }
});

test("tệp được nạp trong tab Đình đền chùa và lưu ngoại tuyến", () => {
  const doc = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
  assert.match(doc("../tab-lazy.js"), /dinh-den-chua-mo-rong\.js/);
  assert.match(doc("../service-worker.js"), /dinh-den-chua-mo-rong\.js/);
  assert.match(doc("../index.html"), /id="dtXemThem"/);
});
