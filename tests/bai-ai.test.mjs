import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
const ma = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const la = (id, nam = 2026) => ({ chart_id: id, annual: { annual_year: nam } });

function trang({ kho = new Map(), toiDa = Infinity, coMang = true, ask } = {}) {
  const nut = () => ({ hidden: false, value: "", textContent: "", disabled: false, con: [], classList: { toggle() {} }, focus() {}, setAttribute() {},
    addEventListener(l, f) { this[l] = f; }, append(...n) { this.con.push(...n); }, replaceChildren(...n) { this.con = n; }, get lastElementChild() { return this.con.at(-1); } });
  const o = Object.fromEntries(["hoiThem", "hoiThemForm", "hoiThemDs", "hoiThemCau", "hoiThemNut", "hoiThemBao", "hoiThemGoiY"].map((id) => [id, nut()]));
  const goi = [];
  const window = {
    Date, console, setInterval: () => 1, clearInterval() {},
    document: { getElementById: (id) => o[id] || null, createElement: nut },
    localStorage: { getItem: (k) => kho.get(k) ?? null, setItem(k, v) { if (v.length > toiDa) throw new Error("hết chỗ"); kho.set(k, v); } },
    renderMarkdownSafe: (t) => t.replaceAll("<", "&lt;"),
    HiepAiLiteRouter: { reportFor: () => "BÁO CÁO" },
    HiepCloudAI: { isAvailable: () => coMang, ask: async (x) => { goi.push(JSON.parse(JSON.stringify(x))); return ask ? ask(x) : { text: "<Đáp> " + x.question, provider: "claude-code" }; } },
  };
  window.window = window;
  vm.runInNewContext(ma("bai-ai.js"), window);
  return { window, o, goi, kho, B: window.HiepBaiAI };
}

test("lưu bài theo lá số và năm xem, giữ 12 bài gần nhất, xóa bài không mất câu đã hỏi", async () => {
  const { window, o, B } = trang();
  for (let i = 1; i <= 13; i++) assert.ok(B.luu(la(i), { text: "Bài " + i, nhan: "Claude" }));
  assert.equal(B.lay(la(1)), null);
  assert.equal(B.lay(la(13)).text, "Bài 13");
  assert.equal(B.lay(la(13, 2027)), null);
  window.__HIEP_TUVI_CHART__ = la(13);
  o.hoiThemCau.value = "Hỏi";
  await B.hoi();
  assert.ok(B.xoa(la(13)));
  assert.equal(B.lay(la(13)).text, "");
  assert.equal(B.lay(la(13)).hoi.length, 1);
});

test("hết chỗ chứa: bỏ bài cũ, giữ bài mới; dữ liệu hỏng thì coi như chưa có", () => {
  const { B } = trang({ toiDa: 300 });
  for (let i = 1; i <= 4; i++) B.luu(la(i), { text: "x".repeat(60), nhan: "" });
  assert.ok(B.lay(la(4)));
  assert.equal(B.lay(la(1)), null);
  assert.equal(trang({ kho: new Map([["tuvi-ai-bai", "{hỏng"]]) }).B.lay(la(1)), null);
});

test("hỏi thêm: gửi kèm bài và ba câu gần nhất, trả lời hiện dạng an toàn, không gửi câu trống", async () => {
  const { window, o, goi, B } = trang();
  window.__HIEP_TUVI_CHART__ = la(1);
  B.luu(la(1), { text: "Bài luận", nhan: "Claude" });
  await B.hoi();
  assert.equal(goi.length, 0);
  for (const q of ["1", "2", "3", "4", "5"]) { o.hoiThemCau.value = q; await B.hoi(); }
  assert.deepEqual(goi[0], { prompt: "BÁO CÁO", question: "1", reading: "Bài luận", history: [] });
  assert.deepEqual(goi[4].history.map((x) => x.q), ["2", "3", "4"]);
  assert.equal(o.hoiThemDs.con.length, 5);
  assert.equal(o.hoiThemDs.con[4].con[1].innerHTML, "&lt;Đáp> 5");
  assert.equal(o.hoiThemCau.value, "");
  assert.equal(o.hoiThemNut.disabled, false);
});

test("hỏi lỗi: giữ câu hỏi trong ô, nói rõ lý do; đổi lá số giữa chừng thì câu trả lời về đúng lá số cũ", async () => {
  const loi = trang({ ask: async () => { throw Object.assign(new Error(), { code: "MODEL_LIMIT" }); } });
  loi.window.__HIEP_TUVI_CHART__ = la(1);
  loi.o.hoiThemCau.value = "Câu khó";
  await loi.B.hoi();
  assert.equal(loi.o.hoiThemCau.value, "Câu khó");
  assert.match(loi.o.hoiThemBao.textContent, /hết lượt/);
  assert.equal(loi.B.lay(la(1)), null);

  const doi = trang({ ask: async () => { doi.window.__HIEP_TUVI_CHART__ = la(2); return { text: "Đáp", provider: "openai" }; } });
  doi.window.__HIEP_TUVI_CHART__ = la(1);
  doi.o.hoiThemCau.value = "Q";
  await doi.B.hoi();
  assert.equal(doi.B.lay(la(1)).hoi[0].nhan, "ChatGPT");
  assert.equal(doi.B.lay(la(2)), null);
  assert.equal(doi.o.hoiThemDs.con.length, 0);
});

test("chưa có mã AI: ẩn ô hỏi, vẫn xem lại được câu đã hỏi", () => {
  const kho = new Map([["tuvi-ai-bai", JSON.stringify([{ id: "1:2026", text: "", hoi: [{ q: "a", a: "b" }] }])]]);
  const { window, o, B } = trang({ kho, coMang: false });
  window.__HIEP_TUVI_CHART__ = la(1); B.capNhat();
  assert.deepEqual([o.hoiThem.hidden, o.hoiThemForm.hidden, o.hoiThemDs.con.length], [false, true, 1]);
  window.__HIEP_TUVI_CHART__ = la(2); B.capNhat();
  assert.equal(o.hoiThem.hidden, true);
});

test("cầu nối bản cũ: báo chưa hỗ trợ, không gửi câu hỏi", async () => {
  for (const [version, duoc] of [["1.6.1", false], ["1.7.0", true], ["1.10.0", true], ["2.0.0", true], [undefined, false]]) {
    const gui = [];
    const window = { navigator: { onLine: true }, URL, AbortController, setTimeout, clearTimeout, localStorage: { getItem: (k) => (k === "tuvi-bridge-token" ? "ma" : null) },
      fetch: async (url, { body }) => { if (body) gui.push(JSON.parse(body)); return Response.json(body ? { text: "Đáp", kind: "answer", provider: "openai" } : { ok: true, service: "tuvi-bridge", version }); } };
    vm.runInNewContext(ma("cloud-ai.js"), Object.assign(window, { window }));
    const hoi = window.HiepCloudAI.ask({ prompt: "p", question: "q" });
    if (duoc) assert.equal((await hoi).text, "Đáp"); else await assert.rejects(hoi, { code: "NOT_SUPPORTED" });
    assert.equal(gui.length, duoc ? 1 : 0, String(version));
  }
});
