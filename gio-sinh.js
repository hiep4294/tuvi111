/* So các giờ sinh: cùng một ngày sinh, lập lá số cho đủ 12 giờ (giờ Tý tách làm hai vì sau 23:00 tính sang ngày hôm sau)
 * rồi để người dùng so lời tả với người thật. Lá số do bộ máy lập; tệp này chỉ trình bày.
 * Thêm: chấm điểm theo mốc đời đã xảy ra (cưới, sinh con, đổi việc, tang...). Năm có việc thì cung ứng với việc đó
 * thường bị hạn năm ấy chạm tới: đại hạn, tiểu hạn, lưu Thái Tuế, Tứ Hóa của can năm. Giờ nào chạm nhiều hơn thì xếp lên trước. */
(function (root) {
  "use strict";
  const VERSION = "1.2.0";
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

  /* ---------- Chấm điểm theo mốc đời ---------- */
  const SU_KIEN = {
    cuoi: ["Cưới, kết hôn", "Phu thê"], con: ["Sinh con", "Tử tức"], viec: ["Đổi việc, thăng chức", "Quan lộc"], tien: ["Được hoặc mất khoản tiền lớn", "Tài bạch"],
    nha: ["Mua nhà, chuyển nhà", "Điền trạch"], tang: ["Cha hoặc mẹ mất", "Phụ mẫu"], anhem: ["Anh chị em có việc lớn", "Huynh đệ"], benh: ["Ốm nặng, mổ", "Tật ách"], xa: ["Đi xa, ra nước ngoài", "Thiên di"],
  };
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"], CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const md = (n, m) => ((n % m) + m) % m;
  // 0: không chạm, 1: cung tam hợp hoặc xung chiếu, 2: đúng cung.
  const cham = (a, b) => (a === b ? 2 : [4, 6, 8].includes(md(a - b, 12)) ? 1 : 0);
  function chamSuKien(chart, ds) {
    const sinh = chart.normalized.chart_lunar_year, method = chart.input?.tu_hoa_method || "nam_phai_viet", M = root.LaSoMoRong;
    let diem = 0, toiDa = 0;
    const chiTiet = (ds || []).filter((e) => SU_KIEN[e.loai] && Number(e.nam) > sinh).map((e) => {
      const nam = Number(e.nam), [ten, cungTen] = SU_KIEN[e.loai], p = cungTen ? chart.palaces.find((x) => thuong(x.palace_name) === thuong(cungTen)) : null;
      if (!p) return null;
      const tuoi = nam - sinh + 1, chiNam = CHI[md(nam - 4, 12)];
      const dh = chart.palaces.find((x) => tuoi >= x.major_limit && tuoi <= x.major_limit + 9), th = chart.palaces.find((x) => x.minor_limit === chiNam), tt = chart.palaces.find((x) => x.branch_name === chiNam);
      const hoa = M?.saoHoa ? M.saoHoa(md(nam - 4, 10), method).map((id, i) => ({ hoa: ["Lộc", "Quyền", "Khoa", "Kỵ"][i], o: p.stars.find((s) => s.saoID === id) })).filter((x) => x.o) : [];
      const phan = [["đại hạn", dh], ["tiểu hạn", th], ["lưu Thái Tuế", tt]].map(([t, q]) => ({ t, d: q ? cham(q.branch_id, p.branch_id) : 0 }));
      const d = phan.reduce((a, x) => a + x.d, 0) + Math.min(2, hoa.length);
      diem += d; toiDa += 8;
      const loi = [...phan.filter((x) => x.d).map((x) => `${x.t} ${x.d === 2 ? "vào đúng cung" : "chiếu tới cung"} ${cungTen}`), ...hoa.map((x) => `Hóa ${x.hoa} năm ${CAN[md(nam - 4, 10)]} ${chiNam} rơi vào cung`)];
      return { loai: e.loai, ten, nam, cung: cungTen, diem: d, loi: loi.length ? loi.join("; ") : `năm này hạn không chạm cung ${cungTen}` };
    }).filter(Boolean);
    return { diem, toiDa, chiTiet };
  }

  // Lập lần lượt; lap là hàm gọi bộ máy: (đầu vào) → Promise lá số.
  async function soGio(lap, dau, suKien = []) {
    const ds = [];
    for (const g of GIO) {
      const chart = await lap({ ...dau, name: "", hour: g.gio, minute: g.phut });
      ds.push({ ...g, ...tomTat(chart), ...(suKien.length ? { cham: chamSuKien(chart, suKien) } : {}) });
    }
    return ds;
  }

  const api = { VERSION, GIO, SU_KIEN, tomTat, docCung, soGio, chamSuKien };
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
  function the(x) {
    const i = GIO.findIndex((g) => g.ten === x.ten), c = x.cham;
    const diem = c ? ` <em class="gs-diem">khớp mốc đời ${c.diem}/${c.toiDa}</em>` : "";
    const moc = c?.chiTiet.length ? `<dt>Mốc đời</dt><dd><ul>${c.chiTiet.map((m) => `<li><b>${esc(m.ten)} (${m.nam})</b>: ${esc(m.loi)}.</li>`).join("")}</ul></dd>` : "";
    return `<details class="card gs-o"><summary><b>Giờ ${esc(x.ten)}</b> <span>${esc(x.khung)}</span>${diem}<small>Mệnh ở ${esc(x.menhChi)}: ${esc(x.saoText)} · Thân cư ${esc(x.thanCu)} · ${esc(x.cuc)} · trụ giờ ${esc(x.truGio)}</small></summary>
      <dl>${x.loi.map((l) => `<dt>${esc(l.ten)}</dt><dd>${esc(l.y)}</dd>`).join("")}${x.cach.length ? `<dt>Cách cục ở Mệnh</dt><dd>${esc(x.cach.join(", "))}</dd>` : ""}${moc}</dl>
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
      const suKien = docSuKien();
      const ds = await soGio(may.lap, { gender: Number($("gsGioi").value), day: Number(k[3]), month: Number(k[2]), year: Number(k[1]), annual_year: Number($("annualYear")?.value) || new Date().getFullYear(), tu_hoa_method: $("tuHoaMethod")?.value || "nam_phai_viet" }, suKien);
      if (ma !== lan) return;
      const xep = suKien.length ? [...ds].sort((a, b) => b.cham.diem - a.cham.diem) : ds;
      const dau = suKien.length ? `<p class="lich-note">Đã xếp theo số điểm khớp ${suKien.length} mốc đời. Cách chấm: năm có việc, đại hạn, tiểu hạn, lưu Thái Tuế vào đúng cung ứng với việc được 2 điểm, chiếu từ cung tam hợp hoặc xung được 1 điểm; Tứ Hóa của can năm rơi vào cung được thêm tối đa 2 điểm. Các phái định giờ khác nhau, nên coi đây là gợi ý; càng nhiều mốc thì càng đáng tin.</p>` : "";
      kq.innerHTML = dau + xep.map(the).join("");
    } catch (err) { if (ma === lan) kq.innerHTML = `<p class="lich-note">Không lập được: ${esc(thuongDau(err.message))}</p>`; }
  }
  function docSuKien() {
    return [...document.querySelectorAll(".gs-moc")].map((r) => ({ loai: r.querySelector("select").value, nam: Number(r.querySelector("input").value) })).filter((e) => e.loai && e.nam >= 1600 && e.nam <= 2600);
  }
  function themMoc() {
    const o = $("gsMocDs");
    if (!o || o.children.length >= 8) return;
    const r = document.createElement("div");
    r.className = "gs-moc";
    r.innerHTML = `<select aria-label="Loại việc"><option value="">Chọn việc</option>${Object.entries(SU_KIEN).map(([k, [t]]) => `<option value="${k}">${esc(t)}</option>`).join("")}</select><input type="number" inputmode="numeric" min="1600" max="2600" placeholder="Năm" aria-label="Năm xảy ra"><button type="button" class="gs-bo" aria-label="Bỏ mốc này">×</button>`;
    o.append(r);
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
    $("gsThemMoc")?.addEventListener("click", themMoc);
    $("gsMocDs")?.addEventListener("click", (e) => { if (e.target.closest(".gs-bo")) e.target.closest(".gs-moc").remove(); });
    if ($("gsMocDs") && !$("gsMocDs").children.length) themMoc();
    $("gsKetQua").addEventListener("click", (e) => { const b = e.target.closest("[data-gio]"); if (b) lapGio(Number(b.dataset.gio)); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(typeof window !== "undefined" ? window : globalThis);
