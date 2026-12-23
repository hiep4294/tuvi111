import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { PYTHON, PY_ENV, timPython } from "./ho-tro-python.mjs";

test("Python tìm được chạy thật và in đúng tiếng Việt", () => {
  assert.equal(execFileSync(PYTHON, ["-c", "print('Tử Vi – Bát Tự')"], { env: PY_ENV, encoding: "utf8" }).trim(), "Tử Vi – Bát Tự");
});

test("bỏ qua lối tắt rỗng, thử lệnh sau; không có Python thì báo lỗi rõ", () => {
  const da = [];
  const chay = (lenh, thamSo) => {
    da.push([lenh, thamSo[0]]);
    if (lenh !== "py") throw new Error("exit 49");
    return "C:/Python/python.exe\r\n";
  };
  assert.equal(timPython(undefined, chay), "C:/Python/python.exe");
  assert.deepEqual(da, [["python3", "-c"], ["python", "-c"], ["py", "-3"]]);
  assert.throws(() => timPython([["khong-co-lenh-nay"]]), /Không tìm thấy Python 3/);
});
