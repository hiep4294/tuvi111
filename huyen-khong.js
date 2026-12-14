/* Huyền Không phi tinh (Tam nguyên cửu vận) — chạy trên trình duyệt.
 * - Vận 20 năm, vận 1 bắt đầu năm 1864 (vận 9: 2024–2043), năm tính từ Lập xuân.
 * - Vận bàn: sao vận nhập trung cung, bay thuận theo Lạc thư (5→6→7→8→9→1→2→3→4).
 * - Sơn tinh, hướng tinh: sao vận bàn ở cung tọa, cung hướng nhập trung; bay thuận nếu sơn cùng
 *   vị trí (địa, thiên, nhân nguyên) trong quẻ của sao đó là dương, nghịch nếu âm. Sao 5 mượn quẻ của vận.
 * - Niên tinh, nguyệt tinh: bay thuận; nguyệt tinh tính theo tiết khí (tháng Dần bắt đầu Lập xuân).
 * Thế quái (kiêm hướng) theo khẩu quyết phổ biến, dùng khi hướng cách ranh giới sơn dưới 3°.
 */
(function (root) {
  "use strict";
  const VERSION = "1.2.0";
  const L = root.LichNgayTot || (typeof require === "function" ? require("./lich-ngay-tot.js") : null);

  // 8 cung theo chiều kim đồng hồ, bắt đầu từ Nhâm (337,5°). so = số Lạc thư.
  const CUNG = [
    { so: 1, quai: "Khảm", huong: "Bắc", son: ["Nhâm", "Tý", "Quý"] },
    { so: 8, quai: "Cấn", huong: "Đông Bắc", son: ["Sửu", "Cấn", "Dần"] },
    { so: 3, quai: "Chấn", huong: "Đông", son: ["Giáp", "Mão", "Ất"] },
    { so: 4, quai: "Tốn", huong: "Đông Nam", son: ["Thìn", "Tốn", "Tỵ"] },
    { so: 9, quai: "Ly", huong: "Nam", son: ["Bính", "Ngọ", "Đinh"] },
    { so: 2, quai: "Khôn", huong: "Tây Nam", son: ["Mùi", "Khôn", "Thân"] },
    { so: 7, quai: "Đoài", huong: "Tây", son: ["Canh", "Dậu", "Tân"] },
    { so: 6, quai: "Càn", huong: "Tây Bắc", son: ["Tuất", "Càn", "Hợi"] },
  ];
  const BY_SO = Object.fromEntries(CUNG.map((c) => [c.so, c]));
  BY_SO[5] = { so: 5, quai: "Trung cung", huong: "Giữa nhà", son: [] };
  const NGUYEN = ["Địa nguyên", "Thiên nguyên", "Nhân nguyên"];
  // Âm dương của 3 sơn trong quẻ: Khảm, Ly, Chấn, Đoài là + − −; Khôn, Cấn, Tốn, Càn là − + +.
  const AM_DUONG = (so) => ([1, 3, 7, 9].includes(so) ? [1, -1, -1] : [-1, 1, 1]);
  const DUONG_BAY = [5, 6, 7, 8, 9, 1, 2, 3, 4];

  const SAO = {
    1: { ten: "Nhất Bạch", hanh: "Thủy", mau: "Trắng", y: "Tham Lang: học hành, danh tiếng, đào hoa" },
    2: { ten: "Nhị Hắc", hanh: "Thổ", mau: "Đen", y: "Cự Môn: bệnh tật khi suy, điền sản khi vượng" },
    3: { ten: "Tam Bích", hanh: "Mộc", mau: "Xanh biếc", y: "Lộc Tồn: thị phi, kiện tụng, trộm cắp" },
    4: { ten: "Tứ Lục", hanh: "Mộc", mau: "Xanh lục", y: "Văn Khúc: văn chương, thi cử" },
    5: { ten: "Ngũ Hoàng", hanh: "Thổ", mau: "Vàng", y: "Liêm Trinh: tai họa, bệnh nặng, nên để yên" },
    6: { ten: "Lục Bạch", hanh: "Kim", mau: "Trắng", y: "Vũ Khúc: quyền lực, thăng tiến" },
    7: { ten: "Thất Xích", hanh: "Kim", mau: "Đỏ", y: "Phá Quân: hao tài, trộm cắp, miệng lưỡi" },
    8: { ten: "Bát Bạch", hanh: "Thổ", mau: "Trắng", y: "Tả Phù: tài lộc, nhà đất" },
    9: { ten: "Cửu Tử", hanh: "Hỏa", mau: "Tím", y: "Hữu Bật: hỷ sự, danh vọng" },
  };

  const mod = (a, n) => ((a % n) + n) % n;
  const star = (n) => mod(n - 1, 9) + 1;

  /** Bay một bàn: trả về { [số cung Lạc thư]: sao }. */
  function bay(trung, thuan = true) {
    const ban = {};
    DUONG_BAY.forEach((cung, i) => { ban[cung] = star(thuan ? trung + i : trung - i); });
    return ban;
  }

  function vanCuaNam(nam) { return mod(Math.floor((nam - 1864) / 20), 9) + 1; }
  /** Năm bắt đầu, kết thúc của vận trong tam nguyên 1864–2043. */
  function namCuaVan(van) { const tu = 1864 + (van - 1) * 20; return { tu, den: tu + 19 }; }

  function sonTheoDo(doHuong) {
    const d = mod(Number(doHuong), 360);
    const k = Math.floor(mod(d - 337.5, 360) / 15);
    const cung = CUNG[Math.floor(k / 3)];
    const vt = k % 3;
    const trongSon = mod(d - 337.5, 15);
    const canhRanh = Math.min(trongSon, 15 - trongSon);
    return { do: d, cung, viTri: vt, ten: cung.son[vt], nguyen: NGUYEN[vt], canhRanh, xuatQuai: canhRanh < 3 && (vt === 0 ? trongSon < 3 : vt === 2 && trongSon > 12) };
  }

  // Thế quái (kiêm hướng), khẩu quyết phổ biến: Tý Quý Giáp Thân Tham Lang (1); Khôn Nhâm Ất Mão Mùi Cự Môn (2);
  // Tuất Càn Hợi Thìn Tốn Tỵ Vũ Khúc (6); Cấn Bính Tân Dậu Sửu Phá Quân (7); Dần Ngọ Canh Đinh Hữu Bật (9).
  const THE_QUAI = {};
  [[1, "Tý Quý Giáp Thân"], [2, "Khôn Nhâm Ất Mão Mùi"], [6, "Tuất Càn Hợi Thìn Tốn Tỵ"], [7, "Cấn Bính Tân Dậu Sửu"], [9, "Dần Ngọ Canh Đinh"]]
    .forEach(([sao, ds]) => ds.split(" ").forEach((son) => { THE_QUAI[son] = sao; }));

  /** Lập tinh bàn cho nhà có độ hướng (0–360°, đo từ hướng mặt tiền) theo vận. */
  function tinhBan(doHuong, van, opts = {}) {
    const huong = sonTheoDo(doHuong);
    const toa = sonTheoDo(doHuong + 180);
    const vanBan = bay(van, true);
    const chieu = (soSao, viTri) => {
      const quai = soSao === 5 ? van : soSao;
      return AM_DUONG(quai)[viTri] > 0; // vận 5 hiếm dùng: sao 5 lấy âm dương nhóm Khôn, Cấn, Tốn, Càn
    };
    const sTrung = vanBan[toa.cung.so], hTrung = vanBan[huong.cung.so];
    const sThuan = chieu(sTrung, toa.viTri), hThuan = chieu(hTrung, huong.viTri);
    // Thế quái: sao nhập trung được thay bằng sao theo khẩu quyết của sơn cùng vị trí trong quẻ của sao gốc; chiều bay giữ theo sao gốc.
    const thay = (soSao, viTri) => THE_QUAI[BY_SO[soSao === 5 ? van : soSao].son[viTri]];
    const sNhap = opts.theQuai ? thay(sTrung, toa.viTri) : sTrung;
    const hNhap = opts.theQuai ? thay(hTrung, huong.viTri) : hTrung;
    const sonBan = bay(sNhap, sThuan), huongBan = bay(hNhap, hThuan);
    const sTai = (cung) => sonBan[cung], hTai = (cung) => huongBan[cung];
    const T = toa.cung.so, H = huong.cung.so;
    let cuc;
    if (sTai(T) === van && hTai(H) === van) cuc = { ten: "Vượng sơn vượng hướng", tot: true, y: "Sao vượng của sơn ở tọa, sao vượng của hướng ở hướng: tốt cả nhân đinh và tài lộc." };
    else if (sTai(H) === van && hTai(T) === van) cuc = { ten: "Thượng sơn hạ thủy", tot: false, y: "Sao vượng đảo vị trí: hao người, hao của. Cần phía hướng có núi, phía tọa có nước để hóa giải." };
    else if (sTai(H) === van && hTai(H) === van) cuc = { ten: "Song tinh đáo hướng", tot: null, y: "Hai sao vượng cùng ở hướng: tốt nếu phía hướng vừa có nước vừa có núi, nhà cao hoặc gò phía trước." };
    else if (sTai(T) === van && hTai(T) === van) cuc = { ten: "Song tinh đáo tọa", tot: null, y: "Hai sao vượng cùng ở tọa: tốt nếu phía sau vừa có núi vừa có nước." };
    else {
      const o = (ban) => BY_SO[DUONG_BAY.find((c) => ban[c] === van)].huong;
      cuc = { ten: "Sao vượng không ở tọa, hướng", tot: false, y: `Sơn tinh vượng ở ${o(sonBan)}, hướng tinh vượng ở ${o(huongBan)}. Nên đặt phòng ngủ, cửa hoặc chỗ sinh hoạt ở các cung đó.` };
    }
    const ngam = [];
    if (sNhap === 5) ngam.push(sThuan ? "Sơn tinh phục ngâm" : "Sơn tinh phản ngâm");
    if (hNhap === 5) ngam.push(hThuan ? "Hướng tinh phục ngâm" : "Hướng tinh phản ngâm");
    const cungs = [...DUONG_BAY].map((so) => ({ so, ...BY_SO[so], van: vanBan[so], sonTinh: sonBan[so], huongTinh: huongBan[so] }));
    return { van, huong, toa, vanBan, sonBan, huongBan, cuc, ngam, cungs, sThuan, hThuan, theQuai: Boolean(opts.theQuai) };
  }

  /** Vận khí của một sao trong vận: vượng, sinh, thoái, suy/tử. */
  function khiSao(sao, van) {
    const d = mod(sao - van, 9);
    if (d === 0) return { ten: "Vượng khí", tot: true };
    if (d === 1 || d === 2) return { ten: "Sinh khí", tot: true };
    if (d === 8) return { ten: "Thoái khí", tot: null };
    return { ten: sao === 5 || sao === 2 || sao === 3 || sao === 7 ? "Sát khí" : "Suy khí", tot: false };
  }

  /** Cách hóa giải phổ biến (tham khảo) cho sao xấu khi không đắc vận. */
  const HOA_GIAI = {
    2: "treo hồ lô đồng hoặc đặt vật kim khí, tránh màu đỏ, vàng",
    3: "dùng màu đỏ, đèn sáng (Hỏa tiết Mộc), tránh cây xanh, nước động",
    5: "treo chuông gió đồng 6 ống hoặc vật kim khí, giữ yên tĩnh, không động thổ",
    7: "đặt bình nước tĩnh, dùng màu xanh nước biển, tránh đồ kim khí sắc nhọn",
  };
  function hoaGiai(sao, van) {
    if (!HOA_GIAI[sao]) return null;
    if (van !== undefined && khiSao(sao, van).tot !== false) return null;
    return HOA_GIAI[sao];
  }

  /** Năm, tháng phong thủy (tính theo tiết khí) của một ngày dương lịch. */
  function namThangTiet(d, m, y) {
    if (!L) return { nam: y, thang: null };
    const lon = L.kinhDoMatTroi(L.jdFromDate(d, m, y));
    const thang = Math.floor(mod(lon - 315, 360) / 30) + 1; // 1 = tháng Dần
    const nam = m <= 2 && thang >= 11 ? y - 1 : y;
    return { nam, thang };
  }

  function sao_nam(nam) { return star(2 - mod(nam, 9)); }
  function nienTinh(nam) { return bay(sao_nam(nam), true); }
  function nguyetTinh(nam, thang) {
    const chi = mod(nam - 4, 12); // 0 = Tý
    const dau = [0, 6, 3, 9].includes(chi) ? 8 : [4, 10, 1, 7].includes(chi) ? 5 : 2;
    return bay(star(dau - (thang - 1)), true);
  }

  /** Thái Tuế, Tuế phá, Tam sát của năm (theo 8 hướng). */
  function satNam(nam) {
    const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
    const chi = mod(nam - 4, 12);
    const huongChi = (c) => CUNG.find((x) => x.son.includes(CHI[c]));
    // Tam sát: Thân Tý Thìn ở Nam; Dần Ngọ Tuất ở Bắc; Hợi Mão Mùi ở Tây; Tỵ Dậu Sửu ở Đông.
    const nhom = [[8, 0, 4, "Nam"], [2, 6, 10, "Bắc"], [11, 3, 7, "Tây"], [5, 9, 1, "Đông"]].find((g) => g.slice(0, 3).includes(chi));
    return {
      chi: CHI[chi],
      thaiTue: `${huongChi(chi).huong} (${CHI[chi]})`,
      tuePha: `${huongChi(mod(chi + 6, 12)).huong} (${CHI[mod(chi + 6, 12)]})`,
      tamSat: nhom[3],
    };
  }

  const api = { VERSION, CUNG, SAO, THE_QUAI, DUONG_BAY, bay, vanCuaNam, namCuaVan, sonTheoDo, tinhBan, khiSao, namThangTiet, nienTinh, nguyetTinh, saoNam: sao_nam, satNam, HOA_GIAI, hoaGiai };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.HuyenKhong = api;
})(typeof window !== "undefined" ? window : globalThis);
