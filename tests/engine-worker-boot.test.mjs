import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = readFileSync(join(root, "engine-worker.js"), "utf8");

function boot({ engineOk = true } = {}) {
  const events = [];
  const messages = [];
  const written = {};
  let releasePyodide;
  const pyodideGate = new Promise((resolve) => { releasePyodide = resolve; });
  const fakePyodide = {
    FS: { writeFile(path, data) { written[path] = data; events.push("write"); } },
    async runPythonAsync() { events.push("python"); return "{}"; },
    globals: { set() {} },
  };
  const ctx = {
    self: { location: { href: "https://example.test/tuvi111/engine-worker.js" } },
    URL, AbortController, setTimeout, clearTimeout, Uint8Array,
    postMessage(msg) { messages.push(msg); },
    importScripts() { ctx.loadPyodide = async () => { events.push("loadPyodide:start"); await pyodideGate; events.push("loadPyodide:done"); return fakePyodide; }; },
    async fetch(url) {
      events.push("fetch:" + new URL(url).pathname);
      if (!engineOk) return { ok: false, status: 404 };
      return { ok: true, status: 200, async arrayBuffer() { return new Uint8Array([80, 75, 5, 6]).buffer; } };
    },
  };
  vm.createContext(ctx);
  vm.runInContext(source, ctx);
  return { events, messages, written, releasePyodide };
}

const tick = () => new Promise((r) => setTimeout(r, 0));

test("engine.zip được tải song song, trước khi Pyodide khởi động xong", async () => {
  const w = boot();
  await tick();
  assert.ok(w.events.includes("fetch:/tuvi111/engine.zip"), JSON.stringify(w.events));
  assert.ok(!w.events.includes("loadPyodide:done"));
  w.releasePyodide();
  for (let i = 0; i < 5; i++) await tick();
  assert.ok(w.events.indexOf("fetch:/tuvi111/engine.zip") < w.events.indexOf("loadPyodide:done"));
  assert.deepEqual([...w.written["/tmp/engine.zip"]], [80, 75, 5, 6]);
  assert.equal(w.messages.at(-1).type, "ready");
});

test("không tải được engine.zip thì báo lỗi rõ ràng, không treo", async () => {
  const w = boot({ engineOk: false });
  w.releasePyodide();
  for (let i = 0; i < 5; i++) await tick();
  const last = w.messages.at(-1);
  assert.equal(last.type, "fatal");
  assert.match(last.error, /Không tải được engine\.zip/);
  assert.ok(w.events.includes("fetch:/tuvi111/assets/engine.zip"));
});
