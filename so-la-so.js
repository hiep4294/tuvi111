/* Sổ lá số: lưu nhiều hồ sơ sinh trên máy (localStorage), mở lại hoặc xóa. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.SoLaSo = api;
})(this, function () {
  const KHOA = "tuvi-so-la-so";
  const TOI_DA = 100;
  const p2 = n => String(n).padStart(2, "0");

  function chuan(info) {
    const ten = String(info.name || "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 80);
    return {
      name: ten, gender: Number(info.gender) === 1 ? 1 : -1, birthDate: String(info.birthDate),
      hour: info.hour == null || info.hour === "" ? null : Number(info.hour),
      minute: info.minute == null || info.minute === "" ? null : Number(info.minute),
      annualYear: Number(info.annualYear), tuHoaMethod: String(info.tuHoaMethod || "nam_phai_viet"),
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
    return [h, ...con].slice(0, TOI_DA);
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
  const ghi = (storage, ds) => storage.setItem(KHOA, JSON.stringify(ds));

  function thongBao(msg) { if (typeof toast === "function") toast(msg); } // eslint-disable-line no-undef

  function gan(doc_, win) {
    const CS = win.ChiaSe;
    const neo = doc_.getElementById("saveProfileButton");
    if (!CS || !neo || doc_.getElementById("soLaSo")) return;
    const khung = doc_.createElement("div");
    khung.className = "so-la-so";
    khung.id = "soLaSo";
    khung.innerHTML =
      '<label>Sổ lá số đã lưu <select id="soLaSoChon"></select></label>' +
      '<div class="so-la-so-nut">' +
      '<button class="secondary-button" type="button" id="soLaSoLuu">Lưu vào sổ</button>' +
      '<button class="secondary-button" type="button" id="soLaSoMo">Mở</button>' +
      '<button class="secondary-button" type="button" id="soLaSoXoa">Xóa</button></div>';
    (doc_.querySelector(".chia-se-link") || neo).insertAdjacentElement("afterend", khung);
    const chon = doc_.getElementById("soLaSoChon");
    const ve = () => {
      const ds = doc(win.localStorage);
      chon.innerHTML = ds.length
        ? ds.map((h, i) => `<option value="${i}"></option>`).join("")
        : '<option value="">Chưa có hồ sơ nào</option>';
      ds.forEach((h, i) => { chon.options[i].textContent = nhan(h); });
      chon.disabled = !ds.length;
    };
    doc_.getElementById("soLaSoLuu").addEventListener("click", () => {
      try {
        ghi(win.localStorage, them(doc(win.localStorage), CS.docForm(doc_)));
        ve(); chon.value = "0"; thongBao("Đã lưu vào sổ lá số trên máy");
      } catch (e) { thongBao(e.message); }
    });
    doc_.getElementById("soLaSoMo").addEventListener("click", () => {
      const h = doc(win.localStorage)[Number(chon.value)];
      if (!h || chon.value === "") return;
      CS.dienForm(doc_, h);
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

  return { KHOA, TOI_DA, them, xoa, nhan, doc, chuan, hopLe, gan };
});
