/* Lịch âm + xem ngày tốt — chạy hoàn toàn trên trình duyệt, không cần bộ máy Pyodide.
 * Đổi âm dương lịch theo thuật toán Hồ Ngọc Đức (múi giờ +7).
 * Can Chi ngày/tháng/năm, Hoàng đạo/Hắc đạo, giờ hoàng đạo, 12 Trực (theo tiết khí),
 * Nhị thập bát tú, ngày kỵ (Tam nương, Nguyệt kỵ, Dương công kỵ nhật), xung hợp tuổi.
 */
(function (root) {
  "use strict";

  const VERSION = "1.4.0";
  // Sao trong ngày nằm ở sao-ngay.js (nạp trước); thiếu tệp đó thì vẫn xem được ngày, chỉ không có phần sao.
  const SN = root.SaoNgay || (typeof module !== "undefined" && module.exports && typeof require === "function" ? require("./sao-ngay.js") : null);
  const DC = root.DongCong || (typeof module !== "undefined" && module.exports && typeof require === "function" ? require("./dong-cong.js") : null);
  const TZ = 7;
  const PI = Math.PI;
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const THU = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const GIO_KHUNG = ["23–1", "1–3", "3–5", "5–7", "7–9", "9–11", "11–13", "13–15", "15–17", "17–19", "19–21", "21–23"];

  /* ---------- Thuật toán Hồ Ngọc Đức ---------- */
  function jdFromDate(dd, mm, yy) {
    const a = Math.floor((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    if (jd < 2299161) jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
    return jd;
  }

  function jdToDate(jd) {
    let a, b, c;
    if (jd > 2299160) {
      a = jd + 32044;
      b = Math.floor((4 * a + 3) / 146097);
      c = a - Math.floor((b * 146097) / 4);
    } else {
      b = 0;
      c = jd + 32082;
    }
    const d = Math.floor((4 * c + 3) / 1461);
    const e = c - Math.floor((1461 * d) / 4);
    const m = Math.floor((5 * e + 2) / 153);
    const day = e - Math.floor((153 * m + 2) / 5) + 1;
    const month = m + 3 - 12 * Math.floor(m / 10);
    const year = b * 100 + d - 4800 + Math.floor(m / 10);
    return [day, month, year];
  }

  function newMoon(k) {
    const T = k / 1236.85;
    const T2 = T * T, T3 = T2 * T, dr = PI / 180;
    let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    let deltat;
    if (T < -11) deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
    else deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
    return Jd1 + C1 - deltat;
  }

  /* Kinh độ mặt trời (độ, 0–360) tại thời điểm jdn (ngày Julius, UT). */
  function sunLongitudeDeg(jdn) {
    const T = (jdn - 2451545.0) / 36525;
    const T2 = T * T, dr = PI / 180;
    const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) % 360;
    if (L < 0) L += 360;
    return L;
  }

  /* Kinh độ biểu kiến dùng cho tiết khí: VSOP87 rút gọn (Meeus), thêm quang sai, chương động và chênh giờ TT–UT, cùng nguồn với phần Bát Tự.
     Công thức trên lệch tới 27 phút nên sai ngày khi tiết rơi sát nửa đêm; tháng âm lịch vẫn dùng nó để giữ đúng lịch đã công bố. */
  const VSOP_L0 = [
    [175347046, 0, 0], [3341656, 4.6692568, 6283.07585], [34894, 4.6261, 12566.1517], [3497, 2.7441, 5753.3849], [3418, 2.8289, 3.5231], [3136, 3.6277, 77713.7715],
    [2676, 4.4181, 7860.4194], [2343, 6.1352, 3930.2097], [1324, 0.7425, 11506.7698], [1273, 2.0371, 529.691], [1199, 1.1096, 1577.3435], [990, 5.233, 5884.927],
    [902, 2.045, 26.298], [857, 3.508, 398.149], [780, 1.179, 5223.694], [753, 2.533, 5507.553], [505, 4.583, 18849.228], [492, 4.205, 775.523], [357, 2.92, 0.067],
    [317, 5.849, 11790.629], [284, 1.899, 796.298], [271, 0.315, 10977.079], [243, 0.345, 5486.778], [206, 4.806, 2544.314], [205, 1.869, 5573.143],
    [202, 2.458, 6069.777],
  ];
  function kinhDoTietKhi(jdUt) {
    const nam = (jdUt - 2451545) / 365.25, t = (jdUt + (59 + 0.6 * nam) / 86400 - 2451545) / 365250, dr = PI / 180; // chênh giờ xấp xỉ: 1950 là 29 giây, 2025 là 74 giây
    let l = 0;
    for (const [a, b, c] of VSOP_L0) l += a * Math.cos(b + c * t);
    l += t * (628331966747 + 206059 * Math.cos(2.678235 + 6283.07585 * t) + 4303 * Math.cos(2.6351 + 12566.1517 * t) + 425 * Math.cos(1.59 + 3.523 * t));
    l += t * t * (52919 + 8720 * Math.cos(1.0721 + 6283.0758 * t));
    const L = l / 1e8 / dr + 180 - 0.00572 - 0.00478 * Math.sin((125.04 - 19341.36 * t) * dr) - 0.00037 * Math.sin((200.93 + 720015.4 * t) * dr);
    return ((L % 360) + 360) % 360;
  }

  function getNewMoonDay(k) { return Math.floor(newMoon(k) + 0.5 + TZ / 24); }
  function getSunSector(dayNumber) { return Math.floor(sunLongitudeDeg(dayNumber - 0.5 - TZ / 24) / 30); }

  function getLunarMonth11(yy) {
    const off = jdFromDate(31, 12, yy) - 2415021;
    const k = Math.floor(off / 29.530588853);
    let nm = getNewMoonDay(k);
    if (getSunSector(nm) >= 9) nm = getNewMoonDay(k - 1);
    return nm;
  }

  function getLeapMonthOffset(a11) {
    const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let last;
    let i = 1;
    let arc = getSunSector(getNewMoonDay(k + i));
    do {
      last = arc;
      i++;
      arc = getSunSector(getNewMoonDay(k + i));
    } while (arc !== last && i < 14);
    return i - 1;
  }

  function solarToLunar(dd, mm, yy) {
    const dayNumber = jdFromDate(dd, mm, yy);
    const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
    let monthStart = getNewMoonDay(k + 1);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k - 1); // Sóc thật có khi rơi sau sóc trung bình một ngày: lùi thêm một tháng để không ra ngày 0 (ví dụ 07/05/2054).
    let a11 = getLunarMonth11(yy);
    let b11 = a11;
    let lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = getLunarMonth11(yy - 1);
    } else {
      lunarYear = yy + 1;
      b11 = getLunarMonth11(yy + 1);
    }
    const lunarDay = dayNumber - monthStart + 1;
    const diff = Math.floor((monthStart - a11) / 29);
    let lunarLeap = false;
    let lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      const leapMonthDiff = getLeapMonthOffset(a11);
      if (diff >= leapMonthDiff) {
        lunarMonth = diff + 10;
        if (diff === leapMonthDiff) lunarLeap = true;
      }
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return { day: lunarDay, month: lunarMonth, year: lunarYear, leap: lunarLeap, jd: dayNumber };
  }

  /* Trả về [ngày, tháng, năm] dương lịch, hoặc null nếu tháng nhuận không tồn tại. */
  function lunarToSolar(lunarDay, lunarMonth, lunarYear, lunarLeap) {
    let a11, b11;
    if (lunarMonth < 11) {
      a11 = getLunarMonth11(lunarYear - 1);
      b11 = getLunarMonth11(lunarYear);
    } else {
      a11 = getLunarMonth11(lunarYear);
      b11 = getLunarMonth11(lunarYear + 1);
    }
    const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    let off = lunarMonth - 11;
    if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      const leapOff = getLeapMonthOffset(a11);
      let leapMonth = leapOff - 2;
      if (leapMonth < 0) leapMonth += 12;
      if (lunarLeap && lunarMonth !== leapMonth) return null;
      if (lunarLeap || off >= leapOff) off += 1;
    } else if (lunarLeap) {
      return null;
    }
    const monthStart = getNewMoonDay(k + off);
    return jdToDate(monthStart + lunarDay - 1);
  }

  /* Số ngày của tháng âm (29 hoặc 30). */
  function lunarMonthLength(lunarMonth, lunarYear, lunarLeap) {
    const start = lunarToSolar(1, lunarMonth, lunarYear, lunarLeap);
    if (!start) return 0;
    const jd = jdFromDate(start[0], start[1], start[2]);
    const next = solarToLunar(...jdToDate(jd + 29));
    return next.day === 1 ? 29 : 30;
  }

  /* ---------- Can Chi ---------- */
  const canChiDay = (jd) => ({ can: (jd + 9) % 10, chi: (jd + 1) % 12 });
  const canChiYear = (y) => ({ can: ((y + 6) % 10 + 10) % 10, chi: ((y + 8) % 12 + 12) % 12 });
  const canChiMonth = (m, y) => ({ can: (y * 12 + m + 3) % 10, chi: (m + 1) % 12 });
  const name = (cc) => `${CAN[cc.can]} ${CHI[cc.chi]}`;

  /* Tháng theo tiết khí (Lập Xuân 315° mở tháng Dần). Lấy vị trí mặt trời cuối ngày,
   * nên ngày giao tiết thuộc tháng mới và Trực ngày đó lặp lại Trực hôm trước. */
  function solarTermMonthChi(jd) {
    const lon = kinhDoTietKhi(jd + 0.5 - TZ / 24);
    const idx = Math.floor((((lon - 315) % 360) + 360) % 360 / 30); // 0 = tháng Dần
    return (idx + 2) % 12;
  }

  /** Năm tính từ Lập xuân (cả ngày có Lập xuân là năm mới). Khác năm âm lịch với người sinh giữa Tết và Lập xuân. */
  function namLapXuan(d, m, y) {
    if (m > 2) return y;
    const lon = kinhDoTietKhi(jdFromDate(d, m, y) + 0.5 - TZ / 24);
    return lon >= 270 && lon < 315 ? y - 1 : y;
  }

  const TIET_KHI = ["Xuân phân", "Thanh minh", "Cốc vũ", "Lập hạ", "Tiểu mãn", "Mang chủng", "Hạ chí", "Tiểu thử", "Đại thử", "Lập thu", "Xử thử", "Bạch lộ", "Thu phân", "Hàn lộ", "Sương giáng", "Lập đông", "Tiểu tuyết", "Đại tuyết", "Đông chí", "Tiểu hàn", "Đại hàn", "Lập xuân", "Vũ thủy", "Kinh trập"];
  function tietKhi(jd) {
    return TIET_KHI[Math.floor(kinhDoTietKhi(jd + 0.5 - TZ / 24) / 15)];
  }

  /* ---------- Thần trực nhật: Hoàng đạo / Hắc đạo ---------- */
  const THAN = [
    { ten: "Thanh Long", tot: true }, { ten: "Minh Đường", tot: true },
    { ten: "Thiên Hình", tot: false }, { ten: "Chu Tước", tot: false },
    { ten: "Kim Quỹ", tot: true }, { ten: "Kim Đường", tot: true },
    { ten: "Bạch Hổ", tot: false }, { ten: "Ngọc Đường", tot: true },
    { ten: "Thiên Lao", tot: false }, { ten: "Huyền Vũ", tot: false },
    { ten: "Tư Mệnh", tot: true }, { ten: "Câu Trần", tot: false },
  ];
  // Chi khởi Thanh Long theo chi của tháng (dùng cho ngày) hoặc chi của ngày (dùng cho giờ).
  const KHOI_THANH_LONG = { 2: 0, 8: 0, 3: 2, 9: 2, 4: 4, 10: 4, 5: 6, 11: 6, 6: 8, 0: 8, 7: 10, 1: 10 };
  const thanAt = (startChiOf, chi) => THAN[(chi - KHOI_THANH_LONG[startChiOf] + 12) % 12];

  function gioHoangDao(dayChi) {
    const out = [];
    for (let c = 0; c < 12; c++) if (thanAt(dayChi, c).tot) out.push({ chi: c, ten: CHI[c], khung: GIO_KHUNG[c] });
    return out;
  }

  /* ---------- 12 Trực ---------- */
  const TRUC = ["Kiến", "Trừ", "Mãn", "Bình", "Định", "Chấp", "Phá", "Nguy", "Thành", "Thu", "Khai", "Bế"];
  const TRUC_GHI_CHU = {
    "Kiến": "Tốt xuất hành, cưới hỏi; kỵ động thổ, đào đất.",
    "Trừ": "Tốt chữa bệnh, cúng giải, dọn dẹp; kỵ cưới hỏi, khai trương.",
    "Mãn": "Tốt cầu tài, cúng tế, khai trương; kỵ kiện tụng, nhậm chức.",
    "Bình": "Bình thường, hợp việc nhỏ, sửa đường; không nổi bật.",
    "Định": "Tốt cưới hỏi, giao dịch, nhập học; kỵ kiện tụng, xuất hành xa.",
    "Chấp": "Tốt khởi công, tu sửa, trồng cấy; kỵ dời nhà, xuất hành, mở kho.",
    "Phá": "Xấu cho việc lớn; chỉ hợp phá dỡ, chữa bệnh.",
    "Nguy": "Xấu, nên tránh việc lớn và đi xa.",
    "Thành": "Tốt hầu hết việc: cưới hỏi, khai trương, nhập trạch, xuất hành; kỵ kiện tụng.",
    "Thu": "Tốt thu nợ, nhập kho, thu hoạch; kỵ khai trương, an táng.",
    "Khai": "Tốt khai trương, động thổ, cưới hỏi, nhập học; kỵ an táng.",
    "Bế": "Xấu cho việc lớn; chỉ hợp đắp đê, lấp hố, an táng.",
  };

  /* ---------- Nhị thập bát tú ---------- */
  const TU = [
    ["Giác", "Mộc Giao", 1], ["Cang", "Kim Long", -1], ["Đê", "Thổ Lạc", -1], ["Phòng", "Nhật Thố", 1],
    ["Tâm", "Nguyệt Hồ", -1], ["Vĩ", "Hỏa Hổ", 1], ["Cơ", "Thủy Báo", 1], ["Đẩu", "Mộc Giải", 1],
    ["Ngưu", "Kim Ngưu", -1], ["Nữ", "Thổ Bức", -1], ["Hư", "Nhật Thử", -1], ["Nguy", "Nguyệt Yến", -1],
    ["Thất", "Hỏa Trư", 1], ["Bích", "Thủy Du", 1], ["Khuê", "Mộc Lang", -1], ["Lâu", "Kim Cẩu", 1],
    ["Vị", "Thổ Trĩ", 1], ["Mão", "Nhật Kê", -1], ["Tất", "Nguyệt Ô", 1], ["Chủy", "Hỏa Hầu", -1],
    ["Sâm", "Thủy Viên", 1], ["Tỉnh", "Mộc Hãn", 1], ["Quỷ", "Kim Dương", -1], ["Liễu", "Thổ Chương", -1],
    ["Tinh", "Nhật Mã", -1], ["Trương", "Nguyệt Lộc", 1], ["Dực", "Hỏa Xà", -1], ["Chẩn", "Thủy Dẫn", 1],
  ];
  // Mốc: 2000-01-01 (JD 2451545, thứ bảy) là sao Vị (chỉ số 16). Sao gắn cố định với thứ trong tuần.
  const tuIndex = (jd) => (((jd - 2451545 + 16) % 28) + 28) % 28;

  /* ---------- Ngày kỵ ---------- */
  const TAM_NUONG = [3, 7, 13, 18, 22, 27];
  const NGUYET_KY = [5, 14, 23];
  const DUONG_CONG = { 1: [13], 2: [11], 3: [9], 4: [7], 5: [5], 6: [3], 7: [8, 29], 8: [27], 9: [25], 10: [23], 11: [21], 12: [19] };

  /* ---------- Xung hợp tuổi ---------- */
  const CAN_XUNG = [[0, 6], [1, 7], [2, 8], [3, 9]];
  const canXung = (a, b) => CAN_XUNG.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
  const chiXung = (a, b) => (a - b + 12) % 12 === 6;
  const LUC_HOP = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
  const chiLucHop = (a, b) => LUC_HOP.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
  const chiTamHop = (a, b) => a !== b && (a - b + 12) % 4 === 0;
  const chiHinh = (a, b) => ({ 0: [3], 3: [0], 2: [5, 8], 5: [2, 8], 8: [2, 5], 1: [10, 7], 10: [1, 7], 7: [1, 10] }[a] || []).includes(b);

  /* ---------- Mục đích ---------- */
  // Điểm Trực theo việc: +2 rất hợp, +1 hợp, 0 bình thường, -1 kém, -2 kỵ, -3 rất kỵ.
  // saoTot/saoXau: các sao trong ngày (sao-ngay.js) có liên quan riêng tới việc đó, mỗi sao cộng/trừ 1 điểm (tối đa 2).
  const MUC_DICH = {
    chung: { ten: "Việc chung", truc: { Kiến: 0, Trừ: 0, Mãn: 1, Bình: 0, Định: 1, Chấp: 0, Phá: -3, Nguy: -2, Thành: 2, Thu: 0, Khai: 2, Bế: -2 } },
    cuoi_hoi: { ten: "Cưới hỏi, dạm ngõ", truc: { Kiến: 1, Trừ: -1, Mãn: 1, Bình: 0, Định: 2, Chấp: 0, Phá: -3, Nguy: -3, Thành: 2, Thu: 0, Khai: 1, Bế: -3 }, kyTamNuong: true,
      saoTot: ["thien-hy", "ich-hau", "tuc-the", "yeu-yen", "luc-hop"], saoXau: ["co-than", "qua-tu", "nguyet-yem", "vang-vong"] },
    dong_tho: { ten: "Động thổ, khởi công xây dựng", truc: { Kiến: -2, Trừ: 0, Mãn: 1, Bình: 1, Định: 1, Chấp: 2, Phá: -3, Nguy: -2, Thành: 2, Thu: -1, Khai: 2, Bế: -2 },
      saoTot: ["sinh-khi", "thien-phu"], saoXau: ["tho-cam", "tho-phu", "ha-khoi", "thien-tac"] },
    khai_truong: { ten: "Khai trương, ký kết, giao dịch", truc: { Kiến: 1, Trừ: -1, Mãn: 2, Bình: 0, Định: 2, Chấp: 0, Phá: -3, Nguy: -2, Thành: 2, Thu: -2, Khai: 2, Bế: -3 },
      saoTot: ["thien-phu", "nguyet-tai"], saoXau: ["dai-hao", "tieu-hao", "thien-tac"] },
    xuat_hanh: { ten: "Xuất hành, đi xa", truc: { Kiến: 2, Trừ: 0, Mãn: 1, Bình: 0, Định: -1, Chấp: -2, Phá: -3, Nguy: -3, Thành: 2, Thu: 0, Khai: 1, Bế: -2 }, kyTamNuong: true,
      saoTot: ["dich-ma", "nguyet-tai"], saoXau: ["vang-vong", "kiep-sat", "nguyet-yem"] },
    nhap_trach: { ten: "Nhập trạch, chuyển nhà", truc: { Kiến: 0, Trừ: 1, Mãn: 1, Bình: 0, Định: 1, Chấp: -2, Phá: -3, Nguy: -2, Thành: 2, Thu: 1, Khai: 2, Bế: -2 },
      saoTot: ["sinh-khi", "thien-phu"], saoXau: ["thien-tac", "vang-vong"] },
    sua_nha: { ten: "Sửa nhà, lợp mái, làm bếp", truc: { Kiến: -1, Trừ: 1, Mãn: 1, Bình: 2, Định: 1, Chấp: 2, Phá: -2, Nguy: -2, Thành: 2, Thu: 0, Khai: 1, Bế: -1 },
      saoTot: ["sinh-khi"], saoXau: ["hoa-tai", "thien-hoa", "tho-cam"] },
    mua_sam: { ten: "Mua xe, mua sắm lớn", truc: { Kiến: 1, Trừ: 0, Mãn: 2, Bình: 0, Định: 1, Chấp: 0, Phá: -3, Nguy: -2, Thành: 2, Thu: 1, Khai: 2, Bế: -2 },
      saoTot: ["thien-phu", "nguyet-tai"], saoXau: ["dai-hao", "tieu-hao"] },
    nhap_hoc: { ten: "Nhập học, thi cử, nhận việc", truc: { Kiến: 2, Trừ: 0, Mãn: -1, Bình: 0, Định: 1, Chấp: 0, Phá: -3, Nguy: -2, Thành: 2, Thu: 0, Khai: 2, Bế: -2 },
      saoTot: ["thien-hy", "phuc-sinh"], saoXau: ["thien-cuong"] },
    cung_te: { ten: "Cúng lễ, cầu an, giải hạn", truc: { Kiến: 1, Trừ: 2, Mãn: 2, Bình: 0, Định: 1, Chấp: 0, Phá: -2, Nguy: 0, Thành: 2, Thu: 0, Khai: 1, Bế: -1 },
      saoTot: ["thanh-tam", "giai-than", "pho-ho", "phuc-sinh"], saoXau: ["thien-cuong"] },
    chua_benh: { ten: "Khám, chữa bệnh (việc không gấp)", truc: { Kiến: 0, Trừ: 2, Mãn: -1, Bình: 0, Định: -1, Chấp: 0, Phá: 1, Nguy: -1, Thành: 1, Thu: -1, Khai: 1, Bế: -2 },
      saoTot: ["sinh-khi", "giai-than"], saoXau: ["thien-cuong"] },
    an_tang: { ten: "An táng, cải táng, xây mộ", truc: { Kiến: -1, Trừ: 1, Mãn: 0, Bình: 0, Định: 1, Chấp: 1, Phá: -2, Nguy: 0, Thành: 1, Thu: -2, Khai: -3, Bế: 1 },
      saoTot: [], saoXau: ["tho-cam", "kiep-sat", "ha-khoi"] },
  };

  /* ---------- Hướng xuất hành theo Can ngày ---------- */
  // Hỷ thần: Giáp Kỷ Cấn, Ất Canh Càn, Bính Tân Khôn, Đinh Nhâm Ly, Mậu Quý Tốn.
  const HY_THAN = ["Đông Bắc", "Tây Bắc", "Tây Nam", "Nam", "Đông Nam", "Đông Bắc", "Tây Bắc", "Tây Nam", "Nam", "Đông Nam"];
  // Tài thần: Giáp Ất Đông Nam, Bính Đinh Đông, Mậu Bắc, Kỷ Nam, Canh Tân Tây Nam, Nhâm Tây, Quý Tây Bắc.
  const TAI_THAN = ["Đông Nam", "Đông Nam", "Đông", "Đông", "Bắc", "Nam", "Tây Nam", "Tây Nam", "Tây", "Tây Bắc"];
  const huongXuatHanh = (dayCan) => ({ hyThan: HY_THAN[dayCan], taiThan: TAI_THAN[dayCan] });

  /* ---------- Bát trạch: cung mệnh theo năm sinh âm lịch và giới tính ---------- */
  const QUAI = {
    1: { ten: "Khảm", huong: "Bắc", nhom: "Đông tứ mệnh", hanh: "Thủy" },
    2: { ten: "Khôn", huong: "Tây Nam", nhom: "Tây tứ mệnh", hanh: "Thổ" },
    3: { ten: "Chấn", huong: "Đông", nhom: "Đông tứ mệnh", hanh: "Mộc" },
    4: { ten: "Tốn", huong: "Đông Nam", nhom: "Đông tứ mệnh", hanh: "Mộc" },
    6: { ten: "Càn", huong: "Tây Bắc", nhom: "Tây tứ mệnh", hanh: "Kim" },
    7: { ten: "Đoài", huong: "Tây", nhom: "Tây tứ mệnh", hanh: "Kim" },
    8: { ten: "Cấn", huong: "Đông Bắc", nhom: "Tây tứ mệnh", hanh: "Thổ" },
    9: { ten: "Ly", huong: "Nam", nhom: "Đông tứ mệnh", hanh: "Hỏa" },
  };
  const BAT_TRACH_SAO = [
    { ten: "Sinh khí", tot: true, y: "Tốt nhất: tài lộc, danh tiếng, sức sống." },
    { ten: "Thiên y", tot: true, y: "Sức khỏe, quý nhân giúp đỡ." },
    { ten: "Diên niên", tot: true, y: "Hòa thuận gia đạo, bền vững các mối quan hệ." },
    { ten: "Phục vị", tot: true, y: "Ổn định, vững vàng, hợp nơi học tập, làm việc." },
    { ten: "Họa hại", tot: false, y: "Thị phi, trắc trở nhỏ." },
    { ten: "Lục sát", tot: false, y: "Kiện tụng, bất hòa." },
    { ten: "Ngũ quỷ", tot: false, y: "Hao tài, tai họa bất ngờ." },
    { ten: "Tuyệt mệnh", tot: false, y: "Xấu nhất: tổn hại sức khỏe, đổ vỡ." },
  ];
  // Thứ tự hướng: Sinh khí, Thiên y, Diên niên, Phục vị, Họa hại, Lục sát, Ngũ quỷ, Tuyệt mệnh.
  const BAT_TRACH = {
    1: ["Đông Nam", "Đông", "Nam", "Bắc", "Tây", "Tây Bắc", "Đông Bắc", "Tây Nam"],
    2: ["Đông Bắc", "Tây", "Tây Bắc", "Tây Nam", "Đông", "Nam", "Đông Nam", "Bắc"],
    3: ["Nam", "Bắc", "Đông Nam", "Đông", "Tây Nam", "Đông Bắc", "Tây Bắc", "Tây"],
    4: ["Bắc", "Nam", "Đông", "Đông Nam", "Tây Bắc", "Tây", "Tây Nam", "Đông Bắc"],
    6: ["Tây", "Đông Bắc", "Tây Nam", "Tây Bắc", "Đông Nam", "Bắc", "Đông", "Nam"],
    7: ["Tây Bắc", "Tây Nam", "Đông Bắc", "Tây", "Bắc", "Đông Nam", "Nam", "Đông"],
    8: ["Tây Nam", "Tây Bắc", "Tây", "Đông Bắc", "Nam", "Đông", "Bắc", "Đông Nam"],
    9: ["Đông", "Đông Nam", "Bắc", "Nam", "Đông Bắc", "Tây Nam", "Tây", "Tây Bắc"],
  };

  /* gender: 1 = nam, -1 = nữ (như ô Giới tính của app). Năm là năm âm lịch. */
  function cungMenh(lunarYear, gender) {
    const r = ((lunarYear % 9) + 9) % 9;
    let k;
    if (Number(gender) === 1) {
      k = (11 - r) % 9;
      if (k === 0) k = 9;
      if (k === 5) k = 2;
    } else {
      k = (r + 4) % 9;
      if (k === 0) k = 9;
      if (k === 5) k = 8;
    }
    const q = QUAI[k];
    const huong = BAT_TRACH[k].map((h, i) => ({ huong: h, ...BAT_TRACH_SAO[i] }));
    return { so: k, ...q, cung: q.ten, huongTot: huong.filter((x) => x.tot), huongXau: huong.filter((x) => !x.tot) };
  }

  /* ---------- Phân tích một ngày ---------- */
  function analyzeDay(dd, mm, yy, opts = {}) {
    const jd = jdFromDate(dd, mm, yy);
    const lunar = solarToLunar(dd, mm, yy);
    const day = canChiDay(jd);
    const month = canChiMonth(lunar.month, lunar.year);
    const year = canChiYear(lunar.year);
    const than = thanAt((lunar.month + 1) % 12, day.chi);
    const trucName = TRUC[(day.chi - solarTermMonthChi(jd) + 12) % 12];
    const tu = TU[tuIndex(jd)];
    const purposeKey = MUC_DICH[opts.purpose] ? opts.purpose : "chung";
    const purpose = MUC_DICH[purposeKey];

    const ky = [];
    if (TAM_NUONG.includes(lunar.day)) ky.push("Tam nương");
    if (NGUYET_KY.includes(lunar.day)) ky.push("Nguyệt kỵ");
    if ((DUONG_CONG[lunar.month] || []).includes(lunar.day) && !lunar.leap) ky.push("Dương công kỵ nhật");

    const reasons = [];
    let score = 0;
    score += than.tot ? 2 : -2;
    reasons.push(`${than.tot ? "Hoàng đạo" : "Hắc đạo"} (${than.ten}) ${than.tot ? "+2" : "−2"}`);
    const trucScore = purpose.truc[trucName];
    score += trucScore;
    reasons.push(`Trực ${trucName} với ${purpose.ten.toLowerCase()} ${trucScore >= 0 ? "+" : "−"}${Math.abs(trucScore)}`);
    score += tu[2];
    reasons.push(`Sao ${tu[0]} ${tu[2] > 0 ? "cát +1" : "hung −1"}`);

    // Sao tốt/xấu trong ngày: sao mạnh tính cho mọi việc, sao khác chỉ tính khi liên quan đúng việc đang xem.
    const saoNgay = SN ? SN.saoNgay({ m: lunar.month, can: day.can, chi: day.chi }) : { tot: [], xau: [] };
    const daiKy = saoNgay.xau.filter((x) => x.manh);
    for (const x of daiKy) { score -= 3; reasons.push(`${x.ten} −3`); }
    const satTot = saoNgay.tot.filter((x) => x.manh);
    if (satTot.length) { score += 1; reasons.push(`${satTot.map((x) => x.ten).join(", ")} +1`); }
    const rieng = (ds, cua) => ds.filter((x) => !x.manh && (cua || []).includes(x.ma)).slice(0, 2);
    for (const x of rieng(saoNgay.tot, purpose.saoTot)) { score += 1; reasons.push(`${x.ten} +1`); }
    for (const x of rieng(saoNgay.xau, purpose.saoXau)) { score -= 1; reasons.push(`${x.ten} −1`); }

    let hardBad = false;
    for (const k of ky) {
      const heavy = k === "Dương công kỵ nhật" || (k === "Tam nương" && purpose.kyTamNuong);
      score -= heavy ? 4 : 2;
      if (heavy) hardBad = true;
      reasons.push(`${k} ${heavy ? "−4" : "−2"}`);
    }

    // Đối chiếu một hoặc nhiều tuổi (ví dụ cô dâu và chú rể): ngày xung bất kỳ tuổi nào là ngày xấu.
    const years = [...new Set([opts.birthLunarYear, ...(Array.isArray(opts.birthLunarYears) ? opts.birthLunarYears : [])].filter(Number.isInteger))];
    const tuoiList = years.map((y) => {
      const by = canChiYear(y);
      const t = { nam: y, canChi: name(by), notes: [] };
      if (chiXung(day.chi, by.chi)) {
        const tk = canXung(day.can, by.can);
        score -= tk ? 5 : 4;
        hardBad = true;
        t.notes.push(tk ? "Thiên khắc địa xung với tuổi" : "Ngày xung tuổi");
        reasons.push(`${tk ? "Thiên khắc địa xung" : "Xung"} tuổi ${name(by)} ${tk ? "−5" : "−4"}`);
      } else if (chiHinh(day.chi, by.chi)) {
        score -= 1;
        t.notes.push("Ngày hình tuổi");
        reasons.push(`Hình tuổi ${name(by)} −1`);
      }
      if (chiLucHop(day.chi, by.chi) || chiTamHop(day.chi, by.chi)) {
        score += 1;
        const kind = chiLucHop(day.chi, by.chi) ? "Lục hợp" : "Tam hợp";
        t.notes.push(`${kind} với tuổi`);
        reasons.push(`${kind} tuổi ${name(by)} +1`);
      }
      return t;
    });
    const tuoi = tuoiList[0] || null;

    let rating;
    if (hardBad || score <= -2) rating = "xau";
    else if (score >= 4 && !daiKy.length) rating = "tot"; // Sát chủ, Thụ tử: không bao giờ xếp "Tốt"
    else if (score >= 1) rating = "kha";
    else rating = "binh";
    const RATING_TEXT = { tot: "Tốt", kha: "Khá", binh: "Trung bình", xau: "Xấu" };

    return {
      solar: { day: dd, month: mm, year: yy, weekday: THU[(jd + 1) % 7] },
      lunar,
      lunarText: `${lunar.day}/${lunar.month}${lunar.leap ? " nhuận" : ""} năm ${name(year)}`,
      canChi: { ngay: name(day), thang: name(month), nam: name(year) },
      tietKhi: tietKhi(jd),
      hoangDao: than.tot,
      than: than.ten,
      truc: { ten: trucName, ghiChu: TRUC_GHI_CHU[trucName] },
      dongCong: DC && DC.sanSang() ? DC.tra(solarTermMonthChi(jd), day.can, day.chi) : null,
      sao: { ten: tu[0], day: `${tu[0]} ${tu[1]}`, cat: tu[2] > 0 },
      ky,
      saoNgay,
      banhTo: SN ? SN.banhTo(day.can, day.chi) : [],
      gioXuatHanh: SN ? SN.gioLyThuanPhong(lunar.day, lunar.month) : [],
      tuoi,
      tuoiList,
      gioHoangDao: gioHoangDao(day.chi),
      xuatHanh: huongXuatHanh(day.can),
      purpose: purposeKey,
      score,
      rating,
      ratingText: RATING_TEXT[rating],
      reasons,
    };
  }

  /* Duyệt khoảng ngày [from, to] (chuỗi YYYY-MM-DD), tối đa 400 ngày. */
  function scanRange(fromIso, toIso, opts = {}) {
    const parse = (s) => String(s || "").split("-").map(Number);
    const [y1, m1, d1] = parse(fromIso);
    const [y2, m2, d2] = parse(toIso);
    if (![y1, m1, d1, y2, m2, d2].every(Number.isFinite)) throw new Error("Ngày không hợp lệ.");
    const a = jdFromDate(d1, m1, y1);
    const b = jdFromDate(d2, m2, y2);
    if (b < a) throw new Error("Ngày kết thúc phải sau ngày bắt đầu.");
    if (b - a > 400) throw new Error("Chỉ xem tối đa 400 ngày mỗi lần.");
    const out = [];
    for (let jd = a; jd <= b; jd++) {
      const [d, m, y] = jdToDate(jd);
      out.push(analyzeDay(d, m, y, opts));
    }
    return out;
  }

  // Giờ hiện tại thuộc chi nào (Tý 23–1) và có phải giờ hoàng đạo của ngày không.
  function gioHienTai(dayChi, hour) {
    const chi = Math.floor(((Number(hour) + 1) % 24) / 2);
    const than = thanAt(dayChi, chi);
    return { chi, ten: CHI[chi], khung: GIO_KHUNG[chi], than: than.ten, tot: Boolean(than.tot) };
  }

  // Tạo tệp lịch .ics (cả ngày) cho một ngày đã chọn, để thêm vào Google Calendar, iPhone.
  function icsNgay(a, stamp) {
    const p2 = (n) => String(n).padStart(2, "0");
    const escIcs = (v) => String(v).replace(/[\\;,]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
    const fold = (line) => {
      const enc = new TextEncoder();
      const out = []; let cur = "", size = 0;
      for (const ch of line) { const n = enc.encode(ch).length; if (size + n > 75) { out.push(cur); cur = " "; size = 1; } cur += ch; size += n; }
      out.push(cur);
      return out.join("\r\n");
    };
    const s = a.solar;
    const jd = jdFromDate(s.day, s.month, s.year);
    const n = jdToDate(jd + 1);
    const muc = (MUC_DICH[a.purpose] || MUC_DICH.chung).ten;
    const gio = a.gioHoangDao.map((g) => `${g.ten} (${g.khung}h)`).join(", ");
    const moTa = [`${a.ratingText}, ngày ${a.canChi.ngay}, âm lịch ${a.lunarText}.`, `${a.than} ${a.hoangDao ? "Hoàng đạo" : "Hắc đạo"}, trực ${a.truc.ten}, sao ${a.sao.day}.`,
      `Giờ hoàng đạo: ${gio}.`, `Xuất hành: Hỷ thần ${a.xuatHanh.hyThan}, Tài thần ${a.xuatHanh.taiThan}.`].join("\n");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//tuvi111//ngay-tot//VI", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      `UID:ngaytot-${s.year}${p2(s.month)}${p2(s.day)}-${a.purpose || "chung"}@tuvi111`, `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${s.year}${p2(s.month)}${p2(s.day)}`, `DTEND;VALUE=DATE:${n[2]}${p2(n[1])}${p2(n[0])}`,
      `SUMMARY:${escIcs(`${muc}: ngày ${a.ratingText.toLowerCase()} (${a.canChi.ngay})`)}`, `DESCRIPTION:${escIcs(moTa)}`,
      "TRANSP:TRANSPARENT", "END:VEVENT", "END:VCALENDAR"];
    return lines.map(fold).join("\r\n") + "\r\n";
  }

  /** Ngày âm của lúc sinh: từ 23:00 tính sang ngày hôm sau, giống bộ máy lập lá số. */
  function amLichLucSinh(d, m, y, gio) {
    if (Number(gio) !== 23 || gio === "" || gio == null) return solarToLunar(d, m, y);
    const [d2, m2, y2] = jdToDate(jdFromDate(d, m, y) + 1);
    return solarToLunar(d2, m2, y2);
  }

  const api = {
    VERSION, CAN, CHI, TRUC, MUC_DICH,
    jdFromDate, jdToDate, solarToLunar, amLichLucSinh, lunarToSolar, lunarMonthLength,
    canChiDay, canChiMonth, canChiYear, canChiName: name,
    gioHoangDao, gioHienTai, icsNgay, analyzeDay, scanRange, tietKhi,
    kinhDoMatTroi: (jd) => kinhDoTietKhi(jd + 0.5 - TZ / 24),
    namLapXuan, huongXuatHanh, cungMenh, BAT_TRACH,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LichNgayTot = api;
})(typeof window !== "undefined" ? window : globalThis);
