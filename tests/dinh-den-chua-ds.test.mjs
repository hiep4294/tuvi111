// Di tích lấy từ các danh sách di tích, tách theo ba miền: đủ số, không trùng, đúng miền, gộp được vào tab.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const MIEN = {
  bac: ["Hà Nội", "Hải Phòng", "Quảng Ninh", "Bắc Ninh", "Hưng Yên", "Ninh Bình", "Phú Thọ", "Thái Nguyên", "Tuyên Quang", "Lào Cai", "Lạng Sơn", "Cao Bằng", "Điện Biên", "Lai Châu", "Sơn La"],
  trung: ["Thanh Hóa", "Nghệ An", "Hà Tĩnh", "Quảng Trị", "Huế", "Đà Nẵng", "Quảng Ngãi", "Gia Lai", "Khánh Hòa", "Đắk Lắk", "Lâm Đồng"],
  nam: ["Hồ Chí Minh", "Đồng Nai", "Tây Ninh", "Đồng Tháp", "An Giang", "Vĩnh Long", "Cần Thơ", "Cà Mau"],
};
const ds = Object.fromEntries(Object.keys(MIEN).map((k) => [k, require(`../dinh-den-chua-ds-${k}.js`)]));
const moRong = require("../dinh-den-chua-mo-rong.js"), goc = require("../dinh-den-chua-data.js"), co = require("../dinh-den-chua-co.js");
const LOAI = new Set(["chua", "den", "dinh", "phu", "mieu", "khac"]);
const tatCa = Object.values(ds).flat();
const tinhCuoi = (noi) => {
  let tot = null, vt = -1;
  for (const t of Object.values(MIEN).flat()) { const i = noi.lastIndexOf(t); if (i > vt) { vt = i; tot = t; } }
  return tot;
};

test("đủ số mục và mã không trùng với mọi phần dữ liệu khác", () => {
  assert.ok(tatCa.length >= 1000, String(tatCa.length));
  const ma = [goc.diTich, co.diTich || [], moRong.diTich, tatCa].flat().map((m) => m.ma);
  assert.equal(new Set(ma).size, ma.length);
});

test("mỗi mục nằm đúng tệp miền và có đủ trường, nguồn, nhãn chưa xác minh", () => {
  for (const [mien, ds1] of Object.entries(ds)) {
    for (const m of ds1) {
      assert.ok(MIEN[mien].includes(tinhCuoi(m.noi)), `${mien}: ${m.ma} ${m.noi}`);
      assert.match(m.ma, /^[a-z0-9-]+$/, m.ma);
      assert.ok(m.ten && LOAI.has(m.loai) && Array.isArray(m.tho) && m.lichSu, m.ma);
      assert.match(m.xacMinh, /^Chưa xác minh/, m.ma);
      assert.match(m.nguon[0].ten, /^Wikipedia tiếng Việt: Danh sách/, m.ma);
      assert.ok(m.nguon.every((n) => n.ten && /^https:\/\//.test(n.url)), m.ma);
      assert.doesNotMatch(JSON.stringify(m), /undefined|\[\[|\{\{|<ref|\bnull\b/, m.ma);
    }
  }
});

test("gộp dữ liệu đưa đủ di tích các miền vào tab, các nhóm khác giữ nguyên", () => {
  const api = require("../dinh-den-chua.js");
  const gop = api.gopDuLieu(goc, co, moRong, tatCa);
  assert.equal(gop.diTich.length, goc.diTich.length + (co.diTich || []).length + moRong.diTich.length + tatCa.length);
  assert.equal(gop.than.length, goc.than.length + (co.than || []).length + moRong.than.length);
  assert.ok(gop.diTich.length >= 1549, String(gop.diTich.length));
  assert.equal(api.gopDuLieu(goc, co, moRong).diTich.length, gop.diTich.length - tatCa.length);
});

test("ba tệp miền được nạp trong tab Đình đền chùa và lưu ngoại tuyến", () => {
  const doc = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
  for (const k of Object.keys(MIEN)) {
    assert.match(doc("../tab-lazy.js"), new RegExp(`dinh-den-chua-ds-${k}\\.js\\?v=`));
    assert.match(doc("../service-worker.js"), new RegExp(`dinh-den-chua-ds-${k}\\.js\\?v=`));
  }
});
