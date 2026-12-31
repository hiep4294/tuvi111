import test from "node:test";
import assert from "node:assert/strict";
import L from "../luc-nham.js";

// https://zh.wikisource.org/wiki/六壬大全/1 — phép lập khóa.
// https://zh.wikisource.org/wiki/六壬大全/7 — Khóa kinh tập 1.
// Ngày, giờ, tướng tháng, bốn chi trên (đọc từ phải), ba truyền, tướng mỗi truyền.
const chi = "子丑寅卯辰巳午未申酉戌亥", can = "甲乙丙丁戊己庚辛壬癸";
for (const [ngay,gio,tuong,khoa,ba,tg,phep] of [
  ["甲子","卯","子","亥申酉午","午卯子","龍朱后","Tặc khắc"],
  ["丁丑","子","申","卯亥酉巳","巳丑酉","常勾貴","Tặc khắc"],
  ["丙戌","巳","申","申亥丑辰","申亥寅","六貴玄","Tặc khắc"],
  ["乙亥","辰","酉","酉寅辰酉","寅未子","陰龍貴","Tặc khắc"],
  ["壬辰","巳","辰","戌酉卯寅","戌酉申","白常玄","Tỷ dụng"],
  ["丁卯","丑","亥","巳卯丑亥","亥酉未","朱貴陰","Thiệp hại"],
  ["壬辰","巳","申","寅巳未戌","戌丑辰","龍常后","Dao khắc"],
  ["壬申","申","亥","寅巳亥寅","巳申亥","貴六空","Dao khắc"],
  ["戊申","卯","辰","午未酉戌","戌酉午","玄常龍","Mão tinh"],
  ["丁丑","辰","丑","辰丑戌未","子辰戌","蛇龍后","Mão tinh"],
  ["丙辰","卯","辰","午未巳午","亥午午","貴龍龍","Biệt trách"],
  ["甲寅","辰","丑","亥申亥申","丑亥亥","貴陰陰","Bát chuyên"],
  ["丁未","丑","辰","戌丑戌丑","亥戌戌","陰后后","Bát chuyên"],
  ["丙辰","申","申","巳巳辰辰","巳申寅","空玄六","Phục ngâm"],
  ["辛丑","巳","亥","辰戌未丑","亥未辰","龍蛇陰","Phản ngâm"]
]) test([phep, ngay, gio, tuong].join(" "), () => {
  const r = L.dai(can.indexOf(ngay[0]),chi.indexOf(ngay[1]),chi.indexOf(gio),chi.indexOf(tuong));
  assert.equal(r.phep,phep);
  assert.equal(r.khoa.map(k => chi[k.tren]).join(""),khoa);
  assert.equal(r.tamTruyen.map(i => chi[i]).join(""),ba);
  assert.equal(r.tamTruyen.map(i => "貴蛇朱六勾龍空白常玄陰后"[L.TUONG.indexOf(r.ban.find(o => o.thien === i).tuong)]).join(""),tg);
});

test("720 khóa, mỗi khóa một phép và ba truyền", () => {
  const ds = new Set();
  for (let i = 0; i < 60; i++) for (let j = 0; j < 12; j++) {
    const r = L.dai(i%10,i%12,0,j);
    assert.equal(typeof r.phep,"string");
    ds.add(r.phep);
    assert.equal(r.tamTruyen.length,3);
    assert.ok(r.tamTruyen.every(x => chi[x]));
    assert.equal(new Set(r.ban.map(o => o.tuong)).size,12);
    assert.equal(new Set(r.ban.map(o => o.thien)).size,12);
    assert.equal(r.ban[0].thien,j);
  }
  assert.equal(ds.size,9);
});

test("Tiểu Lục Nhâm, tính cả đốt đầu mỗi lượt", () => {
  // Mồng 4 tháng 3 giờ Sửu. Đại An → Lưu Niên → Tốc Hỷ. Từ Tốc Hỷ đi thêm 3, rồi thêm 1.
  assert.deepEqual(L.tieu(3,4,2).map(x => L.CUNG[x.den]),["Tốc Hỷ","Không Vong","Đại An"]);
  assert.deepEqual(L.tieu(7,6,8).map(x => x.den),[0,5,0]);
  assert.throws(() => L.tieu(0,1,1));
});
