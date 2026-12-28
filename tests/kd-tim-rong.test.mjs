// Ô tìm quẻ còn tìm trong nghĩa của Thoán truyện, Tự quái, Tạp quái và Tiểu Tượng.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("chữ để tìm quẻ gồm nghĩa Thoán truyện, Tự quái, Tạp quái, Tiểu Tượng", () => {
  const kd = readFileSync(new URL("../kinh-dich.js", import.meta.url), "utf8");
  const m = kd.match(/const chuTim = \(h\) => \{[\s\S]*?\n  \};/);
  assert.ok(m, "có hàm chuTim");
  for (const f of ["thoanTruyen", "tuQuai", "tapQuai", "tieuTuong"]) assert.match(m[0], new RegExp(`${f}\\?\\.\\(h\\.so`));
  assert.match(m[0], /\.filter\(Boolean\)/);
});
