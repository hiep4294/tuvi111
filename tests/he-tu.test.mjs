// Hệ từ thượng truyện: 12 chương, chữ Hán khớp bản Wikisource từng đoạn, âm Hán Việt đủ tiếng, mục gập trong tab Kinh Dịch.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const TT = require("../kinh-dich-tuong.js");
const NGUON = readFileSync(new URL("./fixtures/he-tu-thuong-nguon.txt", import.meta.url), "utf8").split("\n")
  .filter((l) => l && !l.startsWith("{{NoteTA") && !l.startsWith("{{Header") && l !== "''''''");
const DAU = /[，。、；？！：「」『』《》\s]/g;
const tieng = (s) => s.split(/[\s,.;:!?"'()]+/).filter(Boolean).length;

test("Hệ từ thượng: 12 chương, 25 đoạn, khớp nguồn theo đúng thứ tự và chương", () => {
  const ds = TT.heTu("thuong");
  assert.equal(ds.length, 12);
  const phang = ds.flatMap((c) => c.doan.map((p) => ({ ...p, c: c.chuong })));
  assert.equal(phang.length, 25);
  let c = 0, i = 0;
  for (const l of NGUON) {
    if (l.startsWith("==")) { c++; continue; }
    const p = phang[i++];
    assert.equal(p.c, c);
    assert.equal(p.han, l.replace("{{gap}}", ""));
    assert.equal(tieng(p.am), p.han.replace(DAU, "").length, `đoạn ${i}`);
    assert.ok(p.y.length > 20);
  }
  assert.equal(i, 25);
  assert.deepEqual(TT.heTu("ha"), []);
});

test("tab Kinh Dịch có mục Hệ từ thượng, chỉ dựng khi mở", () => {
  const kd = readFileSync(new URL("../kinh-dich.js", import.meta.url), "utf8");
  assert.match(kd, /el\("kdHeTuThuong"\)\?\.addEventListener\("toggle", moHeTu\)/);
  assert.match(readFileSync(new URL("../index.html", import.meta.url), "utf8"), /<details id="kdHeTuThuong"[^>]*data-thien="thuong"/);
});
