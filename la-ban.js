/* La bàn 24 sơn: phần tính toán, không đụng tới trang (cảm biến và giao diện ở la-ban-ui.js).
 * - Độ tính theo Bắc từ như la kinh: 0 là Bắc, tăng theo chiều kim đồng hồ.
 * - Mỗi sơn rộng 15°. Tính từ giữa sơn: không quá 3° là chính hướng, không quá 6° là kiêm hướng, 1,5° sát ranh giới
 *   là không vong (đại không vong: ranh giới hai cung; tiểu không vong: ranh giới hai sơn cùng cung).
 * - 120 phân kim: mỗi sơn 5 ô, mỗi ô 3°. Can Bính, Đinh, Canh, Tân là vượng tướng, dùng được.
 * - Cung mệnh, du niên lấy của lich-ngay-tot.js; nạp âm, ngũ hành lấy của van-han.js, nên mọi tab ra cùng kết quả.
 */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const L = root.LichNgayTot || (typeof require === "function" ? require("./lich-ngay-tot.js") : null);
  const V = root.VanHan || (typeof require === "function" ? require("./van-han.js") : null);
  const RAD = Math.PI / 180;

  /* ---------- Góc và số ---------- */
  const chuanGoc = (d) => (d >= 0 && d < 360 ? d : ((d % 360) + 360) % 360); // đã nằm trong khoảng thì giữ nguyên, khỏi sinh số lẻ 184,10000000000002
  /** Hiệu góc có dấu a − b, trong khoảng (−180, 180]. */
  const lechGoc = (a, b) => { const d = chuanGoc(a - b); return d > 180 ? d - 360 : d; };
  /** Làm tròn 1 số lẻ; 359,96 thành 0 chứ không phải 360. */
  const lamTron = (d) => (Math.round(chuanGoc(d) * 10) % 3600) / 10;
  const soVN = (n) => n.toFixed(1).replace(".", ",");
  const doChu = (d) => `${soVN(lamTron(d))}°`;
  /** Đọc số độ người dùng gõ: "184,1", "184.1°", "184°30'". Không phải số từ 0 đến 360 thì trả về null. */
  function docDo(chu) {
    const m = /^\s*(\d{1,3})(?:[.,](\d{1,4}))?\s*(?:°\s*(?:(\d{1,2})\s*['′’])?)?\s*$/.exec(String(chu ?? ""));
    if (!m || (m[2] && m[3]) || Number(m[3] || 0) >= 60) return null;
    const d = Number(`${m[1]}.${m[2] || 0}`) + Number(m[3] || 0) / 60;
    return d > 360 ? null : d === 360 ? 0 : d;
  }

  /* ---------- 8 cung, 24 sơn ---------- */
  // hao: hào sơ, trung, thượng; 1 là liền, 0 là đứt.
  const CUNG = [
    ["Khảm", "Bắc", [0, 1, 0], "Đông tứ"], ["Cấn", "Đông Bắc", [0, 0, 1], "Tây tứ"], ["Chấn", "Đông", [1, 0, 0], "Đông tứ"], ["Tốn", "Đông Nam", [0, 1, 1], "Đông tứ"],
    ["Ly", "Nam", [1, 0, 1], "Đông tứ"], ["Khôn", "Tây Nam", [0, 0, 0], "Tây tứ"], ["Đoài", "Tây", [1, 1, 0], "Tây tứ"], ["Càn", "Tây Bắc", [1, 1, 1], "Tây tứ"],
  ].map(([ten, huong, hao, nhom], i) => ({ ten, huong, hao, nhom, tam: i * 45 }));
  // Từ Tý theo chiều kim đồng hồ. Số cuối là thứ tự thiên can (Giáp = 0) của sơn can; sơn chẵn là 12 địa chi.
  const SON = [
    ["Tý", "子", "Thủy"], ["Quý", "癸", "Thủy", 9], ["Sửu", "丑", "Thổ"], ["Cấn", "艮", "Thổ"], ["Dần", "寅", "Mộc"], ["Giáp", "甲", "Mộc", 0],
    ["Mão", "卯", "Mộc"], ["Ất", "乙", "Mộc", 1], ["Thìn", "辰", "Thổ"], ["Tốn", "巽", "Mộc"], ["Tỵ", "巳", "Hỏa"], ["Bính", "丙", "Hỏa", 2],
    ["Ngọ", "午", "Hỏa"], ["Đinh", "丁", "Hỏa", 3], ["Mùi", "未", "Thổ"], ["Khôn", "坤", "Thổ"], ["Thân", "申", "Kim"], ["Canh", "庚", "Kim", 6],
    ["Dậu", "酉", "Kim"], ["Tân", "辛", "Kim", 7], ["Tuất", "戌", "Thổ"], ["Càn", "乾", "Kim"], ["Hợi", "亥", "Thủy"], ["Nhâm", "壬", "Thủy", 8],
  ].map(([ten, han, hanh, can], i) => ({ i, ten, han, hanh, can, chi: i % 2 === 0 ? i / 2 : undefined, tam: i * 15, cung: CUNG[Math.floor(((i + 1) % 24) / 3)] }));
  const sonTai = (d) => SON[Math.floor(chuanGoc(d + 7.5) / 15) % 24];

  /** Vị trí trong sơn: loại (chinh, kiem, tieu, dai), sơn kề bên mà hướng đang lệch về, độ lệch khỏi giữa sơn. */
  function tuyenTai(d) {
    const son = sonTai(d), l = lechGoc(d, son.tam), lech = Math.abs(l);
    const ke = SON[(son.i + (l < 0 ? 23 : 1)) % 24];
    return { loai: lech <= 3 ? "chinh" : lech <= 6 ? "kiem" : ke.cung === son.cung ? "tieu" : "dai", ke, lech };
  }

  /** Ô phân kim thứ o (0–4) của một sơn. Sơn can, sơn quái dùng địa chi của sơn chi đứng trước (Quý dùng Tý, Cấn dùng Sửu). */
  function phanKim(son, o) {
    const chi = Math.floor(son / 2), can = 2 * o + (chi % 2), vuong = o === 1 || o === 3;
    const nam = 1984 + (((6 * can - 5 * chi) % 60) + 60) % 60; // năm có cùng can chi trong vòng 60 bắt đầu từ Giáp Tý 1984
    const na = V.napAm(nam);
    return { ten: V.canChiNam(nam), napAm: na.ten, hanh: na.hanh, vuong, loai: vuong ? "vượng tướng" : o === 2 ? "quy giáp không vong" : can % 2 ? "hư âm" : "cô dương" };
  }
  function phanKimTai(d) {
    const son = sonTai(d);
    return phanKim(son.i, Math.min(4, Math.max(0, Math.floor((lechGoc(d, son.tam) + 7.5) / 3))));
  }

  /* ---------- Theo tuổi ---------- */
  /** nam: năm sinh âm lịch; gioi: 1 là nam, −1 là nữ. */
  function tuoi(nam, gioi) {
    const menh = L.cungMenh(nam, gioi), duNien = {};
    [...menh.huongTot, ...menh.huongXau].forEach((h, i) => { duNien[h.huong] = { ten: h.ten, tot: h.tot, y: h.y, hang: i + 1 }; });
    return { nam, gioi: Number(gioi) === 1 ? 1 : -1, canChi: L.canChiYear(nam), tenNam: V.canChiNam(nam), napAm: V.napAm(nam), menh, nhom: menh.nhom.replace(" mệnh", ""), duNien };
  }

  // Cùng bảng với bat-tu-mo-rong.js (có test so hai bên).
  const LOC = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0], VAN_XUONG = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3];
  const QUY_NHAN = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]];
  const DICH_MA = [2, 11, 8, 5]; // theo nhóm tam hợp: Thân Tý Thìn, Tỵ Dậu Sửu, Dần Ngọ Tuất, Hợi Mão Mùi
  const HINH = [[2, 5, 8], [1, 10, 7], [0, 3]];

  /** Sao và quan hệ can chi giữa một sơn với tuổi. Sơn quái (Càn, Khôn, Cấn, Tốn) không có can chi nên trả về rỗng. */
  function dauCuaSon(son, { can, chi }) {
    const ds = [], canTuoi = V.CAN[can], chiTuoi = V.CHI[chi];
    const them = (dk, ten, tot, giai) => { if (dk) ds.push({ ten, tot, giai }); };
    if (son.can !== undefined) {
      const cach = Math.abs(son.can - can);
      them(cach === 5, "Can hợp", true, `${son.ten} hợp can ${canTuoi}`);
      them(cach === 6, "Can xung", false, `${son.ten} xung can ${canTuoi}`);
    }
    if (son.chi !== undefined) {
      const c = son.chi, trung = c === chi;
      them(LOC[can] === c, "Lộc", true, `Lộc của can ${canTuoi}`);
      them(QUY_NHAN[can].includes(c), "Quý nhân", true, `Thiên Ất quý nhân của can ${canTuoi}`);
      them(DICH_MA[chi % 4] === c, "Dịch mã", true, `Dịch mã của tuổi ${chiTuoi}`);
      them(VAN_XUONG[can] === c, "Văn xương", true, `Văn xương của can ${canTuoi}, hợp học hành`);
      them(!trung && c % 4 === chi % 4, "Tam hợp", true, `${son.ten} tam hợp với tuổi ${chiTuoi}`);
      them((c + chi) % 12 === 1, "Lục hợp", true, `${son.ten} lục hợp với tuổi ${chiTuoi}`);
      them(Math.abs(c - chi) === 6, "Xung", false, `${son.ten} lục xung với tuổi ${chiTuoi}`);
      them((c + chi) % 12 === 7, "Hại", false, `${son.ten} lục hại với tuổi ${chiTuoi}`);
      them(!trung && HINH.some((h) => h.includes(c) && h.includes(chi)), "Hình", false, `${son.ten} tương hình với tuổi ${chiTuoi}`);
      them(trung && [4, 6, 9, 11].includes(c), "Tự hình", false, `${son.ten} tự hình với tuổi ${chiTuoi}`);
    }
    return ds;
  }

  /** Hành của sơn hoặc phân kim so với mệnh nạp âm của người. */
  function hanhVoiMenh(hanh, menh) {
    return {
      dong: { tot: true, giai: `cùng hành ${menh}` }, sinh: { tot: true, giai: `${hanh} sinh mệnh ${menh}` }, biKhac: { tot: true, giai: `mệnh ${menh} khắc ${hanh}` },
      duocSinh: { tot: false, giai: `mệnh ${menh} sinh ${hanh}, bị hao` }, khac: { tot: false, giai: `${hanh} khắc mệnh ${menh}` },
    }[V.quanHeHanh(hanh, menh)];
  }

  /* ---------- Một số đo ---------- */
  /** huong: độ của phía trước nhà; t: kết quả của tuoi(), hoặc null khi chưa biết tuổi. */
  function phanTich(huong, t) {
    const h = chuanGoc(huong), doToa = chuanGoc(h + 180), sonHuong = sonTai(h), sonToa = sonTai(doToa), pk = phanKimTai(doToa);
    return {
      do: h, doToa, sonHuong, sonToa, tuyen: tuyenTai(h), phanKim: pk,
      theoTuoi: t ? {
        duNien: t.duNien[sonHuong.cung.huong], dauHuong: dauCuaSon(sonHuong, t.canChi), dauToa: dauCuaSon(sonToa, t.canChi),
        sonHuong: hanhVoiMenh(sonHuong.hanh, t.napAm.hanh), phanKim: hanhVoiMenh(pk.hanh, t.napAm.hanh), cungNhom: sonToa.cung.nhom === t.nhom,
      } : null,
    };
  }
  function taTuyen({ loai, ke, lech }) {
    return { chinh: "chính hướng", kiem: `kiêm ${ke.ten} ${soVN(lech)}°`, tieu: "tiểu không vong", dai: "đại không vong" }[loai];
  }
  const taToaHuong = (s) => `Tọa ${s.sonToa.ten} hướng ${s.sonHuong.ten}, ${taTuyen(s.tuyen)}`;
  /** Điều cần tránh ở số đo này, quan trọng đứng trước. */
  function luuY(s) {
    const y = [];
    if (s.tuyen.loai === "dai") y.push(`Đại không vong, sát ranh giới cung ${s.sonHuong.cung.ten} và ${s.tuyen.ke.cung.ten}: nên tránh`);
    if (s.tuyen.loai === "tieu") y.push(`Tiểu không vong, sát ranh giới sơn ${s.sonHuong.ten} và ${s.tuyen.ke.ten}: nên tránh`);
    const xau = (dau, truoc) => dau.filter((d) => !d.tot).forEach((d) => y.push(`${truoc} ${d.giai}`));
    if (s.theoTuoi) { xau(s.theoTuoi.dauToa, "Tọa"); xau(s.theoTuoi.dauHuong, "Hướng"); }
    return y;
  }
  /** Bản chữ của một số đo, để dán vào Zalo hoặc ghi chú. */
  function banChu(s, t, luc) {
    const hai = (n) => String(n).padStart(2, "0"), ke = (dau) => dau.map((d) => d.ten).join(", ") || "bình thường";
    const dong = [
      `Hướng ${doChu(s.do)} (Bắc từ): ${taToaHuong(s).replace("Tọa", "tọa")}`,
      `Cung ${s.sonHuong.cung.ten} (${s.sonHuong.cung.huong}). Phân kim tọa ${s.phanKim.ten}, ${s.phanKim.napAm}: ${s.phanKim.vuong ? "dùng được" : "không dùng"}`,
    ];
    if (t && s.theoTuoi) {
      dong.push(`Tuổi ${t.tenNam} ${t.nam}, ${t.gioi === 1 ? "nam" : "nữ"}, mệnh ${t.menh.ten}: ${s.theoTuoi.duNien.ten} (${s.theoTuoi.duNien.tot ? "hướng tốt" : "hướng xấu"})`,
        `Sơn hướng: ${ke(s.theoTuoi.dauHuong)}. Sơn tọa: ${ke(s.theoTuoi.dauToa)}`);
    }
    dong.push(`Đo lúc ${hai(luc.getHours())}:${hai(luc.getMinutes())} ngày ${luc.getDate()}/${luc.getMonth() + 1}/${luc.getFullYear()}`);
    return dong.join("\n");
  }

  /* ---------- Số của cảm biến ---------- */
  /** Hướng la bàn từ góc Euler Z-X'-Y'' của trình duyệt. Máy nằm phẳng: hướng của đỉnh máy. Máy dựng đứng: hướng camera sau nhìn tới. */
  function huongTuEuler(alpha, beta, gamma) {
    const a = alpha * RAD, b = beta * RAD, g = gamma * RAD, { sin, cos } = Math;
    const [dong, bac] = Math.abs(sin(b)) < 0.8
      ? [-sin(a) * cos(b), cos(a) * cos(b)]
      : [-sin(g) * cos(a) - cos(g) * sin(b) * sin(a), -sin(g) * sin(a) + cos(g) * sin(b) * cos(a)];
    return chuanGoc(Math.atan2(dong, bac) / RAD);
  }
  /** Lọc rung trên vectơ đơn vị: đứng yên thì mịn, quay nhanh thì bám sát. Gọi cap(góc, giờ ms) trả về góc đã lọc. */
  class BoLoc {
    constructor() { this.x = 0; this.y = 0; this.luc = -Infinity; this.kq = 0; }
    cap(goc, luc) {
      const dt = luc - this.luc, x = Math.sin(goc * RAD), y = Math.cos(goc * RAD);
      this.luc = luc;
      const k = dt > 1000 ? 1 : 1 - Math.exp(-dt / (360 - 25 * Math.min(12, Math.abs(lechGoc(goc, this.kq)))));
      this.x += (x - this.x) * k; this.y += (y - this.y) * k;
      return (this.kq = chuanGoc(Math.atan2(this.x, this.y) / RAD));
    }
  }

  const api = {
    VERSION, CUNG, SON, chuanGoc, lechGoc, lamTron, soVN, doChu, docDo, sonTai, tuyenTai, phanKim, phanKimTai,
    tuoi, dauCuaSon, hanhVoiMenh, phanTich, taTuyen, taToaHuong, luuY, banChu, huongTuEuler, BoLoc,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LaBan = api;
})(typeof window !== "undefined" ? window : globalThis);
