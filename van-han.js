/* Vận hạn từng năm, xem tuổi hợp, ngũ hành ứng dụng — chạy trên trình duyệt.
 * Phép tính dùng tuổi mụ (tuổi âm = năm xem − năm sinh âm lịch + 1).
 * - Sao Cửu diệu, Bát hạn: theo bảng phổ thông ở Việt Nam (chu kỳ 9 sao; hạn chu kỳ 8, tuổi tròn chục giữ hạn của tuổi trước).
 * - Tam tai, Kim lâu (tuổi mụ chia 9 dư 1, 3, 6, 8), Hoang ốc (6 cung, khởi 10 tuổi ở Nhất Cát).
 * - Đẩu quân, lưu nguyệt: phép Nam phái phổ biến (từ cung Thái Tuế đếm nghịch đến tháng sinh, rồi thuận đến giờ sinh).
 * - Tuổi hợp: so mệnh nạp âm, thiên can, địa chi, cung phi Bát trạch và ngũ hành cung phi.
 * - Màu, số: theo hành bản mệnh/Dụng thần, số theo Hà đồ.
 */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const L = root.LichNgayTot || (typeof require === "function" ? require("./lich-ngay-tot.js") : null);

  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const HANH = ["Kim", "Thủy", "Mộc", "Hỏa", "Thổ"]; // thứ tự tương sinh
  const NAP_AM = [
    "Hải Trung Kim", "Lư Trung Hỏa", "Đại Lâm Mộc", "Lộ Bàng Thổ", "Kiếm Phong Kim", "Sơn Đầu Hỏa",
    "Giản Hạ Thủy", "Thành Đầu Thổ", "Bạch Lạp Kim", "Dương Liễu Mộc", "Tuyền Trung Thủy", "Ốc Thượng Thổ",
    "Tích Lịch Hỏa", "Tùng Bách Mộc", "Trường Lưu Thủy", "Sa Trung Kim", "Sơn Hạ Hỏa", "Bình Địa Mộc",
    "Bích Thượng Thổ", "Kim Bạch Kim", "Phú Đăng Hỏa", "Thiên Hà Thủy", "Đại Trạch Thổ", "Thoa Xuyến Kim",
    "Tang Đố Mộc", "Đại Khê Thủy", "Sa Trung Thổ", "Thiên Thượng Hỏa", "Thạch Lựu Mộc", "Đại Hải Thủy",
  ];

  const mod = (a, n) => ((a % n) + n) % n;
  const canIdx = (y) => mod(y + 6, 10);
  const chiIdx = (y) => mod(y + 8, 12);
  const canChiNam = (y) => `${CAN[canIdx(y)]} ${CHI[chiIdx(y)]}`;
  const tuoiMu = (birthLunarYear, year) => year - birthLunarYear + 1;

  function napAm(lunarYear) {
    const c = canIdx(lunarYear), z = chiIdx(lunarYear);
    for (let i = 0; i < 60; i++) {
      if (i % 10 === c && i % 12 === z) {
        const ten = NAP_AM[Math.floor(i / 2)];
        return { ten, hanh: ten.split(" ").pop() };
      }
    }
    return null;
  }

  /* ---------- Ngũ hành ---------- */
  function quanHeHanh(a, b) {
    const ia = HANH.indexOf(a), ib = HANH.indexOf(b);
    if (ia < 0 || ib < 0) return null;
    if (ia === ib) return "dong";
    if (mod(ia + 1, 5) === ib) return "sinh"; // a sinh b
    if (mod(ib + 1, 5) === ia) return "duocSinh"; // b sinh a
    if (mod(ia + 2, 5) === ib) return "khac"; // a khắc b
    return "biKhac"; // b khắc a
  }
  const hanhSinh = (h) => HANH[mod(HANH.indexOf(h) - 1, 5)]; // hành sinh ra h
  const hanhDuocSinh = (h) => HANH[mod(HANH.indexOf(h) + 1, 5)]; // hành h sinh ra
  const hanhKhac = (h) => HANH[mod(HANH.indexOf(h) + 3, 5)]; // hành khắc h
  const hanhBiKhac = (h) => HANH[mod(HANH.indexOf(h) + 2, 5)]; // hành h khắc

  const MAU = {
    Kim: ["trắng", "bạc", "xám", "ánh kim"],
    Thủy: ["đen", "xanh dương đậm", "xanh nước biển"],
    Mộc: ["xanh lá", "xanh lục"],
    Hỏa: ["đỏ", "hồng", "cam", "tím"],
    Thổ: ["vàng đất", "nâu", "be"],
  };
  const SO_HA_DO = { Thủy: [1, 6], Hỏa: [2, 7], Mộc: [3, 8], Kim: [4, 9], Thổ: [5, 0] };

  function mauSoHop(hanh) {
    if (!MAU[hanh]) return null;
    return {
      hanh,
      mauBanMenh: MAU[hanh],
      mauTuongSinh: MAU[hanhSinh(hanh)],
      mauNenTranh: MAU[hanhKhac(hanh)],
      soHop: [...SO_HA_DO[hanh], ...SO_HA_DO[hanhSinh(hanh)]],
      soNenTranh: SO_HA_DO[hanhKhac(hanh)],
      hanhSinh: hanhSinh(hanh),
      hanhKhac: hanhKhac(hanh),
    };
  }

  // Tên theo nghĩa chữ Hán (phép phổ biến). Chỉ chọn chữ có nghĩa gắn rõ với một hành.
  const TEN = {
    Kim: [["Kim", "金", "vàng, kim loại"], ["Ngân", "銀", "bạc"], ["Cương", "鋼", "thép, cứng cỏi"], ["Chung", "鍾", "chuông"], ["Nhuệ", "銳", "sắc bén"], ["Phong", "鋒", "mũi nhọn"], ["Kính", "鏡", "gương"], ["Linh", "鈴", "chuông nhỏ"], ["Xuyến", "釧", "vòng tay"], ["Đoan", "端", "ngay thẳng"]],
    Thủy: [["Hải", "海", "biển"], ["Giang", "江", "sông lớn"], ["Hà", "河", "sông"], ["Hồ", "湖", "hồ"], ["Tuyền", "泉", "suối"], ["Khê", "溪", "khe suối"], ["Uyên", "淵", "vực sâu, uyên bác"], ["Dương", "洋", "đại dương"], ["Băng", "冰", "băng giá"], ["Tuyết", "雪", "tuyết"], ["Sương", "霜", "sương"], ["Vũ", "雨", "mưa"], ["Thanh", "清", "trong sạch"], ["Triều", "潮", "thủy triều"]],
    Mộc: [["Lâm", "林", "rừng"], ["Tùng", "松", "cây thông"], ["Bách", "柏", "cây bách"], ["Mai", "梅", "hoa mai"], ["Đào", "桃", "hoa đào"], ["Liễu", "柳", "cây liễu"], ["Quế", "桂", "cây quế"], ["Lan", "蘭", "hoa lan"], ["Cúc", "菊", "hoa cúc"], ["Trúc", "竹", "cây trúc"], ["Thảo", "草", "cỏ"], ["Hoa", "花", "hoa"], ["Phương", "芳", "hương thơm cỏ hoa"], ["Xuân", "春", "mùa xuân"], ["Đông", "東", "phương Đông"]],
    Hỏa: [["Minh", "明", "sáng"], ["Quang", "光", "ánh sáng"], ["Huy", "輝", "rực rỡ"], ["Nhật", "日", "mặt trời"], ["Ánh", "映", "chiếu sáng"], ["Chiêu", "昭", "sáng tỏ"], ["Hiển", "顯", "hiển hiện"], ["Đan", "丹", "màu đỏ son"], ["Hồng", "紅", "màu đỏ"], ["Viêm", "炎", "nóng, lửa"], ["Hạ", "夏", "mùa hè"], ["Nam", "南", "phương Nam"]],
    Thổ: [["Sơn", "山", "núi"], ["Nham", "岩", "đá núi"], ["Thạch", "石", "đá"], ["Kiên", "堅", "vững chắc"], ["Điền", "田", "ruộng"], ["Thành", "城", "thành lũy"], ["Khôn", "坤", "đất"], ["Trung", "中", "ở giữa"], ["Hoàng", "黃", "màu vàng"], ["Bích", "碧", "ngọc biếc"], ["Côn", "崑", "núi Côn Lôn"], ["Nhạc", "嶽", "núi cao"]],
  };

  function goiYTen(hanh) {
    if (!TEN[hanh]) return null;
    return {
      hanh,
      cungHanh: TEN[hanh].map(([ten, han, nghia]) => ({ ten, han, nghia })),
      hanhSinh: hanhSinh(hanh),
      tenHanhSinh: TEN[hanhSinh(hanh)].map(([ten, han, nghia]) => ({ ten, han, nghia })),
      hanhNenTranh: hanhKhac(hanh),
    };
  }

  function phanHanhTen(ten) {
    const words = String(ten || "").trim().split(/\s+/).filter(Boolean);
    return words.map((w) => {
      const norm = w.normalize("NFC").toLowerCase();
      for (const h of HANH) {
        const hit = TEN[h].find(([t]) => t.toLowerCase() === norm);
        if (hit) return { chu: w, hanh: h, han: hit[1], nghia: hit[2] };
      }
      return { chu: w, hanh: null };
    });
  }

  /* ---------- Vận hạn năm ---------- */
  const CUU_DIEU = {
    "La Hầu": { cat: -2, y: "Sao xấu: dễ dính thị phi, kiện tụng, chuyện tai tiếng; nam kỵ hơn nữ." },
    "Thổ Tú": { cat: -1, y: "Sao trung bình hơi xấu: dễ bị tiểu nhân quấy, việc nhà lủng củng, đi xa nên cẩn thận." },
    "Thủy Diệu": { cat: 1, y: "Sao tốt về tài lộc, đi xa có lợi; nữ cần cẩn thận lời nói và sông nước." },
    "Thái Bạch": { cat: -1, y: "Sao hao tài: dễ mất của, chi tiêu lớn, sức khỏe cần để ý." },
    "Thái Dương": { cat: 2, y: "Sao tốt, nhất là với nam: công việc thuận, có quý nhân; nữ tốt vừa." },
    "Vân Hớn": { cat: -1, y: "Sao trung bình hơi xấu: dễ nóng nảy, va chạm, tranh cãi giấy tờ." },
    "Kế Đô": { cat: -2, y: "Sao xấu, nữ kỵ hơn: dễ buồn phiền, chuyện gia đạo, hao tổn bất ngờ." },
    "Thái Âm": { cat: 2, y: "Sao tốt, nhất là với nữ: thuận việc nhà và tiền bạc; nam tốt vừa." },
    "Mộc Đức": { cat: 2, y: "Sao tốt: hòa thuận, có lộc, hợp việc cưới hỏi, học hành." },
  };
  const CUU_DIEU_NAM = ["La Hầu", "Thổ Tú", "Thủy Diệu", "Thái Bạch", "Thái Dương", "Vân Hớn", "Kế Đô", "Thái Âm", "Mộc Đức"];
  const CUU_DIEU_NU = ["Kế Đô", "Vân Hớn", "Mộc Đức", "Thái Âm", "Thổ Tú", "La Hầu", "Thái Dương", "Thái Bạch", "Thủy Diệu"];

  // Cúng sao giải hạn: bảng phổ thông ở Việt Nam (ngày âm lịch hằng tháng, số đèn, hướng, màu bài vị). Mỗi nơi có thể khác.
  const CUNG_SAO = {
    "La Hầu": { ngay: 8, den: 9, huong: "Bắc", mau: "vàng", vi: "Thiên Cung Thần Thủ La Hầu Tinh Quân" },
    "Thổ Tú": { ngay: 19, den: 5, huong: "Tây", mau: "vàng", vi: "Trung Ương Mậu Kỷ Thổ Đức Tinh Quân" },
    "Thủy Diệu": { ngay: 21, den: 7, huong: "Bắc", mau: "đen", vi: "Bắc Phương Nhâm Quý Thủy Đức Tinh Quân" },
    "Thái Bạch": { ngay: 15, den: 8, huong: "Tây", mau: "trắng", vi: "Tây Phương Canh Tân Kim Đức Thái Bạch Tinh Quân" },
    "Thái Dương": { ngay: 27, den: 12, huong: "Đông", mau: "vàng", vi: "Nhật Cung Thái Dương Thiên Tử Tinh Quân" },
    "Vân Hớn": { ngay: 29, den: 15, huong: "Nam", mau: "đỏ", vi: "Nam Phương Bính Đinh Hỏa Đức Tinh Quân" },
    "Kế Đô": { ngay: 18, den: 21, huong: "Tây", mau: "vàng", vi: "Thiên Vĩ Cung Phân Kế Đô Tinh Quân" },
    "Thái Âm": { ngay: 26, den: 7, huong: "Tây", mau: "vàng", vi: "Nguyệt Cung Thái Âm Hoàng Hậu Tinh Quân" },
    "Mộc Đức": { ngay: 25, den: 20, huong: "Đông", mau: "xanh", vi: "Đông Phương Giáp Ất Mộc Đức Tinh Quân" },
  };

  function saoCuuDieu(tuoi, gender) {
    const list = gender === -1 ? CUU_DIEU_NU : CUU_DIEU_NAM;
    const ten = list[mod(tuoi - 1, 9)];
    return { ten, ...CUU_DIEU[ten], cung: CUNG_SAO[ten] };
  }

  const BAT_HAN = ["Huỳnh Tuyền", "Tam Kheo", "Ngũ Mộ", "Thiên Tinh", "Toán Tận", "Thiên La", "Địa Võng", "Diêm Vương"];
  const BAT_HAN_Y = {
    "Huỳnh Tuyền": "Hạn nặng về sức khỏe, nên giữ gìn, tránh việc mạo hiểm.",
    "Tam Kheo": "Hạn nhẹ: dễ đau nhức tay chân, va quệt.",
    "Ngũ Mộ": "Hạn nhẹ: dễ hao tiền, mất đồ.",
    "Thiên Tinh": "Hạn nhẹ: dễ vướng thị phi, giấy tờ, tranh chấp.",
    "Toán Tận": "Hạn nặng về tiền bạc, dễ hao tài lớn.",
    "Thiên La": "Hạn vừa: tinh thần bất an, việc dễ rối.",
    "Địa Võng": "Hạn vừa: dễ dính chuyện pháp lý, tiếng xấu.",
    "Diêm Vương": "Hạn nặng: nên chú ý sức khỏe người thân và bản thân.",
  };
  function batHan(tuoi, gender) {
    // Từ 10 tuổi trở đi: mỗi năm tiến một hạn, riêng tuổi tròn chục giữ hạn của năm trước.
    const steps = (tuoi - 10) - (Math.floor(tuoi / 10) - 1);
    const idx = gender === -1 ? mod(4 - steps, 8) : mod(steps, 8);
    const ten = BAT_HAN[idx];
    return { ten, y: BAT_HAN_Y[ten], tinCay: tuoi >= 10 };
  }

  // Tam tai: theo nhóm tam hợp của tuổi.
  const TAM_TAI = { 8: [2, 3, 4], 0: [2, 3, 4], 4: [2, 3, 4], 2: [8, 9, 10], 6: [8, 9, 10], 10: [8, 9, 10], 5: [11, 0, 1], 9: [11, 0, 1], 1: [11, 0, 1], 11: [5, 6, 7], 3: [5, 6, 7], 7: [5, 6, 7] };
  function tamTai(birthLunarYear, year) {
    const years = TAM_TAI[chiIdx(birthLunarYear)];
    const pos = years.indexOf(chiIdx(year));
    return { pham: pos >= 0, namThu: pos + 1, cacNam: years.map((z) => CHI[z]) };
  }

  const KIM_LAU = { 1: "Kim lâu thân (hại bản thân)", 3: "Kim lâu thê (hại vợ/chồng)", 6: "Kim lâu tử (hại con)", 8: "Kim lâu lục súc (hại vật nuôi, làm ăn)" };
  function kimLau(tuoi) {
    const du = mod(tuoi, 9);
    return { pham: Boolean(KIM_LAU[du]), du, ten: KIM_LAU[du] || "" };
  }

  const HOANG_OC = [
    { ten: "Nhất Cát", tot: true }, { ten: "Nhì Nghi", tot: true }, { ten: "Tam Địa Sát", tot: false },
    { ten: "Tứ Tấn Tài", tot: true }, { ten: "Ngũ Thọ Tử", tot: false }, { ten: "Lục Hoang Ốc", tot: false },
  ];
  function hoangOc(tuoi) {
    const idx = mod(Math.floor(tuoi / 10) - 1 + (tuoi % 10), 6);
    return { ...HOANG_OC[idx], pham: !HOANG_OC[idx].tot };
  }

  // Phạm Thái Tuế: chi tuổi so với chi năm (trực, xung, hình, hại, phá).
  const PHA = [[0, 9], [6, 3], [8, 5], [2, 11], [4, 1], [10, 7]];
  function thaiTue(birthLunarYear, year) {
    const a = chiIdx(birthLunarYear), b = chiIdx(year);
    const loai = [];
    if (a === b) loai.push("Trực Thái Tuế (năm tuổi)");
    if (mod(a - b, 12) === 6) loai.push("Xung Thái Tuế");
    if ((a !== b && pairIn(HINH, a, b)) || (a === b && TU_HINH.includes(a))) loai.push("Hình Thái Tuế");
    if (pairIn(LUC_HAI, a, b)) loai.push("Hại Thái Tuế");
    if (pairIn(PHA, a, b)) loai.push("Phá Thái Tuế");
    return { pham: loai.length > 0, loai, chiNam: CHI[b], chiTuoi: CHI[a] };
  }

  const VAN_SAO = ["", "Nhất Bạch (Thủy, quẻ Khảm)", "Nhị Hắc (Thổ, quẻ Khôn)", "Tam Bích (Mộc, quẻ Chấn)", "Tứ Lục (Mộc, quẻ Tốn)", "Ngũ Hoàng (Thổ, trung cung)", "Lục Bạch (Kim, quẻ Càn)", "Thất Xích (Kim, quẻ Đoài)", "Bát Bạch (Thổ, quẻ Cấn)", "Cửu Tử (Hỏa, quẻ Ly)"];
  /** Tam nguyên cửu vận: chu kỳ 180 năm, mỗi vận 20 năm, mốc 1864 (tính theo năm âm lịch). */
  function tamNguyen(year) {
    const k = (((year - 1864) % 180) + 180) % 180;
    const van = Math.floor(k / 20) + 1;
    const tu = year - (k % 20);
    return { nguyen: ["Thượng", "Trung", "Hạ"][Math.floor((van - 1) / 3)] + " nguyên", van, tu, den: tu + 19, sao: VAN_SAO[van] };
  }

  function vanHanNam(birthLunarYear, gender, year) {
    const tuoi = tuoiMu(birthLunarYear, year);
    return {
      year, canChi: canChiNam(year), tuoi,
      sao: saoCuuDieu(tuoi, gender),
      han: batHan(tuoi, gender),
      tamTai: tamTai(birthLunarYear, year),
      kimLau: kimLau(tuoi),
      hoangOc: hoangOc(tuoi),
      thaiTue: thaiTue(birthLunarYear, year),
      tamNguyen: tamNguyen(year),
    };
  }

  // Đẩu quân (tháng Giêng của năm xem) và cung của 12 tháng. Địa chi đánh số Tý=1…Hợi=12.
  function dauQuan(yearBranch, birthLunarMonth, hourBranch) {
    const m12 = (x) => mod(x - 1, 12) + 1;
    const start = m12(yearBranch - (birthLunarMonth - 1) + (hourBranch - 1));
    return { start, thang: Array.from({ length: 12 }, (_, i) => ({ thang: i + 1, branch: m12(start + i) })) };
  }

  /** Lưu nhật (phép phổ biến): lấy cung lưu nguyệt của tháng âm làm mồng 1, đếm thuận đến ngày xem.
   *  Tháng nhuận dùng như tháng chính cùng số. lunar = { day, month, year } âm lịch. */
  function luuNhat(birthLunarMonth, hourBranch, lunar) {
    const yearBranch = mod(lunar.year + 8, 12) + 1;
    const thang = dauQuan(yearBranch, birthLunarMonth, hourBranch).thang[lunar.month - 1].branch;
    return { thangBranch: thang, branch: mod(thang + lunar.day - 2, 12) + 1 };
  }

  /* ---------- Tuổi hợp ---------- */
  const CAN_HOP = [[0, 5], [1, 6], [2, 7], [3, 8], [4, 9]];
  const CAN_XUNG = [[0, 6], [1, 7], [2, 8], [3, 9]];
  const LUC_HOP = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
  const LUC_HAI = [[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]];
  const HINH = [[2, 5], [5, 8], [2, 8], [1, 10], [10, 7], [1, 7], [0, 3]];
  const TU_HINH = [4, 6, 9, 11];
  const pairIn = (list, a, b) => list.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

  function soCan(a, b) {
    if (pairIn(CAN_HOP, a, b)) return { diem: 2, ket: "Tương hợp" };
    if (pairIn(CAN_XUNG, a, b)) return { diem: 0, ket: "Tương xung" };
    return { diem: 1, ket: "Bình hòa" };
  }
  function soChi(a, b) {
    const notes = [];
    if (a !== b && mod(a - b, 4) === 0) notes.push("Tam hợp");
    if (pairIn(LUC_HOP, a, b)) notes.push("Lục hợp");
    if (mod(a - b, 12) === 6) notes.push("Lục xung");
    if (pairIn(LUC_HAI, a, b)) notes.push("Lục hại");
    if (pairIn(HINH, a, b) || (a === b && TU_HINH.includes(a))) notes.push(a === b ? "Tự hình" : "Tương hình");
    const good = notes.some((n) => n === "Tam hợp" || n === "Lục hợp");
    const bad = notes.some((n) => ["Lục xung", "Lục hại", "Tương hình", "Tự hình"].includes(n));
    const diem = good && !bad ? 2 : bad && !good ? 0 : 1;
    return { diem, ket: notes.length ? notes.join(", ") : "Bình hòa" };
  }
  function soHanh(a, b, nhanA = "người 1", nhanB = "người 2") {
    const q = quanHeHanh(a, b);
    if (q === "sinh") return { diem: 2, ket: `${a} sinh ${b} (${nhanA} sinh ${nhanB})` };
    if (q === "duocSinh") return { diem: 2, ket: `${b} sinh ${a} (${nhanB} sinh ${nhanA})` };
    if (q === "dong") return { diem: 1, ket: `Cùng hành ${a}` };
    if (q === "khac") return { diem: 0, ket: `${a} khắc ${b} (${nhanA} khắc ${nhanB})` };
    return { diem: 0, ket: `${b} khắc ${a} (${nhanB} khắc ${nhanA})` };
  }
  function soCungPhi(cA, cB) {
    const row = L.BAT_TRACH[cA.so];
    const i = row.indexOf(cB.huong);
    const sao = ["Sinh khí", "Thiên y", "Diên niên", "Phục vị", "Họa hại", "Lục sát", "Ngũ quỷ", "Tuyệt mệnh"][i];
    return { diem: i >= 0 && i < 4 ? 2 : 0, ket: `${cA.ten} – ${cB.ten}: ${sao}` };
  }

  function xemTuoi(p1, p2, loai = "vo_chong") {
    const n1 = p1.label || "người 1", n2 = p2.label || "người 2";
    const m1 = napAm(p1.year), m2 = napAm(p2.year);
    const items = [
      { ten: "Mệnh nạp âm", chiTiet: `${m1.ten} – ${m2.ten}`, ...soHanh(m1.hanh, m2.hanh, n1, n2) },
      { ten: "Thiên can", chiTiet: `${CAN[canIdx(p1.year)]} – ${CAN[canIdx(p2.year)]}`, ...soCan(canIdx(p1.year), canIdx(p2.year)) },
      { ten: "Địa chi", chiTiet: `${CHI[chiIdx(p1.year)]} – ${CHI[chiIdx(p2.year)]}`, ...soChi(chiIdx(p1.year), chiIdx(p2.year)) },
    ];
    if (loai === "vo_chong") {
      const c1 = L.cungMenh(p1.year, p1.gender), c2 = L.cungMenh(p2.year, p2.gender);
      items.push({ ten: "Cung phi Bát trạch", chiTiet: `${c1.ten} (${c1.nhom}) – ${c2.ten} (${c2.nhom})`, ...soCungPhi(c1, c2) });
      items.push({ ten: "Ngũ hành cung phi", chiTiet: `${c1.hanh} – ${c2.hanh}`, ...soHanh(c1.hanh, c2.hanh, n1, n2) });
    }
    const max = items.length * 2;
    const diem = items.reduce((s, x) => s + x.diem, 0);
    const thang10 = Math.round((diem / max) * 100) / 10;
    const ket = thang10 >= 8 ? "Rất hợp" : thang10 >= 6 ? "Khá hợp" : thang10 >= 4 ? "Trung bình" : "Kém hợp";
    return { loai, items, diem, max, thang10, ket };
  }

  // Năm cưới: xem Kim lâu theo tuổi mụ cô dâu (phép phổ biến), kèm Tam tai để tham khảo.
  function namCuoi(birthLunarYearNu, fromYear, count = 6) {
    return Array.from({ length: count }, (_, i) => {
      const y = fromYear + i, t = tuoiMu(birthLunarYearNu, y);
      const kl = kimLau(t), tt = tamTai(birthLunarYearNu, y);
      return { year: y, canChi: canChiNam(y), tuoi: t, kimLau: kl, tamTai: tt, tot: !kl.pham };
    });
  }

  // Làm nhà, động thổ: tránh Kim lâu, Hoang ốc xấu, Tam tai.
  function xemLamNha(birthLunarYear, year) {
    const t = tuoiMu(birthLunarYear, year);
    const kl = kimLau(t), ho = hoangOc(t), tt = tamTai(birthLunarYear, year);
    const xung = mod(chiIdx(birthLunarYear) - chiIdx(year), 12) === 6;
    const loi = [];
    if (kl.pham) loi.push(kl.ten);
    if (ho.pham) loi.push(`Hoang ốc: ${ho.ten}`);
    if (tt.pham) loi.push(`Tam tai năm thứ ${tt.namThu}`);
    return { year, canChi: canChiNam(year), tuoi: t, kimLau: kl, hoangOc: ho, tamTai: tt, xungNam: xung, loi, tot: loi.length === 0 };
  }
  function namLamNhaTot(birthLunarYear, fromYear, count = 15) {
    return Array.from({ length: count }, (_, i) => xemLamNha(birthLunarYear, fromYear + i));
  }
  // Mượn tuổi: các năm sinh (tuổi mụ 25–75) đẹp cho năm làm nhà, không xung Thái Tuế.
  function muonTuoi(year, minTuoi = 25, maxTuoi = 75) {
    const out = [];
    for (let t = minTuoi; t <= maxTuoi; t++) {
      const by = year - t + 1;
      const r = xemLamNha(by, year);
      if (r.tot && !r.xungNam) out.push({ birthYear: by, canChi: canChiNam(by), tuoi: t, hoangOc: r.hoangOc.ten });
    }
    return out;
  }

  /* ---------- Xông đất, năm sinh con ---------- */
  const XAU_CHI = /xung|hại|hình/i;
  // So một năm sinh với một tuổi khác bằng đúng ba yếu tố của mục Tuổi hợp: mệnh, can, chi.
  function soBaYeuTo(a, b, nhanA, nhanB) {
    const r = xemTuoi({ year: a, label: nhanA }, { year: b, label: nhanB }, "lam_an");
    return { diem: r.diem, items: r.items, chiXau: XAU_CHI.test(r.items[2].ket) };
  }
  /** Tuổi xông đất: so tuổi khách với tuổi chủ nhà và với năm mới. Khách từ 18 đến 75 tuổi mụ.
   *  Chi xung, hại, hình với chủ nhà hoặc với năm mới thì loại. */
  function xongDat(namSinhChu, year, minTuoi = 18, maxTuoi = 75) {
    const ds = [];
    for (let t = minTuoi; t <= maxTuoi; t++) {
      const by = year - t + 1;
      const chu = soBaYeuTo(by, namSinhChu, "khách", "chủ nhà"), nam = soBaYeuTo(by, year, "khách", "năm mới");
      ds.push({ birthYear: by, canChi: canChiNam(by), tuoi: t, menh: napAm(by).ten, thang10: Math.round(((chu.diem + nam.diem) / 12) * 100) / 10, loai: chu.chiXau || nam.chiXau, chu: chu.items, nam: nam.items });
    }
    const hop = ds.filter((x) => !x.loai && x.thang10 >= 6).sort((a, b) => b.thang10 - a.thang10 || b.birthYear - a.birthYear);
    const xung = (c) => mod(chiIdx(c) + 6, 12);
    return { year, canChi: canChiNam(year), hop, tranh: [...new Set([CHI[xung(namSinhChu)], CHI[xung(year)]])] };
  }
  /** Năm sinh con: so tuổi con với tuổi bố và tuổi mẹ, mỗi bên ba yếu tố. */
  function namSinhCon(namBo, namMe, fromYear, count = 10) {
    return Array.from({ length: count }, (_, i) => {
      const y = fromYear + i, bo = soBaYeuTo(y, namBo, "con", "bố"), me = soBaYeuTo(y, namMe, "con", "mẹ");
      return { year: y, canChi: canChiNam(y), menh: napAm(y).ten, thang10: Math.round(((bo.diem + me.diem) / 12) * 100) / 10, bo: bo.items, me: me.items };
    });
  }

  const api = {
    VERSION, HANH, CAN, CHI, NAP_AM, CUU_DIEU, BAT_HAN,
    tuoiMu, canChiNam, napAm, quanHeHanh, hanhSinh, hanhDuocSinh, hanhKhac, hanhBiKhac,
    saoCuuDieu, CUNG_SAO, thaiTue, tamNguyen, batHan, tamTai, kimLau, hoangOc, vanHanNam, dauQuan, luuNhat,
    soCan, soChi, soHanh, xemTuoi, namCuoi, xemLamNha, namLamNhaTot, muonTuoi, xongDat, namSinhCon,
    mauSoHop, goiYTen, phanHanhTen,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.VanHan = api;
})(typeof window !== "undefined" ? window : globalThis);
