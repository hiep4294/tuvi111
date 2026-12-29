/* Giải xăm đền chùa: chọn bộ xăm và số thẻ (hoặc rút ngẫu nhiên), xem thơ chữ Hán,
   âm Hán Việt, ý thơ và lời khuyên. Dữ liệu từng bộ nằm trong file riêng, chỉ tải khi cần. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.GiaiXam = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";

  const DANH_SACH = [
    { ma: "quan-am", ten: "Quan Âm (100 thẻ)", soThe: 100, src: "xam-quan-am.js?v=1.0.208420697", file: "./xam-quan-am.js", xacMinh: "Chưa xác minh: thơ chữ Hán chép theo bản lưu truyền, mới đối chiếu âm Hán Việt với một nguồn." },
    { ma: "quan-thanh", ten: "Quan Thánh Đế Quân (100 thẻ)", soThe: 100, src: "xam-quan-thanh.js?v=1.0.218699791", file: "./xam-quan-thanh.js", xacMinh: "Đã đối chiếu hai nguồn." },
    { ma: "thien-hau", ten: "Thiên Hậu (60 thẻ Giáp Tý)", soThe: 60, src: "xam-thien-hau.js?v=1.0.52480018", file: "./xam-thien-hau.js", xacMinh: "Chưa xác minh: mới đối chiếu một nguồn (temples.tw)." },
    { ma: "thien-hau-100", ten: "Thiên Hậu (100 thẻ)", soThe: 100, src: "xam-thien-hau-100.js?v=1.0.74395168", file: "./xam-thien-hau-100.js", xacMinh: "Đã đối chiếu hai nguồn." },
    { ma: "huynh-dai-tien", ten: "Huỳnh Đại Tiên (100 thẻ)", soThe: 100, src: "xam-huynh-dai-tien.js?v=1.0.38113385", file: "./xam-huynh-dai-tien.js", xacMinh: "Chưa xác minh: mới đối chiếu một nguồn (temples.tw)." },
    { ma: "lu-to", ten: "Lữ Tổ (60 thẻ Giáp Tý)", soThe: 60, src: "xam-lu-to.js?v=1.0.210999773", file: "./xam-lu-to.js", xacMinh: "Chưa xác minh: mới đối chiếu một nguồn (temples.tw)." },
    { ma: "nguyet-lao", ten: "Nguyệt Lão (100 thẻ cầu duyên)", soThe: 100, src: "xam-nguyet-lao.js?v=1.0.85058371", file: "./xam-nguyet-lao.js", xacMinh: "Đã đối chiếu hai nguồn." },
    { ma: "chu-sinh", ten: "Chú Sinh Nương Nương (30 thẻ cầu con)", soThe: 30, src: "xam-chu-sinh.js?v=1.0.56195490", file: "./xam-chu-sinh.js", xacMinh: "Chưa xác minh: mới có một nguồn (goodfate.tw), chưa so được với bản in ở miếu." },
    { ma: "huyen-thien", ten: "Huyền Thiên Thượng Đế (49 thẻ)", soThe: 49, src: "xam-huyen-thien.js?v=1.0.221128163", file: "./xam-huyen-thien.js", xacMinh: "Chưa xác minh: mới có một nguồn (goodfate.tw), chưa so được với bản in ở miếu." },
    { ma: "tho-dia", ten: "Thổ Địa, Phúc Đức Chính Thần (32 thẻ)", soThe: 32, src: "xam-tho-dia.js?v=1.0.259354964", file: "./xam-tho-dia.js", xacMinh: "Chưa xác minh: mới có một nguồn (goodfate.tw), chưa so được với bản in ở miếu." },
    { ma: "bao-sinh", ten: "Bảo Sinh Đại Đế (66 thẻ)", soThe: 66, src: "xam-bao-sinh.js?v=1.0.260792651", file: "./xam-bao-sinh.js", xacMinh: "Chưa xác minh: mới có một nguồn (goodfate.tw), chưa so được với bản in ở miếu." },
    { ma: "giang-dong-vuong", ten: "Giang Đông Vương (100 thẻ, Đạo Tạng)", soThe: 100, src: "xam-giang-dong-vuong.js?v=1.0.169726625", file: "./xam-giang-dong-vuong.js", xacMinh: "Chưa xác minh: chép từ Chính Thống Đạo Tạng bản Wikisource, chưa so với bản in." },
    { ma: "hong-an", ten: "Hồng Ân Chân Quân (53 thẻ, Đạo Tạng)", soThe: 53, src: "xam-hong-an.js?v=1.0.232629882", file: "./xam-hong-an.js", xacMinh: "Chưa xác minh: chép từ Chính Thống Đạo Tạng bản Wikisource, chưa so với bản in." },
    { ma: "chu-sinh-duong", ten: "Chú Sinh Đường (64 thẻ cầu con, Đạo Tạng)", soThe: 64, src: "xam-chu-sinh-duong.js?v=1.0.49304544", file: "./xam-chu-sinh-duong.js", xacMinh: "Chưa xác minh: chép từ Chính Thống Đạo Tạng bản Wikisource, chưa so với bản in." },
    { ma: "ve-phong", ten: "Vệ Phòng Thánh Mẫu (99 thẻ cầu con, Đạo Tạng)", soThe: 99, src: "xam-ve-phong.js?v=1.0.104504399", file: "./xam-ve-phong.js", xacMinh: "Chưa xác minh: chép từ Chính Thống Đạo Tạng bản Wikisource, chưa so với bản in." },
    { ma: "phu-thien", ten: "Phù Thiên Như Ý (120 thẻ, Đạo Tạng)", soThe: 120, src: "xam-phu-thien.js?v=1.0.93302560", file: "./xam-phu-thien.js", xacMinh: "Chưa xác minh: chép từ Chính Thống Đạo Tạng bản Wikisource, chưa so với bản in." },
    { ma: "tu-thanh", ten: "Tứ Thánh Chân Quân (49 thẻ, Đạo Tạng)", soThe: 49, src: "xam-tu-thanh.js?v=1.0.197676876", file: "./xam-tu-thanh.js", xacMinh: "Chưa xác minh: chép từ Chính Thống Đạo Tạng bản Wikisource, chưa so với bản in." },
    { ma: "huyen-chan", ten: "Huyền Chân Linh Ứng (365 thẻ, Đạo Tạng)", soThe: 365, src: "xam-huyen-chan.js?v=1.0.87070477", file: "./xam-huyen-chan.js", xacMinh: "Chưa xác minh: chép từ Chính Thống Đạo Tạng bản Wikisource, chưa so với bản in." },
    { ma: "linh-ky", ten: "Linh Kỳ Kinh (125 quẻ, gieo 12 quân cờ)", soThe: 125, src: "xam-linh-ky.js?v=1.0.171956266", file: "./xam-linh-ky.js", gieo: "12 quân", xacMinh: "Đã đối chiếu hai bản (bản lưu truyền và bản Tứ khố toàn thư, đều trên Wikisource), chưa so với bản in." },
  ];

  const HANG = {
    "Thượng": "Thẻ tốt: việc cầu dễ thuận, vẫn nên giữ lòng ngay và làm đến nơi đến chốn.",
    "Đại": "Thẻ tốt: việc cầu dễ thuận, vẫn nên giữ lòng ngay và làm đến nơi đến chốn.",
    "Cát": "Thẻ tốt: việc cầu dễ thuận, vẫn nên giữ lòng ngay và làm đến nơi đến chốn.",
    "Bình": "Thẻ trung bình: được mất xen nhau, làm từ từ và cẩn thận thì ổn.",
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

  /** Linh Kỳ Kinh: gieo 12 quân (4 thượng, 4 trung, 4 hạ), đếm quân ngửa rồi suy ra số quẻ. */
  function queTuQuan(thuong, trung, ha) {
    if (thuong && trung && ha) return (thuong - 1) * 16 + (trung - 1) * 4 + ha;
    if (thuong && trung) return 64 + (thuong - 1) * 4 + trung;
    if (trung && ha) return 80 + (trung - 1) * 4 + ha;
    if (thuong && ha) return 96 + (thuong - 1) * 4 + ha;
    if (thuong) return 112 + thuong;
    if (trung) return 116 + trung;
    return ha ? 120 + ha : 125;
  }
  function gieoLinhKy(rand) {
    const demNgua = () => { let n = 0; for (let i = 0; i < 4; i++) n += rutNgauNhien(2, rand) - 1; return n; };
    return queTuQuan(demNgua(), demNgua(), demNgua());
  }
  const rutThe = (info, rand) => (info.gieo ? gieoLinhKy(rand) : rutNgauNhien(info.soThe, rand));

  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  function htmlThe(bo, t) {
    const xacMinh = timBo(bo.ma)?.xacMinh;
    const lop = xacMinh?.startsWith("Chưa xác minh") ? "chua" : "du";
    return `<section class="card lich-block xam-the">
  <h2>${[`Thẻ số ${t.so}`, t.hang, t.tich].filter(Boolean).map(esc).join(" · ")}</h2>
  <div class="xam-tho">
    <p lang="zh-Hant">${t.tho.map(esc).join("<br>")}</p>
    <p><em>${t.am.map(esc).join("<br>")}</em></p>
  </div>
  <p><strong>Ý thơ:</strong> ${esc(t.y)}</p>
  <p><strong>Lời khuyên:</strong> ${esc(t.khuyen)}</p>
  <p class="lich-note">${esc(t.nhanHang)}</p>${bo.diBan && bo.diBan[t.so] ? `
  <p class="lich-note"><strong>Dị bản:</strong> ${esc(bo.diBan[t.so])}. Ứng dụng chọn chữ hợp nghĩa, hợp vần.</p>` : ""}
  <p class="lich-note">${esc(bo.ten)}. ${esc(bo.thuongDung)} Nguồn thơ: ${esc(bo.nguon)}. Ý thơ và lời khuyên do ứng dụng tự viết; mỗi nơi có thể giải khác.</p>
  ${xacMinh ? `<p class="xac-minh ${lop}">${esc(xacMinh)}</p>` : ""}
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
      t.nhanHang,
      timBo(bo.ma)?.xacMinh
    ].filter(Boolean).join("\n");
  }

  const KHOA_BO = "tuvi.giaixam.bo";
  function docBoDaChon(kho) {
    try { const ma = kho && kho.getItem(KHOA_BO); return timBo(ma) ? ma : null; } catch (_) { return null; }
  }
  function luuBoDaChon(kho, ma) {
    try { if (kho && timBo(ma)) kho.setItem(KHOA_BO, ma); } catch (_) { /* chế độ riêng tư: bỏ qua */ }
  }

  /** Lịch sử thẻ đã xem: lưu trên máy này, tối đa 20 thẻ, mới nhất trước. */
  const KHOA_LS = "tuvi.giaixam.lichsu";
  const MAX_LS = 20;
  function docLichSu(kho) {
    try {
      const ds = JSON.parse((kho && kho.getItem(KHOA_LS)) || "[]");
      if (!Array.isArray(ds)) return [];
      return ds.filter((x) => x && timBo(x.ma) && Number.isInteger(x.so) && x.so >= 1 && x.so <= timBo(x.ma).soThe && Number.isFinite(x.t)).slice(0, MAX_LS);
    } catch (_) { return []; }
  }
  function themLichSu(kho, ma, so, t = Date.now()) {
    const ds = [{ ma, so, t }, ...docLichSu(kho).filter((x) => !(x.ma === ma && x.so === so))].slice(0, MAX_LS);
    try { if (kho) kho.setItem(KHOA_LS, JSON.stringify(ds)); } catch (_) { /* bỏ qua */ }
    return ds;
  }
  function xoaLichSu(kho) { try { if (kho) kho.removeItem(KHOA_LS); } catch (_) { /* bỏ qua */ } }
  const tenNgan = (ma) => (timBo(ma)?.ten || ma).replace(/\s*\(.*\)$/, "");
  const gioNgan = (t) => { const d = new Date(t); const p = (n) => String(n).padStart(2, "0"); return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`; };

  /** Đường link tới một thẻ: phần # không gửi lên máy chủ. */
  function maLink(ma, so) { return `#xam=${ma}-${so}`; }
  function giaiMaLink(hash) {
    const m = /^#xam=([a-z-]+)-(\d{1,3})$/.exec(String(hash || ""));
    if (!m) return null;
    const info = timBo(m[1]);
    const so = Number(m[2]);
    if (!info || so < 1 || so > info.soThe) return null;
    return { ma: info.ma, so };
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
    const oLichSu = document.getElementById("xxLichSu");
    const veLichSu = () => {
      if (!oLichSu) return;
      const ds = docLichSu(kho);
      oLichSu.innerHTML = ds.length ? `<details class="lich-block"><summary>Thẻ đã xem gần đây (${ds.length}), lưu trên máy này</summary>
        <ul class="xam-lichsu">${ds.map((x) => `<li><button type="button" data-ma="${esc(x.ma)}" data-so="${x.so}">${esc(tenNgan(x.ma))} · thẻ ${x.so}</button> <small>${esc(gioNgan(x.t))}</small></li>`).join("")}</ul>
        <p><button type="button" class="xam-xoa-ls">Xóa lịch sử</button></p></details>` : "";
    };
    if (oLichSu) oLichSu.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.classList.contains("xam-xoa-ls")) { xoaLichSu(kho); veLichSu(); return; }
      if (!b.dataset.ma) return;
      chon.value = b.dataset.ma;
      capNhatMax();
      oSo.value = b.dataset.so;
      hien(Number(b.dataset.so));
    });
    veLichSu();
    const hien = (so) => {
      const info = timBo(chon.value);
      ketQua.textContent = "Đang tải bộ xăm…";
      taiBo(info.ma).then((bo) => {
        const t = docThe(bo, so);
        if (!t) { ketQua.innerHTML = `<p class="lich-note">Số thẻ phải từ 1 đến ${bo.soThe}.</p>`; return; }
        themLichSu(kho, bo.ma, t.so);
        veLichSu();
        ketQua.innerHTML = htmlThe(bo, t) + `<p><button type="button" class="xam-chep">Sao chép lời giải</button> <button type="button" class="xam-link">Sao chép đường link</button> <span class="lich-note xam-chep-tb" aria-live="polite"></span></p>`;
        const nut = ketQua.querySelector(".xam-chep");
        const tb = ketQua.querySelector(".xam-chep-tb");
        const chep = (chu, loiThay) => {
          const xong = () => { tb.textContent = "Đã sao chép."; };
          const loi = () => { tb.textContent = loiThay; };
          if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(chu).then(xong, loi);
          else loi();
        };
        nut.addEventListener("click", () => chep(vanBanThe(bo, t), "Máy không cho sao chép tự động; hãy chọn chữ rồi sao chép."));
        const link = location.origin + location.pathname + maLink(bo.ma, t.so);
        ketQua.querySelector(".xam-link").addEventListener("click", () => chep(link, "Máy không cho sao chép tự động. Đường link: " + link));
      }).catch((e) => { ketQua.textContent = e.message; });
    };
    form.addEventListener("submit", (e) => { e.preventDefault(); hien(Number(oSo.value)); });
    const nutRut = document.getElementById("xxRut");
    if (nutRut) nutRut.addEventListener("click", () => {
      const info = timBo(chon.value);
      const so = rutThe(info);
      oSo.value = String(so);
      hien(so);
    });
    const moTuLink = () => {
      const l = giaiMaLink(location.hash);
      if (!l) return;
      chon.value = l.ma;
      capNhatMax();
      oSo.value = String(l.so);
      const nutTab = document.querySelector('.tab-button[data-tab="xinxam"]');
      if (nutTab) nutTab.click();
      hien(l.so);
    };
    // Chờ trang tải xong để app.js đã gắn sự kiện chuyển tab.
    if (document.readyState === "complete") moTuLink();
    else addEventListener("load", moTuLink, { once: true });
    addEventListener("hashchange", moTuLink);
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ganGiaoDien);
    else ganGiaoDien();
  }

  return { DANH_SACH, HANG, timBo, taiBo, docThe, rutNgauNhien, rutThe, queTuQuan, htmlThe, vanBanThe, docBoDaChon, luuBoDaChon, docLichSu, themLichSu, xoaLichSu, maLink, giaiMaLink, ganGiaoDien };
});
