import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../cloud-ai.js", import.meta.url), "utf8");
const endpoint = "https://tuvi.example.workers.dev";
const endpointKey = "tuvi-gemini-worker-endpoint";

const bridgeMeta = "https://bridge.example.workers.dev/";

function browser(values = {}, payload = {}, status = 200, timers = { setTimeout, clearTimeout }, meta = bridgeMeta) {
  const storage = new Map(Object.entries(values));
  const calls = [];
  const window = {
    navigator: { onLine: true },
    document: { querySelector: selector => selector === 'meta[name="tuvi-bridge-endpoint"]' ? { getAttribute: () => meta } : null },
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: key => storage.delete(key),
    },
    async fetch(url, options) {
      calls.push({ url, ...options, body: options.body && JSON.parse(options.body) });
      options.signal.throwIfAborted();
      return Response.json(url.endsWith("/health") && !("ok" in payload) ? { ok: true } : payload, { status });
    },
  };
  vm.runInNewContext(source, { window, URL, AbortController, ...timers });
  return { api: window.HiepCloudAI, calls, window, storage };
}

test("offline, missing settings and insecure Worker URLs disable cloud", async () => {
  assert.equal(browser().api.isAvailable(), false);
  assert.equal(browser({ [endpointKey]: "http://insecure.test" }).api.isAvailable(), false);
  const { api, calls, window } = browser({ [endpointKey]: endpoint });
  window.navigator.onLine = false;
  assert.equal(api.isAvailable(), false);
  await assert.rejects(api.analyze("prompt"), /Offline/);
  assert.equal(calls.length, 0);
});

test("legacy Worker setting sends auto to /analyze without browser credentials", async () => {
  const data = { provider: "openai", model: "worker-model", text: "tổng hợp" };
  const { api, calls } = browser({ [endpointKey]: endpoint + "/analyze/" }, data);
  assert.equal(api.isAvailable(), true);
  assert.deepEqual({ ...await api.analyze("prompt", { maxTokens: 1370 }) }, data);
  assert.equal(calls[0].url, endpoint + "/health");
  assert.equal(calls[1].url, endpoint + "/analyze");
  assert.deepEqual(calls[1].body, { prompt: "prompt", provider: "auto", max_output_tokens: 1370 });
  assert.deepEqual({ ...calls[1].headers }, { "Content-Type": "application/json" });
  assert.equal(calls[0].credentials, "omit");
});

test("analyze uses the default and custom timeouts to abort fetch and forwards the Worker limits", async () => {
  const delays = [];
  const timers = {
    setTimeout(abort, delay) {
      delays.push(delay);
      if (delay !== 5000) abort();
      return delay;
    },
    clearTimeout() {},
  };
  const { api, calls } = browser({ [endpointKey]: endpoint }, {}, 200, timers);
  await assert.rejects(api.analyze("prompt"), { name: "AbortError" });
  await assert.rejects(api.analyze("prompt", { maxTokens: 8000, timeoutMs: 240000 }), { name: "AbortError" });
  assert.deepEqual(delays, [5000, 600000, 5000, 240000]);
  assert.deepEqual(calls[3].body, { prompt: "prompt", provider: "auto", max_output_tokens: 8000, timeout_ms: 240000 });
});

for (const provider of ["anthropic", "openai"]) {
  test(`direct ${provider} request uses its own headers, model and token limit`, async () => {
    const anthropic = provider === "anthropic";
    const payload = anthropic ? { content: [{ text: "một" }, { text: "hai" }] } : { choices: [{ message: { content: "một" } }] };
    const { api, calls, storage } = browser({ [endpointKey]: endpoint }, payload);
    api.save({ mode: "direct", provider, key: "example-only" });
    assert.equal(storage.has(endpointKey), false);
    assert.equal(api.settings().provider, provider);
    const result = await api.analyze("dữ liệu", { maxTokens: 1400 });
    assert.equal(result.provider, provider);
    assert.equal(result.text, anthropic ? "một\nhai" : "một");
    const call = calls[0];
    assert.equal(call.url, anthropic ? "https://api.anthropic.com/v1/messages" : "https://api.openai.com/v1/chat/completions");
    assert.deepEqual(call.body.messages, [{ role: "user", content: "dữ liệu" }]);
    assert.equal(call.body.model, anthropic ? "claude-sonnet-5-5" : "gpt-5-mini");
    if (anthropic) {
      assert.equal(call.headers["anthropic-dangerous-direct-browser-access"], "true");
      assert.equal(call.headers["anthropic-version"], "2023-06-01");
      assert.equal(call.headers["x-api-key"], "example-only");
      assert.equal(call.body.max_tokens, 1400);
      assert.equal(call.body.temperature, 0.35);
    } else {
      assert.equal(call.headers.Authorization, "Bearer example-only");
      assert.equal(call.body.max_completion_tokens, 1400);
    }
    await api.test();
    assert.equal(calls[1].method, "GET");
    assert.ok(calls[1].url.endsWith("/models/" + call.body.model));
    api.save({ mode: "worker", endpoint });
    assert.equal(storage.has("tuvi-cloud-key"), false);
    assert.equal(api.settings().endpoint, endpoint);
  });
}

