import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const GX = require("../giai-xam.js");

test("hạng Cát / Đại cát của bộ Hồng Ân có lời nhận xét", async () => {
  const bo = await GX.taiBo("hong-an");
  let n = 0;
  for (let so = 1; so <= 53; so++) {
    const t = GX.docThe(bo, so);
    if (!t) continue;
    if (/^(Cát|Đại)/.test(t.hang)) { n++; assert.ok(t.nhanHang, `thẻ ${so}`); }
  }
  assert.equal(n, 4);
});

test("danh sách bộ xăm chia nhóm, đủ mọi bộ", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const sel = html.match(/<select id="xxBo">([\s\S]*?)<\/select>/)[1];
  assert.equal((sel.match(/<optgroup/g) || []).length, 2);
  for (const b of GX.DANH_SACH) assert.ok(sel.includes(`value="${b.ma}"`), b.ma);
});
