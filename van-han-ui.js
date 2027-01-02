/* Giao diện tab "Vận hạn năm" và "Tuổi hợp & ngũ hành". */
(function () {
  "use strict";
  const V = window.VanHan;
  const L = window.LichNgayTot;
  if (!V || !L) return;
  const el = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const notify = (msg) => (typeof window.toast === "function" ? window.toast(msg) : null);
  const thisLunarYear = () => { const d = new Date(); return L.solarToLunar(d.getDate(), d.getMonth() + 1, d.getFullYear()).year; };
  const badge = (tot, text) => `<span class="lich-badge ${tot ? "lich-tot" : "lich-xau"}">${esc(text)}</span>`;
  const validYear = (y) => Number.isInteger(y) && y >= 1600 && y <= 2700;

  function birthFromForm() {
    const v = el("birthDate")?.value;
    if (!v) return null;
    const [y, m, d] = v.split("-").map(Number);
    if (![y, m, d].every(Number.isFinite)) return null;
    return { lunarYear: L.amLichLucSinh(d, m, y, el("birthHour")?.value).year, gender: Number(el("gender")?.value || 1) };
  }

  function currentChart() {
    try {
      // eslint-disable-next-line no-undef
      return typeof state !== "undefined" && state && state.chart ? state.chart : null;
    } catch (_) { return null; }
  }

  /* ---------- Vận hạn năm ---------- */
  function chartPart(birthYear, gender, year, r) {
    const c = currentChart();
    const n = c?.normalized;
    const g = c?.heaven?.gender === "Nữ" ? -1 : 1;
    if (!c || !n || Number(n.chart_lunar_year) !== birthYear || g !== gender) {
      return `<p class="lich-empty">Lập lá số cho người này ở tab "Tử Vi + Bát Tự" để xem thêm đại hạn, tiểu hạn và cung của từng tháng.</p>`;
    }
    const byBranch = new Map(c.palaces.map((p) => [Number(p.branch_id), p]));
    const yearBranch = (((year + 8) % 12) + 12) % 12 + 1;
    const chiNam = V.CHI[yearBranch - 1];
    const daiHan = c.palaces.find((p) => r.tuoi >= Number(p.major_limit) && r.tuoi < Number(p.major_limit) + 10);
    const tieuHan = c.palaces.find((p) => p.minor_limit === chiNam);
    const thaiTue = byBranch.get(yearBranch);
    const dq = V.dauQuan(yearBranch, Number(n.chart_lunar_month), Number(n.hour_branch));
    const o = (p) => (p ? `${esc(p.palace_name)} <small>(${esc(p.branch_name)})</small>` : "—");
    const cach2 = window.LaSoMoRong?.thangTheoTieuHan?.(c, year)?.thang || [];
    const rows = dq.thang.map((t, i) => `<tr><td>Tháng ${t.thang}</td><td>${o(byBranch.get(t.branch))}</td><td>${o(byBranch.get(cach2[i]))}</td></tr>`).join("");
    const now = new Date();
    const ngay = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      const lu = L.solarToLunar(d.getDate(), d.getMonth() + 1, d.getFullYear());
      const ln = V.luuNhat(Number(n.chart_lunar_month), Number(n.hour_branch), lu);
      const p = byBranch.get(ln.branch);
      return `<tr><td>${i === 0 ? "Hôm nay " : ""}${d.getDate()}/${d.getMonth() + 1}</td><td>${lu.day}/${lu.month}${lu.leap ? " nhuận" : ""}</td><td>${o(p)}</td></tr>`;
    }).join("");
    const annualNote = Number(c.annual?.year) === year ? "" : ` <small>(sao lưu niên trên lá số đang tính cho năm ${esc(c.annual?.year)}; đổi "Năm lưu niên" rồi lập lại lá số để khớp)</small>`;
    return `
      <dl class="lich-facts">
        <dt>Đại hạn</dt><dd>${daiHan ? `Cung ${esc(daiHan.palace_name)} (${esc(daiHan.branch_name)}), từ ${esc(daiHan.major_limit)} đến ${Number(daiHan.major_limit) + 9} tuổi` : "Chưa vào đại hạn đầu"}</dd>
        <dt>Tiểu hạn (tiểu vận)</dt><dd>${tieuHan ? `Cung ${esc(tieuHan.palace_name)} (${esc(tieuHan.branch_name)})` : "—"}</dd>
        <dt>Lưu Thái Tuế</dt><dd>${thaiTue ? `Cung ${esc(thaiTue.palace_name)} (${esc(thaiTue.branch_name)})` : "—"}${annualNote}</dd>
      </dl>
      <h3>Lưu nguyệt năm ${year}</h3>
      <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Tháng âm</th><th>Khởi từ lưu Thái Tuế</th><th>Khởi từ tiểu hạn</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="lich-note">Ở Việt Nam đang dùng cả hai cách khởi tháng Giêng này. Nên chọn một cách rồi theo suốt năm, đừng trộn hai cột.</p>
      ${loiThang(c, year)}
      <h3>Lưu nhật 7 ngày tới</h3>
      <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Dương lịch</th><th>Âm lịch</th><th>Cung</th></tr></thead><tbody>${ngay}</tbody></table></div>
      <p class="lich-note">Lưu nhật lấy cung lưu nguyệt (khởi từ lưu Thái Tuế) làm mồng 1 rồi đếm thuận; tháng nhuận tính như tháng chính. Các phái có thể khác nhau.</p>
      ${batTuPart(c, year)}`;
  }

  function loiThang(c, year) {
    const ds = window.OfflineReading?.tungThang?.(c, year) || [];
    return ds.length ? `<details class="lich-giai-thich in-mo" open><summary>Lời cho từng tháng (khởi từ lưu Thái Tuế)</summary><ul>${ds.map((t) => `<li><b>Tháng ${t.thang} ${esc(t.canChi)}, cung ${esc(t.cung)} (${esc(t.chi)}):</b> ${esc(t.loi)}</li>`).join("")}</ul></details>` : "";
  }

  // 10 năm theo Bát Tự: thập thần của can năm so với nhật chủ, chỗ gặp với tứ trụ, sao, và đại vận đang đi lúc giữa năm.
  function batTuPart(c, year) {
    const B = window.BatTuMoRong, n = c.normalized, ds = c.bazi && B ? B.moRong(c.bazi, year)?.muoiNam || [] : [];
    if (!ds.length) return "";
    const [y, m, d] = String(n.input_solar_datetime).slice(0, 10).split("-").map(Number), sinh = y + (m - 1) / 12 + (d - 1) / 365;
    const daiVan = (nam) => (c.bazi.luck_cycles?.cycles || []).find((v) => nam + 0.5 - sinh >= v.start_age && nam + 0.5 - sinh < v.end_age);
    const rows = ds.map((x) => {
      const dv = daiVan(x.nam), nhom = new Map(); // gộp các chỗ gặp cùng loại: "Can xung: năm, ngày, giờ"
      for (const q of x.quanHe) nhom.set(q.loai, { tot: q.tot, tru: [...new Set([...(nhom.get(q.loai)?.tru || []), ...q.tru.filter((t) => t !== "năm xem")])] });
      const gap = [...nhom].map(([loai, q]) => `<span class="vh-gap">${badge(q.tot, loai)} <small>${esc(q.tru.join(", ").toLowerCase())}</small></span>`).join("");
      return `<tr><td><b>${x.nam}</b><br>${esc(x.text)}</td><td><b>${esc(x.thapThan)}</b><br><small>${esc(B.THAP_THAN[x.thapThan] || "")}</small></td><td>${gap || "—"}</td>
        <td>${x.sao.map((s) => `<span class="lich-badge lich-${{ tot: "tot", xau: "xau" }[B.SAO_Y[s]?.[0]] || "binh"}">${esc(s)}</span>`).join(" ") || "—"}${x.tuanKhong ? " <small>tuần không</small>" : ""}</td><td>${dv ? `${esc(dv.text)}<br><small>${esc(dv.ten_god)}</small>` : "—"}</td></tr>`;
    }).join("");
    return `<details class="lich-giai-thich in-mo"><summary>10 năm theo Bát Tự</summary>
        <div class="vh-scroll"><table class="vh-table vh-battu"><thead><tr><th>Năm</th><th>Chủ về</th><th>Gặp trụ nào</th><th>Sao</th><th>Đại vận</th></tr></thead><tbody>${rows}</tbody></table></div>
        <p class="lich-note">Năm Bát Tự đổi vào Lập xuân (khoảng 4/2 dương lịch), không phải mùng 1 Tết. Đại vận ghi theo lúc giữa năm.</p></details>`;
  }

  function renderVanHan(birthYear, gender, year) {
    const r = V.vanHanNam(birthYear, gender, year);
    const ten = Array.from({ length: 10 }, (_, i) => V.vanHanNam(birthYear, gender, year + i));
    const rows = ten.map((x) => `<tr>
        <td>${x.year} ${esc(x.canChi)}</td><td>${x.tuoi}</td>
        <td>${badge(x.sao.cat > 0, x.sao.ten)}</td><td>${esc(x.han.ten)}</td>
        <td>${x.tamTai.pham ? badge(false, `Năm ${x.tamTai.namThu}`) : "—"}</td>
        <td>${x.thaiTue.pham ? badge(false, x.thaiTue.loai.map((l) => l.split(" ")[0]).join(", ")) : "—"}</td>
        <td>${x.kimLau.pham ? badge(false, "Phạm") : "—"}</td>
        <td>${badge(x.hoangOc.tot, x.hoangOc.ten)}</td></tr>`).join("");
    el("vhResult").innerHTML = `
      <section class="card lich-block">
        <h2>Năm ${year} ${esc(r.canChi)}: ${gender === -1 ? "nữ" : "nam"} sinh năm ${birthYear} ${esc(V.canChiNam(birthYear))}, ${r.tuoi} tuổi mụ</h2>
        <dl class="lich-facts">
          <dt>Sao chiếu mệnh</dt><dd>${badge(r.sao.cat > 0, r.sao.ten)} ${esc(r.sao.y)}</dd>
          <dt>Cúng sao giải hạn</dt><dd>${r.sao.cung ? `Ngày ${r.sao.cung.ngay} âm lịch hằng tháng, buổi tối; ${r.sao.cung.den} ngọn đèn hoặc nến, khấn quay về hướng ${esc(r.sao.cung.huong)}; bài vị màu ${esc(r.sao.cung.mau)} ghi "${esc(r.sao.cung.vi)}". <small>(Theo bảng phổ thông; mỗi nơi có thể khác. Cúng là tùy tâm, sao tốt cũng có thể cúng để cầu an.)</small>` : "—"}</dd>
          <dt>Tam nguyên</dt><dd>${esc(r.tamNguyen.nguyen)}, vận ${r.tamNguyen.van} (${r.tamNguyen.tu}–${r.tamNguyen.den}), sao ${esc(r.tamNguyen.sao)} đương vận</dd>
          <dt>Thái Tuế</dt><dd>${r.thaiTue.pham ? badge(false, r.thaiTue.loai.join(", ")) + ` <small>(tuổi ${esc(r.thaiTue.chiTuoi)}, năm ${esc(r.thaiTue.chiNam)}; nên thận trọng việc lớn, nhiều người đi lễ cầu an đầu năm)</small>` : "Không phạm"}</dd>
          <dt>Hạn</dt><dd><b>${esc(r.han.ten)}</b>: ${esc(r.han.y)}${r.han.tinCay ? "" : " <small>(bảng hạn thường chỉ tính từ 10 tuổi)</small>"}</dd>
          <dt>Tam tai</dt><dd>${r.tamTai.pham ? `Phạm, năm thứ ${r.tamTai.namThu} (các năm ${esc(r.tamTai.cacNam.join(", "))})` : `Không (tuổi này gặp Tam tai vào các năm ${esc(r.tamTai.cacNam.join(", "))})`}</dd>
          <dt>Kim lâu</dt><dd>${r.kimLau.pham ? esc(r.kimLau.ten) : "Không phạm"}</dd>
          <dt>Hoang ốc</dt><dd>${esc(r.hoangOc.ten)} (${r.hoangOc.tot ? "tốt" : "xấu"})</dd>
        </dl>
        ${chartPart(birthYear, gender, year, r)}
      </section>
      <section class="card lich-block">
        <h2>10 năm tới</h2>
        <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Năm</th><th>Tuổi mụ</th><th>Sao</th><th>Hạn</th><th>Tam tai</th><th>Thái Tuế</th><th>Kim lâu</th><th>Hoang ốc</th></tr></thead><tbody>${rows}</tbody></table></div>
      </section>`;
  }

  function fillVanHanFromBirth(silent) {
    const b = birthFromForm();
    if (!b) { if (!silent) notify("Chưa có ngày sinh ở khung bên trái"); return false; }
    el("vhBirthYear").value = b.lunarYear;
    el("vhGender").value = String(b.gender);
    return true;
  }

  /* ---------- Tuổi hợp ---------- */
  function renderTuoiHop() {
    const loai = el("thLoai").value;
    const p1 = { year: Number(el("thYear1").value), gender: Number(el("thGender1").value), label: "người 1" };
    const p2 = { year: Number(el("thYear2").value), gender: Number(el("thGender2").value), label: "người 2" };
    if (!validYear(p1.year) || !validYear(p2.year)) { notify("Năm sinh chưa hợp lệ"); return; }
    if (loai === "vo_chong" && p1.gender === p2.gender) {
      el("thResult").innerHTML = `<section class="card lich-block"><p class="lich-empty">Phép so cung phi vợ chồng cần một nam, một nữ. Chọn "Làm ăn, hợp tác" để so hai người cùng giới.</p></section>`;
      return;
    }
    const r = V.xemTuoi(p1, p2, loai);
    const rows = r.items.map((x) => `<tr><td>${esc(x.ten)}</td><td>${esc(x.chiTiet)}</td><td>${esc(x.ket)}</td><td>${x.diem}/2</td></tr>`).join("");
    let cuoi = "";
    if (loai === "vo_chong") {
      const nu = p1.gender === -1 ? p1 : p2;
      const list = V.namCuoi(nu.year, thisLunarYear(), 6);
      cuoi = `<h3>Năm cưới cho cô dâu sinh năm ${nu.year}</h3>
        <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Năm</th><th>Tuổi mụ</th><th>Kim lâu</th><th>Tam tai</th></tr></thead><tbody>${list.map((x) => `<tr><td>${x.year} ${esc(x.canChi)}</td><td>${x.tuoi}</td><td>${x.kimLau.pham ? badge(false, x.kimLau.ten) : badge(true, "Không phạm")}</td><td>${x.tamTai.pham ? `Năm thứ ${x.tamTai.namThu}` : "—"}</td></tr>`).join("")}</tbody></table></div>`;
    }
    el("thResult").innerHTML = `
      <section class="card lich-block">
        <h2>${esc(V.canChiNam(p1.year))} (${p1.year}) và ${esc(V.canChiNam(p2.year))} (${p2.year}): ${esc(r.ket)}, ${r.thang10}/10</h2>
        <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Yếu tố</th><th>Hai tuổi</th><th>Kết quả</th><th>Điểm</th></tr></thead><tbody>${rows}</tbody></table></div>
        ${cuoi}
      </section>`;
  }

  function renderLamNha() {
    const by = Number(el("lnBirthYear").value), year = Number(el("lnYear").value);
    if (!validYear(by) || !validYear(year)) { notify("Năm chưa hợp lệ"); return; }
    const r = V.xemLamNha(by, year);
    const list = V.namLamNhaTot(by, year, 15);
    const tot = list.filter((x) => x.tot).map((x) => `${x.year} (${x.tuoi} tuổi)`);
    const muon = r.tot ? [] : V.muonTuoi(year);
    el("lnResult").innerHTML = `
      <section class="card lich-block">
        <h2>Gia chủ sinh năm ${by} ${esc(V.canChiNam(by))}, năm ${year} ${esc(r.canChi)}: ${r.tot ? "làm được" : "không nên tự đứng tên"}</h2>
        <dl class="lich-facts">
          <dt>Tuổi mụ</dt><dd>${r.tuoi}</dd>
          <dt>Kim lâu</dt><dd>${r.kimLau.pham ? esc(r.kimLau.ten) : "Không phạm"}</dd>
          <dt>Hoang ốc</dt><dd>${esc(r.hoangOc.ten)} (${r.hoangOc.tot ? "tốt" : "xấu"})</dd>
          <dt>Tam tai</dt><dd>${r.tamTai.pham ? `Phạm, năm thứ ${r.tamTai.namThu}` : "Không"}</dd>
          ${r.xungNam ? `<dt>Thái Tuế</dt><dd>Tuổi xung với năm ${esc(r.canChi)}, nên cân nhắc thêm</dd>` : ""}
          <dt>Năm đẹp trong 15 năm</dt><dd>${tot.length ? esc(tot.join(", ")) : "Không có năm nào không phạm"}</dd>
        </dl>
        ${muon.length ? `<h3>Mượn tuổi cho năm ${year}</h3><p>Người sinh các năm sau không phạm Kim lâu, Hoang ốc, Tam tai và không xung năm ${esc(r.canChi)}:</p>
          <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Năm sinh</th><th>Tuổi mụ</th><th>Hoang ốc</th></tr></thead><tbody>${muon.map((m) => `<tr><td>${m.birthYear} ${esc(m.canChi)}</td><td>${m.tuoi}</td><td>${esc(m.hoangOc)}</td></tr>`).join("")}</tbody></table></div>` : ""}
      </section>`;
  }

  /* ---------- Xông đất, năm sinh con ---------- */
  const mucDiem = (d) => (d >= 6 ? badge(true, String(d).replace(".", ",")) : `<span class="lich-badge ${d >= 4 ? "lich-binh" : "lich-xau"}">${String(d).replace(".", ",")}</span>`);
  const oSo = (items) => items.map((x) => `${esc(x.ten)}: ${esc(x.ket)}`).join("<br>");
  // Từ tháng Mười âm lịch trở đi thì mặc định xem cho Tết sắp tới.
  function namTetSapToi() { const d = new Date(), l = L.solarToLunar(d.getDate(), d.getMonth() + 1, d.getFullYear()); return l.year + (l.month >= 10 ? 1 : 0); }
  function renderXongDat() {
    const chu = Number(el("xdChuNha").value), year = Number(el("xdYear").value);
    if (!validYear(chu) || !validYear(year) || year <= chu) { notify("Năm chưa hợp lệ"); return; }
    const r = V.xongDat(chu, year), tet = L.lunarToSolar(1, 1, year, false);
    const rows = r.hop.slice(0, 12).map((x) => `<tr><td>${x.birthYear} ${esc(x.canChi)}</td><td>${x.tuoi}</td><td>${esc(x.menh)}</td><td>${mucDiem(x.thang10)}</td><td><small>${oSo(x.chu)}</small></td><td><small>${oSo(x.nam)}</small></td></tr>`).join("");
    el("xdResult").innerHTML = `
      <section class="card lich-block">
        <h2>Tuổi xông đất Tết ${esc(r.canChi)} ${year}, chủ nhà sinh năm ${chu} ${esc(V.canChiNam(chu))}</h2>
        ${tet ? `<p>Mùng Một Tết là ngày ${tet[0]}/${tet[1]}/${tet[2]}. Nên tránh tuổi ${esc(r.tranh.join(", "))} (xung với chủ nhà hoặc với năm mới).</p>` : ""}
        ${rows ? `<div class="vh-scroll"><table class="vh-table"><thead><tr><th>Năm sinh</th><th>Tuổi mụ</th><th>Mệnh</th><th>Điểm</th><th>Với chủ nhà</th><th>Với năm mới</th></tr></thead><tbody>${rows}</tbody></table></div>` : '<p class="lich-empty">Không có tuổi nào hợp cả hai bên; chọn người vui vẻ, nhà đang yên ấm là được.</p>'}
        <p class="lich-note">Điểm cộng mệnh nạp âm, thiên can, địa chi với chủ nhà và với năm mới, quy về thang 10. Tục lệ còn coi trọng người xởi lởi, nhà không có tang; mỗi nơi tính một khác.</p>
      </section>`;
  }
  function renderSinhCon() {
    const bo = Number(el("scBo").value), me = Number(el("scMe").value), tu = Number(el("scTu").value);
    if (![bo, me, tu].every(validYear)) { notify("Năm chưa hợp lệ"); return; }
    const rows = V.namSinhCon(bo, me, tu).map((x) => `<tr><td>${x.year} ${esc(x.canChi)}</td><td>${esc(x.menh)}</td><td>${mucDiem(x.thang10)}</td><td><small>${oSo(x.bo)}</small></td><td><small>${oSo(x.me)}</small></td></tr>`).join("");
    el("scResult").innerHTML = `
      <section class="card lich-block">
        <h2>Năm sinh con: bố ${bo} ${esc(V.canChiNam(bo))}, mẹ ${me} ${esc(V.canChiNam(me))}</h2>
        <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Năm âm lịch</th><th>Mệnh của con</th><th>Điểm</th><th>Với bố</th><th>Với mẹ</th></tr></thead><tbody>${rows}</tbody></table></div>
        <p class="lich-note">Năm tính theo âm lịch, bé sinh trước Tết thuộc năm trước. Đây chỉ là cách so tuổi theo tục lệ; sức khỏe của mẹ và lời khuyên của bác sĩ quan trọng hơn.</p>
      </section>`;
  }

  /* ---------- Ngũ hành ứng dụng ---------- */
  function renderNguHanh() {
    const nguon = el("nhNguon").value;
    let hanh = null, tieuDe = "", them = "";
    if (nguon === "dungthan") {
      const c = currentChart();
      const dm = c?.bazi?.day_master;
      if (!dm || !Array.isArray(dm.balancing_elements_preliminary) || !dm.balancing_elements_preliminary.length) {
        el("nhResult").innerHTML = `<section class="card lich-block"><p class="lich-empty">Hãy lập lá số trước ở tab "Tử Vi + Bát Tự" để lấy Dụng thần.</p></section>`;
        return;
      }
      const ds = dm.balancing_elements_preliminary;
      hanh = ds[0];
      const pct = c.bazi.element_balance?.percentages || {};
      tieuDe = `Dụng thần sơ bộ: ${ds.join(", ")} (nhật chủ ${dm.stem} ${dm.element}, ${dm.preliminary_strength})`;
      them = `<p>Tỉ lệ ngũ hành trong tứ trụ: ${esc(V.HANH.map((h) => `${h} ${String(pct[h] ?? "?").replace(".", ",")}%`).join(", "))}.</p>`;
      if (ds.length > 1) {
        const r2 = V.mauSoHop(ds[1]);
        them += `<p>Hành phụ ${esc(ds[1])}: màu ${esc(r2.mauBanMenh.join(", "))}; số ${esc(V.mauSoHop(ds[1]).soHop.slice(0, 2).join(", "))}.</p>`;
      }
    } else {
      const by = Number(el("nhBirthYear").value);
      if (!validYear(by)) { notify("Nhập năm sinh âm lịch"); return; }
      const m = V.napAm(by);
      hanh = m.hanh;
      tieuDe = `Sinh năm ${by} ${V.canChiNam(by)}: mệnh ${m.ten} (hành ${m.hanh})`;
    }
    const ms = V.mauSoHop(hanh);
    const ten = V.goiYTen(hanh);
    const dsAll = nguon === "dungthan" ? (currentChart()?.bazi?.day_master?.balancing_elements_preliminary || []) : [hanh];
    const tranhLaDungThan = dsAll.includes(ms.hanhKhac);
    const tenList = (arr) => arr.map((t) => `<button type="button" class="lich-badge lich-binh" title="${esc(t.nghia)}" data-nghia="${esc(`${t.ten} ${t.han}: ${t.nghia}`)}">${esc(t.ten)} ${esc(t.han)}</button>`).join(" ");
    const tenCheck = (el("nhTen").value || "").trim();
    let check = "";
    if (tenCheck) {
      const parts = V.phanHanhTen(tenCheck);
      check = `<h3>Tên "${esc(tenCheck)}"</h3><ul>${parts.map((p) => {
        if (!p.hanh) return `<li>${esc(p.chu)}: chưa có trong bảng chữ, cần tra nghĩa chữ Hán cụ thể</li>`;
        const q = V.quanHeHanh(p.hanh, hanh);
        const nx = p.hanh === hanh ? "cùng hành, hợp" : q === "sinh" ? `sinh ${hanh}, rất hợp` : q === "khac" ? `khắc ${hanh}, nên tránh` : q === "duocSinh" ? `được ${hanh} sinh, làm hao hành chính` : `bị ${hanh} khắc, bình thường`;
        return `<li>${esc(p.chu)} (${esc(p.han)}, ${esc(p.nghia)}): hành ${esc(p.hanh)}, ${esc(nx)}</li>`;
      }).join("")}</ul><p class="lich-note">Họ thường không tính. Bảng chữ chỉ gồm những chữ có nghĩa gắn rõ với một hành.</p>`;
    }
    el("nhResult").innerHTML = `
      <section class="card lich-block">
        <h2>${esc(tieuDe)}</h2>
        ${them}
        <dl class="lich-facts">
          <dt>Màu hợp</dt><dd>${esc(ms.mauBanMenh.join(", "))} (hành ${esc(hanh)}); ${esc(ms.mauTuongSinh.join(", "))} (hành ${esc(ms.hanhSinh)} sinh ${esc(hanh)})</dd>
          <dt>Màu nên tránh</dt><dd>${tranhLaDungThan ? `Không cần tránh hẳn: hành ${esc(ms.hanhKhac)} khắc ${esc(hanh)} nhưng cũng là Dụng thần phụ, nên dùng vừa phải` : `${esc(ms.mauNenTranh.join(", "))} (hành ${esc(ms.hanhKhac)} khắc ${esc(hanh)})`}</dd>
          <dt>Số hợp</dt><dd>${esc(ms.soHop.join(", "))}</dd>
          <dt>Số nên tránh</dt><dd>${tranhLaDungThan ? "Không cần tránh hẳn" : esc(ms.soNenTranh.join(", "))}</dd>
        </dl>
        <h3>Tên gợi ý hành ${esc(hanh)}</h3><p>${tenList(ten.cungHanh)}</p>
        <h3>Tên hành ${esc(ten.hanhSinh)} (sinh ${esc(hanh)})</h3><p>${tenList(ten.tenHanhSinh)}</p>
        <p class="lich-note">${tranhLaDungThan ? "" : `Nên tránh tên mang hành ${esc(ten.hanhNenTranh)}. `}Bấm vào tên để xem nghĩa.</p>
        ${check}
      </section>`;
  }

  /* ---------- Khởi tạo ---------- */
  // Ô người dùng đã tự sửa thì giữ nguyên; ô chưa sửa lấy theo thông tin sinh ở khung bên trái.
  const edited = new Set();
  const setIfFree = (id, value) => { if (!edited.has(id) && el(id)) el(id).value = String(value); };
  function prefill() {
    const b = birthFromForm();
    const ly = thisLunarYear();
    setIfFree("vhYear", Number(el("annualYear")?.value) || ly);
    setIfFree("lnYear", ly);
    setIfFree("xdYear", namTetSapToi()); setIfFree("scTu", namTetSapToi());
    if (b) {
      setIfFree("vhBirthYear", b.lunarYear); setIfFree("vhGender", b.gender);
      setIfFree("thYear1", b.lunarYear); setIfFree("thGender1", b.gender); setIfFree("thGender2", -b.gender);
      setIfFree("lnBirthYear", b.lunarYear);
      setIfFree("xdChuNha", b.lunarYear); setIfFree(b.gender === -1 ? "scMe" : "scBo", b.lunarYear);
      setIfFree("nhBirthYear", b.lunarYear);
    }
  }

  // Mở tab Vận hạn mà đã biết ngày sinh thì tính luôn; người dùng tự nhập, tự bấm rồi thì giữ kết quả của họ.
  let daTinh = "";
  function tuTinh() {
    prefill();
    const by = Number(el("vhBirthYear").value), g = Number(el("vhGender").value), y = Number(el("vhYear").value), k = `${by}|${g}|${y}`;
    if (!el("tab-vanhan").classList.contains("active") || !birthFromForm() || !validYear(by) || !validYear(y) || y < by || k === daTinh) return;
    daTinh = k;
    renderVanHan(by, g, y);
  }

  function init() {
    if (!el("vhForm")) return;
    el("vhForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const by = Number(el("vhBirthYear").value), y = Number(el("vhYear").value);
      if (!validYear(by) || !validYear(y)) { notify("Năm chưa hợp lệ"); return; }
      if (y < by) { notify("Năm xem phải từ năm sinh trở đi"); return; }
      daTinh = `${by}|${Number(el("vhGender").value)}|${y}`;
      renderVanHan(by, Number(el("vhGender").value), y);
    });
    el("vhFromBirth").addEventListener("click", () => {
      ["vhBirthYear", "vhGender"].forEach((id) => edited.delete(id));
      if (fillVanHanFromBirth(false)) el("vhForm").requestSubmit();
    });
    el("thForm").addEventListener("submit", (e) => { e.preventDefault(); renderTuoiHop(); });
    el("lnForm").addEventListener("submit", (e) => { e.preventDefault(); renderLamNha(); });
    el("xdForm")?.addEventListener("submit", (e) => { e.preventDefault(); renderXongDat(); });
    el("scForm")?.addEventListener("submit", (e) => { e.preventDefault(); renderSinhCon(); });
    el("nhForm").addEventListener("submit", (e) => { e.preventDefault(); renderNguHanh(); });
    ["vhYear", "vhBirthYear", "vhGender", "thYear1", "thGender1", "thGender2", "lnYear", "lnBirthYear", "nhBirthYear", "xdChuNha", "xdYear", "scBo", "scMe", "scTu"].forEach((id) => {
      el(id)?.addEventListener("input", () => edited.add(id));
      el(id)?.addEventListener("change", (e) => { if (e.isTrusted) edited.add(id); });
    });
    document.querySelectorAll('.tab-button[data-tab="vanhan"], .tab-button[data-tab="tuoihop"]').forEach((btn) => {
      btn.addEventListener("click", tuTinh);
    });
    tuTinh();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.VanHanUI = { renderVanHan, renderTuoiHop, renderLamNha, renderXongDat, renderSinhCon, renderNguHanh };
})();
