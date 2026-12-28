/* Tra cứu di tích, thần Phật được thờ và điển tích. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.DinhDenChua = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";

  const LOAI = { chua: "Chùa", den: "Đền", dinh: "Đình", phu: "Phủ", mieu: "Miếu", khac: "Khác" };
  const MA = /^[a-z0-9-]+$/;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function boDau(s) {
    return String(s ?? "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");
  }

  function loc(data, { loaiMuc = "diTich", loai = "", tim = "" } = {}) {
    const ds = Object.prototype.hasOwnProperty.call(VE_MUC, loaiMuc) ? data?.[loaiMuc] || [] : [];
    const tuKhoa = boDau(tim).trim().split(/\s+/).filter(Boolean);
    return ds.filter((muc) => {
      if (loaiMuc === "diTich" && loai && loai !== "tat-ca" && muc.loai !== loai) return false;
      const noiTho = loaiMuc === "than" ? (data.diTich || []).filter((d) => muc.thoO?.includes(d.ma)) : [];
      const chu = boDau([muc.ten, muc.noi, ...(muc.tho || []), muc.truyenThuyet, muc.hieu, muc.suTich,
        ...noiTho.flatMap((d) => [d.ten, d.noi]), muc.chuHan, muc.ke, muc.yNghia].filter(Boolean).join(" "));
      return tuKhoa.every((tu) => chu.includes(tu));
    });
  }

  function giaiMaLink(hash) {
    return /^#ditich=([a-z0-9-]+)$/.exec(String(hash ?? ""))?.[1] || null;
  }

  function linkNguon({ ten, url }) {
    if (typeof url !== "string" || !url.startsWith("https://")) return "";
    try {
      new URL(url);
    } catch {
      return "";
    }
    return `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(ten || url)}</a></li>`;
  }

  const dong = (nhan, chu) => chu ? `<p><strong>${nhan}:</strong> ${esc(chu)}</p>` : "";
  function khoi(muc, noiDung) {
    const xacMinh = muc.xacMinh || "";
    const lop = xacMinh.startsWith("Chưa xác minh") ? "chua" : "du";
    const nguon = (muc.nguon || []).map(linkNguon).join("");
    return `<details class="card lich-block"${muc.ma ? ` data-ma="${esc(muc.ma)}"` : ""}>
  <summary>${esc(muc.ten || "")}</summary>
  ${noiDung}
  ${muc.khan && MA.test(muc.khan) ? `<p><a class="secondary-button ditich-khan" href="#vankhan=${esc(muc.khan)}">Mở bài khấn</a></p>` : ""}
  ${xacMinh ? `<p class="xac-minh ${lop}">${esc(xacMinh)}</p>` : ""}
  ${nguon ? `<h3>Nguồn</h3><ul>${nguon}</ul>` : ""}
</details>`;
  }

  function htmlDiTich(muc) {
    const loai = Object.prototype.hasOwnProperty.call(LOAI, muc.loai) ? LOAI[muc.loai] : muc.loai;
    return khoi(muc, dong("Loại", loai) + dong("Địa điểm", muc.noi) +
      dong("Thờ", (muc.tho || []).filter(Boolean).join(", ")) + dong("Lịch sử", muc.lichSu) +
      dong("Truyền thuyết", muc.truyenThuyet) + dong("Lễ hội", muc.leHoi));
  }

  function htmlThan(muc, diTich = []) {
    const noiTho = (muc.thoO || []).filter(Boolean).map((ma) => {
      const d = diTich.find((x) => x.ma === ma);
      const ten = esc(d?.ten || ma);
      return d && MA.test(ma) ? `<a href="#ditich=${esc(ma)}">${ten}</a>` : ten;
    });
    return khoi(muc, dong("Hiệu", muc.hieu) + dong("Sự tích", muc.suTich) +
      (noiTho.length ? `<p><strong>Thờ ở:</strong> ${noiTho.join(", ")}</p>` : "") + dong("Ngày vía", muc.ngayVia));
  }

  function htmlDienTich(muc) {
    return khoi(muc, dong("Chữ Hán", muc.chuHan) + dong("Điển tích", muc.ke) + dong("Ý nghĩa", muc.yNghia));
  }

  const VE_MUC = { diTich: htmlDiTich, than: htmlThan, dienTich: htmlDienTich };

  function ganGiaoDien() {
    const $ = (id) => document.getElementById(id);
    const khung = $("tab-ditich");
    const data = root.DinhDenChuaData;
    if (!khung || !data || khung.dataset.bound) return;
    khung.dataset.bound = "1";

    const muc = $("dtMuc"), loai = $("dtLoai"), tim = $("dtTim"), ds = $("dtDanhSach");
    const ve = () => {
      const loaiMuc = muc.value;
      $("dtLoaiWrap").hidden = loaiMuc !== "diTich";
      const ketQua = loc(data, { loaiMuc, loai: loai.value, tim: tim.value });
      $("dtDem").textContent = `${ketQua.length} mục`;
      ds.innerHTML = ketQua.map((x) => VE_MUC[loaiMuc](x, data.diTich)).join("");
    };
    muc.addEventListener("change", ve);
    loai.addEventListener("change", ve);
    tim.addEventListener("input", ve);

    const moTuLink = () => {
      const ma = giaiMaLink(location.hash);
      if (!ma || !data.diTich.some((d) => d.ma === ma)) return;
      muc.value = "diTich";
      loai.value = "";
      tim.value = "";
      ve();
      document.querySelector('.tab-button[data-tab="ditich"]')?.click();
      const the = Array.from(ds.children).find((x) => x.dataset.ma === ma);
      if (the) {
        the.open = true;
        the.scrollIntoView({ block: "nearest" });
      }
    };
    ds.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || link.hash !== location.hash) return;
      e.preventDefault();
      // Bấm lại cùng link khi hash chưa đổi vẫn mở đúng bài hoặc di tích.
      if (giaiMaLink(link.hash)) moTuLink();
      else root.dispatchEvent(new Event("hashchange"));
    });
    ve();
    if (document.readyState === "complete") moTuLink();
    else addEventListener("load", moTuLink, { once: true });
    addEventListener("hashchange", moTuLink);
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ganGiaoDien);
    else ganGiaoDien();
  }

  return { boDau, loc, htmlDiTich, htmlThan, htmlDienTich, giaiMaLink, ganGiaoDien };
});
