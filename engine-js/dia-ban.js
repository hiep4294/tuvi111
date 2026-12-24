/* Địa bàn, thiên bàn và an sao (lapDiaBan), chép đúng từng bước của tuvi_engine/legacy/Sao.py, DiaBan.py,
   ThienBan.py và App.py. Thứ tự khóa của mỗi đối tượng giữ như Python để kết quả JSON giống hệt. */
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const A = isNode ? require("./am-duong.js") : root.TuViEngineJS.AmDuong;
  const L = isNode ? require("./lich-hnd.js") : root.TuViEngineJS.LichHND;
  const { diaChi, thienCan, dichCung, khoangCachCung, pmod, ngayThangNam, ngayThangNamCanChi, canChiNgay, nguHanh, nguHanhNapAm,
    timCuc, sinhKhac, timTuVi, timTrangSinh, timHoaLinh, timThienKhoi, timThienQuanThienPhuc, timCoThan, timThienMa, timPhaToai,
    timTuan, timTriet, timLuuTru } = A;

  // Các sao dùng chung (như biến toàn cục trong Sao.py); saoDacTinh được đặt lại mỗi lần nhập vào cung.
  const SAO = {"saoTuVi": {"saoID": 1, "saoTen": "Tử vi", "saoNguHanh": "O", "saoLoai": 1, "saoPhuongVi": "Đế tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoLiemTrinh": {"saoID": 2, "saoTen": "Liêm trinh", "saoNguHanh": "H", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienDong": {"saoID": 3, "saoTen": "Thiên đồng", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoVuKhuc": {"saoID": 4, "saoTen": "Vũ khúc", "saoNguHanh": "K", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoThaiDuong": {"saoID": 5, "saoTen": "Thái Dương", "saoNguHanh": "H", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienCo": {"saoID": 6, "saoTen": "Thiên cơ", "saoNguHanh": "M", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoThienPhu": {"saoID": 7, "saoTen": "Thiên phủ", "saoNguHanh": "O", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThaiAm": {"saoID": 8, "saoTen": "Thái âm", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThamLang": {"saoID": 9, "saoTen": "Tham lang", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoCuMon": {"saoID": 10, "saoTen": "Cự môn", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienTuong": {"saoID": 11, "saoTen": "Thiên tướng", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienLuong": {"saoID": 12, "saoTen": "Thiên lương", "saoNguHanh": "M", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoThatSat": {"saoID": 13, "saoTen": "Thất sát", "saoNguHanh": "K", "saoLoai": 1, "saoPhuongVi": "Nam đẩu tinh", "saoAmDuong": 1, "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoPhaQuan": {"saoID": 14, "saoTen": "Phá quân", "saoNguHanh": "T", "saoLoai": 1, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": -1, "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThaiTue": {"saoID": 15, "saoTen": "Thái tuế", "saoNguHanh": "H", "saoLoai": 15, "saoPhuongVi": "", "saoAmDuong": 0, "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThieuDuong": {"saoID": 16, "saoTen": "Thiếu dương", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTangMon": {"saoID": 17, "saoTen": "Tang môn", "saoNguHanh": "M", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoThieuAm": {"saoID": 18, "saoTen": "Thiếu âm", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoQuanPhu3": {"saoID": 19, "saoTen": "Quan phù", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTuPhu": {"saoID": 20, "saoTen": "Tử phù", "saoNguHanh": "K", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoTuePha": {"saoID": 21, "saoTen": "Tuế phá", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoLongDuc": {"saoID": 22, "saoTen": "Long đức", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoBachHo": {"saoID": 23, "saoTen": "Bạch hổ", "saoNguHanh": "K", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoPhucDuc": {"saoID": 24, "saoTen": "Phúc đức", "saoNguHanh": "O", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoDieuKhach": {"saoID": 25, "saoTen": "Điếu khách", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTrucPhu": {"saoID": 26, "saoTen": "Trực phù", "saoNguHanh": "K", "saoLoai": 16, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoLocTon": {"saoID": 27, "saoTen": "Lộc tồn", "saoNguHanh": "O", "saoLoai": 3, "saoPhuongVi": "Bắc đẩu tinh", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoBacSy": {"saoID": 109, "saoTen": "Bác sỹ", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoLucSi": {"saoID": 28, "saoTen": "Lực sĩ", "saoNguHanh": "H", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThanhLong": {"saoID": 29, "saoTen": "Thanh long", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoTieuHao": {"saoID": 30, "saoTen": "Tiểu hao", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTuongQuan": {"saoID": 31, "saoTen": "Tướng quân", "saoNguHanh": "M", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoTauThu": {"saoID": 32, "saoTen": "Tấu thư", "saoNguHanh": "K", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoPhiLiem": {"saoID": 33, "saoTen": "Phi liêm", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoHyThan": {"saoID": 34, "saoTen": "Hỷ thần", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoBenhPhu": {"saoID": 35, "saoTen": "Bệnh phù", "saoNguHanh": "O", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoDaiHao": {"saoID": 36, "saoTen": "Đại hao", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoPhucBinh": {"saoID": 37, "saoTen": "Phục binh", "saoNguHanh": "H", "saoLoai": 13, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoQuanPhu2": {"saoID": 38, "saoTen": "Quan phủ", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTrangSinh": {"saoID": 39, "saoTen": "Tràng sinh", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoMocDuc": {"saoID": 40, "saoTen": "Mộc dục", "saoNguHanh": "T", "saoLoai": 14, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoQuanDoi": {"saoID": 41, "saoTen": "Quan đới", "saoNguHanh": "K", "saoLoai": 4, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhKim", "saoDacTinh": null}, "saoLamQuan": {"saoID": 42, "saoTen": "Lâm quan", "saoNguHanh": "K", "saoLoai": 7, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhKim", "saoDacTinh": null}, "saoDeVuong": {"saoID": 43, "saoTen": "Đế vượng", "saoNguHanh": "K", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhKim", "saoDacTinh": null}, "saoSuy": {"saoID": 44, "saoTen": "Suy", "saoNguHanh": "T", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoBenh": {"saoID": 45, "saoTen": "Bệnh", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTu": {"saoID": 46, "saoTen": "Tử", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoMo": {"saoID": 47, "saoTen": "Mộ", "saoNguHanh": "O", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhTho", "saoDacTinh": null}, "saoTuyet": {"saoID": 48, "saoTen": "Tuyệt", "saoNguHanh": "O", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThai": {"saoID": 49, "saoTen": "Thai", "saoNguHanh": "O", "saoLoai": 14, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhTho", "saoDacTinh": null}, "saoDuong": {"saoID": 50, "saoTen": "Dưỡng", "saoNguHanh": "M", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 1, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoDaLa": {"saoID": 51, "saoTen": "Đà la", "saoNguHanh": "K", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoKinhDuong": {"saoID": 52, "saoTen": "Kình dương", "saoNguHanh": "K", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoDiaKhong": {"saoID": 53, "saoTen": "Địa không", "saoNguHanh": "H", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoDiaKiep": {"saoID": 54, "saoTen": "Địa kiếp", "saoNguHanh": "H", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoLinhTinh": {"saoID": 55, "saoTen": "Linh tinh", "saoNguHanh": "H", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoHoaTinh": {"saoID": 56, "saoTen": "Hỏa tinh", "saoNguHanh": "H", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoVanXuong": {"saoID": 57, "saoTen": "Văn xương", "saoNguHanh": "K", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoVanKhuc": {"saoID": 58, "saoTen": "Văn Khúc", "saoNguHanh": "T", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienKhoi": {"saoID": 59, "saoTen": "Thiên khôi", "saoNguHanh": "H", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienViet": {"saoID": 60, "saoTen": "Thiên việt", "saoNguHanh": "H", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoTaPhu": {"saoID": 61, "saoTen": "Tả phù", "saoNguHanh": "O", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoHuuBat": {"saoID": 62, "saoTen": "Hữu bật", "saoNguHanh": "O", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoLongTri": {"saoID": 63, "saoTen": "Long trì", "saoNguHanh": "T", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoPhuongCac": {"saoID": 64, "saoTen": "Phượng các", "saoNguHanh": "O", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoTamThai": {"saoID": 65, "saoTen": "Tam thai", "saoNguHanh": "M", "saoLoai": 7, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoBatToa": {"saoID": 66, "saoTen": "Bát tọa", "saoNguHanh": "T", "saoLoai": 7, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoAnQuang": {"saoID": 67, "saoTen": "Ân quang", "saoNguHanh": "M", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoThienQuy": {"saoID": 68, "saoTen": "Thiên quý", "saoNguHanh": "O", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienKhoc": {"saoID": 69, "saoTen": "Thiên khốc", "saoNguHanh": "T", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienHu": {"saoID": 70, "saoTen": "Thiên hư", "saoNguHanh": "T", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienDuc": {"saoID": 71, "saoTen": "Thiên đức", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoNguyetDuc": {"saoID": 72, "saoTen": "Nguyệt đức", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienHinh": {"saoID": 73, "saoTen": "Thiên hình", "saoNguHanh": "H", "saoLoai": 15, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienRieu": {"saoID": 74, "saoTen": "Thiên riêu", "saoNguHanh": "T", "saoLoai": 13, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienY": {"saoID": 75, "saoTen": "Thiên y", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoQuocAn": {"saoID": 76, "saoTen": "Quốc ấn", "saoNguHanh": "O", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoDuongPhu": {"saoID": 77, "saoTen": "Đường phù", "saoNguHanh": "M", "saoLoai": 4, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoDaoHoa": {"saoID": 78, "saoTen": "Đào hoa", "saoNguHanh": "M", "saoLoai": 8, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoHongLoan": {"saoID": 79, "saoTen": "Hồng loan", "saoNguHanh": "T", "saoLoai": 8, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienHy": {"saoID": 80, "saoTen": "Thiên hỷ", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienGiai": {"saoID": 81, "saoTen": "Thiên giải", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoDiaGiai": {"saoID": 82, "saoTen": "Địa giải", "saoNguHanh": "O", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoGiaiThan": {"saoID": 83, "saoTen": "Giải thần", "saoNguHanh": "M", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoThaiPhu": {"saoID": 84, "saoTen": "Thai phụ", "saoNguHanh": "K", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoPhongCao": {"saoID": 85, "saoTen": "Phong cáo", "saoNguHanh": "O", "saoLoai": 4, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienTai": {"saoID": 86, "saoTen": "Thiên tài", "saoNguHanh": "O", "saoLoai": 2, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienTho": {"saoID": 87, "saoTen": "Thiên thọ", "saoNguHanh": "O", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienThuong": {"saoID": 88, "saoTen": "Thiên thương", "saoNguHanh": "O", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienSu": {"saoID": 89, "saoTen": "Thiên sứ", "saoNguHanh": "T", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienLa": {"saoID": 90, "saoTen": "Thiên la", "saoNguHanh": "O", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoDiaVong": {"saoID": 91, "saoTen": "Địa võng", "saoNguHanh": "O", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoHoaKhoa": {"saoID": 92, "saoTen": "Hóa khoa", "saoNguHanh": "T", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoHoaQuyen": {"saoID": 93, "saoTen": "Hóa quyền", "saoNguHanh": "T", "saoLoai": 4, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoHoaLoc": {"saoID": 94, "saoTen": "Hóa lộc", "saoNguHanh": "M", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhMoc", "saoDacTinh": null}, "saoHoaKy": {"saoID": 95, "saoTen": "Hóa kỵ", "saoNguHanh": "T", "saoLoai": 13, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoCoThan": {"saoID": 96, "saoTen": "Cô thần", "saoNguHanh": "O", "saoLoai": 13, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoQuaTu": {"saoID": 97, "saoTen": "Quả tú", "saoNguHanh": "O", "saoLoai": 13, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoThienMa": {"saoID": 98, "saoTen": "Thiên mã", "saoNguHanh": "H", "saoLoai": 3, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoPhaToai": {"saoID": 99, "saoTen": "Phá toái", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienQuan": {"saoID": 100, "saoTen": "Thiên quan", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienPhuc": {"saoID": 101, "saoTen": "Thiên phúc", "saoNguHanh": "H", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoLuuHa": {"saoID": 102, "saoTen": "Lưu hà", "saoNguHanh": "T", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}, "saoThienTru": {"saoID": 103, "saoTen": "Thiên trù", "saoNguHanh": "O", "saoLoai": 5, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhTho", "saoDacTinh": null}, "saoKiepSat": {"saoID": 104, "saoTen": "Kiếp sát", "saoNguHanh": "H", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoHoaCai": {"saoID": 105, "saoTen": "Hoa cái", "saoNguHanh": "K", "saoLoai": 7, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhKim", "saoDacTinh": null}, "saoVanTinh": {"saoID": 106, "saoTen": "Văn tinh", "saoNguHanh": "H", "saoLoai": 6, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoDauQuan": {"saoID": 107, "saoTen": "Đẩu quân", "saoNguHanh": "H", "saoLoai": 12, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhHoa", "saoDacTinh": null}, "saoThienKhong": {"saoID": 108, "saoTen": "Thiên không", "saoNguHanh": "T", "saoLoai": 11, "saoPhuongVi": "", "saoAmDuong": "", "vongTrangSinh": 0, "cssSao": "hanhThuy", "saoDacTinh": null}};
  function anDacTinh(sao, dacTinh) { sao.saoDacTinh = dacTinh; return sao; }

  const MA_TRAN_DAC_TINH = {
    1: ["Tử vi", "B", "Đ", "M", "B", "V", "M", "M", "Đ", "M", "B", "V", "B"],
    2: ["Liêm trinh", "V", "Đ", "V", "H", "M", "H", "V", "Đ", "V", "H", "M", "H"],
    3: ["Thiên đồng", "V", "H", "M", "Đ", "H", "Đ", "H", "H", "M", "H", "H", "Đ"],
    4: ["Vũ khúc", "V", "M", "V", "Đ", "M", "H", "V", "M", "V", "Đ", "M", "H"],
    5: ["Thái dương", "H", "Đ", "V", "V", "V", "M", "M", "Đ", "H", "H", "H", "H"],
    6: ["Thiên cơ", "Đ", "Đ", "H", "M", "M", "V", "Đ", "Đ", "V", "M", "M", "H"],
    7: ["Thiên phủ", "M", "B", "M", "B", "V", "Đ", "M", "Đ", "M", "B", "V", "Đ"],
    8: ["Thái âm", "V", "Đ", "H", "H", "H", "H", "H", "Đ", "V", "M", "M", "M"],
    9: ["Tham lang", "H", "M", "Đ", "H", "V", "H", "H", "M", "Đ", "H", "V", "H"],
    10: ["Cự môn", "V", "H", "V", "M", "H", "H", "V", "H", "Đ", "M", "H", "Đ"],
    11: ["Thiên tướng", "V", "Đ", "M", "H", "V", "Đ", "V", "Đ", "M", "H", "V", "Đ"],
    12: ["Thiên lương", "V", "Đ", "V", "V", "M", "H", "M", "Đ", "V", "H", "M", "H"],
    13: ["Thất sát", "M", "Đ", "M", "H", "H", "V", "M", "Đ", "M", "H", "H", "V"],
    14: ["Phá quân", "M", "V", "H", "H", "Đ", "H", "M", "V", "H", "H", "Đ", "H"],
    51: ["Đà la", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H"],
    52: ["Kình dương", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H"],
    55: ["Linh tinh", "H", "H", "Đ", "Đ", "Đ", "Đ", "Đ", "H", "H", "H", "H", "H"],
    56: ["Hỏa tinh", "H", "H", "Đ", "Đ", "Đ", "Đ", "Đ", "H", "H", "H", "H", "H"],
    57: ["Văn xương", "H", "Đ", "H", "Đ", "H", "Đ", "H", "Đ", "H", "H", "Đ", "Đ"],
    58: ["Văn khúc", "H", "Đ", "H", "Đ", "H", "Đ", "H", "Đ", "H", "H", "Đ", "Đ"],
    53: ["Địa không", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ"],
    54: ["Địa kiếp", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ"],
    95: ["Hóa kỵ", null, "Đ", null, null, "Đ", null, null, "Đ", null, null, "Đ", null],
    36: ["Đại hao", null, null, "Đ", "Đ", null, null, null, null, "Đ", "Đ", null, null],
    30: ["Tiểu Hao", null, null, "Đ", "Đ", null, null, null, null, "Đ", "Đ", null, null],
    69: ["Thiên khốc", "Đ", "Đ", null, "Đ", null, null, "Đ", "Đ", null, "Đ", null, null],
    70: ["Thiên hư", "Đ", "Đ", null, "Đ", null, null, "Đ", "Đ", null, "Đ", null, null],
    98: ["Thiên mã", null, null, "Đ", null, null, "Đ", null, null, null, null, null, null],
    73: ["Thiên Hình", "H", "H", "Đ", "Đ", "H", "H", "H", "H", "Đ", "Đ", "H", "H"],
    74: ["Thiên riêu", null, null, "Đ", "Đ", null, null, null, null, null, "Đ", "Đ", null],
  };
  const GHI_DE_THAM_CHIEU = { "17,6": "H", "94,10": "H", "30,4": null, "36,10": null, "69,4": null };
  function dacTinhSao(viTri, sao, profile = "legacy_v1") {
    sao.saoDacTinh = null;
    let value = null;
    if (Object.prototype.hasOwnProperty.call(MA_TRAN_DAC_TINH, sao.saoID)) {
      const hang = MA_TRAN_DAC_TINH[sao.saoID];
      value = hang[viTri < 0 ? hang.length + viTri : viTri];
      if (value === undefined) throw new Error("IndexError");
    }
    if (profile === "tracuutuvi_reference") {
      const k = sao.saoID + "," + viTri;
      if (Object.prototype.hasOwnProperty.call(GHI_DE_THAM_CHIEU, k)) value = GHI_DE_THAM_CHIEU[k];
    }
    if (["M", "V", "Đ", "B", "H"].includes(value)) anDacTinh(sao, value);
  }

  const HANH_CUNG = [null, "Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy"];
  function cungDiaBan(cungID, placementProfile = "legacy_v1") {
    return { cungSo: cungID, placementProfile, hanhCung: HANH_CUNG[cungID], cungSao: [], cungAmDuong: pmod(cungID, 2) === 0 ? -1 : 1,
      cungTen: diaChi[cungID].tenChi, cungThan: false };
  }
  function themSao(cung, sao) { dacTinhSao(cung.cungSo, sao, cung.placementProfile); cung.cungSao.push({ ...sao }); return cung; }

  const TEN_CUNG = ["Mệnh", "Phụ mẫu", "Phúc đức", "Điền trạch", "Quan lộc", "Nô bộc", "Thiên di", "Tật Ách", "Tài Bạch", "Tử tức", "Phu thê", "Huynh đệ"];
  function diaBan(thangSinhAmLich, gioSinhAmLich, placementProfile = "legacy_v1") {
    const db = { thangSinhAmLich, gioSinhAmLich, placementProfile, thapNhiCung: [] };
    for (let i = 0; i < 13; i++) db.thapNhiCung.push(cungDiaBan(i, placementProfile));
    db.cungThan = dichCung(3, thangSinhAmLich - 1, gioSinhAmLich - 1);
    db.cungMenh = dichCung(3, thangSinhAmLich - 1, -gioSinhAmLich + 1);
    db.cungNoboc = dichCung(db.cungMenh, 5);
    db.cungTatAch = dichCung(db.cungMenh, 7);
    TEN_CUNG.forEach((ten, i) => { db.thapNhiCung[i === 0 ? db.cungMenh : dichCung(db.cungMenh, i)].cungChu = ten; });
    db.thapNhiCung[db.cungThan].cungThan = true;
    return db;
  }
  function nhapDaiHan(db, cucSo, gioiTinh) {
    for (const c of db.thapNhiCung) c.cungDaiHan = cucSo + khoangCachCung(c.cungSo, db.cungMenh, gioiTinh) * 10;
    return db;
  }
  function nhapTieuHan(db, khoiTieuHan, gioiTinh, chiNam) {
    const ty1 = dichCung(khoiTieuHan, -gioiTinh * (chiNam - 1));
    for (const c of db.thapNhiCung) c.cungTieuHan = diaChi[khoangCachCung(c.cungSo, ty1, gioiTinh) + 1].tenChi;
    return db;
  }
  function pyCung(db, i) { const c = db.thapNhiCung[i < 0 ? 13 + i : i]; if (!c) throw new Error("IndexError"); return c; }
  function nhapSao(db, cungSo, ...saos) { for (const s of saos) themSao(pyCung(db, cungSo), s); return db; }
  function nhapTuan(db, ...cs) { for (const c of cs) pyCung(db, c).tuanTrung = true; return db; }
  function nhapTriet(db, ...cs) { for (const c of cs) pyCung(db, c).trietLo = true; return db; }

  function homNay() { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`; }
  function lapThienBan(nn, tt, nnnn, gioSinh, gioiTinh, ten, db, duongLich = true, timeZone = 7) {
    const tb = {};
    tb.gioiTinh = gioiTinh === 1 ? 1 : -1;
    tb.namNu = gioiTinh === 1 ? "Nam" : "Nữ";
    const chiGioSinh = diaChi[gioSinh];
    if (!chiGioSinh) throw new Error("IndexError");
    let canGioSinh = pmod(pmod((L.jdFromDate(nn, tt, nnnn) - 1) * 2, 10) + gioSinh, 10);
    if (canGioSinh === 0) canGioSinh = 10;
    tb.chiGioSinh = chiGioSinh;
    tb.canGioSinh = canGioSinh;
    tb.gioSinh = `${thienCan[canGioSinh].tenCan} ${chiGioSinh.tenChi}`;
    tb.timeZone = timeZone;
    tb.today = homNay();
    tb.ngayDuong = nn; tb.thangDuong = tt; tb.namDuong = nnnn; tb.ten = ten;
    if (duongLich === true) [tb.ngayAm, tb.thangAm, tb.namAm, tb.thangNhuan] = ngayThangNam(nn, tt, nnnn, true, timeZone);
    else { tb.ngayAm = nn; tb.thangAm = tt; tb.namAm = nnnn; }
    [tb.canThang, tb.canNam, tb.chiNam] = ngayThangNamCanChi(tb.ngayAm, tb.thangAm, tb.namAm, false, timeZone);
    tb.chiThang = tb.thangAm;
    tb.canThangTen = thienCan[tb.canThang].tenCan;
    tb.canNamTen = thienCan[tb.canNam].tenCan;
    tb.chiThangTen = diaChi[tb.thangAm].tenChi;
    tb.chiNamTen = diaChi[tb.chiNam].tenChi;
    [tb.canNgay, tb.chiNgay] = canChiNgay(nn, tt, nnnn, duongLich, timeZone);
    tb.canNgayTen = thienCan[tb.canNgay].tenCan;
    tb.chiNgayTen = diaChi[tb.chiNgay].tenChi;
    const cungAmDuong = pmod(db.cungMenh, 2) === 1 ? 1 : -1;
    tb.amDuongNamSinh = pmod(tb.chiNam, 2) === 1 ? "Dương" : "Âm";
    tb.amDuongMenh = cungAmDuong === (pmod(tb.chiNam, 2) === 1 ? 1 : -1) ? "Âm dương thuận lý" : "Âm dương nghịch lý";
    const cuc = timCuc(db.cungMenh, tb.canNam);
    tb.hanhCuc = nguHanh(cuc).id;
    tb.tenCuc = nguHanh(cuc).tenCuc;
    tb.menhChu = diaChi[tb.chiNam].menhChu;
    tb.thanChu = diaChi[tb.chiNam].thanChu;
    tb.menh = nguHanhNapAm(tb.chiNam, tb.canNam);
    const menhCuc = sinhKhac(nguHanh(tb.menh).id, tb.hanhCuc);
    tb.sinhKhac = menhCuc === 1 ? "Bản Mệnh sinh Cục" : menhCuc === -1 ? "Bản Mệnh khắc Cục" : menhCuc === "-j" ? "Cục khắc Bản Mệnh" : menhCuc === "j" ? "Cục sinh Bản mệnh" : "Cục hòa Bản Mệnh";
    tb.banMenh = nguHanhNapAm(tb.chiNam, tb.canNam, true);
    return tb;
  }

  function lapDiaBan(nn, tt, nnnn, gioSinh, gioiTinh, duongLich, timeZone, tuHoaMethod = "nam_phai_viet", placementProfile = "tracuutuvi_reference") {
    const S = SAO;
    if (duongLich === true) [nn, tt, nnnn] = ngayThangNam(nn, tt, nnnn, duongLich, timeZone);
    const [, canNam, chiNam] = ngayThangNamCanChi(nn, tt, nnnn, false, timeZone);
    const db = diaBan(tt, gioSinh, placementProfile);
    const amDuongNamSinh = thienCan[canNam].amDuong;
    const amDuongChiNamSinh = diaChi[chiNam].amDuong;
    const cucSo = nguHanh(timCuc(db.cungMenh, canNam)).cuc;
    nhapDaiHan(db, cucSo, gioiTinh * amDuongChiNamSinh);
    nhapTieuHan(db, dichCung(11, -3 * (chiNam - 1)), gioiTinh, chiNam);
    const n = (vt, ...s) => nhapSao(db, vt, ...s);
    const viTriTuVi = timTuVi(cucSo, nn); n(viTriTuVi, S.saoTuVi);
    const viTriLiemTrinh = dichCung(viTriTuVi, 4); n(viTriLiemTrinh, S.saoLiemTrinh);
    const viTriThienDong = dichCung(viTriTuVi, 7); n(viTriThienDong, S.saoThienDong);
    const viTriVuKhuc = dichCung(viTriTuVi, 8); n(viTriVuKhuc, S.saoVuKhuc);
    const viTriThaiDuong = dichCung(viTriTuVi, 9); n(viTriThaiDuong, S.saoThaiDuong);
    const viTriThienCo = dichCung(viTriTuVi, 11); n(viTriThienCo, S.saoThienCo);
    const viTriThienPhu = dichCung(3, 3 - viTriTuVi); n(viTriThienPhu, S.saoThienPhu);
    const viTriThaiAm = dichCung(viTriThienPhu, 1); n(viTriThaiAm, S.saoThaiAm);
    const viTriThamLang = dichCung(viTriThienPhu, 2); n(viTriThamLang, S.saoThamLang);
    const viTriCuMon = dichCung(viTriThienPhu, 3); n(viTriCuMon, S.saoCuMon);
    const viTriThienTuong = dichCung(viTriThienPhu, 4); n(viTriThienTuong, S.saoThienTuong);
    const viTriThienLuong = dichCung(viTriThienPhu, 5); n(viTriThienLuong, S.saoThienLuong);
    const viTriThatSat = dichCung(viTriThienPhu, 6); n(viTriThatSat, S.saoThatSat);
    const viTriPhaQuan = dichCung(viTriThienPhu, 10); n(viTriPhaQuan, S.saoPhaQuan);
    const viTriLocTon = thienCan[canNam].vitriDiaBan; n(viTriLocTon, S.saoLocTon, S.saoBacSy);
    const adnn = gioiTinh * amDuongNamSinh;
    const vongLoc = [S.saoLucSi, S.saoThanhLong, S.saoTieuHao, S.saoTuongQuan, S.saoTauThu, S.saoPhiLiem, S.saoHyThan, S.saoBenhPhu, S.saoDaiHao, S.saoPhucBinh, S.saoQuanPhu2];
    vongLoc.forEach((s, i) => n(dichCung(viTriLocTon, (i + 1) * adnn), s));
    const viTriThaiTue = chiNam; n(viTriThaiTue, S.saoThaiTue);
    n(dichCung(viTriThaiTue, 1), S.saoThieuDuong, S.saoThienKhong);
    n(dichCung(viTriThaiTue, 2), S.saoTangMon);
    n(dichCung(viTriThaiTue, 3), S.saoThieuAm);
    n(dichCung(viTriThaiTue, 4), S.saoQuanPhu3);
    n(dichCung(viTriThaiTue, 5), S.saoTuPhu, S.saoNguyetDuc);
    n(dichCung(viTriThaiTue, 6), S.saoTuePha);
    n(dichCung(viTriThaiTue, 7), S.saoLongDuc);
    n(dichCung(viTriThaiTue, 8), S.saoBachHo);
    n(dichCung(viTriThaiTue, 9), S.saoPhucDuc, S.saoThienDuc);
    n(dichCung(viTriThaiTue, 10), S.saoDieuKhach);
    n(dichCung(viTriThaiTue, 11), S.saoTrucPhu);
    const viTriTrangSinh = timTrangSinh(cucSo); n(viTriTrangSinh, S.saoTrangSinh);
    [S.saoMocDuc, S.saoQuanDoi, S.saoLamQuan, S.saoDeVuong, S.saoSuy, S.saoBenh, S.saoTu, S.saoMo, S.saoTuyet].forEach((s, i) => n(dichCung(viTriTrangSinh, adnn * (i + 1)), s));
    n(dichCung(viTriTrangSinh, adnn * -2), S.saoThai);
    n(dichCung(viTriTrangSinh, adnn * -1), S.saoDuong);
    n(dichCung(viTriLocTon, -1), S.saoDaLa);
    const viTriKinhDuong = dichCung(viTriLocTon, 1); n(viTriKinhDuong, S.saoKinhDuong);
    const viTriDiaKiep = dichCung(11, gioSinh); n(viTriDiaKiep, S.saoDiaKiep);
    n(dichCung(12, 12 - viTriDiaKiep), S.saoDiaKhong);
    const [viTriHoaTinh, viTriLinhTinh] = timHoaLinh(chiNam, gioSinh, gioiTinh, amDuongNamSinh);
    n(viTriHoaTinh, S.saoHoaTinh); n(viTriLinhTinh, S.saoLinhTinh);
    const viTriLongTri = dichCung(5, chiNam - 1); n(viTriLongTri, S.saoLongTri);
    n(dichCung(2, 2 - viTriLongTri), S.saoPhuongCac, S.saoGiaiThan);
    const viTriTaPhu = dichCung(5, tt - 1); n(viTriTaPhu, S.saoTaPhu);
    const viTriHuuBat = dichCung(2, 2 - viTriTaPhu); n(viTriHuuBat, S.saoHuuBat);
    const viTriVanKhuc = dichCung(5, gioSinh - 1); n(viTriVanKhuc, S.saoVanKhuc);
    const viTriVanXuong = dichCung(2, 2 - viTriVanKhuc); n(viTriVanXuong, S.saoVanXuong);
    const viTriTamThai = dichCung(5, tt + nn - 2); n(viTriTamThai, S.saoTamThai);
    n(dichCung(2, 2 - viTriTamThai), S.saoBatToa);
    const viTriAnQuang = dichCung(viTriVanXuong, nn - 2); n(viTriAnQuang, S.saoAnQuang);
    n(dichCung(2, 2 - viTriAnQuang), S.saoThienQuy);
    const viTriThienKhoi = timThienKhoi(canNam); n(viTriThienKhoi, S.saoThienKhoi);
    n(dichCung(5, 5 - viTriThienKhoi), S.saoThienViet);
    n(dichCung(7, chiNam - 1), S.saoThienHu);
    n(dichCung(7, -chiNam + 1), S.saoThienKhoc);
    n(dichCung(db.cungMenh, chiNam - 1), S.saoThienTai);
    n(dichCung(db.cungThan, chiNam - 1), S.saoThienTho);
    const viTriHongLoan = dichCung(4, -chiNam + 1); n(viTriHongLoan, S.saoHongLoan);
    n(dichCung(viTriHongLoan, 6), S.saoThienHy);
    const [viTriThienQuan, viTriThienPhuc] = timThienQuanThienPhuc(canNam);
    n(viTriThienQuan, S.saoThienQuan); n(viTriThienPhuc, S.saoThienPhuc);
    const viTriThienHinh = dichCung(10, tt - 1); n(viTriThienHinh, S.saoThienHinh);
    n(dichCung(viTriThienHinh, 4), S.saoThienRieu, S.saoThienY);
    const viTriCoThan = timCoThan(chiNam); n(viTriCoThan, S.saoCoThan);
    n(dichCung(viTriCoThan, -4), S.saoQuaTu);
    const viTriVanTinh = dichCung(viTriKinhDuong, 2); n(viTriVanTinh, S.saoVanTinh);
    const viTriDuongPhu = dichCung(viTriVanTinh, 2); n(viTriDuongPhu, S.saoDuongPhu);
    n(dichCung(viTriDuongPhu, 3), S.saoQuocAn);
    n(dichCung(viTriVanKhuc, 2), S.saoThaiPhu);
    n(dichCung(viTriVanKhuc, -2), S.saoPhongCao);
    n(placementProfile === "tracuutuvi_reference" ? dichCung(9, tt - 1) : dichCung(9, 2 * tt - 2), S.saoThienGiai);
    n(dichCung(viTriTaPhu, 3), S.saoDiaGiai);
    n(5, S.saoThienLa);
    n(11, S.saoDiaVong);
    n(db.cungNoboc, S.saoThienThuong);
    n(db.cungTatAch, S.saoThienSu);
    const viTriThienMa = timThienMa(chiNam); n(viTriThienMa, S.saoThienMa);
    n(dichCung(viTriThienMa, 2), S.saoHoaCai);
    const viTriKiepSat = dichCung(viTriThienMa, 3); n(viTriKiepSat, S.saoKiepSat);
    n(dichCung(viTriKiepSat, 4), S.saoDaoHoa);
    n(timPhaToai(chiNam, placementProfile), S.saoPhaToai);
    n(dichCung(chiNam, -tt + gioSinh), S.saoDauQuan);
    let loc, quyen, khoa, ky;
    switch (canNam) {
      case 1: [loc, quyen, khoa, ky] = [viTriLiemTrinh, viTriPhaQuan, viTriVuKhuc, viTriThaiDuong]; break;
      case 2: [loc, quyen, khoa, ky] = [viTriThienCo, viTriThienLuong, viTriTuVi, viTriThaiAm]; break;
      case 3: [loc, quyen, khoa, ky] = [viTriThienDong, viTriThienCo, viTriVanXuong, viTriLiemTrinh]; break;
      case 4: [loc, quyen, khoa, ky] = [viTriThaiAm, viTriThienDong, viTriThienCo, viTriCuMon]; break;
      case 5: [loc, quyen, khoa, ky] = [viTriThamLang, viTriThaiAm, viTriHuuBat, viTriThienCo]; break;
      case 6: [loc, quyen, khoa, ky] = [viTriVuKhuc, viTriThamLang, viTriThienLuong, viTriVanKhuc]; break;
      case 7: [loc, quyen] = [viTriThaiDuong, viTriVuKhuc];
        [khoa, ky] = tuHoaMethod === "toan_tap" ? [viTriThaiAm, viTriThienDong] : [viTriThienDong, viTriThaiAm]; break;
      case 8: [loc, quyen, khoa, ky] = [viTriCuMon, viTriThaiDuong, viTriVanKhuc, viTriVanXuong]; break;
      case 9: [loc, quyen, khoa, ky] = [viTriThienLuong, viTriTuVi, tuHoaMethod === "toan_thu" ? viTriThienPhu : viTriTaPhu, viTriVuKhuc]; break;
      case 10: [loc, quyen, khoa, ky] = [viTriPhaQuan, viTriCuMon, viTriThaiAm, viTriThamLang]; break;
      default: throw new Error("UnboundLocalError");
    }
    n(loc, S.saoHoaLoc); n(quyen, S.saoHoaQuyen); n(khoa, S.saoHoaKhoa); n(ky, S.saoHoaKy);
    const [viTriLuuHa, viTriThienTru] = timLuuTru(canNam);
    n(viTriLuuHa, S.saoLuuHa); n(viTriThienTru, S.saoThienTru);
    nhapTuan(db, ...timTuan(canNam, chiNam));
    nhapTriet(db, ...timTriet(canNam));
    return db;
  }

  const api = { SAO, dacTinhSao, cungDiaBan, diaBan, nhapSao, lapThienBan, lapDiaBan };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.DiaBan = api;
  if (isNode) module.exports = api;
})(typeof self !== "undefined" ? self : this);
