/* Tra cứu di tích, thần Phật được thờ và điển tích. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.DinhDenChua = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";

  const LOAI = { chua: "Chùa", den: "Đền", dinh: "Đình", phu: "Phủ", mieu: "Miếu", khac: "Khác" };
  const NHOM = { "gia-dinh": "Gia đình", "le-tet": "Lễ tết", "dinh-chua": "Đình chùa", "tin-nguong": "Tín ngưỡng" };
  const MA = /^[a-z0-9-]+$/;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function boDau(s) {
    return String(s ?? "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");
  }

  // 34 tỉnh, thành từ 1/7/2025; tên cũ quy về tỉnh mới để lọc được cả địa chỉ ghi kiểu cũ.
  const TINH = ["An Giang", "Bắc Ninh", "Cà Mau", "Cao Bằng", "Cần Thơ", "Đà Nẵng", "Đắk Lắk", "Điện Biên", "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Nội", "Hà Tĩnh", "Hải Phòng", "Hồ Chí Minh", "Huế", "Hưng Yên",
    "Khánh Hòa", "Lai Châu", "Lạng Sơn", "Lào Cai", "Lâm Đồng", "Nghệ An", "Ninh Bình", "Phú Thọ", "Quảng Ngãi", "Quảng Ninh", "Quảng Trị", "Sơn La", "Tây Ninh", "Thái Nguyên", "Thanh Hóa", "Tuyên Quang", "Vĩnh Long"];
  const TINH_CU = { "Hà Giang": "Tuyên Quang", "Yên Bái": "Lào Cai", "Bắc Kạn": "Thái Nguyên", "Vĩnh Phúc": "Phú Thọ", "Hòa Bình": "Phú Thọ", "Bắc Giang": "Bắc Ninh", "Thái Bình": "Hưng Yên", "Hải Dương": "Hải Phòng",
    "Hà Nam": "Ninh Bình", "Nam Định": "Ninh Bình", "Quảng Bình": "Quảng Trị", "Quảng Nam": "Đà Nẵng", "Kon Tum": "Quảng Ngãi", "Bình Định": "Gia Lai", "Ninh Thuận": "Khánh Hòa", "Đắk Nông": "Lâm Đồng", "Bình Thuận": "Lâm Đồng",
    "Phú Yên": "Đắk Lắk", "Bình Dương": "Hồ Chí Minh", "Bà Rịa": "Hồ Chí Minh", "Vũng Tàu": "Hồ Chí Minh", "Bình Phước": "Đồng Nai", "Long An": "Tây Ninh", "Sóc Trăng": "Cần Thơ", "Hậu Giang": "Cần Thơ",
    "Bến Tre": "Vĩnh Long", "Trà Vinh": "Vĩnh Long", "Tiền Giang": "Đồng Tháp", "Bạc Liêu": "Cà Mau", "Kiên Giang": "An Giang", "Thừa Thiên": "Huế" };
  // Giữ dấu để "Tân Huề" không thành Huế; chỉ đưa hai cách đặt dấu "hoà", "hoá" về một.
  const chuanTinh = (s) => String(s ?? "").normalize("NFC").toLowerCase().replace(/oà/g, "òa").replace(/oá/g, "óa");
  const mauTinh = (ds) => ds.map(([ten, ve]) => [new RegExp("(?<!\\p{L})" + chuanTinh(ten) + "(?!\\p{L})", "gu"), ve]);
  const MAU_MOI = mauTinh(TINH.map((t) => [t, t])), MAU_CU = mauTinh(Object.entries(TINH_CU));
  function tinhCua(noi) {
    const chu = chuanTinh(noi);
    for (const mau of [MAU_MOI, MAU_CU]) {
      let cuoi = -1, tinh = "";
      for (const [re, ve] of mau) for (const m of chu.matchAll(re)) if (m.index > cuoi) { cuoi = m.index; tinh = ve; }
      if (tinh) return tinh;
    }
    return "";
  }
  // Tháng âm lịch nêu trong phần thời gian của lễ hội: "tháng Giêng", "rằm tháng 8"...
  // Bỏ qua tháng ghi kèm "dương lịch". Chỉ đọc chữ "tháng ...", không đoán từ ngày số.
  const TEN_THANG = { "gieng": 1, "mot": 1, "hai": 2, "ba": 3, "tu": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8, "chin": 9,
    "muoi": 10, "muoi mot": 11, "muoi hai": 12, "chap": 12 };
  const MAU_THANG = /(?<![a-z])thang\s+(muoi mot|muoi hai|muoi|gieng|chap|mot|hai|ba|tu|nam|sau|bay|tam|chin|\d{1,2})(?![a-z0-9])/g;
  function thangCua(chu) {
    const s = boDau(chu), ra = new Set();
    for (const m of s.matchAll(MAU_THANG)) {
      if (/^[^.;]{0,20}duong lich/.test(s.slice(m.index + m[0].length))) continue;
      const so = /^\d+$/.test(m[1]) ? Number(m[1]) : TEN_THANG[m[1]];
      if (so >= 1 && so <= 12) ra.add(so);
    }
    // "20/1 âm lịch", "29/8 đến 1/9 âm lịch": tháng đứng sau dấu gạch chéo, có ghi âm lịch ngay sau.
    for (const m of s.matchAll(/(?<![\d/])\d{1,2}\/(\d{1,2})(?![\d/])(?=[^.;]{0,20}am lich)/g)) {
      const so = Number(m[1]);
      if (so >= 1 && so <= 12) ra.add(so);
    }
    if (/tet nguyen dan|(?:mung|mong) \d+ tet/.test(s)) ra.add(1);
    return ra;
  }
  // Tháng âm lịch hiện tại và tháng sau, theo giờ Việt Nam (UTC+7), dạng "11,12" để lọc lễ hội sắp tới.
  // Tháng nhuận tính như tháng thường cùng số. Thiếu bộ đổi lịch thì trả "".
  function thangSapToi(bayGio, L) {
    if (!L || typeof L.solarToLunar !== "function") return "";
    const vn = new Date(bayGio.getTime() + 7 * 3600e3);
    const am = L.solarToLunar(vn.getUTCDate(), vn.getUTCMonth() + 1, vn.getUTCFullYear());
    const m = Number(am && am.month);
    if (!(m >= 1 && m <= 12)) return "";
    return `${m},${m % 12 + 1}`;
  }
  // Mục mới chỉ có tên trong danh sách, chưa có lịch sử.
  const soSai = (muc) => !muc.lichSu || /Danh sách chưa ghi niên đại/.test(muc.lichSu || "");

  // ds: các mục lấy từ danh sách di tích (dinh-den-chua-ds-*.js), chỉ là di tích.
  function gopDuLieu(data, co, moRong, ds) {
    const gop = { ...data };
    for (const k of Object.keys(VE_MUC)) {
      gop[k] = [...(data[k] || []), ...(co?.[k] || []), ...(moRong?.[k] || []), ...(k === "diTich" && Array.isArray(ds) ? ds : [])];
    }
    return gop;
  }

  const trangThai = (chu) => /^da doi chieu\b/.test(boDau(chu).trim()) ? "du" : "chua";
  const chiMuc = new WeakMap();
  function lapChiMuc(data) {
    if (chiMuc.has(data)) return chiMuc.get(data);
    const theoMa = new Map((data.diTich || []).map((d) => [d.ma, d]));
    const bang = new Map();
    for (const k of Object.keys(VE_MUC)) {
      for (const m of data[k] || []) {
        const noiTho = (m.thoO || []).map((noi) => {
          const d = theoMa.get(noi);
          return d ? d.ten + " " + d.noi : noi;
        });
        const chu = boDau([m.ten, m.noi, ...(m.tho || []), m.lichSu, m.truyenThuyet, m.leHoi,
          m.hieu, m.suTich, ...noiTho, m.ngayVia, m.chuHan, m.ke, m.yNghia,
          m.thoiGian, m.luuY, NHOM[m.nhom]].filter(Boolean).join(" "));
        bang.set(m, { chu, xacMinh: trangThai(m.xacMinh), tinh: m.noi ? tinhCua(m.noi) : "",
          thang: k === "leHoi" ? thangCua(m.thoiGian) : null });
      }
    }
    chiMuc.set(data, bang);
    return bang;
  }

  function loc(data, { loaiMuc = "diTich", loai = "", nhom = "", xacMinh = "", tinh = "", thang = "", tim = "" } = {}) {
    if (!data || !Object.prototype.hasOwnProperty.call(VE_MUC, loaiMuc)) return [];
    const ds = data[loaiMuc] || [], bang = lapChiMuc(data);
    const tuKhoa = boDau(tim).trim().split(/\s+/).filter(Boolean);
    return ds.filter((muc) => {
      if (loaiMuc === "diTich" && loai && loai !== "tat-ca" && muc.loai !== loai) return false;
      if (loaiMuc === "tucLe" && nhom && muc.nhom !== nhom) return false;
      const { chu, xacMinh: nhan, tinh: noi, thang: cacThang } = bang.get(muc);
      if (tinh && (loaiMuc === "diTich" || loaiMuc === "leHoi") && noi !== tinh) return false;
      if (thang && loaiMuc === "leHoi" && !String(thang).split(",").some((t) => cacThang?.has(Number(t)))) return false;
      if (xacMinh && nhan !== xacMinh) return false;
      return tuKhoa.every((tu) => chu.includes(tu));
    });
  }

  function giaiMaLink(hash) {
    return /^#ditich=([a-z0-9-]+)$/.exec(String(hash ?? ""))?.[1] || null;
  }

  function linkNguon({ ten, url }) {
    if (typeof url !== "string" || !/^https:\/\//i.test(url)) return "";
    try {
      new URL(url);
    } catch {
      return "";
    }
    return `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(ten || url)}</a></li>`;
  }

  const dong = (nhan, chu) => chu ? `<p><strong>${nhan}:</strong> ${esc(chu)}</p>` : "";
  function voThe(muc, than = "") {
    return `<details class="card lich-block" data-ma="${esc(muc.ma)}"><summary>${esc(muc.ten)}</summary>${than}</details>`;
  }
  function thanThe(muc, noiDung) {
    const xacMinh = muc.xacMinh || "";
    const lop = trangThai(xacMinh);
    const nguon = (muc.nguon || []).map(linkNguon).join("");
    return `${noiDung}
  ${muc.khan && MA.test(muc.khan) ? `<p><a class="secondary-button ditich-khan" href="#vankhan=${esc(muc.khan)}">Mở bài khấn</a></p>` : ""}
  ${xacMinh ? `<p class="xac-minh ${lop}">${esc(xacMinh)}</p>` : ""}
  ${nguon ? `<h3>Nguồn</h3><ul>${nguon}</ul>` : ""}`;
  }

  function htmlDiTich(muc) {
    const loai = Object.prototype.hasOwnProperty.call(LOAI, muc.loai) ? LOAI[muc.loai] : muc.loai;
    return thanThe(muc, dong("Loại", loai) + dong("Địa điểm", muc.noi) +
      dong("Thờ", (muc.tho || []).filter(Boolean).join(", ")) + dong("Lịch sử", muc.lichSu) +
      dong("Truyền thuyết", muc.truyenThuyet) + dong("Lễ hội", muc.leHoi));
  }

  function htmlThan(muc, diTich = []) {
    const noiTho = (muc.thoO || []).filter(Boolean).map((ma) => {
      const d = diTich.find((x) => x.ma === ma);
      const ten = esc(d?.ten || ma);
      return d && MA.test(ma) ? `<a href="#ditich=${esc(ma)}">${ten}</a>` : ten;
    });
    return thanThe(muc, dong("Hiệu", muc.hieu) + dong("Sự tích", muc.suTich) +
      (noiTho.length ? `<p><strong>Thờ ở:</strong> ${noiTho.join(", ")}</p>` : "") + dong("Ngày vía", muc.ngayVia));
  }

  function htmlDienTich(muc) {
    return thanThe(muc, dong("Chữ Hán", muc.chuHan) + dong("Điển tích", muc.ke) + dong("Ý nghĩa", muc.yNghia));
  }

  function htmlTucLe(muc) {
    const nhom = Object.prototype.hasOwnProperty.call(NHOM, muc.nhom) ? NHOM[muc.nhom] : muc.nhom;
    return thanThe(muc, dong("Nhóm", nhom) + dong("Tục lệ", muc.ke) + dong("Lưu ý", muc.luuY));
  }

  function htmlLeHoi(muc) {
    return thanThe(muc, dong("Địa điểm", muc.noi) + dong("Thời gian", muc.thoiGian) + dong("Lễ hội", muc.ke));
  }
  const VE_MUC = { diTich: htmlDiTich, than: htmlThan, dienTich: htmlDienTich, tucLe: htmlTucLe, leHoi: htmlLeHoi };

  function ganGiaoDien() {
    const $ = (id) => document.getElementById(id);
    const khung = $("tab-ditich");
    if (!khung || !root.DinhDenChuaData || khung.dataset.bound) return;
    khung.dataset.bound = "1";
    const co = typeof DINH_DEN_CHUA_CO === "undefined" ? undefined : DINH_DEN_CHUA_CO;
    const data = gopDuLieu(root.DinhDenChuaData, co, root.DINH_DEN_CHUA_MO_RONG, root.DINH_DEN_CHUA_DS);
    const theoMa = new Map(Object.values(VE_MUC).length && Object.keys(VE_MUC)
      .flatMap((k) => data[k].map((m) => [m.ma, { k, m }])));

    const muc = $("dtMuc"), loai = $("dtLoai"), tim = $("dtTim"), ds = $("dtDanhSach");
    const nhom = $("dtNhom"), xacMinh = $("dtXacMinh"), tinh = $("dtTinh"), thang = $("dtThang");
    // Lựa chọn "tháng này và tháng sau": ghi rõ tên hai tháng âm; bỏ đi nếu chưa có bộ đổi lịch.
    const chonSapToi = thang?.querySelector('option[value="sap-toi"]');
    if (chonSapToi) {
      const hai = thangSapToi(new Date(), root.LichNgayTot);
      if (!hai) chonSapToi.remove();
      else {
        const ten = hai.split(",").map((t) => thang.querySelector(`option[value="${t}"]`)?.textContent.replace(/^Tháng /, "")).filter(Boolean);
        chonSapToi.textContent = `Tháng này và tháng sau (${ten.join(", ")})`;
      }
    }
    const demTinh = new Map();
    for (const m of data.diTich) { const t = tinhCua(m.noi); demTinh.set(t, (demTinh.get(t) || 0) + 1); }
    tinh?.insertAdjacentHTML("beforeend", TINH.filter((t) => demTinh.has(t)).map((t) => `<option value="${esc(t)}">${esc(t)} (${demTinh.get(t)})</option>`).join(""));
    const them = $("dtXemThem"), buoc = 60;
    let ketQua = [], hen, truocIn = null;
    const veThem = (den) => {
      const tiep = ketQua.slice(ds.children.length, den);
      if (tiep.length) ds.insertAdjacentHTML("beforeend", tiep.map((m) => voThe(m)).join(""));
      them.hidden = ds.children.length >= ketQua.length;
    };
    const ve = () => {
      clearTimeout(hen);
      hen = undefined;
      const loaiMuc = muc.value;
      $("dtLoaiWrap").hidden = loaiMuc !== "diTich";
      $("dtNhomWrap").hidden = loaiMuc !== "tucLe";
      if ($("dtTinhWrap")) $("dtTinhWrap").hidden = loaiMuc !== "diTich" && loaiMuc !== "leHoi";
      if ($("dtThangWrap")) $("dtThangWrap").hidden = loaiMuc !== "leHoi";
      ketQua = loc(data, { loaiMuc, loai: loai.value, nhom: nhom.value, xacMinh: xacMinh.value, tinh: tinh?.value || "",
        thang: loaiMuc === "leHoi" ? (thang?.value === "sap-toi" ? thangSapToi(new Date(), root.LichNgayTot) : thang?.value || "") : "",
        tim: tim.value });
      if (loaiMuc === "diTich") ketQua.sort((a, b) => soSai(a) - soSai(b));
      $("dtDem").textContent = `${ketQua.length} mục`;
      ds.innerHTML = "";
      veThem(buoc);
    };
    const napThan = (the) => {
      const mucThe = theoMa.get(the.dataset.ma);
      if (!mucThe || the.dataset.daNap) return;
      the.insertAdjacentHTML("beforeend", VE_MUC[mucThe.k](mucThe.m, data.diTich));
      the.dataset.daNap = "1";
    };
    ds.addEventListener("toggle", (e) => { if (e.target.open) napThan(e.target); }, true);
    them.addEventListener("click", () => veThem(ds.children.length + buoc));
    for (const chon of [muc, loai, nhom, xacMinh, tinh, thang].filter(Boolean)) chon.addEventListener("change", ve);
    tim.addEventListener("input", () => {
      clearTimeout(hen);
      hen = setTimeout(ve, 120);
    });
    addEventListener("beforeprint", () => {
      if (truocIn !== null) return;
      if (hen !== undefined) ve();
      truocIn = ds.children.length;
      veThem(ketQua.length);
      for (const the of ds.children) if (the.open) napThan(the);
    });
    addEventListener("afterprint", () => {
      if (truocIn === null) return;
      while (ds.children.length > truocIn) ds.lastElementChild.remove();
      truocIn = null;
      them.hidden = ds.children.length >= ketQua.length;
    });

    const moTuLink = () => {
      let ma = giaiMaLink(location.hash);
      if (!ma) return;
      if (!theoMa.has(ma)) ma = ma.replace(/-2$/, ""); // link cũ của ba mục trùng đã gộp
      const loaiMuc = theoMa.get(ma)?.k;
      if (!loaiMuc) return;
      muc.value = loaiMuc;
      for (const boLoc of [loai, nhom, xacMinh, tinh, thang, tim].filter(Boolean)) boLoc.value = "";
      ve();
      const viTri = ketQua.findIndex((m) => m.ma === ma);
      veThem(buoc * Math.ceil((viTri + 1) / buoc));
      document.querySelector('.tab-button[data-tab="ditich"]')?.click();
      const the = Array.from(ds.children).find((x) => x.dataset.ma === ma);
      if (the) {
        the.open = true;
        napThan(the);
        the.querySelector("summary")?.focus({ preventScroll: true });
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

  const caThe = (veThan) => (m, ds) => voThe(m, veThan(m, ds));
  return { boDau, gopDuLieu, tinhCua, thangCua, thangSapToi, TINH, loc, htmlDiTich: caThe(htmlDiTich), htmlThan: caThe(htmlThan),
    htmlDienTich: caThe(htmlDienTich), htmlTucLe: caThe(htmlTucLe), htmlLeHoi: caThe(htmlLeHoi), giaiMaLink, ganGiaoDien };
});
