/* Văn khấn — các bài cúng phổ thông, điền sẵn tên, địa chỉ, ngày âm lịch.
 * Lời văn do ứng dụng soạn theo lối khấn truyền thống phổ biến ở Việt Nam; mỗi vùng, mỗi nhà có thể khác.
 * Tên và địa chỉ chỉ lưu trong trình duyệt của máy này nếu người dùng chọn nhớ. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.VanKhan = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";
  const TRONG = "……………………";
  const SO = ["", "Một", "Hai", "Ba", "Bốn", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười"];
  const THANG = ["", "Giêng", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười", "Mười một", "Chạp"];

  function tenNgay(d) { return d === 15 ? "Rằm" : d <= 10 ? `mùng ${SO[d]}` : String(d); }
  function ngayAm(i) {
    const l = i.lunar;
    return `ngày ${tenNgay(l.day)} tháng ${THANG[l.month]}${l.leap ? " (nhuận)" : ""} năm ${i.canChiNam} (âm lịch)`;
  }
  const ten = (i) => (i.hoTen || "").trim() || TRONG;
  const noi = (i) => (i.diaChi || "").trim() || TRONG;
  /** Họ gia tiên: chữ đầu của họ tên, nếu có. */
  const ho = (i) => { const h = (i.hoTen || "").trim().split(/\s+/)[0]; return h ? ` họ ${h}` : ""; };

  const MO = ["Nam mô A Di Đà Phật! (3 lần)", "Con lạy chín phương Trời, mười phương chư Phật, chư Phật mười phương."];
  const KET = ["Chúng con lễ bạc tâm thành, cúi xin chứng giám.", "Nam mô A Di Đà Phật! (3 lần)"];
  const THAN_LINH = [
    "Con kính lạy Hoàng thiên Hậu thổ chư vị Tôn thần.",
    "Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản xứ Thổ địa, Ngài Bản gia Táo quân cùng chư vị Tôn thần cai quản trong xứ này.",
  ];
  const giaTien = (i) => `Con kính lạy các cụ Tổ khảo, Tổ tỷ, chư vị Hương linh gia tiên nội ngoại${ho(i)}.`;
  const tinChu = (i) => `Tín chủ con là ${ten(i)}, ngụ tại ${noi(i)}.`;

  const BAI = [
    {
      ma: "mung1-ram", ten: "Mùng Một và ngày Rằm (thần linh, gia tiên)",
      goiY: (i) => (i.lunar.day === 1 || i.lunar.day === 15 ? "" : "Ngày đã chọn không phải mùng Một hay ngày Rằm âm lịch."),
      soan: (i) => {
        const dip = i.lunar.day === 15 ? "ngày Rằm" : i.lunar.day === 1 ? "ngày mùng Một" : "ngày hôm nay";
        return [...MO, ...THAN_LINH, giaTien(i),
          `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
          `Nhân ${dip}, con thành tâm sắm sửa hương hoa, trà quả, thắp nén hương thơm dâng lên trước án.`,
          "Kính mời chư vị Tôn thần và các cụ gia tiên về chứng giám lòng thành, phù hộ cho cả nhà mạnh khỏe, bình an, làm ăn thuận lợi, gia đạo hòa thuận.",
          ...KET];
      },
    },
    {
      ma: "gia-tien", ten: "Gia tiên (ngày thường, có việc thưa)",
      soan: (i) => [...MO, giaTien(i),
        `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
        "Con thành tâm sắm lễ, thắp nén hương thơm kính mời các cụ gia tiên về hưởng lễ.",
        ...((i.viec || "").trim() ? [`Nay con xin thưa: ${i.viec.trim()}.`] : []),
        "Cúi xin các cụ phù hộ độ trì cho con cháu mạnh khỏe, học hành tấn tới, công việc hanh thông, trong nhà êm ấm.",
        ...KET],
    },
    {
      ma: "tho-cong", ten: "Thổ Công, thần linh trong nhà",
      soan: (i) => [...MO,
        "Con kính lạy Ngài Đông trù Tư mệnh Táo phủ Thần quân.",
        "Con kính lạy Ngài Bản gia Thổ địa Long mạch Tôn thần, Ngài Ngũ phương Ngũ thổ Phúc đức Chính thần cùng chư vị Thần linh cai quản trong nhà.",
        `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
        "Con thành tâm sắm lễ, thắp nén hương thơm dâng lên các Ngài.",
        "Cúi xin các Ngài che chở cho cả nhà được bình yên, ra vào gặp điều lành, giữ gìn nhà cửa yên ổn, bếp lửa ấm êm.",
        ...KET],
    },
    {
      ma: "tien-tao", ten: "Tiễn Táo Quân (23 tháng Chạp)",
      goiY: (i) => (i.lunar.month === 12 && i.lunar.day === 23 ? "" : "Lễ tiễn Táo Quân thường làm ngày 23 tháng Chạp, trước giờ Ngọ."),
      soan: (i) => [...MO,
        "Con kính lạy Ngài Đông trù Tư mệnh Táo phủ Thần quân.",
        `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
        "Nhân dịp Ngài về chầu Thượng giới, con thành tâm sắm lễ, hương hoa, cá chép, áo mũ, kính dâng tiễn Ngài lên đường.",
        "Một năm qua nếu trong nhà có điều gì sơ suất, cúi xin Ngài lượng thứ, tâu lên những điều tốt đẹp, xin cho năm mới cả nhà mạnh khỏe, bình an, mọi việc hanh thông.",
        ...KET],
    },
  ];

  function timBai(ma) { return BAI.find((b) => b.ma === ma) || null; }
  /** info: { hoTen, diaChi, lunar: {day, month, year, leap}, canChiNam, ... } */
  function soan(ma, info) {
    const b = timBai(ma);
    if (!b) return null;
    return { tieuDe: `Văn khấn ${b.ten}`, dong: b.soan(info), goiY: b.goiY ? b.goiY(info) : "" };
  }
  function vanBan(bai) { return [bai.tieuDe.toUpperCase(), "", ...bai.dong].join("\n"); }

  /* ---------- Nhớ tên, địa chỉ ---------- */
  const KHOA = "tuvi.vankhan.nguoi";
  function docNguoi(kho) {
    try {
      const o = JSON.parse((kho && kho.getItem(KHOA)) || "null");
      if (!o || typeof o !== "object") return null;
      return { hoTen: String(o.hoTen || "").slice(0, 120), diaChi: String(o.diaChi || "").slice(0, 300) };
    } catch (_) { return null; }
  }
  function luuNguoi(kho, o) {
    try { if (kho) kho.setItem(KHOA, JSON.stringify({ hoTen: String(o.hoTen || "").slice(0, 120), diaChi: String(o.diaChi || "").slice(0, 300) })); } catch (_) { /* bỏ qua */ }
  }
  function xoaNguoi(kho) { try { if (kho) kho.removeItem(KHOA); } catch (_) { /* bỏ qua */ } }

  /* ---------- Giao diện ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function ganGiaoDien() {
    const $ = (id) => document.getElementById(id);
    const form = $("vkForm");
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "1";
    const L = root.LichNgayTot;
    const kho = (() => { try { return root.localStorage || null; } catch (_) { return null; } })();
    const chon = $("vkLoai");
    chon.innerHTML = BAI.map((b) => `<option value="${b.ma}">${esc(b.ten)}</option>`).join("");
    const daLuu = docNguoi(kho);
    if (daLuu) { $("vkTen").value = daLuu.hoTen; $("vkDiaChi").value = daLuu.diaChi; $("vkNho").checked = true; }
    if (!$("vkNgay").value) {
      const d = new Date(); const p = (n) => String(n).padStart(2, "0");
      $("vkNgay").value = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    }
    let hienTai = null;
    const ve = () => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec($("vkNgay").value);
      if (!m || !L) { $("vkVanBan").innerHTML = ""; return; }
      const lunar = L.solarToLunar(Number(m[3]), Number(m[2]), Number(m[1]));
      const info = { hoTen: $("vkTen").value, diaChi: $("vkDiaChi").value, viec: $("vkViec")?.value || "", lunar, canChiNam: L.canChiName(L.canChiYear(lunar.year)) };
      const bai = soan(chon.value, info);
      hienTai = bai;
      $("vkViecWrap").hidden = chon.value !== "gia-tien";
      $("vkVanBan").innerHTML = `<h2>${esc(bai.tieuDe)}</h2>${bai.dong.map((d) => `<p>${esc(d)}</p>`).join("")}`;
      $("vkGoiY").textContent = bai.goiY || "";
      if ($("vkNho").checked) luuNguoi(kho, info);
    };
    form.addEventListener("input", ve);
    form.addEventListener("change", ve);
    form.addEventListener("submit", (e) => { e.preventDefault(); ve(); });
    $("vkNho").addEventListener("change", () => { if (!$("vkNho").checked) xoaNguoi(kho); });
    const tb = $("vkThongBao");
    $("vkChep").addEventListener("click", () => {
      if (!hienTai) return;
      const chu = vanBan(hienTai);
      const loi = () => { tb.textContent = "Máy không cho sao chép tự động; hãy chọn chữ rồi sao chép."; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(chu).then(() => { tb.textContent = "Đã sao chép."; }, loi);
      else loi();
    });
    $("vkIn").addEventListener("click", () => { if (typeof root.print === "function") root.print(); });
    ve();
  }
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ganGiaoDien);
    else ganGiaoDien();
  }

  return { BAI, timBai, soan, vanBan, tenNgay, docNguoi, luuNguoi, xoaNguoi, ganGiaoDien };
});
