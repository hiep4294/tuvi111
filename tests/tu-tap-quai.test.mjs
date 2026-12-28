// Tự quái truyện và Tạp quái truyện: đủ 64 quẻ, chữ Hán khớp bản Wikisource, âm Hán Việt đủ tiếng, hiển thị trong thẻ quẻ.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const TT = require("../kinh-dich-tuong.js");
const dong = (f) => readFileSync(new URL(`./fixtures/${f}`, import.meta.url), "utf8").split("\n").filter((l) => l && !l.startsWith("=="));
const TU = dong("tu-quai-nguon.txt");
const TAP = readFileSync(new URL("./fixtures/tap-quai-nguon.txt", import.meta.url), "utf8").split("==校詁版==")[0].split("\n").filter((l) => l && !l.startsWith("=="));
const DAU = /[，。、；？！：「」\s]/g;
const tieng = (s) => s.split(/[\s,.;:!?"()]+/).filter(Boolean).length;

test("Tự quái: 64 quẻ, câu nào cũng khớp nguồn, đúng thứ tự, âm đủ tiếng", () => {
  assert.equal(TU.length, 63);
  for (let so = 1; so <= 64; so++) {
    const t = TT.tuQuai(so);
    assert.ok(t, `quẻ ${so}`);
    const i = so <= 2 ? 0 : so - 2;
    assert.equal(t.han.replace(DAU, ""), TU[i].replace(DAU, ""), `quẻ ${so}`);
    assert.equal(tieng(t.am), t.han.replace(DAU, "").length, `quẻ ${so} số tiếng`);
    assert.ok(t.y.length > 15);
  }
});

test("Tạp quái: 31 câu đúng thứ tự nguồn, mỗi quẻ có đúng một câu, âm đủ tiếng", () => {
  assert.equal(TT.TAP_QUAI.length, 31);
  TT.TAP_QUAI.forEach((s, i) => {
    const [, han, am] = s.split("|");
    assert.equal(han, TAP[i], `câu ${i + 1}`);
    assert.equal(tieng(am), han.replace(DAU, "").length, `câu ${i + 1} số tiếng`);
  });
  const dem = new Map();
  TT.TAP_QUAI.forEach((s) => s.split("|")[0].split(",").forEach((q) => dem.set(+q, (dem.get(+q) || 0) + 1)));
  for (let so = 1; so <= 64; so++) {
    assert.equal(dem.get(so), 1, `quẻ ${so}`);
    assert.ok(TT.tapQuai(so).que.includes(so));
  }
  assert.match(TT.tapQuai(43).diBan, /小人道憂/);
});

test("thẻ quẻ hiện mục Tự quái và Tạp quái, tab tải bản tệp mới", () => {
  const kd = readFileSync(new URL("../kinh-dich.js", import.meta.url), "utf8");
  assert.match(kd, /\$\{vanNgonHtml\(h\.so\)\}\$\{tuTapHtml\(h\.so\)\}<\/div>/);
  assert.match(kd, /Tự quái và Tạp quái/);
  assert.match(readFileSync(new URL("../tab-lazy.js", import.meta.url), "utf8"), /"kinh-dich-tuong\.js\?v=1\.5\.0"/);
});
