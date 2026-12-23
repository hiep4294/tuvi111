import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { PYTHON, PY_ENV } from "./ho-tro-python.mjs";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Giờ tiết khí của bộ máy Bát Tự so với Đài Thiên văn Hồng Kông (HKO, giờ UTC+8, làm tròn phút).
// Nguồn: hko.gov.hk "Date and Time information of the 24 Solar Terms in 2015" và "2026SolarTerms24.pdf".
const HKO = `2015-01-06 00:21 285|2015-01-20 17:43 300|2015-02-04 11:58 315|2015-02-19 07:50 330|2015-03-06 05:56 345|2015-03-21 06:45 0|2015-04-05 10:39 15|2015-04-20 17:42 30|2015-05-06 03:53 45|2015-05-21 16:45 60|2015-06-06 07:58 75|2015-06-22 00:38 90|2015-07-07 18:12 105|2015-07-23 11:30 120|2015-08-08 04:01 135|2015-08-23 18:37 150|2015-09-08 07:00 165|2015-09-23 16:21 180|2015-10-08 22:43 195|2015-10-24 01:47 210|2015-11-08 01:59 225|2015-11-22 23:25 240|2015-12-07 18:53 255|2015-12-22 12:48 270|2026-01-20 09:45 300|2026-02-18 23:52 330|2026-03-20 22:46 0|2026-04-20 09:39 30|2026-05-21 08:37 60|2026-06-21 16:25 90|2026-07-23 03:13 120|2026-08-23 10:19 150|2026-09-23 08:05 180|2026-10-23 17:38 210|2026-11-22 15:23 240|2026-12-22 04:50 270`;
const PY = `import sys, json, datetime
sys.path.insert(0, sys.argv[1])
from tuvi_engine.bazi import solar_longitude_deg as L
def diff(a, b): return (a - b + 180) % 360 - 180
out = []
for item in sys.argv[2].split("|"):
    d, t, lon = item.split(); lon = float(lon)
    vn = datetime.datetime.fromisoformat(d + " " + t) - datetime.timedelta(hours=1)
    lo, hi = vn - datetime.timedelta(days=1), vn + datetime.timedelta(days=1)
    for _ in range(50):
        mid = lo + (hi - lo) / 2
        if diff(L(mid), lon) < 0: lo = mid
        else: hi = mid
    out.append((hi - vn).total_seconds() / 60)
print(json.dumps(out))`;
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dir = mkdtempSync(join(tmpdir(), "tuvi-tietkhi-"));
try {
  execFileSync(PYTHON, ["-I", "-c", "import sys, zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])", join(root, "engine.zip"), dir], { env: PY_ENV });
  const errs = JSON.parse(execFileSync(PYTHON, ["-c", PY, dir, HKO], { env: PY_ENV, encoding: "utf8" }));
  assert.equal(errs.length, 36);
  const worst = Math.max(...errs.map(Math.abs));
  assert.ok(worst <= 1, `lệch tối đa ${worst.toFixed(2)} phút`);
  console.log(`PASS: 36 tiết khí lệch HKO tối đa ${worst.toFixed(2)} phút`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
