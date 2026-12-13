import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const L = require("../lich-ngay-tot.js");
const HK = require("../huyen-khong.js");
// Mẫu sinh từ bộ máy Python (Bát tự): [ngày, can ngày, chi ngày, tháng tiết 0=Dần hoặc null nếu tiết giao trong ngày hay sát nửa đêm ±30 phút].
const mau = JSON.parse(readFileSync(new URL("./fixtures-bat-tu.json", import.meta.url), "utf8"));

test("can chi ngày ở lịch JS khớp bộ máy Bát tự trên 600 ngày 1900–2100", () => {
  for (const [iso, can, chi] of mau) {
    const [y, m, d] = iso.split("-").map(Number);
    const r = L.canChiDay(L.jdFromDate(d, m, y));
    assert.deepEqual([r.can, r.chi], [can, chi], iso);
  }
});

test("tháng tiết khí của Huyền không khớp Bát tự (trừ ngày giao tiết)", () => {
  let so = 0;
  for (const [iso, , , thang] of mau) {
    if (thang === null) continue;
    const [y, m, d] = iso.split("-").map(Number);
    assert.equal(HK.namThangTiet(d, m, y).thang - 1, thang, iso);
    so++;
  }
  assert.ok(so > 550);
});
