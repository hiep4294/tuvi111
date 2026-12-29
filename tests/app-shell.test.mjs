import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { TRANG } from "../dong-goi.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, "index.html"), "utf8");
const app = readFileSync(join(root, "app.js"), "utf8");
const worker = readFileSync(join(root, "engine-worker.js"), "utf8");
const serviceWorker = readFileSync(join(root, "service-worker.js"), "utf8");
const autonomousStyles = readFileSync(join(root, "styles-autonomous.css"), "utf8");
const guard = readFileSync(join(root, "webgpu-failure-guard.js"), "utf8");
const router = readFileSync(join(root, "ai-lite-router.js"), "utf8");
const cpuController = readFileSync(join(root, "browser-cpu-ai.js"), "utf8");
const nativeAi = readFileSync(join(root, "browser-native-ai.js"), "utf8");
const domain06b = readFileSync(join(root, "hiep-tuvi-06b-domain.js"), "utf8");
const controller06b = readFileSync(join(root, "hiep-tuvi-06b.js"), "utf8");

assert.match(html, /<title>Tử Vi \+ Bát Tự — Web v2\.25<\/title>/);
assert.match(html, /<option value="tucLe">Tục lệ<\/option>/);
assert.match(html, /<label id="dtNhomWrap" hidden>Nhóm tục lệ/);
assert.match(html, /<select id="dtXacMinh">\s*<option value="">Tất cả<\/option>\s*<option value="du">Đã đối chiếu<\/option>\s*<option value="chua">Chưa xác minh<\/option>/);
assert.match(html, /AI QUA MÁY TÍNH/);
// Đã bỏ luận AI miễn phí chạy trên trình duyệt (Qwen 0.6B, WebGPU Lite, CPU, Chrome built-in).
for (const gone of [/hiep06b/, /0\.6B/, /Qwen/, /geminiModel/, /hiep-tuvi-06b/, /browser-cpu-ai\.js/, /browser-native-ai\.js/]) {
  assert.doesNotMatch(html, gone);
}
for (const f of TRANG) assert.doesNotMatch(f, /^(hiep-tuvi-06b|browser-)/, "không gộp AI chạy trên trình duyệt vào trang");
assert.ok(TRANG.includes("hiep-tuvi-knowledge.js"));
assert.match(html, /Content-Security-Policy/);
assert.match(html, /script-src[^;]*https:\/\/cdn\.jsdelivr\.net/);
assert.match(html, /connect-src[^;]*https:\/\/huggingface\.co/);
assert.match(html, /connect-src[^;]*https:\/\/\*\.huggingface\.co/);
assert.match(html, /connect-src[^;]*https:\/\/\*\.xethub\.hf\.co/);
// Cầu nối VPS hiện tại vẫn được phép kết nối (AI qua máy tính chạy như cũ khi meta để trống).
for (const origin of ["https://*.workers.dev", "https://baohanh.103-161-17-148.sslip.io", "https://api.anthropic.com", "https://api.openai.com"]) {
  assert.ok(html.match(/connect-src[^;]*/)[0].includes(origin));
}
assert.doesNotMatch(html, /connect-src[^;]*chatgpt\.com/);
// Thứ tự cũ của các thẻ <script> nay là thứ tự gộp trong goi-trang.js.
assert.ok(TRANG.indexOf("autonomous.js") > TRANG.indexOf("app.js"));
assert.deepEqual(TRANG.slice(-4), ["cloud-ai.js", "analysis-choice.js", "bai-ai.js", "ai-lite-router.js"]);
assert.match(html, /<script src="goi-trang\.js\?v=[\d.]+" defer/);

// Deterministic engine remains the FACT/CALC authority and always renders Local Rules first.
assert.match(app, /renderOfflineSummary\(state\.chart\)/);
assert.match(worker, /vendor\/pyodide/);
assert.match(serviceWorker, /tuvi-battu-web-v2\.25-bridge/);
// Trang chính không còn dùng model trên trình duyệt nên không cache sẵn các file này.
for (const f of ["hiep-tuvi-06b", "hiep-tuvi-06b-worker", "hiep-tuvi-06b-domain", "browser-native-ai", "browser-cpu-ai", "browser-cpu-ai-worker", "browser-ai", "browser-ai-worker"]) {
  assert.ok(!serviceWorker.includes(`"./${f}.js"`), f);
}
assert.match(serviceWorker, /vendor\/pyodide\/pyodide\.asm\.wasm/);

assert.match(router, /VERSION = "1.10.0"/);
assert.doesNotMatch(router, /Qwen/);
assert.match(router, /root\.runGeminiAnalysis = runLite/);

// 0.6B is lazy: controller creates its worker only when ensureModel/generate is called.
assert.match(controller06b, /new Worker/);
assert.match(controller06b, /hiep-tuvi-06b-worker\.js\?v=0\.1\.0/);
assert.match(domain06b, /knowledgeForPalaces/);
assert.match(domain06b, /180–320 từ/);

assert.match(guard, /Invalid ShaderModule|index_kernel/);
assert.match(cpuController, /SmolLM2-135M-Instruct-ONNX-MHA/);
assert.match(nativeAi, /LanguageModel\.create/);
assert.match(nativeAi, /Translator\.create/);
assert.match(autonomousStyles, /\[hidden\]\s*\{\s*display:\s*none\s*!important/);
assert.match(autonomousStyles, /overflow-x:\s*hidden/);

console.log("PASS: v2.25 loads the analysis choice before the router and keeps AI only through the home-computer bridge");
