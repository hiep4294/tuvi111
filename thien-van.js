/* Thiên văn: vị trí thật của mặt trời, mặt trăng, năm hành tinh và các sao; không đụng tới trang.
 * - Mặt trời: Meeus chương 25. Mặt trăng: các số hạng lớn của Meeus chương 47. Hành tinh: bảng phần tử quỹ đạo của JPL (Standish).
 * - Đã đối chiếu với thư viện astronomy-engine cho 1600–2600: mặt trời lệch không quá 0,02°, mặt trăng 0,05°, hành tinh 0,4° (tests/thien-van.test.mjs giữ một phần số đối chiếu).
 * - Hệ tọa độ: xích đạo của ngày đang xem (đã tính tuế sai). Phương vị tính từ Bắc thật, theo chiều kim đồng hồ.
 * - Thời điểm là số ms theo UTC, như Date.getTime(). */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const RAD = Math.PI / 180, { sin, cos, tan, asin, atan2, sqrt, floor, abs } = Math;
  const v360 = (d) => ((d % 360) + 360) % 360;
  const lech = (a, b) => { const d = v360(a - b); return d > 180 ? d - 360 : d; };
  const jd = (ms) => ms / 86400000 + 2440587.5;
  // Chênh giữa giờ đều (TT) và giờ UTC, giây.
  const DT = [[1600, 120], [1700, 9], [1800, 14], [1900, -3], [1920, 21], [1950, 29], [1970, 40], [1990, 57], [2005, 65], [2020, 69], [2050, 93], [2100, 203], [2600, 1900]];
  function deltaT(nam) {
    for (let i = 1; i < DT.length; i++) if (nam <= DT[i][0]) { const [a, x] = DT[i - 1], [b, y] = DT[i]; return x + (y - x) * Math.max(0, nam - a) / (b - a); }
    return DT[DT.length - 1][1];
  }
  const theKy = (ms) => { const j = jd(ms); return (j + deltaT(2000 + (j - 2451545) / 365.25) / 86400 - 2451545) / 36525; };
  const nghieng = (T) => 23.4392911 - 0.0130042 * T - 1.6e-7 * T * T; // độ nghiêng của trục Trái Đất

  /* ---------- Đổi hệ tọa độ ---------- */
  const vec = (ra, dec) => [cos(dec * RAD) * cos(ra * RAD), cos(dec * RAD) * sin(ra * RAD), sin(dec * RAD)];
  const nhan = (m, v) => [m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2], m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2], m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2]];
  const gocCua = ([x, y, z]) => ({ ra: v360(atan2(y, x) / RAD), dec: atan2(z, sqrt(x * x + y * y)) / RAD });
  /** Hoàng đạo (kinh độ, vĩ độ) sang vectơ xích đạo. */
  function tuHoangDao(kinh, vi, e) {
    const [x, y, z] = vec(kinh, vi), c = cos(e * RAD), s = sin(e * RAD);
    return [x, y * c - z * s, y * s + z * c];
  }
  function kinhHoangDao([x, y, z], e) {
    const c = cos(e * RAD), s = sin(e * RAD);
    return { kinh: v360(atan2(y * c + z * s, x) / RAD), vi: asin(Math.max(-1, Math.min(1, z * c - y * s))) / RAD };
  }
  /** Ma trận tuế sai: xích đạo J2000 sang xích đạo của ngày. */
  function tueSai(T) {
    const g = (a, b, c) => (a * T + b * T * T + c * T * T * T) / 3600 * RAD;
    const ze = g(2306.2181, 0.30188, 0.017998), z = g(2306.2181, 1.09468, 0.018203), th = g(2004.3109, -0.42665, -0.041833);
    const [cz, sz, ce, se, ct, st] = [cos(z), sin(z), cos(ze), sin(ze), cos(th), sin(th)];
    return [[ce * ct * cz - se * sz, -se * ct * cz - ce * sz, -st * cz], [ce * ct * sz + se * cz, -se * ct * sz + ce * cz, -st * sz], [ce * st, -se * st, ct]];
  }
  /** Giờ sao địa phương, độ. */
  function gioSao(ms, kinhDo) {
    const d = jd(ms) - 2451545, T = d / 36525;
    return v360(280.46061837 + 360.98564736629 * d + 0.000387933 * T * T + kinhDo);
  }
  /** Ma trận đổi vectơ xích đạo sang chân trời: x Đông, y Bắc, z thiên đỉnh. */
  function maTranChanTroi(ms, viDo, kinhDo) {
    const t = gioSao(ms, kinhDo) * RAD, p = viDo * RAD;
    return [[-sin(t), cos(t), 0], [-sin(p) * cos(t), -sin(p) * sin(t), cos(p)], [cos(p) * cos(t), cos(p) * sin(t), sin(p)]];
  }
  const huongCao = ([x, y, z]) => ({ huong: v360(atan2(x, y) / RAD), cao: asin(Math.max(-1, Math.min(1, z))) / RAD });

  /* ---------- Mặt trời, mặt trăng ---------- */
  function matTroi(ms) {
    const T = theKy(ms), L = 280.46646 + 36000.76983 * T + 0.0003032 * T * T, M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * RAD;
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
    const e = 0.016708634 - 0.000042037 * T, om = (125.04 - 1934.136 * T) * RAD;
    const kinh = v360(L + C - 0.00569 - 0.00478 * sin(om)), ng = nghieng(T) + 0.00256 * cos(om), v = tuHoangDao(kinh, 0, ng);
    return { kinh, vi: 0, cuLy: 1.000001018 * (1 - e * e) / (1 + e * cos(M + C * RAD)), v, ...gocCua(v) };
  }
  // [D, M, M', F, kinh độ (1e-6 độ), cự ly (mét)]
  const TRANG_KINH = [[0, 0, 1, 0, 6288774, -20905355], [2, 0, -1, 0, 1274027, -3699111], [2, 0, 0, 0, 658314, -2955968], [0, 0, 2, 0, 213618, -569925], [0, 1, 0, 0, -185116, 48888], [0, 0, 0, 2, -114332, -3149],
    [2, 0, -2, 0, 58793, 246158], [2, -1, -1, 0, 57066, -152138], [2, 0, 1, 0, 53322, -170733], [2, -1, 0, 0, 45758, -204586], [0, 1, -1, 0, -40923, -129620], [1, 0, 0, 0, -34720, 108743], [0, 1, 1, 0, -30383, 104755],
    [2, 0, 0, -2, 15327, 10321], [0, 0, 1, 2, -12528, 0], [0, 0, 1, -2, 10980, 79661], [4, 0, -1, 0, 10675, -34782], [0, 0, 3, 0, 10034, -23210], [4, 0, -2, 0, 8548, -21636], [2, 1, -1, 0, -7888, 24208], [2, 1, 0, 0, -6766, 30824],
    [1, 0, -1, 0, -5163, -8379], [1, 1, 0, 0, 4987, -16675], [2, -1, 1, 0, 4036, -12831], [2, 0, 2, 0, 3994, -10445], [4, 0, 0, 0, 3861, -11650], [2, 0, -3, 0, 3665, 14403]];
  const TRANG_VI = [[0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237], [2, 0, -1, 1, 55413], [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198], [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822], [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324], [2, 0, 1, 1, 4200]];
  function matTrang(ms) {
    const T = theKy(ms), L = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T, D = (297.8501921 + 445267.1114034 * T - 0.0018819 * T * T) * RAD;
    const M = (357.5291092 + 35999.0502909 * T) * RAD, N = (134.9633964 + 477198.8675055 * T + 0.0087414 * T * T) * RAD, F = (93.272095 + 483202.0175233 * T - 0.0036539 * T * T) * RAD;
    const E = 1 - 0.002516 * T, he = (m) => (m ? E : 1);
    let kinh = L, vi = 0, cu = 385000560;
    for (const [d, m, n, f, a, b] of TRANG_KINH) { const g = d * D + m * M + n * N + f * F; kinh += a * 1e-6 * he(m) * sin(g); cu += b * he(m) * cos(g); }
    for (const [d, m, n, f, a] of TRANG_VI) vi += a * 1e-6 * he(m) * sin(d * D + m * M + n * N + f * F);
    const v = tuHoangDao(kinh, vi, nghieng(T));
    return { kinh: v360(kinh), vi, cuLy: cu / 1000, v, ...gocCua(v) }; // km
  }
  const TEN_PHA = ["Trăng non (sóc)", "Lưỡi liềm đầu tháng", "Thượng huyền", "Trăng khuyết đầu tháng", "Trăng tròn (vọng)", "Trăng khuyết cuối tháng", "Hạ huyền", "Lưỡi liềm cuối tháng"];
  /** goc: trăng cách mặt trời bao nhiêu độ về phía đông (0 sóc, 180 vọng); sang: phần đĩa trăng được chiếu sáng. */
  function phaTrang(ms) {
    const s = matTroi(ms), t = matTrang(ms), goc = v360(t.kinh - s.kinh);
    const moc = [[7, 0], [83, 1], [97, 2], [173, 3], [187, 4], [263, 5], [277, 6], [353, 7], [361, 0]].find(([d]) => goc < d)[1];
    const cach = Math.acos(Math.max(-1, Math.min(1, cos(t.vi * RAD) * cos(goc * RAD))));
    return { goc, sang: (1 - cos(cach)) / 2, tuoi: goc / 360 * 29.530588, ten: TEN_PHA[moc], moc };
  }

  /* ---------- Năm hành tinh ---------- */
  // a, e, i, L, ϖ, Ω và tốc độ đổi mỗi thế kỷ. Nguồn: JPL, Approximate Positions of the Planets, bảng 1.
  const QUY_DAO = {
    thuy: [[0.38709927, 0.20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593], [3.7e-7, 1.906e-5, -0.00594749, 149472.67411175, 0.16047689, -0.12534081]],
    kim: [[0.72333566, 0.00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255], [3.9e-6, -4.107e-5, -0.0007889, 58517.81538729, 0.00268329, -0.27769418]],
    dat: [[1.00000261, 0.01671123, -1.531e-5, 100.46457166, 102.93768193, 0], [5.62e-6, -4.392e-5, -0.01294668, 35999.37244981, 0.32327364, 0]],
    hoa: [[1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891], [1.847e-5, 7.882e-5, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]],
    moc: [[5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909], [-1.1607e-4, -1.3253e-4, -0.00183714, 3034.74612775, 0.21252668, 0.20469106]],
    tho: [[9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448], [-0.0012506, -5.0991e-4, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]],
  };
  // Mộc và Thổ kéo nhau nên ngoài khoảng 1850–2050 phải dùng bảng 2 của JPL: có thêm b, c, s, f trong góc cận điểm.
  const DAI_HAN = {
    moc: [[5.20248019, 0.0485359, 1.29861416, 34.33479152, 14.27495244, 100.29282654], [-2.864e-5, 1.8026e-4, -0.00322699, 3034.90371757, 0.18199196, 0.13024619], [-1.2452e-4, 0.0606406, -0.35635438, 38.35125]],
    tho: [[9.54149883, 0.05550825, 2.49424102, 50.07571329, 92.86136063, 113.63998702], [-3.065e-5, -3.2044e-4, 0.00451969, 1222.11494724, 0.54179478, -0.25015002], [2.5899e-4, -0.13434469, 0.87320147, 38.35125]],
  };
  const HANH_TINH = [["thuy", "Sao Thủy", "Thủy", "Thần Tinh", 0.24], ["kim", "Sao Kim", "Kim", "Thái Bạch", 0.62], ["hoa", "Sao Hỏa", "Hỏa", "Huỳnh Hoặc", 1.88], ["moc", "Sao Mộc", "Mộc", "Tuế Tinh", 11.86], ["tho", "Sao Thổ", "Thổ", "Trấn Tinh", 29.46]]
    .map(([ma, ten, hanh, tenCo, chuKy]) => ({ ma, ten, hanh, tenCo, chuKy }));
  function kepler(M, e) {
    let E = M + e * sin(M);
    for (let k = 0; k < 8; k++) { const d = (E - e * sin(E) - M) / (1 - e * cos(E)); E -= d; if (abs(d) < 1e-9) break; }
    return E;
  }
  function phanTu(ma, T) {
    const dai = DAI_HAN[ma] && (T < -1.5 || T > 0.5) ? DAI_HAN[ma] : null, [goc, doi] = dai || QUY_DAO[ma], p = goc.map((x, i) => x + doi[i] * T);
    if (dai) { const [b, c, s, f] = dai[2]; p[3] += b * T * T + c * cos(f * T * RAD) + s * sin(f * T * RAD); }
    return p;
  }
  function diemQuyDao([a, e, i, , w, o], E) {
    const x = a * (cos(E) - e), y = a * sqrt(1 - e * e) * sin(E), p = (w - o) * RAD, q = o * RAD, n = i * RAD;
    return [(cos(p) * cos(q) - sin(p) * sin(q) * cos(n)) * x + (-sin(p) * cos(q) - cos(p) * sin(q) * cos(n)) * y,
      (cos(p) * sin(q) + sin(p) * cos(q) * cos(n)) * x + (-sin(p) * sin(q) + cos(p) * cos(q) * cos(n)) * y, sin(p) * sin(n) * x + cos(p) * sin(n) * y];
  }
  /** Vị trí quanh mặt trời, hoàng đạo J2000, đơn vị thiên văn. */
  function quanhMatTroi(ma, T) {
    const p = phanTu(ma, T);
    return diemQuyDao(p, kepler(((p[3] - p[4]) % 360) * RAD, p[1]));
  }
  /** Các điểm trên quỹ đạo, để vẽ. */
  const duongQuyDao = (ma, T, n = 90) => { const p = phanTu(ma, T); return Array.from({ length: n + 1 }, (_, k) => diemQuyDao(p, k / n * 2 * Math.PI)); };
  function hanhTinh(ma, ms) {
    const T = theKy(ms), d = quanhMatTroi("dat", T);
    let h = quanhMatTroi(ma, T), r = [0, 1, 2].map((k) => h[k] - d[k]), xa = Math.hypot(...r);
    h = quanhMatTroi(ma, T - xa * 0.0057755 / 36525); // ánh sáng đi mất một lúc mới tới nơi
    r = [0, 1, 2].map((k) => h[k] - d[k]); xa = Math.hypot(...r);
    const c = cos(23.43928 * RAD), s = sin(23.43928 * RAD), v0 = [r[0] / xa, (r[1] * c - r[2] * s) / xa, (r[1] * s + r[2] * c) / xa], v = nhan(tueSai(T), v0);
    return { ...kinhHoangDao(v, nghieng(T)), cuLy: xa, v, ...gocCua(v) };
  }

  /* ---------- Nhìn từ một nơi ---------- */
  /** Hướng (từ Bắc thật) và độ cao nhìn từ mặt đất. Mặt trăng ở gần nên phải trừ thị sai. */
  function nhinTu(vat, ms, viDo, kinhDo) {
    const h = huongCao(nhan(maTranChanTroi(ms, viDo, kinhDo), vat.v));
    if (vat.cuLy > 1000) h.cao -= asin(6378.14 / vat.cuLy) / RAD * cos(h.cao * RAD);
    return h;
  }
  const MOC_LAN = { matTroi: -0.833, matTrang: -0.583, khac: -0.567 }; // khúc xạ, cộng bán kính đĩa của mặt trời và mặt trăng
  /** Giờ mọc, qua đỉnh, lặn trong 24 giờ kể từ `tu` (ms UTC). Không mọc hoặc không lặn thì là null. */
  function mocLan(tinh, tu, viDo, kinhDo, nguong) {
    const cao = (t) => nhinTu(tinh(t), t, viDo, kinhDo).cao - nguong, BUOC = 600000;
    const kq = { moc: null, lan: null, dinh: null, caoNhat: -Infinity };
    let truoc = cao(tu);
    for (let t = tu; t < tu + 86400000; t += BUOC) {
      const sau = cao(t + BUOC);
      if (truoc + nguong > kq.caoNhat) { kq.caoNhat = truoc + nguong; kq.dinh = t; }
      if (truoc < 0 !== sau < 0) {
        let a = t, b = t + BUOC;
        for (let k = 0; k < 14; k++) { const g = (a + b) / 2; if (cao(g) < 0 === truoc < 0) a = g; else b = g; }
        const ten = truoc < 0 ? "moc" : "lan";
        if (kq[ten] === null) kq[ten] = (a + b) / 2;
      }
      truoc = sau;
    }
    return kq;
  }
  /** Phương trình thời gian, phút: giờ mặt trời thật trừ giờ mặt trời trung bình. */
  function phuongTrinhTG(ms) {
    const T = theKy(ms), L = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    return lech(L - 0.0057183, matTroi(ms).ra) * 4;
  }
  /** Giờ mặt trời thật ở kinh độ `kinhDo`, tính bằng phút từ nửa đêm. */
  const gioMatTroiThat = (ms, kinhDo) => { const p = ((ms / 60000) % 1440) + kinhDo * 4 + phuongTrinhTG(ms); return ((p % 1440) + 1440) % 1440; };

  /* ---------- Tiết khí, mười hai cung ---------- */
  const TIET = ["Xuân phân", "Thanh minh", "Cốc vũ", "Lập hạ", "Tiểu mãn", "Mang chủng", "Hạ chí", "Tiểu thử", "Đại thử", "Lập thu", "Xử thử", "Bạch lộ", "Thu phân", "Hàn lộ", "Sương giáng", "Lập đông", "Tiểu tuyết", "Đại tuyết", "Đông chí", "Tiểu hàn", "Đại hàn", "Lập xuân", "Vũ thủy", "Kinh trập"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const tiet = (kinh) => TIET[floor(v360(kinh) / 15)];
  /** Chi của tháng tiết khí: Lập xuân (315°) mở đầu tháng Dần. */
  const chiThang = (kinh) => CHI[(floor(v360(kinh - 315) / 30) + 2) % 12];

  /* ---------- Từ thiên ở Việt Nam ---------- */
  /** Bắc từ lệch khỏi Bắc thật bao nhiêu độ (âm là lệch về tây). Khớp từ mô hình WMM2025, dùng cho 2025–2030, sai dưới 0,02° so với mô hình. */
  function tuThien(viDo, kinhDo, nam) {
    const x = (viDo - 16) / 8, y = (kinhDo - 106) / 4, t = Math.max(2020, Math.min(2032, nam)) - 2027.5, h = TU_THIEN;
    const m = [1, x, y, x * x, x * y, y * y, x * x * x, x * x * y];
    return m.reduce((s, c, i) => s + c * (h[i] + h[i + 8] * t), 0);
  }
  const TU_THIEN = [-1.16965, -0.90986, -0.3865, -0.02313, -0.2597, -0.07474, 0.01296, -0.02439, 0.01614, -0.0068, -0.01053, -0.0017, 0.00161, -0.00151, -0.00023, -0.0001];

  /* ---------- Nơi xem ---------- */
  // Tỉnh lỵ của 63 tỉnh, thành cũ: vĩ độ Bắc, kinh độ Đông, làm tròn 0,01–0,05°.
  const NOI = [
    ["An Giang", 10.39, 105.44], ["Bà Rịa - Vũng Tàu", 10.35, 107.08], ["Bạc Liêu", 9.29, 105.72], ["Bắc Giang", 21.27, 106.19], ["Bắc Kạn", 22.15, 105.83], ["Bắc Ninh", 21.19, 106.07], ["Bến Tre", 10.24, 106.38],
    ["Bình Dương", 10.98, 106.65], ["Bình Định", 13.77, 109.22], ["Bình Phước", 11.53, 106.89], ["Bình Thuận", 10.93, 108.1], ["Cà Mau", 9.18, 105.15], ["Cao Bằng", 22.67, 106.26], ["Cần Thơ", 10.03, 105.78],
    ["Đà Nẵng", 16.07, 108.22], ["Đắk Lắk", 12.67, 108.04], ["Đắk Nông", 12, 107.69], ["Điện Biên", 21.39, 103.02], ["Đồng Nai", 10.95, 106.82], ["Đồng Tháp", 10.46, 105.63], ["Gia Lai", 13.98, 108],
    ["Hà Giang", 22.82, 104.98], ["Hà Nam", 20.54, 105.91], ["Hà Nội", 21.03, 105.85], ["Hà Tĩnh", 18.34, 105.91], ["Hải Dương", 20.94, 106.33], ["Hải Phòng", 20.86, 106.68], ["Hậu Giang", 9.78, 105.47],
    ["Hòa Bình", 20.81, 105.34], ["Hưng Yên", 20.65, 106.06], ["Khánh Hòa", 12.24, 109.19], ["Kiên Giang", 10.01, 105.08], ["Kon Tum", 14.35, 108], ["Lai Châu", 22.4, 103.46], ["Lạng Sơn", 21.85, 106.76],
    ["Lào Cai", 22.49, 103.97], ["Lâm Đồng", 11.94, 108.44], ["Long An", 10.54, 106.41], ["Nam Định", 20.43, 106.18], ["Nghệ An", 18.67, 105.69], ["Ninh Bình", 20.25, 105.97], ["Ninh Thuận", 11.57, 108.99],
    ["Phú Thọ", 21.32, 105.4], ["Phú Yên", 13.09, 109.3], ["Quảng Bình", 17.47, 106.62], ["Quảng Nam", 15.57, 108.47], ["Quảng Ngãi", 15.12, 108.8], ["Quảng Ninh", 20.95, 107.08], ["Quảng Trị", 16.82, 107.1],
    ["Sóc Trăng", 9.6, 105.97], ["Sơn La", 21.33, 103.9], ["Tây Ninh", 11.31, 106.1], ["Thái Bình", 20.45, 106.34], ["Thái Nguyên", 21.59, 105.85], ["Thanh Hóa", 19.81, 105.78], ["Thừa Thiên Huế", 16.46, 107.59],
    ["Tiền Giang", 10.36, 106.36], ["TP Hồ Chí Minh", 10.78, 106.7], ["Trà Vinh", 9.93, 106.34], ["Tuyên Quang", 21.82, 105.21], ["Vĩnh Long", 10.25, 105.97], ["Vĩnh Phúc", 21.31, 105.6], ["Yên Bái", 21.7, 104.87],
  ].map(([ten, vi, kinh]) => ({ ten, vi, kinh }));
  const noi = (ten) => NOI.find((x) => x.ten === ten) || NOI.find((x) => x.ten === "Hà Nội");

  const api = {
    VERSION, v360, lech, jd, theKy, nghieng, vec, nhan, gocCua, tuHoangDao, kinhHoangDao, tueSai, gioSao, maTranChanTroi, huongCao, matTroi, matTrang, phaTrang, TEN_PHA,
    HANH_TINH, hanhTinh, quanhMatTroi, duongQuyDao, nhinTu, mocLan, MOC_LAN, phuongTrinhTG, gioMatTroiThat, TIET, CHI, tiet, chiThang, tuThien, NOI, noi,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ThienVan = api;
})(typeof window !== "undefined" ? window : globalThis);
