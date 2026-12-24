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
