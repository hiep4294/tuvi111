// Thời gia chuyển bàn. Đánh số cung Lạc Thư 1..9, giờ Giáp Tý = 0.
(function (root) {
  "use strict";
  const TIET = ("Đông chí|Tiểu hàn|Đại hàn|Lập xuân|Vũ thủy|Kinh trập|Xuân phân|Thanh minh|Cốc vũ|Lập hạ|Tiểu mãn|Mang chủng|" +
    "Hạ chí|Tiểu thử|Đại thử|Lập thu|Xử thử|Bạch lộ|Thu phân|Hàn lộ|Sương giáng|Lập đông|Tiểu tuyết|Đại tuyết").split("|");
  const CUC = ["174","285","396","852","963","174","396","417","528","417","528","639",
    "936","825","714","258","147","936","714","693","582","693","582","471"];
  const VONG = [1,8,3,4,9,2,7,6];
  const SAO = ["","Thiên Bồng","Thiên Nhuế","Thiên Xung","Thiên Phụ","Thiên Cầm","Thiên Tâm","Thiên Trụ","Thiên Nhậm","Thiên Anh"];
  const CUA = ["","Hưu","Tử","Thương","Đỗ","","Khai","Kinh","Sinh","Cảnh"];
  const THAN = ["Trực Phù","Đằng Xà","Thái Âm","Lục Hợp","Bạch Hổ","Huyền Vũ","Cửu Địa","Cửu Thiên"];
  const HUONG = ["","Bắc","Tây Nam","Đông","Đông Nam","Giữa","Tây Bắc","Tây","Đông Bắc","Nam"];
  const cung = n => (n + 17) % 9 + 1;
  const ky = i => i === 5 ? 2 : i;

  function dinhCuc(kinhDo, can, chi) {
    const tiet = Math.floor(((kinhDo + 90) % 360) / 15);
    const phuDau = (chi - can % 5 + 12) % 12;
    const nguyen = [0,2,1][phuDau % 3];
    return { tiet: TIET[tiet], phuDau, nguyen, cuc: Number(CUC[tiet][nguyen]) * (tiet < 12 ? 1 : -1) };
  }

  function lap(cuc, gio) {
    const chieu = Math.sign(cuc);
    const ban = HUONG.map((huong, i) => ({ i, huong, sao: [], thien: [] }));
    const viTri = [];
    [4,5,6,7,8,9,3,2,1].forEach((can, i) => {
      const o = cung(Math.abs(cuc) + chieu * i);
      viTri[can] = o;
      ban[o].dia = can;
    });
    // Giáp ẩn dưới một trong sáu nghi Mậu đến Quý, mỗi nghi quản mười giờ.
    const tuan = Math.floor(gio / 10), can = gio % 10;
    const goc = viTri[4 + tuan], dau = VONG.indexOf(ky(goc));
    const phu = ky(can ? viTri[can] : goc);
    // Đếm cả cung 5, chỉ ký Khôn khi đã đếm xong.
    const su = ky(cung(goc + chieu * can));
    const xoay = (dich, i) => VONG[(VONG.indexOf(dich) + i - dau + 8) % 8];
    VONG.forEach((nguon, i) => {
      const o = ban[xoay(phu, i)];
      for (const j of nguon === 2 ? [2,5] : [nguon]) {
        o.sao.push(SAO[j]);
        o.thien.push(ban[j].dia);
      }
      ban[xoay(su, i)].cua = CUA[nguon];
      ban[VONG[(VONG.indexOf(phu) + chieu * i + 8) % 8]].than = THAN[i];
    });
    const dauChi = tuan * 10;
    return { ban: ban.slice(1), gio, cuc, phu, su, trucPhu: SAO[goc], trucSu: CUA[ky(goc)],
      khong: [(dauChi + 10) % 12, (dauChi + 11) % 12], ma: [2,11,8,5][gio % 4] };
  }

  function thoiGia(p) {
    const cuc = dinhCuc(p.kinhDo, p.canNgay, p.chiNgay);
    const gio = p.canNgay % 5 * 12 + p.hourChi;
    return { ...cuc, ...lap(cuc.cuc, gio) };
  }
  const api = { dinhCuc, lap, thoiGia, HUONG };
  root.KyMon = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
