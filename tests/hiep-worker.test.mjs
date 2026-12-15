import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import worker from "../worker/index.js";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = readFileSync(join(root, "worker", "index.js"), "utf8");

assert.match(source, /GEMINI_API_KEY/);
assert.match(source, /x-goog-api-key/);
assert.match(source, /generativelanguage\.googleapis\.com\/v1beta\/models/);
assert.match(source, /ALLOWED_ORIGIN/);
assert.match(source, /maxOutputTokens/);
assert.match(source, /Access-Control-Allow-Origin/);
assert.doesNotMatch(source, /AIza[0-9A-Za-z_-]{20,}/, "repository must not contain a Gemini API key");

console.log("PASS: Hiep TuVi AI Worker keeps secrets external and uses guarded Gemini REST calls");

const ORIGIN = "https://hiep4294.github.io";
const ACCESS = "example-access-token-0123456789abcdef";
const base = { ALLOWED_ORIGIN: ORIGIN, ACCESS_TOKEN: ACCESS };

async function analyze(env, body = {}, headers = {}) {
  const request = new Request("https://worker.test/analyze", {
    method: "POST", headers: { "Content-Type": "application/json", Origin: ORIGIN, "X-Tuvi-Token": ACCESS, ...headers },
    body: JSON.stringify({ prompt: "test", max_output_tokens: 1800, ...body }),
  });
  return worker.fetch(request, { ...base, ...env });
}

test("health exposes only provider availability", async () => {
  const response = await worker.fetch(new Request("https://worker.test/health", { headers: { Origin: ORIGIN } }), {
    ...base, ANTHROPIC_API_KEY: "private-example-a", GEMINI_API_KEY: "private-example-g", OPENAI_API_KEY: " ",
    BRIDGE_URL: "https://private-bridge.example.test/tuvi-bridge",
  });
  const raw = await response.text();
  assert.doesNotMatch(raw, /private-example|private-bridge|API_KEY|example-access/);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), ORIGIN);
  assert.equal(JSON.parse(raw).version, "1.2.0");
  assert.deepEqual(JSON.parse(raw).providers, { bridge: true, anthropic: true, openai: false, gemini: true });
});

test("auto skips missing keys and stops after Anthropic success", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://api.anthropic.com/v1/messages");
    assert.equal(options.headers["x-api-key"], "example-a");
    assert.equal(options.headers["anthropic-version"], "2023-06-01");
    assert.deepEqual(JSON.parse(options.body), {
      model: "custom-claude", messages: [{ role: "user", content: "test" }], max_tokens: 1800, temperature: 0.35,
    });
    return Response.json({ content: [{ text: "one" }, { text: "two" }], usage: { input_tokens: 7, output_tokens: 4 } });
  });
  const data = await (await analyze({ ANTHROPIC_MODEL: "custom-claude", ANTHROPIC_API_KEY: "example-a" }, { provider: "auto" })).json();
  assert.equal(data.provider, "anthropic");
  assert.equal(data.text, "one\ntwo");
  assert.deepEqual(data.usage, { prompt_token_count: 7, candidates_token_count: 4, total_token_count: 11 });
  assert.equal(fetch.mock.callCount(), 1);
});

test("Worker uses the expanded token budget and bounds the provider timeout", async t => {
  t.mock.method(Date, "now", () => 1000);
  const timer = t.mock.method(globalThis, "setTimeout");
  t.mock.method(globalThis, "fetch", async (_url, options) => {
    assert.equal(JSON.parse(options.body).max_tokens, 8000);
    return Response.json({ content: [{ text: "ok" }] });
  });
  for (const timeout_ms of [240000, 500000]) {
    const response = await analyze({ ANTHROPIC_API_KEY: "example-a" }, { max_output_tokens: 8000, timeout_ms });
    assert.equal(response.status, 200);
  }
  assert.deepEqual(timer.mock.calls.map(call => call.arguments[1]), [235000, 235000]);
});

