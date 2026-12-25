/* Giờ đồng hồ thời trước: lá số tính theo giờ hiện nay (GMT+7), nhưng có những năm đồng hồ ở Việt Nam chạy nhanh hơn 1–2 giờ.
   Giờ trong khai sinh các năm đó phải trừ bớt, nếu không khoảng một nửa số người sẽ lệch sang giờ sinh kế bên.
   Mốc theo cơ sở dữ liệu múi giờ IANA (Asia/Ho_Chi_Minh, Asia/Hanoi), nguồn gốc là "Lịch Việt Nam thế kỷ XX–XXI" của Trần Tiến Bình.
   Trang chỉ nhắc, không tự trừ: có người đã đổi sẵn, có người nhớ theo canh giờ. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.GioCu = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const VERSION = "1.0.0", KHOA = "tuvi.giocu", TOI_DA = 50;
  const THOI_KY = [
    { tu: "1943-01-01", den: "1945-03-14", tru: 1, cau: "Từ 1/1/1943 đến 14/3/1945, đồng hồ cả nước nhanh hơn giờ hiện nay 1 giờ. Nếu giờ sinh ghi theo đồng hồ thì trừ 1 giờ." },
    { tu: "1945-03-15", den: "1945-09-01", tru: 2, cau: "Từ 15/3 đến 1/9/1945, đồng hồ cả nước theo giờ Tokyo, nhanh hơn giờ hiện nay 2 giờ. Nếu giờ sinh ghi theo đồng hồ thì trừ 2 giờ." },
    { tu: "1947-04-01", den: "1955-06-30", tru: 1, cau: "Từ 1/4/1947, đồng hồ ở vùng Pháp kiểm soát nhanh hơn giờ hiện nay 1 giờ (Hà Nội đến hết tháng 10/1954, miền Nam đến 30/6/1955). Sinh ở vùng đó và giờ ghi theo đồng hồ thì trừ 1 giờ; sinh ở vùng kháng chiến thì giữ nguyên." },
    { tu: "1960-01-01", den: "1975-06-12", tru: 1, cau: "Từ 1/1/1960 đến 12/6/1975, đồng hồ ở miền Nam nhanh hơn giờ hiện nay 1 giờ. Sinh ở miền Nam và giờ ghi theo đồng hồ thì trừ 1 giờ; sinh ở miền Bắc thì giữ nguyên." },
  ];
  const CANH = "Chỉ nhớ canh giờ (giờ Thìn, lúc gà gáy…) thì không cần trừ.";
  const p2 = (n) => String(n).padStart(2, "0");
  const NGAY = /^(\d{4})-(\d{2})-(\d{2})$/;
  const tim = (iso) => (NGAY.test(String(iso || "")) ? THOI_KY.find((t) => iso >= t.tu && iso <= t.den) || null : null);
  /** Trừ (hoặc cộng, khi tru âm) số giờ; qua nửa đêm thì đổi cả ngày. */
  function truGio(iso, gio, phut, tru) {
    const [, y, m, d] = NGAY.exec(iso).map(Number), t = new Date(Date.UTC(y, m - 1, d, gio - tru, phut));
    return { iso: `${t.getUTCFullYear()}-${p2(t.getUTCMonth() + 1)}-${p2(t.getUTCDate())}`, gio: t.getUTCHours(), phut: t.getUTCMinutes() };
  }
  const dau = (x) => `${x.iso}T${p2(x.gio)}:${p2(x.phut)}`;
  const ngayVN = (iso) => iso.split("-").map(Number).reverse().join("/");
  const chuGio = (x, ngayGoc) => `${p2(x.gio)}:${p2(x.phut)}${x.iso === ngayGoc ? "" : ` ngày ${ngayVN(x.iso)}`}`;

  /* Giờ nào đã trừ rồi thì nhớ lại, để mở trang lần sau không nhắc trừ thêm lần nữa. */
  function doc(kho) {
    try { const ds = JSON.parse(kho.getItem(KHOA) || "[]"); return Array.isArray(ds) ? ds.filter((s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}\|[012]$/.test(s)) : []; } catch (_) { return []; }
  }
  const ghi = (kho, ds) => { try { kho.setItem(KHOA, JSON.stringify(ds.slice(-TOI_DA))); } catch (_) { /* hết chỗ hoặc bị chặn: chỉ mất phần nhớ */ } };
  const daTru = (kho, x) => { const s = doc(kho).find((k) => k.startsWith(dau(x) + "|")); return s ? Number(s.slice(-1)) : null; }; // 0: đã là giờ hiện nay, không nhắc
  const nho = (kho, x, tru) => ghi(kho, [...doc(kho).filter((s) => !s.startsWith(dau(x) + "|")), `${dau(x)}|${tru}`]);

  const dsCap = [];
  function gan(tai, o, kho) {
    const ngay = tai.getElementById(o.ngay), gio = tai.getElementById(o.gio), phut = tai.getElementById(o.phut), sau = tai.getElementById(o.sau);
    if (!ngay || !gio || !phut || !sau || tai.getElementById(o.id)) return null;
    const khung = tai.createElement("div");
    khung.id = o.id; khung.className = "gio-cu"; khung.hidden = true;
    khung.innerHTML = '<p role="status"></p><button type="button" class="nut-chu"></button>';
    sau.insertAdjacentElement(o.cho || "afterend", khung);
    const chu = khung.querySelector("p"), nut = khung.querySelector("button");
    let lam = null;
    const lay = () => ({ iso: ngay.value, gio: gio.value === "" ? NaN : Number(gio.value), phut: phut.value === "" ? NaN : Number(phut.value) });
    const dat = (x) => { ngay.value = x.iso; gio.value = String(x.gio); phut.value = String(x.phut); ngay.dispatchEvent(new Event("change", { bubbles: true })); };
    function capNhat() {
      const x = lay(), du = Number.isInteger(x.gio) && Number.isInteger(x.phut) && NGAY.test(x.iso), k = tim(x.iso), da = du ? daTru(kho, x) : null;
      khung.hidden = da === 0 || (!k && !da);
      if (khung.hidden) return;
      nut.hidden = !du;
      if (da) {
        const cu = truGio(x.iso, x.gio, x.phut, -da);
        chu.textContent = `Đã trừ ${da} giờ vì đồng hồ thời đó chạy nhanh hơn. Lá số tính theo ${chuGio(x, x.iso)}.`;
        nut.textContent = `Trả lại ${chuGio(cu, x.iso)}`;
        lam = () => { ghi(kho, doc(kho).filter((s) => !s.startsWith(dau(x) + "|"))); dat(cu); };
      } else {
        chu.textContent = `${k.cau} ${CANH}`;
        if (!du) return;
        const moi = truGio(x.iso, x.gio, x.phut, k.tru);
        nut.textContent = `Trừ ${k.tru} giờ, còn ${chuGio(moi, x.iso)}`;
        lam = () => { nho(kho, moi, k.tru); dat(moi); };
      }
    }
    nut.addEventListener("click", () => { if (lam) { lam(); capNhat(); } });
    for (const e of [ngay, gio, phut]) for (const s of ["input", "change"]) e.addEventListener(s, capNhat);
    dsCap.push(capNhat);
    capNhat();
    return capNhat;
  }
  const kho = { getItem: (k) => root.localStorage.getItem(k), setItem: (k, v) => root.localStorage.setItem(k, v) };
  const api = { VERSION, KHOA, THOI_KY, CANH, tim, truGio, doc, gan, capNhat: () => dsCap.forEach((f) => f()),
    /** Giờ lấy từ bảng So giờ sinh vốn là giờ hiện nay: ghi lại để không nhắc trừ. */
    laGioNay(iso, gio, phut) { if (tim(iso)) nho(kho, { iso, gio, phut }, 0); } };
  if (typeof window !== "undefined" && typeof document !== "undefined") {
    root.addEventListener("DOMContentLoaded", () => {
      gan(document, { id: "gioCu", ngay: "birthDate", gio: "birthHour", phut: "birthMinute", sau: "birthTimeHint" }, kho);
      gan(document, { id: "hhGioCu", ngay: "hhDate", gio: "hhHour", phut: "hhMinute", sau: "hhForm", cho: "beforeend" }, kho);
      // Tab So giờ sinh: bảng chia theo giờ hiện nay, chỉ cần một câu nhắc.
      const o = document.getElementById("gsNgay"), form = document.getElementById("gioSinhForm");
      if (o && form) {
        const p = Object.assign(document.createElement("p"), { id: "gsGioCu", className: "gio-cu", hidden: true });
        form.append(p);
        const ve = () => { const k = tim(o.value); p.hidden = !k; if (k) p.textContent = `Khung giờ bên dưới là giờ hiện nay. ${k.cau}`; };
        for (const s of ["input", "change"]) o.addEventListener(s, ve);
        dsCap.push(ve); ve();
      }
    });
  }
  return api;
});
