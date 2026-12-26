/* Âm dương, can chi, ngũ hành và các hàm an sao gốc, chép đúng từng phép tính của tuvi_engine/legacy/AmDuong.py.
   Số phức 1j, -1j của Python (dùng trong sinhKhac) được viết là "j", "-j". */
(function (root) {
  "use strict";
  const H = (typeof module !== "undefined" && module.exports) ? require("./lich-hnd.js") : root.TuViEngineJS.LichHND;
  const { S2L, L2S, jdFromDate } = H;
  const int = Math.trunc;
  const pmod = (a, n) => ((a % n) + n) % n; // phép % của Python

  const thienCan = [{"id": 0, "chuCaiDau": null, "tenCan": null, "nguHanh": null, "nguHanhID": null, "vitriDiaBan": null, "amDuong": null}, {"id": 1, "chuCaiDau": "G", "tenCan": "Giáp", "nguHanh": "M", "nguHanhID": 2, "vitriDiaBan": 3, "amDuong": 1}, {"id": 2, "chuCaiDau": "A", "tenCan": "Ất", "nguHanh": "M", "nguHanhID": 2, "vitriDiaBan": 4, "amDuong": -1}, {"id": 3, "chuCaiDau": "B", "tenCan": "Bính", "nguHanh": "H", "nguHanhID": 4, "vitriDiaBan": 6, "amDuong": 1}, {"id": 4, "chuCaiDau": "D", "tenCan": "Đinh", "nguHanh": "H", "nguHanhID": 4, "vitriDiaBan": 7, "amDuong": -1}, {"id": 5, "chuCaiDau": "M", "tenCan": "Mậu", "nguHanh": "O", "nguHanhID": 5, "vitriDiaBan": 6, "amDuong": 1}, {"id": 6, "chuCaiDau": "K", "tenCan": "Kỷ", "nguHanh": "O", "nguHanhID": 5, "vitriDiaBan": 7, "amDuong": -1}, {"id": 7, "chuCaiDau": "C", "tenCan": "Canh", "nguHanh": "K", "nguHanhID": 1, "vitriDiaBan": 9, "amDuong": 1}, {"id": 8, "chuCaiDau": "T", "tenCan": "Tân", "nguHanh": "K", "nguHanhID": 1, "vitriDiaBan": 10, "amDuong": -1}, {"id": 9, "chuCaiDau": "N", "tenCan": "Nhâm", "nguHanh": "T", "nguHanhID": 3, "vitriDiaBan": 12, "amDuong": 1}, {"id": 10, "chuCaiDau": "Q", "tenCan": "Quý", "nguHanh": "T", "nguHanhID": 3, "vitriDiaBan": 1, "amDuong": -1}];
  const diaChi = [{"id": 0, "tenChi": "Hem có", "tenHanh": ":D", "amDuong": 0}, {"id": 1, "tenChi": "Tý", "tenHanh": "T", "menhChu": "Tham lang", "thanChu": "Linh tinh", "amDuong": 1}, {"id": 2, "tenChi": "Sửu", "tenHanh": "O", "menhChu": "Cự môn", "thanChu": "Thiên tướng", "amDuong": -1}, {"id": 3, "tenChi": "Dần", "tenHanh": "M", "menhChu": "Lộc tồn", "thanChu": "Thiên lương", "amDuong": 1}, {"id": 4, "tenChi": "Mão", "tenHanh": "M", "menhChu": "Văn khúc", "thanChu": "Thiên đồng", "amDuong": -1}, {"id": 5, "tenChi": "Thìn", "tenHanh": "O", "menhChu": "Liêm trinh", "thanChu": "Văn xương", "amDuong": 1}, {"id": 6, "tenChi": "Tỵ", "tenHanh": "H", "menhChu": "Vũ khúc", "thanChu": "Thiên cơ", "amDuong": -1}, {"id": 7, "tenChi": "Ngọ", "tenHanh": "H", "menhChu": "Phá quân", "thanChu": "Hỏa tinh", "amDuong": 1}, {"id": 8, "tenChi": "Mùi", "tenHanh": "O", "menhChu": "Vũ khúc", "thanChu": "Thiên tướng", "amDuong": -1}, {"id": 9, "tenChi": "Thân", "tenHanh": "K", "menhChu": "Liêm trinh", "thanChu": "Thiên lương", "amDuong": 1}, {"id": 10, "tenChi": "Dậu", "tenHanh": "K", "menhChu": "Văn khúc", "thanChu": "Thiên đồng", "amDuong": -1}, {"id": 11, "tenChi": "Tuất", "tenHanh": "O", "menhChu": "Lộc tồn", "thanChu": "Văn xương", "amDuong": 1}, {"id": 12, "tenChi": "Hợi", "tenHanh": "T", "menhChu": "Cự môn", "thanChu": "Thiên cơ", "amDuong": -1}];

  function ngayThangNam(nn, tt, nnnn, duongLich = true, timeZone = 7) {
    let thangNhuan = 0;
    if (nn > 0 && nn < 32 && tt < 13 && tt > 0) {
      if (duongLich === true) [nn, tt, nnnn, thangNhuan] = S2L(nn, tt, nnnn, timeZone);
      return [nn, tt, nnnn, thangNhuan];
    }
    throw new Error("Ngày, tháng, năm không chính xác.");
  }
  function canChiNgay(nn, tt, nnnn, duongLich = true, timeZone = 7, thangNhuan = false) {
    if (duongLich === false) [nn, tt, nnnn] = L2S(nn, tt, nnnn, thangNhuan ? 1 : 0, timeZone);
    const jd = jdFromDate(nn, tt, nnnn);
    return [pmod(jd + 9, 10) + 1, pmod(jd + 1, 12) + 1];
  }
  function ngayThangNamCanChi(nn, tt, nnnn, duongLich = true, timeZone = 7) {
    if (duongLich === true) [nn, tt, nnnn] = ngayThangNam(nn, tt, nnnn, true, timeZone);
    return [pmod(nnnn * 12 + tt + 3, 10) + 1, pmod(nnnn + 6, 10) + 1, pmod(nnnn + 8, 12) + 1];
  }
  function nguHanh(tenHanh) {
    if (tenHanh === "Kim" || tenHanh === "K") return { id: 1, tenHanh: "Kim", cuc: 4, tenCuc: "Kim tứ Cục", css: "hanhKim" };
    if (tenHanh === "Moc" || tenHanh === "M") return { id: 2, tenHanh: "Mộc", cuc: 3, tenCuc: "Mộc tam Cục", css: "hanhMoc" };
    if (tenHanh === "Thuy" || tenHanh === "T") return { id: 3, tenHanh: "Thủy", cuc: 2, tenCuc: "Thủy nhị Cục", css: "hanhThuy" };
    if (tenHanh === "Hoa" || tenHanh === "H") return { id: 4, tenHanh: "Hỏa", cuc: 6, tenCuc: "Hỏa lục Cục", css: "hanhHoa" };
    if (tenHanh === "Tho" || tenHanh === "O") return { id: 5, tenHanh: "Thổ", cuc: 5, tenCuc: "Thổ ngũ Cục", css: "hanhTho" };
    throw new Error("Tên Hành phải thuộc Kim (K), Mộc (M), Thủy (T), Hỏa (H) hoặc Thổ (O)");
  }
  const MA_TRAN_SINH_KHAC = [
    [null, null, null, null, null, null],
    [null, 0, -1, 1, "-j", "j"],
    [null, "-j", 0, "j", 1, -1],
    [null, "j", 1, 0, -1, "-j"],
    [null, -1, "j", "-j", 0, 1],
    [null, 1, "-j", -1, "j", 0],
  ];
  function sinhKhac(hanh1, hanh2) { return MA_TRAN_SINH_KHAC[hanh1][hanh2]; }

  const BAN_MENH = {
    K1: "HẢI TRUNG KIM", T1: "GIẢN HẠ THỦY", H1: "TÍCH LỊCH HỎA", O1: "BÍCH THƯỢNG THỔ", M1: "TANG ĐỐ MỘC",
    T2: "ĐẠI KHÊ THỦY", H2: "LƯ TRUNG HỎA", O2: "THÀNH ĐẦU THỔ", M2: "TÙNG BÁCH MỘC", K2: "KIM BẠCH KIM",
    H3: "PHÚ ĐĂNG HỎA", O3: "SA TRUNG THỔ", M3: "ĐẠI LÂM MỘC", K3: "BẠCH LẠP KIM", T3: "TRƯỜNG LƯU THỦY",
    K4: "SA TRUNG KIM", T4: "THIÊN HÀ THỦY", H4: "THIÊN THƯỢNG HỎA", O4: "LỘ BÀNG THỔ", M4: "DƯƠNG LIỄU MỘC",
    T5: "TUYỀN TRUNG THỦY", H5: "SƠN HẠ HỎA", O5: "ĐẠI TRẠCH THỔ", M5: "THẠCH LỰU MỘC", K5: "KIẾM PHONG KIM",
    H6: "SƠN ĐẦU HỎA", O6: "ỐC THƯỢNG THỔ", M6: "BÌNH ĐỊA MỘC", K6: "THOA XUYẾN KIM", T6: "ĐẠI HẢI THỦY",
  };
  const F = false;
  const MA_TRAN_NAP_AM = [
    [0, "G", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "N", "Q"],
    [1, "K1", F, "T1", F, "H1", F, "O1", F, "M1", F],
    [2, F, "K1", F, "T1", F, "H1", F, "O1", F, "M1"],
    [3, "T2", F, "H2", F, "O2", F, "M2", F, "K2", F],
    [4, F, "T2", F, "H2", F, "O2", F, "M2", F, "K2"],
    [5, "H3", F, "O3", F, "M3", F, "K3", F, "T3", F],
    [6, F, "H3", F, "O3", F, "M3", F, "K3", F, "T3"],
    [7, "K4", F, "T4", F, "H4", F, "O4", F, "M4", F],
    [8, F, "K4", F, "T4", F, "H4", F, "O4", F, "M4"],
    [9, "T5", F, "H5", F, "O5", F, "M5", F, "K5", F],
    [10, F, "T5", F, "H5", F, "O5", F, "M5", F, "K5"],
    [11, "H6", F, "O6", F, "M6", F, "K6", F, "T6", F],
    [12, F, "H6", F, "O6", F, "M6", F, "K6", F, "T6"],
  ];
  function pyIndex(arr, i) {
    if (!Number.isInteger(i) || i >= arr.length || i < -arr.length) throw new Error("index");
    return arr[i < 0 ? arr.length + i : i];
  }
  function nguHanhNapAm(diaChiId, thienCanId, xuatBanMenh = false) {
    let nh;
    try { nh = pyIndex(pyIndex(MA_TRAN_NAP_AM, diaChiId), thienCanId); } catch (_) { throw new Error("nguHanhNapAm"); }
    if (typeof nh !== "string") throw new Error("nguHanhNapAm");
    if (["K", "M", "T", "H", "O"].includes(nh[0])) {
      if (xuatBanMenh !== true) return nh[0];
      if (!Object.prototype.hasOwnProperty.call(BAN_MENH, nh)) throw new Error("nguHanhNapAm");
      return BAN_MENH[nh];
    }
    return null;
  }
  function dichCung(cungBanDau, ...args) {
    let c = int(cungBanDau);
    for (const s of args) c += int(s);
    return pmod(c, 12) === 0 ? 12 : pmod(c, 12);
  }
  function khoangCachCung(cung1, cung2, chieu = 1) {
    return chieu === 1 ? pmod(cung1 - cung2 + 12, 12) : pmod(cung2 - cung1 + 12, 12);
  }
  function timCuc(viTri, canNamSinh) {
    const canThangGieng = pmod(canNamSinh * 2 + 1, 10);
    let canThangMenh = pmod(pmod(viTri - 3, 12) + canThangGieng, 10);
    if (canThangMenh === 0) canThangMenh = 10;
    return nguHanhNapAm(viTri, canThangMenh);
  }
  function timTuVi(cuc, ngaySinhAmLich) {
    let cungDan = 3;
    const cucBanDau = cuc;
    if (![2, 3, 4, 5, 6].includes(cuc)) throw new Error("Số cục phải là 2, 3, 4, 5, 6");
    while (cuc < ngaySinhAmLich) { cuc += cucBanDau; cungDan += 1; }
    let saiLech = cuc - ngaySinhAmLich;
    if (pmod(saiLech, 2) === 1) saiLech = -saiLech;
    return dichCung(cungDan, saiLech);
  }
  function timTrangSinh(cucSo) {
    if (cucSo === 6) return 3;
    if (cucSo === 4) return 6;
    if (cucSo === 2 || cucSo === 5) return 9;
    if (cucSo === 3) return 12;
    throw new Error("Không tìm được cung an sao Trường sinh");
  }
  function timHoaLinh(chiNamSinh, gioSinh, gioiTinh, amDuongNamSinh) {
    let h, l;
    if ([3, 7, 11].includes(chiNamSinh)) { h = 2; l = 4; }
    else if ([1, 5, 9].includes(chiNamSinh)) { h = 3; l = 11; }
    else if ([6, 10, 2].includes(chiNamSinh)) { h = 4; l = 11; }
    else if ([12, 4, 8].includes(chiNamSinh)) { h = 10; l = 11; }
    else throw new Error("Không thể khởi cung tìm Hỏa-Linh");
    let vh, vl;
    if (gioiTinh * amDuongNamSinh === -1) { vh = dichCung(h + 1, -1 * gioSinh); vl = dichCung(l - 1, gioSinh); }
    else if (gioiTinh * amDuongNamSinh === 1) { vh = dichCung(h - 1, gioSinh); vl = dichCung(l + 1, -1 * gioSinh); }
    else throw new Error("UnboundLocalError");
    return [vh, vl];
  }
  const tra = (bang, i, loi) => { try { return pyIndex(bang, i); } catch (_) { throw new Error(loi); } };
  function timThienKhoi(canNam) { return tra([null, 2, 1, 12, 12, 2, 1, 2, 7, 4, 4], canNam, "Không tìm được vị trí Khôi-Việt"); }
  function timThienQuanThienPhuc(canNam) {
    return [tra([null, 8, 5, 6, 3, 4, 10, 12, 10, 11, 7], canNam, "Không tìm được Quan-Phúc"), tra([null, 10, 9, 1, 12, 4, 3, 7, 6, 7, 6], canNam, "Không tìm được Quan-Phúc")];
  }
  function timCoThan(chiNam) {
    if ([12, 1, 2].includes(chiNam)) return 3;
    if ([3, 4, 5].includes(chiNam)) return 6;
    if ([6, 7, 8].includes(chiNam)) return 9;
    return 12;
  }
  function timThienMa(chiNam) {
    const d = pmod(chiNam, 4);
    return d === 1 ? 3 : d === 2 ? 12 : d === 3 ? 9 : 6;
  }
  function timPhaToai(chiNam, profile = "legacy_v1") {
    if (profile === "tracuutuvi_reference") {
      if ([3, 9, 6, 12].includes(chiNam)) return 10;
      if ([1, 7, 4, 10].includes(chiNam)) return 6;
      if ([5, 11, 2, 8].includes(chiNam)) return 2;
      throw new Error("Không tìm được Phá toái");
    }
    const d = pmod(chiNam, 3);
    return d === 0 ? 6 : d === 1 ? 10 : 2;
  }
  function timTuan(canNam, chiNam) {
    if (!(canNam >= 1 && canNam <= 10 && chiNam >= 1 && chiNam <= 12)) throw new Error("Can hoặc Chi năm không hợp lệ khi an Tuần");
    const ketThucTuan = dichCung(chiNam, 10 - canNam);
    const t1 = dichCung(ketThucTuan, 1);
    return [t1, dichCung(t1, 1)];
  }
  function timTriet(canNam) {
    if ([1, 6].includes(canNam)) return [9, 10];
    if ([2, 7].includes(canNam)) return [7, 8];
    if ([3, 8].includes(canNam)) return [5, 6];
    if ([4, 9].includes(canNam)) return [3, 4];
    if ([5, 10].includes(canNam)) return [1, 2];
    throw new Error("Không tìm được Triệt");
  }
  function timLuuTru(canNam) {
    return [tra([null, 10, 11, 8, 5, 6, 7, 9, 4, 12, 3], canNam, "Không tìm được Lưu - Trù"), tra([null, 6, 7, 1, 6, 7, 9, 3, 7, 10, 11], canNam, "Không tìm được Lưu - Trù")];
  }

  const api = { thienCan, diaChi, pmod, ngayThangNam, canChiNgay, ngayThangNamCanChi, nguHanh, sinhKhac, nguHanhNapAm, dichCung, khoangCachCung,
    timCuc, timTuVi, timTrangSinh, timHoaLinh, timThienKhoi, timThienQuanThienPhuc, timCoThan, timThienMa, timPhaToai, timTuan, timTriet, timLuuTru };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.AmDuong = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);
