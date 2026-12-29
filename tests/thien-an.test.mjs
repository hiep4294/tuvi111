// Thiên ân: đối chiếu 15 ngày với bản gốc 欽定協紀辨方書 (quyển 5, 9) và 選擇要略 trên Wikisource.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const S = require("../sao-ngay.js");
const src = readFileSync(new URL("./fixtures/thien-an-nguon.txt", import.meta.url), "utf8");
const CAN = "甲乙丙丁戊己庚辛壬癸", CHI = "子丑寅卯辰巳午未申酉戌亥";
const chuan = (s) => s.replace(/夘/g, "卯");
const tim = (s) => { const o = []; for (let i = 0; i + 1 < s.length; i++) { const c = CAN.indexOf(s[i]), k = CHI.indexOf(s[i + 1]); if (c >= 0 && k >= 0) o.push(c * 12 + k); } return o; };

test("Thiên ân: hai bản liệt kê và quy tắc 歴例 cho cùng 15 ngày", () => {
  const dong = src.split("\n");
  const i9 = dong.findIndex((l) => l.startsWith("天恩　"));
  const b9 = tim(chuan(dong.slice(i9, i9 + 3).join("")));
  const iY = dong.findIndex((l) => l.startsWith("天恩{{"));
  const bY = tim(chuan(dong[iY + 1]));
  // 歴例: 甲子至戊辰, 己卯至癸未, 己酉至癸丑 (bản số viết 巳 thay 己).
  const day = (a, n) => Array.from({ length: n }, (_, j) => a + j);
  const sau = (c, k) => { for (let x = 0; x < 60; x++) if (x % 10 === c && x % 12 === k) return x; };
  const quyTac = [...day(sau(0, 0), 5), ...day(sau(5, 3), 5), ...day(sau(5, 9), 5)];
  assert.match(src, /甲子至戊辰巳卯至癸未巳酉至癸丑凡一十五日/);
  const toChiSo = (l) => l.map((x) => { const c = Math.floor(x / 12), k = x % 12; for (let y = 0; y < 60; y++) if (y % 10 === c && y % 12 === k) return y; }).sort((a, b) => a - b);
  const q9 = toChiSo(b9), qY = toChiSo(bY);
  assert.equal(q9.length, 15);
  assert.deepEqual(q9, qY);
  assert.deepEqual(q9, quyTac.sort((a, b) => a - b));
  const sao = S.TOT.find((t) => t[0] === "thien-an");
  assert.ok(sao);
  for (let x = 0; x < 60; x++) {
    const co = sao[3]({ m: 1, can: x % 10, chi: x % 12 });
    assert.equal(co, q9.includes(x), `ngày số ${x}`);
  }
});
