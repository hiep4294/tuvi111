/* Cầu nối giống web_api.py: nhận payload như trang gửi, trả {ok, chart|prompt|error}. Chạy trong worker hoặc Node. */
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const E = root.TuViEngineJS || {};
  const CH = isNode ? require("./chart.js") : E.Chart;
  const PR = isNode ? require("./prompts.js") : E.Prompts;
  let current = null;

  function toInt(v, key) {
    if (v === undefined) { const e = new Error(`'${key}'`); e.name = "KeyError"; throw e; }
    if (typeof v === "boolean") return v ? 1 : 0;
    if (typeof v === "number" && Number.isFinite(v)) return Math.trunc(v);
    if (typeof v === "string" && /^\s*[+-]?\d+\s*$/.test(v)) return parseInt(v, 10);
    const e = new Error(`invalid literal for int() with base 10: ${JSON.stringify(v)}`); e.name = "ValueError"; throw e;
  }
  const loi = (e) => ({ ok: false, error: `${e && e.name ? e.name : "Error"}: ${e && e.message !== undefined ? e.message : e}` });

  function generateChart(payload, giuLaSoHienTai = false) {
    try {
      const p = payload || {};
      const birth = { name: String(p.name ?? "").trim(), gender: toInt(p.gender, "gender"), calendar_type: "solar", day: toInt(p.day, "day"), month: toInt(p.month, "month"),
        year: toInt(p.year, "year"), hour: toInt(p.hour, "hour"), minute: toInt(p.minute, "minute"), is_leap_month: false, bazi_month_method: "jieqi",
        tu_hoa_method: String(p.tu_hoa_method ?? "nam_phai_viet"), placement_profile: "tracuutuvi_reference",
        annual_year: toInt(p.annual_year ?? p.year, p.annual_year === undefined ? "year" : "annual_year") };
      const chart = CH.generateChart(birth);
      if (!giuLaSoHienTai) current = chart;
      return { ok: true, chart: JSON.parse(JSON.stringify(chart)) };
    } catch (e) { return loi(e); }
  }
  function buildPrompt(kind, index = 0) {
    try {
      if (!current) { const e = new Error("Chưa lập lá số"); e.name = "RuntimeError"; throw e; }
      return { ok: true, prompt: PR.buildPrompt(current, kind, index) };
    } catch (e) {
      const m = /^(\w+Error|StopIteration): ?(.*)$/s.exec(e.message || "");
      return m ? { ok: false, error: `${m[1]}: ${m[2]}` } : loi(e);
    }
  }
  const health = () => ({ ok: true, engine: "TuViBatTuWeb", source: "web-v1.15", impl: "javascript" });

  const api = { generateChart, buildPrompt, health };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.WebApi = api;
  if (isNode) module.exports = api;
})(typeof self !== "undefined" ? self : this);
