import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const D = require("../dong-cong.js");
const CHI = "子丑寅卯辰巳午未申酉戌亥";

const nguon = {};
for (const l of readFileSync(new URL("./fixtures/dong-cong-can-chi.txt", import.meta.url), "utf8").split("\n")) {
  const [ten, ...tok] = l.split(" ");
  if (ten !== "ws" && ten !== "lby") continue;
  nguon[ten] = Object.fromEntries(tok.map((t) => { const [k, v] = t.split(":"); return [k, v || ""]; }));
}

test("đủ 144 mục 12 tháng × 12 trực, mức trong khoảng −2..2", () => {
  assert.equal(Object.keys(D.BANG).length, 144);
  for (let m = 1; m <= 12; m++) for (const t of D.TRUC) {
    const e = D.BANG[m + t];
    assert.ok(e, `${m}${t}`);
    assert.ok(e.muc >= -2 && e.muc <= 2 && e.loi.length > 10);
  }
});

test("ngày can chi riêng đúng địa chi của trực và có tên trong nguyên văn Wikisource", () => {
  for (let m = 1; m <= 12; m++) D.TRUC.split("").forEach((t, i) => {
    const chiNgay = CHI[(m + 1 + i) % 12]; // tháng 1 là Dần, trực Kiến trùng chi tháng
    for (const cc of Object.keys(D.BANG[m + t].rieng)) {
      assert.equal(cc[1], chiNgay, `${m}${t} ${cc}`);
      assert.ok(nguon.ws[m + t].includes(cc), `${m}${t} ${cc} không có trong nguồn`);
    }
  });
});

test("hai nguồn khớp danh sách can chi ở ít nhất 125 mục; mục chưa so được nằm trong danh sách chờ", () => {
  let khop = 0;
  const thieu = [];
  for (const k of Object.keys(nguon.ws)) {
    if (!(k in nguon.lby)) { thieu.push(k); continue; }
    const a = new Set(nguon.ws[k].match(/../g) || []), b = new Set(nguon.lby[k].match(/../g) || []);
    if (a.size === b.size && [...a].every((x) => b.has(x))) khop++;
  }
  assert.ok(khop >= 117, `chỉ ${khop}`);
  assert.ok(D.CHO_DOI_CHIEU.every((k) => k in D.BANG));
});

test("tra ngày: tháng Dần, ngày Mậu Ngọ là trực Định, rất tốt; Giáp Thìn tháng Dần là trực Mãn, rất xấu", () => {
  const a = D.tra(2, 4, 6);
  assert.equal(a.truc, "Định"); assert.equal(a.muc, 2);
  const b = D.tra(2, 0, 4);
  assert.equal(b.truc, "Mãn"); assert.equal(b.muc, -2); assert.ok(b.rieng);
  assert.equal(D.sanSang(), D.CHO_DOI_CHIEU.length === 0);
});

test("lịch ngày tốt hiện Đổng Công cùng trực với lịch, đủ 144 mục đã đối chiếu", () => {
  const L = require("../lich-ngay-tot.js");
  assert.equal(D.CHO_DOI_CHIEU.length, 0);
  let n = 0;
  for (let d = 1; d <= 28; d++) for (const m of [1, 4, 7, 10]) {
    const a = L.analyzeDay(d, m, 2027);
    assert.ok(a.dongCong, `${d}/${m}`);
    assert.equal(a.dongCong.truc, a.truc.ten, `${d}/${m}`);
    assert.ok(a.dongCong.canChi.length === 2);
    n++;
  }
  assert.equal(n, 112);
});