test("HTTP failures, empty output and caller cancellation reject", async () => {
  const config = { [endpointKey]: endpoint };
  await assert.rejects(browser(config, {}, 503).api.analyze("prompt"), /HTTP 503/);
  await assert.rejects(browser(config).api.analyze("prompt"), /văn bản/);
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(browser(config).api.analyze("prompt", { signal: controller.signal }), { name: "AbortError" });
});

test("default bridge needs a token and sends it on both requests", async () => {
  const base = "https://bridge.example.workers.dev";
  const { api, calls, storage } = browser({}, { ok: true, service: "tuvi-bridge", text: "luận giải", provider: "chatgpt-desktop", model: "ChatGPT" });
  assert.equal(api.settings().endpoint, base);
  assert.equal(api.isAvailable(), false);
  api.save({ mode: "worker", endpoint: "", token: "demo" });
  assert.equal(api.isAvailable(), true);
  assert.equal(storage.get("tuvi-bridge-token"), "demo");
  assert.equal((await api.analyze("abc")).provider, "chatgpt-desktop");
  assert.deepEqual(calls.map(call => call.url), [base + "/health", base + "/analyze"]);
  assert.ok(calls.every(call => call.headers["X-Tuvi-Token"] === "demo"));
  assert.equal(await api.test(), "AI trên máy nhà");
  api.save({ mode: "direct", provider: "openai", key: "" });
  assert.equal(storage.has("tuvi-bridge-token"), false);
  assert.equal(api.isAvailable(), false);
});

test("token verification posts an empty body and classifies bridge HTTP statuses", async () => {
  for (const [status, expected] of [[200, "ok"], [400, "ok"], [401, "wrong"], [403, "wrong"], [429, "blocked"], [500, "offline"], [502, "offline"], [504, "offline"]]) {
    const { api, calls, storage } = browser({ [endpointKey]: endpoint }, {}, status);
    assert.equal(await api.verifyToken("test-token"), expected);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, endpoint + "/analyze");
    assert.equal(calls[0].method, "POST");
    assert.deepEqual(calls[0].body, {});
    assert.equal(calls[0].headers["X-Tuvi-Token"], "test-token");
    assert.equal(storage.has("tuvi-bridge-token"), false);
  }
  const { api, window } = browser();
  window.fetch = async () => new Response(null, { status: 204 });
  assert.equal(await api.verifyToken("test-token"), "ok");
  window.fetch = async () => { throw new TypeError("Network error"); };
  assert.equal(await api.verifyToken("test-token"), "offline");
});

test("mã bị bộ gõ thêm dấu: báo riêng, không gửi mạng, không nhầm là máy tắt", async () => {
  const { api, calls } = browser({ [endpointKey]: endpoint }, {}, 401);
  for (const token of ["mấgia", "mã-ai", "ma gia"]) assert.equal(await api.verifyToken(token), "accented");
  assert.equal(calls.length, 0);
  assert.equal(await api.verifyToken("123456"), "wrong");
  assert.equal(calls.length, 1);
});

test("verification times out at the default or requested limit", async () => {
  const delays = [];
  const { api } = browser({}, {}, 200, {
    setTimeout(abort, ms) { delays.push(ms); abort(); },
    clearTimeout() {},
  });
  assert.equal(await api.verifyToken("test-token"), "offline");
  assert.equal(await api.verifyToken("test-token", { timeoutMs: 250 }), "offline");
  assert.deepEqual(delays, [8000, 250]);
});

