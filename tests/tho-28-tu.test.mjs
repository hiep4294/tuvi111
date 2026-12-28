// Lời thơ 28 sao (Ngọc Hạp Ký): đủ 28 sao, chữ Hán khớp bản Wikisource, đúng thứ tự sao, tốt xấu khớp bảng sao, âm Hán Việt đủ 56 tiếng.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const L = require("../lich-ngay-tot.js");
const dong = readFileSync(new URL("./fixtures/tho-28-tu-nguon.txt", import.meta.url), "utf8").split("\n").filter((l) => l && !l.startsWith("=="));
const THU_TU = "角亢氐房心尾箕斗牛女虛危室壁奎婁胃昴畢觜參井鬼柳星張翼軫";
const TOT = [1, -1, -1, 1, -1, 1, 1, 1, -1, -1, -1, -1, 1, 1, -1, 1, 1, -1, 1, -1, 1, 1, -1, -1, -1, 1, -1, 1];
const DAU = /[，。、；？！：\s]/g;
const tieng = (s) => s.split(/[\s,.;:!?"'()]+/).filter(Boolean).length;

test("28 sao có lời thơ khớp nguồn, đúng sao, tốt xấu khớp", () => {
  assert.equal(L.THO_TU.length, 28);
  const nguon = {};
  for (let i = 0; i < 84; i += 3) nguon[dong[i][0].replace("鬥", "斗")] = { tho: dong[i + 1] + dong[i + 2], tot: /吉$/.test(dong[i].trim()) ? 1 : -1 };
  [...THU_TU].forEach((c, i) => {
    const t = L.thoTu(i);
    assert.equal(t.han, nguon[c].tho, c);
    assert.equal(nguon[c].tot, TOT[i], c);
    assert.equal(t.han.replace(DAU, "").length, 56, c);
    assert.equal(tieng(t.am), 56, c);
    assert.ok(t.y.length > 40);
  });
});

test("xem ngày có lời thơ của sao trong ngày", () => {
  const a = L.analyzeDay(1, 1, 2000);
  assert.equal(a.sao.ten, "Vị");
  assert.match(a.sao.tho.han, /^胃星造作/);
  assert.match(readFileSync(new URL("../lich-ui.js", import.meta.url), "utf8"), /Lời thơ sao \$\{esc\(a\.sao\.ten\)\} \(Ngọc Hạp Ký\)/);
});
