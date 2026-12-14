/* Giao diện tab "Huyền không" và "Thần số học". */
(function () {
  "use strict";
  const H = window.HuyenKhong;
  const T = window.ThanSoHoc;
  if (!H || !T) return;
  const el = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const notify = (msg) => (typeof window.toast === "function" ? window.toast(msg) : null);
  const badge = (tot, text) => `<span class="lich-badge ${tot === true ? "lich-tot" : tot === false ? "lich-xau" : "lich-binh"}">${esc(text)}</span>`;
  // Lưới 3×3 theo lối phong thủy: Nam ở trên.
  const LUOI = [4, 9, 2, 3, 5, 7, 8, 1, 6];
  const today = () => { const d = new Date(); return { d: d.getDate(), m: d.getMonth() + 1, y: d.getFullYear() }; };

  /* ---------- Huyền không ---------- */
  function renderHuyenKhong() {
    const deg = Number(el("hkDo").value);
    const namXay = Number(el("hkNam").value);
    if (!Number.isFinite(deg) || deg < 0 || deg >= 360) { notify("Độ hướng phải từ 0 đến dưới 360"); return; }
    if (!Number.isInteger(namXay) || namXay < 1864 || namXay > 2043) { notify("Năm xây, năm nhập trạch trong khoảng 1864–2043"); return; }
    const van = Number(el("hkVan").value) || H.vanCuaNam(namXay);
    const coTheQuai = H.sonTheoDo(deg).canhRanh < 3;
    const dungTheQuai = coTheQuai && el("hkTheQuai")?.checked !== false;
    const t = H.tinhBan(deg, van, { theQuai: dungTheQuai });
    const now = today();
    const nt = H.namThangTiet(now.d, now.m, now.y);
    const nien = H.nienTinh(nt.nam), nguyet = H.nguyetTinh(nt.nam, nt.thang);
    const sat = H.satNam(nt.nam);
    const vv = H.namCuaVan(van);
    const o = (so) => {
      const c = t.cungs.find((x) => x.so === so);
      const k = (s) => H.khiSao(s, van);
      const cls = so === t.huong.cung.so ? " hk-huong" : so === t.toa.cung.so ? " hk-toa" : "";
      return `<div class="hk-cell${cls}">
        <div class="hk-top"><span title="Sơn tinh (nhân đinh): ${esc(k(c.sonTinh).ten)}">${c.sonTinh}</span><span title="Hướng tinh (tài lộc): ${esc(k(c.huongTinh).ten)}">${c.huongTinh}</span></div>
        <div class="hk-van">${c.van}</div>
        <div class="hk-nien" title="Niên tinh ${nt.nam}, nguyệt tinh tháng ${nt.thang}">${nien[so]} · ${nguyet[so]}</div>
        <div class="hk-name">${esc(c.huong)}${cls === " hk-huong" ? " (hướng)" : cls === " hk-toa" ? " (tọa)" : ""}</div>
      </div>`;
    };
    const canhBao = t.huong.canhRanh < 3
      ? `<p class="lich-xau-note">Hướng chỉ cách ranh giới sơn ${t.huong.canhRanh.toFixed(1)}°${t.huong.xuatQuai ? " và nằm sát ranh giới hai quẻ (xuất quái), nên đo lại thật kỹ" : ""}. Nhà kiêm hướng nên dùng thế quái: ${dungTheQuai ? "tinh bàn dưới đây đã tính theo thế quái" : "tinh bàn dưới đây đang tính theo hạ quái (không thay sao)"}. Nên đo lại bằng la bàn ở vài điểm.</p>` : "";
    const tot = [], xau = [], hoa = [];
    t.cungs.filter((c) => c.so !== 5).forEach((c) => {
      const h = H.khiSao(c.huongTinh, van), s = H.khiSao(c.sonTinh, van);
      if (h.tot) tot.push(`${c.huong}: hướng tinh ${c.huongTinh} (${h.ten.toLowerCase()}) hợp đặt cửa, nơi làm việc, chỗ động`);
      if (s.tot) tot.push(`${c.huong}: sơn tinh ${c.sonTinh} (${s.ten.toLowerCase()}) hợp phòng ngủ, chỗ tĩnh`);
      if (nien[c.so] === 5) xau.push(`${c.huong}: Ngũ Hoàng năm ${nt.nam}, tránh động thổ, sửa chữa lớn. Hóa giải: ${H.hoaGiai(5)}`);
      if (nien[c.so] === 2) xau.push(`${c.huong}: Nhị Hắc năm ${nt.nam}, dễ ốm đau, nên giữ yên tĩnh. Hóa giải: ${H.hoaGiai(2)}`);
      const hg = [];
      if (H.hoaGiai(c.huongTinh, van)) hg.push(`hướng tinh ${c.huongTinh} ${H.SAO[c.huongTinh].ten}: ${H.hoaGiai(c.huongTinh, van)}`);
      if (c.sonTinh !== c.huongTinh && H.hoaGiai(c.sonTinh, van)) hg.push(`sơn tinh ${c.sonTinh} ${H.SAO[c.sonTinh].ten}: ${H.hoaGiai(c.sonTinh, van)}`);
      if (hg.length) hoa.push(`${c.huong}: ${hg.join("; ")}`);
    });
    el("hkResult").innerHTML = `
      <section class="card lich-block">
        <h2>Vận ${van} (${vv.tu}–${vv.den}): tọa ${esc(t.toa.ten)} hướng ${esc(t.huong.ten)}${t.theQuai ? " (thế quái)" : ""}</h2>
        <p>Hướng ${t.huong.do.toFixed(1)}° thuộc sơn ${esc(t.huong.ten)} (${esc(t.huong.nguyen)}, quẻ ${esc(t.huong.cung.quai)}). ${badge(t.cuc.tot, t.cuc.ten)} ${t.ngam.map((n) => badge(false, n)).join(" ")}</p>
        <p>${esc(t.cuc.y)}</p>
        ${canhBao}
        <div class="hk-grid">${LUOI.map(o).join("")}</div>
        <p class="lich-note">Mỗi ô: số trái trên là sơn tinh (người), phải trên là hướng tinh (tiền), giữa là sao vận, dưới là niên tinh ${nt.nam} · nguyệt tinh tháng ${nt.thang} theo tiết khí. Nam ở trên.</p>
      </section>
      <section class="card lich-block">
        <h2>Gợi ý bố trí</h2>
        <ul class="lich-list">${tot.map((x) => `<li>${esc(x)}</li>`).join("") || "<li>Không có cung nào được sao vượng, sinh.</li>"}</ul>
        <h3>Năm ${nt.nam} cần tránh</h3>
        <ul class="lich-list">${xau.map((x) => `<li>${esc(x)}</li>`).join("")}<li>Thái Tuế ở ${esc(sat.thaiTue)}, Tuế phá ở ${esc(sat.tuePha)}, Tam sát ở phương ${esc(sat.tamSat)}: tránh khởi công, động thổ ở các phương này.</li></ul>
        ${hoa.length ? `<h3>Hóa giải sao xấu của tinh bàn (tham khảo)</h3><ul class="lich-list">${hoa.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p class="lich-note">Cách hóa giải theo quan niệm phổ biến, chỉ để tham khảo. Ưu tiên để yên, ít đi lại ở các phương này.</p>` : ""}
      </section>
      <section class="card lich-block">
        <h2>Ý nghĩa 9 sao trong vận ${van}</h2>
        <ul class="lich-list">${Object.entries(H.SAO).map(([n, s]) => `<li><b>${n} ${esc(s.ten)}</b> (${esc(s.hanh)}): ${badge(H.khiSao(Number(n), van).tot, H.khiSao(Number(n), van).ten)} ${esc(s.y)}</li>`).join("")}</ul>
      </section>`;
  }

  /* ---------- Thần số học ---------- */
  function soBadge(n) { return `<span class="tsh-num">${n}</span>`; }
  function renderThanSo() {
    const v = el("tshNgay").value;
    if (!v) { notify("Chọn ngày sinh"); return; }
    const [y, m, d] = v.split("-").map(Number);
    const nam = Number(el("tshNam").value) || today().y;
    const r = T.phanTich(el("tshTen").value, d, m, y, nam);
    const yn = (n) => esc(T.Y_NGHIA[n] || "");
    const luoi = [3, 6, 9, 2, 5, 8, 1, 4, 7].map((n) => `<div class="tsh-cell${r.bieuDo.dem[n] ? "" : " tsh-empty"}"><b>${r.bieuDo.dem[n] ? String(n).repeat(r.bieuDo.dem[n]) : "·"}</b></div>`).join("");
    const ten = r.ten ? `
        <dt>Số sứ mệnh (cả tên)</dt><dd>${soBadge(r.ten.suMenh)} ${yn(r.ten.suMenh)}</dd>
        <dt>Số linh hồn (nguyên âm)</dt><dd>${soBadge(r.ten.linhHon)} Mong muốn bên trong: ${yn(r.ten.linhHon)}</dd>
        <dt>Số nhân cách (phụ âm)</dt><dd>${soBadge(r.ten.nhanCach)} Ấn tượng với người khác: ${yn(r.ten.nhanCach)}</dd>` : "";
    el("tshResult").innerHTML = `
      <section class="card lich-block">
        <h2>Số chủ đạo ${soBadge(r.chuDao)}</h2>
        <p>${yn(r.chuDao)}</p>
        <dl class="lich-facts">
          <dt>Số ngày sinh</dt><dd>${soBadge(r.ngaySinh)} ${yn(r.ngaySinh)}</dd>
          <dt>Số thái độ (ngày + tháng)</dt><dd>${soBadge(r.thaiDo)} ${yn(r.thaiDo)}</dd>
          ${ten}
          <dt>Năm cá nhân ${nam}</dt><dd>${soBadge(r.namCaNhan)} ${esc(T.NAM_Y_NGHIA[r.namCaNhan])}</dd>
        </dl>
      </section>
      <section class="card lich-block">
        <h2>Biểu đồ ngày sinh</h2>
        <div class="tsh-grid">${luoi}</div>
        <p>${r.bieuDo.day.length ? `Mũi tên đầy: ${r.bieuDo.day.map((x) => `<b>${esc(x.day)}</b> (${x.so.join("-")})`).join(", ")}.` : "Không có mũi tên đầy."}
        ${r.bieuDo.trong.length ? ` Mũi tên trống: ${r.bieuDo.trong.map((x) => `<b>${esc(x.trong)}</b> (${x.so.join("-")})`).join(", ")}.` : ""}
        ${r.bieuDo.thieu.length ? ` Thiếu số: ${r.bieuDo.thieu.join(", ")}.` : ""}</p>
      </section>
      <section class="card lich-block">
        <h2>4 đỉnh cao cuộc đời</h2>
        <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Đỉnh</th><th>Từ tuổi</th><th>Số</th><th>Thử thách</th></tr></thead><tbody>
        ${r.dinhCao.map((p, i) => `<tr><td>${i + 1}</td><td>${p.tuoi}</td><td>${p.so}</td><td>${p.thuThach}</td></tr>`).join("")}
        </tbody></table></div>
        <h3>Tháng cá nhân năm ${nam}</h3>
        <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Tháng</th>${r.thangCaNhan.map((_, i) => `<th>${i + 1}</th>`).join("")}</tr></thead>
        <tbody><tr><td>Số</td>${r.thangCaNhan.map((n) => `<td title="${esc(T.NAM_Y_NGHIA[n])}">${n}</td>`).join("")}</tr></tbody></table></div>
      </section>`;
  }

  function prefill() {
    const b = el("birthDate")?.value;
    if (b && el("tshNgay") && !el("tshNgay").dataset.edited) el("tshNgay").value = b;
    if (el("tshNam") && !el("tshNam").value) el("tshNam").value = String(today().y);
    if (el("hkNam") && !el("hkNam").value) el("hkNam").value = String(today().y);
  }

  // Nút "In / Lưu PDF" cho các tab tiện ích: in tab đang mở (xem phần @media print trong styles-lich.css).
  function addPrintButtons() {
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const form = panel.querySelector(".lich-form");
      if (!form || form.querySelector(".lich-print")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lich-print";
      btn.textContent = "In / Lưu PDF";
      btn.addEventListener("click", () => window.print());
      form.appendChild(btn);
    });
  }

  function init() {
    if (!el("hkForm")) return;
    addPrintButtons();
    el("hkForm").addEventListener("submit", (e) => { e.preventDefault(); renderHuyenKhong(); });
    el("tshForm").addEventListener("submit", (e) => { e.preventDefault(); renderThanSo(); });
    el("tshNgay").addEventListener("input", () => { el("tshNgay").dataset.edited = "1"; });
    document.querySelectorAll('.tab-button[data-tab="huyenkhong"], .tab-button[data-tab="thanso"]').forEach((btn) => btn.addEventListener("click", prefill));
    prefill();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.TienIch3UI = { renderHuyenKhong, renderThanSo, addPrintButtons };
})();
