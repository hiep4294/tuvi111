import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { BO_MAY, TRANG } from "../dong-goi.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = readFileSync(join(root, "service-worker.js"), "utf8");

function createHarness(failingAsset = "") {
  const handlers = new Map();
  const stored = [];
  const opened = [];
  const context = {
    URL,
    console,
    Promise,
    Response,
    self: {
      location: { origin: "https://example.test", href: "https://example.test/tuvi111/service-worker.js" },
      skipWaiting() {},
      clients: { claim: async () => {} },
      addEventListener(type, handler) { handlers.set(type, handler); },
    },
    caches: {
      async open(name) { opened.push(name); return { async put(asset) { stored.push(String(asset)); }, async match() { return undefined; }, async keys() { return []; }, async delete() { return true; } }; },
      async keys() { return []; },
      async delete() { return true; },
      async match() { return undefined; },
    },
    async fetch(asset) {
      const value = String(asset);
      return {
        ok: value !== failingAsset,
        status: value === failingAsset ? 404 : 200,
        clone() { return this; },
      };
    },
  };
  vm.runInNewContext(source, context, { filename: "service-worker.js" });
  return { handlers, stored, opened, context };
}

async function runInstall(harness) {
  let task;
  harness.handlers.get("install")({ waitUntil(promise) { task = promise; } });
  assert.ok(task, "install handler must provide a waitUntil promise");
  await task;
}

const success = createHarness();
await runInstall(success);
const daLuu = (f) => success.stored.some((x) => x.split("?")[0] === `./${f}`);
assert.ok(success.stored.includes("./engine.zip"));
assert.ok(TRANG.includes("offline-summary.js") && daLuu("goi-trang.js"));
assert.ok(TRANG.includes("hiep-tuvi-ai.js") && daLuu("goi-trang.js"));
assert.ok(TRANG.includes("hiep-tuvi-knowledge.js") && daLuu("goi-trang.js"));
assert.ok(TRANG.includes("knowledge/stars.js") && daLuu("goi-trang.js"));
assert.ok(TRANG.includes("knowledge/minor-stars.js") && daLuu("goi-trang.js"));
assert.ok(TRANG.includes("knowledge/all-stars.js") && daLuu("goi-trang.js"));
assert.ok(!daLuu("browser-ai.js"));
assert.ok(!daLuu("browser-ai-worker.js"));
assert.ok(TRANG.includes("webgpu-failure-guard.js") && daLuu("goi-trang.js"));
assert.ok(!daLuu("browser-native-ai.js"));
assert.ok(TRANG.includes("ai-lite-router.js") && daLuu("goi-trang.js"));
assert.ok(TRANG.includes("cloud-ai.js") && daLuu("goi-trang.js"));
assert.ok(TRANG.includes("analysis-choice.js") && daLuu("goi-trang.js"));
const choiceRequest = new Request("https://example.test/analysis-choice.js?v=1.32");
const cachedChoice = new Response("cached choice script");
success.context.fetch = async () => { throw new TypeError("Offline"); };
success.context.caches.match = async (request, options) => {
  assert.equal(request, choiceRequest);
  return options?.ignoreSearch ? cachedChoice : undefined;
};
let choiceResponse;
success.handlers.get("fetch")({ request: choiceRequest, respondWith(promise) { choiceResponse = promise; } });
assert.equal(await choiceResponse, cachedChoice);
for (const host of ["api.anthropic.com", "api.openai.com", "tuvi.example.workers.dev"]) {
  success.handlers.get("fetch")({
    request: new Request(`https://${host}/health`),
    respondWith() { assert.fail("Cloud request intercepted by service worker"); },
  });
}
assert.ok(!daLuu("browser-cpu-ai.js"));
assert.ok(!daLuu("browser-cpu-ai-worker.js"));
assert.ok(!daLuu("hiep-tuvi-06b.js"));
assert.ok(!daLuu("hiep-tuvi-06b-worker.js"));
assert.ok(!daLuu("hiep-tuvi-06b-domain.js"));
assert.ok(!daLuu("cpu-ai-fallback.js"), "v1.25 must not preload the old full CPU report router");
assert.ok(!daLuu("vendor/pyodide/pyodide.asm.wasm"), "Pyodide chỉ tải khi cần bộ máy dự phòng");
assert.ok(BO_MAY.includes("engine-js-worker.js") && daLuu("goi-bo-may.js"));

