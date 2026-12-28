import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const GX = require("../giai-xam.js");
const nguon = JSON.parse(readFileSync(new URL("./fixtures/xam-goodfate-nguon.json", import.meta.url), "utf8"));
const hang = {
  "上上": "Thượng thượng",
  "上吉": "Thượng cát",
  "中吉": "Trung cát",
  "中平": "Trung bình",
  "中下": "Trung hạ",
  "下下": "Hạ hạ",
};
const boDauCau = (chu) => chu.replace(/[\p{P}\s]/gu, "");

for (const [khoa, ma, soThe] of [
  ["zhusheng", "chu-sinh", 30],
  ["xuantian", "huyen-thien", 49],
  ["tudigong", "tho-dia", 32],
  ["baosheng", "bao-sinh", 66],
]) {
  test(`Bộ ${ma} khớp nguồn và đủ lời riêng cho ${soThe} thẻ`, () => {
    const bo = require(`../xam-${ma}.js`);
    const cacTheNguon = nguon[khoa];
    assert.equal(bo.ma, ma);
    assert.equal(bo.soThe, soThe);
    assert.equal(bo.the.length, soThe);
    assert.equal(cacTheNguon.length, soThe);
    assert.match(bo.xacMinh, /^Chưa xác minh/u);
    const daCoY = new Set();
    const daCoLoiKhuyen = new Set();

    for (const [viTri, goc] of cacTheNguon.entries()) {
      const n = viTri + 1;
      const nhan = `Thẻ ${n}`;
      assert.equal(goc.n, n, `${nhan} sai thứ tự trong nguồn`);
      assert.equal(bo.the[viTri].split("|").length, 7, `${nhan} sai số trường`);
      const the = GX.docThe(bo, n);
      assert.equal(the.so, n, `${nhan} sai số thẻ`);
      assert.equal(the.hang, hang[goc.hang], `${nhan} sai hạng`);
      const tich = the.tich.match(/ \(([^()（）]+)\)$/u);
      assert.ok(tich, `${nhan} thiếu tích chữ Hán hoặc có ngoặc lồng`);
      assert.equal(boDauCau(tich[1]), boDauCau(goc.tich), `${nhan} sai tích chữ Hán`);
      assert.deepEqual(the.tho, goc.tho, `${nhan} sai thơ`);
      assert.equal(the.am.length, goc.tho.length, `${nhan} sai số câu âm Hán Việt`);
      for (const [i, cau] of goc.tho.entries()) {
        assert.equal(the.am[i].trim().split(/\s+/u).length, [...cau].length, `${nhan} câu ${i + 1} sai số tiếng`);
      }
      const y = the.y.trim();
      const khuyen = the.khuyen.trim();
      assert.ok(y.length > 20, `${nhan} ý thơ quá ngắn`);
      assert.ok(khuyen.length > 60, `${nhan} lời khuyên quá ngắn`);
      assert.match(khuyen, /^[^.!?]+[.!?] [^.!?]+[.!?]$/u, `${nhan} lời khuyên phải có đúng hai câu`);
      assert.doesNotMatch(khuyen, /[–—]/u, `${nhan} lời khuyên có gạch ngang dài`);
      assert.ok(!daCoY.has(y), `${nhan} trùng ý thơ`);
      assert.ok(!daCoLoiKhuyen.has(khuyen), `${nhan} trùng lời khuyên`);
      daCoY.add(y);
      daCoLoiKhuyen.add(khuyen);
    }
  });
}

test("giữ dấu tiếng Việt trong lời khuyên và viết hoa tên riêng trong âm Hán Việt", () => {
  const chuSinh = require("../xam-chu-sinh.js");
  const huyenThien = require("../xam-huyen-thien.js");
  const baoSinh = require("../xam-bao-sinh.js");
  assert.equal(GX.docThe(chuSinh, 9).tich, "Lộc mã hựu thiêm kỵ (祿馬又添騎, 祿馬典故)");
  assert.match(GX.docThe(chuSinh, 29).khuyen, /chân thành hỏi và tận dụng lời chỉ dẫn/u);
  assert.deepEqual(GX.docThe(chuSinh, 29).am.slice(0, 2), ["Côn Lôn cao phong thượng", "Ngộ kiến Lữ Tiên Ông"]);
  assert.match(GX.docThe(huyenThien, 43).am[0], /Phù Tang/u);
  assert.match(GX.docThe(baoSinh, 21).am[1], /Chức Nữ/u);
  assert.match(GX.docThe(baoSinh, 46).am[2], /Thái Công/u);
  assert.match(GX.docThe(baoSinh, 66).am[0], /Lão Quân Thượng Đế/u);
});
