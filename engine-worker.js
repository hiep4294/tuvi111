/* Tu Vi + Bat Tu Web - self-hosted Pyodide worker v1.23 */
const PYODIDE_VERSION = "0.27.7";
const PYODIDE_BASE = new URL("./vendor/pyodide/", self.location.href).href;
const PYODIDE_SCRIPT = new URL("pyodide.js", PYODIDE_BASE).href;
let pyodide = null;
let ready = false;

async function fetchWithTimeout(url, options = {}, timeoutMs = 30000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchEngineArchive() {
  const engineCandidates = [
    new URL("./engine.zip", self.location.href),
    new URL("./assets/engine.zip", self.location.href),
  ];
  const errors = [];
  for (const url of engineCandidates) {
    try {
      const candidate = await fetchWithTimeout(url, { cache: "no-cache" }, 30000);
      if (candidate.ok) return new Uint8Array(await candidate.arrayBuffer());
      errors.push(`${url.pathname}: HTTP ${candidate.status}`);
    } catch (error) {
      errors.push(`${url.pathname}: ${String(error?.message || error)}`);
    }
  }
  throw new Error(`Không tải được engine.zip. ${errors.join(" | ")}`);
}

async function boot() {
  // Tải engine.zip song song với Pyodide để bớt một lượt chờ mạng khi khởi động.
  const archivePromise = fetchEngineArchive();
  archivePromise.catch(() => {});
  try {
    postMessage({ type: "status", message: `Đang tải bộ máy cục bộ ${PYODIDE_VERSION}...`, progress: 12 });
    importScripts(PYODIDE_SCRIPT);
    if (typeof loadPyodide !== "function") throw new Error("vendor/pyodide/pyodide.js không hợp lệ");
    // Thư viện chuẩn Python đã lược bỏ phần engine không dùng (tools/trim-stdlib.py), các mô-đun
    // engine dùng được biên dịch sẵn .pyc (tools/precompile-stdlib.mjs) nên khởi động nhanh khoảng 1 giây,
    // và lockfile rỗng vì engine không cần gói Pyodide nào.
    pyodide = await loadPyodide({
      indexURL: PYODIDE_BASE,
      stdLibURL: new URL("python_stdlib_tuvi_pyc.zip", PYODIDE_BASE).href,
      lockFileURL: new URL("pyodide-lock-tuvi.json", PYODIDE_BASE).href,
    });

    postMessage({ type: "status", message: "Đang nạp quy tắc Tử Vi và Bát Tự...", progress: 62 });
    const archive = await archivePromise;
    pyodide.FS.writeFile("/tmp/engine.zip", archive);
    await pyodide.runPythonAsync(`
import os, sys, zipfile
os.makedirs('/app', exist_ok=True)
with zipfile.ZipFile('/tmp/engine.zip') as z:
    for member in z.infolist():
        target = os.path.realpath(os.path.join('/app', member.filename))
        if not target.startswith('/app/'):
            raise ValueError('engine.zip contains an unsafe path')
    z.extractall('/app')
if '/app' not in sys.path:
    sys.path.insert(0, '/app')
import web_api
`);
    ready = true;
    postMessage({ type: "ready", message: "Bộ máy cục bộ đã sẵn sàng", progress: 100 });
  } catch (error) {
    postMessage({
      type: "fatal",
      error: `Khởi động thất bại: ${String(error?.message || error)}. Kiểm tra thư mục vendor/pyodide.`,
    });
  }
}

boot();

self.onmessage = async (event) => {
  const { id, action, payload } = event.data || {};
  if (!ready) {
    postMessage({ type: "response", id, ok: false, error: "Bộ máy chưa sẵn sàng" });
    return;
  }
  try {
    let raw;
    if (action === "generate") {
      pyodide.globals.set("_web_payload", JSON.stringify(payload));
      raw = await pyodide.runPythonAsync("web_api.generate_chart_json(_web_payload)");
    } else if (action === "generate_extra") {
      // Lá số phụ (hợp hôn): giữ nguyên lá số hiện tại mà các prompt luận đang dùng.
      pyodide.globals.set("_web_payload", JSON.stringify(payload));
      raw = await pyodide.runPythonAsync(
        "_web_saved = web_api._current_chart\ntry:\n    _web_raw = web_api.generate_chart_json(_web_payload)\nfinally:\n    web_api._current_chart = _web_saved\n_web_raw"
      );
    } else if (action === "prompt") {
      pyodide.globals.set("_web_kind", String(payload.kind));
      pyodide.globals.set("_web_index", Number(payload.index || 0));
      raw = await pyodide.runPythonAsync("web_api.build_prompt_json(_web_kind, _web_index)");
    } else if (action === "health") {
      raw = await pyodide.runPythonAsync("web_api.health_json()");
    } else {
      throw new Error("Hành động không hợp lệ");
    }
    const result = JSON.parse(String(raw));
    postMessage({ type: "response", id, ...result });
  } catch (error) {
    postMessage({ type: "response", id, ok: false, error: String(error?.message || error) });
  }
};
