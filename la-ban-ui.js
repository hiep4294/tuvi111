/* Tab "La bàn": đọc cảm biến từ của máy, xoay đĩa, xem hướng theo tuổi gia chủ. Phép tính ở la-ban.js, các mặt đĩa ở la-ban-mat.js.
 * Cảm biến chỉ chạy khi tab này đang mở và trang đang hiện. Máy không có cảm biến thì kéo đĩa hoặc nhập số độ. */
(function () {
  "use strict";
  const B = window.LaBan, L = window.LichNgayTot, M = window.LaBanMat, H = window.HuyenKhong, T = window.ThienVan;
  const el = (id) => document.getElementById(id);
  const tab = el("tab-laban");
  if (!B || !L || !M || !H || !T || !tab) return;
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const bao = (chu) => (typeof window.toast === "function" ? window.toast(chu) : null);
  const ghi = (id, chu) => { const o = el(id); if (o.textContent !== chu) o.textContent = chu; }; // chỉ ghi khi chữ đổi, đỡ vẽ lại trang
  const RAD = Math.PI / 180, KHOA_LUU = "tuvi.laban", CHO_TIN_HIEU = 4000;
  const dia = el("lbDia"), xoay = el("lbXoay"), yen = el("lbYen"), khungMat = tab.querySelector(".lb-mat");

  /* ---------- Trạng thái ---------- */
  let huong = 0; // độ đang hiện, theo Bắc từ
  let coSo = false; // đã có số đo thật, hoặc người dùng tự xoay, tự nhập
  let khoa = "", khoaXau = false; // khác rỗng: số đang đứng yên, và vì sao
  let tuoi = null, tuSua = false; // tuSua: người dùng đã tự sửa ô tuổi
  let tuyChon = { chuHan: true, phanKim: false, ba3d: false, lup: false, mat: "battrach", mau: "nga", nghieng: 48 };
  try {
    const o = JSON.parse(localStorage.getItem(KHOA_LUU) || "{}");
    for (const k of Object.keys(tuyChon)) if (typeof o?.[k] === typeof tuyChon[k]) tuyChon[k] = o[k];
  } catch (_) { /* chưa lưu, hoặc chuỗi lưu hỏng: dùng mặc định */ }
  tuyChon.nghieng = Math.max(15, Math.min(65, tuyChon.nghieng));
  const luu = () => { try { localStorage.setItem(KHOA_LUU, JSON.stringify(tuyChon)); } catch (_) { /* hết chỗ hoặc bị chặn: chỉ không nhớ cho lần sau */ } };
  let mat = M.timMat(tuyChon.mat), noi = T.noi(el("gioThatTinh")?.value || "Hà Nội");
  const nay = new Date(), hopNam = (o, macDinh) => { const n = Number(o.value); return Number.isInteger(n) && n >= 1600 && n <= 2600 ? n : macDinh; };
  const NAM_NAY = H.namThangTiet(nay.getDate(), nay.getMonth() + 1, nay.getFullYear()).nam;
  /** Mọi thứ một mặt la bàn cần để vẽ và viết kết luận. */
  const boiCanh = (h, s) => ({ h, s, tuoi, chuHan: tuyChon.chuHan, phanKim: tuyChon.phanKim, van: Number(el("lbVan").value) || H.vanCuaNam(NAM_NAY), nam: hopNam(el("lbNamXem"), NAM_NAY), noi, ms: Date.now() });

  /* ---------- Cảm biến ---------- */
  // tat | cho (chờ số đầu tiên) | canphep (phải chạm mới hỏi được quyền) | dangdo | tuchoi | khongco
  let tinhTrang = "tat", henGio = 0, ngungNguon = null, soCuoi = null, boLoc = new B.BoLoc(), lanBat = 0;
  const dangDo = () => tinhTrang === "dangdo" && !khoa;
  // Chrome trên máy tính cũng đòi hỏi quyền dù không có cảm biến, nên dùng chuột thì xoay tay được ngay; điện thoại thì để ngón tay cuộn trang.
  const coChuot = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
  const tuXoay = () => tinhTrang === "khongco" || (tinhTrang === "canphep" && coChuot) || tinhTrang === "tuchoi" || (tinhTrang === "cho" && coSo);

  function datTinhTrang(t) {
    if (t === tinhTrang) return;
    tinhTrang = t;
    if (t === "khongco" || t === "tuchoi") coSo = true;
    ve();
  }
  function nhanSo(e) {
    const ios = e.webkitCompassHeading, saiSoIos = e.webkitCompassAccuracy ?? -1;
    let h = 0, ngang = e.gamma || 0, doc = e.beta || 0;
    if (typeof ios === "number") h = ios;
    else if (e.absolute && e.alpha !== null) h = B.huongTuEuler(e.alpha, doc, ngang);
    else return;
    clearTimeout(henGio);
    // Cảm biến tính theo đỉnh máy; màn hình xoay ngang thì đỉnh màn hình là cạnh khác của máy.
    const goc = screen.orientation?.angle ?? window.orientation ?? 0;
    if (goc) {
      const sin = Math.sin(goc * RAD), cos = Math.cos(goc * RAD);
      h += goc;
      [ngang, doc] = [ngang * cos + doc * sin, doc * cos - ngang * sin];
    }
    soCuoi = {
      huong: boLoc.cap(h, performance.now()), nghieng: Math.hypot(ngang, doc), ngang, doc,
      saiSo: typeof ios === "number" && saiSoIos >= 0 ? saiSoIos : null, // chỉ iPhone báo sai số
      canHieuChuan: typeof ios === "number" && (saiSoIos < 0 || saiSoIos > 25),
    };
    if (!khoa) { huong = soCuoi.huong; coSo = true; }
    datTinhTrang("dangdo");
    if (!khoa) xinVe();
  }
  /** Safari và Chrome mới chỉ cho hỏi quyền từ một lần chạm, nên lần gọi tự động có thể dừng ở "canphep" để hiện nút bật. */
  async function batCamBien() {
    if (tinhTrang === "dangdo" || tinhTrang === "cho") return;
    const lan = ++lanBat;
    boLoc = new B.BoLoc();
    datTinhTrang("cho");
    const Lop = window.DeviceOrientationEvent;
    if (!Lop || !window.isSecureContext) return datTinhTrang("khongco");
    if (Lop.requestPermission) {
      const kq = await Lop.requestPermission(true).catch(() => null);
      if (lan !== lanBat) return; // đã rời tab trong lúc chờ trả lời
      if (kq !== "granted") return datTinhTrang(kq === "denied" ? "tuchoi" : "canphep");
    }
    const ten = "ondeviceorientationabsolute" in window ? "deviceorientationabsolute" : "deviceorientation";
    window.addEventListener(ten, nhanSo);
    ngungNguon = () => window.removeEventListener(ten, nhanSo);
    henGio = setTimeout(() => { tatCamBien(); datTinhTrang("khongco"); }, CHO_TIN_HIEU);
  }
  function tatCamBien() {
    lanBat++;
    clearTimeout(henGio);
    ngungNguon?.();
    ngungNguon = null;
    soCuoi = null;
    tinhTrang = "tat";
  }

  /* Giữ màn hình sáng khi đang đo: máy đặt phẳng thì không ai chạm, màn hình tắt là cảm biến ngừng theo. */
  let khoaSang = null, muonSang = false;
  async function giuSang(bat) {
    if (bat === muonSang || !navigator.wakeLock) return;
    muonSang = bat;
    if (!bat) { khoaSang?.release().catch(() => {}); khoaSang = null; return; }
    try {
      const k = await navigator.wakeLock.request("screen");
      if (!muonSang) { k.release().catch(() => {}); return; }
      khoaSang = k;
      k.addEventListener("release", () => { if (khoaSang === k) { khoaSang = null; muonSang = false; } });
    } catch (_) { muonSang = false; } // máy đang tiết kiệm pin: vẫn đo được, màn hình tự tắt như thường
  }

  /* ---------- Đĩa ---------- */
  const n1 = (x) => Number(x.toFixed(1));
  let khoaDia = null;
  /** Dựng lại đĩa khi mặt, tuổi, năm… đổi. Chỉ xoay thì không dựng lại. */
  function veDia(bc = boiCanh(huong, B.phanTich(huong, tuoi))) {
    const k = `${mat.ma}|${tuyChon.chuHan}|${mat.khoa(bc)}`;
    if (k === khoaDia) return;
    khoaDia = k;
    xoay.innerHTML = M.dungDia(mat, bc);
  }
  yen.innerHTML = '<path class="lb-moc" d="M0-458L-20-508H20Z"/><path class="lb-moctoa" d="M0 468L-12 502H12Z"/><circle class="lb-vongbot" r="28"/><circle class="lb-bot" r="17"/>';
  const bot = yen.querySelector(".lb-bot");

  /* ---------- Chữ ---------- */
  /** Điều làm số đo kém tin cậy: [câu nhắc khi đang đo, cách gọi ngắn khi đã khóa]. */
  function vanDe(s) {
    if (s.nghieng > 25) return ["Đặt máy nằm phẳng để đo đúng", `máy nghiêng ${Math.round(s.nghieng)}°`];
    if (s.canHieuChuan) return ["Cảm biến lệch. Cầm máy vẽ số 8 vài vòng để hiệu chuẩn.", "cảm biến chưa hiệu chuẩn"];
    return null;
  }
  // Nửa sơn là 7,5°: sai số lớn hơn thì kết quả có thể rơi sang sơn bên cạnh.
  const taSaiSo = (s) => (s?.saiSo == null ? "" : `, sai số ±${Math.round(s.saiSo)}°${s.saiSo > 7.5 ? ": có thể lệch 1 sơn" : ""}`);
  function cauNhac() {
    if (khoa) return [khoa, khoaXau];
    switch (tinhTrang) {
      case "dangdo": { const loi = soCuoi && vanDe(soCuoi); return loi ? [loi[0], true] : [`Chĩa đỉnh máy ra phía trước nhà${taSaiSo(soCuoi)}`, false]; }
      case "canphep": return [coChuot ? "Kéo đĩa để xoay hoặc nhập số độ. Máy có cảm biến thì bấm “Bật la bàn”." : "Chạm “Bật la bàn” rồi chọn Cho phép.", false];
      case "tuchoi": return ["ondeviceorientationabsolute" in window
        ? "Trình duyệt đang chặn cảm biến. Vào cài đặt trang web, cho phép cảm biến chuyển động rồi tải lại."
        : "Chưa có quyền đọc cảm biến. Đóng hẳn trang, mở lại rồi chọn Cho phép.", true];
      case "khongco": return [window.isSecureContext ? "Máy này không có cảm biến la bàn: kéo đĩa để xoay, hoặc nhập số độ." : "Trang phải mở bằng https thì mới đọc được cảm biến.", false];
      default: return [coSo ? "Đang tìm cảm biến. Có thể kéo đĩa hoặc nhập số độ." : "Đang tìm cảm biến la bàn…", false];
    }
  }

  let choVe = false;
  function xinVe() {
    if (choVe || !dangMo()) return;
    choVe = true;
    requestAnimationFrame(() => { choVe = false; ve(); });
  }
  let khoaChiTiet = null, khoaKet = null;
  function ve() {
    const song = dangDo();
    if (soCuoi && song) {
      const keo = (g) => Math.max(-1, Math.min(1, g / 20)) * 62;
      bot.setAttribute("transform", `translate(${n1(-keo(soCuoi.ngang))},${n1(-keo(soCuoi.doc))})`);
    }
    yen.classList.toggle("lb-cobot", tinhTrang === "dangdo");
    dia.classList.toggle("lb-xoaytay", tuXoay() && !khoa);
    const nutBat = el("lbBat"), goc = tuXoay() || coSo; // đã xoay tay hoặc có số thì nút ra khỏi đĩa, khỏi che tinh bàn
    nutBat.hidden = tinhTrang !== "canphep" || Boolean(khoa);
    if (nutBat.classList.toggle("lb-batnho", goc) !== (nutBat.parentNode !== dia)) goc ? dia.before(nutBat) : dia.append(nutBat);
    el("lbKhoa").hidden = tinhTrang !== "dangdo" && !khoa;
    ghi("lbKhoa", khoa ? "Đo tiếp" : "Khóa số đo");
    const [nhac, xau] = cauNhac();
    ghi("lbNhac", nhac);
    el("lbNhac").classList.toggle("lb-xau", xau);
    for (const id of ["lbChep", "lbHuyenKhong", "lbIn"]) el(id).disabled = !coSo;
    if (!coSo) {
      ghi("lbDo", "–"); ghi("lbHuong", ""); ghi("lbToa", "");
      khoaChiTiet = khoaKet = null;
      el("lbMatTin").hidden = true;
      el("lbKet").className = "lb-ket";
      el("lbKet").innerHTML = "<span>Chưa có số đo.</span>";
      el("lbChiTiet").innerHTML = "";
      return;
    }
    // Đang đo thì số lẻ nhảy liên tục nên chỉ hiện số tròn; đứng yên thì mọi chỗ dùng chung số đã làm tròn 0,1°.
    const h = song ? huong : B.lamTron(huong), s = B.phanTich(h, tuoi), bc = boiCanh(h, s);
    veDia(bc);
    xoay.style.transform = `rotate(${n1(-h)}deg)`;
    ghi("lbDo", song ? `${Math.round(h) % 360}°` : B.doChu(h));
    ghi("lbHuong", s.sonHuong.cung.huong);
    ghi("lbToa", B.taToaHuong(s));
    dia.setAttribute("aria-valuenow", String(Math.round(h) % 360)); dia.setAttribute("aria-valuetext", `${Math.round(h) % 360} độ, ${s.sonHuong.cung.huong}, sơn ${s.sonHuong.ten}`);
    const son = `${song}|${song ? `${s.sonHuong.i}${s.tuyen.loai}` : h}|${tuoi?.nam}|${tuoi?.gioi}|${khoaDia}`;
    // Mặt khác Bát trạch ghi cả số độ trong câu kết luận, nên đang đo thì viết lại theo từng độ.
    if (mat.ket && `${son}|${Math.round(h)}` !== khoaKet) { khoaKet = `${son}|${Math.round(h)}`; veKetMat(mat.ket(bc)); }
    if (son === khoaChiTiet) return;
    khoaChiTiet = son;
    if (!mat.ket) veKet(s);
    el("lbMatTin").hidden = !mat.tin;
    if (mat.tin) el("lbMatTin").innerHTML = mat.tin(bc);
    el("lbChiTiet").innerHTML = song ? '<p class="lich-note">Bấm “Khóa số đo” để giữ số này, xem chi tiết và dùng cho tab Huyền không.</p>' : chiTiet(s);
  }
  const taTuoi = (t) => `${t.gioi === 1 ? "nam" : "nữ"} ${t.tenNam} ${t.nam}, mệnh ${t.menh.ten}`;
  function veKet(s) {
    const t = s.theoTuoi, y = B.luuY(s).slice(0, 2).join(". ");
    el("lbKet").className = `lb-ket${t ? (t.duNien.tot ? " huong-tot" : " huong-xau") : ""}`;
    el("lbKet").innerHTML = (t
      ? `<strong>${esc(t.duNien.ten)}</strong><span>${esc(t.duNien.y)}</span><small>Xem theo ${esc(taTuoi(tuoi))}.</small>`
      : "<strong>Chưa có tuổi</strong><span>Nhập năm sinh gia chủ để biết hướng này tốt hay xấu.</span>") + (y ? `<small class="lb-xau">${esc(y)}.</small>` : "");
  }
  function veKetMat(k) {
    el("lbKet").className = `lb-ket${k.tot === true ? " huong-tot" : k.tot === false ? " huong-xau" : ""}`;
    el("lbKet").innerHTML = `<strong>${esc(k.ten)}</strong><span>${esc(k.y)}</span>${k.nho ? `<small>${esc(k.nho)}</small>` : ""}`;
  }
  function chiTiet(s) {
    const t = s.theoTuoi, dong = (ten, chinh, phu) => `<dt>${ten}</dt><dd><b>${chinh}</b> ${phu}</dd>`;
    const viTri = {
      chinh: `cách giữa sơn ${B.soVN(s.tuyen.lech)}°, khí thuần.`, kiem: "vẫn dùng được.",
      tieu: `sát ranh giới hai sơn ${s.sonHuong.ten} và ${s.tuyen.ke.ten}, nên tránh.`, dai: `sát ranh giới hai cung ${s.sonHuong.cung.ten} và ${s.tuyen.ke.cung.ten}, nên tránh nhất.`,
    }[s.tuyen.loai];
    const hoa = (c) => c[0].toUpperCase() + c.slice(1);
    const son = (d, x) => { const q = tuoi && B.hanhVoiMenh(x.hanh, tuoi.napAm.hanh); return [`${B.doChu(d)}, sơn ${esc(x.ten)}`, `Cung ${x.cung.ten} (${x.cung.huong}). Sơn hành ${x.hanh}${q ? `, ${q.giai}: ${q.tot ? "hợp mệnh" : "không hợp mệnh"}` : ""}.`]; };
    const dau = (ten, x, ds) => `<dt>${ten}</dt><dd>${ds.length ? ds.map((d) => `<span class="lich-badge ${d.tot ? "lich-tot" : "lich-xau"}">${d.ten}</span>`).join(" ") + ` ${ds.map((d) => d.giai).join(". ")}.` : `${x.ten} không hợp cũng không kỵ tuổi này.`}</dd>`;
    const pk = s.phanKim;
    return `<h2>${esc(B.taToaHuong(s))}</h2><dl class="lich-facts">` + dong("Hướng", ...son(s.do, s.sonHuong)) + dong("Tọa", ...son(s.doToa, s.sonToa)) +
      dong("Vị trí trong sơn", `${hoa(B.taTuyen(s.tuyen))}:`, viTri) +
      (t ? `<dt>Bát trạch</dt><dd><span class="lich-badge ${t.duNien.tot ? "lich-tot" : "lich-xau"}">${esc(t.duNien.ten)}</span> ${esc(t.duNien.y)}</dd>` +
        dau("Sơn hướng với tuổi", s.sonHuong, t.dauHuong) + dau("Sơn tọa với tuổi", s.sonToa, t.dauToa) +
        dong("Nhà với người", t.cungNhom ? "Cùng nhóm:" : "Khác nhóm:", `nhà tọa ${s.sonToa.ten} là trạch ${s.sonToa.cung.ten} (${s.sonToa.cung.nhom}), người mệnh ${tuoi.menh.ten} (${tuoi.nhom}).`) : "") +
      dong("Phân kim tọa", `${pk.ten}, ${pk.napAm}:`, `${pk.loai}, ${pk.vuong ? "dùng được" : "không dùng"}.${t ? ` ${hoa(t.phanKim.giai)}: ${t.phanKim.tot ? "tốt" : "xấu"}.` : ""}`) + "</dl>";
  }

  /* ---------- Tuổi ---------- */
  function docTuoi() {
    const nam = Number(el("lbNam").value), ok = el("lbNam").value.trim() !== "" && Number.isInteger(nam) && nam >= 1600 && nam <= 2600;
    tuoi = ok ? B.tuoi(nam, Number(el("lbGioi").value)) : null;
    const b = tuSua ? null : window.LichUI?.thongTinSinh?.();
    const khac = tuoi && b && b.lunarYear === nam && b.namLapXuan !== nam ? B.tuoi(b.namLapXuan, tuoi.gioi) : null;
    ghi("lbTuoiGhiChu", khac && khac.menh.ten !== tuoi.menh.ten ? `Ngày sinh nằm giữa Tết và Lập xuân. Nếu tính năm theo Lập xuân thì là tuổi ${khac.tenNam}, mệnh ${khac.menh.ten}.` : "");
    veDia();
    ve();
  }
  function layNamSinh() {
    const b = tuSua ? null : window.LichUI?.thongTinSinh?.();
    if (b) { el("lbNam").value = b.lunarYear; el("lbGioi").value = String(b.gender); }
    docTuoi();
  }
  function veNguoi() {
    const chon = el("lbNguoi"), giu = chon.value;
    chon.innerHTML = '<option value="">— Không chọn —</option>' + (window.GiaPha?.list?.() || []).filter((p) => p.lunarBirthYear)
      .map((p) => `<option value="${esc(p.id)}">${esc(p.name)} (${p.lunarBirthYear})</option>`).join("");
    if ([...chon.options].some((o) => o.value === giu)) chon.value = giu;
  }
  function xemCho(nguoi) {
    tuSua = true;
    el("lbNam").value = nguoi.lunarBirthYear;
    el("lbGioi").value = String(nguoi.gender);
    docTuoi();
  }

  /* ---------- Thao tác ---------- */
  function datKhoa(cau, xau = false) { khoa = cau; khoaXau = xau; huong = B.lamTron(huong); }
  function khoaSoDo() {
    const loi = soCuoi && vanDe(soCuoi);
    // Ghi lại luôn vấn đề lúc khóa, để không tưởng một số đo nhiễu là số tốt.
    if (loi) datKhoa(`Đã khóa, nhưng ${loi[1]}: nên đo lại.`, true);
    else datKhoa(`Đã khóa số đo${taSaiSo(soCuoi)}.`);
  }
  el("lbKhoa").addEventListener("click", () => {
    if (khoa) { khoa = ""; if (tinhTrang === "canphep") coSo = false; } else khoaSoDo();
    ve();
  });
  el("lbBat").addEventListener("click", () => { batCamBien(); });
  el("lbNhapForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const o = el("lbNhap"), d = B.docDo(o.value);
    ghi("lbNhapLoi", d === null ? "Nhập một số từ 0 đến 360, ví dụ 184,1." : "");
    o.setAttribute("aria-invalid", String(d === null));
    if (d === null) { o.focus(); return; }
    huong = d; coSo = true;
    // Máy không có cảm biến thì không có số nào đè lên, khỏi cần khóa.
    if (tuXoay()) huong = B.lamTron(d); else datKhoa("Đang giữ số nhập tay.");
    o.blur();
    ve();
  });
  // Kéo đĩa bằng tay khi không có cảm biến.
  let gocTruoc = 0;
  // Đĩa nghiêng thì chiều dọc trên màn hình bị ép lại; đĩa phóng to thì tâm nằm dưới khung. Tính bù để đĩa bám đúng ngón tay.
  const gocCham = (e) => {
    const o = dia.getBoundingClientRect(), tam = tuyChon.lup ? 1.33 : 0.5, ep = tuyChon.ba3d && !tuyChon.lup ? Math.cos(tuyChon.nghieng * RAD) : 1;
    return Math.atan2(e.clientX - o.left - o.width / 2, (o.top + o.height * tam - e.clientY) / ep) / RAD;
  };
  dia.addEventListener("pointerdown", (e) => {
    if (!dia.classList.contains("lb-xoaytay") || e.target.closest("button")) return;
    dia.setPointerCapture(e.pointerId);
    gocTruoc = gocCham(e);
  });
  dia.addEventListener("pointermove", (e) => {
    if (!dia.hasPointerCapture(e.pointerId)) return;
    const nay = gocCham(e);
    huong = B.chuanGoc(huong - (nay - gocTruoc)); coSo = true;
    gocTruoc = nay;
    xinVe();
  });
  dia.addEventListener("pointerup", () => { if (tuXoay()) { huong = B.lamTron(huong); ve(); } });
  dia.addEventListener("keydown", (e) => {
    const b = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 15, PageDown: -15 }[e.key];
    if (!b || !dia.classList.contains("lb-xoaytay")) return;
    e.preventDefault();
    huong = B.lamTron(huong + (e.shiftKey ? b / 10 : b)); coSo = true;
    ve();
  });

  /* ---------- Chọn mặt, màu, cách nhìn ---------- */
  const SAC = { nga: "#fff8ea", den: "#14100a", ngoc: "#0e3a32", dong: "#d8b06a", dem: "#5c0f08" };
  el("lbChon").innerHTML = M.MAT.map((m) => `<button type="button" data-mat="${m.ma}" title="${esc(m.mota)}">${esc(m.ten)}</button>`).join("");
  el("lbMau").innerHTML = M.MAU.map(([ma, ten]) => `<button type="button" data-mau="${ma}" aria-label="Màu ${esc(ten.toLowerCase())}" title="${esc(ten)}"><i style="--m:${SAC[ma]}"></i></button>`).join("");
  function apTuyChon() {
    const nut = (o, khoaNut, gia) => o.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset[khoaNut] === gia)));
    nut(el("lbChon"), "mat", mat.ma); nut(el("lbMau"), "mau", tuyChon.mau);
    ghi("lbMoTa", mat.mota);
    dia.dataset.mau = tuyChon.mau;
    const nghieng = tuyChon.ba3d && !tuyChon.lup;
    khungMat.classList.toggle("lb-3d", nghieng); dia.classList.toggle("lb-lup", tuyChon.lup);
    dia.style.setProperty("--lb-ng", `${tuyChon.nghieng}deg`); el("lbNg").value = String(tuyChon.nghieng);
    el("lb3D").setAttribute("aria-pressed", String(nghieng)); el("lbLup").setAttribute("aria-pressed", String(tuyChon.lup));
    el("lbNgO").hidden = !nghieng;
    el("lbMatForm").hidden = !mat.o.length;
    el("lbMatForm").querySelectorAll("[data-o]").forEach((o) => { o.hidden = !mat.o.includes(o.dataset.o); });
    for (const id of ["lbPhanKimO"]) el(id).hidden = mat.ma !== "battrach";
  }
  function doiTuyChon(them) { tuyChon = { ...tuyChon, ...them }; mat = M.timMat(tuyChon.mat); luu(); apTuyChon(); veDia(); ve(); }
  el("lbChon").addEventListener("click", (e) => { const b = e.target.closest("[data-mat]"); if (b) doiTuyChon({ mat: b.dataset.mat }); });
  el("lbMau").addEventListener("click", (e) => { const b = e.target.closest("[data-mau]"); if (b) doiTuyChon({ mau: b.dataset.mau }); });
  el("lb3D").addEventListener("click", () => doiTuyChon({ ba3d: !tuyChon.ba3d || tuyChon.lup, lup: false }));
  el("lbLup").addEventListener("click", () => doiTuyChon({ lup: !tuyChon.lup }));
  el("lbNg").addEventListener("input", () => doiTuyChon({ nghieng: Number(el("lbNg").value) }));
  function toanManHinh(bat) {
    khungMat.classList.toggle("lb-toan", bat); document.body.classList.toggle("lb-khoacuon", bat);
    khungMat.scrollTop = 0;
    el("lbToan").setAttribute("aria-pressed", String(bat)); ghi("lbToan", bat ? "Thu nhỏ" : "Toàn màn hình");
  }
  el("lbToan").addEventListener("click", () => toanManHinh(!khungMat.classList.contains("lb-toan")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && khungMat.classList.contains("lb-toan")) toanManHinh(false); });
  el("lbVan").innerHTML = Array.from({ length: 9 }, (_, i) => { const v = H.namCuaVan(i + 1); return `<option value="${i + 1}">Vận ${i + 1} (${v.tu}–${v.den})</option>`; }).join("");
  el("lbVan").value = String(H.vanCuaNam(NAM_NAY)); el("lbNamXem").value = String(NAM_NAY);
  el("lbNoi").innerHTML = T.NOI.map((x) => `<option>${esc(x.ten)}</option>`).join(""); el("lbNoi").value = noi.ten;
  el("lbMatForm").addEventListener("submit", (e) => e.preventDefault());
  el("lbMatForm").addEventListener("input", () => { noi = T.noi(el("lbNoi").value); khoaChiTiet = khoaKet = null; veDia(); ve(); });

  async function chep(chuoi) {
    try { await navigator.clipboard.writeText(chuoi); return true; } catch (_) { /* trình duyệt cũ hoặc chặn: chọn chữ rồi chép */ }
    const o = document.createElement("textarea");
    o.value = chuoi; o.readOnly = true; o.style.cssText = "position:fixed;opacity:0";
    document.body.append(o);
    o.select();
    const duoc = document.execCommand("copy");
    o.remove();
    return duoc;
  }
  const soDo = () => B.phanTich(B.lamTron(huong), tuoi);
  el("lbChep").addEventListener("click", async () => {
    if (dangDo()) { khoaSoDo(); ve(); } // chép số đang nhảy thì giữ lại đúng số vừa chép
    bao(await chep(B.banChu(soDo(), tuoi, new Date())) ? "Đã chép số đo" : "Trình duyệt không cho chép");
  });
  el("lbIn").addEventListener("click", () => {
    if (dangDo()) { khoaSoDo(); ve(); }
    (window.inTrang || window.print)();
  });
  el("lbHuyenKhong").addEventListener("click", () => {
    if (dangDo()) { khoaSoDo(); ve(); }
    const d = String(B.lamTron(huong));
    window.TabLazy.mo("huyenkhong").then(() => { el("hkDo").value = d; window.TienIch3UI?.renderHuyenKhong(); }).catch(() => bao("Chưa tải được tab Huyền không"));
  });
  el("lbHuongHop").addEventListener("click", () => {
    if (!tuoi) { el("lbNam").focus(); return; }
    window.LichUI?.showHuongFor?.({ lunarBirthYear: tuoi.nam, gender: tuoi.gioi });
    el("tab-huong")?.scrollIntoView({ block: "start" });
  });

  el("lbForm").addEventListener("submit", (e) => e.preventDefault());
  for (const id of ["lbNam", "lbGioi"]) el(id).addEventListener("input", () => { tuSua = true; el("lbNguoi").value = ""; docTuoi(); });
  el("lbTuSinh").addEventListener("click", () => {
    if (!window.LichUI?.thongTinSinh?.()) { bao("Chưa có ngày sinh ở phần Thông tin sinh."); return; }
    tuSua = false; el("lbNguoi").value = "";
    layNamSinh();
  });
  el("lbNguoi").addEventListener("change", () => {
    const p = (window.GiaPha?.list?.() || []).find((x) => x.id === el("lbNguoi").value);
    if (p) xemCho(p);
  });
  for (const [id, k] of [["lbHan", "chuHan"], ["lbPhanKim", "phanKim"]]) {
    el(id).checked = tuyChon[k];
    el(id).addEventListener("change", () => {
      doiTuyChon({ [k]: el(id).checked });
    });
  }
  document.addEventListener("giapha:changed", veNguoi);

  /* ---------- Mở, đóng tab ---------- */
  const dangMo = () => tab.classList.contains("active") && !document.hidden;
  let daMo = false, nhipPhut = 0;
  function capNhat() {
    const mo = dangMo();
    if (mo === daMo) return;
    daMo = mo;
    giuSang(mo);
    if (!tab.classList.contains("active")) toanManHinh(false);
    clearInterval(nhipPhut);
    if (!mo) { tatCamBien(); return; }
    nhipPhut = setInterval(() => { if (mat.ma === "mattroi") { khoaChiTiet = khoaKet = null; xinVe(); } }, 60000); // mặt trời đi 1° mỗi 4 phút
    layNamSinh();
    // Máy tính thường không có cảm biến: cho xoay tay ngay, khỏi chờ.
    if (!coSo && !window.matchMedia?.("(pointer: coarse)").matches) coSo = true;
    batCamBien();
    ve();
  }
  veNguoi();
  apTuyChon();
  veDia();
  new MutationObserver(capNhat).observe(tab, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", capNhat);
  capNhat();
  // Mở thẳng bằng #laban (lối tắt của biểu tượng trên màn hình chính). Chờ trang tải xong để app.js đã gắn sự kiện chuyển tab.
  const moTuLink = () => { if (location.hash === "#laban") window.TabLazy.mo("laban"); };
  if (document.readyState === "complete") moTuLink();
  else addEventListener("load", moTuLink, { once: true });
  addEventListener("hashchange", moTuLink);

  window.LaBanUI = { xemCho, chonMat: (ma) => doiTuyChon({ mat: ma }), tinhTrang: () => tinhTrang, doHienTai: () => (coSo ? B.lamTron(huong) : null) };
})();
