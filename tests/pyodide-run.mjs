// Chạy engine trong Pyodide (Node) với một bản thư viện chuẩn cho trước, in số đo và mã băm kết quả.
import { createRequire } from "module"; import fs from "fs";
const require = createRequire(import.meta.url);
const [root, stdlib, n, outFile] = process.argv.slice(2);
const { loadPyodide } = require(root + "/vendor/pyodide/pyodide.js");
const t0 = performance.now();
const opts = { indexURL: root + "/vendor/pyodide/" }; if (stdlib) opts.stdLibURL = stdlib;
const py = await loadPyodide(opts);
const tBoot = performance.now() - t0;
py.FS.writeFile("/tmp/engine.zip", new Uint8Array(fs.readFileSync(root + "/engine.zip")));
await py.runPythonAsync(`
import os, sys, zipfile
os.makedirs('/app', exist_ok=True)
with zipfile.ZipFile('/tmp/engine.zip') as z:
    for member in z.infolist():
        target = os.path.realpath(os.path.join('/app', member.filename))
        if not target.startswith('/app/'):
            raise ValueError('unsafe')
    z.extractall('/app')
if '/app' not in sys.path:
    sys.path.insert(0, '/app')
import web_api
`);
py.globals.set("EXERCISE_N", Number(n));
await py.runPythonAsync(fs.readFileSync(new URL("./pyodide_exercise.py", import.meta.url), "utf8"));
const res = { boot_ms: Math.round(tBoot), digest: py.globals.get("DIGEST"), mods: py.globals.get("MODS").toJs() };
fs.writeFileSync(outFile, JSON.stringify(res));
console.log(res.boot_ms, res.digest, res.mods.length);
