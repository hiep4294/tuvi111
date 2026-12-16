/* Lịch Phật giáo: tuần thất, 49 ngày, 100 ngày từ ngày mất; ngày chay; ngày vía Phật, Bồ Tát.
   Hàm thuần, dùng âm lịch của LichNgayTot. Ngày vía và ngày chay theo lệ phổ biến ở Việt Nam,
   mỗi chùa có thể khác đôi chút. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.PhatGiao = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";
  const getL = () => root.LichNgayTot || (typeof require === "function" ? require("./lich-ngay-tot.js") : null);

  // Tính cả ngày mất là ngày thứ nhất: tuần đầu là ngày thứ 7, chung thất là ngày thứ 49.
  const MOC_THAT = [
    ...[1, 2, 3, 4, 5, 6].map((n) => ({ ngayThu: 7 * n, ten: `Tuần thất thứ ${n}` })),
    { ngayThu: 49, ten: "Chung thất (49 ngày)" },
    { ngayThu: 100, ten: "Tốt khốc (100 ngày)" },
  ];

  /** Danh sách tuần thất, 49 ngày, 100 ngày. death: {d, m, y} dương lịch. */
  function tuanThat(death, today) {
    const L = getL();
    const jd0 = L.jdFromDate(death.d, death.m, death.y);
    const jdNay = today ? L.jdFromDate(today.d, today.m, today.y) : null;
    return MOC_THAT.map((moc) => {
      const jd = jd0 + moc.ngayThu - 1;
      const [d, m, y] = L.jdToDate(jd);
      const am = L.solarToLunar(d, m, y);
      return { ...moc, d, m, y, jd, thu: (jd + 1) % 7, am: { day: am.day, month: am.month, year: am.year, leap: Boolean(am.leap) },
        conNgay: jdNay == null ? null : jd - jdNay };
    });
  }

  // Ngày chay theo ngày âm. Tháng thiếu (29 ngày) thì các ngày cuối lùi một ngày.
  const CHAY = {
    nhi: { ten: "Nhị trai", du: [1, 15], thieu: [1, 15] },
    tu: { ten: "Tứ trai", du: [1, 14, 15, 30], thieu: [1, 14, 15, 29] },
    luc: { ten: "Lục trai", du: [8, 14, 15, 23, 29, 30], thieu: [8, 14, 15, 23, 28, 29] },
    thap: { ten: "Thập trai", du: [1, 8, 14, 15, 18, 23, 24, 28, 29, 30], thieu: [1, 8, 14, 15, 18, 23, 24, 27, 28, 29] },
  };

  /** Các lệ chay có ngày âm này. thangDu: tháng âm có 30 ngày. */
  function ngayChay(ngayAm, thangDu) {
    return Object.entries(CHAY).filter(([, c]) => (thangDu ? c.du : c.thieu).includes(ngayAm)).map(([ma, c]) => ({ ma, ten: c.ten }));
  }

  // Ngày vía theo âm lịch. cuoiThang: ngày 30, tháng thiếu thì cúng ngày 29.
  const VIA = [
    { thang: 1, ngay: 1, ten: "Vía Đức Phật Di Lặc" },
    { thang: 1, ngay: 15, ten: "Rằm tháng Giêng (Thượng nguyên)" },
    { thang: 2, ngay: 8, ten: "Đức Phật Thích Ca xuất gia" },
    { thang: 2, ngay: 15, ten: "Đức Phật Thích Ca nhập Niết bàn" },
    { thang: 2, ngay: 19, ten: "Vía Quán Thế Âm Bồ Tát đản sanh" },
    { thang: 2, ngay: 21, ten: "Vía Phổ Hiền Bồ Tát" },
    { thang: 4, ngay: 4, ten: "Vía Văn Thù Sư Lợi Bồ Tát" },
    { thang: 4, ngay: 15, ten: "Lễ Phật Đản" },
    { thang: 6, ngay: 19, ten: "Vía Quán Thế Âm Bồ Tát thành đạo" },
    { thang: 7, ngay: 13, ten: "Vía Đại Thế Chí Bồ Tát" },
    { thang: 7, ngay: 15, ten: "Lễ Vu Lan, rằm tháng Bảy (Trung nguyên)" },
    { thang: 7, ngay: 30, cuoiThang: true, ten: "Vía Địa Tạng Vương Bồ Tát" },
    { thang: 9, ngay: 19, ten: "Vía Quán Thế Âm Bồ Tát xuất gia" },
    { thang: 9, ngay: 30, cuoiThang: true, ten: "Vía Đức Phật Dược Sư" },
    { thang: 10, ngay: 15, ten: "Rằm tháng Mười (Hạ nguyên)" },
    { thang: 11, ngay: 17, ten: "Vía Đức Phật A Di Đà" },
    { thang: 12, ngay: 8, ten: "Đức Phật Thích Ca thành đạo" },
  ];

  /** Ngày vía rơi vào ngày âm này (tháng nhuận không tính vía). */
  function viaTrongNgay(am, thangDu) {
    if (am.leap) return [];
    return VIA.filter((v) => v.thang === am.month && (v.ngay === am.day || (v.cuoiThang && !thangDu && am.day === 29)));
  }

  /** Thông tin Phật giáo của một ngày dương lịch. */
  function thongTinNgay(d, m, y) {
    const L = getL();
    const am = L.solarToLunar(d, m, y);
    const thangDu = L.lunarMonthLength(am.month, am.year, Boolean(am.leap)) === 30;
    return { am, thangDu, chay: ngayChay(am.day, thangDu), via: viaTrongNgay(am, thangDu) };
  }

  /** Các ngày vía trong `soNgay` ngày kể từ hôm nay (tính cả hôm nay). */
  function viaSapToi(today, soNgay = 60) {
    const L = getL();
    const jd0 = L.jdFromDate(today.d, today.m, today.y);
    const out = [];
    for (let i = 0; i < soNgay; i++) {
      const [d, m, y] = L.jdToDate(jd0 + i);
      const t = thongTinNgay(d, m, y);
      for (const v of t.via) out.push({ ...v, d, m, y, conNgay: i, am: t.am });
    }
    return out;
  }

  return { MOC_THAT, CHAY, VIA, tuanThat, ngayChay, viaTrongNgay, thongTinNgay, viaSapToi };
});
