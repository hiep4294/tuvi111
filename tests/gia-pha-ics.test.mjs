import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

function napGiaPha() {
  const window = { toast() {} };
  const ctx = {
    window, globalThis: window, TextEncoder,
    localStorage: { getItem: () => null, setItem() {} },
    document: { readyState: "loading", addEventListener() {} },
  };
  window.window = window;
  vm.createContext(ctx);
  vm.runInContext(readFileSync(new URL("../lich-ngay-tot.js", import.meta.url), "utf8"), ctx);
  ctx.window.LichNgayTot = ctx.window.LichNgayTot || ctx.LichNgayTot;
  vm.runInContext(readFileSync(new URL("../gia-pha.js", import.meta.url), "utf8"), ctx);
  return ctx.window;
}

test("lịch giỗ .ics: đúng ngày, có nhắc trước, dòng không quá 75 byte", () => {
  const w = napGiaPha();
  const L = w.LichNgayTot;
  const nguoi = [{ id: "p1", name: "Cụ Nguyễn Văn Trường, đời thứ nhất; họ Nguyễn Văn ở làng Đông Ngạc", deceased: true,
    deathLunar: { day: 15, month: 3, year: 2000, leap: false } }];
  const { text, count } = w.GiaPha.taoIcs(nguoi, 2027, "20261213T000000Z", 2);
  assert.equal(count, 2);
  assert.ok(text.endsWith("\r\n") && !/[^\r]\n/.test(text), "xuống dòng CRLF");
  const enc = new TextEncoder();
  for (const dong of text.split("\r\n")) assert.ok(enc.encode(dong).length <= 75, dong);
  const mo = text.replace(/\r\n /g, "");
  const [d, m, y] = L.lunarToSolar(15, 3, 2027, 0);
  const ngay = `${y}${String(m).padStart(2, "0")}${String(d).padStart(2, "0")}`;
  assert.match(mo, new RegExp(`DTSTART;VALUE=DATE:${ngay}`));
  assert.match(mo, /SUMMARY:Giỗ Cụ Nguyễn Văn Trường\\, đời thứ nhất\\; họ/);
  assert.equal((mo.match(/BEGIN:VALARM/g) || []).length, 4);
  assert.match(mo, /TRIGGER:-P2DT15H/);
  assert.match(mo, /TRIGGER:-PT15H/);
  assert.equal((mo.match(/BEGIN:VEVENT/g) || []).length, (mo.match(/END:VEVENT/g) || []).length);
  assert.equal(w.GiaPha.taoIcs([{ ...nguoi[0], deceased: false }], 2027, "x").count, 0);
});

test("nhắc giỗ 7 ngày: chỉ lấy ngày giỗ trong cửa sổ, thẻ Hôm nay hiển thị và thoát HTML", () => {
  const w = napGiaPha();
  const L = w.LichNgayTot;
  const from = new Date(2027, 2, 10);
  const am = (d) => L.solarToLunar(d.getDate(), d.getMonth() + 1, d.getFullYear());
  const a3 = am(new Date(2027, 2, 13)), a30 = am(new Date(2027, 3, 9));
  const saved = JSON.stringify([
    { id: "p1", name: "Gần", deceased: true, deathLunar: { day: a3.day, month: a3.month, year: 1990 } },
    { id: "p2", name: "Xa", deceased: true, deathLunar: { day: a30.day, month: a30.month, year: 1990 } },
  ]);
  const w2 = (() => {
    const window = { toast() {} };
    const ctx = { window, globalThis: window, TextEncoder, localStorage: { getItem: () => saved, setItem() {} },
      document: { readyState: "loading", addEventListener() {} } };
    window.window = window;
    vm.createContext(ctx);
    vm.runInContext(readFileSync(new URL("../lich-ngay-tot.js", import.meta.url), "utf8"), ctx);
    vm.runInContext(readFileSync(new URL("../gia-pha.js", import.meta.url), "utf8"), ctx);
    return ctx.window;
  })();
  const list = w2.GiaPha.upcomingGio(from, 7);
  assert.equal(JSON.stringify(list.map((g) => [g.person.name, g.inDays])), JSON.stringify([["Gần", 3]]));
  assert.ok(w);
  const ui = readFileSync(new URL("../lich-ui.js", import.meta.url), "utf8");
  assert.match(ui, /upcomingGio\(new Date\(\), 7\)/);
  assert.match(ui, /esc\(g\.person\.name\)/);
  assert.match(ui, /giapha:changed[^\n]*renderGioNhac/);
  assert.match(ui, /function gioTrongThang/);
  assert.match(ui, /addEventListener\("keydown", onMonthKey\)/);
  assert.match(ui, /setInterval\(capNhat, 60000\)/);
  assert.match(ui, /visibilitychange", capNhat/);
  assert.match(ui, /esc\(gioNgay\)/);
  assert.match(ui, /giapha:changed[^\n]*renderMonth\(\)/);
});
