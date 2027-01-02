/* Giao diện bổ sung quanh lá số:
 * - bấm vào cung hoặc vào tên sao: mở khung chi tiết, có lời giải thích từng sao;
 * - dải đại hạn 10 năm nằm ngay dưới lá số;
 * - xem gọn (12 cung vừa màn hình điện thoại) hoặc xem đủ sao;
 * - nút "Xem 3D": nạp la-so-3d.js khi bấm;
 * - màn hình hẹp: lập xong thì thu ô nhập lại và đưa lá số lên; có thanh "Mục" khi đã cuộn qua hàng tab.
 * Không tính toán gì về sao; chỉ hiển thị dữ liệu bộ máy đã lập. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const KHOA_GON = "tuvi-xem-gon";
  const KHOA_THONG_BAO = "tuvi-da-doc-thong-bao", THONG_BAO = "2.40"; // đổi số khi thông báo có nội dung mới
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const khopManHinh = (q) => Boolean(root.matchMedia?.(q)?.matches);
  let dang = null, hop = null, cungDangXem = 0;

  /* ---------- Khung chi tiết của một cung ---------- */
  function taoHop() {
    hop = document.createElement("dialog");
    hop.className = "hop-cung"; hop.id = "hopCung";
    hop.setAttribute("aria-labelledby", "hopCungTen");
    hop.innerHTML = `<div class="hop-dau"><div><h2 id="hopCungTen"></h2><p id="hopCungPhu"></p></div><button type="button" class="hop-dong" aria-label="Đóng">×</button></div>
      <div class="hop-than" id="hopCungThan" tabindex="-1"></div>
      <div class="hop-nut"><button type="button" data-buoc="-1">‹ Cung trước</button><button type="button" data-viec="quanhe">Quan hệ cung</button><button type="button" data-buoc="1">Cung sau ›</button></div>`;
    document.body.append(hop);
    hop.addEventListener("click", (e) => {
      const nut = e.target.closest("button");
      if (e.target === hop || nut?.classList.contains("hop-dong")) return hop.close();
      if (nut?.dataset.buoc) {
        const ke = root.TuviHopHonHost?.chart?.() || dang, theo = [...(ke?.palaces || [])].sort((a, b) => thuTu(ke, a) - thuTu(ke, b)), i = theo.findIndex((p) => p.branch_id === cungDangXem);
        const toi = theo[(i + Number(nut.dataset.buoc) + theo.length) % theo.length];
        root.selectPalace?.(toi.branch_id); moCung(toi.branch_id);
      } else if (nut?.dataset.viec === "quanhe") {
        hop.close(); document.querySelector('.tab-button[data-tab="relations"]')?.click(); cuonToi(document.querySelector(".workspace"));
      }
    });
  }
  const thuTu = (chart, p) => (p.branch_id - chart.heaven.menh_branch + 12) % 12;

  function phuDe(chart, palace) {
    const can = root.LaSoMoRong?.canCung?.(chart)?.[palace.branch_id], han = root.LaSoMoRong?.daiHan?.(chart).find((x) => x.branch_id === palace.branch_id);
    return [`${can ? `${can} ` : ""}${palace.branch_name}`, han ? `đại hạn ${han.tu}–${han.den} tuổi (${han.tuNam}–${han.denNam})` : "", `tiểu hạn năm ${palace.minor_limit}`].filter(Boolean).join(" · ");
  }

  // Tô dòng nói về sao vừa bấm. Một dòng có thể nói về hai sao, ví dụ "Tả phù, Hữu bật (…)".
  function toSao(than, sao) {
    if (!sao) return;
    const dong = [...than.querySelectorAll("strong")].find((b) => b.textContent.split(/[,(:–]/).map((x) => x.trim()).includes(sao));
    const o = dong?.closest("li, p");
    if (!o) return;
    o.classList.add("hop-chon");
    o.scrollIntoView({ block: "center" });
  }

  function moCung(branchId, sao = "") {
    const chart = root.TuviHopHonHost?.chart?.() || dang, d = chart && root.OfflineReading?.luanCung?.(chart, branchId);
    if (!d || typeof root.renderMarkdownSafe !== "function") return false;
    if (!hop) taoHop();
    cungDangXem = d.palace.branch_id;
    $("hopCungTen").textContent = `Cung ${d.ten}`;
    $("hopCungPhu").textContent = phuDe(chart, d.palace);
    const than = $("hopCungThan");
    than.innerHTML = root.renderMarkdownSafe(d.md) + (d.luu ? `<div class="hop-luu">${root.renderMarkdownSafe(d.luu)}</div>` : "") + phiHoaHtml(chart, d.palace.branch_id);
    if (!hop.open) hop.showModal();
    root.LaSo3D?.chonCung?.(cungDangXem);
    than.scrollTop = 0;
    toSao(than, sao);
    return true;
  }

  // Tứ Hóa phi tinh: can của cung làm bốn sao hóa, sao đó nằm ở cung nào.
  const tenC = (c) => root.LuanCung?.tenCung?.(c) || c;
  function phiHoaHtml(chart, branchId) {
    const f = root.LaSoMoRong?.phiHoa?.(chart, branchId);
    if (!f) return "";
    const M = root.LaSoMoRong;
    const dong = f.ds.filter((x) => x.sao).map((x) => `<li><b>Hóa ${x.hoa}</b>: ${esc(x.sao)} ở cung ${esc(tenC(x.cung))}${x.tuHoa ? " (tự hóa)" : ""}${x.xung ? `, xung cung ${esc(tenC(x.xung))}` : ""}</li>`).join("");
    const vao = (M.nhapCung?.(chart, branchId) || []).filter((x) => !x.tuHoa);
    const vaoHtml = vao.length ? `<p><b>Phi hóa vào cung này:</b> ${vao.map((x) => `từ ${esc(tenC(x.tu))} Hóa ${x.hoa}${x.huongTam ? " (hướng tâm)" : ""}`).join("; ")}.</p>` : "";
    const xung = M.biKyXung?.(chart, branchId) || [];
    const xungHtml = xung.length ? `<p><b>Bị Kỵ xung:</b> ${xung.map((x) => `Kỵ từ ${esc(tenC(x.tu))} vào cung đối diện`).join("; ")}. Việc của cung dễ bị động, nên dè chừng.</p>` : "";
    return `<div class="hop-phi"><h4>Tứ Hóa phi tinh (can ${esc(f.can)})</h4><ul>${dong}</ul>${vaoHtml}${xungHtml}`
      + `<p class="phu">${f.tuHoa.length ? `Cung này tự hóa ${f.tuHoa.join(", ")}: việc của cung tự sinh ra rồi tự tiêu, khó giữ lâu. ` : ""}Phép phi hóa theo phái phi tinh, dùng bảng Tứ Hóa đang chọn; Nam phái truyền thống ít dùng, nên xem để tham khảo.</p></div>`;
  }

  /* ---------- Dải đại hạn ---------- */
  function veDaiHan(chart) {
    const o = $("daiHanDai"), ds = root.LaSoMoRong?.daiHan?.(chart, chart?.annual?.year);
    if (!o || !ds) return;
    const nut = ds.filter((x) => x.tu <= 96 || x.dangO).map((x) => {
      const sao = x.chinh.map((s) => `${s.saoTen}${s.saoDacTinh ? ` (${s.saoDacTinh})` : ""}`).join(", ") || "không có sao chính";
      return `<button type="button" data-cung="${x.branch_id}" class="dh-o${x.dangO ? " dang" : ""}"${x.dangO ? ' aria-current="true"' : ""}><b>${x.tu}–${x.den} tuổi</b><span>${esc(root.LuanCung?.tenCung?.(x.cung) || x.cung)}${x.than ? " · Thân" : ""}</span><small>${x.tuNam}–${x.denNam}</small><small>${esc(sao)}${x.tuan ? " · Tuần" : ""}${x.triet ? " · Triệt" : ""}</small></button>`;
    }).join("");
    const th = root.LaSoMoRong?.tuHoaDaiHan?.(chart, chart?.annual?.year);
    const hoaDh = th ? `<p class="dh-hoa">Tứ Hóa đại hạn ${th.tu}–${th.den} tuổi (can ${esc(th.can)} cung ${esc(tenC(th.cung))}): ${th.ds.filter((x) => x.sao).map((x) => `<b>${x.hoa}</b> ${esc(x.sao)} (${esc(tenC(x.cung))})`).join(" · ")}. Phép của phái phi tinh, xem để tham khảo.</p>` : "";
    o.innerHTML = `<div class="dh-dau"><h3>Đại hạn, mỗi chặng 10 năm</h3><span>Bấm một chặng để xem cung đó</span></div><div class="dh-dai" role="group" aria-label="Các chặng đại hạn">${nut}</div>${hoaDh}`;
    o.hidden = false;
    const dai = o.querySelector(".dh-dai"), nay = o.querySelector(".dang");
    if (nay) dai.scrollLeft = Math.max(0, nay.offsetLeft - dai.offsetLeft - 12);
  }

  /* ---------- Xem gọn, xem đủ ---------- */
  function dangGon() {
    let v = null;
    try { v = root.localStorage.getItem(KHOA_GON); } catch (_) {}
    return v === null ? khopManHinh("(max-width: 680px)") : v === "1";
  }
  function apGon() {
    const gon = dangGon(), nut = $("gonButton");
    $("tuviBoard")?.classList.toggle("gon", gon);
    if (nut) { nut.textContent = gon ? "Xem đủ sao" : "Xem gọn"; nut.setAttribute("aria-pressed", String(gon)); }
  }
  function doiGon() {
    try { root.localStorage.setItem(KHOA_GON, dangGon() ? "0" : "1"); } catch (_) {}
    apGon();
  }

  /* ---------- Lá số 3D ---------- */
  async function doi3D() {
    const nut = $("nut3D"), chart = root.TuviHopHonHost?.chart?.() || dang;
    if (!chart || nut.disabled) return;
    if (root.LaSo3D?.dangMo()) root.LaSo3D.dong();
    else {
      nut.disabled = true; nut.textContent = "Đang mở…";
      try { (await root.TabLazy.nap3D()).mo(chart); } catch (_) { root.toast?.("Chưa tải được phần 3D, hãy kiểm tra mạng rồi bấm lại."); }
      nut.disabled = false;
    }
    const mo = Boolean(root.LaSo3D?.dangMo());
    nut.textContent = mo ? "Bản phẳng" : "Xem 3D"; nut.setAttribute("aria-pressed", String(mo));
  }

  /* ---------- Màn hình hẹp: thu ô nhập, đưa lá số lên ---------- */
  const cuonToi = (el) => el?.scrollIntoView?.({ block: "start" });
  function thuONhap(thu) {
    const bang = document.querySelector(".input-panel"), nut = $("suaThongTin");
    if (!bang || !nut) return;
    bang.classList.toggle("thu-gon", thu);
    nut.hidden = false;
    nut.textContent = thu ? "Sửa thông tin" : "Thu gọn";
    nut.setAttribute("aria-expanded", String(!thu));
  }
  function tomTat(chart) {
    const o = $("tomTatSinh"), h = chart?.heaven;
    if (o && h) o.textContent = [h.name, h.gender, h.input_time, `xem năm ${h.annual_year}`].filter(Boolean).join(" · ");
  }

  function ve(chart) { dang = chart; root.LaSo3D?.capNhat?.(chart); apGon(); veDaiHan(chart); tomTat(chart); root.NhapAm?.capNhat?.(); }
  function sauKhiLap(chart, { auto = false } = {}) {
    ve(chart);
    thuONhap(true);
    if (auto || !khopManHinh("(max-width: 1100px)")) return;
    cuonToi(document.querySelector("#tab-chart.active") ? $("chartContent") : document.querySelector(".workspace"));
  }

  /* ---------- Thanh "Mục" trên điện thoại ---------- */
  function ganThanhMuc() {
    const nav = document.querySelector("nav.tabs");
    if (!nav || $("thanhMuc")) return;
    const thanh = document.createElement("div");
    thanh.id = "thanhMuc"; thanh.className = "thanh-muc"; thanh.hidden = true;
    thanh.innerHTML = '<button type="button" id="thanhMucMo" aria-expanded="false" aria-controls="thanhMucDs"></button><button type="button" id="thanhMucLen" aria-label="Lên đầu trang">↑</button><div id="thanhMucDs" class="thanh-muc-ds" hidden></div>';
    document.body.append(thanh);
    const mo = $("thanhMucMo"), ds = $("thanhMucDs"), nut = [...nav.querySelectorAll(".tab-button")];
    const dong = () => { ds.hidden = true; mo.setAttribute("aria-expanded", "false"); };
    const ten = () => { mo.textContent = `☰ ${nav.querySelector(".tab-button.active")?.textContent.trim() || "Mục"}`; };
    mo.addEventListener("click", () => {
      if (!ds.hidden) return dong();
      ds.innerHTML = nut.map((b) => `<button type="button" data-muc="${esc(b.dataset.tab)}"${b.classList.contains("active") ? ' aria-current="page"' : ""}>${esc(b.textContent.trim())}</button>`).join("");
      ds.hidden = false; mo.setAttribute("aria-expanded", "true");
    });
    ds.addEventListener("click", (e) => {
      const b = e.target.closest("[data-muc]");
      if (!b) return;
      dong();
      nut.find((x) => x.dataset.tab === b.dataset.muc)?.click();
      ten(); cuonToi(document.querySelector(".tab-panel.active") || nav); // tới thẳng nội dung; thanh mục vẫn còn ở dưới để đổi tiếp
    });
    nav.addEventListener("click", () => setTimeout(ten)); // tab đổi từ chỗ khác thì tên trên thanh cũng đổi theo
    $("thanhMucLen").addEventListener("click", () => { dong(); root.scrollTo({ top: 0 }); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !ds.hidden) { dong(); mo.focus(); } });
    const xet = () => {
      const an = nav.getBoundingClientRect().bottom > 0;
      if (an === thanh.hidden) return;
      thanh.hidden = an;
      if (an) dong(); else ten();
    };
    root.addEventListener("scroll", xet, { passive: true });
    root.addEventListener("resize", xet, { passive: true });
    xet();
  }

  function ganThongBao() {
    const o = $("thongBaoSua");
    if (!o) return;
    try { if (root.localStorage.getItem(KHOA_THONG_BAO) === THONG_BAO) o.hidden = true; } catch (_) {}
    o.querySelector("button")?.addEventListener("click", () => {
      o.hidden = true;
      try { root.localStorage.setItem(KHOA_THONG_BAO, THONG_BAO); } catch (_) {}
    });
  }

  function khoiDong() {
    ganThongBao();
    $("gonButton")?.addEventListener("click", doiGon);
    $("nut3D")?.addEventListener("click", doi3D);
    $("suaThongTin")?.addEventListener("click", () => thuONhap(!document.querySelector(".input-panel").classList.contains("thu-gon")));
    $("daiHanDai")?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cung]");
      if (b) { root.selectPalace?.(Number(b.dataset.cung)); moCung(Number(b.dataset.cung)); }
    });
    // Nút mở nhanh một tab, ví dụ "Không nhớ rõ giờ sinh?" cạnh ô giờ sinh.
    document.addEventListener("click", (e) => {
      const b = e.target.closest?.("[data-mo-tab]");
      if (!b) return;
      document.querySelector(`.tab-button[data-tab="${b.dataset.moTab}"]`)?.click();
      cuonToi($(`tab-${b.dataset.moTab}`));
    });
    ganThanhMuc();
    // Bản in luôn đủ sao, kể cả khi đang xem gọn trên điện thoại.
    root.addEventListener("beforeprint", () => $("tuviBoard")?.classList.remove("gon"));
    root.addEventListener("afterprint", apGon);
  }

  root.LaSoUI = Object.freeze({ VERSION, ve, sauKhiLap, moCung });
  if (typeof document !== "undefined") root.addEventListener("DOMContentLoaded", khoiDong);
})(window);
