import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { PYTHON, PY_ENV } from "./ho-tro-python.mjs";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Đối chiếu Tứ Hóa (Lộc, Quyền, Khoa, Kỵ) theo can năm cho cả 3 trường phái
// với bảng độc lập tests/engine_reference_tu_hoa.py (300 lá số mỗi trường phái).
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dir = mkdtempSync(join(tmpdir(), "tuvi-engine-tuhoa-"));
try {
  execFileSync(PYTHON, ["-I", "-c", "import sys, zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])", join(root, "engine.zip"), dir], { env: PY_ENV });
  const out = execFileSync(PYTHON, [join(root, "tests", "engine_reference_tu_hoa.py"), dir, "300"], { env: PY_ENV, encoding: "utf8", maxBuffer: 1 << 24 });
  const r = JSON.parse(out.trim().split("\n").pop());
  assert.equal(r.checked, 900);
  assert.equal(r.stems, 30, "phải gặp đủ 10 can năm cho cả 3 trường phái");
  assert.deepEqual(r.mismatch, {}, JSON.stringify(r.examples));
  console.log("PASS: 900 lá số khớp Tứ Hóa theo can năm, 3 trường phái");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
