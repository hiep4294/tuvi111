// Ngũ hợp (Dần, Mão) và Ngũ ly / Trừ thần (Thân, Dậu): đối chiếu 欽定協紀辨方書 quyển 5, 9 với 選擇要略.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const S = require("../sao-ngay.js");
const src = readFileSync(new URL("./fixtures/ngu-hop-nguon.txt", import.meta.url), "utf8").replace(/夘/g, "卯");
const HAN_CHI = "子丑寅卯辰巳午未申酉戌亥";
const chi = (s) => [...s].map((c) => HAN_CHI.indexOf(c)).filter((x) => x >= 0).sort((a, b) => a - b);

test("Ngũ hợp, Ngũ ly: hai sách cùng chi ngày, áp đúng vào mọi tháng", () => {
  const hk = { hop: chi(src.match(/五合者(\S\S)日也/)[1]), ly: chi(src.match(/五離者(\S\S)日是也/)[1]) };
  assert.deepEqual(chi(src.match(/　　五合　+(\S+)/)[1]), hk.hop);
  assert.deepEqual(chi(src.match(/除神\}\}\{\{SK notes\|五離\}\}　+(\S+)/)[1]), hk.ly);
  assert.match(src, /以申酉日為除神與五合對衝之日/);
  const dong = src.split("\n");
  const hang = (ten) => { const i = dong.findIndex((l) => l.includes(`|${ten}{{`)); return [dong[i].split("||").slice(1), dong[i + 1].replace(/^\|/, "").split("||")].map((r) => r.map((x) => x.trim())); };
  for (const [ten, ky] of [["五合", hk.hop], ["除神", hk.ly]]) {
    const [a, b] = hang(ten);
    assert.equal(a.length, 12); assert.equal(b.length, 12);
    for (let m = 0; m < 12; m++) assert.deepEqual(chi(a[m] + b[m]), ky, `${ten} tháng ${m + 1}`);
  }
  assert.deepEqual(hk.hop, [2, 3]); assert.deepEqual(hk.ly, [8, 9]);
  const hop = S.TOT.find((t) => t[0] === "ngu-hop"), ly = S.XAU.find((t) => t[0] === "ngu-ly");
  assert.ok(hop && ly);
  for (let m = 1; m <= 12; m++) for (let x = 0; x < 60; x++) {
    const d = { m, can: x % 10, chi: x % 12 };
    assert.equal(hop[3](d), hk.hop.includes(d.chi)); assert.equal(ly[3](d), hk.ly.includes(d.chi));
  }
});
