// Thước Lỗ Ban: so với cách tra viết riêng (đếm từng milimét), ví dụ tính tay, và số đẹp gợi ý phải rơi vào cung tốt.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const L = require("../lo-ban.js");

test("ví dụ tính tay", () => {
  // 81 cm trên thước 52,2: 81 − 52,2 = 28,8 cm; mỗi cung 6,525 cm; 28,8 / 6,525 = 4,4 → cung thứ 5, Nhân lộc.
  assert.deepEqual([L.tra("522", 810).cung, L.tra("522", 810).tot], ["Nhân lộc", true]);
  // 127 cm trên thước 38,8: 127 − 3×38,8 = 10,6 cm; mỗi cung 3,88; 10,6 / 3,88 = 2,7 → cung thứ 3, Vượng.
  assert.equal(L.tra("388", 1270).cung, "Vượng");
  // 60 cm trên thước 42,9: 60 − 42,9 = 17,1; mỗi cung 5,3625; 17,1 / 5,3625 = 3,2 → cung thứ 4, Nghĩa.
  assert.equal(L.tra("429", 600).cung, "Nghĩa");
});

test("0 đến 300 cm, ba thước: khớp cách đếm viết riêng; cung tốt xấu đúng thứ tự thước in", () => {
  const TOT = { "522": [1, 0, 0, 1, 1, 0, 0, 1], "429": [1, 0, 0, 1, 1, 0, 0, 1], "388": [1, 0, 1, 0, 1, 1, 0, 1, 0, 1] };
  const DAI = { "522": 522, "429": 429, "388": 388 };
  for (const k of Object.keys(DAI)) for (let mm = 0; mm <= 3000; mm++) {
    const n = TOT[k].length;
    let i = 0; while ((i + 1) * DAI[k] <= (mm % DAI[k]) * n) i++;  // đếm nguyên, tránh sai số chia
    const r = L.tra(k, mm);
    assert.equal(r.thu, i + 1, `${k} ${mm}`);
    assert.equal(r.tot, Boolean(TOT[k][i]), `${k} ${mm}`);
  }
});

test("số đẹp gợi ý nằm trong cung tốt, kẹp hai bên số đã nhập", () => {
  for (const k of ["522", "429", "388"]) for (let mm = 100; mm <= 2500; mm += 37) {
    const g = L.ganNhat(k, mm);
    for (const v of [g.nho, g.lon]) assert.ok(v == null || L.tra(k, v).tot, `${k} ${mm} → ${v}`);
    assert.ok(g.nho <= mm && g.lon >= mm);
  }
});
