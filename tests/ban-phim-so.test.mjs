import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// Trên điện thoại, ô số (năm, ngày âm, tháng âm, đời, số Kinh Dịch...) phải bật bàn phím số,
// không bật bàn phím chữ đầy đủ.
test("mọi ô type=number trong index.html bật đúng bàn phím số", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const inputs = html.match(/<input\b[^>]*type="number"[^>]*>/g) || [];
  assert.ok(inputs.length >= 20, `chỉ thấy ${inputs.length} ô số`);
  // Ô nhận số lẻ (step khác 1) cần bàn phím có dấu thập phân; còn lại chỉ cần chữ số.
  const wrong = inputs.filter((tag) => {
    const decimal = /\bstep="(?!1")[^"]*"/.test(tag);
    return !new RegExp(`\\binputmode="${decimal ? "decimal" : "numeric"}"`).test(tag);
  });
  assert.deepEqual(wrong, []);
});
