/* Giờ mặt trời thật theo nơi sinh (tùy chọn, mặc định tắt).
 * Giờ đồng hồ Việt Nam theo múi UTC+7, tức kinh tuyến 105° Đông. Giờ mặt trời thật = giờ đồng hồ
 *   + 4 phút cho mỗi độ kinh lệch khỏi 105° + phương trình thời gian (mặt trời đi nhanh chậm theo mùa, từ −14 đến +16 phút).
 * Kinh độ lấy theo tỉnh lỵ của 63 tỉnh, thành cũ (trước khi sáp nhập năm 2025), làm tròn 0,1°.
 * Múi giờ cũ: đồng hồ Việt Nam từng chạy theo UTC+8, UTC+9 (1943–1975, tùy vùng). Khi bật, giờ đồng hồ được trừ phần chênh
 * so với UTC+7 trước khi tính. Mốc chuyển miền Nam theo cơ sở dữ liệu múi giờ IANA (Asia/Ho_Chi_Minh); miền Bắc giống miền Nam tới
 * 1/7/1955, sau đó giữ UTC+7. Tỉnh từ Quảng Trị trở vào tính là miền Nam (vĩ tuyến 17). Trước 1911 đồng hồ theo giờ địa phương: không tính. */
(function (root) {
  "use strict";
  const VERSION = "1.2.0";
  const TINH = [
    ["An Giang", 105.4], ["Bà Rịa - Vũng Tàu", 107.1], ["Bạc Liêu", 105.7], ["Bắc Giang", 106.2], ["Bắc Kạn", 105.8], ["Bắc Ninh", 106.1], ["Bến Tre", 106.4],
    ["Bình Dương", 106.7], ["Bình Định", 109.2], ["Bình Phước", 106.9], ["Bình Thuận", 108.1], ["Cà Mau", 105.2], ["Cao Bằng", 106.3], ["Cần Thơ", 105.8],
    ["Đà Nẵng", 108.2], ["Đắk Lắk", 108.0], ["Đắk Nông", 107.7], ["Điện Biên", 103.0], ["Đồng Nai", 106.8], ["Đồng Tháp", 105.6], ["Gia Lai", 108.0],
    ["Hà Giang", 105.0], ["Hà Nam", 105.9], ["Hà Nội", 105.8], ["Hà Tĩnh", 105.9], ["Hải Dương", 106.3], ["Hải Phòng", 106.7], ["Hậu Giang", 105.5],
    ["Hòa Bình", 105.3], ["Hưng Yên", 106.1], ["Khánh Hòa", 109.2], ["Kiên Giang", 105.1], ["Kon Tum", 108.0], ["Lai Châu", 103.5], ["Lạng Sơn", 106.8],
    ["Lào Cai", 104.0], ["Lâm Đồng", 108.4], ["Long An", 106.4], ["Nam Định", 106.2], ["Nghệ An", 105.7], ["Ninh Bình", 106.0], ["Ninh Thuận", 109.0],
    ["Phú Thọ", 105.4], ["Phú Yên", 109.3], ["Quảng Bình", 106.6], ["Quảng Nam", 108.5], ["Quảng Ngãi", 108.8], ["Quảng Ninh", 107.1], ["Quảng Trị", 107.1],
    ["Sóc Trăng", 106.0], ["Sơn La", 103.9], ["Tây Ninh", 106.1], ["Thái Bình", 106.3], ["Thái Nguyên", 105.8], ["Thanh Hóa", 105.8], ["Thừa Thiên Huế", 107.6],
    ["Tiền Giang", 106.4], ["TP Hồ Chí Minh", 106.7], ["Trà Vinh", 106.3], ["Tuyên Quang", 105.2], ["Vĩnh Long", 106.0], ["Vĩnh Phúc", 105.6], ["Yên Bái", 104.9],
  ];
  /** Phương trình thời gian (phút) lúc 12 giờ trưa Việt Nam: giờ mặt trời thật trừ giờ mặt trời trung bình. Công thức Meeus chương 28, sai dưới 0,1 phút. */
  function phuongTrinhTG(y, m, d) {
    const T = (Date.UTC(y, m - 1, d, 5) / 86400000 + 2440587.5 - 2451545) / 36525, R = Math.PI / 180, { sin, cos } = Math;
    const L = (280.46646 + 36000.76983 * T) * R, M = (357.52911 + 35999.05029 * T) * R, e = 0.016708634 - 0.000042037 * T, k = Math.tan((23.43929 - 0.0130042 * T) * R / 2) ** 2;
    return (k * sin(2 * L) - 2 * e * sin(M) + 4 * e * k * sin(M) * cos(2 * L) - k * k / 2 * sin(4 * L) - 1.25 * e * e * sin(2 * M)) / R * 4;
  }

  // Mốc đổi múi giờ (giờ đồng hồ lúc đổi) và múi giờ mới. Nguồn: IANA tzdata, vùng Asia/Ho_Chi_Minh.
  const MOC_NAM = [[[1942, 12, 31, 23, 0], 8], [[1945, 3, 14, 23, 0], 9], [[1945, 9, 2, 0, 0], 7], [[1947, 4, 1, 0, 0], 8], [[1955, 7, 1, 1, 0], 7], [[1959, 12, 31, 23, 0], 8], [[1975, 6, 13, 0, 0], 7]];
  const MOC_BAC = MOC_NAM.slice(0, 5);
  const TINH_NAM = new Set(["Quảng Trị", "Thừa Thiên Huế", "Đà Nẵng", "Quảng Nam", "Quảng Ngãi", "Bình Định", "Phú Yên", "Khánh Hòa", "Ninh Thuận", "Bình Thuận",
    "Kon Tum", "Gia Lai", "Đắk Lắk", "Đắk Nông", "Lâm Đồng", "Bình Phước", "Bình Dương", "Đồng Nai", "Tây Ninh", "Bà Rịa - Vũng Tàu", "TP Hồ Chí Minh", "Long An",
    "Tiền Giang", "Bến Tre", "Trà Vinh", "Vĩnh Long", "Đồng Tháp", "An Giang", "Kiên Giang", "Cần Thơ", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Cà Mau"]);
  const mienTinh = (ten) => (TINH_NAM.has(ten) ? "nam" : "bac");
  /** Múi giờ đồng hồ (số giờ so với UTC) tại thời điểm ghi theo giờ đồng hồ, ở miền "nam" hoặc "bac". */
  function muiGio({ year, month, day, hour, minute }, mien = "nam") {
    const t = Date.UTC(year, month - 1, day, hour, minute);
    let o = 7;
    for (const [[y, m, d, h, mi], moi] of mien === "bac" ? MOC_BAC : MOC_NAM) if (t >= Date.UTC(y, m - 1, d, h, mi)) o = moi;
    return o;
  }
  /** Đổi giờ đồng hồ (UTC+7) sang giờ mặt trời thật ở kinh độ `kinhDo`. Có thể sang ngày trước hoặc ngày sau. */
  // mien (tùy chọn): "nam" hoặc "bac" thì trừ thêm phần chênh của múi giờ cũ so với UTC+7.
  function hieuChinh({ year, month, day, hour, minute }, kinhDo, mien = null) {
    const mui = mien ? muiGio({ year, month, day, hour, minute }, mien) : 7, tru = (mui - 7) * 60;
    const kd = (Number(kinhDo) - 105) * 4, eot = phuongTrinhTG(year, month, day), lech = Math.round(kd + eot) - tru;
    const t = new Date(Date.UTC(year, month - 1, day, hour, minute) + lech * 60000);
    return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate(), hour: t.getUTCHours(), minute: t.getUTCMinutes(), lech, kinhDo: Math.round(kd * 10) / 10, eot: Math.round(eot * 10) / 10, muiGio: mui, truMuiGio: tru };
  }
  const kinhDoTinh = (ten) => TINH.find((x) => x[0] === ten)?.[1] ?? null;
  const api = { VERSION, TINH, phuongTrinhTG, hieuChinh, kinhDoTinh, muiGio, mienTinh };
  root.GioMatTroi = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
