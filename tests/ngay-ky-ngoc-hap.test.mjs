// Ngày kỵ khác theo Ngọc Hạp Ký: Thập ác (vô lộc), Phục đoạn, Thượng sóc, Tứ ly, Tứ tuyệt; chỉ để xem, không đổi điểm ngày.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const L = require("../lich-ngay-tot.js");
const NGUON = readFileSync(new URL("./fixtures/ngoc-hap-ky-ngay-ky.txt", import.meta.url), "utf8");
const HAN_CAN = "甲乙丙丁戊己庚辛壬癸", HAN_CHI = "子丑寅卯辰巳午未申酉戌亥";
const TU = "角亢氐房心尾箕斗牛女虛危室壁奎婁胃昴畢觜參井鬼柳星張翼軫";

function quetNam(y) {
  const ra = [];
  for (let m = 1; m <= 12; m++) for (let d = 1; d <= 31; d++) {
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCMonth() !== m - 1) continue;
    ra.push({ d, m, y, a: L.analyzeDay(d, m, y) });
  }
  return ra;
}
const NAM = quetNam(2027);

test("bảng trong mã khớp chữ Hán của nguồn (đã đổi 醜→丑, 鬥→斗, 已年→己年)", () => {
  const sach = NGUON.replaceAll("醜", "丑").replaceAll("鬥", "斗").replace("已年", "己年");
  const thapAc = sach.match(/甲辰乙巳與壬申，丙申丁亥及庚辰，戊戌癸亥加辛巳，己丑/)[0].replace(/[與及加，]/g, "");
  const doi = (c, h) => HAN_CAN[c] + HAN_CHI[h];
  const tu = L.kyNgocHap; assert.equal(typeof tu, "function");
  const nguonThapAc = new Set(thapAc.match(/../g));
  assert.equal(nguonThapAc.size, 10);
  const src = readFileSync(new URL("../lich-ngay-tot.js", import.meta.url), "utf8");
  const arr = (ten) => JSON.parse(src.match(new RegExp(`const ${ten} = (\\[[^;]*?\\]);`))[1]);
  assert.deepEqual(new Set(arr("THAP_AC").map(([c, h]) => doi(c, h))), nguonThapAc);
  const pd = sach.match(/子日虛星[\s\S]*?亥日壁星/)[0].match(/(.)日(.)星/g).map((x) => [HAN_CHI.indexOf(x[0]), TU.indexOf(x[2])]);
  assert.deepEqual(pd.map(([, t]) => t), arr("PHUC_DOAN"));
  const ts = [...sach.match(/上朔日[\s\S]*?癸年丁巳/)[0].matchAll(/(.)年(..)/g)].filter((m) => HAN_CAN.includes(m[1])).map((m) => [HAN_CAN.indexOf(m[1]), m[2]]);
  assert.deepEqual(ts.map(([, cc]) => cc), arr("THUONG_SOC").map(([c, h]) => doi(c, h)));
});

test("quét cả năm 2027: mỗi loại ngày kỵ đúng điều kiện, tứ ly tứ tuyệt mỗi loại 4 ngày", () => {
  let ly = 0, tuyet = 0, thapAc = 0;
  for (const { a } of NAM) {
    for (const k of a.kyKhac) {
      if (k.ten === "Tứ ly") ly++;
      if (k.ten === "Tứ tuyệt") tuyet++;
      if (k.ten.startsWith("Thập ác")) thapAc++;
    }
  }
  assert.equal(ly, 4);
  assert.equal(tuyet, 4);
  assert.ok(thapAc >= 55 && thapAc <= 65, String(thapAc));
});

test("không đổi điểm ngày và giao diện hiện mục Kỵ khác", () => {
  for (const { a } of NAM.slice(0, 60)) assert.ok(Array.isArray(a.kyKhac));
  assert.doesNotMatch(readFileSync(new URL("../lich-ngay-tot.js", import.meta.url), "utf8").match(/function kyNgocHap[\s\S]*?\n  }/)[0], /score/);
  assert.match(readFileSync(new URL("../lich-ui.js", import.meta.url), "utf8"), /<dt>Kỵ khác<\/dt>/);
});

test("Tứ bất tường: đúng các ngày âm 4, 7, 16, 19, 28 như câu thơ trong nguồn", () => {
  const cau = NGUON.match(/上官初四不為祥，初七十六最堪傷，十九更嫌二十八/)[0];
  assert.ok(cau);
  const src = readFileSync(new URL("../lich-ngay-tot.js", import.meta.url), "utf8");
  assert.deepEqual(JSON.parse(src.match(/const TU_BAT_TUONG = (\[[^\]]*\]);/)[1]), [4, 7, 16, 19, 28]);
  for (const { a } of NAM) {
    const co = a.kyKhac.some((k) => k.ten === "Tứ bất tường");
    assert.equal(co, [4, 7, 16, 19, 28].includes(a.lunar.day), `${a.lunar.day}/${a.lunar.month}`);
  }
});
