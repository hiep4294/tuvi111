import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Bản thư viện chuẩn Python đã lược (python_stdlib_tuvi.zip) phải cho kết quả y hệt bản đầy đủ:
// cùng 40 lá số, mọi loại prompt và các đường lỗi, chạy thật trong Pyodide. Bản biên dịch sẵn
// (python_stdlib_tuvi_pyc.zip, bản app thật sự tải) cũng phải giống hệt và dựng lại được đúng từng byte.
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dir = mkdtempSync(join(tmpdir(), "tuvi-stdlib-"));
const vendor = join(root, "vendor", "pyodide");
try {
  const run = (stdlib, name) => {
    const out = join(dir, name);
    execFileSync(process.execPath, [join(root, "tests", "pyodide-run.mjs"), root, stdlib, "40", out], { stdio: "pipe", timeout: 300000 });
    return JSON.parse(readFileSync(out, "utf8"));
  };
  const full = run(join(vendor, "python_stdlib.zip"), "full.json");
  const trimmed = run(join(vendor, "python_stdlib_tuvi.zip"), "trim.json");
  assert.equal(trimmed.digest, full.digest, "kết quả engine phải giống hệt");
  assert.deepEqual(trimmed.mods, full.mods);
  const pyc = run(join(vendor, "python_stdlib_tuvi_pyc.zip"), "pyc.json");
  assert.equal(pyc.digest, full.digest, "bản .pyc phải cho kết quả giống hệt");
  assert.deepEqual(pyc.mods, full.mods);
  const rebuilt = join(dir, "rebuilt.zip");
  execFileSync(process.execPath, [join(root, "tools", "precompile-stdlib.mjs"), join(vendor, "python_stdlib_tuvi.zip"), rebuilt], { stdio: "pipe", timeout: 300000 });
  assert.ok(readFileSync(rebuilt).equals(readFileSync(join(vendor, "python_stdlib_tuvi_pyc.zip"))),
    "python_stdlib_tuvi_pyc.zip phải khớp bản dựng lại: chạy node tools/precompile-stdlib.mjs sau khi đổi engine.zip");
  const saved = statSync(join(vendor, "python_stdlib.zip")).size - statSync(join(vendor, "python_stdlib_tuvi.zip")).size;
  assert.ok(saved > 600000, `phải bớt hơn 600 KB, hiện bớt ${saved}`);
  const lock = JSON.parse(readFileSync(join(vendor, "pyodide-lock-tuvi.json"), "utf8"));
  assert.equal(lock.info.version, "0.27.7");
  assert.deepEqual(lock.packages, {});
  console.log(`PASS: stdlib lược và bản .pyc khớp bản đầy đủ, bớt ${saved} byte; .pyc nạp ${pyc.boot_ms} ms so với ${trimmed.boot_ms} ms`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
