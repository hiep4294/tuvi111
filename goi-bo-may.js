/* Tệp do dong-goi.mjs sinh ra. Đừng sửa ở đây: sửa tệp nguồn rồi chạy node dong-goi.mjs */

/* engine-js/lich-hnd.js */
/* Âm lịch Việt Nam (thuật toán Hồ Ngọc Đức), chép đúng từng phép tính của tuvi_engine/legacy/Lich_HND.py
   để bộ máy JavaScript cho kết quả y hệt bản Python. */
(function (root) {
  "use strict";
  const int = Math.trunc;

  function jdFromDate(dd, mm, yy) {
    const a = int((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd = dd + int((153 * m + 2) / 5) + 365 * y + int(y / 4) - int(y / 100) + int(y / 400) - 32045;
    if (jd < 2299161) jd = dd + int((153 * m + 2) / 5) + 365 * y + int(y / 4) - 32083;
    return jd;
  }
  function jdToDate(jd) {
    let b, c;
    if (jd > 2299160) { const a = jd + 32044; b = int((4 * a + 3) / 146097); c = a - int((b * 146097) / 4); }
    else { b = 0; c = jd + 32082; }
    const d = int((4 * c + 3) / 1461);
    const e = c - int((1461 * d) / 4);
    const m = int((5 * e + 2) / 153);
    return [e - int((153 * m + 2) / 5) + 1, m + 3 - 12 * int(m / 10), b * 100 + d - 4800 + int(m / 10)];
  }
  function NewMoon(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180, sin = Math.sin;
    let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 = Jd1 + 0.00033 * sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    let C1 = (0.1734 - 0.000393 * T) * sin(M * dr) + 0.0021 * sin(2 * dr * M);
    C1 = C1 - 0.4068 * sin(Mpr * dr) + 0.0161 * sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * sin(dr * 2 * F) - 0.0051 * sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * sin(dr * (M - Mpr)) + 0.0004 * sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * sin(dr * (2 * F - M)) - 0.0006 * sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * sin(dr * (2 * F - Mpr)) + 0.0005 * sin(dr * (2 * Mpr + M));
    const deltat = T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return Jd1 + C1 - deltat;
  }
  function getSunLongitude(jdn, timeZone) {
    const T = (jdn - 2451545.5 - timeZone / 24) / 36525, T2 = T ** 2, dr = Math.PI / 180, sin = Math.sin;
    const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * sin(dr * M);
    DL = DL + (0.019993 - 0.000101 * T) * sin(dr * 2 * M) + 0.000290 * sin(dr * 3 * M);
    let L = L0 + DL;
    const omega = 125.04 - 1934.136 * T;
    L = L - 0.00569 - 0.00478 * sin(omega * dr);
    L = L * dr;
    L = L - Math.PI * 2 * Math.floor(L / (Math.PI * 2));
    return int(L / Math.PI * 6);
  }
  function getNewMoonDay(k, timeZone) { return int(NewMoon(k) + 0.5 + timeZone / 24); }
  function getLunarMonth11(yy, timeZone) {
    const off = jdFromDate(31, 12, yy) - 2415021;
    const k = Math.floor(off / 29.530588853);
    let nm = getNewMoonDay(k, timeZone);
    if (getSunLongitude(nm, timeZone) >= 9) nm = getNewMoonDay(k - 1, timeZone);
    return nm;
  }
  function getLeapMonthOffset(a11, timeZone) {
    const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let last, i = 1;
    let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
    for (;;) {
      last = arc; i += 1;
      arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
      if (!(arc !== last && i < 14)) break;
    }
    return i - 1;
  }
  function S2L(dd, mm, yy, timeZone = 7) {
    const dayNumber = jdFromDate(dd, mm, yy);
    const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
    let monthStart = getNewMoonDay(k + 1, timeZone);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k, timeZone);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k - 1, timeZone); // Sóc thật có khi rơi sau sóc trung bình một ngày: lùi thêm một tháng để không ra ngày 0 (ví dụ 07/05/2054).
    let a11 = getLunarMonth11(yy, timeZone), b11 = a11, lunarYear;
    if (a11 >= monthStart) { lunarYear = yy; a11 = getLunarMonth11(yy - 1, timeZone); }
    else { lunarYear = yy + 1; b11 = getLunarMonth11(yy + 1, timeZone); }
    const lunarDay = dayNumber - monthStart + 1;
    const diff = int((monthStart - a11) / 29);
    let lunarLeap = 0, lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
      if (diff >= leapMonthDiff) { lunarMonth = diff + 10; if (diff === leapMonthDiff) lunarLeap = 1; }
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return [lunarDay, lunarMonth, lunarYear, lunarLeap];
  }
  function L2S(lunarD, lunarM, lunarY, lunarLeap, tZ = 7) {
    let a11, b11;
    if (lunarM < 11) { a11 = getLunarMonth11(lunarY - 1, tZ); b11 = getLunarMonth11(lunarY, tZ); }
    else { a11 = getLunarMonth11(lunarY, tZ); b11 = getLunarMonth11(lunarY + 1, tZ); }
    const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    let off = lunarM - 11;
    if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      const leapOff = getLeapMonthOffset(a11, tZ);
      let leapM = leapOff - 2;
      if (leapM < 0) leapM += 12;
      if (lunarLeap !== 0 && lunarM !== leapM) return [0, 0, 0];
      else if (lunarLeap !== 0 || off >= leapOff) off += 1;
    }
    return jdToDate(getNewMoonDay(k + off, tZ) + lunarD - 1);
  }

  const api = { jdFromDate, jdToDate, NewMoon, getSunLongitude, getNewMoonDay, getLunarMonth11, getLeapMonthOffset, S2L, L2S };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.LichHND = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);


/* engine-js/am-duong.js */
/* Âm dương, can chi, ngũ hành và các hàm an sao gốc, chép đúng từng phép tính của tuvi_engine/legacy/AmDuong.py.
   Số phức 1j, -1j của Python (dùng trong sinhKhac) được viết là "j", "-j". */
