/* Số liệu cho các mặt la bàn khác ngoài Bát trạch (phần vẽ ở la-ban-mat.js). Không đụng tới trang.
 * - Ba bàn châm: chính châm (địa bàn) là 24 sơn thường dùng; trung châm (nhân bàn) lệch 7,5° ngược kim đồng hồ; phùng châm (thiên bàn) lệch 7,5° thuận kim.
 * - Xuyên sơn 72 long: mỗi sơn 3 ô 5°, Giáp Tý ở ô cuối sơn Nhâm; ô giữa của 8 can và 4 quái để trống.
 * - Thấu địa 60 long: mỗi ô 6°, Giáp Tý bắt đầu từ đầu sơn Nhâm. Cả hai vòng dùng tuần Bính Tý và Canh Tý.
 * - Độ ghi trên mọi mặt là Bắc từ. Hướng thật = hướng Bắc từ + độ từ thiên. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const coNode = typeof module !== "undefined" && module.exports, lay = (ten, tep) => root[ten] || (coNode ? require(tep) : null);
  const B = lay("LaBan", "./la-ban.js"), V = lay("VanHan", "./van-han.js"), H = lay("HuyenKhong", "./huyen-khong.js"), T = lay("ThienVan", "./thien-van.js");
  const g360 = B.chuanGoc, SO_LAC = [1, 8, 3, 4, 9, 2, 7, 6]; // theo thứ tự B.CUNG
  const son = (ten) => B.SON.find((s) => s.ten === ten), hoa = (i) => ({ i, ten: V.canChiNam(1984 + i), napAm: V.napAm(1984 + i).ten, hanh: V.napAm(1984 + i).hanh });

  /* ---------- Các vòng của la kinh cổ ---------- */
  const trungCham = (d) => B.sonTai(d + 7.5), phungCham = (d) => B.sonTai(d - 7.5);
  const TUAN = ["Giáp Tý", "Bính Tý", "Mậu Tý", "Canh Tý", "Nhâm Tý"], tuanDung = (o) => o === 1 || o === 3;
  /** Ô thứ k của vòng 72 long (k = 0 là Giáp Tý, bắt đầu ở 347,5°); ô trống trả về ten rỗng. */
  const xuyenSon = (k) => { const chi = Math.floor(k / 6), o = k % 6; return { k, tu: g360(347.5 + k * 5), rong: 5, ...(o === 5 ? { ten: "", dung: false, tuan: "" } : { ...hoa(chi + 12 * o), dung: tuanDung(o), tuan: TUAN[o] }) }; };
  /** Ô thứ k của vòng 60 long (k = 0 là Giáp Tý, bắt đầu ở 337,5°). */
  const thauDia = (k) => { const o = k % 5; return { k, tu: g360(337.5 + k * 6), rong: 6, ...hoa(Math.floor(k / 5) + 12 * o), dung: tuanDung(o), tuan: TUAN[o] }; };
  const xuyenSonTai = (d) => xuyenSon(Math.floor(g360(d - 347.5) / 5) % 72), thauDiaTai = (d) => thauDia(Math.floor(g360(d - 337.5) / 6) % 60);
  // 28 tú gắn với 12 địa chi, xếp thuận kim đồng hồ trong từng chi. Mỗi chi 30°, chia đều cho các tú của chi đó.
  const TU_CHI = ["Nguy Hư Nữ", "Ngưu Đẩu", "Cơ Vĩ", "Tâm Phòng Đê", "Cang Giác", "Chẩn Dực", "Trương Tinh Liễu", "Quỷ Tỉnh", "Sâm Chủy", "Tất Mão Vị", "Lâu Khuê", "Bích Thất"]
    .flatMap((ds, chi) => { const t = ds.split(" "); return t.map((ten, i) => ({ ten, tu: g360(chi * 30 - 15 + i * 30 / t.length), rong: 30 / t.length })); });
  const tuTai = (d) => TU_CHI.find((t) => g360(d - t.tu) < t.rong);
  const TIEN_THIEN = ["Khôn", "Chấn", "Ly", "Đoài", "Càn", "Tốn", "Khảm", "Cấn"].map((ten, i) => ({ ten, tam: i * 45, hao: B.CUNG.find((c) => c.ten === ten).hao }));
  const cungTai = (d) => Math.floor(g360(d + 22.5) / 45) % 8;
  /** Đọc mọi vòng tại một số độ. */
  function docVong(d) {
    const i = cungTai(d);
    return { son: B.sonTai(d), trung: trungCham(d), phung: phungCham(d), phanKim: B.phanKimTai(d), xuyen: xuyenSonTai(d), thau: thauDiaTai(d), tu: tuTai(d), tienThien: TIEN_THIEN[i].ten, hauThien: B.CUNG[i].ten, lac: SO_LAC[i] };
  }

  /* ---------- Hoàng tuyền, bát sát ---------- */
  // Khẩu quyết: Canh Đinh kỵ Khôn, Ất Bính kỵ Tốn, Giáp Quý kỵ Cấn, Tân Nhâm kỵ Càn, và ngược lại.
  const HOANG_TUYEN = {};
  for (const [quai, can] of [["Khôn", ["Canh", "Đinh"]], ["Tốn", ["Ất", "Bính"]], ["Cấn", ["Giáp", "Quý"]], ["Càn", ["Tân", "Nhâm"]]]) { HOANG_TUYEN[quai] = can; can.forEach((c) => { HOANG_TUYEN[c] = [quai]; }); }
  const BAT_SAT = { "Khảm": "Thìn", "Khôn": "Mão", "Chấn": "Thân", "Tốn": "Dậu", "Càn": "Ngọ", "Đoài": "Tỵ", "Cấn": "Dần", Ly: "Hợi" };
  /** Hoàng tuyền xét theo sơn hướng, bát sát xét theo cung tọa. */
  function kyNuoc(huong) {
    const sH = B.sonTai(huong), sT = B.sonTai(huong + 180);
    return { huong: sH, toa: sT, hoangTuyen: (HOANG_TUYEN[sH.ten] || []).map(son), batSat: son(BAT_SAT[sT.cung.ten]) };
  }

  /* ---------- Sát phương của một năm ---------- */
  function satNam(nam) {
    const chi = (((nam - 4) % 12) + 12) % 12, dau = { 0: 5, 2: 11, 3: 8, 1: 2 }[chi % 4], cuaChi = (c) => B.SON[(c % 12) * 2], tinh = H.nienTinh(nam);
    const sat = [["Thái Tuế", chi, "ngồi quay lưng về phía này thì thuận, đối mặt hoặc động thổ thì kỵ"], ["Tuế phá", chi + 6, "phía đối Thái Tuế, kỵ động thổ, sửa chữa"], ["Kiếp sát", dau, "một trong Tam sát, kỵ động thổ và quay lưng về phía này"], ["Tai sát", dau + 1, "giữa Tam sát, kỵ nhất"], ["Tuế sát", dau + 2, "một trong Tam sát, kỵ động thổ và quay lưng về phía này"]].map(([ten, c, y]) => ({ ten, son: cuaChi(c), y }));
    const sao = B.CUNG.map((c, i) => { const so = tinh[SO_LAC[i]]; return { cung: c, so, ...H.SAO[so], loai: so === 5 || so === 2 ? "xau" : so === 3 || so === 7 ? "kem" : "tot" }; });
    return { nam, chi, sat, sao };
  }
  /** Các điều kỵ của năm rơi vào một số độ. */
  function satTai(d, nam) { const s = satNam(nam), x = B.sonTai(d), c = s.sao[cungTai(d)]; return { sat: s.sat.filter((k) => k.son.i === x.i), sao: c }; }

  /* ---------- Hàng hải ---------- */
  const GIO = ["N", "NbE", "NNE", "NEbN", "NE", "NEbE", "ENE", "EbN", "E", "EbS", "ESE", "SEbE", "SE", "SEbS", "SSE", "SbE", "S", "SbW", "SSW", "SWbS", "SW", "SWbW", "WSW", "WbS", "W", "WbN", "WNW", "NWbW", "NW", "NWbN", "NNW", "NbW"];
  const HUONG16 = ["Bắc", "Bắc Đông Bắc", "Đông Bắc", "Đông Đông Bắc", "Đông", "Đông Đông Nam", "Đông Nam", "Nam Đông Nam", "Nam", "Nam Tây Nam", "Tây Nam", "Tây Tây Nam", "Tây", "Tây Tây Bắc", "Tây Bắc", "Bắc Tây Bắc"];
  function hangHai(d, tuThien = 0) {
    const ly = Math.round(g360(d) / 360 * 6000) % 6000, that = g360(d + tuThien);
    return { gio: GIO[Math.floor(g360(d + 5.625) / 11.25) % 32], ten: HUONG16[Math.floor(g360(d + 11.25) / 22.5) % 16], that, nguoc: g360(d + 180), lyGiac: `${String(Math.floor(ly / 100)).padStart(2, "0")}-${String(ly % 100).padStart(2, "0")}` };
  }

  /* ---------- Mặt trời với hướng nhà ---------- */
  const GIO_MS = 3600000, dauNgayVN = (ms) => Math.floor((ms + 7 * GIO_MS) / 86400000) * 86400000 - 7 * GIO_MS;
  /** Đường mặt trời trong một ngày (giờ Việt Nam): [{ phut, huong (Bắc từ), cao }] khi mặt trời trên chân trời, cách nhau `buoc` phút. */
  function duongTroi(ms, noi, tuThien, buoc = 10) {
    const dau = dauNgayVN(ms), ds = [];
    for (let p = 0; p < 1440; p += buoc) { const n = T.nhinTu(T.matTroi(dau + p * 60000), dau + p * 60000, noi.vi, noi.kinh); if (n.cao > -0.5) ds.push({ phut: p, huong: g360(n.huong - tuThien), cao: n.cao }); }
    return ds;
  }
  /** Khoảng giờ nắng chiếu thẳng vào mặt tiền quay về `huong`: mặt trời ở nửa trời phía trước nhà. Trả về [[từ, đến]] theo phút. */
  function nangMatTien(huong, ms, noi, tuThien) {
    const kq = []; let mo = null;
    for (const d of [...duongTroi(ms, noi, tuThien, 5), { phut: null }]) {
      const vao = d.phut !== null && d.cao > 1 && Math.abs(B.lechGoc(d.huong, huong)) < 88;
      if (vao && mo && d.phut - mo[1] <= 5) mo[1] = d.phut;
      else if (vao) { if (mo) kq.push(mo); mo = [d.phut, d.phut]; } else if (mo) { kq.push(mo); mo = null; }
    }
    return kq.filter(([a, b]) => b > a);
  }
  /** Bốn ngày tiêu biểu: hôm nay, xuân phân, hạ chí, đông chí của năm đang xem. */
  function boNgay(ms) {
    const nam = new Date(ms + 7 * GIO_MS).getUTCFullYear(), n = (m, d) => Date.UTC(nam, m - 1, d, 5);
    return [{ ma: "nay", ten: "Hôm nay", ms }, { ma: "ha", ten: "Hạ chí (21/6)", ms: n(6, 21) }, { ma: "phan", ten: "Xuân phân, thu phân", ms: n(3, 21) }, { ma: "dong", ten: "Đông chí (22/12)", ms: n(12, 22) }];
  }

  const api = { VERSION, SO_LAC, TU_CHI, TIEN_THIEN, HOANG_TUYEN, BAT_SAT, GIO, HUONG16, trungCham, phungCham, xuyenSon, thauDia, xuyenSonTai, thauDiaTai, tuTai, cungTai, docVong, kyNuoc, satNam, satTai, hangHai, duongTroi, nangMatTien, boNgay };
  root.LaKinh = api;
  if (coNode) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
