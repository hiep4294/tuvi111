// Thuyết quái truyện: 11 chương, chữ Hán khớp bản Wikisource từng dòng, âm Hán Việt đủ tiếng, mục gập trong tab Kinh Dịch.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const TT = require("../kinh-dich-tuong.js");
const NGUON = readFileSync(new URL("./fixtures/thuyet-quai-nguon.txt", import.meta.url), "utf8").split("\n").filter((l) => l && !l.startsWith("{{"));
const DAU = /[，。、；？！：「」《》\s]/g;
const tieng = (s) => s.split(/[\s,.;:!?"()]+/).filter(Boolean).length;

test("Thuyết quái: 11 chương, 50 đoạn, khớp nguồn theo đúng thứ tự và chương", () => {
  const ds = TT.thuyetQuai();
  assert.equal(ds.length, 11);
  const phang = ds.flatMap((c) => c.doan.map((p) => ({ ...p, c: c.chuong })));
  assert.equal(phang.length, 50);
  let c = 0, i = 0;
  for (const l of NGUON) {
    if (l.startsWith("==")) { c++; continue; }
    const p = phang[i++];
    assert.equal(p.c, c);
    assert.equal(p.han, l.replace(/^:/, "").replaceAll("'''", "").replace("-{", "").replace("}-", ""));
    assert.equal(tieng(p.am), p.han.replace(DAU, "").length, `đoạn ${i}`);
    assert.ok(p.y.length > 10);
  }
  assert.equal(i, 50);
});

test("tab Kinh Dịch có mục Thuyết quái, chỉ dựng khi mở", () => {
  const kd = readFileSync(new URL("../kinh-dich.js", import.meta.url), "utf8");
  assert.match(kd, /el\("kdThuyetQuai"\)\?\.addEventListener\("toggle", moThuyetQuai\)/);
  assert.match(readFileSync(new URL("../index.html", import.meta.url), "utf8"), /<details id="kdThuyetQuai"/);
});
