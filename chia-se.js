/* Chia sẻ lá số qua đường link: thông tin sinh nằm trong phần # của URL,
   không gửi lên máy chủ nào (trình duyệt không gửi phần # khi tải trang). */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.ChiaSe = api;
})(this, function () {
  const KHOA = "la-so";
  const TU_HOA = ["nam_phai_viet", "toan_thu", "toan_tap"];

  function soNguyen(v, min, max) {
    if (!/^-?\d+$/.test(String(v ?? ""))) return null;
    const n = Number(v);
    return n >= min && n <= max ? n : null;
  }

  function ngayHopLe(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ""));
    if (!m) return null;
    const y = +m[1], mo = +m[2], d = +m[3];
    if (y < 1600 || y > 2600 || mo < 1 || mo > 12) return null;
    const dim = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    return d >= 1 && d <= dim ? s : null;
  }

  function maHoa(info, { kemTen = false } = {}) {
    const p = new URLSearchParams();
    p.set("d", info.birthDate);
    p.set("h", String(info.hour));
    p.set("m", String(info.minute));
    p.set("g", String(info.gender));
    p.set("n", String(info.annualYear));
    p.set("th", info.tuHoaMethod);
    if (kemTen && info.name) p.set("ten", String(info.name).slice(0, 80));
    return "#" + KHOA + "=" + encodeURIComponent(p.toString());
  }

  function giaiMa(hash) {
    const s = String(hash || "");
    const tienTo = "#" + KHOA + "=";
    if (!s.startsWith(tienTo)) return null;
    let p;
    try { p = new URLSearchParams(decodeURIComponent(s.slice(tienTo.length))); } catch { return null; }
    const birthDate = ngayHopLe(p.get("d"));
    const hour = soNguyen(p.get("h"), 0, 23);
    const minute = soNguyen(p.get("m"), 0, 59);
    const gender = soNguyen(p.get("g"), -1, 1);
    const annualYear = soNguyen(p.get("n"), 1600, 2600);
    const tuHoaMethod = TU_HOA.includes(p.get("th")) ? p.get("th") : "nam_phai_viet";
    if (!birthDate || hour === null || minute === null || (gender !== 1 && gender !== -1) || annualYear === null) return null;
    const ten = (p.get("ten") || "").replace(/[\u0000-\u001f<>]/g, "").slice(0, 80);
    return { birthDate, hour, minute, gender, annualYear, tuHoaMethod, name: ten };
  }

  function docForm(doc) {
    const $ = id => doc.getElementById(id);
    return {
      name: $("name").value.trim(),
      gender: Number($("gender").value),
      birthDate: $("birthDate").value,
      hour: soNguyen($("birthHour").value, 0, 23),
      minute: soNguyen($("birthMinute").value, 0, 59),
      annualYear: Number($("annualYear").value),
      tuHoaMethod: $("tuHoaMethod").value,
    };
  }

  function dienForm(doc, info) {
    const $ = id => doc.getElementById(id);
    $("birthDate").value = info.birthDate;
    $("birthHour").value = String(info.hour);
    $("birthMinute").value = String(info.minute);
    $("gender").value = String(info.gender);
    $("annualYear").value = String(info.annualYear);
    $("tuHoaMethod").value = info.tuHoaMethod;
    $("name").value = info.name || "";
  }

  function thongBao(msg) {
    if (typeof toast === "function") toast(msg); // eslint-disable-line no-undef
  }

  async function saoChep(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
  }

  function gan(doc, win) {
    const nutLuu = doc.getElementById("saveProfileButton");
    if (!nutLuu || doc.getElementById("shareLinkButton")) return;
    const khung = doc.createElement("div");
    khung.className = "chia-se-link";
    khung.innerHTML =
      '<button class="secondary-button" id="shareLinkButton" type="button">Sao chép link lá số</button>' +
      '<label class="chia-se-ten"><input type="checkbox" id="shareLinkName"> Kèm họ tên trong link</label>';
    nutLuu.insertAdjacentElement("afterend", khung);
    doc.getElementById("shareLinkButton").addEventListener("click", async () => {
      const info = docForm(doc);
      if (!ngayHopLe(info.birthDate)) { thongBao("Ngày sinh chưa hợp lệ"); return; }
      if (info.hour === null || info.minute === null) { thongBao("Vui lòng chọn đủ giờ và phút sinh."); return; }
      const url = win.location.href.split("#")[0] + maHoa(info, { kemTen: doc.getElementById("shareLinkName").checked });
      if (await saoChep(url)) thongBao("Đã sao chép link. Ai mở link sẽ thấy ngày giờ sinh này.");
      else win.prompt("Sao chép link này:", url);
    });

    // Link chỉ mở một lần: xóa khỏi thanh địa chỉ để tải lại trang không hiện lại lá số của người khác.
    // app.js lập lá số cục bộ ngay khi bộ máy sẵn sàng, không hỏi mã AI và không ghi đè lá số lần trước của máy này.
    const moLink = () => {
      const info = giaiMa(win.location.hash);
      if (!info) return;
      dienForm(doc, info);
      win.history?.replaceState?.(null, "", win.location.pathname + win.location.search);
      win.__TUVI_TU_LINK__ = true;
      thongBao("Đã điền thông tin từ link, đang lập lá số...");
      win.generate?.(null, { auto: true });
    };
    moLink();
    win.addEventListener("hashchange", moLink);
  }

  if (typeof window !== "undefined" && typeof document !== "undefined") {
    window.addEventListener("DOMContentLoaded", () => gan(document, window));
  }

  return { KHOA, maHoa, giaiMa, ngayHopLe, gan, docForm, dienForm };
});
