/* Hợp hôn theo hai lá số: so cung Mệnh, Phu Thê với Mệnh người kia, nhật chủ và chi ngày Bát Tự,
   ngũ hành bổ khuyết cho nhau. Hàm so là hàm thuần trên JSON lá số của bộ máy; phần giao diện
   chỉ chạy khi trang có form #hhForm. Kết quả là tham khảo, không thay cho xem tuổi theo năm sinh. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.HopHon = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const getV = () => root.VanHan || (typeof require === "function" ? require("./van-han.js") : null);

  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const chuanTen = (s) => String(s || "").normalize("NFC").trim().toLowerCase();
  const chiCuaCung = (p) => {
    const i = CHI.findIndex((c) => chuanTen(c) === chuanTen(p?.branch_name));
    return i >= 0 ? i : Number(p?.branch_id) - 1;
  };
  const cungTheoTen = (chart, ten) => (chart?.palaces || []).find((p) => chuanTen(p.palace_name) === ten) || null;
  // 14 chính tinh có saoID 1 đến 14.
  const chinhTinh = (p) => (p?.stars || []).filter((s) => Number(s.saoID) >= 1 && Number(s.saoID) <= 14).map((s) => s.saoTen);
  const dsSao = (ds) => (ds.length ? ds.join(", ") : "vô chính diệu");

  // Cung vô chính diệu mượn chính tinh của cung đối diện (xung chiếu), theo lệ Tử Vi.
  function saoCuaCung(chart, p) {
    const own = chinhTinh(p);
    if (own.length) return { ds: own, muon: false };
    const doi = (chart?.palaces || []).find((x) => chiCuaCung(x) === (chiCuaCung(p) + 6) % 12);
    return { ds: chinhTinh(doi), muon: true };
  }

  function soPhuTheVoiMenh(chartPT, phuThe, chartM, menh, nhanPT, nhanM) {
    const sa = saoCuaCung(chartPT, phuThe), sb = saoCuaCung(chartM, menh);
    const a = sa.ds, b = sb.ds;
    const chung = a.filter((x) => b.some((y) => chuanTen(y) === chuanTen(x)));
    const muon = (x) => (x.muon ? " (vô chính diệu, mượn đối cung)" : "");
    const chiTiet = `Phu Thê ${nhanPT}: ${dsSao(a)}${muon(sa)}. Mệnh ${nhanM}: ${dsSao(b)}${muon(sb)}`;
    if (chung.length) return { diem: 2, chiTiet, ket: `Trùng ${chung.join(", ")}: người kia giống hình mẫu bạn đời trên lá số` };
    return { diem: 1, chiTiet, ket: "Không trùng chính tinh" };
  }

  function nhatTru(chart) {
    const ps = chart?.bazi?.pillars || [];
    return ps.find((p) => chuanTen(p.label) === "ngày") || ps[2] || null;
  }

  /** So hai lá số. a, b: JSON lá số (state.chart). Trả về các mục chấm 0 đến 2 điểm và điểm thang 10. */
  function soLaSo(a, b, opts = {}) {
    const V = getV();
    const nhanA = opts.nhanA || "người 1", nhanB = opts.nhanB || "người 2";
    const items = [];

    const menhA = cungTheoTen(a, "mệnh"), menhB = cungTheoTen(b, "mệnh");
    const ptA = cungTheoTen(a, "phu thê"), ptB = cungTheoTen(b, "phu thê");
    if (menhA && menhB) {
      const ca = chiCuaCung(menhA), cb = chiCuaCung(menhB);
      items.push({ ten: "Cung Mệnh hai người", chiTiet: `${CHI[ca]} – ${CHI[cb]}`, ...V.soChi(ca, cb) });
    }
    if (ptA && menhB) items.push({ ten: `Phu Thê ${nhanA} và Mệnh ${nhanB}`, ...soPhuTheVoiMenh(a, ptA, b, menhB, nhanA, nhanB) });
    if (ptB && menhA) items.push({ ten: `Phu Thê ${nhanB} và Mệnh ${nhanA}`, ...soPhuTheVoiMenh(b, ptB, a, menhA, nhanB, nhanA) });

    const dmA = a?.bazi?.day_master, dmB = b?.bazi?.day_master;
    if (dmA?.element && dmB?.element) {
      items.push({ ten: "Nhật chủ Bát Tự", chiTiet: `${dmA.stem} ${dmA.element} – ${dmB.stem} ${dmB.element}`, ...V.soHanh(dmA.element, dmB.element, nhanA, nhanB) });
    }
    const nA = nhatTru(a), nB = nhatTru(b);
    if (nA && nB && Number.isInteger(nA.branch_id) && Number.isInteger(nB.branch_id)) {
      // Chi ngày là cung phu thê trong Bát Tự. branch_id của Bát Tự đếm từ Tý = 0.
      items.push({ ten: "Chi ngày (cung phu thê Bát Tự)", chiTiet: `${nA.branch} – ${nB.branch}`, ...V.soChi(nA.branch_id, nB.branch_id) });
    }
    const canA = dmA?.balancing_elements_preliminary || [], canB = dmB?.balancing_elements_preliminary || [];
    if (dmA?.element && dmB?.element && (canA.length || canB.length)) {
      const bAchoA = canA.includes(dmB.element), aChoB = canB.includes(dmA.element);
      const ket = [
        bAchoA ? `${nhanB} (${dmB.element}) bổ khuyết cho ${nhanA}` : null,
        aChoB ? `${nhanA} (${dmA.element}) bổ khuyết cho ${nhanB}` : null,
      ].filter(Boolean).join("; ") || "Chưa bổ khuyết cho nhau";
      items.push({
        ten: "Ngũ hành bổ khuyết",
        chiTiet: `${nhanA} cần ${canA.join(", ") || "—"}; ${nhanB} cần ${canB.join(", ") || "—"}`,
        diem: (bAchoA ? 1 : 0) + (aChoB ? 1 : 0), ket,
      });
    }

    const max = items.length * 2;
    const diem = items.reduce((s, x) => s + x.diem, 0);
    const thang10 = max ? Math.round((diem / max) * 100) / 10 : 0;
    const ket = thang10 >= 8 ? "Rất hợp" : thang10 >= 6 ? "Khá hợp" : thang10 >= 4 ? "Trung bình" : "Kém hợp";
    return { items, diem, max, thang10, ket };
  }

  /* ---------- Giao diện ---------- */
  function ganGiaoDien(doc) {
    const el = (id) => doc.getElementById(id);
    const form = el("hhForm");
    if (!form || form.dataset.ready) return;
    form.dataset.ready = "1";
    const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const notify = (msg) => (typeof root.toast === "function" ? root.toast(msg) : null);
    const KHOA = "tuvi-hop-hon-nguoi-kia";
    const store = root.localStorage;

    const chonSo = el("hhChon");
    const napSo = () => {
      if (!chonSo || !root.SoLaSo || !store) return [];
      const ds = root.SoLaSo.doc(store);
      chonSo.innerHTML = `<option value="">Nhập tay</option>` + ds.map((h, i) => `<option value="${i}">${esc(root.SoLaSo.nhan(h))}</option>`).join("");
      return ds;
    };
    let ds = napSo();
    const dien = (h) => {
      el("hhName").value = h.name || "";
      el("hhDate").value = h.birthDate || "";
      el("hhHour").value = String(h.hour ?? 12);
      el("hhMinute").value = String(h.minute ?? 0);
      el("hhGender").value = String(h.gender === 1 ? 1 : -1);
      root.GioCu?.capNhat?.();
    };
    chonSo?.addEventListener("focus", () => { ds = napSo(); });
    chonSo?.addEventListener("change", () => { const h = ds[Number(chonSo.value)]; if (chonSo.value !== "" && h) dien(h); });
    try { const cu = JSON.parse(store?.getItem(KHOA) || "null"); if (cu) dien(cu); } catch (_) { /* bỏ qua */ }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const out = el("hhResult");
      const chartA = root.TuviHopHonHost?.chart();
      if (!chartA) { out.innerHTML = `<section class="card lich-block"><p class="lich-empty">Hãy lập lá số của bạn ở khung bên trái trước, rồi so với người kia.</p></section>`; return; }
      const v = el("hhDate").value;
      const [y, m, d] = v.split("-").map(Number);
      const hour = el("hhHour").valueAsNumber, minute = el("hhMinute").valueAsNumber;
      if (![y, m, d].every(Number.isInteger) || !Number.isInteger(hour) || hour < 0 || hour > 23 || !Number.isInteger(minute) || minute < 0 || minute > 59) {
        notify("Ngày giờ sinh người kia chưa hợp lệ"); return;
      }
      const nguoi = { name: el("hhName").value.trim().slice(0, 40), gender: Number(el("hhGender").value) === 1 ? 1 : -1, birthDate: v, hour, minute };
      const nut = form.querySelector("button[type=submit]");
      nut.disabled = true;
      out.innerHTML = `<section class="card lich-block"><p class="muted">Đang lập lá số người kia...</p></section>`;
      try {
        const chartB = await root.TuviHopHonHost.lap({
          name: nguoi.name, gender: nguoi.gender, day: d, month: m, year: y, hour, minute,
          annual_year: Number(chartA?.heaven?.annual_year) || new Date().getFullYear(),
          tu_hoa_method: chartA?.heaven?.tu_hoa_method || "nam_phai_viet",
        });
        try { store?.setItem(KHOA, JSON.stringify(nguoi)); } catch (_) { /* bỏ qua */ }
        const tenA = chartA?.heaven?.name || "bạn", tenB = nguoi.name || "người kia";
        const r = soLaSo(chartA, chartB, { nhanA: tenA, nhanB: tenB });
        const rows = r.items.map((x) => `<tr><td>${esc(x.ten)}</td><td>${esc(x.chiTiet)}</td><td>${esc(x.ket)}</td><td>${x.diem}/2</td></tr>`).join("");
        const gA = chartA?.heaven?.gender, gB = chartB?.heaven?.gender;
        const cungGioi = gA && gB && gA === gB ? `<p class="muted">Hai lá số cùng giới: phần Phu Thê vẫn so được, nhưng phép hợp hôn cổ vốn dùng cho một nam, một nữ.</p>` : "";
        out.innerHTML = `
          <section class="card lich-block">
            <h2>${esc(tenA)} và ${esc(tenB)}: ${esc(r.ket)}, ${r.thang10}/10</h2>
            <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Yếu tố</th><th>Hai lá số</th><th>Kết quả</th><th>Điểm</th></tr></thead><tbody>${rows}</tbody></table></div>
            ${cungGioi}
            <p class="muted">Đây là phép so tham khảo theo lá số Tử Vi và Bát Tự. Nên xem cùng bảng tuổi theo năm sinh ở trên.</p>
          </section>`;
      } catch (err) {
        out.innerHTML = `<section class="card lich-block"><p class="lich-empty">Không lập được lá số người kia: ${esc(err?.message || err)}</p></section>`;
      } finally {
        nut.disabled = false;
      }
    });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => ganGiaoDien(document));
    else ganGiaoDien(document);
  }

  return { VERSION, soLaSo, chinhTinh, saoCuaCung, ganGiaoDien };
});
