/* Sao tốt, sao xấu trong ngày; Bành Tổ bách kỵ; giờ xuất hành Lý Thuần Phong.
   - Sao ngày: bảng Ngọc Hạp Thông Thư thông dụng ở Việt Nam, tính theo tháng âm lịch và can chi của ngày. Bảng đã được
     so với 143 ngày trên lịch vạn niên công khai (tests/sao-ngay.test.mjs giữ một phần mẫu). Sao có nhiều dị bản thì không đưa vào.
   - Chỉ để tra cứu thêm; điểm xếp hạng ngày trong lich-ngay-tot.js không dùng các sao này.
   Can 0 = Giáp … 9 = Quý; chi 0 = Tý … 11 = Hợi; tháng âm 1–12. */
(function (root) {
  "use strict";
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const mod = (a, n) => ((a % n) + n) % n;
  // Bảng theo tháng âm, viết bằng tên can/chi cho dễ soát: mỗi tháng một mục, nhiều can chi trong tháng cách nhau bằng "/".
  const bang = (s) => { const a = s.trim().split(/\s+/); return (m) => a[(m - 1) % a.length].split("/"); };
  const co = (f) => (x) => f(x.m).some((t) => t === CAN[x.can] || t === CHI[x.chi]);
  // Theo mùa: tháng 1–3 xuân, 4–6 hạ, 7–9 thu, 10–12 đông.
  const mua = (a) => (x) => a[Math.floor((x.m - 1) / 3)].split("/").some((t) => t === CHI[x.chi] || t === `${CAN[x.can]} ${CHI[x.chi]}`);
  const TRONG_60 = (list) => { const s = new Set(list.split(",").map((t) => t.trim())); return (x) => s.has(`${CAN[x.can]} ${CHI[x.chi]}`); };

  // [mã, tên, tốt cho việc gì, hàm]. "rat" = sao mạnh, hiện trước.
  const TOT = [
    ["thien-duc", "Thiên đức", "Tốt mọi việc, giảm bớt sao xấu", co(bang("Đinh Thân Nhâm Tân Hợi Giáp Quý Dần Bính Ất Tỵ Canh")), "rat"],
    ["nguyet-duc", "Nguyệt đức", "Tốt mọi việc, nhất là cầu phúc, sửa nhà", co(bang("Bính Giáp Nhâm Canh")), "rat"],
    ["thien-xa", "Thiên xá", "Ngày xá tội: tốt cho cúng lễ, giải oan, hòa giải", mua(["Mậu Dần", "Giáp Ngọ", "Mậu Thân", "Giáp Tý"]), "rat"],
    // Nguyệt không: can ngày đối với Nguyệt đức; theo 欽定協紀辨方書 (quyển 5) và 選擇要略; tests/fixtures/nguyet-khong-nguon.txt.
    ["nguyet-khong", "Nguyệt không", "Tốt cho bàn mưu tính kế, dâng thư trình bày", co(bang("Nhâm Canh Bính Giáp"))],
    ["thien-duc-hop", "Thiên đức hợp", "Tốt mọi việc", co(bang("Nhâm Tỵ Đinh Bính Dần Kỷ Mậu Hợi Tân Canh Thân Ất"))],
    ["nguyet-duc-hop", "Nguyệt đức hợp", "Tốt mọi việc, tránh kiện tụng", co(bang("Tân Kỷ Đinh Ất"))],
    ["nguyet-an", "Nguyệt ân", "Tốt mọi việc", co(bang("Bính Đinh Canh Kỷ Mậu Tân Nhâm Quý Canh Ất Giáp Tân"))],
    ["thien-hy", "Thiên hỷ", "Tốt cho cưới hỏi, tin vui", co(bang("Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu"))],
    ["tam-hop", "Tam hợp", "Chi ngày hợp với tháng: tốt cho hợp tác, cưới hỏi", co(bang("Ngọ/Tuất Hợi/Mùi Thân/Tý Dậu/Sửu Tuất/Dần Hợi/Mão Tý/Thìn Sửu/Tỵ Dần/Ngọ Mão/Mùi Thìn/Thân Tỵ/Dậu"))],
    ["luc-hop", "Lục hợp", "Tốt cho gặp gỡ, ký kết, cưới hỏi", co(bang("Hợi Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý"))],
    ["sinh-khi", "Sinh khí", "Tốt cho xây nhà, động thổ, trồng cây, chữa bệnh", co(bang("Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi"))],
    ["thien-phu", "Thiên phú", "Tốt cho cầu tài, khai trương, giao dịch, xây nhà", co(bang("Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão"))],
    ["nguyet-tai", "Nguyệt tài", "Tốt cho cầu tài, khai trương, giao dịch, đi xa", co(bang("Ngọ Tỵ Tỵ Mùi Dậu Hợi"))],
    ["dich-ma", "Dịch mã", "Tốt cho đi xa, di chuyển, đổi việc", co(bang("Thân Tỵ Dần Hợi"))],
    ["giai-than", "Giải thần", "Tốt cho cúng lễ, tố tụng, giải oan", co(bang("Thân Thân Tuất Tuất Tý Tý Dần Dần Thìn Thìn Ngọ Ngọ"))],
    ["phuc-sinh", "Phúc sinh", "Tốt mọi việc", co(bang("Dậu Mão Tuất Thìn Hợi Tỵ Tý Ngọ Sửu Mùi Dần Thân"))],
    ["pho-ho", "Phổ hộ", "Tốt cho làm phúc, cưới hỏi, xuất hành", co(bang("Thân Dần Dậu Mão Tuất Thìn Hợi Tỵ Tý Ngọ Sửu Mùi"))],
    ["thanh-tam", "Thánh tâm", "Tốt cho cầu phúc, cúng lễ", co(bang("Hợi Tỵ Tý Ngọ Sửu Mùi Dần Thân Mão Dậu Thìn Tuất"))],
    ["ich-hau", "Ích hậu", "Tốt cho cưới hỏi, cầu con", co(bang("Tý Ngọ Sửu Mùi Dần Thân Mão Dậu Thìn Tuất Tỵ Hợi"))],
    ["tuc-the", "Tục thế", "Tốt cho cưới hỏi, nối dõi", co(bang("Sửu Mùi Dần Thân Mão Dậu Thìn Tuất Tỵ Hợi Ngọ Tý"))],
    ["yeu-yen", "Yếu yên", "Tốt cho cưới hỏi", co(bang("Dần Thân Mão Dậu Thìn Tuất Tỵ Hợi Ngọ Tý Mùi Sửu"))],
    ["ngu-phu", "Ngũ phú", "Tốt mọi việc", co(bang("Hợi Dần Tỵ Thân"))],
    ["man-duc-tinh", "Mãn đức tinh", "Tốt mọi việc", co(bang("Dần Mùi Thìn Dậu Ngọ Hợi Thân Sửu Tuất Mão Tý Tỵ"))],
    // Thiên ân: 15 ngày cố định theo 欽定協紀辨方書 (quyển 5, 9) và 選擇要略; tests/fixtures/thien-an-nguon.txt.
    ["thien-an", "Thiên ân", "Tốt cho làm ơn, giúp người khó, tiệc mừng, nhậm chức, cưới hỏi", TRONG_60("Giáp Tý, Ất Sửu, Bính Dần, Đinh Mão, Mậu Thìn, Kỷ Mão, Canh Thìn, Tân Tỵ, Nhâm Ngọ, Quý Mùi, Kỷ Dậu, Canh Tuất, Tân Hợi, Nhâm Tý, Quý Sửu")],
    // Ngũ hợp: ngày Dần, Mão; theo 欽定協紀辨方書 (quyển 5, 9) và 選擇要略; tests/fixtures/ngu-hop-nguon.txt.
    ["ngu-hop", "Ngũ hợp", "Tốt cho cưới hỏi, gặp gỡ họ hàng bạn bè, ký giấy tờ, giao dịch", co(bang("Dần/Mão"))],
    ["cat-khanh", "Cát khánh", "Tốt mọi việc", co(bang("Dậu Dần Hợi Thìn Sửu Ngọ Mão Thân Tỵ Tuất Mùi Tý"))],
  ];
  const XAU = [
    ["sat-chu", "Sát chủ", "Tránh việc lớn, nhất là cưới hỏi, xây nhà", co(bang("Tỵ Tý Mùi Mão Thân Tuất Sửu Hợi Ngọ Dậu Dần Thìn")), "rat"],
    ["thu-tu", "Thụ tử", "Tránh việc lớn, nhất là khởi công, đi xa", co(bang("Tuất Thìn Hợi Tỵ Tý Ngọ Sửu Mùi Dần Thân Mão Dậu")), "rat"],
    ["thien-cuong", "Thiên cương", "Tránh khởi đầu việc mới", co(bang("Tỵ Tý Mùi Dần Dậu Thìn Hợi Ngọ Sửu Thân Mão Tuất"))],
    ["ha-khoi", "Hà khôi", "Tránh khởi công xây nhà", co(bang("Hợi Ngọ Sửu Thân Mão Tuất Tỵ Tý Mùi Dần Dậu Thìn"))],
    ["vang-vong", "Vãng vong", "Tránh đi xa, cưới hỏi, động thổ, cầu tài", co(bang("Dần Tỵ Thân Hợi Mão Ngọ Dậu Tý Thìn Mùi Tuất Sửu"))],
    ["kiep-sat", "Kiếp sát", "Tránh xuất hành, cưới hỏi, xây dựng, an táng", co(bang("Hợi Thân Tỵ Dần"))],
    ["dai-hao", "Đại hao", "Dễ hao tài, tránh chi lớn, đầu tư", co(bang("Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ"))],
    ["tieu-hao", "Tiểu hao", "Kém về kinh doanh, cầu tài", co(bang("Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn"))],
    ["tho-cam", "Thổ cấm", "Tránh động thổ, xây dựng, an táng", mua(["Hợi", "Dần", "Tỵ", "Thân"])],
    ["tho-phu", "Thổ phủ", "Tránh động thổ, đào đất", co(bang("Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu"))],
    ["tho-on", "Thổ ôn", "Tránh đào ao, đào giếng", co(bang("Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão"))],
    ["thien-hoa", "Thiên hỏa", "Tránh lợp nhà, làm bếp", co(bang("Tý Mão Ngọ Dậu"))],
    ["hoa-tai", "Hỏa tai", "Tránh làm nhà, lợp nhà", co(bang("Sửu Mùi Dần Thân Mão Dậu Thìn Tuất Tỵ Hợi Ngọ Tý"))],
    ["nguyet-yem", "Nguyệt yếm", "Tránh xuất hành, cưới hỏi", co(bang("Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý Hợi"))],
    ["co-than", "Cô thần", "Kỵ cưới hỏi", co(bang("Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu"))],
    ["qua-tu", "Quả tú", "Kỵ cưới hỏi", co(bang("Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão"))],
    ["hong-sa", "Tiểu hồng sa", "Tránh việc lớn", co(bang("Tỵ Dậu Sửu"))],
    ["thien-tac", "Thiên tặc", "Tránh khởi công, nhập trạch, khai trương; giữ của", co(bang("Thìn Dậu Dần Mùi Tý Tỵ Tuất Mão Thân Sửu Ngọ Hợi"))],
    ["bang-tieu", "Băng tiêu ngọa hãm", "Tránh khởi công, việc cần chắc chắn", co(bang("Tỵ Tý Sửu Dần Mão Tuất Hợi Ngọ Mùi Thân Dậu Thìn"))],
    // Ngũ ly (còn gọi Trừ thần): ngày Thân, Dậu; cùng nguồn với Ngũ hợp.
    ["ngu-ly", "Ngũ ly (Trừ thần)", "Kỵ cưới hỏi, gặp gỡ, ký kết giao dịch; riêng việc tắm gội tẩy uế, giải trừ thì hợp", co(bang("Thân/Dậu"))],
    // Bát chuyên: 5 ngày cố định theo 欽定協紀辨方書 (quyển 5, dẫn 曾門經) và 選擇要略.
    ["bat-chuyen", "Bát chuyên", "Kỵ ra quân, cưới hỏi", TRONG_60("Đinh Mùi, Kỷ Mùi, Canh Thân, Giáp Dần, Quý Sửu")],
    // Xúc thủy long: 3 ngày cố định theo 欽定協紀辨方書 (quyển 5, 9) và 選擇要略.
    ["xuc-thuy-long", "Xúc thủy long", "Kỵ đi thuyền, qua sông nước", TRONG_60("Bính Tý, Quý Mùi, Quý Sửu")],
  ];

  const lap = (ds, x) => ds.filter((s) => s[3](x)).map(([ma, ten, y, , rat]) => ({ ma, ten, y, manh: rat === "rat" }));
  /** Sao tốt, xấu của ngày. x = { m: tháng âm 1–12, can: 0–9, chi: 0–11 }. */
  function saoNgay(x) { return { tot: lap(TOT, x), xau: lap(XAU, x) }; }

  /* ---------- Bành Tổ bách kỵ ---------- */
  const BANH_TO_CAN = [
    ["Giáp", "không mở kho, xuất tiền của", "dễ hao tài"], ["Ất", "không gieo trồng", "cây khó lớn"],
    ["Bính", "không sửa bếp", "dễ gặp tai ương"], ["Đinh", "không cắt tóc", "dễ sinh mụn nhọt"],
    ["Mậu", "không nhận ruộng đất", "chủ không được yên"], ["Kỷ", "không hủy giấy tờ, khế ước", "hai bên cùng thiệt"],
    ["Canh", "không quay tơ, dệt vải", "việc dễ dang dở"], ["Tân", "không làm tương, muối mắm", "chủ không được nếm"],
    ["Nhâm", "không tháo nước, khơi mương", "khó phòng giữ"], ["Quý", "không kiện tụng", "lý yếu, đối phương mạnh"],
  ];
  const BANH_TO_CHI = [
    ["Tý", "không gieo quẻ hỏi việc", "tự rước lo vào thân"], ["Sửu", "không nhận chức, làm lễ đội mũ", "khó về quê"],
    ["Dần", "không cúng tế", "thần không nhận lễ"], ["Mão", "không đào giếng", "nước không trong"],
    ["Thìn", "không khóc lóc", "e có tang chồng"], ["Tỵ", "không đi xa", "của cải khó giữ"],
    ["Ngọ", "không lợp mái nhà", "chủ nhà phải làm lại"], ["Mùi", "không uống thuốc bổ, thuốc lạ", "khí độc vào ruột"],
    ["Thân", "không kê giường", "ngủ không yên"], ["Dậu", "không họp khách, tiệc tùng", "dễ quá chén, lỡ lời"],
    ["Tuất", "không ăn thịt chó", "sinh chuyện lạ"], ["Hợi", "không cưới gả", "không lợi cho chú rể"],
  ];
  /** Hai điều kiêng của ngày theo can và theo chi. */
  function banhTo(can, chi) {
    const [a, b, c] = BANH_TO_CAN[can], [d, e, f] = BANH_TO_CHI[chi];
    return [{ theo: `Ngày ${a}`, kieng: b, vi: c }, { theo: `Ngày ${d}`, kieng: e, vi: f }];
  }

  /* ---------- Giờ xuất hành Lý Thuần Phong ----------
     (ngày âm + tháng âm + khắc − 2) chia 6, lấy số dư: 1 Đại An, 2 Tốc Hỷ, 3 Lưu Niên, 4 Xích Khẩu, 5 Tiểu Cát, 0 Tuyệt Lộ.
     Khắc 1 = giờ Tý (23–1h) và giờ Ngọ (11–13h), khắc 2 = Sửu và Mùi … khắc 6 = Tỵ và Hợi. */
  const LTP = [
    { ten: "Tuyệt Lộ", tot: false, y: "Cầu tài không lợi, đi hay gặp trắc trở; việc quan nên hoãn." },
    { ten: "Đại An", tot: true, y: "Mọi việc yên ổn, cầu tài thuận, người đi bình an." },
    { ten: "Tốc Hỷ", tot: true, y: "Tin vui sắp đến, đi gặp người dễ được việc; nên đi buổi sáng." },
    { ten: "Lưu Niên", tot: false, y: "Việc chậm, khó thành; giấy tờ, kiện cáo nên hoãn; giữ lời nói." },
    { ten: "Xích Khẩu", tot: false, y: "Dễ cãi vã, thị phi; nếu phải đi nên nhường nhịn." },
    { ten: "Tiểu Cát", tot: true, y: "Rất tốt: gặp may, buôn bán có lời, người đi sắp về." },
  ];
  const GIO = ["23–1h", "1–3h", "3–5h", "5–7h", "7–9h", "9–11h", "11–13h", "13–15h", "15–17h", "17–19h", "19–21h", "21–23h"];
  function gioLyThuanPhong(ngayAm, thangAm) {
    return CHI.map((chi, i) => ({ chi, gio: GIO[i], ...LTP[mod(ngayAm + thangAm + (i % 6) + 1 - 2, 6)] }));
  }

  const api = { VERSION: "1.5.0", CAN, CHI, TOT, XAU, saoNgay, banhTo, gioLyThuanPhong, LTP };
  root.SaoNgay = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);
