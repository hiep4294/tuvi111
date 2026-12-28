// Mẫu thương: đối chiếu bảng theo mùa và quy tắc 18 ngày thổ vượng với 協紀辨方書 (quyển 1, 5) và 選擇要略; không đổi điểm ngày.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const L = require("../lich-ngay-tot.js");
const NGUON = readFileSync(new URL("./fixtures/mau-thuong-nguon.txt", import.meta.url), "utf8");
const HAN_CHI = "子丑寅卯辰巳午未申酉戌亥";
const chiSo = (s) => [...s].map((c) => HAN_CHI.indexOf(c)).filter((x) => x >= 0).sort((a, b) => a - b);

test("Mẫu thương: hai bản cùng bảng theo mùa, cùng Tỵ Ngọ khi thổ vượng", () => {
  const hk = NGUON.match(/歴例曰春(\S+?)夏(\S+?)秋(\S+?)冬(\S+?)土王後(\S\S)/);
  const yl = NGUON.match(/\|母倉\{\{\*\|土王後用(\S)，(\S)日。[^}]*\}\}\|\|(\S+?)\|\|(\S+?)\|\|(\S+?)\|\|(\S+)/);
  assert.ok(hk && yl);
  assert.match(NGUON, /\|\|\|春\|\|夏\|\|秋\|\|冬/);
  for (let i = 0; i < 4; i++) assert.deepEqual(chiSo(hk[i + 1]), chiSo(yl[i + 3]));
  assert.deepEqual(chiSo(hk[5]), chiSo(yl[1] + yl[2]));
  assert.match(NGUON, /土於四立之前各旺一十八日/);
  // Áp vào lịch năm 2026: mỗi ngày Mẫu thương đúng như bảng nguồn.
  const muaBang = [chiSo(hk[1]), chiSo(hk[2]), chiSo(hk[3]), chiSo(hk[4])], tv = chiSo(hk[5]);
  const lon = (jd) => L.kinhDoMatTroi(jd);
  const muaCua = (jd) => { const x = (lon(jd) - 315 + 360) % 360; return Math.floor(x / 90); };
  const jd0 = L.jdFromDate(1, 1, 2026), jd1 = L.jdFromDate(31, 12, 2026);
  let soTV = 0;
  for (let jd = jd0; jd <= jd1; jd++) {
    // Thổ vượng: còn 1..18 ngày nữa mới tới ngày một lập (ngày mặt trời qua 315°, 45°, 135°, 225°).
    let laTV = false;
    for (let k = 1; k <= 18; k++) if (muaCua(jd + k) !== muaCua(jd + k - 1)) laTV = true;
    assert.equal(L.thoVuong(jd), laTV, `jd ${jd}`);
    soTV += laTV ? 1 : 0;
    const [d, m, y] = L.jdToDate(jd);
    const a = L.analyzeDay(d, m, y);
    const chi = (jd + 1) % 12;
    const ky = laTV ? tv : muaBang[muaCua(jd)];
    assert.equal(a.catKhac.some((k) => k.ten === "Mẫu thương"), ky.includes(chi), `${d}/${m}/${y}`);
  }
  assert.equal(soTV, 72);
  assert.doesNotMatch(readFileSync(new URL("../lich-ngay-tot.js", import.meta.url), "utf8").match(/function catKhac[\s\S]*?\n  }/)[0], /score/);
});
