import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const bo = require("../xam-thien-hau-100.js");
const GX = require("../giai-xam.js");

const dong = readFileSync(new URL("./fixtures/thien-hau-100-nguon.txt", import.meta.url), "utf8").split("\n").filter((l) => /^[gt]\t/.test(l));
const G = dong.filter((l) => l[0] === "g").map((l) => l.slice(2).split("/").slice(1).join(""));
const T = dong.filter((l) => l[0] === "t").map((l) => l.slice(2));

test("đủ 100 thẻ, mỗi thẻ 4 câu 7 chữ và 4 câu âm Hán Việt 7 tiếng", () => {
  assert.equal(bo.the.length, 100);
  for (let n = 1; n <= 100; n++) {
    const t = GX.docThe(bo, n);
    assert.equal(t.so, n);
    assert.equal(t.tho.length, 4);
    t.tho.forEach((c, i) => {
      assert.equal([...c].length, 7, `thẻ ${n} câu ${i + 1}`);
      assert.equal(t.am[i].split(" ").length, 7, `thẻ ${n} âm câu ${i + 1}`);
    });
    assert.ok(t.y && t.khuyen, `thẻ ${n} thiếu lời`);
  }
});

test("từng chữ thơ khớp ít nhất một trong hai nguồn, và đa số thẻ khớp nguồn temples.tw", () => {
  assert.equal(G.length, 100);
  assert.equal(T.length, 100);
  let giongT = 0;
  for (let n = 1; n <= 100; n++) {
    const s = GX.docThe(bo, n).tho.join("");
    for (let j = 0; j < 28; j++) assert.ok(s[j] === G[n - 1][j] || s[j] === T[n - 1][j], `thẻ ${n} chữ ${j + 1}: ${s[j]}`);
    if (s === T[n - 1]) giongT++;
  }
  assert.ok(giongT >= 60, `chỉ ${giongT} thẻ trùng temples.tw`);
});

test("thẻ 1 và thẻ 100 đúng nguyên văn", () => {
  assert.equal(GX.docThe(bo, 1).tho[0], "曉日瞳瞳萬象融");
  assert.equal(GX.docThe(bo, 100).tho.join(""), "此籤一百最難逢氣象巍峨實不同識得謙沖持滿意萬人頭上逞英雄");
  assert.ok(GX.timBo("thien-hau-100"));
});

test("81 thẻ hai nguồn chép khác chữ đều hiện ghi chú dị bản, thẻ khớp hoàn toàn thì không", () => {
  let lech = 0;
  for (let n = 1; n <= 100; n++) {
    const khac = G[n - 1] !== T[n - 1];
    if (khac) lech++;
    const h = GX.htmlThe(bo, GX.docThe(bo, n));
    assert.equal(h.includes("Dị bản:"), khac, `thẻ ${n}`);
  }
  assert.equal(lech, 81);
  assert.ok(GX.htmlThe(bo, GX.docThe(bo, 7)).includes("滿日風雲咫尺遠"));
});