test("auto skips Anthropic without a key and falls back to OpenAI after an upstream failure", async t => {
  const attempts = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    attempts.push(new URL(url).hostname);
    if (url.includes("anthropic.com")) return Response.json({}, { status: 429 });
    assert.equal(url, "https://api.openai.com/v1/chat/completions");
    assert.equal(options.headers.Authorization, "Bearer example-o");
    assert.deepEqual(JSON.parse(options.body), {
      messages: [{ role: "user", content: "test" }], model: "custom-gpt", max_completion_tokens: 1800,
    });
    return Response.json({ choices: [{ message: { content: "ok" } }], usage: { prompt_tokens: 8, completion_tokens: 3 } });
  });
  const env = { OPENAI_API_KEY: "example-o", OPENAI_MODEL: "custom-gpt" };
  for (const anthropicKey of ["", "example-a"]) {
    const response = await analyze({ ...env, ANTHROPIC_API_KEY: anthropicKey }, { provider: "auto" });
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.equal(data.provider, "openai");
    assert.equal(data.model, "custom-gpt");
    assert.deepEqual(data.usage, { prompt_token_count: 8, candidates_token_count: 3, total_token_count: 11 });
  }
  assert.deepEqual(attempts, ["api.openai.com", "api.anthropic.com", "api.openai.com"]);
});

test("Gemini accepts legacy model requests and also serves as the last auto provider", async t => {
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.match(url, /googleapis\.com.*gemini-3\.[58]-flash/);
    assert.equal(options.headers["x-goog-api-key"], "example-g");
    return Response.json({ candidates: [{ content: { parts: [{ text: "Gemini output" }] } }] });
  });
  const env = { GEMINI_API_KEY: "example-g" };
  for (const body of [{ provider: "auto" }, { model: "gemini-3.5-flash" }]) {
    const data = await (await analyze(env, body)).json();
    assert.equal(data.provider, "gemini");
    assert.equal(data.text, "Gemini output");
    assert.equal(data.model, body.model || "gemini-3.8-flash");
  }
  assert.equal((await analyze(env, { provider: "openai" })).status, 503);
});

test("origin must match ALLOWED_ORIGIN and is never a wildcard", async () => {
  const health = (origin, env) => worker.fetch(new Request("https://worker.test/health", { headers: origin ? { Origin: origin } : {} }), env);
  assert.equal((await health(ORIGIN, { ACCESS_TOKEN: ACCESS })).status, 503);
  assert.equal((await health("https://evil.example", base)).status, 403);
  assert.equal((await health("", base)).status, 403);
  const denied = await health("https://evil.example", base);
  assert.equal(denied.headers.get("Access-Control-Allow-Origin"), null);
  const multi = await health("https://tuvi.example.com", { ...base, ALLOWED_ORIGIN: `${ORIGIN}, https://tuvi.example.com/` });
  assert.equal(multi.status, 200);
  const preflight = await worker.fetch(new Request("https://worker.test/analyze", { method: "OPTIONS", headers: { Origin: ORIGIN } }), base);
  assert.match(preflight.headers.get("Access-Control-Allow-Headers"), /X-Tuvi-Token/);
});

test("analyze needs a long ACCESS_TOKEN and the matching header", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json({ content: [{ text: "ok" }] }));
  const env = { ANTHROPIC_API_KEY: "example-a" };
  assert.equal((await analyze({ ...env, ACCESS_TOKEN: "" })).status, 503);
  assert.equal((await analyze({ ...env, ACCESS_TOKEN: "123456" }, {}, { "X-Tuvi-Token": "123456" })).status, 503);
  assert.equal((await analyze(env, {}, { "X-Tuvi-Token": "wrong-token" })).status, 401);
  assert.equal((await analyze(env, {}, { "X-Tuvi-Token": "" })).status, 401);
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal((await analyze(env, { prompt: "" })).status, 400);
  assert.equal((await analyze(env)).status, 200);
});

test("bridge provider forwards to the VPS with its own secret and comes first in auto", async t => {
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://bridge.example.test/tuvi-bridge/analyze");
    assert.equal(options.headers["X-Tuvi-Token"], "vps-secret");
    assert.equal(JSON.parse(options.body).prompt, "test");
    return Response.json({ text: "Luận giải", provider: "chatgpt-desktop", model: "ChatGPT" });
  });
  const env = { BRIDGE_URL: "https://bridge.example.test/tuvi-bridge/", BRIDGE_TOKEN: "vps-secret", ANTHROPIC_API_KEY: "example-a" };
  const data = await (await analyze(env, { provider: "auto" })).json();
  assert.equal(data.provider, "chatgpt-desktop");
  assert.equal(data.text, "Luận giải");
  for (const bad of ["http://1.2.3.4/tuvi-bridge", "https://u:p@bridge.example.test", "not a url"]) {
    const health = await worker.fetch(new Request("https://worker.test/health", { headers: { Origin: ORIGIN } }), { ...base, BRIDGE_URL: bad });
    assert.equal((await health.json()).providers.bridge, false);
  }
});
