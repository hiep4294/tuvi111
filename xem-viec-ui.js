/* Giao diện nạp cùng tab Tuổi hợp. Không lưu năm sinh đã nhập. */
(function () {
  "use strict";
  const X = window.XemViec, L = window.LichNgayTot;
  const el = id => document.getElementById(id);
  const form = el("xvForm"), out = el("xvResult"), viec = el("xvViec"), so = el("xvSo");
  if (!form || !X || !L) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ngay = s => s.split("-").reverse().join("/");
  const ds = a => "<ul>" + a.map(x => `<li>${esc(x)}</li>`).join("") + "</ul>";
  const nhan = (ok, text) => `<span class="lich-badge lich-${ok ? "tot" : "binh"}">${esc(text)}</span>`;

  function bangNam(r) {
    const dong = r.bang.map(x => `<tr><td>${x.nam}</td><td>${nhan(x.thuan, x.thuan ? "Thuận" : "Lưu ý")}</td><td>${esc(x.lyDo)}</td></tr>`).join("");
    return `<h3>10 năm từ ${r.nam}</h3><table class="vh-table"><thead><tr><th>Năm</th><th>Mức</th><th>Lý do</th></tr></thead><tbody>${dong}</tbody></table>`;
  }

  function traNgay(r) {
    const huong = r.viec === "xuat_hanh" || r.viec === "di_xa";
    const gio = a => `Giờ hoàng đạo gồm ${a.gio}.${huong ? " Hỷ thần hướng " + a.hyThan + ", Tài thần hướng " + a.taiThan + "." : ""}`;
    const ten = a => `${ngay(a.ngay)} · ${a.am}/${a.thang}${a.nhuan ? " nhuận" : ""} âm · ${a.canChi} · Trực ${a.truc} · ${a.diem} điểm`;
    const tot = r.ngay.length ? `<h3>Ngày tốt gần nhất</h3>${ds(r.ngay.map(a => ten(a) + (r.dauNam || huong ? ". " + gio(a) : "")))}` : "";
    const tet = r.dauNam ? `<details class="lich-giai-thich" ${r.ngay.length ? "" : "open"}>
      <summary>Tra ${huong ? "giờ và hướng" : "giờ mở hàng"} từ mùng 1 đến mùng 10</summary>
      ${ds(r.dauNam.map(a => `Mùng ${a.am} (${ngay(a.ngay)}) · ${a.canChi} · ${a.muc}. ${gio(a)}`))}</details>` : "";
    return `${tot}${tet}<p class="lich-note">${esc(L.MUC_DICH[r.lich.purpose].ten)} · ${ngay(r.lich.tu)} – ${ngay(r.lich.den)} dương lịch</p>
      <button type="button" id="xvLich" class="secondary-button">Mở tab Ngày tốt</button>`;
  }

  function ketQua(r) {
    const cap = r.cap?.map(c => `<details class="lich-giai-thich"><summary>${esc(c.ten)} · ${X.diem(c.diem)}</summary><p>${esc(c.lyDo)}</p></details>`).join("");
    const khach = r.khach?.map(k => `<details class="lich-giai-thich"><summary>${esc(k.ten)}</summary><p>Với chủ nhà · ${esc(k.chu)}</p><p>Với năm mới · ${esc(k.nam)}</p></details>`).join("");
    const con = r.sinhCon ? `<details class="lich-giai-thich"><summary>Điểm từng năm sinh con</summary>${ds(r.sinhCon.map(c => `${c.year} ${c.canChi} · ${X.diem(c.thang10)}`))}</details>` : "";
    return `<h2>${esc(r.ketLuan)}</h2>
      <p><b>${esc(X.VIEC[r.viec].ten)}</b> · ${r.nam} ${esc(window.VanHan.canChiNam(r.nam))}</p>
      ${r.ghiChu ? `<p>${esc(r.ghiChu)}.</p>` : ""}
      <h3>Vì sao?</h3>${ds(r.lyDo)}${cap || ""}${con}
      <h3>Nên làm gì?</h3>${ds(r.goiY)}${khach || ""}
      ${r.bang ? bangNam(r) : ""}${r.lich ? traNgay(r) : ""}
      <p class="lich-note">${X.CHU_THICH}</p><p class="lich-note">${X.CUOI}</p>`;
  }

  function moLich(lich) {
    window.TabLazy.mo("ngaytot");
    const [mot, hai] = lich.birthLunarYears;
    const theoForm = window.LichUI.thongTinSinh()?.lunarYear === mot;
    el("ngayTotPurpose").value = lich.purpose;
    el("ngayTotFrom").value = lich.tu;
    el("ngayTotTo").value = lich.den;
    el("ngayTotYear2").value = hai || "";
    el("ngayTotUseAge").checked = theoForm;
    el("ngayTotYear1").value = theoForm ? "" : mot;
    el("ngayTotYear1").parentElement.hidden = theoForm;
    el("ngayTotOnlyGood").checked = true;
    el("ngayTotWeekend").checked = false;
    el("ngayTotYear1").dispatchEvent(new Event("change"));
    el("ngayTotForm").requestSubmit();
    el("ngayTotPurpose").focus();
    el("ngayTotForm").scrollIntoView({ block: "start" });
  }

  let nhom;
  for (const [ma, v] of Object.entries(X.VIEC)) {
    if (nhom?.label !== v.nhom) {
      nhom = document.createElement("optgroup");
      nhom.label = v.nhom;
      viec.append(nhom);
    }
    nhom.append(new Option(v.ten, ma));
  }
  const them = Array.from({ length: 5 }, (_, i) => {
    const label = document.createElement("label");
    const input = el("xvSinh").cloneNode();
    input.id = "xvNguoi" + (i + 2);
    input.value = "";
    label.append(document.createElement("span"), input);
    form.insertBefore(label, el("xvNut"));
    return input;
  });
  function doiO() {
    const v = X.VIEC[viec.value], nu = el("xvGioi").value === "-1";
    so.parentElement.hidden = !v.max;
    if (v.max && so.length !== v.max - 1) {
      const cu = Number(so.value) || 2;
      so.replaceChildren();
      for (let i = 2; i <= v.max; i++) so.append(new Option(i, i));
      so.value = Math.min(cu, v.max);
    }
    const n = v.max ? Number(so.value) - 1 : v.doi || v.cungLam ? 1 : 0;
    const vai = viec.value === "cuoi_hoi" ? (nu ? "chú rể" : "cô dâu") : (nu ? "bố" : "mẹ");
    them.forEach((input, i) => {
      input.disabled = input.parentElement.hidden = i >= n;
      input.required = !v.cungLam;
      input.previousElementSibling.textContent = v.cungLam ? "Năm sinh âm lịch người làm cùng để tìm ngày (tùy chọn)"
        : "Năm sinh âm lịch " + (v.doi ? vai : "người " + (i + 2));
    });
  }

  const daSua = new Set();
  function dienSan() {
    const b = window.LichUI?.thongTinSinh?.();
    const c = window.TuviHopHonHost?.chart?.();
    const now = new Date(), am = L.solarToLunar(now.getDate(), now.getMonth() + 1, now.getFullYear());
    const tet = X.VIEC[viec.value].tet || viec.value === "xong_dat";
    const values = {
      xvSinh: b?.lunarYear || c?.normalized?.chart_lunar_year || "",
      xvGioi: b?.gender || (c?.heaven?.gender === "Nữ" ? -1 : 1),
      xvNam: tet ? am.year + (am.month >= 10 ? 1 : 0) : Number(el("annualYear")?.value) || c?.annual?.year || am.year,
    };
    for (const [id, value] of Object.entries(values)) {
      if (!daSua.has(id) && el(id).value !== String(value)) {
        el(id).value = value;
        out.hidden = true;
      }
    }
    doiO();
  }
  form.addEventListener("input", e => {
    daSua.add(e.target.id);
    out.hidden = true;
  });
  form.addEventListener("change", e => {
    daSua.add(e.target.id);
    out.hidden = true;
    if (e.target === viec) dienSan();
    else doiO();
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    try {
      const r = X.xem({ viec: viec.value, sinh: Number(el("xvSinh").value), gioi: Number(el("xvGioi").value),
        nam: Number(el("xvNam").value), them: them.filter(i => !i.disabled && (i.required || i.value)).map(i => Number(i.value)) });
      out.innerHTML = ketQua(r);
      el("xvLich")?.addEventListener("click", () => moLich(r.lich));
    } catch (err) {
      out.textContent = err.message;
    }
    out.hidden = false;
    out.focus();
  });
  document.querySelector('.tab-button[data-tab="tuoihop"]').addEventListener("click", dienSan);
  dienSan();
  el("xvNut").disabled = false;
})();
