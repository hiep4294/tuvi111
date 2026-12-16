import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Đối chiếu Lưu Tứ Hóa theo can năm xem cho cả 3 trường phái
// với bảng độc lập tests/engine_reference_luu_tu_hoa.py (200 lá số mỗi trường phái).
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dir = mkdtempSync(join(tmpdir(), "tuvi-engine-luutuhoa-"));
try {
  execFileSync("python3", ["-I", "-c", "import sys, zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])", join(root, "engine.zip"), dir]);
  const out = execFileSync("python3", [join(root, "tests", "engine_reference_luu_tu_hoa.py"), dir, "200"], { encoding: "utf8", maxBuffer: 1 << 24 });
  const r = JSON.parse(out.trim().split("\n").pop());
  assert.equal(r.checked, 600);
  assert.equal(r.stems, 30, "phải gặp đủ 10 can năm cho cả 3 trường phái");
  assert.deepEqual(r.mismatch, {}, JSON.stringify(r.examples));
  console.log("PASS: 600 lá số khớp Lưu Tứ Hóa theo can năm xem, 3 trường phái");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
