/* Sổ lá số: lưu nhiều hồ sơ sinh trên máy (localStorage), mở lại hoặc xóa. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.SoLaSo = api;
})(this, function () {
  const KHOA = "tuvi-so-la-so";
  const TOI_DA = 500;
  const p2 = n => String(n).padStart(2, "0");

  function chuan(info) {
    const ten = String(info.name || "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 80);
    return {
      name: ten, gender: Number(info.gender) === 1 ? 1 : -1, birthDate: String(info.birthDate),
      hour: info.hour == null || info.hour === "" ? null : Number(info.hour),
      minute: info.minute == null || info.minute === "" ? null : Number(info.minute),
      annualYear: Number(info.annualYear), tuHoaMethod: String(info.tuHoaMethod || "nam_phai_viet"),
      ...(Number(info.namLuu) ? { namLuu: Number(info.namLuu) } : {}),
    };
  }

  function hopLe(h) {
    return h && /^\d{4}-\d{2}-\d{2}$/.test(h.birthDate) && Number.isInteger(h.hour) && h.hour >= 0 && h.hour <= 23 &&
      Number.isInteger(h.minute) && h.minute >= 0 && h.minute <= 59 && (h.gender === 1 || h.gender === -1);
  }

  const khoaTrung = h => [h.name.toLowerCase(), h.birthDate, h.hour, h.minute, h.gender].join("|");

  function them(ds, info) {
    const h = chuan(info);
    if (!hopLe(h)) throw new Error("Ngày giờ sinh chưa hợp lệ");
    const con = (ds || []).filter(x => khoaTrung(x) !== khoaTrung(h));
    if (con.length === (ds || []).length && con.length >= TOI_DA) throw new Error(`Sổ đã đủ ${TOI_DA} hồ sơ. Hãy xóa bớt trước khi lưu người mới.`);
    return [h, ...con];
  }

  const xoa = (ds, i) => (ds || []).filter((_, j) => j !== i);

  function nhan(h) {
    const [y, m, d] = h.birthDate.split("-");
    return `${h.name || "(không tên)"} — ${d}/${m}/${y} ${p2(h.hour)}:${p2(h.minute)} — ${h.gender === 1 ? "Nam" : "Nữ"}`;
  }

  function doc(storage) {
    try {
      const ds = JSON.parse(storage.getItem(KHOA) || "[]");
      return Array.isArray(ds) ? ds.map(chuan).filter(hopLe) : [];
    } catch { return []; }
  }
  const ghi = (storage, ds) => {
    try { storage.setItem(KHOA, JSON.stringify(ds)); } catch { throw new Error("Máy hết chỗ nên chưa lưu được vào sổ."); }
  };

  // Năm xem lúc lưu là năm đang sống thì sang năm mới mở lại phải xem năm mới. Hồ sơ cũ chưa ghi năm lưu đều lưu trong 2026.
  const namKhiMo = (h, namNay) => (h.annualYear === (h.namLuu || 2026) ? namNay : h.annualYear);

  // Lọc không phân biệt hoa thường và dấu.
  const boDau = s => String(s).replace(/[đĐ]/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const loc = (ds, chu) => { const t = boDau(chu || "").trim(); return ds.map((h, i) => ({ h, i })).filter(({ h }) => !t || boDau(nhan(h)).includes(t)); };

  function thongBao(msg) { if (typeof toast === "function") toast(msg); } // eslint-disable-line no-undef

  function gan(doc_, win) {
    const CS = win.ChiaSe;
    const neo = doc_.getElementById("saveProfileButton");
    if (!CS || !neo || doc_.getElementById("soLaSo")) return;
    const khung = doc_.createElement("div");
    khung.className = "so-la-so";
    khung.id = "soLaSo";
    khung.innerHTML =
      '<label id="soLaSoTimO" hidden>Tìm trong sổ <input id="soLaSoTim" type="search" autocomplete="off" placeholder="Tên hoặc ngày sinh"></label>' +
      '<label>Sổ lá số đã lưu <select id="soLaSoChon"></select></label>' +
      '<div class="so-la-so-nut">' +
      '<button class="secondary-button" type="button" id="soLaSoLuu">Lưu vào sổ</button>' +
      '<button class="secondary-button" type="button" id="soLaSoMo">Mở</button>' +
      '<button class="secondary-button" type="button" id="soLaSoXoa">Xóa</button></div>';
    (doc_.querySelector(".chia-se-link") || neo).insertAdjacentElement("afterend", khung);
    const chon = doc_.getElementById("soLaSoChon");
    const ve = () => {
      const ds = doc(win.localStorage);
      const o = doc_.getElementById("soLaSoTimO"), hien = ds.length > 8;
      o.hidden = !hien;
      const thay = loc(ds, hien ? doc_.getElementById("soLaSoTim").value : "");
      chon.innerHTML = thay.length
        ? thay.map(({ i }) => `<option value="${i}"></option>`).join("")
        : `<option value="">${ds.length ? "Không có ai khớp" : "Chưa có hồ sơ nào"}</option>`;
      thay.forEach(({ h }, k) => { chon.options[k].textContent = nhan(h); });
      chon.disabled = !thay.length;
    };
    doc_.getElementById("soLaSoTim").addEventListener("input", ve);
    doc_.getElementById("soLaSoLuu").addEventListener("click", () => {
      try {
        ghi(win.localStorage, them(doc(win.localStorage), { ...CS.docForm(doc_), namLuu: win.namHienTaiVN?.() }));
        doc_.getElementById("soLaSoTim").value = "";
        ve(); chon.value = "0"; thongBao("Đã lưu vào sổ lá số trên máy");
        win.NhacSaoLuu?.daGhi?.();
      } catch (e) { thongBao(e.message); }
    });
    doc_.getElementById("soLaSoMo").addEventListener("click", () => {
      const h = doc(win.localStorage)[Number(chon.value)];
      if (!h || chon.value === "") return;
      CS.dienForm(doc_, { ...h, annualYear: namKhiMo(h, win.namHienTaiVN?.() || h.annualYear) });
      const nut = doc_.getElementById("generateButton");
      if (nut && !nut.disabled) nut.click();
      else thongBao("Đã điền hồ sơ, bấm Lập lá số khi sẵn sàng");
    });
    doc_.getElementById("soLaSoXoa").addEventListener("click", () => {
      const i = Number(chon.value);
      const ds = doc(win.localStorage);
      if (chon.value === "" || !ds[i]) return;
      if (!win.confirm(`Xóa hồ sơ "${nhan(ds[i])}" khỏi sổ?`)) return;
      ghi(win.localStorage, xoa(ds, i)); ve(); thongBao("Đã xóa khỏi sổ");
    });
    ve();
  }

  if (typeof window !== "undefined" && typeof document !== "undefined") {
    window.addEventListener("DOMContentLoaded", () => gan(document, window));
  }

  return { KHOA, TOI_DA, them, xoa, nhan, namKhiMo, loc, doc, chuan, hopLe, gan };
});
