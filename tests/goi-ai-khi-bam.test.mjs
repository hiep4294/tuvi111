// Cầu nối AI chỉ được gọi khi người dùng bấm. Ghép bốn tệp thật, chỉ giả bộ máy an sao, trang và mạng.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const tep = ["autonomous.js", "cloud-ai.js", "analysis-choice.js", "ai-lite-router.js"]
  .map((ten) => readFileSync(new URL("../" + ten, import.meta.url), "utf8"));

function nut(tag = "div") {
  return {
    tag, dataset: {}, style: {}, childNodes: [], value: "", className: "",
    addEventListener(loai, xuLy) { this[loai] = xuLy; },
    setAttribute() {}, focus() {}, select() {}, showModal() { this.open = true; }, close() { this.open = false; },
    remove() { if (this.parent) this.parent.childNodes = this.parent.childNodes.filter((n) => n !== this); this.parent = null; },
    append(...cac) { for (const n of cac) { n.remove?.(); n.parent = this; this.childNodes.push(n); } },
    appendChild(n) { this.append(n); },
    prepend(n) { this.replaceChildren(n, ...this.childNodes); },
    replaceChildren(...cac) { this.childNodes = []; this.append(...cac); },
    querySelectorAll(chon) {
      if (this.con?.[chon]) return [this.con[chon]];
      if (chon === "button") return [];
      return this.childNodes.flatMap((n) => [
        ...(chon.split(", ").some((c) => c === n.tag || c === "." + n.className) ? [n] : []), ...n.querySelectorAll(chon)]);
    },
    querySelector(chon) { return this.querySelectorAll(chon)[0] || null; },
  };
}

function trang(luu = {}) {
  const kho = new Map(Object.entries({ "tuvi-bridge-token": "ma-thu", ...luu }));
  const mang = [], henGio = [], nghe = [];
  let hopThoai, soLa = 0, loiForm = false;
  const nodes = { geminiOutput: nut(), geminiResultPanel: nut("section"), generateButton: nut("button") };
  const baoCao = nut(); baoCao.className = "full-offline-reading";
  nodes.geminiOutput.append(baoCao);
  nodes.geminiOutput.dataset.raw = "Báo cáo cục bộ";
  const form = {
    id: "birthForm", reportValidity: () => true,
    requestSubmit() {
      const event = { target: form, preventDefault() {}, stopPropagation() { this.dung = true; } };
      for (const xuLy of nghe) { xuLy(event); if (event.dung) return; }
      if (loiForm) return; // app.js: parseForm báo lỗi thì không gọi bộ máy
      window.lapLaSo();
    },
  };
  nodes.birthForm = form;
  const window = {
    console, URL, AbortController, clearTimeout, Date,
    setTimeout: (viec, ms) => (ms === 180 ? henGio.push(viec) : 0),
    navigator: { onLine: true },
    localStorage: { getItem: (k) => kho.get(k) ?? null, setItem: (k, v) => kho.set(k, String(v)), removeItem: (k) => kho.delete(k) },
    document: {
      head: null, body: { append(n) { hopThoai = n; } },
      getElementById: (id) => nodes[id] || null, querySelector: () => null, querySelectorAll: () => [],
      addEventListener: (loai, xuLy) => { if (loai === "submit") nghe.push(xuLy); },
      createElement(tag) {
        const n = nut(tag);
        if (tag === "dialog") n.con = Object.fromEntries(["Local", "Ai", "Token", "Cancel", "Status"].map((t) => ["#analysisChoice" + t, nut()]));
        return n;
      },
    },
    MutationObserver: class { observe() {} },
    addEventListener() {}, alert() {}, toast() {}, setGeminiStatus() {}, parseForm: () => ({}),
    renderMarkdownSafe: (t) => t,
    HiepTuViAI: {}, HiepTuViKnowledge: {},
    callWorker: async () => ({ chart: { chart_id: String(++soLa) } }),
    async fetch(url, { body }) {
      mang.push(url.split("/").pop());
      if (url.endsWith("/health")) return Response.json({ ok: true, service: "tuvi-bridge" });
      return JSON.parse(body).prompt ? Response.json({ text: "Bài AI", provider: "anthropic", model: "m" }) : Response.json({}, { status: 400 });
    },
  };
  window.window = window;
  window.lapLaSo = () => window.callWorker("generate", {});
  for (const ma of tep) vm.runInNewContext(ma, window);
  const nghi = () => new Promise((xong) => setImmediate(xong));
  async function xong() {
    await nghi();
    for (const viec of henGio.splice(0)) viec();
    for (let i = 0; i < 5; i++) await nghi();
    return mang.splice(0);
  }
  return {
    window, xong, output: nodes.geminiOutput,
    loiForm(v) { loiForm = v; },
    moTrang() { window.lapLaSo(); return xong(); },
    async lap(cach) {
      form.requestSubmit();
      if (cach === "local") hopThoai.con["#analysisChoiceLocal"].click();
      else await hopThoai.con["#analysisChoiceAi"].submit({ preventDefault() {} });
      return xong();
    },
  };
}

test("mở trang, tải lại: hiện báo cáo cục bộ, không gọi cầu nối dù mã đã lưu", async () => {
  const t = trang({ "tuvi-analysis-choice": "ai" });
  assert.deepEqual(await t.moTrang(), []);
  assert.match(t.output.childNodes[0].textContent, /đang hiển thị báo cáo cục bộ/);
  assert.equal(t.output.childNodes[1].className, "full-offline-reading");
  assert.equal(t.output.dataset.raw, "Báo cáo cục bộ");
});

test("mở trang có khóa API riêng cũng không gọi mạng", async () => {
  assert.deepEqual(await trang({ "tuvi-cloud-provider": "openai", "tuvi-cloud-key": "khoa-thu" }).moTrang(), []);
});

test("mở trang có luận giải đã dán: hiện lại bản dán, không gọi mạng", async () => {
  const t = trang({ "tuvi-chatgpt-reply:1": "Bản đã dán" });
  assert.deepEqual(await t.moTrang(), []);
  assert.match(t.output.dataset.raw, /^Bản đã dán/);
});

test("chọn AI phân tích thì gọi đúng một bài; chọn cục bộ thì không gọi", async () => {
  const t = trang();
  assert.deepEqual(await t.lap("local"), []);
  assert.deepEqual(await t.lap("ai"), ["analyze", "health", "analyze"]); // lần đầu là kiểm tra mã
  assert.match(t.output.dataset.raw, /^Bài AI/);
});

test("lựa chọn AI không dính sang lần lập sau", async () => {
  const t = trang();
  await t.lap("ai");
  assert.deepEqual(await t.moTrang(), []);
  assert.deepEqual(await t.lap("local"), []);
});

test("bấm AI mà biểu mẫu lỗi thì lần tự mở lại sau đó vẫn không gọi", async () => {
  const t = trang();
  t.loiForm(true);
  assert.deepEqual(await t.lap("ai"), ["analyze"]);
  assert.deepEqual(await t.moTrang(), []);
});

test("bấm AI tổng hợp lại thì gọi", async () => {
  const t = trang();
  await t.moTrang();
  t.window.runGeminiAnalysis({ type: "click" });
  assert.deepEqual(await t.xong(), ["health", "analyze"]);
});
