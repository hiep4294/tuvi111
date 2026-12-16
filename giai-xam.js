/* Giải xăm đền chùa: chọn bộ xăm và số thẻ (hoặc rút ngẫu nhiên), xem thơ chữ Hán,
   âm Hán Việt, ý thơ và lời khuyên. Dữ liệu từng bộ nằm trong file riêng, chỉ tải khi cần. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.GiaiXam = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";

  const DANH_SACH = [
    { ma: "quan-am", ten: "Quan Âm (100 thẻ)", soThe: 100, src: "xam-quan-am.js?v=1.0.0", file: "./xam-quan-am.js" },
    { ma: "quan-thanh", ten: "Quan Thánh Đế Quân (100 thẻ)", soThe: 100, src: "xam-quan-thanh.js?v=1.0.0", file: "./xam-quan-thanh.js" },
    { ma: "thien-hau", ten: "Thiên Hậu (60 thẻ Giáp Tý)", soThe: 60, src: "xam-thien-hau.js?v=1.0.0", file: "./xam-thien-hau.js" },
  ];

  const HANG = {
    "Thượng": "Thẻ tốt: việc cầu dễ thuận, vẫn nên giữ lòng ngay và làm đến nơi đến chốn.",
    "Trung": "Thẻ trung bình: được mất xen nhau, làm từ từ và cẩn thận thì ổn.",
    "Hạ": "Thẻ chưa tốt: nên chậm lại, giữ mình, tránh việc lớn; xăm chỉ để tham khảo, đừng quá lo.",
  };

  const dangTai = {};

  function timBo(ma) {
    return DANH_SACH.find((b) => b.ma === ma) || null;
  }

  /** Tải dữ liệu một bộ. Trình duyệt: chèn thẻ script; Node: require. */
  function taiBo(ma) {
    const kho = root.XAM_BO || {};
    if (kho[ma]) return Promise.resolve(kho[ma]);
    const info = timBo(ma);
    if (!info) return Promise.reject(new Error(`Không có bộ xăm ${ma}`));
    if (typeof document === "undefined") {
      if (typeof require === "function") return Promise.resolve(require(info.file));
      return Promise.reject(new Error("Không tải được dữ liệu xăm"));
    }
    if (!dangTai[ma]) {
      dangTai[ma] = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = info.src;
        s.onload = () => (root.XAM_BO && root.XAM_BO[ma] ? resolve(root.XAM_BO[ma]) : reject(new Error("Dữ liệu xăm lỗi")));
        s.onerror = () => { delete dangTai[ma]; reject(new Error("Không tải được dữ liệu xăm, kiểm tra mạng rồi thử lại")); };
        document.head.appendChild(s);
      });
    }
    return dangTai[ma];
  }

  /** Đọc thẻ số n (1..soThe) của một bộ đã tải. */
  function docThe(bo, n) {
    const so = Number(n);
    if (!Number.isInteger(so) || so < 1 || so > bo.soThe) return null;
    const dong = bo.the[so - 1];
    if (!dong) return null;
    const [s, hang, tich, tho, am, y, khuyen] = dong.split("|");
    return { so: Number(s), hang, tich, tho: tho.split(" / "), am: am.split(" / "), y, khuyen, nhanHang: (hang && HANG[hang.split(" ")[0]]) || "" };
  }

  /** Số ngẫu nhiên đều từ 1 đến soThe, dùng crypto khi có. */
  function rutNgauNhien(soThe, rand) {
    if (typeof rand === "function") return 1 + Math.floor(rand() * soThe);
    const c = root.crypto;
    if (c && c.getRandomValues) {
      const gioiHan = Math.floor(0x100000000 / soThe) * soThe;
      const buf = new Uint32Array(1);
      do c.getRandomValues(buf); while (buf[0] >= gioiHan);
      return 1 + (buf[0] % soThe);
    }
    return 1 + Math.floor(Math.random() * soThe);
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  function htmlThe(bo, t) {
    return `<section class="card lich-block xam-the">
  <h2>${[`Thẻ số ${t.so}`, t.hang, t.tich].filter(Boolean).map(esc).join(" · ")}</h2>
  <div class="xam-tho">
    <p lang="zh-Hant">${t.tho.map(esc).join("<br>")}</p>
    <p><em>${t.am.map(esc).join("<br>")}</em></p>
  </div>
  <p><strong>Ý thơ:</strong> ${esc(t.y)}</p>
  <p><strong>Lời khuyên:</strong> ${esc(t.khuyen)}</p>
  <p class="lich-note">${esc(t.nhanHang)}</p>
  <p class="lich-note">${esc(bo.ten)}. ${esc(bo.thuongDung)} Nguồn thơ: ${esc(bo.nguon)}. Ý thơ và lời khuyên do ứng dụng tự viết; mỗi nơi có thể giải khác.</p>
</section>`;
  }

  /** Lời giải dạng chữ thường, để sao chép hoặc gửi cho người khác. */
  function vanBanThe(bo, t) {
    return [
      `${bo.ten}: ${[`Thẻ số ${t.so}`, t.hang, t.tich].filter(Boolean).join(" · ")}`,
      ...t.tho,
      ...t.am,
      `Ý thơ: ${t.y}`,
      `Lời khuyên: ${t.khuyen}`,
      t.nhanHang
    ].filter(Boolean).join("\n");
  }

  const KHOA_BO = "tuvi.giaixam.bo";
  function docBoDaChon(kho) {
    try { const ma = kho && kho.getItem(KHOA_BO); return timBo(ma) ? ma : null; } catch (_) { return null; }
  }
  function luuBoDaChon(kho, ma) {
    try { if (kho && timBo(ma)) kho.setItem(KHOA_BO, ma); } catch (_) { /* chế độ riêng tư: bỏ qua */ }
  }

  function ganGiaoDien() {
    const form = document.getElementById("xxForm");
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "1";
    const chon = document.getElementById("xxBo");
    const oSo = document.getElementById("xxSo");
    const ketQua = document.getElementById("xxResult");
    const kho = typeof localStorage !== "undefined" ? localStorage : null;
    const daChon = docBoDaChon(kho);
    if (daChon) chon.value = daChon;
    const capNhatMax = () => { const b = timBo(chon.value); if (b) oSo.max = String(b.soThe); };
    capNhatMax();
    chon.addEventListener("change", () => { capNhatMax(); luuBoDaChon(kho, chon.value); });
    const hien = (so) => {
      const info = timBo(chon.value);
      ketQua.textContent = "Đang tải bộ xăm…";
      taiBo(info.ma).then((bo) => {
        const t = docThe(bo, so);
        if (!t) { ketQua.innerHTML = `<p class="lich-note">Số thẻ phải từ 1 đến ${bo.soThe}.</p>`; return; }
        ketQua.innerHTML = htmlThe(bo, t) + `<p><button type="button" class="xam-chep">Sao chép lời giải</button> <span class="lich-note xam-chep-tb" aria-live="polite"></span></p>`;
        const nut = ketQua.querySelector(".xam-chep");
        const tb = ketQua.querySelector(".xam-chep-tb");
        nut.addEventListener("click", () => {
          const chu = vanBanThe(bo, t);
          const xong = () => { tb.textContent = "Đã sao chép."; };
          const loi = () => { tb.textContent = "Máy không cho sao chép tự động; hãy chọn chữ rồi sao chép."; };
          if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(chu).then(xong, loi);
          else loi();
        });
      }).catch((e) => { ketQua.textContent = e.message; });
    };
    form.addEventListener("submit", (e) => { e.preventDefault(); hien(Number(oSo.value)); });
    const nutRut = document.getElementById("xxRut");
    if (nutRut) nutRut.addEventListener("click", () => {
      const info = timBo(chon.value);
      const so = rutNgauNhien(info.soThe);
      oSo.value = String(so);
      hien(so);
    });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ganGiaoDien);
    else ganGiaoDien();
  }

  return { DANH_SACH, HANG, timBo, taiBo, docThe, rutNgauNhien, htmlThe, vanBanThe, docBoDaChon, luuBoDaChon, ganGiaoDien };
});