// Pyodide (khi đã tải) nằm trong cache riêng, không bị xoá khi đổi phiên bản app
{
  const h = createHarness();
  const req = new Request("https://example.test/tuvi111/vendor/pyodide/pyodide.asm.wasm");
  h.context.fetch = async () => ({ ok: true, status: 200, clone() { return this; } });
  let res; h.handlers.get("fetch")({ request: req, respondWith(p) { res = p; } }); await res;
  assert.ok(h.opened.some((n) => /^tuvi-vendor-pyodide-/.test(n)));
  assert.equal(h.stored.length, 1);
}
{
  const deleted = [];
  const h = createHarness();
  h.context.caches.keys = async () => ["tuvi-cu", "tuvi-vendor-pyodide-0.27.7", ...h.opened];
  h.context.caches.delete = async (k) => { deleted.push(k); return true; };
  let t; h.handlers.get("activate")({ waitUntil(p) { t = p; } }); await t;
  assert.deepEqual(deleted, ["tuvi-cu"]);
}
// Bản thư viện chuẩn đầy đủ cũ bị xoá khỏi cache Pyodide, bản lược giữ lại
assert.ok(!daLuu("vendor/pyodide/python_stdlib_tuvi.zip"));
assert.ok(!daLuu("vendor/pyodide/python_stdlib.zip"));
{
  const removed = [];
  const h = createHarness();
  const base = "https://example.test/tuvi111/vendor/pyodide/";
  const entries = ["python_stdlib.zip", "pyodide-lock.json", "python_stdlib_tuvi.zip", "python_stdlib_tuvi_pyc.zip", "pyodide.asm.wasm"].map((f) => new Request(base + f));
  h.context.caches.open = async () => ({ async keys() { return entries; }, async delete(r) { removed.push(new URL(r.url).pathname.split("/").pop()); return true; } });
  let t; h.handlers.get("activate")({ waitUntil(p) { t = p; } }); await t;
  assert.deepEqual(removed.sort(), ["pyodide-lock.json", "python_stdlib.zip", "python_stdlib_tuvi.zip"]);
}
// File có ?v= đã có trong cache thì trả ngay, không gọi mạng
{
  const h = createHarness();
  const req = new Request("https://example.test/app.js?v=9.9.9");
  const cached = new Response("cached app");
  let netCalls = 0;
  h.context.fetch = async () => { netCalls++; return new Response("net"); };
  h.context.caches.match = async (r, o) => (o ? undefined : cached);
  let res; h.handlers.get("fetch")({ request: req, respondWith(p) { res = p; } });
  assert.equal(await res, cached);
  assert.equal(netCalls, 0);
}

// Lên bản mới: tệp có ?v= không đổi thì chép từ bộ nhớ cũ, tệp không có ?v= vẫn hỏi lại máy chủ.
{
  const h = createHarness(), tai = [];
  h.context.fetch = async (a) => { tai.push(String(a)); return { ok: true, status: 200 }; };
  h.context.caches.match = async (a) => (String(a).startsWith("./goi-trang.js") ? undefined : new Response("cũ"));
  await runInstall(h);
  assert.deepEqual(tai.filter((a) => a.includes("?v=")).map((a) => a.split("?")[0]), ["./goi-trang.js"]);
  assert.ok(tai.includes("./index.html") && tai.includes("./engine.zip"));
  assert.equal(h.stored.length, success.stored.length);
}

const failure = createHarness(success.stored.find((x) => x.startsWith("./goi-trang.js")));
await assert.rejects(runInstall(failure), /Cannot cache/);

console.log("PASS: service worker requires deterministic engine plus the computer-bridge AI scripts, without browser models");
