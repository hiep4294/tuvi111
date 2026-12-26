"use strict";

(function installCloudAI(root) {
  const ENDPOINT = "tuvi-gemini-worker-endpoint";
  const PROVIDER = "tuvi-cloud-provider";
  const KEY = "tuvi-cloud-key";
  const TOKEN = "tuvi-bridge-token";
  // Cầu nối hiện đang chạy (VPS chuyển tiếp tới máy tính ở nhà). Dùng khi thẻ meta để trống.
  const LEGACY_BRIDGE_ENDPOINT = "https://baohanh.103-161-17-148.sslip.io/tuvi-bridge";
  const DEFAULT_TIMEOUT_MS = 90000;
  const MODELS = { anthropic: "claude-sonnet-5-5", openai: "gpt-5-mini" };

  function workerBase(value) {
    if (!value) return "";
    const url = new URL(value);
    const local = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
    if ((!local && url.protocol !== "https:") || url.username || url.password || url.search || url.hash) {
      throw new Error("Địa chỉ Worker phải dùng HTTPS hoặc HTTP trên máy cục bộ.");
    }
    return url.href.replace(/\/+$/, "").replace(/\/(health|analyze)$/, "");
  }

  // Địa chỉ cầu nối mặc định đọc từ thẻ <meta name="tuvi-bridge-endpoint"> trong index.html.
  // Có thể trỏ tới Cloudflare Worker để trang web không lộ IP máy chủ; để trống thì dùng cầu nối VPS như cũ.
  function defaultBridgeEndpoint() {
    try {
      const value = root.document?.querySelector?.('meta[name="tuvi-bridge-endpoint"]')?.getAttribute?.("content") || "";
      return workerBase(value.trim()) || LEGACY_BRIDGE_ENDPOINT;
    } catch (_) {
      return LEGACY_BRIDGE_ENDPOINT;
    }
  }
  const DEFAULT_BRIDGE_ENDPOINT = defaultBridgeEndpoint();

  function settings({ bridge = false } = {}) {
    try {
      const provider = root.localStorage.getItem(PROVIDER);
      const direct = provider === "anthropic" || provider === "openai";
      if (direct && !bridge) {
        return { mode: "direct", provider, key: root.localStorage.getItem(KEY) || "", endpoint: "" };
      }
      const endpoint = direct ? DEFAULT_BRIDGE_ENDPOINT : workerBase(root.localStorage.getItem(ENDPOINT) || DEFAULT_BRIDGE_ENDPOINT);
      return { mode: "worker", endpoint, token: root.localStorage.getItem(TOKEN) || "", provider: "anthropic", key: "" };
    } catch (_) {
      return { mode: "worker", endpoint: "", provider: "anthropic", key: "" };
    }
  }

  function save({ mode, endpoint, provider, key, token = "" }) {
    const storage = root.localStorage;
    if (mode === "direct") {
      if (provider !== "anthropic" && provider !== "openai") throw new Error("Nhà cung cấp không hợp lệ.");
      storage.removeItem(KEY);
      storage.setItem(PROVIDER, provider);
      if (key.trim()) storage.setItem(KEY, key.trim());
      storage.removeItem(ENDPOINT);
      storage.removeItem(TOKEN);
    } else {
      let base;
      try { base = workerBase(endpoint.trim()); }
      catch (_) { throw new Error("Địa chỉ Worker phải dùng HTTPS hoặc HTTP trên máy cục bộ."); }
      if (base) storage.setItem(ENDPOINT, base);
      else storage.removeItem(ENDPOINT);
      if (token.trim()) storage.setItem(TOKEN, token.trim());
      else storage.removeItem(TOKEN);
      storage.removeItem(KEY);
      storage.removeItem(PROVIDER);
    }
  }

  function configured(config) {
    if (config.mode === "direct") return Boolean(config.key);
    return Boolean(config.endpoint && (config.endpoint !== DEFAULT_BRIDGE_ENDPOINT || config.token));
  }

  function isAvailable(options) {
    return root.navigator.onLine === true && configured(settings(options));
  }

  function activeSettings(options) {
    if (root.navigator.onLine !== true) throw new Error("Offline · dùng AI cục bộ/Local Rules");
    const config = settings(options);
    if (!configured(config)) throw new Error("Chưa cấu hình AI Cloud.");
    return config;
  }

  async function request(url, headers, body, signal, timeoutMs = DEFAULT_TIMEOUT_MS, readResponse = readJson) {
    const controller = new AbortController();
    const abort = () => controller.abort();
    if (signal?.aborted) abort();
    else signal?.addEventListener("abort", abort, { once: true });
    const timer = setTimeout(abort, timeoutMs);
    try {
      const response = await root.fetch(url, {
        method: body ? "POST" : "GET",
        headers: body ? { ...headers, "Content-Type": "application/json" } : headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
        cache: "no-store",
        redirect: "error",
        credentials: "omit",
      });
      return await readResponse(response);
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
    }
  }

  async function readJson(response) {
    if (!response.ok) {
      const error = new Error(`AI Cloud HTTP ${response.status}`);
      let body;
      try {
        body = await response.json();
      } catch {
        // Preserve the original HTTP error for invalid or empty bodies.
      }
      if (typeof body?.error === "string" && /^[A-Z][A-Z_]{1,49}$/.test(body.error)) {
        error.code = body.error;
      }
      throw error;
    }
    return response.json();
  }

  async function verifyToken(token, { timeoutMs = 8000 } = {}) {
    const { endpoint } = settings({ bridge: true });
    if (!endpoint) return "unconfigured";
    // Bộ gõ tiếng Việt có thể biến mã thành chữ có dấu; trình duyệt không gửi được, đừng báo nhầm là máy tắt.
    if (!/^[\x21-\x7e]+$/.test(token)) return "accented";
    try {
      return await request(endpoint + "/analyze", workerHeaders({ token }), {}, undefined, timeoutMs, (response) => {
        if (response.status === 400 || response.ok) return "ok";
        if (response.status === 401 || response.status === 403) return "wrong";
        if (response.status === 429) return "blocked"; // sai mã quá nhiều lần, cầu nối tạm chặn 10 phút
        return "offline";
      });
    } catch (_) {
      return "offline";
    }
  }

  function directApi({ provider, key }) {
    if (provider === "anthropic") {
      return { base: "https://api.anthropic.com/v1", headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      } };
    }
    return { base: "https://api.openai.com/v1", headers: { Authorization: `Bearer ${key}` } };
  }

  function workerHeaders(config) {
    return config.token ? { "X-Tuvi-Token": config.token } : {};
  }

  async function workerHealth(config, signal) {
    try {
      const data = await request(config.endpoint + "/health", workerHeaders(config), undefined, signal, 5000);
      if (data?.ok !== true) throw new Error("Worker chưa sẵn sàng.");
      return data;
    } catch (error) {
      if (signal?.aborted) throw error;
      throw Object.assign(new Error("Không kết nối được cầu nối. " + error.message), { code: "BRIDGE_OFFLINE" });
    }
  }

  function answersQuestions(version) {
    const [major, minor] = String(version).split(".").map(Number);
    return major > 1 || (major === 1 && minor >= 7);
  }

  async function analyze(prompt, { maxTokens = 1800, signal, timeoutMs, bridge = false } = {}) {
    const config = activeSettings({ bridge });
    let { provider } = config;
    let model = MODELS[provider];
    let text;
    if (config.mode === "worker") {
      await workerHealth(config, signal);
      const data = await request(config.endpoint + "/analyze", workerHeaders(config), {
        prompt, provider: "auto", max_output_tokens: maxTokens,
        ...(timeoutMs !== undefined ? { timeout_ms: timeoutMs } : {}),
      }, signal, timeoutMs ?? 600000);
      text = data.text;
      provider = data.provider || "gemini";
      model = data.model;
    } else {
      const { base, headers } = directApi(config);
      const messages = [{ role: "user", content: prompt }];
      let data;
      if (provider === "anthropic") {
        data = await request(base + "/messages", headers, { model, messages, max_tokens: maxTokens, temperature: 0.35 }, signal, timeoutMs);
        text = data.content?.map(part => part.text).filter(Boolean).join("\n");
      } else {
        data = await request(base + "/chat/completions", headers, { model, messages, max_completion_tokens: maxTokens }, signal, timeoutMs);
        text = data.choices?.[0]?.message?.content;
      }
      model = data.model || model;
    }
    if (typeof text !== "string" || !text.trim()) throw new Error("AI Cloud không trả về văn bản.");
    return { text: text.trim(), provider, model };
  }

  // Hỏi thêm một câu về lá số, chỉ qua cầu nối. Bản cầu nối cũ trả cả bài dài thì coi như chưa hỗ trợ.
  async function ask({ prompt, question, reading = "", history = [] }, { signal, timeoutMs = 650000 } = {}) {
    const config = activeSettings({ bridge: true });
    const health = await workerHealth(config, signal);
    if (health.service !== "tuvi-bridge" || !answersQuestions(health.version)) {
      throw Object.assign(new Error("Cầu nối chưa hỗ trợ hỏi thêm."), { code: "NOT_SUPPORTED" });
    }
    const data = await request(config.endpoint + "/analyze", workerHeaders(config), { prompt, question, reading, history }, signal, timeoutMs);
    if (data.kind !== "answer" || typeof data.text !== "string" || !data.text.trim()) throw new Error("AI không trả lời câu hỏi.");
    return { text: data.text.trim(), provider: data.provider, model: data.model };
  }

  async function test() {
    const config = activeSettings();
    if (config.mode === "worker") {
      const health = await workerHealth(config);
      if (health.providers && !Object.values(health.providers).some(Boolean)) throw new Error("Worker chưa cấu hình khóa API.");
      return health.service === "tuvi-bridge" || health.providers?.bridge ? "AI trên máy nhà" : "Worker";
    }
    const { base, headers } = directApi(config);
    const model = MODELS[config.provider];
    await request(base + "/models/" + model, headers);
    return model;
  }

  root.HiepCloudAI = Object.freeze({ DEFAULT_BRIDGE_ENDPOINT, settings, save, isAvailable, verifyToken, analyze, ask, test });
})(window);
