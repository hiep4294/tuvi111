// Biên dịch sẵn (.pyc) các mô-đun thư viện chuẩn mà engine Tử Vi thật sự dùng, để Pyodide khỏi
// dịch mã nguồn Python mỗi lần mở app. Dùng chính Pyodide trong vendor nên .pyc khớp đúng
// phiên bản Python của trình duyệt. Mô-đun ít dùng vẫn để .py (tự dịch khi cần), file nhỏ hơn.
//   node tools/precompile-stdlib.mjs [vào.zip] [ra.zip]
import fs from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const vendor = join(root, "vendor", "pyodide");
const src = process.argv[2] || join(vendor, "python_stdlib_tuvi.zip");
const dst = process.argv[3] || join(vendor, "python_stdlib_tuvi_pyc.zip");
const { loadPyodide } = createRequire(import.meta.url)(join(vendor, "pyodide.js"));
const py = await loadPyodide({ indexURL: vendor + "/", stdLibURL: src, lockFileURL: join(vendor, "pyodide-lock-tuvi.json") });

// Chạy engine qua đủ các đường dùng (lá số, mọi loại prompt, đường lỗi) để biết mô-đun nào được nạp.
py.FS.writeFile("/tmp/engine.zip", new Uint8Array(fs.readFileSync(join(root, "engine.zip"))));
await py.runPythonAsync(`
import zipfile, sys
zipfile.ZipFile('/tmp/engine.zip').extractall('/app')
sys.path.insert(0, '/app')
import web_api`);
py.globals.set("EXERCISE_N", 30);
await py.runPythonAsync(fs.readFileSync(join(root, "tests", "pyodide_exercise.py"), "utf8"));

py.FS.writeFile("/tmp/in.zip", new Uint8Array(fs.readFileSync(src)));
const summary = py.runPython(`
import sys, zipfile, importlib.util, importlib._bootstrap_external as be
PRE = '/lib/python312.zip/'
used = {m.__spec__.origin[len(PRE):] for m in list(sys.modules.values())
        if getattr(m, '__spec__', None) and m.__spec__.origin and m.__spec__.origin.startswith(PRE)}
n = 0
with zipfile.ZipFile('/tmp/in.zip') as zi, zipfile.ZipFile('/tmp/out.zip', 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zo:
    for info in sorted(zi.infolist(), key=lambda i: i.filename):
        data = zi.read(info)
        name = info.filename
        if name in used:
            code = compile(data, PRE + name, 'exec', dont_inherit=True)
            # .pyc kiểu băm, không kiểm tra nguồn: không phụ thuộc giờ sửa file.
            data = bytes(be._code_to_hash_pyc(code, importlib.util.source_hash(data), checked=False))
            name += 'c'; n += 1
        out = zipfile.ZipInfo(name, date_time=(2020, 1, 1, 0, 0, 0))
        out.external_attr = 0o644 << 16
        zo.writestr(out, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
f"{n} {len(used)}"`);
fs.writeFileSync(dst, py.FS.readFile("/tmp/out.zip"));
console.log(`compiled ${summary} -> ${dst} (${fs.statSync(dst).size} B)`);
