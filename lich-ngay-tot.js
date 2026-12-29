/* Lịch âm + xem ngày tốt — chạy hoàn toàn trên trình duyệt, không cần bộ máy Pyodide.
 * Đổi âm dương lịch theo thuật toán Hồ Ngọc Đức (múi giờ +7).
 * Can Chi ngày/tháng/năm, Hoàng đạo/Hắc đạo, giờ hoàng đạo, 12 Trực (theo tiết khí),
 * Nhị thập bát tú, ngày kỵ (Tam nương, Nguyệt kỵ, Dương công kỵ nhật), xung hợp tuổi.
 */
(function (root) {
  "use strict";

  const VERSION = "1.11.0";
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
  // Lời thơ "Nhị thập bát tú trị nhật cát hung ca" (二十八宿值日吉凶歌) trong sách Ngọc Hạp Ký (玉匣記),
  // chép đúng bản Wikisource (trang 玉匣記) ngày 28/12/2026, theo thứ tự sao ở trên; tốt xấu của 28 sao khớp bảng trên.
  // Đã so với bản Vạn niên lịch (wannianli.tianqi.com): chữ Hán giữ như Wikisource, âm Hán Việt đọc theo chữ đúng
  // ở chỗ bản Wikisource chép nhầm khi đổi chữ (鬥 đọc Đẩu, 瑩 đọc doanh); vài chữ khác nghĩa được ghi trong lời giải.
  // Mỗi sao: "chữ Hán (8 câu)|âm Hán Việt|nghĩa". Âm và nghĩa do ứng dụng viết, chỉ để tham khảo.
  const THO_TU = [
    "角星造作主榮昌，外進田財及女郎；嫁取婚姻生貴子，文人及第見君王。惟有葬埋不可用，三年之後主瘟癀；起工修築墳墓地，堂前立見主人王。|Giác tinh tạo tác chủ vinh xương, ngoại tiến điền tài cập nữ lang; giá thú hôn nhân sinh quý tử, văn nhân cập đệ kiến quân vương. Duy hữu táng mai bất khả dụng, tam niên chi hậu chủ ôn hoàng; khởi công tu trúc phần mộ địa, đường tiền lập kiến chủ nhân vương.|Xây dựng thì vinh hiển, thêm ruộng thêm của; cưới hỏi sinh quý tử, người đi học thi đỗ. Chỉ kỵ chôn cất: ba năm sau có dịch bệnh; sửa mộ thì chủ nhà gặp họa (chữ cuối bản Vạn niên lịch chép là 亡, nghĩa là mất).",
    "亢星造作長房當，十日之中主有殃；田地消磨官失職，投軍定是虎狼傷。嫁娶婚姻用此日，兒孫新婦守空房；埋葬若還逢此日，當時災禍主重喪。|Cang tinh tạo tác trưởng phòng đương, thập nhật chi trung chủ hữu ương; điền địa tiêu ma quan thất chức, đầu quân định thị hổ lang thương. Giá thú hôn nhân dụng thử nhật, nhi tôn tân phụ thủ không phòng; mai táng nhược hoàn phùng thử nhật, đương thời tai họa chủ trùng tang.|Xây dựng thì nhánh trưởng gặp nạn trong mười ngày; ruộng đất hao mòn, làm quan mất chức, đi lính bị hại. Cưới hỏi thì con dâu phải phòng không; chôn cất ngày này thì có trùng tang.",
    "氐星造作主災凶，費盡田園倉庫空；埋葬不可用此日，懸繩吊頸禍重重。若是婚姻離別散，夜招浪子入房中；行船必定遭沉沒，更生聾啞子孫窮。|Đê tinh tạo tác chủ tai hung, phí tận điền viên thương khố không; mai táng bất khả dụng thử nhật, huyền thằng điếu cảnh họa trùng trùng. Nhược thị hôn nhân ly biệt tán, dạ chiêu lãng tử nhập phòng trung; hành thuyền tất định tao trầm một, cánh sinh lung á tử tôn cùng.|Xây dựng gặp tai họa, hao hết ruộng vườn kho đụn; chôn cất thì họa liên tiếp. Cưới hỏi thì chia lìa, sinh chuyện trăng hoa; đi thuyền dễ chìm, con cháu nghèo khó, tật nguyền.",
    "房星造作田園進，血財牛馬遍山岡；更招外處田莊宅，榮華富貴福壽康。埋葬若然用此日，高官進職拜君王。嫁娶嫣娥歸月殿，三年抱子至朝堂。|Phòng tinh tạo tác điền viên tiến, huyết tài ngưu mã biến sơn cương; cánh chiêu ngoại xứ điền trang trạch, vinh hoa phú quý phúc thọ khang. Mai táng nhược nhiên dụng thử nhật, cao quan tiến chức bái quân vương. Giá thú yên nga quy nguyệt điện, tam niên bão tử chí triều đường.|Xây dựng thêm ruộng vườn, trâu ngựa đầy đồi, có thêm điền trang ở xa, giàu sang thọ khang. Chôn cất thì thăng quan; cưới hỏi như Hằng Nga về cung trăng, ba năm có con làm quan.",
    "心星造作大為凶，更遭刑訟獄囚中；傳逆官非田宅退，埋葬卒暴死相從。婚姻若是逢此日，子死兒亡淚滿胸；三年之內連遭禍，事事教君設始終。|Tâm tinh tạo tác đại vi hung, cánh tao hình tụng ngục tù trung; truyền nghịch quan phi điền trạch thoái, mai táng tốt bạo tử tương tòng. Hôn nhân nhược thị phùng thử nhật, tử tử nhi vong lệ mãn hung; tam niên chi nội liên tao họa, sự sự giáo quân thiết thủy chung.|Xây dựng rất xấu: kiện tụng, tù ngục, quan sự, mất nhà ruộng; chôn cất thì có người chết đột ngột. Cưới hỏi thì con cái mất, nước mắt đầy; ba năm liền gặp họa, việc gì cũng dở dang.",
    "尾星造作得天恩，富貴榮華福壽寧；招財進寶置田地，和合婚姻貴子孫。埋葬若能依此日，男清女正子孫興；開門放水招田地，代代公侯遠播名。|Vĩ tinh tạo tác đắc thiên ân, phú quý vinh hoa phúc thọ ninh; chiêu tài tiến bảo trí điền địa, hòa hợp hôn nhân quý tử tôn. Mai táng nhược năng y thử nhật, nam thanh nữ chính tử tôn hưng; khai môn phóng thủy chiêu điền địa, đại đại công hầu viễn bá danh.|Xây dựng được ơn trên, giàu sang thọ yên, thêm của mua ruộng; cưới hỏi hòa hợp, con cháu quý. Chôn cất thì con cháu hưng thịnh, trai lành gái chính; mở cửa tháo nước thì thêm ruộng, đời đời làm quan nổi danh.",
    "箕星造作主高強，歲歲年年大吉昌；埋葬修墳大吉利，田蠶牛馬遍山岡。開門放水招財谷，篋滿金銀谷滿倉；福蔭高官加祿位，六親豐祿足安康。|Cơ tinh tạo tác chủ cao cường, tuế tuế niên niên đại cát xương; mai táng tu phần đại cát lợi, điền tàm ngưu mã biến sơn cương. Khai môn phóng thủy chiêu tài cốc, khiếp mãn kim ngân cốc mãn thương; phúc ấm cao quan gia lộc vị, lục thân phong lộc túc an khang.|Xây dựng thì mạnh mẽ, năm nào cũng tốt; chôn cất, sửa mộ đại lợi, ruộng tằm trâu ngựa đầy. Mở cửa tháo nước thì tiền thóc đầy kho, quan lộc thêm, họ hàng sung túc.",
    "鬥星造作主招財，文武官員位鼎台；田宅錢財千萬進，墳瑩修築富貴來。開門放水招牛馬，旺財男女主和諧；遇此吉星來照護，時受福慶永無災。|Đẩu tinh tạo tác chủ chiêu tài, văn võ quan viên vị đỉnh thai; điền trạch tiền tài thiên vạn tiến, phần doanh tu trúc phú quý lai. Khai môn phóng thủy chiêu ngưu mã, vượng tài nam nữ chủ hòa hài; ngộ thử cát tinh lai chiếu hộ, thời thụ phúc khánh vĩnh vô tai.|Xây dựng thì chiêu tài, quan văn võ lên ngôi cao, nhà ruộng tiền của vào nhiều; sửa mộ thì giàu sang. Mở cửa tháo nước thêm trâu ngựa, vợ chồng hòa thuận; sao lành chiếu, hưởng phúc không tai họa.",
    "牛星造作主災危，九橫三災不可推；家宅不安人口退，田蠶不利主人衰。嫁娶婚姻皆自損，金銀財穀漸無之；若是開門並放水，牛豬羊馬亦傷悲。|Ngưu tinh tạo tác chủ tai nguy, cửu hoạnh tam tai bất khả suy; gia trạch bất an nhân khẩu thoái, điền tàm bất lợi chủ nhân suy. Giá thú hôn nhân giai tự tổn, kim ngân tài cốc tiệm vô chi; nhược thị khai môn tịnh phóng thủy, ngưu trư dương mã diệc thương bi.|Xây dựng gặp tai nguy không lường, nhà không yên, người hao, ruộng tằm kém, chủ nhà sa sút. Cưới hỏi tự hại mình, tiền của dần hết; mở cửa tháo nước thì gia súc hao.",
    "女星造作損婆娘，兄弟相嫌似虎狼；埋葬生災逢鬼怪，顛邪疾病更瘟癀。為事遭官財失散，瀉痢留連不可當：開門放水逢此日，全家散敗主離鄉。|Nữ tinh tạo tác tổn bà nương, huynh đệ tương hiềm tự hổ lang; mai táng sinh tai phùng quỷ quái, điên tà tật bệnh cánh ôn hoàng. Vi sự tao quan tài thất tán, tả lỵ lưu liên bất khả đương; khai môn phóng thủy phùng thử nhật, toàn gia tán bại chủ ly hương.|Xây dựng hại đàn bà, anh em ghét nhau như hổ sói; chôn cất sinh tai họa, bệnh điên, dịch bệnh. Làm việc gặp quan sự, mất của, bệnh tả lỵ kéo dài; mở cửa tháo nước thì cả nhà tan tác, bỏ quê.",
    "虛星造作生災殃，男女孤眠不一雙；內亂風聲無禮節，兒孫媳婦伴人床，開門放水招災禍，虎咬蛇傷及卒亡；三三五五連年病，家破人亡不可當。|Hư tinh tạo tác sinh tai ương, nam nữ cô miên bất nhất song; nội loạn phong thanh vô lễ tiết, nhi tôn tức phụ bạn nhân sàng, khai môn phóng thủy chiêu tai họa, hổ giảo xà thương cập tốt vong; tam tam ngũ ngũ liên niên bệnh, gia phá nhân vong bất khả đương.|Xây dựng sinh tai ương, vợ chồng lẻ loi, trong nhà lộn xộn mất nề nếp. Mở cửa tháo nước gặp tai họa, thú dữ rắn cắn, chết bất ngờ; bệnh tật nhiều năm, nhà tan người mất.",
    "危星不可造高堂，自吊遭刑見血光；三歲孩兒遭水厄，後生出外不還鄉。埋葬若還逢此日，周年百日臥高床；開門放水遭刑杖，三年五載亦悲傷。|Nguy tinh bất khả tạo cao đường, tự điếu tao hình kiến huyết quang; tam tuế hài nhi tao thủy ách, hậu sinh xuất ngoại bất hoàn hương. Mai táng nhược hoàn phùng thử nhật, chu niên bách nhật ngọa cao sàng; khai môn phóng thủy tao hình trượng, tam niên ngũ tải diệc bi thương.|Không nên xây nhà cao: gặp hình phạt, đổ máu, trẻ nhỏ gặp nạn nước, người trẻ đi xa không về. Chôn cất thì ốm liệt giường cả năm; mở cửa tháo nước bị đòn roi, nhiều năm buồn khổ.",
    "室星造作進田牛，兒孫代代近五侯；富貴榮華天上至，壽如彭祖八千秋。開門放水招財帛，和合婚姻生貴兒；埋葬若能依此日，門庭興旺福無休。|Thất tinh tạo tác tiến điền ngưu, nhi tôn đại đại cận ngũ hầu; phú quý vinh hoa thiên thượng chí, thọ như Bành Tổ bát thiên thu. Khai môn phóng thủy chiêu tài bạch, hòa hợp hôn nhân sinh quý nhi; mai táng nhược năng y thử nhật, môn đình hưng vượng phúc vô hưu.|Xây dựng thêm ruộng trâu, con cháu gần bậc công hầu, giàu sang, sống lâu như Bành Tổ. Mở cửa tháo nước thêm tiền lụa, cưới hỏi hòa hợp sinh con quý; chôn cất thì nhà hưng thịnh mãi.",
    "壁星造作進莊園，絲蠶大熟福滔天；奴婢自來人口進，開門放水出英賢。埋葬招財官品進，家中諸事樂滔然；婚姻吉利生貴子，早播名聲著祖鞭。|Bích tinh tạo tác tiến trang viên, ti tàm đại thục phúc thao thiên; nô tỳ tự lai nhân khẩu tiến, khai môn phóng thủy xuất anh hiền. Mai táng chiêu tài quan phẩm tiến, gia trung chư sự lạc thao nhiên; hôn nhân cát lợi sinh quý tử, tảo bá danh thanh trứ tổ tiên.|Xây dựng thêm trang trại, tằm tơ được mùa, phúc lớn, thêm người làm; mở cửa tháo nước sinh người tài. Chôn cất thêm của, thăng quan, việc nhà vui vẻ; cưới hỏi tốt, sinh con quý sớm nổi danh.",
    "奎星造作得禎祥，家下榮和大吉昌；若是埋葬陰卒死，當年定主兩三喪。看看軍令刑傷到，重重官事上瘟癀；開門放水招災禍，三年兩次損兒郎。|Khuê tinh tạo tác đắc trinh tường, gia hạ vinh hòa đại cát xương; nhược thị mai táng âm tốt tử, đương niên định chủ lưỡng tam tang. Khán khán quân lệnh hình thương đáo, trùng trùng quan sự thượng ôn hoàng; khai môn phóng thủy chiêu tai họa, tam niên lưỡng thứ tổn nhi lang.|Xây dựng được điềm lành, nhà cửa êm ấm. Nhưng chôn cất thì có người chết, trong năm hai ba đám tang; lại gặp hình phạt, quan sự, dịch bệnh; mở cửa tháo nước gặp tai họa, ba năm hai lần mất con trai.",
    "婁星豎柱起門庭，財旺家和事事興；外境錢財百日進，一家兄弟播聲名。婚姻進益生貴子，玉帛金銀箱滿盈；放水開門皆吉利，男榮女貴壽康寧。|Lâu tinh thụ trụ khởi môn đình, tài vượng gia hòa sự sự hưng; ngoại cảnh tiền tài bách nhật tiến, nhất gia huynh đệ bá thanh danh. Hôn nhân tiến ích sinh quý tử, ngọc bạch kim ngân tương mãn doanh; phóng thủy khai môn giai cát lợi, nam vinh nữ quý thọ khang ninh.|Dựng cột làm nhà thì của nhiều, nhà hòa, việc gì cũng thịnh; tiền của từ xa về, anh em nổi danh. Cưới hỏi thêm lợi, sinh con quý, vàng ngọc đầy rương; mở cửa tháo nước đều tốt, trai gái vẻ vang sống lâu.",
    "胃星造作事如何，富貴榮華喜氣多。埋葬進臨官祿位，三災九禍不逢他。婚姻遇此家富貴，夫婦齊眉永保和；從此門庭生吉慶，兒孫代代拜金坡。|Vị tinh tạo tác sự như hà, phú quý vinh hoa hỉ khí đa. Mai táng tiến lâm quan lộc vị, tam tai cửu họa bất phùng tha. Hôn nhân ngộ thử gia phú quý, phu phụ tề mi vĩnh bảo hòa; tòng thử môn đình sinh cát khánh, nhi tôn đại đại bái kim pha.|Xây dựng thì giàu sang, nhiều điều vui; chôn cất được thăng quan, tránh mọi tai họa. Cưới hỏi thì giàu có, vợ chồng tương kính hòa hợp; nhà cửa nhiều điều lành, con cháu đời đời làm quan.",
    "昴星造作進田牛，埋葬官災不得休；重喪二日三人死，賣盡田園不得留。開門放水招災禍，三歲孩兒白了頭；婚姻不可逢此日，死別生離實可愁。|Mão tinh tạo tác tiến điền ngưu, mai táng quan tai bất đắc hưu; trùng tang nhị nhật tam nhân tử, mại tận điền viên bất đắc lưu. Khai môn phóng thủy chiêu tai họa, tam tuế hài nhi bạch liễu đầu; hôn nhân bất khả phùng thử nhật, tử biệt sinh ly thực khả sầu.|Xây dựng thêm ruộng trâu, nhưng chôn cất thì quan sự không dứt, trùng tang, bán hết ruộng vườn. Mở cửa tháo nước gặp tai họa; không nên cưới hỏi vì sinh ly tử biệt.",
    "畢星造作主無光，買得田園有粟錢；埋葬此日添官職，田蠶大熟來豐年。開門放水多吉慶，闔家人口得安然；婚姻若能逢此日，生得孩兒福壽全。|Tất tinh tạo tác chủ vô quang, mãi đắc điền viên hữu túc tiền; mai táng thử nhật thiêm quan chức, điền tàm đại thục lai phong niên. Khai môn phóng thủy đa cát khánh, hạp gia nhân khẩu đắc an nhiên; hôn nhân nhược năng phùng thử nhật, sinh đắc hài nhi phúc thọ toàn.|Xây dựng mua được ruộng vườn, có thóc có tiền (câu đầu bản Vạn niên lịch chép 主光前, nghĩa là rạng rỡ); chôn cất thêm quan chức, ruộng tằm được mùa. Mở cửa tháo nước nhiều điều lành, cả nhà yên ổn; cưới hỏi sinh con phúc thọ.",
    "觜星造作有徒刑，三年必定主伶仃；埋葬卒死多由此，取定寅年便殺人。三喪不止皆由此，一人藥毒二人身；家門田地皆退敗，倉庫金銀化作塵。|Chủy tinh tạo tác hữu đồ hình, tam niên tất định chủ linh đinh; mai táng tốt tử đa do thử, thủ định Dần niên tiện sát nhân. Tam tang bất chỉ giai do thử, nhất nhân dược độc nhị nhân thân; gia môn điền địa giai thoái bại, thương khố kim ngân hóa tác trần.|Xây dựng bị tù tội, ba năm lênh đênh; chôn cất có người chết đột ngột, năm Dần càng hại. Tang liên tiếp, có người bị đầu độc; nhà cửa ruộng đất sa sút, vàng bạc trong kho hóa tro bụi.",
    "參星造作旺人家，文星照耀大光華；只因造作田財旺，埋葬招疾喪黃沙。開門放水加官職，房房子孫見田加；婚姻許定遭刑克，男女朝開暮落花。|Sâm tinh tạo tác vượng nhân gia, văn tinh chiếu diệu đại quang hoa; chỉ nhân tạo tác điền tài vượng, mai táng chiêu tật táng hoàng sa. Khai môn phóng thủy gia quan chức, phòng phòng tử tôn kiến điền gia; hôn nhân hứa định tao hình khắc, nam nữ triêu khai mộ lạc hoa.|Xây dựng thì nhà thịnh, sao văn chiếu sáng, ruộng của vượng; nhưng chôn cất thì sinh bệnh, có người mất. Mở cửa tháo nước thêm quan chức, các nhánh con cháu thêm ruộng; cưới hỏi thì xung khắc, như hoa sớm nở chiều tàn.",
    "井星造作旺蠶田，金榜題名第一先；埋葬須防驚卒死，忽癲瘋疾入黃泉。開門放水招財帛，牛馬豬羊旺莫言；寡婦田塘來入宅，兒孫興旺有餘錢。|Tỉnh tinh tạo tác vượng tàm điền, kim bảng đề danh đệ nhất tiên; mai táng tu phòng kinh tốt tử, hốt điên phong tật nhập hoàng tuyền. Khai môn phóng thủy chiêu tài bạch, ngưu mã trư dương vượng mạc ngôn; quả phụ điền đường lai nhập trạch, nhi tôn hưng vượng hữu dư tiền.|Xây dựng vượng tằm ruộng, thi đỗ đầu bảng; chôn cất phải đề phòng chết đột ngột, bệnh điên. Mở cửa tháo nước thêm tiền lụa, gia súc thịnh, ruộng ao về nhà, con cháu dư tiền.",
    "鬼星起造卒人亡，堂前不見主人郎。埋葬此日官祿至，兒孫代代近君王。開門放水須傷死，嫁娶夫妻不久長；修土築牆傷產女，手扶雙女淚汪汪。|Quỷ tinh khởi tạo tốt nhân vong, đường tiền bất kiến chủ nhân lang. Mai táng thử nhật quan lộc chí, nhi tôn đại đại cận quân vương. Khai môn phóng thủy tu thương tử, giá thú phu thê bất cửu trường; tu thổ trúc tường thương sản nữ, thủ phù song nữ lệ uông uông.|Xây nhà thì có người chết bất ngờ, trước nhà vắng chủ; riêng chôn cất ngày này lại được quan lộc, con cháu gần vua. Mở cửa tháo nước có người chết; cưới hỏi vợ chồng không lâu; đắp đất xây tường hại người đàn bà sinh nở.",
    "柳星造作主遭官，晝夜偷閒不暫安；埋葬瘟癀多疾病，田園退盡守孤寒。開門放水招聾瞎，腰陀背曲似弓彎；更有棒刑宜謹慎，婦人隨客走盤桓。|Liễu tinh tạo tác chủ tao quan, trú dạ thâu nhàn bất tạm an; mai táng ôn hoàng đa tật bệnh, điền viên thoái tận thủ cô hàn. Khai môn phóng thủy chiêu lung hạt, yêu đà bối khúc tự cung loan; cánh hữu bổng hình nghi cẩn thận, phụ nhân tùy khách tẩu bàn hoàn.|Xây dựng gặp quan sự, ngày đêm không yên; chôn cất sinh dịch bệnh, mất ruộng vườn, nghèo lạnh. Mở cửa tháo nước sinh tật điếc mù, gù lưng; nên giữ mình kẻo bị đòn roi, đàn bà theo người lạ.",
    "星宿日好造新房，進職加官近帝王；不可埋葬並放水，凶星臨位女人亡。生離死別無心戀，自要歸休別嫁郎；孔子九曲珠難度，放水開溝天命傷。|Tinh tú nhật hảo tạo tân phòng, tiến chức gia quan cận đế vương; bất khả mai táng tịnh phóng thủy, hung tinh lâm vị nữ nhân vong. Sinh ly tử biệt vô tâm luyến, tự yếu quy hưu biệt giá lang; Khổng Tử cửu khúc châu nan độ, phóng thủy khai câu thiên mệnh thương.|Ngày sao Tinh hợp làm nhà mới, thăng quan gần vua; nhưng không được chôn cất và tháo nước vì hại đàn bà trong nhà. Vợ chồng chia lìa, người vợ đi lấy chồng khác; tháo nước đào mương thì tổn thọ, khó như Khổng Tử xâu hạt châu chín khúc.",
    "張星日好造龍軒，年年便見進莊園；埋葬不久升官職，代代為官進帝前。開門放水招財帛，婚姻和合福綿綿；田蠶大利倉庫滿，百般利意自安然。|Trương tinh nhật hảo tạo long hiên, niên niên tiện kiến tiến trang viên; mai táng bất cửu thăng quan chức, đại đại vi quan tiến đế tiền. Khai môn phóng thủy chiêu tài bạch, hôn nhân hòa hợp phúc miên miên; điền tàm đại lợi thương khố mãn, bách ban lợi ý tự an nhiên.|Ngày sao Trương hợp làm nhà lớn, năm nào cũng thêm điền trang; chôn cất chẳng bao lâu thăng quan, đời đời làm quan. Mở cửa tháo nước thêm của, cưới hỏi hòa hợp phúc dài; ruộng tằm lợi lớn, kho đầy, mọi việc như ý.",
    "翼星不利架高堂，三年二載見瘟癀；埋葬若還逢此日，子孫必定走他鄉。婚姻此日不宜利，歸家定是不相當；開門放水家須破，少女貪花戀外郎。|Dực tinh bất lợi giá cao đường, tam niên nhị tải kiến ôn hoàng; mai táng nhược hoàn phùng thử nhật, tử tôn tất định tẩu tha hương. Hôn nhân thử nhật bất nghi lợi, quy gia định thị bất tương đương; khai môn phóng thủy gia tu phá, thiếu nữ tham hoa luyến ngoại lang.|Không lợi dựng nhà cao: hai ba năm có dịch bệnh; chôn cất thì con cháu phải bỏ đi xa. Cưới hỏi không hợp, về nhà không xứng đôi; mở cửa tháo nước thì nhà tan, con gái trăng hoa.",
    "軫星臨水造龍宮，代代為官受敕封；富貴榮華增福壽，庫滿倉盈自昌隆。埋葬文星來照助，宅合安寧不見凶；更有為官沽帝寵，婚姻龍子出龍宮。|Chẩn tinh lâm thủy tạo long cung, đại đại vi quan thụ sắc phong; phú quý vinh hoa tăng phúc thọ, khố mãn thương doanh tự xương long. Mai táng văn tinh lai chiếu trợ, trạch hợp an ninh bất kiến hung; cánh hữu vi quan cô đế sủng, hôn nhân long tử xuất long cung.|Xây dựng gần nước như dựng cung rồng, đời đời làm quan được phong; giàu sang thêm phúc thọ, kho đụn đầy. Chôn cất có sao văn giúp, nhà yên không gặp dữ; làm quan được vua tin, cưới hỏi sinh con quý.",
  ];
  const thoTu = (i) => { const s = THO_TU[i]; if (!s) return null; const [han, am, y] = s.split("|"); return { han, am, y }; };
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

  /* Mẫu thương (母倉) theo Hiệp kỷ biện phương thư (協紀辨方書, quyển 5) và Tuyển trạch yếu lược (選擇要略), hai bản khớp:
     xuân Hợi Tý, hạ Dần Mão, thu Thìn Tuất Sửu Mùi, đông Thân Dậu; trong 18 ngày thổ vượng trước bốn lập (quyển 1) thì dùng Tỵ Ngọ.
     Mùa tính theo tiết khí (từ Lập xuân, Lập hạ, Lập thu, Lập đông). Chỉ để tham khảo, không cộng vào điểm ngày. */
  const MAU_THUONG = [[11, 0], [2, 3], [4, 10, 1, 7], [8, 9]];
  const muaTiet = (jd) => Math.floor(((TIET_KHI.indexOf(tietKhi(jd)) - 21 + 24) % 24) / 6); // 0 xuân … 3 đông
  const thoVuong = (jd) => muaTiet(jd + 18) !== muaTiet(jd); // một trong bốn lập rơi vào 18 ngày tới
  // Tứ tướng (四相, theo can ngày) và Thời đức (時徳, theo chi ngày): cùng quyển 5 và cùng bảng 選擇要略; mùa tính như trên.
  const TU_TUONG = [[2, 3], [4, 5], [8, 9], [0, 1]];
  const THOI_DUC = [6, 4, 0, 2];
  function catKhac(jd, day) {
    const ds = [];
    const tv = thoVuong(jd), mua = muaTiet(jd);
    const chi = tv ? [5, 6] : MAU_THUONG[mua];
    if (chi.includes(day.chi)) ds.push({ ten: "Mẫu thương", y: `Tốt cho chăn nuôi, trồng trọt${tv ? " (đang trong 18 ngày thổ vượng)" : ""}.` });
    if (TU_TUONG[mua].includes(day.can)) ds.push({ ten: "Tứ tướng", y: "Tốt cho xây sửa, động thổ, dời nhà, đi xa, trồng trọt, chăn nuôi." });
    if (THOI_DUC[mua] === day.chi) ds.push({ ten: "Thời đức", y: "Tốt cho nhậm chức, mừng thưởng, tiệc tùng." });
    return ds;
  }

  /* Bảo, Nghĩa, Chế, Chuyên, Phạt nhật: chia 60 ngày theo quan hệ ngũ hành giữa can và chi ngày.
     Danh sách lấy nguyên từ 欽定協紀辨方書 (quyển 9) và 選擇要略; hai bản khớp (tests/fixtures/bao-nghia-che-chuyen-phat-nguon.txt).
     Chỉ để tham khảo, không cộng vào điểm ngày. */
  const LOAI_NGAY = [
    ["Bảo nhật", "Can sinh chi; sách ghi hợp việc chủ động, ra quân.", "Đinh Sửu, Bính Tuất, Giáp Ngọ, Canh Tý, Nhâm Dần, Quý Mão, Ất Tỵ, Đinh Mùi, Mậu Thân, Kỷ Dậu, Tân Hợi, Bính Thìn"],
    ["Nghĩa nhật", "Chi sinh can.", "Giáp Tý, Bính Dần, Đinh Mão, Kỷ Tỵ, Tân Mùi, Nhâm Thân, Quý Dậu, Ất Hợi, Canh Thìn, Tân Sửu, Canh Tuất, Mậu Ngọ"],
    ["Chế nhật", "Can khắc chi; sách ghi hợp việc ra quân, bắt trộm, tìm người bỏ trốn.", "Ất Sửu, Giáp Tuất, Nhâm Ngọ, Mậu Tý, Quý Tỵ, Giáp Thìn, Canh Dần, Tân Mão, Ất Mùi, Bính Thân, Đinh Dậu, Kỷ Hợi"],
    ["Chuyên nhật", "Can chi cùng hành (còn gọi Hòa nhật); sách ghi hợp việc hòa giải.", "Mậu Thìn, Kỷ Sửu, Mậu Tuất, Bính Ngọ, Nhâm Tý, Giáp Dần, Ất Mão, Đinh Tỵ, Kỷ Mùi, Canh Thân, Tân Dậu, Quý Hợi"],
    ["Phạt nhật", "Chi khắc can.", "Canh Ngọ, Bính Tý, Mậu Dần, Kỷ Mão, Tân Tỵ, Quý Mùi, Giáp Thân, Ất Dậu, Đinh Hợi, Nhâm Thìn, Quý Sửu, Nhâm Tuất"],
  ].map(([ten, y, ds]) => ({ ten, y, ngay: new Set(ds.split(", ")) }));
  function loaiNgay(day) {
    const t = `${CAN[day.can]} ${CHI[day.chi]}`;
    const l = LOAI_NGAY.find((x) => x.ngay.has(t));
    return l ? { ten: l.ten, y: l.y } : null;
  }

  /* ---------- Phân tích một ngày ---------- */
  // Ngày kỵ khác theo Ngọc Hạp Ký (玉匣記, bản Wikisource), chỉ lấy mục có nguồn thứ hai khớp:
  // Thập ác (vô lộc) và Thượng sóc khớp Hiệp kỷ biện phương thư (協紀辨方書, quyển 9); Tứ ly, Tứ tuyệt khớp cùng quyển;
  // Phục đoạn khớp Tuyển trạch kỷ yếu (選擇紀要); Tứ bất tường (ngày âm 4, 7, 16, 19, 28) khớp Luyện binh thực kỷ (練兵實紀)
  // và Tân quan đáo nhậm nghi chú (新官到任儀註). Chỉ để tham khảo, không cộng vào điểm ngày.
  const THAP_AC = [[0, 4], [1, 5], [2, 8], [3, 11], [4, 10], [5, 1], [6, 4], [7, 5], [8, 8], [9, 11]]; // [can, chi] ngày
  const PHUC_DOAN = [10, 7, 12, 9, 6, 3, 0, 25, 22, 19, 16, 13]; // chi ngày Tý..Hợi → chỉ số sao (Hư, Đẩu, Thất, Nữ, Cơ, Phòng, Giác, Trương, Quỷ, Chủy, Vị, Bích)
  const THUONG_SOC = [[9, 11], [5, 5], [1, 11], [7, 5], [3, 11], [9, 5], [5, 11], [1, 5], [7, 11], [3, 5]]; // can năm Giáp..Quý → [can, chi] ngày
  const TU_LY = ["Xuân phân", "Hạ chí", "Thu phân", "Đông chí"];
  const TU_TUYET = ["Lập xuân", "Lập hạ", "Lập thu", "Lập đông"];
  const TU_BAT_TUONG = [4, 7, 16, 19, 28]; // ngày âm lịch
  // Cửu thổ quỷ: 9 ngày theo 玉匣記 (mục 九土鬼日), khớp 選擇要略; tests/fixtures/cuu-tho-quy-bat-chuyen-nguon.txt.
  const CUU_THO_QUY = [[1, 9], [9, 5], [0, 6], [7, 1], [8, 2], [5, 9], [6, 10], [3, 5], [4, 6]]; // [can, chi] ngày
  function kyNgocHap(jd, day, year, lunar) {
    const ds = [];
    if (lunar && TU_BAT_TUONG.includes(lunar.day)) ds.push({ ten: "Tứ bất tường", y: "Kỵ nhậm chức, nhận việc mới." });
    if (CUU_THO_QUY.some(([c, h]) => c === day.can && h === day.chi)) ds.push({ ten: "Cửu thổ quỷ", y: "Kỵ nhậm chức, đi xa, xây dựng, động thổ, giao dịch; gặp sao tốt cùng ngày thì sách ghi không kỵ." });
    if (THAP_AC.some(([c, h]) => c === day.can && h === day.chi)) ds.push({ ten: "Thập ác đại bại (vô lộc)", y: "Ngày can không có lộc; sách ghi kỵ mọi việc." });
    if (PHUC_DOAN[day.chi] === tuIndex(jd)) ds.push({ ten: "Phục đoạn", y: "Nên cai sữa cho trẻ, bịt hang chuột, trừ mối; việc khác nên tránh." });
    const ts = THUONG_SOC[year.can];
    if (ts && ts[0] === day.can && ts[1] === day.chi) ds.push({ ten: "Thượng sóc", y: "Kỵ yến tiệc, vui chơi." });
    const mai = tietKhi(jd + 1);
    if (mai !== tietKhi(jd)) {
      if (TU_LY.includes(mai)) ds.push({ ten: "Tứ ly", y: `Trước ngày ${mai} một ngày; kỵ xuất hành, nhậm chức, cưới hỏi, nhận người, dời nhà.` });
      if (TU_TUYET.includes(mai)) ds.push({ ten: "Tứ tuyệt", y: `Trước ngày ${mai} một ngày; kỵ xuất hành, nhậm chức, cưới hỏi, nhận người, dời nhà.` });
    }
    return ds;
  }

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
      sao: { ten: tu[0], day: `${tu[0]} ${tu[1]}`, cat: tu[2] > 0, tho: thoTu(tuIndex(jd)) },
      ky,
      kyKhac: kyNgocHap(jd, day, year, lunar),
      catKhac: catKhac(jd, day),
      loaiNgay: loaiNgay(day),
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
    VERSION, CAN, CHI, TRUC, MUC_DICH, THO_TU, thoTu, kyNgocHap, catKhac, thoVuong, loaiNgay,
    jdFromDate, jdToDate, solarToLunar, amLichLucSinh, lunarToSolar, lunarMonthLength,
    canChiDay, canChiMonth, canChiYear, canChiName: name,
    gioHoangDao, gioHienTai, icsNgay, analyzeDay, scanRange, tietKhi,
    kinhDoMatTroi: (jd) => kinhDoTietKhi(jd + 0.5 - TZ / 24),
    namLapXuan, huongXuatHanh, cungMenh, BAT_TRACH,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LichNgayTot = api;
})(typeof window !== "undefined" ? window : globalThis);
