/* Giao diện tab "Ngày tốt" và "Hướng hợp". Không cần bộ máy lá số. */
(function () {
  "use strict";
  const L = window.LichNgayTot;
  if (!L) return;
  const el = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const notify = (msg) => (typeof window.toast === "function" ? window.toast(msg) : null);

  function birthInfo() {
    const v = el("birthDate")?.value;
    if (!v) return null;
    const [y, m, d] = v.split("-").map(Number);
    if (![y, m, d].every(Number.isFinite)) return null;
    const lunar = L.amLichLucSinh(d, m, y, el("birthHour")?.value);
    return { lunarYear: lunar.year, namLapXuan: L.namLapXuan(d, m, y), gender: Number(el("gender")?.value || 1), name: el("name")?.value || "" };
  }

  // Tuổi chuyển từ Xem theo việc chỉ dùng ở tab Ngày tốt. Không sửa thông tin sinh chung.
  function tuoiTraNgay() {
    if (el("ngayTotUseAge")?.checked) return birthInfo();
    const y = Number(el("ngayTotYear1")?.value);
    return Number.isInteger(y) && y >= 1600 && y <= 2600 ? { lunarYear: y } : null;
  }

  function namThuHai() {
    const v = Number(el("ngayTotYear2")?.value);
    return Number.isInteger(v) && v >= 1600 && v <= 2600 ? [v] : [];
  }

  /* ---------- Ngày tốt ---------- */
  function dayHeader(a) {
    const s = a.solar;
    return `${a.solar.weekday}, ${pad(s.day)}/${pad(s.month)}/${s.year} · Âm lịch ${esc(a.lunarText)}`;
  }

  function dayDetail(a) {
    const gio = a.gioHoangDao.map((g) => `${g.ten} (${g.khung}h)`).join(", ");
    const ky = a.ky.length ? a.ky.join(", ") : "Không";
    const list = a.tuoiList?.length ? a.tuoiList : a.tuoi ? [a.tuoi] : [];
    const tuoi = list.length ? list.map((t) => `${t.canChi}: ${t.notes.length ? t.notes.join(", ") : "không xung, không hợp"}`).join("; ") : "Chưa đối chiếu";
    return `
      <dl class="lich-facts">
        <dt>Can Chi</dt><dd>Ngày ${esc(a.canChi.ngay)}, tháng ${esc(a.canChi.thang)}, năm ${esc(a.canChi.nam)}</dd>
        <dt>Thần trực nhật</dt><dd>${esc(a.than)} ${a.hoangDao ? "Hoàng đạo" : "Hắc đạo"}</dd>
        <dt>Trực</dt><dd>${esc(a.truc.ten)}: ${esc(a.truc.ghiChu)}</dd>
${a.dongCong ? `        <dt>Đổng Công</dt><dd>${esc(a.dongCong.nhan)}${a.dongCong.rieng ? ` (riêng ngày ${esc(a.dongCong.canChi)})` : ""}: ${esc(a.dongCong.loi)} <span class="lich-note">Theo sách Đổng Công tuyển trạch nhật yếu lãm; tham khảo, không cộng vào điểm ngày.</span></dd>
` : ""}        <dt>Sao</dt><dd>${esc(a.sao.day)} (${a.sao.cat ? "cát" : "hung"})${a.sao.tho ? `<details class="lich-tho-tu"><summary>Lời thơ sao ${esc(a.sao.ten)} (Ngọc Hạp Ký)</summary><p>${esc(a.sao.tho.y)}</p><p><em lang="vi">${esc(a.sao.tho.am)}</em></p><p lang="zh-Hant">${esc(a.sao.tho.han)}</p></details>` : ""}</dd>
        <dt>Tiết khí</dt><dd>${esc(a.tietKhi)}</dd>
        <dt>Ngày kỵ</dt><dd>${esc(ky)}</dd>
${a.kyKhac?.length ? `        <dt>Kỵ khác</dt><dd>${a.kyKhac.map((k) => `${esc(k.ten)}: ${esc(k.y)}`).join("<br>")} <span class="lich-note">Theo Ngọc Hạp Ký; tham khảo, không cộng vào điểm ngày.</span></dd>
` : ""}${a.catKhac?.length ? `        <dt>Tốt khác</dt><dd>${a.catKhac.map((k) => `${esc(k.ten)}: ${esc(k.y)}`).join("<br>")} <span class="lich-note">Theo Hiệp kỷ biện phương thư; tham khảo, không cộng vào điểm ngày.</span></dd>
` : ""}${a.loaiNgay ? `        <dt>Loại ngày</dt><dd>${esc(a.loaiNgay.ten)}: ${esc(a.loaiNgay.y)} <span class="lich-note">Tham khảo, không cộng vào điểm ngày.</span></dd>
` : ""}        <dt>Tuổi</dt><dd>${esc(tuoi)}</dd>
        <dt>Giờ hoàng đạo</dt><dd>${esc(gio)}</dd>
        <dt>Xuất hành</dt><dd>Hỷ thần hướng ${esc(a.xuatHanh.hyThan)}, Tài thần hướng ${esc(a.xuatHanh.taiThan)}</dd>
        ${saoNgayDong(a)}
        <dt>Điểm</dt><dd>${a.score} (${esc(a.reasons.join("; "))})</dd>
        ${phatGiaoDong(a.solar)}
      </dl>`;
  }

  /* Sao trong ngày, Bành Tổ bách kỵ, giờ xuất hành Lý Thuần Phong (sao-ngay.js). */
  function saoNgayDong(a) {
    const s = a.saoNgay;
    if (!s || !a.gioXuatHanh?.length) return "";
    const ds = (list, trong) => list.length
      ? `<ul class="sao-ngay">${[...list].sort((x, y) => Number(y.manh) - Number(x.manh)).map((x) => `<li${x.manh ? ' class="manh"' : ""}><b>${esc(x.ten)}</b>: ${esc(x.y)}</li>`).join("")}</ul>` : trong;
    const gio = a.gioXuatHanh.map((g) => `<tr><td>${esc(g.gio)}</td><td>${esc(g.chi)}</td><td><span class="lich-badge ${g.tot ? "lich-tot" : "lich-xau"}">${esc(g.ten)}</span></td><td>${esc(g.y)}</td></tr>`).join("");
    const gioTot = a.gioXuatHanh.filter((g) => g.tot).map((g) => g.gio).join(", ");
    return `<dt>Sao tốt</dt><dd>${ds(s.tot, "Không có sao đáng kể")}</dd>
        <dt>Sao xấu</dt><dd>${ds(s.xau, "Không có sao đáng kể")}</dd>
        <dt>Kiêng theo Bành Tổ</dt><dd>${a.banhTo.map((b) => `${esc(b.theo)}: ${esc(b.kieng)} (${esc(b.vi)})`).join("; ")}</dd>
        <dt>Giờ xuất hành</dt><dd>Giờ tốt: ${esc(gioTot)}
          <details class="sao-ngay-gio"><summary>Xem đủ 12 giờ (theo Lý Thuần Phong)</summary>
            <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Giờ</th><th>Chi</th><th>Loại</th><th>Ý nghĩa</th></tr></thead><tbody>${gio}</tbody></table></div>
            <p class="lich-note">Có lịch đổi chỗ Tốc Hỷ và Lưu Niên. Giờ này để chọn lúc ra khỏi nhà; giờ hoàng đạo dùng cho việc làm lễ.</p>
          </details></dd>`;
  }

  /* Phật giáo: ngày chay, ngày vía của ngày đang xem (phat-giao.js). */
  function phatGiaoDong(s) {
    const P = window.PhatGiao;
    if (!P) return "";
    const t = P.thongTinNgay(s.day, s.month, s.year);
    const parts = [...t.via.map((v) => v.ten), t.chay.length ? `ngày chay ${t.chay.map((c) => c.ten).join(", ")}` : ""].filter(Boolean);
    return parts.length ? `<dt>Phật giáo</dt><dd>${esc(parts.join("; "))}</dd>` : "";
  }

  function viaSapToiHtml(now) {
    const P = window.PhatGiao;
    if (!P) return "";
    const list = P.viaSapToi({ d: now.getDate(), m: now.getMonth() + 1, y: now.getFullYear() }, 60).slice(0, 3);
    if (!list.length) return "";
    return `<p class="lich-note lich-via"><b>Ngày vía sắp tới:</b> ${list.map((v) =>
      `${esc(v.ten)} ${pad(v.d)}/${pad(v.m)} (${v.am.day}/${v.am.month} âm${v.conNgay ? `, còn ${v.conNgay} ngày` : ", hôm nay"})`).join("; ")}.</p>`;
  }

  function renderToday() {
    const now = new Date();
    const b = tuoiTraNgay();
    const a = L.analyzeDay(now.getDate(), now.getMonth() + 1, now.getFullYear(), { purpose: "chung", birthLunarYear: b?.lunarYear });
    el("ngayTotToday").innerHTML = `
      <div class="lich-today-head">
        <div><span class="section-kicker">HÔM NAY</span><h2>${dayHeader(a)}</h2></div>
        <span class="lich-badge lich-${a.rating}">${esc(a.ratingText)}</span>
      </div>${gioBayGio(now)}${dayDetail(a)}${viaSapToiHtml(now)}<div id="ngayTotGio" class="lich-gio-nhac" hidden></div>`;
    renderGioNhac();
  }

  const mocGio = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}|${Math.floor(((d.getHours() + 1) % 24) / 2)}`;

  /* Giờ hiện tại: giờ Tý (23h) tính theo ngày hôm sau. */
  function gioBayGio(now) {
    if (typeof L.gioHienTai !== "function") return "";
    const h = now.getHours();
    const jd = L.jdFromDate(now.getDate(), now.getMonth() + 1, now.getFullYear()) + (h === 23 ? 1 : 0);
    const g = L.gioHienTai(L.canChiDay(jd).chi, h);
    return `<p class="lich-gio-now lich-${g.tot ? "tot" : "xau"}">Bây giờ là giờ ${esc(g.ten)} (${esc(g.khung)}h), ${g.tot ? "giờ hoàng đạo" : "giờ hắc đạo"} (${esc(g.than)})</p>`;
  }

  /* Nhắc ngày giỗ sắp tới (7 ngày) lấy từ tab Gia phả. */
  function renderGioNhac() {
    const box = el("ngayTotGio");
    const gp = window.GiaPha;
    if (!box || !gp || typeof gp.upcomingGio !== "function") return;
    let list = [];
    try { list = gp.upcomingGio(new Date(), 7); } catch (_) { list = []; }
    box.hidden = !list.length;
    box.innerHTML = list.length ? `<strong>Sắp đến ngày giỗ</strong><ul>${list.map((g) => {
      const when = g.inDays === 0 ? "hôm nay" : g.inDays === 1 ? "ngày mai" : `còn ${g.inDays} ngày`;
      return `<li>${esc(g.person.name)}: ${pad(g.d)}/${pad(g.m)}/${g.y} (${esc(when)})</li>`;
    }).join("")}</ul>` : "";
  }

  /* ---------- Lịch tháng ---------- */
  const lichThang = { y: new Date().getFullYear(), m: new Date().getMonth() + 1, chon: null };
  /* Ngày giỗ trong tháng dương lịch y/m, lấy từ tab Gia phả: { ngày: [tên] }. */
  function gioTrongThang(y, m) {
    const gp = window.GiaPha;
    const out = {};
    if (!gp || typeof gp.list !== "function" || typeof gp.gioInYear !== "function") return out;
    const soNgay = new Date(y, m, 0).getDate();
    const years = new Set([L.solarToLunar(1, m, y).year, L.solarToLunar(soNgay, m, y).year]);
    try {
      for (const p of gp.list()) {
        if (!p.deceased || !p.deathLunar) continue;
        for (const ly of years) {
          if (p.deathLunar.year && ly <= p.deathLunar.year) continue;
          const g = gp.gioInYear(p.deathLunar, ly);
          if (g && g.y === y && g.m === m) (out[g.d] = out[g.d] || []).push(p.name);
        }
      }
    } catch (_) { /* gia phả lỗi thì bỏ qua đánh dấu */ }
    return out;
  }

  function renderMonth() {
    const box = el("lichThang");
    if (!box) return;
    const { y, m } = lichThang;
    const purpose = el("ngayTotPurpose")?.value || "chung";
    const b = tuoiTraNgay();
    const soNgay = new Date(y, m, 0).getDate();
    const dau = (new Date(y, m - 1, 1).getDay() + 6) % 7; // Thứ hai là cột đầu
    const now = new Date();
    const gio = gioTrongThang(y, m);
    const cells = [];
    for (let i = 0; i < dau; i++) cells.push('<div class="lt-cell lt-trong"></div>');
    for (let d = 1; d <= soNgay; d++) {
      const a = L.analyzeDay(d, m, y, { purpose, birthLunarYear: b?.lunarYear, birthLunarYears: namThuHai() });
      const am = a.lunar.day === 1 ? `${a.lunar.day}/${a.lunar.month}${a.lunar.leap ? "N" : ""}` : String(a.lunar.day);
      const homNay = d === now.getDate() && m === now.getMonth() + 1 && y === now.getFullYear();
      const chon = lichThang.chon === d;
      const gioNgay = gio[d] ? `Giỗ ${gio[d].join(", ")}` : "";
      cells.push(`<button type="button" class="lt-cell lich-${a.rating}${homNay ? " lt-homnay" : ""}${chon ? " lt-chon" : ""}" data-ngay="${d}" aria-label="${d}/${m}/${y}, âm lịch ${esc(a.lunarText)}, ${esc(a.ratingText)}${gioNgay ? ", " + esc(gioNgay) : ""}"${gioNgay ? ` title="${esc(gioNgay)}"` : ""}>
        <span class="lt-duong">${d}</span><span class="lt-am${a.lunar.day === 1 ? " lt-mung1" : ""}">${am}</span>${a.hoangDao ? '<span class="lt-hd" title="Hoàng đạo">•</span>' : ""}${gioNgay ? '<span class="lt-gio">Giỗ</span>' : ""}</button>`);
    }
    const lunarDau = L.solarToLunar(1, m, y), lunarCuoi = L.solarToLunar(soNgay, m, y);
    const thangAm = lunarDau.month === lunarCuoi.month ? `tháng ${lunarDau.month} âm` : `tháng ${lunarDau.month}–${lunarCuoi.month} âm`;
    let chiTiet = "";
    if (lichThang.chon) {
      const a = L.analyzeDay(lichThang.chon, m, y, { purpose, birthLunarYear: b?.lunarYear, birthLunarYears: namThuHai() });
      chiTiet = `<div class="lich-today-head"><h3>${dayHeader(a)}</h3><span class="lich-badge lich-${a.rating}">${esc(a.ratingText)}</span></div>` +
        (gio[lichThang.chon] ? `<p class="lich-gio-nhac">Ngày giỗ: ${esc(gio[lichThang.chon].join(", "))}</p>` : "") + dayDetail(a);
    }
    box.innerHTML = `
      <div class="lt-head">
        <button type="button" data-lt="-1" aria-label="Tháng trước">‹</button>
        <h2>Tháng ${m}/${y} <small>(${thangAm})</small></h2>
        <button type="button" data-lt="1" aria-label="Tháng sau">›</button>
        <button type="button" data-lt="0">Hôm nay</button>
      </div>
      <div class="lt-grid">${["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((t) => `<div class="lt-thu">${t}</div>`).join("")}${cells.join("")}</div>
      <p class="lich-note">Màu theo việc đang chọn ở ô "Việc cần làm": xanh lá Tốt, xanh dương Khá, be Bình thường, đỏ Xấu. Dấu chấm là ngày Hoàng đạo, chữ "Giỗ" là ngày giỗ trong gia phả. Bấm một ngày để xem chi tiết.</p>
      <div id="lichThangChiTiet">${chiTiet}</div>`;
  }
  // Phím mũi tên trong lưới lịch: trái/phải 1 ngày, lên/xuống 1 tuần, Home/End đầu/cuối tháng.
  function onMonthKey(e) {
    const cell = e.target.closest?.(".lt-cell[data-ngay]");
    if (!cell) return;
    const all = [...el("lichThang").querySelectorAll(".lt-cell[data-ngay]")];
    const i = all.indexOf(cell);
    const j = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + 7, ArrowUp: i - 7, Home: 0, End: all.length - 1 }[e.key];
    if (j === undefined) return;
    e.preventDefault();
    all[Math.max(0, Math.min(all.length - 1, j))].focus();
  }

  function onMonthClick(e) {
    const nav = e.target.closest("[data-lt]");
    if (nav) {
      const k = Number(nav.dataset.lt);
      if (k === 0) { const n = new Date(); Object.assign(lichThang, { y: n.getFullYear(), m: n.getMonth() + 1, chon: n.getDate() }); }
      else {
        const d = new Date(lichThang.y, lichThang.m - 1 + k, 1);
        Object.assign(lichThang, { y: d.getFullYear(), m: d.getMonth() + 1, chon: null });
      }
      renderMonth();
      return;
    }
    const cell = e.target.closest("[data-ngay]");
    if (cell) {
      lichThang.chon = Number(cell.dataset.ngay);
      renderMonth();
      // Lưới được vẽ lại nên trả tiêu điểm về ô vừa chọn cho người dùng bàn phím.
      el("lichThang").querySelector(`.lt-cell[data-ngay="${lichThang.chon}"]`)?.focus({ preventScroll: true });
      el("lichThangChiTiet")?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
    }
  }

  function search(event) {
    event?.preventDefault();
    const purpose = el("ngayTotPurpose").value;
    const b = tuoiTraNgay();
    let days;
    try {
      days = L.scanRange(el("ngayTotFrom").value, el("ngayTotTo").value, { purpose, birthLunarYear: b?.lunarYear, birthLunarYears: namThuHai() });
    } catch (err) {
      el("ngayTotSummary").textContent = err.message;
      el("ngayTotResults").innerHTML = "";
      return;
    }
    const onlyGood = el("ngayTotOnlyGood").checked;
    const weekend = Boolean(el("ngayTotWeekend")?.checked);
    // jd + 1 chia 7: 0 = Chủ nhật, 6 = Thứ bảy.
    const laCuoiTuan = (a) => [0, 6].includes((L.jdFromDate(a.solar.day, a.solar.month, a.solar.year) + 1) % 7);
    const shown = days.filter((a) => (!onlyGood || a.rating === "tot" || a.rating === "kha") && (!weekend || laCuoiTuan(a)));
    if (onlyGood) shown.sort((x, y) => y.score - x.score || x.lunar.jd - y.lunar.jd);
    const good = days.filter((a) => a.rating === "tot").length;
    el("ngayTotSummary").textContent = `${L.MUC_DICH[purpose].ten}: ${days.length} ngày đã xét, ${good} ngày Tốt` +
      (() => {
        const ys = [b?.lunarYear, ...namThuHai()].filter(Number.isInteger);
        return ys.length ? `, đối chiếu tuổi ${ys.map((y) => L.canChiName(L.canChiYear(y))).join(" và ")}.` : ".";
      })() +
      (weekend ? ` Chỉ hiện thứ Bảy, Chủ nhật: ${shown.length} ngày.` : "") +
      (onlyGood ? " Xếp từ điểm cao xuống." : "");
    el("ngayTotResults").innerHTML = shown.length ? shown.map((a) => `
      <details class="card lich-day">
        <summary>
          <span class="lich-badge lich-${a.rating}">${esc(a.ratingText)}</span>
          <span class="lich-day-title">${dayHeader(a)}</span>
          <span class="lich-day-tags">${esc(a.canChi.ngay)} · ${a.hoangDao ? "Hoàng đạo" : "Hắc đạo"} · Trực ${esc(a.truc.ten)} · Sao ${esc(a.sao.ten)}${a.ky.length ? " · " + esc(a.ky.join(", ")) : ""}</span>
        </summary>
        ${dayDetail(a)}
        <button type="button" class="lich-ics" data-ics="${a.solar.year}-${pad(a.solar.month)}-${pad(a.solar.day)}">Thêm vào lịch điện thoại (.ics)</button>
      </details>`).join("") : `<div class="card lich-empty">Không có ngày phù hợp trong khoảng này. Thử nới rộng khoảng ngày hoặc bỏ chọn “Chỉ hiện ngày Tốt và Khá”, “Chỉ thứ Bảy, Chủ nhật”.</div>`;
  }

  function onResultClick(e) {
    const btn = e.target.closest?.("[data-ics]");
    if (!btn || typeof L.icsNgay !== "function") return;
    const [y, m, d] = btn.dataset.ics.split("-").map(Number);
    const b = tuoiTraNgay();
    const a = L.analyzeDay(d, m, y, { purpose: el("ngayTotPurpose").value, birthLunarYear: b?.lunarYear, birthLunarYears: namThuHai() });
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const url = URL.createObjectURL(new Blob([L.icsNgay(a, stamp)], { type: "text/calendar" }));
    const link = document.createElement("a");
    link.href = url; link.download = `ngay-tot-${btn.dataset.ics}.ics`;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify("Đã tạo tệp lịch. Mở tệp để thêm ngày này vào lịch điện thoại.");
  }

  /* ---------- Đổi ngày âm, dương ---------- */
  function moTaNgay(d, m, y) {
    const a = L.analyzeDay(d, m, y, {});
    return `${a.solar.weekday}, ${pad(d)}/${pad(m)}/${y} dương lịch, tức ${a.lunarText} âm lịch. Ngày ${a.canChi.ngay}, tháng ${a.canChi.thang}, ${a.than} ${a.hoangDao ? "Hoàng đạo" : "Hắc đạo"}, ${a.ratingText.toLowerCase()} cho việc chung.`;
  }
  function doiDuong(e) {
    e?.preventDefault();
    const [y, m, d] = String(el("doiDuongNgay").value).split("-").map(Number);
    const out = el("doiNgayKetQua");
    if (![y, m, d].every(Number.isInteger) || y < 1600 || y > 2600) { out.textContent = "Chọn ngày dương lịch từ năm 1600 đến 2600."; return; }
    out.textContent = moTaNgay(d, m, y);
  }
  function doiAm(e) {
    e?.preventDefault();
    const d = Number(el("doiAmNgay").value), m = Number(el("doiAmThang").value), y = Number(el("doiAmNam").value);
    const nhuan = Boolean(el("doiAmNhuan").checked);
    const out = el("doiNgayKetQua");
    if (![d, m, y].every(Number.isInteger) || d < 1 || d > 30 || m < 1 || m > 12 || y < 1600 || y > 2600) { out.textContent = "Nhập ngày 1–30, tháng 1–12, năm 1600–2600."; return; }
    const s = L.lunarToSolar(d, m, y, nhuan);
    const len = L.lunarMonthLength(m, y, nhuan);
    if (!s || !len) { out.textContent = nhuan ? `Năm ${y} âm lịch không có tháng ${m} nhuận.` : "Không đổi được ngày này."; return; }
    if (d > len) { out.textContent = `Tháng ${m}${nhuan ? " nhuận" : ""} năm ${y} âm lịch chỉ có ${len} ngày.`; return; }
    out.textContent = moTaNgay(s[0], s[1], s[2]);
  }

  /* ---------- Hướng hợp ---------- */
  const NEED_TEXT = {
    nha: { title: "Hướng nhà, hướng cửa chính", tip: "Chọn mặt nhà hoặc cửa chính nhìn về một trong 4 hướng tốt, ưu tiên Sinh khí, sau đó Thiên y, Diên niên, Phục vị. Tránh nhất Tuyệt mệnh và Ngũ quỷ." },
    mo: { title: "Hướng mộ", tip: "Tính theo năm sinh và giới tính của người mất. Mộ nhìn về hướng tốt của người mất, ưu tiên Sinh khí hoặc Diên niên; tránh Tuyệt mệnh, Ngũ quỷ." },
    bantho: { title: "Hướng bàn thờ", tip: "Bàn thờ quay mặt về hướng tốt của gia chủ, thường chọn Diên niên, Thiên y hoặc Sinh khí; lưng tựa tường vững." },
    banlamviec: { title: "Hướng bàn làm việc, bàn học", tip: "Người ngồi nhìn về Sinh khí để làm ăn, Phục vị để học tập, tập trung." },
    giuong: { title: "Hướng đầu giường", tip: "Đầu giường quay về Thiên y (sức khỏe) hoặc Diên niên (vợ chồng hòa thuận)." },
    bep: { title: "Hướng bếp", tip: "Theo nguyên tắc “tọa hung hướng cát”: đặt bếp ở phía hướng xấu của gia chủ, mặt bếp (người đứng nấu nhìn ra) quay về hướng tốt." },
  };

  function renderHuong(event) {
    event?.preventDefault();
    const need = el("huongNeed").value;
    const box = el("huongResult");
    if (need === "xuathanh") {
      const v = el("huongDate").value || iso(new Date());
      const [y, m, d] = v.split("-").map(Number);
      const b = birthInfo();
      const a = L.analyzeDay(d, m, y, { purpose: "xuat_hanh", birthLunarYear: el("ngayTotUseAge")?.checked ? b?.lunarYear : undefined });
      box.innerHTML = `
        <section class="card lich-block">
          <h2>Hướng xuất hành ngày ${pad(d)}/${pad(m)}/${y}</h2>
          <p>Âm lịch ${esc(a.lunarText)}, ngày ${esc(a.canChi.ngay)}.</p>
          <div class="huong-grid">
            <div class="huong-cell huong-tot"><strong>Hỷ thần</strong><span>${esc(a.xuatHanh.hyThan)}</span><small>Cầu may, việc vui</small></div>
            <div class="huong-cell huong-tot"><strong>Tài thần</strong><span>${esc(a.xuatHanh.taiThan)}</span><small>Cầu tài, làm ăn</small></div>
          </div>
          <p>Ngày này đánh giá cho việc xuất hành: <span class="lich-badge lich-${a.rating}">${esc(a.ratingText)}</span> (${esc(a.reasons.join("; "))}).</p>
          <p>Giờ hoàng đạo: ${esc(a.gioHoangDao.map((g) => `${g.ten} (${g.khung}h)`).join(", "))}.</p>
        </section>`;
      return;
    }
    const year = Number(el("huongYear").value);
    if (!Number.isInteger(year) || year < 1600 || year > 2600) {
      box.innerHTML = `<div class="card lich-empty">${el("huongYear").value.trim() ? "Năm sinh âm lịch phải từ 1600 đến 2600." : "Nhập năm sinh ở trên, hoặc nhập ngày sinh ở phần Thông tin sinh, để biết hướng hợp."}</div>`;
      return;
    }
    const gender = Number(el("huongGender").value);
    const c = L.cungMenh(year, gender);
    // Người sinh giữa Tết và Lập xuân: có thầy tính năm theo Lập xuân, cung mệnh khi đó khác.
    const b = huongTuSua ? null : birthInfo();
    const c2 = b && b.lunarYear === year && b.namLapXuan !== year ? L.cungMenh(b.namLapXuan, gender) : null;
    const info = NEED_TEXT[need];
    const row = (h) => `<div class="huong-cell ${h.tot ? "huong-tot" : "huong-xau"}"><strong>${esc(h.ten)}</strong><span>${esc(h.huong)}</span><small>${esc(h.y)}</small></div>`;
    box.innerHTML = `
      <section class="card lich-block">
        <h2>${esc(info.title)}</h2>
        <p>Năm ${year} (${esc(L.canChiName(L.canChiYear(year)))}), ${gender === 1 ? "nam" : "nữ"}: cung <strong>${esc(c.cung)}</strong> (${esc(c.hanh)}), thuộc <strong>${esc(c.nhom)}</strong>.</p>
        ${c2 && c2.cung !== c.cung ? `<p class="lich-note">Ngày sinh nằm giữa Tết và Lập xuân. Nếu tính năm theo Lập xuân thì là tuổi ${esc(L.canChiName(L.canChiYear(b.namLapXuan)))}, cung ${esc(c2.cung)}, ${esc(c2.nhom)}: hướng tốt sẽ khác.</p>` : ""}
        <p>${esc(info.tip)}</p>
        <h3>4 hướng tốt</h3>
        <div class="huong-grid">${c.huongTot.map(row).join("")}</div>
        <h3>4 hướng xấu</h3>
        <div class="huong-grid">${c.huongXau.map(row).join("")}</div>
      </section>`;
  }

  // Ô người dùng đã tự sửa thì giữ nguyên; ô chưa sửa lấy theo ngày sinh ở khung bên trái mỗi lần mở tab.
  let huongTuSua = false;
  function layNamSinh() {
    const b = huongTuSua ? null : birthInfo();
    if (b) { el("huongYear").value = b.lunarYear; el("huongGender").value = String(b.gender); }
  }

  function fillFromBirth() {
    const b = birthInfo();
    if (!b) return notify("Chưa có ngày sinh ở ô bên trái.");
    huongTuSua = false;
    layNamSinh();
    renderHuong();
  }

  function refreshPersonSelect() {
    const sel = el("huongPerson");
    if (!sel) return;
    const people = window.GiaPha?.list?.() || [];
    const keep = sel.value;
    sel.innerHTML = `<option value="">— Không chọn —</option>` + people
      .filter((p) => p.lunarBirthYear)
      .map((p) => `<option value="${esc(p.id)}">${esc(p.name)} (${p.lunarBirthYear}${p.deceased ? ", đã mất" : ""})</option>`).join("");
    if ([...sel.options].some((o) => o.value === keep)) sel.value = keep;
  }

  function pickPerson() {
    const p = (window.GiaPha?.list?.() || []).find((x) => x.id === el("huongPerson").value);
    if (!p) return;
    huongTuSua = true;
    el("huongYear").value = p.lunarBirthYear;
    el("huongGender").value = String(p.gender);
    if (p.deceased) el("huongNeed").value = "mo";
    renderHuong();
  }

  /* Cho gia phả gọi: xem hướng theo một người. */
  window.LichUI = {
    thongTinSinh: birthInfo,
    showHuongFor(person) {
      huongTuSua = true;
      el("huongYear").value = person.lunarBirthYear;
      el("huongGender").value = String(person.gender);
      el("huongNeed").value = person.deceased ? "mo" : "nha";
      if (typeof window.activateTab === "function") window.activateTab("huong");
      renderHuong();
    },
  };

  function init() {
    const sel = el("ngayTotPurpose");
    sel.innerHTML = Object.entries(L.MUC_DICH).map(([k, v]) => `<option value="${k}">${esc(v.ten)}</option>`).join("");
    const today = new Date();
    const later = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30);
    el("ngayTotFrom").value = iso(today);
    el("ngayTotTo").value = iso(later);
    el("huongDate").value = iso(today);
    layNamSinh();
    ["huongYear", "huongGender"].forEach((id) => el(id).addEventListener("input", () => { huongTuSua = true; }));
    document.querySelector('.tab-button[data-tab="huong"]')?.addEventListener("click", () => { layNamSinh(); renderHuong(); });
    el("ngayTotForm").addEventListener("submit", search);
    el("doiDuongForm")?.addEventListener("submit", doiDuong);
    el("doiAmForm")?.addEventListener("submit", doiAm);
    if (el("doiDuongNgay")) el("doiDuongNgay").value = iso(today);
    el("ngayTotResults")?.addEventListener("click", onResultClick);
    el("ngayTotUseAge").addEventListener("change", () => {
      const input = el("ngayTotYear1");
      if (input) {
        input.value = "";
        input.parentElement.hidden = true;
      }
      renderToday();
      renderMonth();
    });
    el("ngayTotYear1")?.addEventListener("change", () => { renderToday(); renderMonth(); });
    el("ngayTotPurpose").addEventListener("change", renderMonth);
    el("ngayTotYear2")?.addEventListener("change", renderMonth);
    el("lichThang")?.addEventListener("click", onMonthClick);
    el("lichThang")?.addEventListener("keydown", onMonthKey);
    el("huongForm").addEventListener("submit", renderHuong);
    el("huongFromBirth").addEventListener("click", fillFromBirth);
    ["huongNeed", "huongGender", "huongDate"].forEach((id) => el(id).addEventListener("change", () => renderHuong()));
    el("huongLaBan").addEventListener("click", () => {
      // Tuổi lấy từ khung Thông tin sinh thì tab La bàn tự lấy; tuổi đã sửa hoặc chọn người khác thì chuyển sang.
      const nam = Number(el("huongYear").value), nguoi = huongTuSua && nam >= 1600 && nam <= 2600 ? { lunarBirthYear: nam, gender: Number(el("huongGender").value) } : null;
      window.TabLazy.mo("laban").then(() => { if (nguoi) window.LaBanUI.xemCho(nguoi); }, () => notify("Chưa tải được tab La bàn."));
    });
    el("huongPerson").addEventListener("change", pickPerson);
    el("birthDate")?.addEventListener("change", () => { renderToday(); renderMonth(); });
    document.addEventListener("giapha:changed", () => { refreshPersonSelect(); renderGioNhac(); renderMonth(); });
    renderToday();
    renderMonth();
    // Trang để mở lâu: sang giờ âm mới (2 tiếng) hoặc qua ngày thì vẽ lại thẻ Hôm nay, lịch tháng.
    let moc = mocGio(new Date());
    const capNhat = () => {
      if (document.hidden) return;
      const m = mocGio(new Date());
      if (m === moc) return;
      const doiNgay = m.split("|")[0] !== moc.split("|")[0];
      moc = m;
      renderToday();
      if (doiNgay) renderMonth();
    };
    setInterval(capNhat, 60000);
    document.addEventListener("visibilitychange", capNhat);
    refreshPersonSelect();
    search();
    renderHuong();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.LichUI = Object.assign(window.LichUI || {}, { renderMonth, lichThang });
})();
