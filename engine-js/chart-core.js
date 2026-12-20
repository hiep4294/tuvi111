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