(function (root) {
  "use strict";
  const H = (typeof module !== "undefined" && module.exports) ? require("./lich-hnd.js") : root.TuViEngineJS.LichHND;
  const { S2L, L2S, jdFromDate } = H;
  const int = Math.trunc;
  const pmod = (a, n) => ((a % n) + n) % n; // phép % của Python

  const thienCan = [{"id": 0, "chuCaiDau": null, "tenCan": null, "nguHanh": null, "nguHanhID": null, "vitriDiaBan": null, "amDuong": null}, {"id": 1, "chuCaiDau": "G", "tenCan": "Giáp", "nguHanh": "M", "nguHanhID": 2, "vitriDiaBan": 3, "amDuong": 1}, {"id": 2, "chuCaiDau": "A", "tenCan": "Ất", "nguHanh": "M", "nguHanhID": 2, "vitriDiaBan": 4, "amDuong": -1}, {"id": 3, "chuCaiDau": "B", "tenCan": "Bính", "nguHanh": "H", "nguHanhID": 4, "vitriDiaBan": 6, "amDuong": 1}, {"id": 4, "chuCaiDau": "D", "tenCan": "Đinh", "nguHanh": "H", "nguHanhID": 4, "vitriDiaBan": 7, "amDuong": -1}, {"id": 5, "chuCaiDau": "M", "tenCan": "Mậu", "nguHanh": "O", "nguHanhID": 5, "vitriDiaBan": 6, "amDuong": 1}, {"id": 6, "chuCaiDau": "K", "tenCan": "Kỷ", "nguHanh": "O", "nguHanhID": 5, "vitriDiaBan": 7, "amDuong": -1}, {"id": 7, "chuCaiDau": "C", "tenCan": "Canh", "nguHanh": "K", "nguHanhID": 1, "vitriDiaBan": 9, "amDuong": 1}, {"id": 8, "chuCaiDau": "T", "tenCan": "Tân", "nguHanh": "K", "nguHanhID": 1, "vitriDiaBan": 10, "amDuong": -1}, {"id": 9, "chuCaiDau": "N", "tenCan": "Nhâm", "nguHanh": "T", "nguHanhID": 3, "vitriDiaBan": 12, "amDuong": 1}, {"id": 10, "chuCaiDau": "Q", "tenCan": "Quý", "nguHanh": "T", "nguHanhID": 3, "vitriDiaBan": 1, "amDuong": -1}];
  const diaChi = [{"id": 0, "tenChi": "Hem có", "tenHanh": ":D", "amDuong": 0}, {"id": 1, "tenChi": "Tý", "tenHanh": "T", "menhChu": "Tham lang", "thanChu": "Linh tinh", "amDuong": 1}, {"id": 2, "tenChi": "Sửu", "tenHanh": "O", "menhChu": "Cự môn", "thanChu": "Thiên tướng", "amDuong": -1}, {"id": 3, "tenChi": "Dần", "tenHanh": "M", "menhChu": "Lộc tồn", "thanChu": "Thiên lương", "amDuong": 1}, {"id": 4, "tenChi": "Mão", "tenHanh": "M", "menhChu": "Văn khúc", "thanChu": "Thiên đồng", "amDuong": -1}, {"id": 5, "tenChi": "Thìn", "tenHanh": "O", "menhChu": "Liêm trinh", "thanChu": "Văn xương", "amDuong": 1}, {"id": 6, "tenChi": "Tỵ", "tenHanh": "H", "menhChu": "Vũ khúc", "thanChu": "Thiên cơ", "amDuong": -1}, {"id": 7, "tenChi": "Ngọ", "tenHanh": "H", "menhChu": "Phá quân", "thanChu": "Hỏa tinh", "amDuong": 1}, {"id": 8, "tenChi": "Mùi", "tenHanh": "O", "menhChu": "Vũ khúc", "thanChu": "Thiên tướng", "amDuong": -1}, {"id": 9, "tenChi": "Thân", "tenHanh": "K", "menhChu": "Liêm trinh", "thanChu": "Thiên lương", "amDuong": 1}, {"id": 10, "tenChi": "Dậu", "tenHanh": "K", "menhChu": "Văn khúc", "thanChu": "Thiên đồng", "amDuong": -1}, {"id": 11, "tenChi": "Tuất", "tenHanh": "O", "menhChu": "Lộc tồn", "thanChu": "Văn xương", "amDuong": 1}, {"id": 12, "tenChi": "Hợi", "tenHanh": "T", "menhChu": "Cự môn", "thanChu": "Thiên cơ", "amDuong": -1}];

  function ngayThangNam(nn, tt, nnnn, duongLich = true, timeZone = 7) {
    let thangNhuan = 0;
    if (nn > 0 && nn < 32 && tt < 13 && tt > 0) {
      if (duongLich === true) [nn, tt, nnnn, thangNhuan] = S2L(nn, tt, nnnn, timeZone);
      return [nn, tt, nnnn, thangNhuan];
    }
    throw new Error("Ngày, tháng, năm không chính xác.");
  }
  function canChiNgay(nn, tt, nnnn, duongLich = true, timeZone = 7, thangNhuan = false) {
    if (duongLich === false) [nn, tt, nnnn] = L2S(nn, tt, nnnn, thangNhuan ? 1 : 0, timeZone);
    const jd = jdFromDate(nn, tt, nnnn);
    return [pmod(jd + 9, 10) + 1, pmod(jd + 1, 12) + 1];
  }
  function ngayThangNamCanChi(nn, tt, nnnn, duongLich = true, timeZone = 7) {
    if (duongLich === true) [nn, tt, nnnn] = ngayThangNam(nn, tt, nnnn, true, timeZone);
    return [pmod(nnnn * 12 + tt + 3, 10) + 1, pmod(nnnn + 6, 10) + 1, pmod(nnnn + 8, 12) + 1];
  }
  function nguHanh(tenHanh) {
    if (tenHanh === "Kim" || tenHanh === "K") return { id: 1, tenHanh: "Kim", cuc: 4, tenCuc: "Kim tứ Cục", css: "hanhKim" };
    if (tenHanh === "Moc" || tenHanh === "M") return { id: 2, tenHanh: "Mộc", cuc: 3, tenCuc: "Mộc tam Cục", css: "hanhMoc" };
    if (tenHanh === "Thuy" || tenHanh === "T") return { id: 3, tenHanh: "Thủy", cuc: 2, tenCuc: "Thủy nhị Cục", css: "hanhThuy" };
    if (tenHanh === "Hoa" || tenHanh === "H") return { id: 4, tenHanh: "Hỏa", cuc: 6, tenCuc: "Hỏa lục Cục", css: "hanhHoa" };
    if (tenHanh === "Tho" || tenHanh === "O") return { id: 5, tenHanh: "Thổ", cuc: 5, tenCuc: "Thổ ngũ Cục", css: "hanhTho" };
    throw new Error("Tên Hành phải thuộc Kim (K), Mộc (M), Thủy (T), Hỏa (H) hoặc Thổ (O)");
  }
  const MA_TRAN_SINH_KHAC = [
    [null, null, null, null, null, null],
    [null, 0, -1, 1, "-j", "j"],
    [null, "-j", 0, "j", 1, -1],
    [null, "j", 1, 0, -1, "-j"],
    [null, -1, "j", "-j", 0, 1],
    [null, 1, "-j", -1, "j", 0],
  ];
  function sinhKhac(hanh1, hanh2) { return MA_TRAN_SINH_KHAC[hanh1][hanh2]; }

  const BAN_MENH = {
    K1: "HẢI TRUNG KIM", T1: "GIẢN HẠ THỦY", H1: "TÍCH LỊCH HỎA", O1: "BÍCH THƯỢNG THỔ", M1: "TANG ĐỐ MỘC",
    T2: "ĐẠI KHÊ THỦY", H2: "LƯ TRUNG HỎA", O2: "THÀNH ĐẦU THỔ", M2: "TÙNG BÁCH MỘC", K2: "KIM BẠCH KIM",
    H3: "PHÚ ĐĂNG HỎA", O3: "SA TRUNG THỔ", M3: "ĐẠI LÂM MỘC", K3: "BẠCH LẠP KIM", T3: "TRƯỜNG LƯU THỦY",
    K4: "SA TRUNG KIM", T4: "THIÊN HÀ THỦY", H4: "THIÊN THƯỢNG HỎA", O4: "LỘ BÀNG THỔ", M4: "DƯƠNG LIỄU MỘC",
    T5: "TUYỀN TRUNG THỦY", H5: "SƠN HẠ HỎA", O5: "ĐẠI TRẠCH THỔ", M5: "THẠCH LỰU MỘC", K5: "KIẾM PHONG KIM",
    H6: "SƠN ĐẦU HỎA", O6: "ỐC THƯỢNG THỔ", M6: "BÌNH ĐỊA MỘC", K6: "THOA XUYẾN KIM", T6: "ĐẠI HẢI THỦY",
  };
  const F = false;
  const MA_TRAN_NAP_AM = [
    [0, "G", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "N", "Q"],
    [1, "K1", F, "T1", F, "H1", F, "O1", F, "M1", F],
    [2, F, "K1", F, "T1", F, "H1", F, "O1", F, "M1"],
    [3, "T2", F, "H2", F, "O2", F, "M2", F, "K2", F],
    [4, F, "T2", F, "H2", F, "O2", F, "M2", F, "K2"],
    [5, "H3", F, "O3", F, "M3", F, "K3", F, "T3", F],
    [6, F, "H3", F, "O3", F, "M3", F, "K3", F, "T3"],
    [7, "K4", F, "T4", F, "H4", F, "O4", F, "M4", F],
    [8, F, "K4", F, "T4", F, "H4", F, "O4", F, "M4"],
    [9, "T5", F, "H5", F, "O5", F, "M5", F, "K5", F],
    [10, F, "T5", F, "H5", F, "O5", F, "M5", F, "K5"],
    [11, "H6", F, "O6", F, "M6", F, "K6", F, "T6", F],
    [12, F, "H6", F, "O6", F, "M6", F, "K6", F, "T6"],
  ];
  function pyIndex(arr, i) {
    if (!Number.isInteger(i) || i >= arr.length || i < -arr.length) throw new Error("index");
    return arr[i < 0 ? arr.length + i : i];
  }
  function nguHanhNapAm(diaChiId, thienCanId, xuatBanMenh = false) {
    let nh;
    try { nh = pyIndex(pyIndex(MA_TRAN_NAP_AM, diaChiId), thienCanId); } catch (_) { throw new Error("nguHanhNapAm"); }
    if (typeof nh !== "string") throw new Error("nguHanhNapAm");
    if (["K", "M", "T", "H", "O"].includes(nh[0])) {
      if (xuatBanMenh !== true) return nh[0];
      if (!Object.prototype.hasOwnProperty.call(BAN_MENH, nh)) throw new Error("nguHanhNapAm");
      return BAN_MENH[nh];
    }
    return null;
  }
  function dichCung(cungBanDau, ...args) {
    let c = int(cungBanDau);
    for (const s of args) c += int(s);
    return pmod(c, 12) === 0 ? 12 : pmod(c, 12);
  }
  function khoangCachCung(cung1, cung2, chieu = 1) {
    return chieu === 1 ? pmod(cung1 - cung2 + 12, 12) : pmod(cung2 - cung1 + 12, 12);
  }
  function timCuc(viTri, canNamSinh) {
    const canThangGieng = pmod(canNamSinh * 2 + 1, 10);
    let canThangMenh = pmod(pmod(viTri - 3, 12) + canThangGieng, 10);
    if (canThangMenh === 0) canThangMenh = 10;
    return nguHanhNapAm(viTri, canThangMenh);
  }
  function timTuVi(cuc, ngaySinhAmLich) {
    let cungDan = 3;
    const cucBanDau = cuc;
    if (![2, 3, 4, 5, 6].includes(cuc)) throw new Error("Số cục phải là 2, 3, 4, 5, 6");
    while (cuc < ngaySinhAmLich) { cuc += cucBanDau; cungDan += 1; }
    let saiLech = cuc - ngaySinhAmLich;
    if (pmod(saiLech, 2) === 1) saiLech = -saiLech;
    return dichCung(cungDan, saiLech);
  }
  function timTrangSinh(cucSo) {
    if (cucSo === 6) return 3;
    if (cucSo === 4) return 6;
    if (cucSo === 2 || cucSo === 5) return 9;
    if (cucSo === 3) return 12;
    throw new Error("Không tìm được cung an sao Trường sinh");
  }
  function timHoaLinh(chiNamSinh, gioSinh, gioiTinh, amDuongNamSinh) {
    let h, l;
    if ([3, 7, 11].includes(chiNamSinh)) { h = 2; l = 4; }
    else if ([1, 5, 9].includes(chiNamSinh)) { h = 3; l = 11; }
    else if ([6, 10, 2].includes(chiNamSinh)) { h = 4; l = 11; }
    else if ([12, 4, 8].includes(chiNamSinh)) { h = 10; l = 11; }
    else throw new Error("Không thể khởi cung tìm Hỏa-Linh");
    let vh, vl;
    if (gioiTinh * amDuongNamSinh === -1) { vh = dichCung(h + 1, -1 * gioSinh); vl = dichCung(l - 1, gioSinh); }
    else if (gioiTinh * amDuongNamSinh === 1) { vh = dichCung(h - 1, gioSinh); vl = dichCung(l + 1, -1 * gioSinh); }
    else throw new Error("UnboundLocalError");
    return [vh, vl];
  }
  const tra = (bang, i, loi) => { try { return pyIndex(bang, i); } catch (_) { throw new Error(loi); } };
  function timThienKhoi(canNam) { return tra([null, 2, 1, 12, 12, 2, 1, 2, 7, 4, 4], canNam, "Không tìm được vị trí Khôi-Việt"); }
  function timThienQuanThienPhuc(canNam) {
    return [tra([null, 8, 5, 6, 3, 4, 10, 12, 10, 11, 7], canNam, "Không tìm được Quan-Phúc"), tra([null, 10, 9, 1, 12, 4, 3, 7, 6, 7, 6], canNam, "Không tìm được Quan-Phúc")];
  }
  function timCoThan(chiNam) {
    if ([12, 1, 2].includes(chiNam)) return 3;
    if ([3, 4, 5].includes(chiNam)) return 6;
    if ([6, 7, 8].includes(chiNam)) return 9;
    return 12;
  }
  function timThienMa(chiNam) {
    const d = pmod(chiNam, 4);
    return d === 1 ? 3 : d === 2 ? 12 : d === 3 ? 9 : 6;
  }
  function timPhaToai(chiNam, profile = "legacy_v1") {
    if (profile === "tracuutuvi_reference") {
      if ([3, 9, 6, 12].includes(chiNam)) return 10;
      if ([1, 7, 4, 10].includes(chiNam)) return 6;
      if ([5, 11, 2, 8].includes(chiNam)) return 2;
      throw new Error("Không tìm được Phá toái");
    }
    const d = pmod(chiNam, 3);
    return d === 0 ? 6 : d === 1 ? 10 : 2;
  }
  function timTuan(canNam, chiNam) {
    if (!(canNam >= 1 && canNam <= 10 && chiNam >= 1 && chiNam <= 12)) throw new Error("Can hoặc Chi năm không hợp lệ khi an Tuần");
    const ketThucTuan = dichCung(chiNam, 10 - canNam);
    const t1 = dichCung(ketThucTuan, 1);
    return [t1, dichCung(t1, 1)];
  }
  function timTriet(canNam) {
    if ([1, 6].includes(canNam)) return [9, 10];
    if ([2, 7].includes(canNam)) return [7, 8];
    if ([3, 8].includes(canNam)) return [5, 6];
    if ([4, 9].includes(canNam)) return [3, 4];
    if ([5, 10].includes(canNam)) return [1, 2];
    throw new Error("Không tìm được Triệt");
  }
  function timLuuTru(canNam) {
    return [tra([null, 10, 11, 8, 5, 6, 7, 9, 4, 12, 3], canNam, "Không tìm được Lưu - Trù"), tra([null, 6, 7, 1, 6, 7, 9, 3, 7, 10, 11], canNam, "Không tìm được Lưu - Trù")];
  }

  const api = { thienCan, diaChi, pmod, ngayThangNam, canChiNgay, ngayThangNamCanChi, nguHanh, sinhKhac, nguHanhNapAm, dichCung, khoangCachCung,
    timCuc, timTuVi, timTrangSinh, timHoaLinh, timThienKhoi, timThienQuanThienPhuc, timCoThan, timThienMa, timPhaToai, timTuan, timTriet, timLuuTru };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.AmDuong = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);


/* engine-js/dia-ban.js */
/* Địa bàn, thiên bàn và an sao (lapDiaBan), chép đúng từng bước của tuvi_engine/legacy/Sao.py, DiaBan.py,
   ThienBan.py và App.py. Thứ tự khóa của mỗi đối tượng giữ như Python để kết quả JSON giống hệt. */
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const A = isNode ? require("./am-duong.js") : root.TuViEngineJS.AmDuong;
  const L = isNode ? require("./lich-hnd.js") : root.TuViEngineJS.LichHND;
  const { diaChi, thienCan, dichCung, khoangCachCung, pmod, ngayThangNam, ngayThangNamCanChi, canChiNgay, nguHanh, nguHanhNapAm,
    timCuc, sinhKhac, timTuVi, timTrangSinh, timHoaLinh, timThienKhoi, timThienQuanThienPhuc, timCoThan, timThienMa, timPhaToai,
    timTuan, timTriet, timLuuTru } = A;

  // Các sao dùng chung (như biến toàn cục trong Sao.py); saoDacTinh được đặt lại mỗi lần nhập vào cung.
  const SAO = {"saoTuVi": {"saoID": 1, "saoTen": "Tử vi", "saoNguHanh": "O", "saoLoai": 1, "saoPhuongVi": "Đế tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoLiemTrinh": {"saoID": 2, "saoTen": "Liêm trinh", "saoNguHanh": "H", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienDong": {"saoID": 3, "saoTen": "Thiên đồng", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoVuKhuc": {"saoID": 4, "saoTen": "Vũ khúc", "saoNguHanh": "K", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoThaiDuong": {"saoID": 5, "saoTen": "Thái Dương", "saoNguHanh": "H", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienCo": {"saoID": 6, "saoTen": "Thiên cơ", "saoNguHanh": "M", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoThienPhu": {"saoID": 7, "saoTen": "Thiên phủ", "saoNguHanh": "O", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThaiAm": {"saoID": 8, "saoTen": "Thái âm", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThamLang": {"saoID": 9, "saoTen": "Tham lang", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoCuMon": {"saoID": 10, "saoTen": "Cự môn", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienTuong": {"saoID": 11, "saoTen": "Thiên tướng", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienLuong": {"saoID": 12, "saoTen": "Thiên lương", "saoNguHanh": "M", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoThatSat": {"saoID": 13, "saoTen": "Thất sát", "saoNguHanh": "K", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoPhaQuan": {"saoID": 14, "saoTen": "Phá quân", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThaiTue": {"saoID": 15, "saoTen": "Thái tuế", "saoNguHanh": "H", "saoLoai": 15, "saoPhuongVi": "", "saoAmDuong": 0, "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThieuDuong": {"saoID": 16, "saoTen": "Thiếu dương", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTangMon": {"saoID": 17, "saoTen": "Tang môn", "saoNguHanh": "M", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoThieuAm": {"saoID": 18, "saoTen": "Thiếu âm", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoQuanPhu3": {"saoID": 19, "saoTen": "Quan phù", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTuPhu": {"saoID": 20, "saoTen": "Tử phù", "saoNguHanh": "K", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoTuePha": {"saoID": 21, "saoTen": "Tuế phá", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoLongDuc": {"saoID": 22, "saoTen": "Long đức", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoBachHo": {"saoID": 23, "saoTen": "Bạch hổ", "saoNguHanh": "K", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoPhucDuc": {"saoID": 24, "saoTen": "Phúc đức", "saoNguHanh": "O", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoDieuKhach": {"saoID": 25, "saoTen": "Điếu khách", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTrucPhu": {"saoID": 26, "saoTen": "Trực phù", "saoNguHanh": "K", "saoLoai": 16, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoLocTon": {"saoID": 27, "saoTen": "Lộc tồn", "saoNguHanh": "O", "saoLoai": 3, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoBacSy": {"saoID": 109, "saoTen": "Bác sỹ", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoLucSi": {"saoID": 28, "saoTen": "Lực sĩ", "saoNguHanh": "H", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThanhLong": {"saoID": 29, "saoTen": "Thanh long", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoTieuHao": {"saoID": 30, "saoTen": "Tiểu hao", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTuongQuan": {"saoID": 31, "saoTen": "Tướng quân", "saoNguHanh": "M", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoTauThu": {"saoID": 32, "saoTen": "Tấu thư", "saoNguHanh": "K", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoPhiLiem": {"saoID": 33, "saoTen": "Phi liêm", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoHyThan": {"saoID": 34, "saoTen": "Hỷ thần", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoBenhPhu": {"saoID": 35, "saoTen": "Bệnh phù", "saoNguHanh": "O", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoDaiHao": {"saoID": 36, "saoTen": "Đại hao", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoPhucBinh": {"saoID": 37, "saoTen": "Phục binh", "saoNguHanh": "H", "saoLoai": 13, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoQuanPhu2": {"saoID": 38, "saoTen": "Quan phủ", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTrangSinh": {"saoID": 39, "saoTen": "Tràng sinh", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoMocDuc": {"saoID": 40, "saoTen": "Mộc dục", "saoNguHanh": "T", "saoLoai": 14, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoQuanDoi": {"saoID": 41, "saoTen": "Quan đới", "saoNguHanh": "K", "saoLoai": 4, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhKim", "saoDacTinh": null}, "saoLamQuan": {"saoID": 42, "saoTen": "Lâm quan", "saoNguHanh": "K", "saoLoai": 7, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhKim", "saoDacTinh": null}, "saoDeVuong": {"saoID": 43, "saoTen": "Đế vượng", "saoNguHanh": "K", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhKim", "saoDacTinh": null}, "saoSuy": {"saoID": 44, "saoTen": "Suy", "saoNguHanh": "T", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoBenh": {"saoID": 45, "saoTen": "Bệnh", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTu": {"saoID": 46, "saoTen": "Tử", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoMo": {"saoID": 47, "saoTen": "Mộ", "saoNguHanh": "O", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhTho", "saoDacTinh": null}, "saoTuyet": {"saoID": 48, "saoTen": "Tuyệt", "saoNguHanh": "O", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThai": {"saoID": 49, "saoTen": "Thai", "saoNguHanh": "O", "saoLoai": 14, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhTho", "saoDacTinh": null}, "saoDuong": {"saoID": 50, "saoTen": "Dưỡng", "saoNguHanh": "M", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoDaLa": {"saoID": 51, "saoTen": "Đà la", "saoNguHanh": "K", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoKinhDuong": {"saoID": 52, "saoTen": "Kình dương", "saoNguHanh": "K", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoDiaKhong": {"saoID": 53, "saoTen": "Địa không", "saoNguHanh": "H", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoDiaKiep": {"saoID": 54, "saoTen": "Địa kiếp", "saoNguHanh": "H", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoLinhTinh": {"saoID": 55, "saoTen": "Linh tinh", "saoNguHanh": "H", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoHoaTinh": {"saoID": 56, "saoTen": "Hỏa tinh", "saoNguHanh": "H", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoVanXuong": {"saoID": 57, "saoTen": "Văn xương", "saoNguHanh": "K", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoVanKhuc": {"saoID": 58, "saoTen": "Văn Khúc", "saoNguHanh": "T", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienKhoi": {"saoID": 59, "saoTen": "Thiên khôi", "saoNguHanh": "H", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienViet": {"saoID": 60, "saoTen": "Thiên việt", "saoNguHanh": "H", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTaPhu": {"saoID": 61, "saoTen": "Tả phù", "saoNguHanh": "O", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoHuuBat": {"saoID": 62, "saoTen": "Hữu bật", "saoNguHanh": "O", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoLongTri": {"saoID": 63, "saoTen": "Long trì", "saoNguHanh": "T", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoPhuongCac": {"saoID": 64, "saoTen": "Phượng các", "saoNguHanh": "O", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoTamThai": {"saoID": 65, "saoTen": "Tam thai", "saoNguHanh": "M", "saoLoai": 7, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoBatToa": {"saoID": 66, "saoTen": "Bát tọa", "saoNguHanh": "T", "saoLoai": 7, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoAnQuang": {"saoID": 67, "saoTen": "Ân quang", "saoNguHanh": "M", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoThienQuy": {"saoID": 68, "saoTen": "Thiên quý", "saoNguHanh": "O", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienKhoc": {"saoID": 69, "saoTen": "Thiên khốc", "saoNguHanh": "T", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienHu": {"saoID": 70, "saoTen": "Thiên hư", "saoNguHanh": "T", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienDuc": {"saoID": 71, "saoTen": "Thiên đức", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoNguyetDuc": {"saoID": 72, "saoTen": "Nguyệt đức", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienHinh": {"saoID": 73, "saoTen": "Thiên hình", "saoNguHanh": "H", "saoLoai": 15, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienRieu": {"saoID": 74, "saoTen": "Thiên riêu", "saoNguHanh": "T", "saoLoai": 13, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienY": {"saoID": 75, "saoTen": "Thiên y", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoQuocAn": {"saoID": 76, "saoTen": "Quốc ấn", "saoNguHanh": "O", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoDuongPhu": {"saoID": 77, "saoTen": "Đường phù", "saoNguHanh": "M", "saoLoai": 4, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoDaoHoa": {"saoID": 78, "saoTen": "Đào hoa", "saoNguHanh": "M", "saoLoai": 8, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoHongLoan": {"saoID": 79, "saoTen": "Hồng loan", "saoNguHanh": "T", "saoLoai": 8, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienHy": {"saoID": 80, "saoTen": "Thiên hỷ", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienGiai": {"saoID": 81, "saoTen": "Thiên giải", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoDiaGiai": {"saoID": 82, "saoTen": "Địa giải", "saoNguHanh": "O", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoGiaiThan": {"saoID": 83, "saoTen": "Giải thần", "saoNguHanh": "M", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoThaiPhu": {"saoID": 84, "saoTen": "Thai phụ", "saoNguHanh": "K", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoPhongCao": {"saoID": 85, "saoTen": "Phong cáo", "saoNguHanh": "O", "saoLoai": 4, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienTai": {"saoID": 86, "saoTen": "Thiên tài", "saoNguHanh": "O", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienTho": {"saoID": 87, "saoTen": "Thiên thọ", "saoNguHanh": "O", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienThuong": {"saoID": 88, "saoTen": "Thiên thương", "saoNguHanh": "O", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienSu": {"saoID": 89, "saoTen": "Thiên sứ", "saoNguHanh": "T", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienLa": {"saoID": 90, "saoTen": "Thiên la", "saoNguHanh": "O", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoDiaVong": {"saoID": 91, "saoTen": "Địa võng", "saoNguHanh": "O", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoHoaKhoa": {"saoID": 92, "saoTen": "Hóa khoa", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoHoaQuyen": {"saoID": 93, "saoTen": "Hóa quyền", "saoNguHanh": "T", "saoLoai": 4, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoHoaLoc": {"saoID": 94, "saoTen": "Hóa lộc", "saoNguHanh": "M", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoHoaKy": {"saoID": 95, "saoTen": "Hóa kỵ", "saoNguHanh": "T", "saoLoai": 13, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoCoThan": {"saoID": 96, "saoTen": "Cô thần", "saoNguHanh": "O", "saoLoai": 13, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoQuaTu": {"saoID": 97, "saoTen": "Quả tú", "saoNguHanh": "O", "saoLoai": 13, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienMa": {"saoID": 98, "saoTen": "Thiên mã", "saoNguHanh": "H", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoPhaToai": {"saoID": 99, "saoTen": "Phá toái", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienQuan": {"saoID": 100, "saoTen": "Thiên quan", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienPhuc": {"saoID": 101, "saoTen": "Thiên phúc", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoLuuHa": {"saoID": 102, "saoTen": "Lưu hà", "saoNguHanh": "T", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienTru": {"saoID": 103, "saoTen": "Thiên trù", "saoNguHanh": "O", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoKiepSat": {"saoID": 104, "saoTen": "Kiếp sát", "saoNguHanh": "H", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoHoaCai": {"saoID": 105, "saoTen": "Hoa cái", "saoNguHanh": "K", "saoLoai": 7, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoVanTinh": {"saoID": 106, "saoTen": "Văn tinh", "saoNguHanh": "H", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoDauQuan": {"saoID": 107, "saoTen": "Đẩu quân", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienKhong": {"saoID": 108, "saoTen": "Thiên không", "saoNguHanh": "T", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}};
  function anDacTinh(sao, dacTinh) { sao.saoDacTinh = dacTinh; return sao; }

  const MA_TRAN_DAC_TINH = {
    1: ["Tử vi", "B", "Đ", "M", "B", "V", "M", "M", "Đ", "M", "B", "V", "B"],
    2: ["Liêm trinh", "V", "Đ", "V", "H", "M", "H", "V", "Đ", "V", "H", "M", "H"],
    3: ["Thiên đồng", "V", "H", "M", "Đ", "H", "Đ", "H", "H", "M", "H", "H", "Đ"],
    4: ["Vũ khúc", "V", "M", "V", "Đ", "M", "H", "V", "M", "V", "Đ", "M", "H"],
    5: ["Thái dương", "H", "Đ", "V", "V", "V", "M", "M", "Đ", "H", "H", "H", "H"],
    6: ["Thiên cơ", "Đ", "Đ", "H", "M", "M", "V", "Đ", "Đ", "V", "M", "M", "H"],
    7: ["Thiên phủ", "M", "B", "M", "B", "V", "Đ", "M", "Đ", "M", "B", "V", "Đ"],
    8: ["Thái âm", "V", "Đ", "H", "H", "H", "H", "H", "Đ", "V", "M", "M", "M"],
    9: ["Tham lang", "H", "M", "Đ", "H", "V", "H", "H", "M", "Đ", "H", "V", "H"],
    10: ["Cự môn", "V", "H", "V", "M", "H", "H", "V", "H", "Đ", "M", "H", "Đ"],
    11: ["Thiên tướng", "V", "Đ", "M", "H", "V", "Đ", "V", "Đ", "M", "H", "V", "Đ"],
    12: ["Thiên lương", "V", "Đ", "V", "V", "M", "H", "M", "Đ", "V", "H", "M", "H"],
    13: ["Thất sát", "M", "Đ", "M", "H", "H", "V", "M", "Đ", "M", "H", "H", "V"],
    14: ["Phá quân", "M", "V", "H", "H", "Đ", "H", "M", "V", "H", "H", "Đ", "H"],
    51: ["Đà la", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H"],
    52: ["Kình dương", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H"],
    55: ["Linh tinh", "H", "H", "Đ", "Đ", "Đ", "Đ", "Đ", "H", "H", "H", "H", "H"],
    56: ["Hỏa tinh", "H", "H", "Đ", "Đ", "Đ", "Đ", "Đ", "H", "H", "H", "H", "H"],
    57: ["Văn xương", "H", "Đ", "H", "Đ", "H", "Đ", "H", "Đ", "H", "H", "Đ", "Đ"],
    58: ["Văn khúc", "H", "Đ", "H", "Đ", "H", "Đ", "H", "Đ", "H", "H", "Đ", "Đ"],
    53: ["Địa không", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ"],
    54: ["Địa kiếp", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ"],
    95: ["Hóa kỵ", null, "Đ", null, null, "Đ", null, null, "Đ", null, null, "Đ", null],
    36: ["Đại hao", null, null, "Đ", "Đ", null, null, null, null, "Đ", "Đ", null, null],
    30: ["Tiểu Hao", null, null, "Đ", "Đ", null, null, null, null, "Đ", "Đ", null, null],
    69: ["Thiên khốc", "Đ", "Đ", null, "Đ", null, null, "Đ", "Đ", null, "Đ", null, null],
    70: ["Thiên hư", "Đ", "Đ", null, "Đ", null, null, "Đ", "Đ", null, "Đ", null, null],
    98: ["Thiên mã", null, null, "Đ", null, null, "Đ", null, null, null, null, null, null],
    73: ["Thiên Hình", "H", "H", "Đ", "Đ", "H", "H", "H", "H", "Đ", "Đ", "H", "H"],
    74: ["Thiên riêu", null, null, "Đ", "Đ", null, null, null, null, null, "Đ", "Đ", null],
  };
  const GHI_DE_THAM_CHIEU = { "17,6": "H", "94,10": "H", "30,4": null, "36,10": null, "69,4": null };
  function dacTinhSao(viTri, sao, profile = "legacy_v1") {
    sao.saoDacTinh = null;
    let value = null;
    if (Object.prototype.hasOwnProperty.call(MA_TRAN_DAC_TINH, sao.saoID)) {
      const hang = MA_TRAN_DAC_TINH[sao.saoID];
      value = hang[viTri < 0 ? hang.length + viTri : viTri];
      if (value === undefined) throw new Error("IndexError");
    }
    if (profile === "tracuutuvi_reference") {
      const k = sao.saoID + "," + viTri;
      if (Object.prototype.hasOwnProperty.call(GHI_DE_THAM_CHIEU, k)) value = GHI_DE_THAM_CHIEU[k];
    }
    if (["M", "V", "Đ", "B", "H"].includes(value)) anDacTinh(sao, value);
  }

  const HANH_CUNG = [null, "Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy"];
  function cungDiaBan(cungID, placementProfile = "legacy_v1") {
    return { cungSo: cungID, placementProfile, hanhCung: HANH_CUNG[cungID], cungSao: [], cungAmDuong: pmod(cungID, 2) === 0 ? -1 : 1,
      cungTen: diaChi[cungID].tenChi, cungThan: false };
  }
  function themSao(cung, sao) { dacTinhSao(cung.cungSo, sao, cung.placementProfile); cung.cungSao.push({ ...sao }); return cung; }

  const TEN_CUNG = ["Mệnh", "Phụ mẫu", "Phúc đức", "Điền trạch", "Quan lộc", "Nô bộc", "Thiên di", "Tật Ách", "Tài Bạch", "Tử tức", "Phu thê", "Huynh đệ"];
  function diaBan(thangSinhAmLich, gioSinhAmLich, placementProfile = "legacy_v1") {
    const db = { thangSinhAmLich, gioSinhAmLich, placementProfile, thapNhiCung: [] };
    for (let i = 0; i < 13; i++) db.thapNhiCung.push(cungDiaBan(i, placementProfile));
    db.cungThan = dichCung(3, thangSinhAmLich - 1, gioSinhAmLich - 1);
    db.cungMenh = dichCung(3, thangSinhAmLich - 1, -gioSinhAmLich + 1);
    db.cungNoboc = dichCung(db.cungMenh, 5);
    db.cungTatAch = dichCung(db.cungMenh, 7);
    TEN_CUNG.forEach((ten, i) => { db.thapNhiCung[i === 0 ? db.cungMenh : dichCung(db.cungMenh, i)].cungChu = ten; });
    db.thapNhiCung[db.cungThan].cungThan = true;
    return db;
  }
  function nhapDaiHan(db, cucSo, gioiTinh) {
    for (const c of db.thapNhiCung) c.cungDaiHan = cucSo + khoangCachCung(c.cungSo, db.cungMenh, gioiTinh) * 10;
    return db;
  }
  function nhapTieuHan(db, khoiTieuHan, gioiTinh, chiNam) {
    const ty1 = dichCung(khoiTieuHan, -gioiTinh * (chiNam - 1));
    for (const c of db.thapNhiCung) c.cungTieuHan = diaChi[khoangCachCung(c.cungSo, ty1, gioiTinh) + 1].tenChi;
    return db;
  }
  function pyCung(db, i) { const c = db.thapNhiCung[i < 0 ? 13 + i : i]; if (!c) throw new Error("IndexError"); return c; }
  function nhapSao(db, cungSo, ...saos) { for (const s of saos) themSao(pyCung(db, cungSo), s); return db; }
  function nhapTuan(db, ...cs) { for (const c of cs) pyCung(db, c).tuanTrung = true; return db; }
  function nhapTriet(db, ...cs) { for (const c of cs) pyCung(db, c).trietLo = true; return db; }

  function homNay() { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`; }
  function lapThienBan(nn, tt, nnnn, gioSinh, gioiTinh, ten, db, duongLich = true, timeZone = 7) {
    const tb = {};
    tb.gioiTinh = gioiTinh === 1 ? 1 : -1;
    tb.namNu = gioiTinh === 1 ? "Nam" : "Nữ";
    const chiGioSinh = diaChi[gioSinh];
    if (!chiGioSinh) throw new Error("IndexError");
    let canGioSinh = pmod(pmod((L.jdFromDate(nn, tt, nnnn) - 1) * 2, 10) + gioSinh, 10);
    if (canGioSinh === 0) canGioSinh = 10;
    tb.chiGioSinh = chiGioSinh;
    tb.canGioSinh = canGioSinh;
    tb.gioSinh = `${thienCan[canGioSinh].tenCan} ${chiGioSinh.tenChi}`;
    tb.timeZone = timeZone;
    tb.today = homNay();
    tb.ngayDuong = nn; tb.thangDuong = tt; tb.namDuong = nnnn; tb.ten = ten;
    if (duongLich === true) [tb.ngayAm, tb.thangAm, tb.namAm, tb.thangNhuan] = ngayThangNam(nn, tt, nnnn, true, timeZone);
    else { tb.ngayAm = nn; tb.thangAm = tt; tb.namAm = nnnn; }
    [tb.canThang, tb.canNam, tb.chiNam] = ngayThangNamCanChi(tb.ngayAm, tb.thangAm, tb.namAm, false, timeZone);
    tb.chiThang = tb.thangAm;
    tb.canThangTen = thienCan[tb.canThang].tenCan;
    tb.canNamTen = thienCan[tb.canNam].tenCan;
    tb.chiThangTen = diaChi[tb.thangAm].tenChi;
    tb.chiNamTen = diaChi[tb.chiNam].tenChi;
    [tb.canNgay, tb.chiNgay] = canChiNgay(nn, tt, nnnn, duongLich, timeZone);
    tb.canNgayTen = thienCan[tb.canNgay].tenCan;
    tb.chiNgayTen = diaChi[tb.chiNgay].tenChi;
    const cungAmDuong = pmod(db.cungMenh, 2) === 1 ? 1 : -1;
    tb.amDuongNamSinh = pmod(tb.chiNam, 2) === 1 ? "Dương" : "Âm";
    tb.amDuongMenh = cungAmDuong === (pmod(tb.chiNam, 2) === 1 ? 1 : -1) ? "Âm dương thuận lý" : "Âm dương nghịch lý";
    const cuc = timCuc(db.cungMenh, tb.canNam);
    tb.hanhCuc = nguHanh(cuc).id;
    tb.tenCuc = nguHanh(cuc).tenCuc;
    tb.menhChu = diaChi[tb.chiNam].menhChu;
    tb.thanChu = diaChi[tb.chiNam].thanChu;
    tb.menh = nguHanhNapAm(tb.chiNam, tb.canNam);
    const menhCuc = sinhKhac(nguHanh(tb.menh).id, tb.hanhCuc);
    tb.sinhKhac = menhCuc === 1 ? "Bản Mệnh sinh Cục" : menhCuc === -1 ? "Bản Mệnh khắc Cục" : menhCuc === "-j" ? "Cục khắc Bản Mệnh" : menhCuc === "j" ? "Cục sinh Bản mệnh" : "Cục hòa Bản Mệnh";
    tb.banMenh = nguHanhNapAm(tb.chiNam, tb.canNam, true);
    return tb;
  }

  function lapDiaBan(nn, tt, nnnn, gioSinh, gioiTinh, duongLich, timeZone, tuHoaMethod = "nam_phai_viet", placementProfile = "tracuutuvi_reference") {
    const S = SAO;
    if (duongLich === true) [nn, tt, nnnn] = ngayThangNam(nn, tt, nnnn, duongLich, timeZone);
    const [, canNam, chiNam] = ngayThangNamCanChi(nn, tt, nnnn, false, timeZone);
    const db = diaBan(tt, gioSinh, placementProfile);
    const amDuongNamSinh = thienCan[canNam].amDuong;
    const amDuongChiNamSinh = diaChi[chiNam].amDuong;
    const cucSo = nguHanh(timCuc(db.cungMenh, canNam)).cuc;
    nhapDaiHan(db, cucSo, gioiTinh * amDuongChiNamSinh);
    nhapTieuHan(db, dichCung(11, -3 * (chiNam - 1)), gioiTinh, chiNam);
    const n = (vt, ...s) => nhapSao(db, vt, ...s);
    const viTriTuVi = timTuVi(cucSo, nn); n(viTriTuVi, S.saoTuVi);
    const viTriLiemTrinh = dichCung(viTriTuVi, 4); n(viTriLiemTrinh, S.saoLiemTrinh);
    const viTriThienDong = dichCung(viTriTuVi, 7); n(viTriThienDong, S.saoThienDong);
    const viTriVuKhuc = dichCung(viTriTuVi, 8); n(viTriVuKhuc, S.saoVuKhuc);
    const viTriThaiDuong = dichCung(viTriTuVi, 9); n(viTriThaiDuong, S.saoThaiDuong);
    const viTriThienCo = dichCung(viTriTuVi, 11); n(viTriThienCo, S.saoThienCo);
    const viTriThienPhu = dichCung(3, 3 - viTriTuVi); n(viTriThienPhu, S.saoThienPhu);
    const viTriThaiAm = dichCung(viTriThienPhu, 1); n(viTriThaiAm, S.saoThaiAm);
    const viTriThamLang = dichCung(viTriThienPhu, 2); n(viTriThamLang, S.saoThamLang);
    const viTriCuMon = dichCung(viTriThienPhu, 3); n(viTriCuMon, S.saoCuMon);
    const viTriThienTuong = dichCung(viTriThienPhu, 4); n(viTriThienTuong, S.saoThienTuong);
    const viTriThienLuong = dichCung(viTriThienPhu, 5); n(viTriThienLuong, S.saoThienLuong);
    const viTriThatSat = dichCung(viTriThienPhu, 6); n(viTriThatSat, S.saoThatSat);
    const viTriPhaQuan = dichCung(viTriThienPhu, 10); n(viTriPhaQuan, S.saoPhaQuan);
    const viTriLocTon = thienCan[canNam].vitriDiaBan; n(viTriLocTon, S.saoLocTon, S.saoBacSy);
    const adnn = gioiTinh * amDuongNamSinh;
    const vongLoc = [S.saoLucSi, S.saoThanhLong, S.saoTieuHao, S.saoTuongQuan, S.saoTauThu, S.saoPhiLiem, S.saoHyThan, S.saoBenhPhu, S.saoDaiHao, S.saoPhucBinh, S.saoQuanPhu2];
    vongLoc.forEach((s, i) => n(dichCung(viTriLocTon, (i + 1) * adnn), s));
    const viTriThaiTue = chiNam; n(viTriThaiTue, S.saoThaiTue);
    n(dichCung(viTriThaiTue, 1), S.saoThieuDuong, S.saoThienKhong);
    n(dichCung(viTriThaiTue, 2), S.saoTangMon);
    n(dichCung(viTriThaiTue, 3), S.saoThieuAm);
    n(dichCung(viTriThaiTue, 4), S.saoQuanPhu3);
    n(dichCung(viTriThaiTue, 5), S.saoTuPhu, S.saoNguyetDuc);
    n(dichCung(viTriThaiTue, 6), S.saoTuePha);
    n(dichCung(viTriThaiTue, 7), S.saoLongDuc);
    n(dichCung(viTriThaiTue, 8), S.saoBachHo);
    n(dichCung(viTriThaiTue, 9), S.saoPhucDuc, S.saoThienDuc);
    n(dichCung(viTriThaiTue, 10), S.saoDieuKhach);
    n(dichCung(viTriThaiTue, 11), S.saoTrucPhu);
    const viTriTrangSinh = timTrangSinh(cucSo); n(viTriTrangSinh, S.saoTrangSinh);
    [S.saoMocDuc, S.saoQuanDoi, S.saoLamQuan, S.saoDeVuong, S.saoSuy, S.saoBenh, S.saoTu, S.saoMo, S.saoTuyet].forEach((s, i) => n(dichCung(viTriTrangSinh, adnn * (i + 1)), s));
    n(dichCung(viTriTrangSinh, adnn * -2), S.saoThai);
    n(dichCung(viTriTrangSinh, adnn * -1), S.saoDuong);
    n(dichCung(viTriLocTon, -1), S.saoDaLa);
    const viTriKinhDuong = dichCung(viTriLocTon, 1); n(viTriKinhDuong, S.saoKinhDuong);
    const viTriDiaKiep = dichCung(11, gioSinh); n(viTriDiaKiep, S.saoDiaKiep);
    n(dichCung(12, 12 - viTriDiaKiep), S.saoDiaKhong);
    const [viTriHoaTinh, viTriLinhTinh] = timHoaLinh(chiNam, gioSinh, gioiTinh, amDuongNamSinh);
    n(viTriHoaTinh, S.saoHoaTinh); n(viTriLinhTinh, S.saoLinhTinh);
    const viTriLongTri = dichCung(5, chiNam - 1); n(viTriLongTri, S.saoLongTri);
    n(dichCung(2, 2 - viTriLongTri), S.saoPhuongCac, S.saoGiaiThan);
    const viTriTaPhu = dichCung(5, tt - 1); n(viTriTaPhu, S.saoTaPhu);
    const viTriHuuBat = dichCung(2, 2 - viTriTaPhu); n(viTriHuuBat, S.saoHuuBat);
    const viTriVanKhuc = dichCung(5, gioSinh - 1); n(viTriVanKhuc, S.saoVanKhuc);
    const viTriVanXuong = dichCung(2, 2 - viTriVanKhuc); n(viTriVanXuong, S.saoVanXuong);
    const viTriTamThai = dichCung(5, tt + nn - 2); n(viTriTamThai, S.saoTamThai);
    n(dichCung(2, 2 - viTriTamThai), S.saoBatToa);
    const viTriAnQuang = dichCung(viTriVanXuong, nn - 2); n(viTriAnQuang, S.saoAnQuang);
    n(dichCung(2, 2 - viTriAnQuang), S.saoThienQuy);
    const viTriThienKhoi = timThienKhoi(canNam); n(viTriThienKhoi, S.saoThienKhoi);
    n(dichCung(5, 5 - viTriThienKhoi), S.saoThienViet);
    n(dichCung(7, chiNam - 1), S.saoThienHu);
    n(dichCung(7, -chiNam + 1), S.saoThienKhoc);
    n(dichCung(db.cungMenh, chiNam - 1), S.saoThienTai);
    n(dichCung(db.cungThan, chiNam - 1), S.saoThienTho);
    const viTriHongLoan = dichCung(4, -chiNam + 1); n(viTriHongLoan, S.saoHongLoan);
    n(dichCung(viTriHongLoan, 6), S.saoThienHy);
    const [viTriThienQuan, viTriThienPhuc] = timThienQuanThienPhuc(canNam);
    n(viTriThienQuan, S.saoThienQuan); n(viTriThienPhuc, S.saoThienPhuc);
    const viTriThienHinh = dichCung(10, tt - 1); n(viTriThienHinh, S.saoThienHinh);
    n(dichCung(viTriThienHinh, 4), S.saoThienRieu, S.saoThienY);
    const viTriCoThan = timCoThan(chiNam); n(viTriCoThan, S.saoCoThan);
    n(dichCung(viTriCoThan, -4), S.saoQuaTu);
    const viTriVanTinh = dichCung(viTriKinhDuong, 2); n(viTriVanTinh, S.saoVanTinh);
    const viTriDuongPhu = dichCung(viTriVanTinh, 2); n(viTriDuongPhu, S.saoDuongPhu);
    n(dichCung(viTriDuongPhu, 3), S.saoQuocAn);
    n(dichCung(viTriVanKhuc, 2), S.saoThaiPhu);
    n(dichCung(viTriVanKhuc, -2), S.saoPhongCao);
    n(placementProfile === "tracuutuvi_reference" ? dichCung(9, tt - 1) : dichCung(9, 2 * tt - 2), S.saoThienGiai);
    n(dichCung(viTriTaPhu, 3), S.saoDiaGiai);
    n(5, S.saoThienLa);
    n(11, S.saoDiaVong);
    n(db.cungNoboc, S.saoThienThuong);
    n(db.cungTatAch, S.saoThienSu);
    const viTriThienMa = timThienMa(chiNam); n(viTriThienMa, S.saoThienMa);
    n(dichCung(viTriThienMa, 2), S.saoHoaCai);
    const viTriKiepSat = dichCung(viTriThienMa, 3); n(viTriKiepSat, S.saoKiepSat);
    n(dichCung(viTriKiepSat, 4), S.saoDaoHoa);
    n(timPhaToai(chiNam, placementProfile), S.saoPhaToai);
    n(dichCung(chiNam, -tt + gioSinh), S.saoDauQuan);
    let loc, quyen, khoa, ky;
    switch (canNam) {
      case 1: [loc, quyen, khoa, ky] = [viTriLiemTrinh, viTriPhaQuan, viTriVuKhuc, viTriThaiDuong]; break;
      case 2: [loc, quyen, khoa, ky] = [viTriThienCo, viTriThienLuong, viTriTuVi, viTriThaiAm]; break;
      case 3: [loc, quyen, khoa, ky] = [viTriThienDong, viTriThienCo, viTriVanXuong, viTriLiemTrinh]; break;
      case 4: [loc, quyen, khoa, ky] = [viTriThaiAm, viTriThienDong, viTriThienCo, viTriCuMon]; break;
      case 5: [loc, quyen, khoa, ky] = [viTriThamLang, viTriThaiAm, viTriHuuBat, viTriThienCo]; break;
      case 6: [loc, quyen, khoa, ky] = [viTriVuKhuc, viTriThamLang, viTriThienLuong, viTriVanKhuc]; break;
      case 7: [loc, quyen] = [viTriThaiDuong, viTriVuKhuc];
        [khoa, ky] = tuHoaMethod === "toan_tap" ? [viTriThaiAm, viTriThienDong] : [viTriThienDong, viTriThaiAm]; break;
      case 8: [loc, quyen, khoa, ky] = [viTriCuMon, viTriThaiDuong, viTriVanKhuc, viTriVanXuong]; break;
      case 9: [loc, quyen, khoa, ky] = [viTriThienLuong, viTriTuVi, tuHoaMethod === "toan_thu" ? viTriThienPhu : viTriTaPhu, viTriVuKhuc]; break;
      case 10: [loc, quyen, khoa, ky] = [viTriPhaQuan, viTriCuMon, viTriThaiAm, viTriThamLang]; break;
      default: throw new Error("UnboundLocalError");
    }
    n(loc, S.saoHoaLoc); n(quyen, S.saoHoaQuyen); n(khoa, S.saoHoaKhoa); n(ky, S.saoHoaKy);
    const [viTriLuuHa, viTriThienTru] = timLuuTru(canNam);
    n(viTriLuuHa, S.saoLuuHa); n(viTriThienTru, S.saoThienTru);
    nhapTuan(db, ...timTuan(canNam, chiNam));
    nhapTriet(db, ...timTriet(canNam));
    return db;
  }

  const api = { SAO, dacTinhSao, cungDiaBan, diaBan, nhapSao, lapThienBan, lapDiaBan };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.DiaBan = api;
  if (isNode) module.exports = api;
})(typeof self !== "undefined" ? self : this);


/* engine-js/py.js */
/* Các phép toán mang đúng nghĩa của Python để bộ máy JavaScript cho kết quả y hệt:
   round() làm tròn chính xác nửa về số chẵn, % và // của số thực, datetime/timedelta tới micro giây. */
(function (root) {
  "use strict";
  const buf = new DataView(new ArrayBuffer(8));
  // Tách số thực x (hữu hạn, khác 0) thành mant * 2^exp với mant là BigInt.
  function tachSo(x) {
    buf.setFloat64(0, x);
    const hi = buf.getUint32(0), lo = buf.getUint32(4);
    const bieuMu = (hi >>> 20) & 0x7ff;
    let mant = (BigInt(hi & 0xfffff) << 32n) | BigInt(lo);
    let exp;
    if (bieuMu === 0) exp = -1074; else { mant |= 1n << 52n; exp = bieuMu - 1075; }
    return { mant, exp };
  }
  // round(x, n) của Python 3 (n >= 0): làm tròn đúng giá trị nhị phân, hòa thì về chẵn.
  function round(x, n) {
    if (n === undefined || n === null) return roundInt(x);
    if (!Number.isFinite(x) || x === 0) return x;
    const am = x < 0, { mant, exp } = tachSo(Math.abs(x));
    const p10 = 10n ** BigInt(n);
    let q;
    if (exp >= 0) q = (mant << BigInt(exp)) * p10;
    else {
      const tu = mant * p10, mau = 1n << BigInt(-exp);
      q = tu / mau;
      const du = tu - q * mau;
      if (du * 2n > mau || (du * 2n === mau && (q & 1n) === 1n)) q += 1n;
    }
    const kq = Number(`${q}e-${n}`);
    return am ? -kq : kq;
  }
  // round(x) không có số chữ số: ra số nguyên, hòa về chẵn.
  function roundInt(x) {
    const f = Math.floor(x), d = x - f;
    if (d > 0.5) return f + 1;
    if (d < 0.5) return f;
    return f % 2 === 0 ? f : f + 1;
  }
  function fmod(a, b) { let m = a % b; if (m !== 0 && (b < 0) !== (m < 0)) m += b; return m; }
  function floordiv(a, b) {
    let mod = a % b, div = (a - mod) / b;
    if (mod && ((b < 0) !== (mod < 0))) { mod += b; div -= 1; }
    if (div) { let f = Math.floor(div); if (div - f > 0.5) f += 1; return f; }
    return 0;
  }

  /* ---- datetime: số micro giây (BigInt) tính từ 0001-01-01 00:00 ---- */
  const US_NGAY = 86400000000n;
  const NHUAN = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const TRUOC_THANG = [0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  function toOrdinal(y, m, d) {
    const y1 = y - 1;
    return y1 * 365 + Math.floor(y1 / 4) - Math.floor(y1 / 100) + Math.floor(y1 / 400) + TRUOC_THANG[m] + (m > 2 && NHUAN(y) ? 1 : 0) + d;
  }
  function fromOrdinal(n) {
    let n0 = n - 1;
    const n400 = Math.floor(n0 / 146097); n0 %= 146097;
    const n100 = Math.floor(n0 / 36524); n0 %= 36524;
    const n4 = Math.floor(n0 / 1461); n0 %= 1461;
    const n1 = Math.floor(n0 / 365); n0 %= 365;
    let y = n400 * 400 + 1 + n100 * 100 + n4 * 4 + n1;
    if (n1 === 4 || n100 === 4) return [y - 1, 12, 31];
    const nhuan = n1 === 3 && (n4 !== 24 || n100 === 3);
    let m = (n0 + 50) >> 5;
    let truoc = TRUOC_THANG[m] + (m > 2 && nhuan ? 1 : 0);
    if (truoc > n0) { m -= 1; truoc = TRUOC_THANG[m] + (m > 2 && nhuan ? 1 : 0); }
    return [y, m, n0 - truoc + 1];
  }
  function datetime(y, m, d, h = 0, mi = 0, s = 0, us = 0) {
    return (BigInt(toOrdinal(y, m, d)) * US_NGAY) + BigInt(h) * 3600000000n + BigInt(mi) * 60000000n + BigInt(s) * 1000000n + BigInt(us);
  }
  function parts(t) {
    const ngay = t / US_NGAY, du = t - ngay * US_NGAY;
    const [y, m, d] = fromOrdinal(Number(ngay));
    const tong = Number(du);
    return { y, m, d, h: Math.floor(tong / 3600e6), mi: Math.floor(tong / 60e6) % 60, s: Math.floor(tong / 1e6) % 60, us: tong % 1e6 };
  }
  // timedelta / 2: chia micro giây, làm tròn nửa về chẵn.
  function chiaTimedelta(td, k) {
    const bk = BigInt(k); // k > 0
    let q = td / bk, r = td - q * bk;
    if (r < 0n) { q -= 1n; r += bk; } // đưa về chia lấy sàn, 0 <= r < k
    if (r * 2n > bk || (r * 2n === bk && (q & 1n) !== 0n)) q += 1n;
    return q;
  }
  const p2 = (n) => String(n).padStart(2, "0");
  function isoMinutes(t) { const p = parts(t); return `${String(p.y).padStart(4, "0")}-${p2(p.m)}-${p2(p.d)}T${p2(p.h)}:${p2(p.mi)}`; }

  const api = { round, roundInt, fmod, floordiv, toOrdinal, fromOrdinal, datetime, parts, chiaTimedelta, isoMinutes, US_NGAY };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.Py = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);


/* engine-js/chart-core.js */
/* Chuẩn hóa ngày sinh, phân loại sao, quan hệ cung, sao lưu niên và khung lá số, chép đúng
   tuvi_engine/normalizer.py, presentation.py, relations.py, annual.py và phần lá số của chart.py. */
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const E = root.TuViEngineJS || {};
  const L = isNode ? require("./lich-hnd.js") : E.LichHND;
  const A = isNode ? require("./am-duong.js") : E.AmDuong;
  const { diaChi, thienCan, dichCung, pmod, timThienMa } = A;
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const p2 = (n) => String(n).padStart(2, "0");
  const p4 = (n) => String(n).padStart(4, "0");

  class BirthDataError extends Error { constructor(m) { super(m); this.name = "BirthDataError"; } }

  /* ---- Ngày dương lịch kiểu datetime.date của Python ---- */
  function laNamNhuan(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
  function soNgayThang(y, m) { return [31, laNamNhuan(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]; }
  function taoNgay(y, m, d) {
    if (!(y >= 1 && y <= 9999)) throw new Error(`year ${y} is out of range`);
    if (!(m >= 1 && m <= 12)) throw new Error("month must be in 1..12");
    if (!(d >= 1 && d <= soNgayThang(y, m))) throw new Error("day is out of range for month");
    return { y, m, d };
  }
  function congNgay(n, k) { const t = new Date(Date.UTC(2000, n.m - 1, n.d)); t.setUTCFullYear(n.y); t.setUTCDate(t.getUTCDate() + k); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
  const isoNgay = (n) => `${p4(n.y)}-${p2(n.m)}-${p2(n.d)}`;

  /* ---- normalizer.py ---- */
  function hourToBranch(hour) {
    if (!(hour >= 0 && hour <= 23)) throw new BirthDataError("Giờ phải nằm trong khoảng 0–23.");
    return pmod(Math.floor((hour + 1) / 2), 12) + 1;
  }
  function effectiveLeapMonth(month, day, year, isLeap) {
    if (!isLeap || day <= 15) return [month, year];
    if (month === 12) return [1, year + 1];
    return [month + 1, year];
  }
  function validateLunar(day, month, year, leap) {
    if (!(month >= 1 && month <= 12 && day >= 1 && day <= 30 && year >= 1600 && year <= 2600)) throw new BirthDataError("Ngày âm lịch không hợp lệ hoặc ngoài phạm vi 1600–2600.");
    const solar = L.L2S(day, month, year, leap ? 1 : 0, 7);
    if (solar[0] === 0 && solar[1] === 0 && solar[2] === 0) throw new BirthDataError("Tháng nhuận không tồn tại trong năm đã chọn.");
    const [sd, sm, sy] = solar;
    const c = L.S2L(sd, sm, sy, 7);
    if (c[0] !== day || c[1] !== month || c[2] !== year || Boolean(c[3]) !== Boolean(leap)) throw new BirthDataError("Ngày âm lịch không tồn tại trong tháng đã chọn.");
    return taoNgay(sy, sm, sd);
  }
  function normalizeBirth(data) {
    if (data.gender !== 1 && data.gender !== -1) throw new BirthDataError("Giới tính không hợp lệ.");
    if (!["nam_phai_viet", "toan_thu", "toan_tap"].includes(data.tu_hoa_method)) throw new BirthDataError("Bảng Tứ Hóa không hợp lệ.");
    if (!["tracuutuvi_reference", "legacy_v1"].includes(data.placement_profile)) throw new BirthDataError("Bộ quy tắc an sao không hợp lệ.");
    if (!(data.hour >= 0 && data.hour <= 23 && data.minute >= 0 && data.minute <= 59)) throw new BirthDataError("Giờ/phút sinh không hợp lệ.");
    let inputDate;
    if (data.calendar_type === "solar") {
      try { inputDate = taoNgay(data.year, data.month, data.day); } catch (e) { throw new BirthDataError(e.message); }
    } else if (data.calendar_type === "lunar") inputDate = validateLunar(data.day, data.month, data.year, data.is_leap_month);
    else throw new BirthDataError("Loại lịch phải là dương lịch hoặc âm lịch.");
    if (!(inputDate.y >= 1600 && inputDate.y <= 2600)) throw new BirthDataError("Năm sinh phải nằm trong khoảng 1600–2600.");
    const rolled = data.hour >= 23;
    const eff = rolled ? congNgay(inputDate, 1) : inputDate;
    const [ld, lm, ly, leap] = L.S2L(eff.d, eff.m, eff.y, 7);
    const [cm, cy] = effectiveLeapMonth(lm, ld, ly, Boolean(leap));
    return {
      input_solar_datetime: `${isoNgay(inputDate)}T${p2(data.hour)}:${p2(data.minute)}:00`,
      rolled_at_23: rolled,
      effective_solar_date: isoNgay(eff),
      lunar_day: ld, lunar_month: lm, lunar_year: ly, lunar_leap: Boolean(leap),
      chart_lunar_day: ld, chart_lunar_month: cm, chart_lunar_year: cy,
      hour_branch: hourToBranch(data.hour),
      _input: inputDate, _eff: eff, _hour: data.hour, _minute: data.minute,
    };
  }
  function normalizedToDict(n) {
    const o = {};
    for (const k of ["input_solar_datetime", "rolled_at_23", "effective_solar_date", "lunar_day", "lunar_month", "lunar_year", "lunar_leap", "chart_lunar_day", "chart_lunar_month", "chart_lunar_year", "hour_branch"]) o[k] = n[k];
    return o;
  }

  /* ---- presentation.py ---- */
  const ELEMENT_COLORS = { K: "#6B7280", M: "#15803D", T: "#1D4ED8", H: "#DC2626", O: "#A16207" };
  const ELEMENT_NAMES = { K: "Kim", M: "Mộc", T: "Thủy", H: "Hỏa", O: "Thổ" };
  const laSo = (v) => typeof v === "number";
  function starElementCode(star) { const c = String(star.saoNguHanh ?? "").toUpperCase(); return has(ELEMENT_COLORS, c) ? c : ""; }
  function starElementName(star) { const c = starElementCode(star); return c ? ELEMENT_NAMES[c] : "Chưa xác định"; }
  function starColor(star) { const c = starElementCode(star); return c ? ELEMENT_COLORS[c] : "#333333"; }
  const isMainStar = (s) => s.saoLoai === 1;
  const isTrangSinhStar = (s) => Boolean(s.vongTrangSinh) || (Number.isInteger(s.saoID) && s.saoID >= 39 && s.saoID <= 50);
  function isGoodStar(s) { if (isMainStar(s) || isTrangSinhStar(s)) return false; return laSo(s.saoLoai) && s.saoLoai < 10; }
  function isBadStar(s) { if (isMainStar(s) || isTrangSinhStar(s)) return false; return laSo(s.saoLoai) && s.saoLoai > 10; }
  function starNature(s) { return isMainStar(s) ? "main" : isTrangSinhStar(s) ? "trang_sinh" : isGoodStar(s) ? "good" : isBadStar(s) ? "bad" : "neutral"; }
  function splitPalaceStars(stars) {
    const g = { main: [], good: [], bad: [], neutral: [], trang_sinh: null };
    for (const s of stars) {
      if (isTrangSinhStar(s)) g.trang_sinh = s;
      else if (isMainStar(s)) g.main.push(s);
      else if (isGoodStar(s)) g.good.push(s);
      else if (isBadStar(s)) g.bad.push(s);
      else g.neutral.push(s);
    }
    return g;
  }
  const elementLegendText = () => "Kim: xám bạc · Mộc: xanh lá · Thủy: xanh lam · Hỏa: đỏ · Thổ: nâu vàng";

  /* ---- relations.py ---- */
  const SIX_HARMONY = { 1: 2, 2: 1, 3: 12, 12: 3, 4: 11, 11: 4, 5: 10, 10: 5, 6: 9, 9: 6, 7: 8, 8: 7 };
  const HARM = { 1: 8, 8: 1, 2: 7, 7: 2, 3: 6, 6: 3, 4: 5, 5: 4, 9: 12, 12: 9, 10: 11, 11: 10 };
  const BREAK = { 1: 10, 10: 1, 2: 5, 5: 2, 3: 12, 12: 3, 4: 7, 7: 4, 6: 9, 9: 6, 8: 11, 11: 8 };
  const names = (stars) => stars.filter((s) => s.saoTen).map((s) => s.saoTen ?? "");
  function starDetail(star) {
    const name = star.saoTen ?? "", en = has(star, "element_name") ? star.element_name : "Chưa xác định";
    return { star_id: star.saoID ?? null, name, element_code: starElementCode(star), element_name: en,
      element_color: has(star, "element_color") ? star.element_color : "#333333", nature: has(star, "nature") ? star.nature : "neutral",
      label: name ? `${name} (${en})` : "" };
  }
  const details = (stars) => stars.filter((s) => s.saoTen).map(starDetail);
  function brief(p) {
    const g = splitPalaceStars(p.stars), good = g.good.concat(g.neutral);
    const tr = p.stars.filter((s) => [92, 93, 94, 95].includes(s.saoID));
    const an = p.annual_stars || [];
    const ag = an.filter((s) => s.nature === "good"), ab = an.filter((s) => s.nature === "bad"), anu = an.filter((s) => !["good", "bad"].includes(s.nature));
    return { branch_id: p.branch_id, branch: p.branch_name, palace: p.palace_name, major_stars: names(g.main), good_stars: names(good), bad_stars: names(g.bad),
      transformations: names(tr), trang_sinh: g.trang_sinh ? (g.trang_sinh.saoTen ?? null) : null,
      major_star_details: details(g.main), good_star_details: details(good), bad_star_details: details(g.bad), transformation_details: details(tr),
      trang_sinh_detail: g.trang_sinh ? starDetail(g.trang_sinh) : null, annual_stars: names(an), annual_star_details: details(an),
      annual_good_star_details: details(ag.concat(anu)), annual_bad_star_details: details(ab), tuan: p.has_tuan, triet: p.has_triet };
  }
  function buildRelations(palaces) {
    const by = new Map(); for (const p of palaces) by.set(p.branch_id, p);
    const out = {};
    for (const [b, p] of by) {
      out[String(b)] = { palace: p.palace_name, branch: p.branch_name, self: brief(p), opposite: brief(by.get(dichCung(b, 6))),
        adjacent: [dichCung(b, -1), dichCung(b, 1)].map((i) => brief(by.get(i))), trine: [dichCung(b, 4), dichCung(b, 8)].map((i) => brief(by.get(i))),
        six_harmony: brief(by.get(SIX_HARMONY[b])), harm: brief(by.get(HARM[b])), break: brief(by.get(BREAK[b])) };
    }
    return out;
  }

  /* ---- annual.py ---- */
  const TU_HOA_CAN = { 1: [2, 14, 4, 5], 2: [6, 12, 1, 8], 3: [3, 6, 57, 2], 4: [8, 3, 6, 10], 5: [9, 8, 62, 6], 6: [4, 9, 12, 58], 7: [5, 4, 3, 8], 8: [10, 5, 58, 57], 9: [12, 1, 61, 4], 10: [14, 10, 8, 9] };
  const LUU_TU_HOA = [["Hóa lộc", "M", 3], ["Hóa quyền", "T", 4], ["Hóa khoa", "T", 5], ["Hóa kỵ", "T", 13]];
  function tuHoaTargets(can, method) {
    let [loc, quyen, khoa, ky] = TU_HOA_CAN[can];
    if (can === 7 && method === "toan_tap") [khoa, ky] = [8, 3];
    if (can === 9 && method === "toan_thu") khoa = 7;
    return [loc, quyen, khoa, ky];
  }
  function yearCanChi(year) {
    if (!(year >= 1600 && year <= 2600)) throw new Error("Năm xem lưu niên phải nằm trong khoảng 1600–2600.");
    const can = pmod(year - 4, 10) + 1, chi = pmod(year - 4, 12) + 1;
    return [can, chi, `${thienCan[can].tenCan} ${diaChi[chi].tenChi}`];
  }
  function annualStar(id, name, element, type, year, group) {
    const s = { saoID: id, saoTen: `L.${name}`, saoNguHanh: element, saoLoai: type, saoDacTinh: null, is_annual: true, annual_year: year, annual_group: group };
    s.nature = starNature(s); s.element_name = starElementName(s); s.element_color = starColor(s);
    return s;
  }
  function buildAnnualLayer(year, palaces, method) {
    const [can, chi, canChi] = yearCanChi(year);
    const by = new Map(); for (const p of palaces) by.set(Math.trunc(p.branch_id), p);
    for (let b = 1; b <= 12; b++) if (!by.has(b) || by.size !== 12) throw new Error("Địa bàn phải có đủ 12 địa chi trước khi an sao lưu niên.");
    for (const p of by.values()) p.annual_stars = [];
    const placements = [];
    let nextId = 2000;
    const add = (branch, name, el, type, group) => {
      branch = pmod(Math.trunc(branch) - 1, 12) + 1; nextId += 1;
      const s = annualStar(nextId, name, el, type, year, group);
      by.get(branch).annual_stars.push(s);
      placements.push({ branch_id: branch, branch: by.get(branch).branch_name, ...s });
    };
    add(chi, "Thái tuế", "H", 15, "thai_tue");
    add(dichCung(chi, 2), "Tang môn", "M", 12, "thai_tue");
    add(dichCung(chi, 8), "Bạch hổ", "K", 12, "thai_tue");
    const locTon = Math.trunc(thienCan[can].vitriDiaBan);
    add(locTon, "Lộc tồn", "O", 3, "loc_ton");
    add(dichCung(locTon, 1), "Kình dương", "K", 11, "loc_ton");
    add(dichCung(locTon, -1), "Đà la", "K", 11, "loc_ton");
    add(timThienMa(chi), "Thiên mã", "H", 3, "branch_auxiliary");
    add(dichCung(7, -chi + 1), "Thiên khốc", "T", 12, "branch_auxiliary");
    add(dichCung(7, chi - 1), "Thiên hư", "T", 12, "branch_auxiliary");
    const starBranch = new Map();
    for (const [b, p] of by) for (const s of p.stars || []) if (Number.isInteger(s.saoID) && !starBranch.has(s.saoID)) starBranch.set(s.saoID, b);
    tuHoaTargets(can, method).forEach((t, i) => { if (starBranch.has(t)) add(starBranch.get(t), ...LUU_TU_HOA[i], "luu_tu_hoa"); });
    const k = (s) => [String(s.annual_group ?? ""), Math.trunc(s.saoID ?? 0)];
    for (const p of by.values()) p.annual_stars.sort((a, b) => { const x = k(a), y = k(b); return x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : x[1] - y[1]; });
    return { year, year_stem_id: can, year_branch_id: chi, year_can_chi: canChi, profile: "tracuutuvi_reference_9_stars+luu_tu_hoa", star_count: placements.length,
      scope: ["Lưu Thái Tuế, Lưu Tang Môn, Lưu Bạch Hổ", "Lưu Lộc Tồn, Lưu Kình Dương, Lưu Đà La", "Lưu Thiên Mã, Lưu Thiên Khốc, Lưu Thiên Hư", "Lưu Tứ Hóa theo can năm xem"],
      excluded: ["9 sao còn lại của vòng Thái Tuế"], placements };
  }

  const api = { BirthDataError, taoNgay, congNgay, soNgayThang, hourToBranch, effectiveLeapMonth, normalizeBirth, normalizedToDict,
    ELEMENT_COLORS, ELEMENT_NAMES, starElementCode, starElementName, starColor, isMainStar, isTrangSinhStar, isGoodStar, isBadStar, starNature,
    splitPalaceStars, elementLegendText, buildRelations, starDetail, tuHoaTargets, yearCanChi, buildAnnualLayer };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.ChartCore = api;
  if (isNode) module.exports = api;
})(typeof self !== "undefined" ? self : this);


/* engine-js/bazi.js */
/* Bát Tự (Tứ Trụ) và kinh độ Mặt Trời VSOP87 rút gọn, chép đúng tuvi_engine/bazi.py và sun_vsop.py. */
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const E = root.TuViEngineJS || {};
  const P = isNode ? require("./py.js") : E.Py;
  const A = isNode ? require("./am-duong.js") : E.AmDuong;
  const H = isNode ? require("./lich-hnd.js") : E.LichHND;
  const { round, fmod, floordiv } = P;

  /* ---- sun_vsop.py ---- */
  const VL = [[[175347046, 0, 0], [3341656, 4.6692568, 6283.07585], [34894, 4.6261, 12566.1517], [3497, 2.7441, 5753.3849], [3418, 2.8289, 3.5231], [3136, 3.6277, 77713.7715], [2676, 4.4181, 7860.4194], [2343, 6.1352, 3930.2097], [1324, 0.7425, 11506.7698], [1273, 2.0371, 529.691], [1199, 1.1096, 1577.3435], [990, 5.233, 5884.927], [902, 2.045, 26.298], [857, 3.508, 398.149], [780, 1.179, 5223.694], [753, 2.533, 5507.553], [505, 4.583, 18849.228], [492, 4.205, 775.523], [357, 2.92, 0.067], [317, 5.849, 11790.629], [284, 1.899, 796.298], [271, 0.315, 10977.079], [243, 0.345, 5486.778], [206, 4.806, 2544.314], [205, 1.869, 5573.143], [202, 2.458, 6069.777], [156, 0.833, 213.299], [132, 3.411, 2942.463], [126, 1.083, 20.775], [115, 0.645, 0.98], [103, 0.636, 4694.003], [102, 0.976, 15720.839], [102, 4.267, 7.114], [99, 6.21, 2146.17], [98, 0.68, 155.42], [86, 5.98, 161000.69], [85, 1.3, 6275.96], [85, 3.67, 71430.7], [80, 1.81, 17260.15], [79, 3.04, 12036.46], [75, 1.76, 5088.63], [74, 3.5, 3154.69], [74, 4.68, 801.82], [70, 0.83, 9437.76], [62, 3.98, 8827.39], [61, 1.82, 7084.9], [57, 2.78, 6286.6], [56, 4.39, 14143.5], [56, 3.47, 6279.55], [52, 0.19, 12139.55], [52, 1.33, 1748.02], [51, 0.28, 5856.48], [49, 0.49, 1194.45], [41, 5.37, 8429.24], [41, 2.4, 19651.05], [39, 6.17, 10447.39], [37, 6.04, 10213.29], [37, 2.57, 1059.38], [36, 1.71, 2352.87], [36, 1.78, 6812.77], [33, 0.59, 17789.85], [30, 0.44, 83996.85], [30, 2.74, 1349.87], [25, 3.16, 4690.48]], [[628331966747, 0, 0], [206059, 2.678235, 6283.07585], [4303, 2.6351, 12566.1517], [425, 1.59, 3.523], [119, 5.796, 26.298], [109, 2.966, 1577.344], [93, 2.59, 18849.23], [72, 1.14, 529.69], [68, 1.87, 398.15], [67, 4.41, 5507.55], [59, 2.89, 5223.69], [56, 2.17, 155.42], [45, 0.4, 796.3], [36, 0.47, 775.52], [29, 2.65, 7.11], [21, 5.34, 0.98], [19, 1.85, 5486.78], [19, 4.97, 213.3], [17, 2.99, 6275.96], [16, 0.03, 2544.31], [16, 1.43, 2146.17], [15, 1.21, 10977.08], [12, 2.83, 1748.02], [12, 3.26, 5088.63], [12, 5.27, 1194.45], [12, 2.08, 4694.0], [11, 0.77, 553.57], [10, 1.3, 6286.6], [10, 4.24, 1349.87], [9, 2.7, 242.73], [9, 5.64, 951.72], [8, 5.3, 2352.87], [6, 2.65, 9437.76], [6, 4.67, 4690.48]], [[52919, 0, 0], [8720, 1.0721, 6283.0758], [309, 0.867, 12566.152], [27, 0.05, 3.52], [16, 5.19, 26.3], [16, 3.68, 155.42], [10, 0.76, 18849.23], [9, 2.06, 77713.77], [7, 0.83, 775.52], [5, 4.66, 1577.34], [4, 1.03, 7.11], [4, 3.44, 5573.14], [3, 5.14, 796.3], [3, 6.05, 5507.55], [3, 1.19, 242.73], [3, 6.12, 529.69], [3, 0.31, 398.15], [3, 2.28, 553.57], [2, 4.38, 5223.69], [2, 3.75, 0.98]], [[289, 5.844, 6283.076], [35, 0, 0], [17, 5.49, 12566.15], [3, 5.2, 155.42], [1, 4.72, 3.52], [1, 5.3, 18849.23], [1, 5.97, 242.73]], [[114, 3.142, 0], [8, 4.13, 6283.08], [1, 3.84, 12566.15]], [[1, 3.14, 0]]];
  const VR = [[[100013989, 0, 0], [1670700, 3.0984635, 6283.07585], [13956, 3.05525, 12566.1517], [3084, 5.1985, 77713.7715], [1628, 1.1739, 5753.3849], [1576, 2.8469, 7860.4194], [925, 5.453, 11506.77], [542, 4.564, 3930.21], [472, 3.661, 5884.927], [346, 0.964, 5507.553], [329, 5.9, 5223.694], [307, 0.299, 5573.143], [243, 4.273, 11790.629], [212, 5.847, 1577.344], [186, 5.022, 10977.079], [175, 3.012, 18849.228], [110, 5.055, 5486.778], [98, 0.89, 6069.78], [86, 5.69, 15720.84], [86, 1.27, 161000.69], [65, 0.27, 17260.15], [63, 0.92, 529.69], [57, 2.01, 83996.85], [56, 5.24, 71430.7], [49, 3.25, 2544.31], [47, 2.58, 775.52], [45, 5.54, 9437.76], [43, 6.01, 6275.96], [39, 5.36, 4694.0], [38, 2.39, 8827.39], [37, 0.83, 19651.05], [37, 4.9, 12139.55], [36, 1.67, 12036.46], [35, 1.84, 2942.46], [33, 0.24, 7084.9], [32, 0.18, 5088.63], [32, 1.78, 398.15], [28, 1.21, 6286.6], [28, 1.9, 6279.55], [26, 4.59, 10447.39]], [[103019, 1.10749, 6283.07585], [1721, 1.0644, 12566.1517], [702, 3.142, 0], [32, 1.02, 18849.23], [31, 2.84, 5507.55], [25, 1.32, 5223.69], [18, 1.42, 1577.34], [10, 5.91, 10977.08], [9, 1.42, 6275.96], [9, 0.27, 5486.78]], [[4359, 5.7846, 6283.0758], [124, 5.579, 12566.152], [12, 3.14, 0], [9, 3.63, 77713.77], [6, 1.87, 5573.14], [3, 5.47, 18849.23]], [[145, 4.273, 6283.076], [7, 3.92, 12566.15]], [[4, 2.56, 6283.08]]];
  function series(tables, tau) {
    let tong = 0;
    for (let i = 0; i < tables.length; i++) {
      let s = 0;
      for (const [a, b, c] of tables[i]) s += a * Math.cos(b + c * tau);
      tong += s * tau ** i;
    }
    return tong / 1e8;
  }
  function deltaTSeconds(y) {
    let t, u;
    if (y < 1900) { u = (y - 1820) / 100; return -20 + 32 * u * u; }
    if (y < 1920) { t = y - 1900; return -2.79 + 1.494119 * t - 0.0598939 * t ** 2 + 0.0061966 * t ** 3 - 0.000197 * t ** 4; }
    if (y < 1941) { t = y - 1920; return 21.20 + 0.84493 * t - 0.07610 * t ** 2 + 0.0020936 * t ** 3; }
    if (y < 1961) { t = y - 1950; return 29.07 + 0.407 * t - t ** 2 / 233 + t ** 3 / 2547; }
    if (y < 1986) { t = y - 1975; return 45.45 + 1.067 * t - t ** 2 / 260 - t ** 3 / 718; }
    if (y < 2005) { t = y - 2000; return 63.86 + 0.3345 * t - 0.060374 * t ** 2 + 0.0017275 * t ** 3 + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5; }
    if (y < 2050) { t = y - 2000; return 62.92 + 0.32217 * t + 0.005589 * t ** 2; }
    if (y < 2150) { u = (y - 1820) / 100; return -20 + 32 * u * u - 0.5628 * (2150 - y); }
    u = (y - 1820) / 100; return -20 + 32 * u * u;
  }
  const deg = (x) => x * (180 / Math.PI), rad = (x) => x * (Math.PI / 180);
  function apparentLongitude(jdUt) {
    const year = 2000 + (jdUt - 2451545.0) / 365.25;
    const jde = jdUt + deltaTSeconds(year) / 86400.0;
    const tau = (jde - 2451545.0) / 365250.0, T = tau * 10;
    const Lx = series(VL, tau), Rx = series(VR, tau);
    let lam = deg(Lx) + 180.0;
    lam -= 0.09033 / 3600.0;
    const omega = rad(125.04452 - 1934.136261 * T);
    const ls = rad(280.4665 + 36000.7698 * T), lm = rad(218.3165 + 481267.8813 * T);
    const dpsi = (-17.20 * Math.sin(omega) - 1.32 * Math.sin(2 * ls) - 0.23 * Math.sin(2 * lm) + 0.21 * Math.sin(2 * omega)) / 3600.0;
    const aberr = -20.4898 / 3600.0 / Rx;
    return fmod(lam + dpsi + aberr, 360.0);
  }

  /* ---- bazi.py ---- */
  const STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const BRANCHES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const ELEMENTS = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  const STEM_ELEMENT = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  const BRANCH_ELEMENT = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  const YIN_YANG = ["Dương", "Âm"];
  const HIDDEN_STEMS = { 0: [9], 1: [5, 9, 7], 2: [0, 2, 4], 3: [1], 4: [4, 1, 9], 5: [2, 4, 6], 6: [3, 5], 7: [5, 3, 1], 8: [6, 8, 4], 9: [7], 10: [4, 7, 3], 11: [8, 0] };
  const HIDDEN_WEIGHTS = { 1: [1.0], 2: [0.7, 0.3], 3: [0.6, 0.25, 0.15] };
  const MONTH_JIE_NAMES = ["Lập Xuân", "Kinh Trập", "Thanh Minh", "Lập Hạ", "Mang Chủng", "Tiểu Thử", "Lập Thu", "Bạch Lộ", "Hàn Lộ", "Lập Đông", "Đại Tuyết", "Tiểu Hàn"];
  const TEN_GOD_LABELS = { peer_same: "Tỷ Kiên", peer_other: "Kiếp Tài", output_same: "Thực Thần", output_other: "Thương Quan", wealth_same: "Thiên Tài", wealth_other: "Chính Tài",
    officer_same: "Thất Sát", officer_other: "Chính Quan", resource_same: "Thiên Ấn", resource_other: "Chính Ấn" };
  const pm = A.pmod;

  function julianDayUtc(t, tz = 7.0) {
    const p = P.parts(t);
    const hourUtc = p.h + p.mi / 60.0 + p.s / 3600.0 - tz;
    return H.jdFromDate(p.d, p.m, p.y) - 0.5 + hourUtc / 24.0;
  }
  const solarLongitudeDeg = (t, tz = 7.0) => apparentLongitude(julianDayUtc(t, tz));
  const monthOrderFromLongitude = (lon) => Math.trunc(floordiv(fmod(lon - 315.0, 360.0), 30.0));
  const giua = (lo, hi) => lo + P.chiaTimedelta(hi - lo, 2);
  function findLichun(year) {
    let lo = P.datetime(year, 1, 20), hi = P.datetime(year, 2, 20);
    for (let i = 0; i < 60; i++) { const mid = giua(lo, hi); if (monthOrderFromLongitude(solarLongitudeDeg(mid)) === 11) lo = mid; else hi = mid; }
    return hi;
  }
  function findMonthBoundary(birth, forward) {
    const start = monthOrderFromLongitude(solarLongitudeDeg(birth));
    const step = 6n * 3600000000n;
    let inside = birth, outside = birth, thay = false;
    for (let i = 0; i < 200; i++) {
      outside = forward ? outside + step : outside - step;
      if (monthOrderFromLongitude(solarLongitudeDeg(outside)) !== start) { thay = true; break; }
      inside = outside;
    }
    if (!thay) throw new Error("Không tìm được mốc tiết khí gần ngày sinh.");
    let lo, hi;
    if (forward) {
      lo = inside; hi = outside;
      for (let i = 0; i < 55; i++) { const mid = giua(lo, hi); if (monthOrderFromLongitude(solarLongitudeDeg(mid)) === start) lo = mid; else hi = mid; }
      return hi;
    }
    lo = outside; hi = inside;
    for (let i = 0; i < 55; i++) { const mid = giua(lo, hi); if (monthOrderFromLongitude(solarLongitudeDeg(mid)) === start) hi = mid; else lo = mid; }
    return hi;
  }
  function tenGod(dayStem, target) {
    const dm = STEM_ELEMENT[dayStem], te = STEM_ELEMENT[target], same = pm(dayStem, 2) === pm(target, 2);
    let k;
    if (te === dm) k = same ? "peer_same" : "peer_other";
    else if (te === pm(dm + 1, 5)) k = same ? "output_same" : "output_other";
    else if (te === pm(dm + 2, 5)) k = same ? "wealth_same" : "wealth_other";
    else if (te === pm(dm + 3, 5)) k = same ? "officer_same" : "officer_other";
    else k = same ? "resource_same" : "resource_other";
    return TEN_GOD_LABELS[k];
  }
  function pillar(stem, branch, dayStem, label) {
    const hidden = HIDDEN_STEMS[branch].map((hs) => ({ stem_id: hs, stem: STEMS[hs], element: ELEMENTS[STEM_ELEMENT[hs]], yin_yang: YIN_YANG[pm(hs, 2)],
      ten_god: tenGod(dayStem, hs) }));
    return { label, stem_id: stem, stem: STEMS[stem], branch_id: branch, branch: BRANCHES[branch], text: `${STEMS[stem]} ${BRANCHES[branch]}`,
      stem_element: ELEMENTS[STEM_ELEMENT[stem]], branch_element: ELEMENTS[BRANCH_ELEMENT[branch]], yin_yang: YIN_YANG[pm(stem, 2)],
      ten_god: label === "Ngày" ? "Nhật chủ" : tenGod(dayStem, stem), hidden_stems: hidden, nap_am: A.nguHanhNapAm(branch + 1, stem + 1, true) };
  }
  const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  function elementBalance(pillars) {
    const scores = [0, 0, 0, 0, 0], details = [];
    pillars.forEach(([stem, branch], pi) => {
      scores[STEM_ELEMENT[stem]] += 1.0;
      details.push({ source: "thiên can", pillar: pi, element: ELEMENTS[STEM_ELEMENT[stem]], weight: 1.0 });
      const hidden = HIDDEN_STEMS[branch], w = HIDDEN_WEIGHTS[hidden.length], f = pi === 1 ? 1.5 : 1.0;
      hidden.forEach((hs, i) => { const v = w[i] * f; scores[STEM_ELEMENT[hs]] += v; details.push({ source: "tàng can", pillar: pi, element: ELEMENTS[STEM_ELEMENT[hs]], weight: round(v, 3) }); });
    });
    const total = scores.reduce((a, b) => a + b, 0) || 1.0;
    const percentages = {}, raw = {};
    for (let i = 0; i < 5; i++) percentages[ELEMENTS[i]] = round(scores[i] / total * 100.0, 1);
    for (let i = 0; i < 5; i++) raw[ELEMENTS[i]] = round(scores[i], 3);
    const ordered = Object.entries(percentages).sort((a, b) => (b[1] - a[1]) || cmpStr(a[0], b[0]));
    return { raw, percentages, dominant: ordered[0][0], weakest: ordered[ordered.length - 1][0], details };
  }
  function dayMasterAssessment(dayStem, balance) {
    const el = STEM_ELEMENT[dayStem], pc = balance.percentages;
    const support = pc[ELEMENTS[el]] + pc[ELEMENTS[pm(el - 1, 5)]];
    let level, bal;
    if (support >= 55) { level = "Khá vượng"; bal = [ELEMENTS[pm(el + 1, 5)], ELEMENTS[pm(el + 2, 5)], ELEMENTS[pm(el + 3, 5)]]; }
    else if (support <= 40) { level = "Khá nhược"; bal = [ELEMENTS[pm(el - 1, 5)], ELEMENTS[el]]; }
    else { level = "Tương đối cân bằng"; bal = [ELEMENTS[pm(el + 1, 5)], ELEMENTS[pm(el - 1, 5)]]; }
    return { stem: STEMS[dayStem], element: ELEMENTS[el], yin_yang: YIN_YANG[pm(dayStem, 2)], support_ratio_percent: round(support, 1),
      preliminary_strength: level, balancing_elements_preliminary: bal, warning: "Đây là chỉ báo cân bằng sơ bộ, không thay thế phép định Dụng thần chuyên sâu." };
  }
  function tenGodDistribution(dayStem, pillars) {
    const r = new Map();
    pillars.forEach(([stem, branch], pi) => {
      if (pi !== 2) { const n = tenGod(dayStem, stem); r.set(n, (r.get(n) ?? 0.0) + 1.0); }
      const hidden = HIDDEN_STEMS[branch], w = HIDDEN_WEIGHTS[hidden.length];
      hidden.forEach((hs, i) => { const n = tenGod(dayStem, hs); r.set(n, (r.get(n) ?? 0.0) + w[i]); });
    });
    const out = {};
    for (const k of [...r.keys()].sort(cmpStr)) out[k] = round(r.get(k), 2);
    return out;
  }
  function luckCycles(birth, gender, yearStem, monthStem, monthBranch, dayStem) {
    const yang = pm(yearStem, 2) === 0;
    const forward = (gender === 1 && yang) || (gender === -1 && !yang);
    const boundary = findMonthBoundary(birth, forward);
    let d = boundary - birth; if (d < 0n) d = -d;
    const intervalDays = (Number(d) / 1e6) / 86400.0;
    const startAge = intervalDays / 3.0;
    let startYears = Math.trunc(startAge), startMonths = Math.trunc(P.roundInt((startAge - startYears) * 12));
    if (startMonths === 12) { startYears += 1; startMonths = 0; }
    const dir = forward ? 1 : -1, cycles = [];
    for (let i = 1; i <= 8; i++) {
      const p = pillar(pm(monthStem + dir * i, 10), pm(monthBranch + dir * i, 12), dayStem, `Đại vận ${i}`);
      p.index = i; p.start_age = round(startAge + (i - 1) * 10, 2); p.end_age = round(startAge + i * 10, 2);
      cycles.push(p);
    }
    return { direction: forward ? "Thuận" : "Nghịch", boundary_time: P.isoMinutes(boundary), start_age_decimal: round(startAge, 2),
      start_age_text: `Khoảng ${startYears} năm ${startMonths} tháng`, cycles, method: "Khoảng cách đến tiết khí kế/ trước chia 3 ngày = 1 năm." };
  }
  // n: kết quả normalizeBirth của chart-core (có _input, _eff, _hour, _minute).
  function generateBazi(data, n) {
    const birth = P.datetime(n._input.y, n._input.m, n._input.d, n._hour, n._minute);
    const birthYear = n._input.y;
    const longitude = solarLongitudeDeg(birth);
    const lichun = findLichun(birthYear);
    const method = data.bazi_month_method || "lunar";
    if (!["lunar", "jieqi"].includes(method)) throw new Error("Phương pháp xác định tháng Bát Tự phải là 'lunar' hoặc 'jieqi'.");
    let baziYear, yearStem, yearBranch, monthOrder, monthBranch, monthStem, mName, mBasis, yBound, mBound, mJie;
    if (method === "lunar") {
      baziYear = n.chart_lunar_year; yearStem = pm(baziYear - 4, 10); yearBranch = pm(baziYear - 4, 12);
      monthOrder = n.chart_lunar_month - 1; monthBranch = pm(2 + monthOrder, 12); monthStem = pm(pm(yearStem * 2 + 2, 10) + monthOrder, 10);
      mName = "Theo tháng âm"; mBasis = `Tháng âm ${n.chart_lunar_month} → ${BRANCHES[monthBranch]} (tháng 1 khởi Dần)`;
      yBound = "Theo năm âm lịch hiệu dụng"; mBound = "Tháng âm: 1=Dần, 2=Mão, 3=Thìn, ..., 12=Sửu"; mJie = "Không áp dụng trong chế độ tháng âm";
    } else {
      baziYear = birth >= lichun ? birthYear : birthYear - 1; yearStem = pm(baziYear - 4, 10); yearBranch = pm(baziYear - 4, 12);
      monthOrder = monthOrderFromLongitude(longitude); monthBranch = pm(2 + monthOrder, 12); monthStem = pm(pm(yearStem * 2 + 2, 10) + monthOrder, 10);
      mName = "Theo tiết khí"; mBasis = MONTH_JIE_NAMES[monthOrder]; yBound = "Lập Xuân"; mBound = "12 tiết khí (Jie)"; mJie = MONTH_JIE_NAMES[monthOrder];
    }
    const [cd, chd] = A.canChiNgay(n._eff.d, n._eff.m, n._eff.y, true, 7);
    const dayStem = cd - 1, dayBranch = chd - 1, hourBranch = n.hour_branch - 1;
    const hourStem = pm(pm(dayStem, 5) * 2 + hourBranch, 10);
    const raw = [[yearStem, yearBranch], [monthStem, monthBranch], [dayStem, dayBranch], [hourStem, hourBranch]];
    const labels = ["Năm", "Tháng", "Ngày", "Giờ"];
    const pillars = raw.map(([s, b], i) => pillar(s, b, dayStem, labels[i]));
    const balance = elementBalance(raw);
    const dayMaster = dayMasterAssessment(dayStem, balance);
    const luck = luckCycles(birth, data.gender, yearStem, monthStem, monthBranch, dayStem);
    const p2 = (x) => String(x).padStart(2, "0");
    return {
      engine_version: "bazi-jieqi-default-1.4.0",
      conventions: { timezone: "UTC+7", time_correction: "Không hiệu chỉnh kinh độ hoặc giờ mặt trời", day_boundary: "23:00 tính sang ngày kế tiếp",
        year_boundary: yBound, month_boundary: mBound, luck_direction: "Theo giới tính và âm dương thiên can năm" },
      birth_solar_datetime: P.isoMinutes(birth),
      effective_day_date: `${String(n._eff.y).padStart(4, "0")}-${p2(n._eff.m)}-${p2(n._eff.d)}`,
      effective_lunar_date: `${n.chart_lunar_day}/${n.chart_lunar_month}/${n.chart_lunar_year}`,
      solar_longitude_degrees: round(longitude, 5),
      lichun_time: P.isoMinutes(lichun),
      bazi_year: baziYear, month_method: method, month_method_name: mName, month_basis_label: mBasis, month_jie: mJie,
      pillars, day_master: dayMaster, element_balance: balance, ten_god_distribution: tenGodDistribution(dayStem, raw), luck_cycles: luck,
    };
  }

  const api = { apparentLongitude, deltaTSeconds, solarLongitudeDeg, monthOrderFromLongitude, findLichun, findMonthBoundary, tenGod, generateBazi, STEMS, BRANCHES, ELEMENTS };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.Bazi = api;
  if (isNode) module.exports = api;
})(typeof self !== "undefined" ? self : this);


/* engine-js/chart.js */
/* Lập lá số đầy đủ (Tử Vi + Bát Tự + lưu niên + đối chiếu), chép đúng tuvi_engine/chart.py, integration.py và models.py. */
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const E = root.TuViEngineJS || {};
  const A = isNode ? require("./am-duong.js") : E.AmDuong;
  const H = isNode ? require("./lich-hnd.js") : E.LichHND;
  const D = isNode ? require("./dia-ban.js") : E.DiaBan;
  const C = isNode ? require("./chart-core.js") : E.ChartCore;
  const B = isNode ? require("./bazi.js") : E.Bazi;
  const P = isNode ? require("./py.js") : E.Py;
  const { diaChi, thienCan, pmod } = A;

  const ENGINE_VERSION = "web-tuvi-bazi-1.12.0+fixed-branch-frame+reference-annual-9-stars+luu-tu-hoa+gemini";
  const PROMPT_PROFILE_VERSION = "practical-clear-v1.15-sequential";
  const BRANCH_ELEMENTS = { 1: "Thủy", 2: "Thổ", 3: "Mộc", 4: "Mộc", 5: "Thổ", 6: "Hỏa", 7: "Hỏa", 8: "Thổ", 9: "Kim", 10: "Kim", 11: "Thổ", 12: "Thủy" };
  const PALACE_NAMES = ["Mệnh", "Phụ mẫu", "Phúc đức", "Điền trạch", "Quan lộc", "Nô bộc", "Thiên di", "Tật Ách", "Tài Bạch", "Tử tức", "Phu thê", "Huynh đệ"];
  const FIXED = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];
  const BRANCH_ID_BY_NAME = {}; for (let i = 1; i <= 12; i++) BRANCH_ID_BY_NAME[diaChi[i].tenChi] = i;
  const nb = (v) => pmod(Math.trunc(v) - 1, 12) + 1;
  const referenceBranch = (legacy) => nb(legacy);
  const fold = (t) => (t || "").normalize("NFD").replace(/\p{Mn}/gu, "").toLowerCase();

  function buildChartId(gender, y, m, d, h) {
    const g = gender === 1 ? 0 : 1, yc = pmod(y - 1984, 60);
    return ((((g * 60 + yc) * 12 + (m - 1)) * 30 + (d - 1)) * 12 + (h - 1)) + 1;
  }
  function extractLegacyPalaces(board) {
    return board.thapNhiCung.slice(1).map((item) => {
      const stars = item.cungSao.map((s) => ({ ...s }));
      for (const s of stars) { s.nature = C.starNature(s); s.element_name = C.starElementName(s); s.element_color = C.starColor(s); }
      const k = (s) => [s.saoLoai === 1 ? 0 : 1, s.saoLoai ?? 99, s.saoID ?? 999];
      stars.sort((a, b) => { const x = k(a), y = k(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; });
      return { branch_id: item.cungSo, branch_name: item.cungTen, element: item.hanhCung, palace_name: item.cungChu ?? "", is_body: Boolean(item.cungThan ?? false),
        major_limit: Math.trunc(item.cungDaiHan ?? 0), minor_limit: String(item.cungTieuHan ?? ""), has_tuan: Boolean(item.tuanTrung ?? false),
        has_triet: Boolean(item.trietLo ?? false), stars, annual_stars: [] };
    });
  }
  function palaceNameAt(branch, menh) {
    return PALACE_NAMES[pmod(FIXED.indexOf(nb(branch)) - FIXED.indexOf(nb(menh)), 12)];
  }
  function validateFixed(palaces, menh) {
    const by = new Map(palaces.map((p) => [Math.trunc(p.branch_id), p]));
    const mi = FIXED.indexOf(nb(menh));
    PALACE_NAMES.forEach((exp, off) => {
      const b = FIXED[(mi + off) % 12], p = by.get(b);
      if (!p) throw new Error(`Thiếu địa chi cố định ${diaChi[b].tenChi}`);
      if (p.palace_name.toLowerCase() !== exp.toLowerCase()) throw new Error(`Sai cung chức tại ${diaChi[b].tenChi}: cần ${exp}, nhận ${p.palace_name}`);
    });
    if (by.get(nb(menh)).palace_name.toLowerCase() !== "mệnh") throw new Error("Cung Mệnh không nằm trên địa chi Mệnh đã tính");
  }
  function transformMinor(m) {
    const id = BRANCH_ID_BY_NAME[String(m)];
    return id ? diaChi[referenceBranch(id)].tenChi : String(m || "");
  }
  function transformPalaces(palaces, menh) {
    return palaces.map((p) => {
      const nbr = referenceBranch(p.branch_id);
      return { branch_id: nbr, branch_name: diaChi[nbr].tenChi, element: BRANCH_ELEMENTS[nbr], palace_name: palaceNameAt(nbr, menh), is_body: p.is_body,
        major_limit: p.major_limit, minor_limit: transformMinor(p.minor_limit), has_tuan: p.has_tuan, has_triet: p.has_triet, stars: p.stars, annual_stars: p.annual_stars };
    }).sort((a, b) => a.branch_id - b.branch_id);
  }
  function transformAnnual(annual) {
    for (const it of annual.placements || []) {
      const old = Math.trunc(it.branch_id ?? 1), nw = referenceBranch(old);
      it.legacy_branch_id = old; it.branch_id = nw; it.branch = diaChi[nw].tenChi;
    }
    annual.display_coordinate = "standard_fixed_branch_frame";
  }
  const p2 = (x) => String(x).padStart(2, "0");
  const dmy = (d) => `${p2(d.d)}/${p2(d.m)}/${String(d.y).padStart(4, "0")}`;
  const REL = { "1": "Bản Mệnh sinh Cục", "-1": "Bản Mệnh khắc Cục", "-j": "Cục khắc Bản Mệnh", "j": "Cục sinh Bản Mệnh", "0": "Cục hòa Bản Mệnh" };

  function buildHeaven(data, n, board, palaces) {
    const [canThang, canNam, chiNam] = A.ngayThangNamCanChi(n.chart_lunar_day, n.chart_lunar_month, n.chart_lunar_year, false, 7);
    const [canNgay, chiNgay] = A.canChiNgay(n._eff.d, n._eff.m, n._eff.y, true, 7);
    let canGio = pmod(pmod((H.jdFromDate(n._eff.d, n._eff.m, n._eff.y) - 1) * 2, 10) + n.hour_branch, 10);
    if (canGio === 0) canGio = 10;
    const cuc = A.nguHanh(A.timCuc(board.cungMenh, canNam));
    const menhId = A.nguHanh(A.nguHanhNapAm(chiNam, canNam)).id;
    const relationText = REL[String(A.sinhKhac(menhId, cuc.id))] ?? "Quan hệ Mệnh–Cục chưa xác định";
    const displayMenh = referenceBranch(board.cungMenh), displayThan = referenceBranch(board.cungThan);
    // Thuận lý: tuổi Dương an Mệnh ở cung Dương, tuổi Âm an Mệnh ở cung Âm; không xét giới tính.
    const menhYY = displayMenh % 2 === 1 ? 1 : -1;
    const body = palaces.find((p) => p.is_body);
    const monthBranch = pmod(n.chart_lunar_month + 1, 12) + 1;
    return {
      name: data.name || "Không ghi tên",
      gender: data.gender === 1 ? "Nam" : "Nữ",
      input_time: `${dmy(n._input)} ${p2(n._hour)}:${p2(n._minute)}`,
      solar_date: dmy(n._eff),
      lunar_date: `${n.lunar_day}/${n.lunar_month}/${n.lunar_year}` + (n.lunar_leap ? " nhuận" : ""),
      chart_lunar_date: `${n.chart_lunar_day}/${n.chart_lunar_month}/${n.chart_lunar_year}`,
      year_can_chi: `${thienCan[canNam].tenCan} ${diaChi[chiNam].tenChi}`,
      month_can_chi: `${thienCan[canThang].tenCan} ${diaChi[monthBranch].tenChi}`,
      day_can_chi: `${thienCan[canNgay].tenCan} ${diaChi[chiNgay].tenChi}`,
      hour_can_chi: `${thienCan[canGio].tenCan} ${diaChi[n.hour_branch].tenChi}`,
      ban_menh: A.nguHanhNapAm(chiNam, canNam, true),
      cuc: cuc.tenCuc,
      menh_cuc_relation: relationText,
      am_duong_year: thienCan[canNam].amDuong === 1 ? "Dương" : "Âm",
      am_duong_menh: menhYY === thienCan[canNam].amDuong ? "Âm dương thuận lý" : "Âm dương nghịch lý",
      menh_chu: diaChi[chiNam].menhChu,
      than_chu: diaChi[chiNam].thanChu,
      menh_branch: displayMenh, than_branch: displayThan, legacy_menh_branch: board.cungMenh, legacy_than_branch: board.cungThan,
      than_cu: body ? body.palace_name : "",
      major_limit_direction: thienCan[canNam].amDuong * data.gender === 1 ? "Thuận" : "Nghịch",
      rolled_at_23: n.rolled_at_23,
      time_rule: "Dùng trực tiếp giờ nhập; không hiệu chỉnh giờ mặt trời. Âm lịch tính theo múi giờ UTC+7.",
      tu_hoa_method: data.tu_hoa_method,
      placement_profile: data.placement_profile,
      palace_direction: "Khung địa chi cố định: Dần → Mão → Thìn → Tỵ → Ngọ → Mùi → Thân → Dậu → Tuất → Hợi → Tý → Sửu; từ Mệnh đi tiếp Phụ Mẫu, Phúc Đức...",
      coordinate_rule: "Không xoay địa bàn theo giờ sinh. Cung Mệnh lấy trực tiếp từ công thức an Mệnh gốc; 11 cung chức an tiếp theo khung địa chi cố định. Tiểu hạn chỉ là lớp hạn riêng.",
      placement_profile_label: { tracuutuvi_reference: "Theo hai lá số tham chiếu TraCuuTuVi", legacy_v1: "Quy tắc legacy v1.0" }[data.placement_profile] ?? data.placement_profile,
      rule_profile: { nam_phai_viet: "Nam phái Việt (cấu hình dự án): Canh Đồng Khoa/Âm Kỵ; Nhâm Tả Phụ Khoa",
        toan_thu: "Tử Vi Đẩu Số Toàn Thư: Canh Đồng Khoa/Âm Kỵ; Nhâm Thiên Phủ Khoa",
        toan_tap: "Tử Vi Đẩu Số Toàn Tập: Canh Thái Âm Khoa/Thiên Đồng Kỵ; Nhâm Tả Phụ Khoa" }[data.tu_hoa_method] ?? data.tu_hoa_method,
      star_placement_audit: { status: "standard_formula_regression_checked",
        verified_scope: ["Công thức an Mệnh theo tháng âm và giờ địa chi", "Khung 12 địa chi cố định không xoay", "12 cung chức an từ Mệnh theo Dần-Mão-Thìn-...-Sửu",
          "Cung Thân giữ đúng địa chi engine gốc", "Tiểu hạn độc lập với cung chức"],
        pending_rules: ["Chưa đủ mẫu độc lập để chứng minh toàn bộ 518.400 tổ hợp", "Một số bảng miếu-vượng phụ tinh vẫn có dị bản"] },
    };
  }

  /* ---- integration.py ---- */
  const ELEMENTS = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  function relationFor(chart, name) {
    const t = fold(name), p = chart.palaces.find((x) => fold(x.palace_name) === t);
    return p ? (chart.relations[String(p.branch_id)] ?? null) : null;
  }
  function extractElement(text) { const f = fold(text); return ELEMENTS.find((e) => f.includes(fold(e))) ?? null; }
  function tgGroup(dist, ns) {
    const items = {}; let s = 0;
    for (const x of ns) { items[x] = dist[x] ?? 0.0; s += items[x]; }
    return { items, total: P.round(s, 2) };
  }
  function buildCombinedAnalysis(chart) {
    const bz = chart.bazi, dist = bz.ten_god_distribution, dm = bz.day_master, bal = bz.element_balance;
    const spouse = chart.input.gender === 1 ? ["Chính Tài", "Thiên Tài"] : ["Chính Quan", "Thất Sát"];
    const me = extractElement(chart.heaven.ban_menh ?? ""), ce = extractElement(chart.heaven.cuc ?? ""), de = dm.element, dom = bal.dominant;
    const signals = [];
    if (me) signals.push({ code: "MENH_NAP_AM_VS_DAY_MASTER", tu_vi: me, bat_tu: de, relation: me === de ? "Trùng hành" : "Khác hành",
      note: "Nạp âm năm sinh và Nhật chủ là hai lớp khác nhau; chỉ dùng làm tín hiệu đối chiếu." });
    if (ce) signals.push({ code: "CUC_VS_DAY_MASTER", tu_vi: ce, bat_tu: de, relation: ce === de ? "Trùng hành" : "Khác hành" });
    signals.push({ code: "CUC_VS_BAZI_DOMINANT", tu_vi: ce, bat_tu: dom, relation: ce === dom ? "Trùng hành" : "Khác hành" });
    const r = (x) => relationFor(chart, x);
    const topics = [
      { topic: "Bản thân và khí chất", tu_vi_palaces: ["Mệnh"], tu_vi_facts: [r("Mệnh")],
        bat_tu_facts: { day_master: dm, month_pillar: bz.pillars[1], element_balance: bal.percentages, peer_resource: tgGroup(dist, ["Tỷ Kiên", "Kiếp Tài", "Chính Ấn", "Thiên Ấn"]) } },
      { topic: "Sự nghiệp và năng lực làm việc", tu_vi_palaces: ["Quan Lộc", "Mệnh"], tu_vi_facts: [r("Quan Lộc"), r("Mệnh")],
        bat_tu_facts: { officer: tgGroup(dist, ["Chính Quan", "Thất Sát"]), resource: tgGroup(dist, ["Chính Ấn", "Thiên Ấn"]), output: tgGroup(dist, ["Thực Thần", "Thương Quan"]), luck_cycles: bz.luck_cycles } },
      { topic: "Tài chính và khả năng tạo nguồn lực", tu_vi_palaces: ["Tài Bạch", "Điền Trạch"], tu_vi_facts: [r("Tài Bạch"), r("Điền Trạch")],
        bat_tu_facts: { wealth: tgGroup(dist, ["Chính Tài", "Thiên Tài"]), output: tgGroup(dist, ["Thực Thần", "Thương Quan"]), wealth_element: ELEMENTS[(ELEMENTS.indexOf(de) + 2) % 5] } },
      { topic: "Hôn nhân và quan hệ gắn bó", tu_vi_palaces: ["Phu Thê"], tu_vi_facts: [r("Phu Thê")],
        bat_tu_facts: { day_branch_spouse_palace: bz.pillars[2].branch, spouse_ten_gods: tgGroup(dist, spouse), spouse_rule: "Nam xét Tài; Nữ xét Quan/Sát trong lớp đối chiếu sơ bộ." } },
      { topic: "Gia đình, nền tảng và phúc khí", tu_vi_palaces: ["Phụ Mẫu", "Phúc Đức", "Điền Trạch"], tu_vi_facts: [r("Phụ Mẫu"), r("Phúc Đức"), r("Điền Trạch")],
        bat_tu_facts: { year_pillar: bz.pillars[0], month_pillar: bz.pillars[1], resource: tgGroup(dist, ["Chính Ấn", "Thiên Ấn"]) } },
      { topic: "Sức khỏe và cân bằng thể chất", tu_vi_palaces: ["Tật Ách"], tu_vi_facts: [r("Tật Ách")],
        bat_tu_facts: { element_balance: bal.percentages, dominant_element: dom, weakest_element: bal.weakest, warning: "Chỉ là dữ kiện huyền học, không dùng chẩn đoán bệnh." } },
      { topic: "Môi trường xã hội và dịch chuyển", tu_vi_palaces: ["Thiên Di", "Nô Bộc"], tu_vi_facts: [r("Thiên Di"), r("Nô Bộc")],
        bat_tu_facts: { output: tgGroup(dist, ["Thực Thần", "Thương Quan"]), peer: tgGroup(dist, ["Tỷ Kiên", "Kiếp Tài"]), hour_pillar: bz.pillars[3] } },
    ];
    for (const t of topics) t.tu_vi_facts = t.tu_vi_facts.filter((x) => x);
    return { engine_version: "tuvi-bazi-bridge-0.6.0",
      principle: "Giữ Tử Vi và Bát Tự độc lập, chỉ đối chiếu theo từng chủ đề; không cộng thành một điểm số tuyệt đối.",
      cross_system_signals: signals, topics,
      ai_contract: { must_use_only_supplied_facts: true, must_separate_tu_vi_and_bat_tu_evidence: true, must_explain_agreement_and_conflict: true,
        must_not_invent_stars_pillars_or_relations: true, must_not_make_medical_legal_financial_certainties: true,
        recommended_structure: ["Dữ kiện Tử Vi", "Dữ kiện Bát Tự", "Điểm đồng quy", "Điểm khác biệt hoặc điều kiện hóa", "Kết luận có mức độ, không tuyệt đối"] } };
  }
  function promptProfileMetadata() {
    return { version: PROMPT_PROFILE_VERSION, style: "ngắn gọn, dễ hiểu, cân bằng, có điều kiện",
      available_prompts: ["Quan hệ một cung", "Quan hệ đủ 12 cung", "Tổng hợp một chủ đề Tử Vi + Bát Tự", "Báo cáo toàn bộ Tử Vi + Bát Tự", "Báo cáo tự động 15 bước: tổng quan, 12 cung, Bát Tự, kết luận"],
      safety: ["không kết luận tuyệt đối", "không chẩn đoán bệnh", "không trộn sao lưu niên với sao gốc", "không tự thêm dữ kiện"] };
  }
  const INPUT_KEYS = ["name", "gender", "calendar_type", "day", "month", "year", "hour", "minute", "is_leap_month", "bazi_month_method", "tu_hoa_method", "placement_profile", "annual_year"];
  const INPUT_DEF = { is_leap_month: false, bazi_month_method: "jieqi", tu_hoa_method: "nam_phai_viet", placement_profile: "tracuutuvi_reference", annual_year: 2026 };

  // Trả về đối tượng giống ChartData.to_dict() bên Python; n (bản chuẩn hóa) giữ trong thuộc tính ẩn _n.
  function generateChart(input) {
    const data = {}; for (const k of INPUT_KEYS) data[k] = input[k] ?? INPUT_DEF[k];
    const n = C.normalizeBirth(data);
    const board = D.lapDiaBan(n.chart_lunar_day, n.chart_lunar_month, n.chart_lunar_year, n.hour_branch, data.gender, false, 7, data.tu_hoa_method, data.placement_profile);
    const legacy = extractLegacyPalaces(board);
    const annual = C.buildAnnualLayer(data.annual_year, legacy, data.tu_hoa_method);
    const menh = referenceBranch(board.cungMenh);
    const palaces = transformPalaces(legacy, menh);
    validateFixed(palaces, menh);
    transformAnnual(annual);
    const relations = C.buildRelations(palaces);
    const heaven = buildHeaven(data, n, board, palaces);
    heaven.annual_year = annual.year; heaven.annual_year_can_chi = annual.year_can_chi;
    const chart = { chart_id: buildChartId(data.gender, n.chart_lunar_year, n.chart_lunar_month, n.chart_lunar_day, n.hour_branch), engine_version: ENGINE_VERSION,
      input: data, normalized: C.normalizedToDict(n), heaven, palaces, relations, bazi: B.generateBazi(data, n), combined_analysis: {}, annual };
    chart.combined_analysis = buildCombinedAnalysis(chart);
    chart.combined_analysis.prompt_profile = promptProfileMetadata();
    Object.defineProperty(chart, "_n", { value: n, enumerable: false });
    return chart;
  }

  const api = { ENGINE_VERSION, PROMPT_PROFILE_VERSION, buildChartId, referenceBranch, generateChart, promptProfileMetadata, fold };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.Chart = api;
  if (isNode) module.exports = api;
})(typeof self !== "undefined" ? self : this);


/* engine-js/prompts.js */
/* Lời nhắc (prompt) gửi AI luận lá số, chép đúng tuvi_engine/prompts.py và combined_presentation.py.
   Các đoạn văn cố định lấy nguyên từ bản Python; số thực in theo kiểu Python (1.0, 23.5). */
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const K = {
 "BASE_PROMPT": "Bạn là chuyên gia phân tích Tử Vi và Bát Tự theo hướng thực tế, rõ ràng và có tư duy phản biện.\n\nNGUYÊN TẮC BẮT BUỘC\n- Chỉ dùng dữ liệu được cung cấp; không tự thêm sao, cung, Can Chi, Tứ Hóa hoặc quan hệ.\n- Không biến một sao hay một tổ hợp thành một nghề, tính cách hoặc sự kiện duy nhất.\n- Không kết luận tuyệt đối về giàu nghèo, hôn nhân, sức khỏe, con cái hoặc nghề nghiệp.\n- Mỗi nhận định phải có nhiều khả năng và nêu điều kiện khiến mặt tốt hoặc mặt bất lợi xuất hiện.\n- Sao có tiền tố “L.” chỉ dùng cho năm đang xem, không dùng để kết luận lâu dài.\n- Tuần và Triệt phải nêu cả hai mặt: làm chậm, gây gián đoạn; đồng thời giảm cực đoan và tạo sàng lọc.\n- Nhị hợp, tương hại và tương phá chỉ là tín hiệu phụ, không được lấn át bản cung.\n- Không chẩn đoán bệnh. Không thay thế quyết định y tế, tài chính, pháp lý hoặc nghề nghiệp.\n\nCÁCH VIẾT\n- Dùng tiếng Việt phổ thông, câu ngắn, dễ hiểu.\n- Không dùng từ tiếng Anh hoặc đặt thêm tên tiếng Anh trong ngoặc.\n- Hạn chế thuật ngữ chuyên môn. Nếu bắt buộc dùng, giải thích ngắn ngay lần đầu.\n- Không dùng sơ đồ ký tự, không dựng bảng dài, không lặp lại toàn bộ danh sách sao.\n- Chỉ dùng các mục đã quy định; không thêm phần kiểm chứng riêng hoặc phần hướng dẫn hành động riêng.\n- Không dùng giọng áp đặt, dọa nạt hoặc tâng bốc.\n- Ưu tiên kết luận cân bằng, ngắn gọn và dễ đọc.",
 "RELATION_PRIORITY": "THỨ TỰ XEM XÉT\n1. Bản cung và chính tinh.\n2. Phụ tinh tại bản cung.\n3. Tứ Hóa gốc.\n4. Tuần/Triệt.\n5. Đối cung.\n6. Hai cung tam hợp.\n7. Giáp cung.\n8. Nhị hợp.\n9. Tương hại và tương phá chỉ dùng bổ sung.",
 "PALACE_FOCUS": {
  "Mệnh": "Khí chất, tư duy, cách quyết định, thích nghi và phản ứng khi chịu áp lực.",
  "Phụ Mẫu": "Nền tảng gia đình, cách cha mẹ hỗ trợ, khác biệt quan điểm và mức độ độc lập.",
  "Phúc Đức": "Nền tảng tinh thần, khả năng phục hồi, nếp sống gia đình và ảnh hưởng lâu dài.",
  "Điền Trạch": "Cách tạo dựng, giữ gìn tài sản và xu hướng ổn định hoặc thay đổi nơi ở.",
  "Quan Lộc": "Cách làm việc, năng lực chuyên môn, quản lý, phối hợp và môi trường phù hợp. Không đóng khung một nghề.",
  "Nô Bộc": "Bạn bè, đồng nghiệp, nhân viên, đối tác, khả năng làm việc nhóm và ranh giới lợi ích.",
  "Thiên Di": "Khả năng thích nghi khi ra ngoài, hình ảnh xã hội, cơ hội và rủi ro khi đổi môi trường.",
  "Tật Ách": "Khả năng chịu áp lực, thói quen gây mất cân bằng và khả năng phục hồi; không chẩn đoán bệnh.",
  "Tài Bạch": "Cách tạo thu nhập, giữ tiền, mức ổn định dòng tiền và rủi ro trong quyết định tài chính.",
  "Tử Tức": "Hai lớp: con cái và thành quả như dự án, sản phẩm, học trò hoặc đội ngũ kế thừa.",
  "Phu Thê": "Mẫu tương tác, nhu cầu tình cảm, điểm dễ mâu thuẫn và điều kiện để quan hệ ổn định.",
  "Huynh Đệ": "Mức độ hỗ trợ, khác biệt tính cách, tiền bạc và trách nhiệm chung giữa anh chị em."
 },
 "RELATION_OUTPUT": "CẤU TRÚC MỖI CUNG\n1. Cơ chế vận hành: giải thích ngắn cách cung này tác động đến suy nghĩ, phản ứng hoặc cách xử lý vấn đề.\n2. Biểu hiện thực tế: nêu 2–3 khả năng dễ gặp, viết ngắn và không khẳng định một kết quả duy nhất.\n3. Mặt mạnh: nêu lợi thế hoặc năng lực có thể phát huy.\n4. Điểm yếu/Rủi ro có điều kiện: nêu mặt bất lợi và điều kiện khiến nó xuất hiện.\n\nMỗi cung khoảng 70–110 từ. Chỉ dùng đúng bốn mục trên, không thêm mục phụ, không lặp lại toàn bộ danh sách sao.",
 "COMBINED_RULES": "QUY TẮC KẾT HỢP TỬ VI VÀ BÁT TỰ\n- Giữ hai hệ riêng, sau đó chỉ ra chỗ giống nhau và chỗ khác nhau.\n- Khi hai hệ khác nhau, giải thích theo hoàn cảnh, cách sử dụng năng lực hoặc từng giai đoạn; không chọn tùy ý một bên.\n- Không cộng các sao và Ngũ Hành thành một điểm số tuyệt đối.\n- Đại vận và lưu niên chỉ dùng cho giai đoạn tương ứng, không thay cho đặc điểm lâu dài.\n- Với Bát Tự, dùng từ dễ hiểu. Ví dụ: thay “cường vượng” bằng “năng lượng mạnh”, thay “Kiếp Tài” bằng “tính cạnh tranh hoặc xu hướng chia sẻ nguồn lực” khi cần diễn giải.",
 "COMBINED_OUTPUT": "CÁCH TRÌNH BÀY PHẦN KẾT HỢP\n1. Tử Vi cho thấy gì.\n2. Bát Tự cho thấy gì.\n3. Hai hệ cùng nhấn mạnh điểm nào.\n4. Điểm khác nhau và điều kiện làm mỗi biểu hiện xuất hiện.\n\nKhông tạo mục riêng về mức độ tin cậy hoặc cách ứng dụng.",
 "FULL_OUTPUT": "TRÌNH TỰ BÁO CÁO\n1. Tổng quan lá số.\n2. Luận lần lượt 12 cung theo thứ tự: Mệnh, Phụ Mẫu, Phúc Đức, Điền Trạch, Quan Lộc, Nô Bộc, Thiên Di, Tật Ách, Tài Bạch, Tử Tức, Phu Thê, Huynh Đệ.\n3. Bát Tự.\n4. Kết luận chung.\n\nMỗi cung chỉ dùng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Tổng báo cáo nên ngắn gọn, dễ hiểu và không áp đặt.",
 "AUTO_REPORT_PARTS": [
  {
   "kind": "overview",
   "title": "TỔNG QUAN LÁ SỐ",
   "instructions": "Viết 5–7 ý ngắn, tổng cộng khoảng 250–350 từ. Nêu khí chất chung, cách suy nghĩ, điểm mạnh nổi bật, điểm dễ vướng và xu hướng phát triển. Không luận chi tiết từng cung ở bước này. Không dùng bảng, sơ đồ hoặc lời mở đầu dài."
  },
  {
   "kind": "palace",
   "title": "CUNG MỆNH",
   "palace": "Mệnh",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG PHỤ MẪU",
   "palace": "Phụ Mẫu",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG PHÚC ĐỨC",
   "palace": "Phúc Đức",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG ĐIỀN TRẠCH",
   "palace": "Điền Trạch",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG QUAN LỘC",
   "palace": "Quan Lộc",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG NÔ BỘC",
   "palace": "Nô Bộc",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG THIÊN DI",
   "palace": "Thiên Di",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG TẬT ÁCH",
   "palace": "Tật Ách",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG TÀI BẠCH",
   "palace": "Tài Bạch",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG TỬ TỨC",
   "palace": "Tử Tức",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG PHU THÊ",
   "palace": "Phu Thê",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG HUYNH ĐỆ",
   "palace": "Huynh Đệ",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "bazi",
   "title": "BÁT TỰ",
   "instructions": "Tóm tắt Bát Tự trong khoảng 250–350 từ. Dùng tiếng Việt phổ thông. Nêu Nhật chủ, sự cân bằng Ngũ Hành, cách phản ứng, điểm mạnh, điểm dễ mất cân bằng và các giai đoạn vận chính. Không lặp lại toàn bộ Can Chi hoặc thuật ngữ khó hiểu."
  },
  {
   "kind": "conclusion",
   "title": "KẾT LUẬN CHUNG",
   "instructions": "Viết 5–7 ý kết luận, khoảng 250–350 từ. Tổng hợp điểm nổi bật của Tử Vi và Bát Tự, nêu mặt thuận và rủi ro có điều kiện. Không ra lệnh, không áp đặt, không nhắc lại toàn bộ từng cung, không tạo mục về mức độ tin cậy hoặc cách ứng dụng."
  }
 ],
 "LABELS": {
  "day_master": "Nhật chủ",
  "month_pillar": "Trụ Tháng",
  "year_pillar": "Trụ Năm",
  "hour_pillar": "Trụ Giờ",
  "element_balance": "Phân bố Ngũ Hành",
  "peer_resource": "Tỷ Kiếp và Ấn",
  "officer": "Quan và Sát",
  "resource": "Ấn tinh",
  "output": "Thực Thương",
  "luck_cycles": "Đại vận",
  "wealth": "Tài tinh",
  "wealth_element": "Hành Tài tinh",
  "day_branch_spouse_palace": "Cung phối ngẫu Bát Tự",
  "spouse_ten_gods": "Tinh phối ngẫu",
  "spouse_rule": "Quy tắc phối ngẫu",
  "dominant_element": "Ngũ Hành trội",
  "weakest_element": "Ngũ Hành yếu",
  "warning": "Lưu ý",
  "peer": "Tỷ Kiếp"
 },
 "FOCUS_BY_TOPIC": {
  "Bản thân và khí chất": "Đối chiếu cung Mệnh với Nhật chủ, tháng lệnh và tỷ lệ Ngũ Hành. Tử Vi mô tả cấu trúc cung; Bát Tự mô tả khí thế của Nhật chủ.",
  "Sự nghiệp và năng lực làm việc": "Đối chiếu Quan Lộc–Mệnh với Quan/Sát, Ấn và Thực Thương. Đại vận chỉ dùng để xác định giai đoạn phát huy, không thay thế lá số gốc.",
  "Tài chính và khả năng tạo nguồn lực": "Đối chiếu Tài Bạch–Điền Trạch với Tài tinh và Thực Thương. Một hệ mạnh, một hệ yếu được hiểu là có năng lực nhưng điều kiện phát huy không đồng đều.",
  "Hôn nhân và quan hệ gắn bó": "Đối chiếu cung Phu Thê với chi ngày và tinh phối ngẫu. Không kết luận tuyệt đối chỉ từ một sao hoặc một Thập Thần.",
  "Gia đình, nền tảng và phúc khí": "Đối chiếu Phụ Mẫu–Phúc Đức–Điền Trạch với trụ Năm, trụ Tháng và Ấn tinh.",
  "Sức khỏe và cân bằng thể chất": "Đối chiếu Tật Ách với phân bố Ngũ Hành; chỉ dùng như dữ kiện huyền học, không chẩn đoán bệnh.",
  "Môi trường xã hội và dịch chuyển": "Đối chiếu Thiên Di–Nô Bộc với Tỷ Kiếp, Thực Thương và trụ Giờ."
 }
};

  // Số thực in như str(float) của Python cho các giá trị trong lá số (đều là số thực ở bản Python).
  function pf(x) {
    if (typeof x !== "number") return String(x);
    if (!Number.isFinite(x)) return Number.isNaN(x) ? "nan" : x > 0 ? "inf" : "-inf";
    if (Number.isInteger(x) && Math.abs(x) < 1e16) return x.toFixed(1);
    const a = Math.abs(x);
    if (a >= 1e-4 && a < 1e16) return String(x);
    return x.toExponential().replace(/e([+-])(\d)$/, "e$10$2");
  }
  // Giá trị Python là số nguyên (năm, id...) in thường.
  const g = (o, k, d = "—") => (o && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : d);
  const s = (v) => (v === null || v === undefined ? "None" : v === true ? "True" : v === false ? "False" : String(v));
  const isDict = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  const join = (items, empty = "—") => { const v = [...items].filter((x) => x !== null && x !== undefined && x !== "").map(s); return v.length ? v.join(", ") : empty; };
  const PALACES = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];
  const cf = (t) => String(t).toLowerCase();

  /* ---- combined_presentation.py ---- */
  function starLabels(item, group) {
    const dk = { major: "major_star_details", good: "good_star_details", bad: "bad_star_details", transformations: "transformation_details" }[group];
    const lk = { major: "major_stars", good: "good_stars", bad: "bad_stars", transformations: "transformations" }[group];
    const det = g(item, dk, []) || [];
    if (Array.isArray(det) && det.length) {
      const l = det.filter((d) => isDict(d) && d.label).map((d) => String(d.label));
      if (l.length) return l;
    }
    return (g(item, lk, []) || []).filter((v) => v !== null && v !== undefined && v !== "").map(String);
  }
  function annualLabels(item) {
    const l = (g(item, "annual_star_details", []) || []).filter((d) => isDict(d) && d.label).map((d) => String(d.label));
    return l.length ? l : (g(item, "annual_stars", []) || []).filter((v) => v).map(String);
  }
  function trangSinhLabel(item) {
    const d = g(item, "trang_sinh_detail", null);
    if (isDict(d) && d.label) return String(d.label);
    return s(g(item, "trang_sinh", null) || "—");
  }
  function relationItemSummary(item) {
    const flags = []; if (g(item, "tuan", null)) flags.push("Tuần"); if (g(item, "triet", null)) flags.push("Triệt");
    return `${s(g(item, "palace"))} tại ${s(g(item, "branch"))} | Chính tinh: ${join(starLabels(item, "major"), "Vô chính diệu")} | Sao tốt: ${join(starLabels(item, "good"))} | `
      + `Sao xấu: ${join(starLabels(item, "bad"))} | Tứ Hóa: ${join(starLabels(item, "transformations"))} | Lưu niên: ${join(annualLabels(item))} | `
      + `Tràng Sinh: ${trangSinhLabel(item)} | Tuần/Triệt: ${join(flags)}`;
  }
  const factLines = (r) => ["Bản cung: " + relationItemSummary(r.self), "Đối cung: " + relationItemSummary(r.opposite),
    "Tam hợp: " + r.trine.map(relationItemSummary).join(" || "), "Giáp cung: " + r.adjacent.map(relationItemSummary).join(" || ")];
  const fmtPillar = (v) => `${s(g(v, "text"))} | ${s(g(v, "yin_yang"))} ${s(g(v, "stem_element"))} | Thập thần: ${s(g(v, "ten_god"))} | `
    + `Tàng can: ${join((g(v, "hidden_stems", []) || []).map((i) => `${s(g(i, "stem"))} (${s(g(i, "ten_god"))})`))}`;
  const fmtTG = (v) => `${join(Object.entries(g(v, "items", {}) || {}).map(([n, a]) => `${n}: ${pf(a)}`))} | Tổng: ${pf(g(v, "total", 0))}`;
  const fmtDM = (v) => `${s(g(v, "stem"))} — ${s(g(v, "yin_yang"))} ${s(g(v, "element"))} | Cường nhược sơ bộ: ${s(g(v, "preliminary_strength"))} | Trợ thân: ${pf(g(v, "support_ratio_percent"))}%`;
  const fmtLuck = (v) => `${s(g(v, "direction"))} | Khởi vận ${s(g(v, "start_age_text"))} | `
    + join((g(v, "cycles", []) || []).map((i) => `${s(g(i, "text"))} (${pf(g(i, "start_age"))}–${pf(g(i, "end_age"))} tuổi)`));
  function fmtBalance(v) {
    const p = g(v, "percentages", v) || {};
    if (!isDict(p)) return s(p);
    return join(Object.entries(p).map(([n, a]) => `${n}: ${pf(a)}%`));
  }
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  function formatBaziValue(key, value) {
    if (isDict(value)) {
      if (key === "day_master" || (has(value, "stem") && has(value, "element") && has(value, "preliminary_strength"))) return fmtDM(value);
      if (has(value, "text") && has(value, "hidden_stems")) return fmtPillar(value);
      if (has(value, "items") && has(value, "total")) return fmtTG(value);
      if (key === "luck_cycles" || has(value, "cycles")) return fmtLuck(value);
      if (key === "element_balance" || has(value, "percentages")) return fmtBalance(value);
      return join(Object.entries(value).map(([k, v]) => `${K.LABELS[k] ?? k}: ${formatBaziValue(k, v)}`));
    }
    if (Array.isArray(value)) return join(value);
    if (typeof value === "number" && !Number.isInteger(value)) return value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
    return s(value);
  }
  const titleCase = (t) => t.replace(/\S+/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());
  const baziRows = (facts) => Object.entries(facts).map(([k, v]) => [K.LABELS[k] ?? titleCase(k.replace(/_/g, " ")), formatBaziValue(k, v)]);
  const topicFocus = (n) => K.FOCUS_BY_TOPIC[n] ?? "So sánh hai nhóm dữ kiện theo cùng chủ đề; ghi rõ điểm đồng quy và điểm cần điều kiện hóa.";
  function combinedTopicText(topic) {
    const lines = [String(topic.topic).toUpperCase(), "=".repeat(92), "TỬ VI"];
    (g(topic, "tu_vi_facts", []) || []).forEach((r, i) => { lines.push(`[${i + 1}] ${r.self.palace} tại ${r.self.branch}`); for (const l of factLines(r)) lines.push(`  ${l}`); });
    lines.push("", "BÁT TỰ");
    for (const [l, v] of baziRows(g(topic, "bat_tu_facts", {}))) lines.push(`  ${l}: ${v}`);
    lines.push("", "ĐỐI CHIẾU", "  " + topicFocus(String(topic.topic)), "  Khi hai hệ cùng hướng: tăng độ tin cậy của nhận định.",
      "  Khi hai hệ khác hướng: giữ cả hai điều kiện, không ép thành kết luận tốt/xấu tuyệt đối.");
    return lines.join("\n");
  }
  function crossSignalText(signals) {
    const lines = ["TÍN HIỆU GIAO THOA NGŨ HÀNH", "=".repeat(92)];
    for (const x of signals) {
      lines.push(`- ${s(g(x, "code"))}: Tử Vi ${s(g(x, "tu_vi", null) || "—")} | Bát Tự ${s(g(x, "bat_tu", null) || "—")} | ${s(g(x, "relation"))}`);
      if (g(x, "note", null)) lines.push(`  ${x.note}`);
    }
    return lines.join("\n");
  }
  function allCombinedText(c) {
    const b = ["TỔNG HỢP TỬ VI + BÁT TỰ", "#".repeat(92), s(g(c, "principle", "")), crossSignalText(g(c, "cross_system_signals", []))];
    for (const t of g(c, "topics", [])) b.push(combinedTopicText(t));
    b.push("Dữ liệu được trình bày theo từng chủ đề để đưa vào Rule Matcher hoặc AI; không hiển thị JSON trong phần tổng hợp.");
    return b.join("\n\n\n");
  }

  /* ---- prompts.py ---- */
  function orderedPalaces(chart) {
    const rank = {}; PALACES.forEach((n, i) => { rank[cf(n)] = i; });
    return [...chart.palaces].sort((a, b) => (rank[cf(a.palace_name)] ?? 99) - (rank[cf(b.palace_name)] ?? 99));
  }
  const relationText = (r) => [`Cung ${r.palace} tại ${r.branch}`, "Bản cung: " + relationItemSummary(r.self), "Đối cung: " + relationItemSummary(r.opposite),
    "Tam hợp: " + r.trine.map(relationItemSummary).join(" || "), "Giáp cung: " + r.adjacent.map(relationItemSummary).join(" || "),
    "Nhị hợp: " + relationItemSummary(r.six_harmony), "Tương hại: " + relationItemSummary(r.harm), "Tương phá: " + relationItemSummary(r.break)].join("\n");
  function relationOf(chart, b) {
    const k = String(b);
    if (!has(chart.relations, k)) throw new Error(`KeyError: '${k}'`);
    return chart.relations[k];
  }
  function chartContext(chart) {
    const h = chart.heaven, b = chart.bazi, dm = g(b, "day_master", {});
    return `Họ tên: ${s(g(h, "name"))}\nGiới tính: ${s(g(h, "gender"))}\nDương lịch: ${s(g(h, "input_time"))}\nÂm lịch hiệu dụng: ${s(g(h, "chart_lunar_date"))}\n`
      + `Năm/tháng/ngày/giờ Can Chi: ${s(g(h, "year_can_chi"))} | ${s(g(h, "month_can_chi"))} | ${s(g(h, "day_can_chi"))} | ${s(g(h, "hour_can_chi"))}\n`
      + `Mệnh–Cục: ${s(g(h, "ban_menh"))} | ${s(g(h, "cuc"))} | ${s(g(h, "menh_cuc_relation"))}\n`
      + `Năm lưu niên: ${s(g(h, "annual_year"))} (${s(g(h, "annual_year_can_chi"))})\n`
      + `Bát Tự: ${(g(b, "pillars", [])).map((p) => s(g(p, "text"))).join(" | ")}\n`
      + `Nhật chủ: ${s(g(dm, "stem"))} ${s(g(dm, "element"))} | Tháng Bát Tự: ${s(g(b, "month_method_name", "Theo tiết khí"))}`;
  }
  function buildRelationPrompt(chart, branchId) {
    const r = relationOf(chart, branchId), palace = String(r.palace);
    const focus = K.PALACE_FOCUS[palace] ?? "Bám đúng chức năng của cung; không suy diễn ngoài dữ liệu.";
    return [K.BASE_PROMPT, `NHIỆM VỤ\nPhân tích riêng cung ${palace}. Trọng tâm: ${focus}`, K.RELATION_PRIORITY, K.RELATION_OUTPUT,
      "THÔNG TIN NỀN\n" + chartContext(chart), "DỮ LIỆU CUNG ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n" + relationText(r),
      "Hãy viết đúng 4 mục, ngắn gọn và không lặp lại toàn bộ danh sách sao."].join("\n\n");
  }
  function buildAllRelationsPrompt(chart) {
    const blocks = orderedPalaces(chart).map((p) => relationText(relationOf(chart, p.branch_id)));
    return [K.BASE_PROMPT, "NHIỆM VỤ\nLuận toàn bộ 12 cung theo thứ tự ưu tiên và chức năng riêng của từng cung.", K.RELATION_PRIORITY, K.RELATION_OUTPUT, K.FULL_OUTPUT,
      "THÔNG TIN NỀN\n" + chartContext(chart), "DỮ LIỆU 12 CUNG ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n\n" + blocks.join("\n\n---\n\n"),
      "Hãy viết theo thứ tự: tổng quan, 12 cung, Bát Tự, kết luận. Mỗi cung chỉ dùng đúng bốn mục đã quy định."].join("\n\n");
  }
  function buildCombinedTopicPrompt(chart, i) {
    const topics = g(chart.combined_analysis, "topics", []);
    if (i < 0 || i >= topics.length) throw new Error("IndexError: Chủ đề tổng hợp không hợp lệ");
    const t = topics[i];
    return [K.BASE_PROMPT, `NHIỆM VỤ\nĐối chiếu chủ đề: ${t.topic}.`, K.COMBINED_RULES, K.COMBINED_OUTPUT, "THÔNG TIN NỀN\n" + chartContext(chart),
      "DỮ LIỆU ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n" + combinedTopicText(t), "TÍN HIỆU GIAO THOA\n" + crossSignalText(g(chart.combined_analysis, "cross_system_signals", [])),
      "Hãy trả lời đúng 4 mục, dùng từ phổ thông và tránh kết luận một chiều."].join("\n\n");
  }
  function fullBaziText(chart) {
    const b = chart.bazi;
    const L = ["BÁT TỰ ĐẦY ĐỦ", "=".repeat(92), `Thời điểm dương lịch: ${s(g(b, "birth_solar_datetime"))}`, `Ngày hiệu dụng: ${s(g(b, "effective_day_date"))}`,
      `Âm lịch hiệu dụng: ${s(g(b, "effective_lunar_date"))}`, `Năm Bát Tự: ${s(g(b, "bazi_year"))}`,
      `Cách xác định tháng: ${s(g(b, "month_method_name"))} | ${s(g(b, "month_basis_label"))}`, `Tiết khí tháng: ${s(g(b, "month_jie"))}`, "", "TỨ TRỤ"];
    for (const p of g(b, "pillars", []) || []) {
      const hidden = (g(p, "hidden_stems", []) || []).map((i) => `${s(g(i, "stem"))} (${s(g(i, "ten_god"))}, ${s(g(i, "element"))})`).join(", ") || "—";
      L.push(`- Trụ ${s(g(p, "label"))}: ${s(g(p, "text"))} | ${s(g(p, "yin_yang"))} | Can ${s(g(p, "stem_element"))} | Chi ${s(g(p, "branch_element"))} | `
        + `Thập thần ${s(g(p, "ten_god"))} | Nạp âm ${s(g(p, "nap_am"))} | Tàng can: ${hidden}`);
    }
    const dm = g(b, "day_master", {}) || {};
    L.push("", "NHẬT CHỦ", `${s(g(dm, "stem"))} — ${s(g(dm, "yin_yang"))} ${s(g(dm, "element"))} | Cường nhược sơ bộ: ${s(g(dm, "preliminary_strength"))} | `
      + `Trợ thân: ${pf(g(dm, "support_ratio_percent"))}% | Hành cân bằng sơ bộ: ${(g(dm, "balancing_elements_preliminary", []) || []).join(", ") || "—"}`,
      `Lưu ý: ${s(g(dm, "warning"))}`, "", "PHÂN BỐ NGŨ HÀNH");
    const bal = g(b, "element_balance", {}) || {}, pc = g(bal, "percentages", {}) || {};
    L.push(Object.entries(pc).map(([n, v]) => `${n}: ${pf(v)}%`).join(" | ") || "—");
    L.push(`Hành trội: ${s(g(bal, "dominant"))} | Hành yếu: ${s(g(bal, "weakest"))}`, "", "PHÂN BỐ THẬP THẦN");
    for (const [n, v] of Object.entries(g(b, "ten_god_distribution", {}) || {})) L.push(`- ${n}: ${pf(v)}`);
    const lk = g(b, "luck_cycles", {}) || {};
    L.push("", "ĐẠI VẬN", `Chiều: ${s(g(lk, "direction"))} | Khởi vận: ${s(g(lk, "start_age_text"))} | Căn cứ: ${s(g(lk, "method"))}`);
    for (const c of g(lk, "cycles", []) || []) L.push(`- ${s(g(c, "label"))}: ${s(g(c, "text"))} | ${pf(g(c, "start_age"))}–${pf(g(c, "end_age"))} tuổi | Thập thần ${s(g(c, "ten_god"))} | Nạp âm ${s(g(c, "nap_am"))}`);
    const cv = g(b, "conventions", {}) || {};
    if (Object.keys(cv).length) { L.push("", "QUY ƯỚC BÁT TỰ"); for (const [k, v] of Object.entries(cv)) L.push(`- ${k}: ${s(v)}`); }
    return L.join("\n");
  }
  function buildFullReportPrompt(chart) {
    return [K.BASE_PROMPT, "NHIỆM VỤ\nPhân tích toàn bộ lá số Tử Vi và Bát Tự, ưu tiên giá trị ứng dụng.", K.RELATION_PRIORITY, K.COMBINED_RULES, K.FULL_OUTPUT,
      "THÔNG TIN NỀN\n" + chartContext(chart), "DỮ LIỆU ĐỐI CHIẾU TỬ VI + BÁT TỰ ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n" + allCombinedText(chart.combined_analysis), fullBaziText(chart),
      "DỮ LIỆU TỬ VI ĐẦY ĐỦ 12 CUNG\n" + orderedPalaces(chart).map((p) => relationText(relationOf(chart, p.branch_id))).join("\n\n---\n\n"),
      "Hãy viết theo thứ tự: tổng quan lá số, lần lượt 12 cung, Bát Tự, kết luận chung. Không thêm các mục ngoài yêu cầu."].join("\n\n");
  }
  function buildAutoReportPartPrompt(chart, i) {
    const parts = K.AUTO_REPORT_PARTS;
    if (i < 0 || i >= parts.length) throw new Error("IndexError: Bước báo cáo tự động không hợp lệ");
    const c = parts[i];
    const sec = [K.BASE_PROMPT, `NHIỆM VỤ\nBƯỚC ${i + 1}/${parts.length} — ${c.title}`, c.instructions, "THÔNG TIN NỀN\n" + chartContext(chart)];
    if (c.kind === "overview") sec.push(K.COMBINED_RULES, "DỮ LIỆU TỔNG QUAN ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n" + allCombinedText(chart.combined_analysis), "Không đi sâu từng cung trong bước này.");
    else if (c.kind === "palace") {
      const p = orderedPalaces(chart).find((x) => cf(x.palace_name) === cf(c.palace));
      if (!p) throw new Error("StopIteration: ");
      sec.push(K.RELATION_PRIORITY, K.RELATION_OUTPUT, `TRỌNG TÂM CUNG ${c.palace.toUpperCase()}\n${K.PALACE_FOCUS[c.palace] ?? ""}`,
        "DỮ LIỆU CUNG ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n" + relationText(relationOf(chart, p.branch_id)));
    } else if (c.kind === "bazi") sec.push(K.COMBINED_RULES, fullBaziText(chart), "Chỉ tóm tắt Bát Tự ở bước này; không luận lại 12 cung.");
    else if (c.kind === "conclusion") sec.push(K.COMBINED_RULES, "DỮ LIỆU TỔNG HỢP TỬ VI VÀ BÁT TỰ\n" + allCombinedText(chart.combined_analysis),
      "TÓM TẮT BÁT TỰ\n" + chartContext(chart), "Chỉ kết luận chung; không chép lại từng cung.");
    sec.push("Dùng câu ngắn, từ phổ thông và chỉ viết đúng bước được giao.");
    return sec.join("\n\n");
  }
  function buildPrompt(chart, kind, index = 0) {
    const i = Math.trunc(Number(index));
    if (kind === "relation") return buildRelationPrompt(chart, i);
    if (kind === "relations_all") return buildAllRelationsPrompt(chart);
    if (kind === "combined") return buildCombinedTopicPrompt(chart, i);
    if (kind === "full") return buildFullReportPrompt(chart);
    if (kind === "auto_report_part") return buildAutoReportPartPrompt(chart, i);
    throw new Error("ValueError: Loại prompt không hợp lệ");
  }

  const api = { pf, relationItemSummary, combinedTopicText, crossSignalText, allCombinedText, chartContext, fullBaziText, buildRelationPrompt, buildAllRelationsPrompt,
    buildCombinedTopicPrompt, buildFullReportPrompt, buildAutoReportPartPrompt, buildPrompt, AUTO_REPORT_PARTS: K.AUTO_REPORT_PARTS };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.Prompts = api;
  if (isNode) module.exports = api;
})(typeof self !== "undefined" ? self : this);


/* engine-js/web-api.js */
/* Cầu nối giống web_api.py: nhận payload như trang gửi, trả {ok, chart|prompt|error}. Chạy trong worker hoặc Node. */
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const E = root.TuViEngineJS || {};
  const CH = isNode ? require("./chart.js") : E.Chart;
  const PR = isNode ? require("./prompts.js") : E.Prompts;
  let current = null;

  function toInt(v, key) {
    if (v === undefined) { const e = new Error(`'${key}'`); e.name = "KeyError"; throw e; }
    if (typeof v === "boolean") return v ? 1 : 0;
    if (typeof v === "number" && Number.isFinite(v)) return Math.trunc(v);
    if (typeof v === "string" && /^\s*[+-]?\d+\s*$/.test(v)) return parseInt(v, 10);
    const e = new Error(`invalid literal for int() with base 10: ${JSON.stringify(v)}`); e.name = "ValueError"; throw e;
  }
  const loi = (e) => ({ ok: false, error: `${e && e.name ? e.name : "Error"}: ${e && e.message !== undefined ? e.message : e}` });

  function generateChart(payload, giuLaSoHienTai = false) {
    try {
      const p = payload || {};
      const birth = { name: String(p.name ?? "").trim(), gender: toInt(p.gender, "gender"), calendar_type: "solar", day: toInt(p.day, "day"), month: toInt(p.month, "month"),
        year: toInt(p.year, "year"), hour: toInt(p.hour, "hour"), minute: toInt(p.minute, "minute"), is_leap_month: false, bazi_month_method: "jieqi",
        tu_hoa_method: String(p.tu_hoa_method ?? "nam_phai_viet"), placement_profile: "tracuutuvi_reference",
        annual_year: toInt(p.annual_year ?? p.year, p.annual_year === undefined ? "year" : "annual_year") };
      const chart = CH.generateChart(birth);
      if (!giuLaSoHienTai) current = chart;
      return { ok: true, chart: JSON.parse(JSON.stringify(chart)) };
    } catch (e) { return loi(e); }
  }
  function buildPrompt(kind, index = 0) {
    try {
      if (!current) { const e = new Error("Chưa lập lá số"); e.name = "RuntimeError"; throw e; }
      return { ok: true, prompt: PR.buildPrompt(current, kind, index) };
    } catch (e) {
      const m = /^(\w+Error|StopIteration): ?(.*)$/s.exec(e.message || "");
      return m ? { ok: false, error: `${m[1]}: ${m[2]}` } : loi(e);
    }
  }
  const health = () => ({ ok: true, engine: "TuViBatTuWeb", source: "web-v1.15", impl: "javascript" });

  const api = { generateChart, buildPrompt, health };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.WebApi = api;
  if (isNode) module.exports = api;
})(typeof self !== "undefined" ? self : this);


/* engine-js-worker.js */
/* Tu Vi + Bat Tu Web - bộ máy JavaScript (không cần Pyodide), cùng giao thức với engine-worker.js.
   Kết quả khớp từng chữ bản Python (tests/engine-js.test.mjs). */
const V = "1.2.0";
if (!self.TuViEngineJS?.WebApi) importScripts(...["lich-hnd", "am-duong", "dia-ban", "py", "chart-core", "bazi", "chart", "prompts", "web-api"].map((f) => `engine-js/${f}.js?v=${V}`));
const W = self.TuViEngineJS.WebApi;
postMessage({ type: "ready", message: "Bộ máy cục bộ đã sẵn sàng", progress: 100 });

self.onmessage = (event) => {
  const { id, action, payload } = event.data || {};
  let result;
  try {
    if (action === "generate") result = W.generateChart(payload);
    else if (action === "generate_extra") result = W.generateChart(payload, true);
    else if (action === "prompt") result = W.buildPrompt(String(payload.kind), Number(payload.index || 0));
    else if (action === "health") result = W.health();
    else throw new Error("Hành động không hợp lệ");
  } catch (error) {
    result = { ok: false, error: String(error?.message || error) };
  }
  postMessage({ type: "response", id, ...result });
};

