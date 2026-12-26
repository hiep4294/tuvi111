/* Bài AI của từng lá số: lưu trên máy để mở lại không phải chờ, và phần “Hỏi thêm về lá số”.
   Câu hỏi chỉ gửi đi khi người dùng bấm Hỏi. */
"use strict";

(function installBaiAI(root) {
  const KHOA = "tuvi-ai-bai", TOI_DA_BAI = 12, TOI_DA_HOI = 20, DAI_CAU_HOI = 500;
  const el = (id) => root.document.getElementById(id);
  let dangHoi = null;

  // Cùng ngày giờ sinh nhưng khác năm xem là một bài khác. chart_id lặp lại sau 60 năm và không phân biệt cách an Tứ Hóa,
  // nên mã bài có thêm năm sinh âm lịch và cách an Tứ Hóa.
  const maCu = (chart) => (chart?.chart_id == null ? "" : `${chart.chart_id}:${chart.annual?.annual_year ?? chart.annual?.year ?? chart.input?.annual_year ?? ""}`);
  const cachHoa = (chart) => chart?.input?.tu_hoa_method || "nam_phai_viet";
  function maBai(chart) {
    const ma = maCu(chart), nam = chart?.normalized?.chart_lunar_year;
    return ma && nam != null ? `${ma}:${nam}:${cachHoa(chart)}` : ma;
  }

  function doc() {
    try {
      const ds = JSON.parse(root.localStorage.getItem(KHOA) || "[]");
      return Array.isArray(ds) ? ds.filter((b) => b && typeof b.id === "string" && typeof b.text === "string") : [];
    } catch (_) { return []; }
  }
  // Hết chỗ chứa thì bỏ dần bài cũ nhất, giữ bài vừa ghi.
  function ghi(ds) {
    for (let n = Math.min(ds.length, TOI_DA_BAI); n >= 0; n--) {
      try { root.localStorage.setItem(KHOA, JSON.stringify(ds.slice(0, n))); return n > 0 || !ds.length; } catch (_) { /* thử ít hơn */ }
    }
    return false;
  }
  // Bài lưu trước bản 1.37 dùng mã ngắn; chỉ nhận lại khi lá số dùng cách an Tứ Hóa mặc định.
  function lay(chart) {
    const id = maBai(chart);
    if (!id) return null;
    const ds = doc();
    return ds.find((b) => b.id === id) || (cachHoa(chart) === "nam_phai_viet" && ds.find((b) => b.id === maCu(chart))) || null;
  }
  function sua(chart, thay) {
    const id = maBai(chart);
    if (!id) return false;
    const ds = doc(), cu = lay(chart) || { text: "", nhan: "", luc: "", hoi: [] };
    return ghi([{ ...cu, ...thay(cu), id }, ...ds.filter((b) => b.id !== id && b.id !== cu.id)]);
  }
  const luu = (chart, { text, nhan }) => sua(chart, () => ({ text, nhan, luc: new Date().toISOString() }));
  // Xóa bài nhưng giữ các câu đã hỏi.
  const xoa = (chart) => (lay(chart)?.text ? sua(chart, () => ({ text: "", nhan: "", luc: "" })) : true);

  const NHAN = { "chatgpt-desktop": "ChatGPT", openai: "ChatGPT", "claude-code": "Claude", anthropic: "Claude" };
  const LOI = {
    BRIDGE_OFFLINE: "Máy ở nhà đang tắt nên chưa hỏi được. Câu hỏi vẫn còn trong ô.",
    MODEL_LIMIT: "ChatGPT và Claude đều đang hết lượt. Hãy thử lại sau.",
    NOT_SUPPORTED: "Cầu nối trên máy ở nhà là bản cũ, chưa trả lời được câu hỏi thêm.",
  };

  function veCau({ q, a, nhan }) {
    const khung = root.document.createElement("article");
    khung.className = "hoi-cau";
    const hoi = root.document.createElement("h3");
    hoi.textContent = q;
    const dap = root.document.createElement("div");
    dap.innerHTML = root.renderMarkdownSafe(a);
    const ai = root.document.createElement("small");
    ai.className = "muted";
    ai.textContent = nhan ? `${nhan} trả lời, chỉ để tham khảo` : "Chỉ để tham khảo";
    khung.append(hoi, dap, ai);
    return khung;
  }

  function capNhat() {
    const o = el("hoiThem");
    if (!o) return;
    const chart = root.__HIEP_TUVI_CHART__, hoi = lay(chart)?.hoi || [];
    const dung = Boolean(chart && root.HiepCloudAI?.isAvailable({ bridge: true }));
    o.hidden = !dung && !hoi.length;
    el("hoiThemForm").hidden = !dung;
    el("hoiThemDs").replaceChildren(...hoi.map(veCau));
    if (!dangHoi) bao("");
  }
  function bao(chu, loi = false) {
    const o = el("hoiThemBao");
    o.textContent = chu;
    o.classList.toggle("loi", loi);
  }

  async function hoi(event) {
    event?.preventDefault?.();
    const chart = root.__HIEP_TUVI_CHART__, o = el("hoiThemCau"), q = o.value.trim();
    if (!chart || dangHoi) return;
    if (!q) { bao("Bạn chưa gõ câu hỏi.", true); o.focus(); return; }
    const nut = el("hoiThemNut"), luot = {};
    dangHoi = luot;
    nut.disabled = true;
    const dung = demGio((cho) => bao(`Đang xem lại lá số để trả lời, thường dưới 1 phút · ${cho}`));
    try {
      const b = lay(chart);
      const kq = await root.HiepCloudAI.ask({
        prompt: root.HiepAiLiteRouter.reportFor(chart), question: q, reading: b?.text || "",
        history: (b?.hoi || []).slice(-3).map((x) => ({ q: x.q, a: x.a })),
      });
      const cau = { q, a: kq.text, nhan: NHAN[kq.provider] || "AI", luc: new Date().toISOString() };
      const daLuu = sua(chart, (cu) => ({ hoi: [...(cu.hoi || []), cau].slice(-TOI_DA_HOI) }));
      if (chart !== root.__HIEP_TUVI_CHART__) {
        dangHoi = null;
        bao(daLuu ? "Đã trả lời xong câu hỏi của lá số trước; mở lại lá số đó để xem." : "Đã trả lời xong câu hỏi của lá số trước nhưng máy hết chỗ nên không lưu lại được.", !daLuu);
        return;
      }
      if (o.value.trim() === q) o.value = "";
      dangHoi = null;
      if (daLuu) capNhat(); else el("hoiThemDs").append(veCau(cau));
      bao(daLuu ? "" : "Trả lời xong nhưng máy hết chỗ nên không lưu lại được.", !daLuu);
      el("hoiThemDs").lastElementChild?.scrollIntoView?.({ block: "nearest" });
    } catch (error) {
      if (chart === root.__HIEP_TUVI_CHART__) bao(LOI[error?.code] || "Chưa hỏi được, hãy thử lại sau ít phút.", true);
      else bao("Chưa trả lời được câu hỏi của lá số trước.", true);
    } finally {
      dung();
      if (dangHoi === luot) dangHoi = null;
      nut.disabled = false;
    }
  }

  // Gọi lại mỗi giây với thời gian đã chờ; trả về hàm dừng.
  function demGio(ve) {
    const dau = Date.now(), p2 = (n) => String(n).padStart(2, "0");
    const mot = () => { const s = Math.floor((Date.now() - dau) / 1000); ve(`${Math.floor(s / 60)}:${p2(s % 60)}`, s); };
    mot();
    const hen = root.setInterval?.(mot, 1000);
    return () => root.clearInterval?.(hen);
  }

  el("hoiThemForm")?.addEventListener("submit", hoi);
  el("hoiThemGoiY")?.addEventListener("click", (event) => {
    const nut = event.target.closest?.("button");
    if (nut) { el("hoiThemCau").value = nut.textContent; el("hoiThemCau").focus(); }
  });

  root.HiepBaiAI = Object.freeze({ KHOA, DAI_CAU_HOI, maBai, lay, luu, xoa, capNhat, hoi, demGio });
})(window);
