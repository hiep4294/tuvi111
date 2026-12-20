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
      ten_god: hs === dayStem ? "Nhật chủ" : tenGod(dayStem, hs) }));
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
      hidden.forEach((hs, i) => { const n = hs === dayStem ? "Nhật chủ" : tenGod(dayStem, hs); r.set(n, (r.get(n) ?? 0.0) + w[i]); });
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
