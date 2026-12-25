/* So các giờ sinh: cùng một ngày sinh, lập lá số cho đủ 12 giờ (giờ Tý tách làm hai vì sau 23:00 tính sang ngày hôm sau)
 * rồi để người dùng so lời tả với người thật. Lá số do bộ máy lập; tệp này chỉ trình bày. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const GIO = [["Tý", "00:00–00:59", 0], ["Sửu", "01:00–02:59", 2], ["Dần", "03:00–04:59", 4], ["Mão", "05:00–06:59", 6], ["Thìn", "07:00–08:59", 8], ["Tỵ", "09:00–10:59", 10],
    ["Ngọ", "11:00–12:59", 12], ["Mùi", "13:00–14:59", 14], ["Thân", "15:00–16:59", 16], ["Dậu", "17:00–18:59", 18], ["Tuất", "19:00–20:59", 20], ["Hợi", "21:00–22:59", 22],
    ["Tý đêm", "23:00–23:59, tính sang ngày hôm sau", 23]].map(([ten, khung, gio]) => ({ ten, khung, gio, phut: gio === 0 || gio === 23 ? 30 : 0 }));
  const LAM_CUNG = [["Mệnh", "Tính nết"], ["Phụ mẫu", "Cha mẹ"], ["Huynh đệ", "Anh chị em"], ["Phu thê", "Hôn nhân"], ["Quan lộc", "Công việc"], ["Tài bạch", "Tiền bạc"]];
  const thuong = (s) => String(s || "").normalize("NFC").toLowerCase();
  const DAU = { M: "Miếu", V: "Vượng", "Đ": "Đắc", B: "Bình hòa", H: "Hãm" };
  const tenSao = (s) => `${s.saoTen}${DAU[s.saoDacTinh] ? ` (${DAU[s.saoDacTinh]})` : ""}`;
  const chinhTinh = (p) => p.stars.filter((s) => s.nature === "main");
  const cungTen = (chart, ten) => chart.palaces.find((p) => thuong(p.palace_name) === thuong(ten));

  // Lời tả của một cung: sao chính trong cung; không có sao chính thì mượn sao cung đối diện.
  function docCung(chart, ten) {
    const LC = root.LuanCung, p = cungTen(chart, ten);
    if (!p || !LC) return "";
    const co = chinhTinh(p), doi = chart.palaces.find((x) => x.branch_id === (p.branch_id + 5) % 12 + 1), dung = co.length ? co : chinhTinh(doi);
    const loi = dung.map((s) => LC.chinhTinh(s.saoTen, ten)).filter(Boolean).join(" ");
    return co.length ? loi : `Không có sao chính, đọc theo cung đối diện. ${loi}`;
  }
  function tomTat(chart) {
    const m = cungTen(chart, "Mệnh"), sao = chinhTinh(m), h = chart.heaven;
    const cach = (root.CachCuc?.timCachCuc?.(chart) || []).filter((x) => x.cung === "Mệnh");
    return {
      menhChi: m.branch_name, sao: sao.map(tenSao), saoText: sao.map(tenSao).join(", ") || "không có sao chính", thanCu: h.than_cu, cuc: h.cuc, truGio: h.hour_can_chi, thuanLy: h.am_duong_menh,
      loi: LAM_CUNG.map(([cung, ten]) => ({ cung, ten, y: docCung(chart, cung) })), cach: cach.map((x) => x.ten),
    };
  }
  // Lập lần lượt; lap là hàm gọi bộ máy: (đầu vào) → Promise lá số.
  async function soGio(lap, dau) {
    const ds = [];
    for (const g of GIO) ds.push({ ...g, ...tomTat(await lap({ ...dau, name: "", hour: g.gio, minute: g.phut })) });
    return ds;
  }

  const api = { VERSION, GIO, tomTat, docCung, soGio };
  root.GioSinh = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  /* ---------- Giao diện ---------- */
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const thuongDau = (s) => (s ? s[0].toLowerCase() + s.slice(1) : s);
  let lan = 0;
  let tuSua = false; // người dùng đã tự chọn ngày hoặc giới tính ở tab này
  function layTuForm() {
    if ($("birthDate")?.value) $("gsNgay").value = $("birthDate").value;
    if ($("gender")) $("gsGioi").value = $("gender").value;
    root.GioCu?.capNhat?.();
  }
  function the(x, i) {
    return `<details class="card gs-o"><summary><b>Giờ ${esc(x.ten)}</b> <span>${esc(x.khung)}</span><small>Mệnh ở ${esc(x.menhChi)}: ${esc(x.saoText)} · Thân cư ${esc(x.thanCu)} · ${esc(x.cuc)} · trụ giờ ${esc(x.truGio)}</small></summary>
      <dl>${x.loi.map((l) => `<dt>${esc(l.ten)}</dt><dd>${esc(l.y)}</dd>`).join("")}${x.cach.length ? `<dt>Cách cục ở Mệnh</dt><dd>${esc(x.cach.join(", "))}</dd>` : ""}</dl>
      <button type="button" class="primary-button" data-gio="${i}">Lập lá số giờ này</button></details>`;
  }
  async function chay(e) {
    e?.preventDefault();
    const kq = $("gsKetQua"), k = /^(\d{4})-(\d{2})-(\d{2})$/.exec($("gsNgay").value);
    if (!k) { kq.innerHTML = '<p class="lich-note">Chọn ngày sinh trước.</p>'; return; }
    const may = root.TuviHopHonHost;
    if (!may) return;
    const ma = ++lan;
    kq.innerHTML = '<p class="lich-note">Đang lập 13 lá số…</p>';
    try {
      const ds = await soGio(may.lap, { gender: Number($("gsGioi").value), day: Number(k[3]), month: Number(k[2]), year: Number(k[1]), annual_year: Number($("annualYear")?.value) || new Date().getFullYear(), tu_hoa_method: $("tuHoaMethod")?.value || "nam_phai_viet" });
      if (ma !== lan) return;
      kq.innerHTML = ds.map(the).join("");
    } catch (err) { if (ma === lan) kq.innerHTML = `<p class="lich-note">Không lập được: ${esc(thuongDau(err.message))}</p>`; }
  }
  function lapGio(i) {
    const g = GIO[i];
    if (!g || !$("birthDate")) return;
    $("birthDate").value = $("gsNgay").value; $("gender").value = $("gsGioi").value;
    $("birthHour").value = String(g.gio); $("birthMinute").value = String(g.phut);
    root.GioCu?.laGioNay?.($("birthDate").value, g.gio, g.phut);
    root.NhapAm?.capNhat?.();
    document.querySelector('.tab-button[data-tab="chart"]')?.click();
    $("generateButton")?.click();
  }
  function init() {
    const form = $("gioSinhForm");
    if (!form || form.dataset.daGan) return;
    form.dataset.daGan = "1";
    layTuForm();
    form.addEventListener("submit", chay);
    $("gsLay").addEventListener("click", () => { tuSua = false; layTuForm(); });
    ["gsNgay", "gsGioi"].forEach((id) => $(id).addEventListener("input", () => { tuSua = true; }));
    document.querySelector('.tab-button[data-tab="giosinh"]')?.addEventListener("click", () => { if (!tuSua) layTuForm(); });
    $("gsKetQua").addEventListener("click", (e) => { const b = e.target.closest("[data-gio]"); if (b) lapGio(Number(b.dataset.gio)); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(typeof window !== "undefined" ? window : globalThis);
