import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Đối chiếu 300 lá số ngẫu nhiên về nhóm sao phụ thứ hai (Khôi Việt, Hỏa Linh, Quan Phúc,
// Thiên đức, Nguyệt đức, Thiên giải, Địa giải, Giải thần, Hoa cái, Kiếp sát, Thiên không,
// Quốc ấn, Đường phù, Thai phụ, Phong cáo, Thiên la, Địa võng, Thiên thương, Thiên sứ)
// với bản tính độc lập tests/engine_reference_sao_phu_2.py.
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dir = mkdtempSync(join(tmpdir(), "tuvi-engine-saophu2-"));
try {
  execFileSync("python3", ["-I", "-c", "import sys, zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])", join(root, "engine.zip"), dir]);
  const out = execFileSync("python3", [join(root, "tests", "engine_reference_sao_phu_2.py"), dir, "300"], { encoding: "utf8", maxBuffer: 1 << 24 });
  const r = JSON.parse(out.trim().split("\n").pop());
  assert.equal(r.checked, 300);
  assert.deepEqual(r.mismatch, {}, JSON.stringify(r.examples));
  console.log("PASS: 300 lá số khớp nhóm sao phụ thứ hai");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
