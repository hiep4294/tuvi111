/* Nhập ngày sinh theo âm lịch: đổi ra ngày dương rồi điền vào ô ngày sinh, bộ máy vẫn nhận ngày dương như cũ.
   Dưới ô ngày sinh luôn ghi ngày âm tương ứng để người dùng tự đối chiếu. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.NhapAm = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const p2 = (n) => String(n).padStart(2, "0");
  const nguyen = (v) => (/^\d+$/.test(String(v).trim()) ? Number(v) : NaN);

  // Đổi ngày âm ra ngày dương; nhập sai thì trả về lời báo dễ hiểu.
  function doi(L, { ngay, thang, nam, nhuan = false }) {
    if (![ngay, thang, nam].every(Number.isInteger) || ngay < 1 || ngay > 30 || thang < 1 || thang > 12 || nam < 1600 || nam > 2600) return { loi: "Nhập ngày 1–30, tháng 1–12, năm 1600–2600." };
    const dai = L.lunarMonthLength(thang, nam, nhuan), s = dai ? L.lunarToSolar(ngay, thang, nam, nhuan) : null;
    if (!s) return { loi: nhuan ? `Năm ${nam} âm lịch không có tháng ${thang} nhuận.` : "Không đổi được ngày này." };
    if (ngay > dai) return { loi: `Tháng ${thang}${nhuan ? " nhuận" : ""} năm ${nam} âm lịch chỉ có ${dai} ngày.` };
    const [d, m, y] = s;
    if (y > 2600) return { loi: "Ngày này vượt quá năm 2600 dương lịch." };
    return { d, m, y, iso: `${y}-${p2(m)}-${p2(d)}` };
  }
  // "21/4 năm Canh Ngọ", tháng nhuận thì ghi rõ.
  function ngayAm(L, iso) {
    const k = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
    if (!k || k[1] < 1600 || k[1] > 2600) return "";
    const a = L.solarToLunar(Number(k[3]), Number(k[2]), Number(k[1]));
    return `${a.day}/${a.month}${a.leap ? " nhuận" : ""} năm ${L.canChiName(L.canChiYear(a.year))}`;
  }
  // Các tháng của một năm âm, có cả tháng nhuận nếu năm đó nhuận.
  function cacThang(L, nam) {
    const ds = [];
    for (let m = 1; m <= 12; m++) {
      ds.push({ gia: String(m), ten: m === 1 ? "Giêng" : m === 12 ? "Chạp" : String(m) });
      if (Number.isInteger(nam) && nam >= 1600 && nam <= 2600 && L.lunarMonthLength(m, nam, true)) ds.push({ gia: `${m}n`, ten: `${m} nhuận` });
    }
    return ds;
  }

  function gan(doc, L) {
    const o = doc.getElementById("birthDate"), nhan = o?.closest?.("label");
    if (!L || !nhan || doc.getElementById("nhapAm")) return;
    const khung = doc.createElement("div");
    khung.id = "nhapAm"; khung.className = "nhap-am";
    // form="" tách ba ô này khỏi biểu mẫu chính: nhập dở ngày âm không chặn nút "Lập lá số".
    khung.innerHTML = `<small class="field-hint" id="ngayAmGhi" role="status"></small>
      <button type="button" class="nut-chu" id="nhapAmMo" aria-expanded="false" aria-controls="nhapAmO">Chỉ nhớ ngày âm? Nhập ở đây</button>
      <div id="nhapAmO" class="nhap-am-o" hidden>
        <label>Ngày<input id="amNgay" form="" type="number" inputmode="numeric" min="1" max="30"></label>
        <label>Tháng<select id="amThang" form=""></select></label>
        <label>Năm âm lịch<input id="amNam" form="" type="number" inputmode="numeric" min="1600" max="2600" placeholder="1990"></label>
        <p id="amKetQua" class="field-hint" role="status"></p>
      </div>`;
    nhan.insertAdjacentElement("afterend", khung);
    const $ = (id) => doc.getElementById(id), thang = $("amThang"), kq = $("amKetQua");
    const veThang = () => {
      const cu = thang.value || "1", ds = cacThang(L, nguyen($("amNam").value));
      thang.innerHTML = ds.map((x) => `<option value="${x.gia}">${x.ten}</option>`).join("");
      thang.value = ds.some((x) => x.gia === cu) ? cu : cu.replace("n", "");
    };
    const capNhat = () => { const am = ngayAm(L, o.value); $("ngayAmGhi").textContent = am ? `Âm lịch: ${am}` : ""; root.GioCu?.capNhat?.(); }; // lời nhắc giờ đồng hồ cũ đổi theo ngày
    const doiNgay = () => {
      if (!$("amNgay").value || !$("amNam").value) { kq.textContent = "Điền đủ ngày và năm; ngày dương sẽ tự hiện ở ô trên."; return; }
      const r = doi(L, { ngay: nguyen($("amNgay").value), thang: parseInt(thang.value, 10), nam: nguyen($("amNam").value), nhuan: thang.value.endsWith("n") });
      if (r.loi) { kq.textContent = r.loi; return; }
      o.value = r.iso; capNhat();
      kq.textContent = `Đã điền ngày dương lịch ${p2(r.d)}/${p2(r.m)}/${r.y}.`;
    };
    $("nhapAmMo").addEventListener("click", () => {
      const mo = $("nhapAmO").hidden;
      $("nhapAmO").hidden = !mo; $("nhapAmMo").setAttribute("aria-expanded", String(mo));
      if (!mo) return;
      const k = /^(\d{4})-(\d{2})-(\d{2})$/.exec(o.value), a = k && L.solarToLunar(Number(k[3]), Number(k[2]), Number(k[1]));
      if (a) { $("amNgay").value = a.day; $("amNam").value = a.year; }
      veThang();
      if (a) thang.value = `${a.month}${a.leap ? "n" : ""}`;
      kq.textContent = "Người sinh tháng Chạp: nhập năm âm lịch, ví dụ Chạp năm Kỷ Tỵ là 1989.";
      $("amNgay").focus();
    });
    $("amNam").addEventListener("input", () => { veThang(); doiNgay(); });
    $("amNgay").addEventListener("input", doiNgay);
    thang.addEventListener("change", doiNgay);
    khung.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.tagName !== "BUTTON") { e.preventDefault(); doiNgay(); } });
    for (const s of ["input", "change"]) o.addEventListener(s, capNhat);
    veThang(); capNhat();
    api.capNhat = capNhat;
  }

  const api = { doi, ngayAm, cacThang, gan, capNhat() {} };
  if (typeof window !== "undefined" && typeof document !== "undefined") root.addEventListener("DOMContentLoaded", () => gan(document, root.LichNgayTot));
  return api;
});
