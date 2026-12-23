import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { PYTHON, PY_ENV } from "./ho-tro-python.mjs";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Đối chiếu 300 lá số ngẫu nhiên về sao phụ, vòng Tràng sinh, Tuần và Triệt
// với bản tính độc lập tests/engine_reference_more.py.
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dir = mkdtempSync(join(tmpdir(), "tuvi-engine-more-"));
try {
  execFileSync(PYTHON, ["-I", "-c", "import sys, zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])", join(root, "engine.zip"), dir], { env: PY_ENV });
  const out = execFileSync(PYTHON, [join(root, "tests", "engine_reference_more.py"), dir, "300"], { env: PY_ENV, encoding: "utf8", maxBuffer: 1 << 24 });
  const r = JSON.parse(out.trim().split("\n").pop());
  assert.equal(r.checked, 300);
  assert.deepEqual(r.mismatch, {}, JSON.stringify(r.examples));
  console.log("PASS: 300 lá số khớp sao phụ, Tràng sinh, Bác sỹ, Thái tuế, Tiểu hạn, Tuần, Triệt");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
