/* Giờ mặt trời thật theo nơi sinh (tùy chọn, mặc định tắt).
 * Giờ đồng hồ Việt Nam theo múi UTC+7, tức kinh tuyến 105° Đông. Giờ mặt trời thật = giờ đồng hồ
 *   + 4 phút cho mỗi độ kinh lệch khỏi 105° + phương trình thời gian (mặt trời đi nhanh chậm theo mùa, từ −14 đến +16 phút).
 * Kinh độ lấy theo tỉnh lỵ của 63 tỉnh, thành cũ (trước khi sáp nhập năm 2025), làm tròn 0,1°.
 * Không tính các thời kỳ đồng hồ theo múi khác (ví dụ miền Nam 1959–1975 dùng UTC+8): người dùng tự đổi giờ trước. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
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
  const ngayTrongNam = (y, m, d) => Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 86400000);
  /** Phương trình thời gian (phút): giờ mặt trời thật trừ giờ mặt trời trung bình. Công thức gần đúng, sai dưới 1 phút. */
  function phuongTrinhTG(y, m, d) {
    const B = (2 * Math.PI * (ngayTrongNam(y, m, d) - 81)) / 364;
    return 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  }
  /** Đổi giờ đồng hồ (UTC+7) sang giờ mặt trời thật ở kinh độ `kinhDo`. Có thể sang ngày trước hoặc ngày sau. */
  function hieuChinh({ year, month, day, hour, minute }, kinhDo) {
    const kd = (Number(kinhDo) - 105) * 4, eot = phuongTrinhTG(year, month, day), lech = Math.round(kd + eot);
    const t = new Date(Date.UTC(year, month - 1, day, hour, minute) + lech * 60000);
    return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate(), hour: t.getUTCHours(), minute: t.getUTCMinutes(), lech, kinhDo: Math.round(kd * 10) / 10, eot: Math.round(eot * 10) / 10 };
  }
  const kinhDoTinh = (ten) => TINH.find((x) => x[0] === ten)?.[1] ?? null;
  const api = { VERSION, TINH, phuongTrinhTG, hieuChinh, kinhDoTinh };
  root.GioMatTroi = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
