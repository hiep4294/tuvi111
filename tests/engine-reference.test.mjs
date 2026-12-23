import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { PYTHON, PY_ENV } from "./ho-tro-python.mjs";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

// Đối chiếu 400 lá số ngẫu nhiên (1901–2049, mọi giờ, nam và nữ) giữa bộ máy
// trong engine.zip và bản tính độc lập tests/engine_reference.py.
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dir = mkdtempSync(join(tmpdir(), "tuvi-engine-"));
try {
  execFileSync(PYTHON, ["-I", "-c", "import sys, zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])", join(root, "engine.zip"), dir], { env: PY_ENV });
  const out = execFileSync(PYTHON, [join(root, "tests", "engine_reference.py"), dir, "400"], { env: PY_ENV, encoding: "utf8", maxBuffer: 1 << 24 });
  const r = JSON.parse(out.trim().split("\n").pop());
  assert.equal(r.checked, 400);
  assert.equal(r.mismatch, 0, r.examples.join("\n"));

  // Âm lịch của bộ máy Python và của lich-ngay-tot.js phải trùng nhau (cách 3 ngày, 1900–2100)
  const L = require("../lich-ngay-tot.js");
  const lines = execFileSync(PYTHON, ["-c", `import sys, datetime
sys.path.insert(0, sys.argv[1])
from tuvi_engine.legacy import Lich_HND as H
d = datetime.date(1900, 1, 1)
while d < datetime.date(2100, 1, 1):
    print(d.year, d.month, d.day, *H.S2L(d.day, d.month, d.year, 7.0)); d += datetime.timedelta(days=3)`, dir], { env: PY_ENV, encoding: "utf8", maxBuffer: 1 << 26 }).trim().split("\n");
  let lech = 0;
  for (const line of lines) {
    const [y, m, d, ld, lm, ly, leap] = line.split(" ").map(Number);
    const r = L.solarToLunar(d, m, y);
    if (r.day !== ld || r.month !== lm || r.year !== ly || Boolean(r.leap) !== Boolean(leap)) lech++;
  }
  assert.ok(lines.length > 24000);
  assert.equal(lech, 0);
  // Tết Việt Nam khác Trung Quốc ở các năm này (múi giờ +7)
  for (const [d, m, y] of [[29, 1, 1968], [21, 1, 1985], [17, 2, 2007]]) {
    const r = L.solarToLunar(d, m, y);
    assert.equal(`${r.day}/${r.month}`, "1/1", `Tết ${y}`);
  }
  console.log("PASS: 400 lá số khớp bản tính độc lập, âm lịch hai bộ máy trùng nhau 1900–2100");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
