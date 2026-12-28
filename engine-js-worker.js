/* Tu Vi + Bat Tu Web - bộ máy JavaScript (không cần Pyodide), cùng giao thức với engine-worker.js.
   Kết quả khớp từng chữ bản Python (tests/engine-js.test.mjs). */
const V = "1.2.0";
if (!self.TuViEngineJS?.WebApi) importScripts(...["lich-hnd", "am-duong", "dia-ban", "py", "chart-core", "bazi", "chart", "prompts", "web-api"].map((f) => `engine-js/${f}.js?v=${V}`));
const W = self.TuViEngineJS.WebApi;
postMessage({ type: "ready", message: "Bộ máy cục bộ đã sẵn sàng", progress: 100 });

self.onmessage = (event) => {
  const { id, action, payload } = event.data || {};
  let result;
  try {
    if (action === "generate") result = W.generateChart(payload);
    else if (action === "generate_extra") result = W.generateChart(payload, true);
    else if (action === "prompt") result = W.buildPrompt(String(payload.kind), Number(payload.index || 0));
    else if (action === "health") result = W.health();
    else throw new Error("Hành động không hợp lệ");
  } catch (error) {
    result = { ok: false, error: String(error?.message || error) };
  }
  postMessage({ type: "response", id, ...result });
};
