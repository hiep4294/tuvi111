import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { PYTHON, PY_ENV } from "./ho-tro-python.mjs";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
require("../van-han.js");
const H = require("../hop-hon.js");
const root = dirname(dirname(fileURLToPath(import.meta.url)));

// Lá số thật từ bộ máy (engine.zip), và đoạn Python mà worker chạy cho hành động generate_extra.
const workerSrc = readFileSync(join(root, "engine-worker.js"), "utf8");
const m = workerSrc.match(/action === "generate_extra"[\s\S]*?runPythonAsync\(\s*"((?:[^"\\]|\\.)*)"/);
assert.ok(m, "engine-worker.js phải có hành động generate_extra");
const extraSnippet = JSON.parse(`"${m[1]}"`);

const PY = String.raw`
import json, sys
sys.path.insert(0, sys.argv[1])
import web_api
snippet = sys.argv[2]
def lap(**k):
    return json.loads(web_api.generate_chart_json(json.dumps(k)))
a = lap(name="A", gender=1, day=15, month=3, year=1990, hour=8, minute=0, annual_year=2026)
ns = {"web_api": web_api, "_web_payload": json.dumps(dict(name="B", gender=-1, day=20, month=6, year=1992, hour=10, minute=30, annual_year=2026))}
lines = snippet.split("\n")
exec("\n".join(lines[:-1]), ns)
b = json.loads(eval(lines[-1], ns))
print(json.dumps({"a": a["chart"], "b": b["chart"], "currentName": web_api._current_chart.heaven.get("name") if isinstance(web_api._current_chart.heaven, dict) else getattr(web_api._current_chart.heaven, "name", None)}, ensure_ascii=False))
`;

const dir = mkdtempSync(join(tmpdir(), "tuvi-hophon-"));
let data;
try {
  execFileSync(PYTHON, ["-I", "-c", "import sys, zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])", join(root, "engine.zip"), dir], { env: PY_ENV });
  data = JSON.parse(execFileSync(PYTHON, ["-c", PY, dir, extraSnippet], { env: PY_ENV, encoding: "utf8", maxBuffer: 1 << 26 }).trim().split("\n").pop());
} finally {
  rmSync(dir, { recursive: true, force: true });
}

test("generate_extra lập lá số phụ mà giữ nguyên lá số đang mở cho luận AI", () => {
  assert.equal(data.b.heaven.name, "B");
  assert.equal(data.currentName, "A");
});

test("so hai lá số thật: khớp phép tính tay", () => {
  const r = H.soLaSo(data.a, data.b, { nhanA: "A", nhanB: "B" });
  const by = Object.fromEntries(r.items.map((x) => [x.ten, x]));
  // Mệnh A ở Hợi, Mệnh B ở Sửu: không hợp, không xung.
  assert.equal(by["Cung Mệnh hai người"].chiTiet, "Hợi – Sửu");
  assert.equal(by["Cung Mệnh hai người"].diem, 1);
  // Phu Thê A ở Dậu vô chính diệu, mượn Thiên cơ, Cự môn ở Mão; Mệnh B là Thiên tướng.
  assert.match(by["Phu Thê A và Mệnh B"].chiTiet, /Thiên cơ, Cự môn \(vô chính diệu, mượn đối cung\)/);
  assert.equal(by["Phu Thê A và Mệnh B"].diem, 1);
  assert.match(by["Phu Thê B và Mệnh A"].chiTiet, /Liêm trinh, Tham lang\. Mệnh A: Thiên đồng/);
  // Nhật chủ Kỷ Thổ và Đinh Hỏa: Hỏa sinh Thổ.
  assert.equal(by["Nhật chủ Bát Tự"].diem, 2);
  assert.equal(by["Chi ngày (cung phu thê Bát Tự)"].chiTiet, "Mão – Mão");
  // A cần Kim, Hỏa (B là Hỏa); B cần Thổ, Kim, Thủy (A là Thổ).
  assert.equal(by["Ngũ hành bổ khuyết"].diem, 2);
  assert.equal(r.diem, 8);
  assert.equal(r.max, 12);
  assert.equal(r.thang10, 6.7);
  assert.equal(r.ket, "Khá hợp");
});

// Lá số giả lập tối thiểu để thử từng nhánh.
const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const CUNG = ["Mệnh", "Phụ mẫu", "Phúc đức", "Điền trạch", "Quan lộc", "Nô bộc", "Thiên di", "Tật ách", "Tài bạch", "Tử tức", "Phu thê", "Huynh đệ"];
function gia({ menh, sao = {}, dm, can = [], ngay }) {
  // Mệnh ở chi menh; cung chức đi thuận theo khung Dần → Mão → ...
  const order = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1];
  const start = order.indexOf(menh);
  const palaces = CUNG.map((ten, k) => {
    const chi = order[(start + k) % 12];
    return { branch_id: chi + 1, branch_name: CHI[chi], palace_name: ten, stars: (sao[chi] || []).map(([saoTen, saoID]) => ({ saoTen, saoID })) };
  });
  return { palaces, bazi: { day_master: { stem: "X", element: dm, balancing_elements_preliminary: can }, pillars: [{}, {}, { label: "Ngày", branch: CHI[ngay], branch_id: ngay }, {}] } };
}

test("Phu Thê trùng chính tinh với Mệnh người kia được 2 điểm; chi xung được 0", () => {
  // A: Mệnh ở Tý, Phu Thê ở Tuất có Tử vi. B: Mệnh ở Ngọ có Tử vi.
  const a = gia({ menh: 0, sao: { 10: [["Tử vi", 1]] }, dm: "Mộc", can: ["Thủy"], ngay: 0 });
  const b = gia({ menh: 6, sao: { 6: [["Tử vi", 1], ["Văn xương", 57]] }, dm: "Thủy", can: ["Kim"], ngay: 6 });
  const r = H.soLaSo(a, b, { nhanA: "A", nhanB: "B" });
  const by = Object.fromEntries(r.items.map((x) => [x.ten, x]));
  assert.equal(by["Phu Thê A và Mệnh B"].diem, 2);
  assert.match(by["Phu Thê A và Mệnh B"].ket, /Trùng Tử vi/);
  assert.equal(by["Cung Mệnh hai người"].diem, 0); // Tý – Ngọ lục xung
  assert.equal(by["Chi ngày (cung phu thê Bát Tự)"].diem, 0);
  assert.equal(by["Nhật chủ Bát Tự"].diem, 2); // Thủy sinh Mộc
  assert.equal(by["Ngũ hành bổ khuyết"].diem, 1); // B Thủy bổ cho A; A Mộc không bổ cho B
});

test("sao phụ (saoID ngoài 1 đến 14) không tính là chính tinh", () => {
  assert.deepEqual(H.chinhTinh({ stars: [{ saoTen: "Văn xương", saoID: 57 }, { saoTen: "Hóa lộc", saoID: 94 }, { saoTen: "Thất sát", saoID: 11 }] }), ["Thất sát"]);
});

test("giao diện: có form hợp hôn, ô số mở bàn phím số, tab-lazy tải hop-hon.js", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  assert.match(html, /<form id="hhForm"/);
  assert.match(html, /id="hhHour" type="number" inputmode="numeric"/);
  assert.match(readFileSync(join(root, "tab-lazy.js"), "utf8"), /hop-hon\.js\?v=/);
  const app = readFileSync(join(root, "app.js"), "utf8");
  assert.match(app, /TuviHopHonHost/);
  assert.match(app, /callWorker\("generate_extra"/);
});