test("explicit bridge analysis uses the verified bridge token while direct settings stay active", async () => {
  const { api, calls } = browser({
    [endpointKey]: endpoint,
    "tuvi-cloud-provider": "openai",
    "tuvi-cloud-key": "direct-test-key",
    "tuvi-bridge-token": "bridge-test-token",
  }, { text: "Luận giải", provider: "chatgpt-desktop" });
  const base = api.DEFAULT_BRIDGE_ENDPOINT;
  assert.equal(await api.verifyToken("bridge-test-token"), "ok");
  assert.equal(api.isAvailable({ bridge: true }), true);
  assert.equal((await api.analyze("prompt", { bridge: true })).provider, "chatgpt-desktop");
  assert.deepEqual(calls.map(call => call.url), [base + "/analyze", base + "/health", base + "/analyze"]);
  assert.ok(calls.every(call => call.headers["X-Tuvi-Token"] === "bridge-test-token"));
  assert.equal(api.settings().mode, "direct");
  assert.equal(api.settings().key, "direct-test-key");
});

test("loopback Worker URLs work and remote HTTP is rejected", () => {
  for (const host of ["localhost", "127.0.0.1"]) {
    assert.equal(browser({ [endpointKey]: "http://" + host + ":8787" }).api.isAvailable(), true);
  }
  assert.equal(browser({ [endpointKey]: "http://localhost.evil.test:8787" }).api.isAvailable(), false);
});

test("failed health or timeout stops before sending the report", async () => {
  for (const fixture of [
    browser({ [endpointKey]: endpoint }, {}, 503),
    browser({ [endpointKey]: endpoint }, { ok: false }),
    browser({ [endpointKey]: endpoint }, {}, 200, { setTimeout(abort, ms) { assert.equal(ms, 5000); abort(); }, clearTimeout() {} }),
  ]) {
    await assert.rejects(fixture.api.analyze("abc"), { code: "BRIDGE_OFFLINE" });
    assert.equal(fixture.calls.length, 1);
    assert.equal(fixture.calls[0].method, "GET");
  }
});

test("Worker health reports an unconfigured Worker without invoking analysis", async () => {
  const { api, calls } = browser({ [endpointKey]: endpoint }, { ok: true, providers: { anthropic: false, openai: false, gemini: false } });
  await assert.rejects(api.test(), /chưa cấu hình khóa/);
  assert.equal(calls[0].url, endpoint + "/health");
  assert.equal(calls[0].method, "GET");
});

test("an empty meta keeps the current VPS bridge so AI via the home computer works as before", async () => {
  const legacy = "https://baohanh.103-161-17-148.sslip.io/tuvi-bridge";
  const { api, calls } = browser({ "tuvi-bridge-token": "123456" }, {}, 200, undefined, "");
  assert.equal(api.DEFAULT_BRIDGE_ENDPOINT, legacy);
  assert.equal(api.isAvailable({ bridge: true }), true);
  assert.equal(await api.verifyToken("123456"), "ok");
  assert.equal(calls[0].url, legacy + "/analyze");
  // Không có mã thì không coi là đã cấu hình.
  assert.equal(browser({}, {}, 200, undefined, "").api.isAvailable(), false);
  // Meta không hợp lệ (http thường) cũng quay về cầu nối hiện tại.
  assert.equal(browser({}, {}, 200, undefined, "http://1.2.3.4/tuvi-bridge").api.DEFAULT_BRIDGE_ENDPOINT, legacy);
});

test("cloud HTTP errors preserve only valid string error codes", async () => {
  const cases = [
    [() => Response.json({error: "MODEL_LIMIT"}, {status: 503}), 503, "MODEL_LIMIT"],
    [() => new Response("<html>", {status: 502}), 502, undefined],
    [() => new Response("", {status: 502}), 502, undefined],
    [() => Response.json({error: {message: "x"}}, {status: 502}), 502, undefined],
    [() => Response.json(null, {status: 502}), 502, undefined]
  ];
  for (const [makeResponse, status, code] of cases) {
    const {api, window} = browser({[endpointKey]: endpoint}, {}, 200);
    window.fetch = async (url) => {
      const path = new URL(String(url), endpoint).pathname;
      if (path.endsWith("/health")) return Response.json({ok: true}, {status: 200});
      assert.ok(path.endsWith("/analyze"));
      return makeResponse();
    };
    await assert.rejects(async () => api.analyze("abc"), error => {
      assert.equal(error.message, "AI Cloud HTTP " + status);
      assert.equal(error.code, code);
      return true;
    });
  }
});
