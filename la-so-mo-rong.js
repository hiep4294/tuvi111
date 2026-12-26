/* Thông tin mở rộng của lá số, tính từ kết quả bộ máy đã an sao (không sửa bộ máy):
 * can của 12 cung, cung Lai nhân, nghĩa nạp âm, cân lượng, nhóm sao Thái Tuế, thuận nghịch lý, Cục với Mệnh,
 * dòng 12 đại hạn, tháng khởi theo tiểu hạn, Tứ Hóa phi tinh theo can cung và Tứ Hóa đại hạn.
 * Bảng cân lượng: đối chiếu hai bảng độc lập; ba chỗ hai bảng ghi khác nhau thì hiện cả hai kết quả. */
(function (root) {
  "use strict";
  const VERSION = "1.2.0";
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const mod = (n, m) => ((n % m) + m) % m;
  const canOf = (nam) => mod(nam - 4, 10), chiOf = (nam) => mod(nam - 4, 12);

  /* ---------- Can của 12 cung (Ngũ hổ độn theo can năm sinh) và cung Lai nhân ---------- */
  function canCung(chart) {
    const canNam = canOf(chart.normalized.chart_lunar_year), dan = mod((canNam % 5) * 2 + 2, 10), ra = {};
    for (let b = 1; b <= 12; b++) ra[b] = CAN[mod(dan + mod(b - 3, 12), 10)];
    return ra;
  }
  // Lai nhân: cung có can trùng can năm sinh. Tý, Sửu lặp lại can của Dần, Mão nên không tính hai cung đó.
  function laiNhan(chart) {
    const can = canCung(chart), canNam = CAN[canOf(chart.normalized.chart_lunar_year)];
    const p = chart.palaces.find((x) => x.branch_id >= 3 && can[x.branch_id] === canNam);
    return p ? { branch_id: p.branch_id, cung: p.palace_name, canChi: `${canNam} ${p.branch_name}` } : null;
  }

  /* ---------- Nạp âm ---------- */
  const NAP_AM = {
    "hải trung kim": "vàng trong biển", "lư trung hỏa": "lửa trong lò", "đại lâm mộc": "cây rừng lớn", "lộ bàng thổ": "đất ven đường", "kiếm phong kim": "vàng mũi kiếm",
    "sơn đầu hỏa": "lửa trên núi", "giản hạ thủy": "nước dưới khe", "thành đầu thổ": "đất trên thành", "bạch lạp kim": "vàng trong khuôn sáp", "dương liễu mộc": "cây dương liễu",
    "tuyền trung thủy": "nước trong suối", "ốc thượng thổ": "đất trên mái nhà", "tích lịch hỏa": "lửa sấm sét", "tùng bách mộc": "cây tùng, cây bách", "trường lưu thủy": "nước sông dài",
    "sa trung kim": "vàng trong cát", "sơn hạ hỏa": "lửa dưới chân núi", "bình địa mộc": "cây đồng bằng", "bích thượng thổ": "đất trên vách", "kim bạch kim": "vàng pha bạc, vàng lá",
    "phú đăng hỏa": "lửa ngọn đèn", "thiên hà thủy": "nước trên trời, nước mưa", "đại trạch thổ": "đất nền rộng", "thoa xuyến kim": "vàng trang sức", "tang đố mộc": "cây dâu",
    "đại khê thủy": "nước khe lớn", "sa trung thổ": "đất pha cát", "thiên thượng hỏa": "lửa trên trời, mặt trời", "thạch lựu mộc": "cây lựu đá", "đại hải thủy": "nước biển lớn",
  };
  const nghiaNapAm = (ten) => NAP_AM[String(ten || "").normalize("NFC").toLowerCase().trim()] || "";
  const hoaTen = (ten) => String(ten || "").toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase());

  /* ---------- Cân lượng (cân xương tính số), đơn vị: chỉ ---------- */
  const CL_NAM = [12, 9, 6, 7, 12, 5, 9, 8, 7, 8, 15, 9, 16, 8, 8, 19, 12, 6, 8, 7, 5, 15, 6, 16, 15, 8, 9, 12, 10, 7, 15, 6, 5, 14, 14, 9, 7, 7, 9, 12, 8, 7, 13, 5, 14, 5, 9, 17, 5, 7, 12, 8, 8, 6, 19, 6, 8, 16, 10, 7];
  const CL_THANG = [6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5];
  const CL_NGAY = [5, 10, 8, 15, 16, 15, 8, 16, 8, 16, 9, 17, 8, 17, 10, 8, 9, 18, 5, 15, 10, 9, 8, 9, 15, 18, 7, 8, 16, 6];
  const CL_GIO = [16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6];
  // Chỗ bảng khác ghi khác (bảng của TraCuuTuVi): Giáp Tuất 5 chỉ, Quý Sửu 5 chỉ, tháng Mười 1 lượng 8.
  const CL_KHAC_NAM = { 10: 5, 49: 5 }, CL_KHAC_THANG = { 10: 18 };
  const CL_Y = [
    "Sách tả là nhẹ nhất, vất vả, ít chỗ dựa. Nên giữ sức khỏe và có một nghề chắc tay.", "Chăm làm mà lúc đầu khó dư; nên học nghề vững và tránh vay mượn.", "Việc gì cũng phải tự lo; bền chí thì vẫn đứng được.", "Ít nhờ được gia đình, hợp đi xa lập nghiệp.", "Tự thân tự lập, trải nhiều việc; kinh nghiệm là vốn.",
    "Trước khó sau đủ ăn; hợp làm xa nhà.", "Tự mình tính toán, ít người giúp; nên tích lũy sớm.", "Hay đổi chỗ ở, công việc; ổn định được thì khá lên.", "Lúc trẻ vất vả, từ trung niên nhẹ dần.",
    "Siêng năng, cần kiệm; về già an nhàn.", "Trước bận rộn, trung niên bắt đầu ổn.", "Đầu đời ít may, trung niên đi lên rõ.", "Trẻ nhiều thử thách, về sau có của để dành.", "Hợp đời sống giản dị, gần việc thiện; đi xa thì thuận.",
    "Không dựa được nhiều vào ông bà; có chí thì tự làm nên.", "Nhẹ nhàng, tự lập, dễ gặp cơ hội.", "Thẳng, siêng, tự gây dựng; ít nhờ anh em.", "Có cốt cách, học hành khá; trung niên có tiếng.", "Làm nhiều mới được; sau trung niên thì ổn.",
    "Trước khó sau dư, về già thảnh thơi.", "Thông minh, đời nhiều màu sắc; trung niên yên vui.", "Tự lập, lạc quan; trung niên có tiếng, có của.", "Nhanh trí, khéo giao tiếp, cuộc sống ít vất vả.", "Lúc trẻ lo tiền bạc, về già đủ đầy bên con cháu.",
    "Có đường công danh; chuyện gia đình cần kiên nhẫn.", "Đi đâu cũng dễ sống, càng về sau càng khá.", "Về sau an nhàn, con cháu là chỗ dựa.", "Nhìn thuận mà trong lòng lo nhiều; tự gây dựng, sau yên.", "Hậu vận tốt, tự tay làm nên, được nể.",
    "Có người giúp, giỏi kiếm tiền; trung niên dư dả.", "Cuộc sống đủ đầy, anh em giúp nhau; hợp kinh doanh.", "Thông minh, khéo léo, việc trôi chảy.", "Có phúc về của cải, gia đình khá giả.", "Điềm đạm, giỏi giao tiếp; cơm áo đủ đầy.",
    "Trẻ vất vả vì công danh, về sau vẻ vang.", "Trọng lễ nghĩa, phúc dày, tiền bạc dồi dào.", "Việc gì làm cũng chắc; được mọi người nể.", "Có chí lớn, học hành đỗ đạt, nhà rạng rỡ.", "Có tài, thẳng tính; hợp làm người đứng đầu.",
    "Bền chí, học giỏi, sự nghiệp hanh thông.", "Công danh, của cải đều khá.", "Phúc lộc dồi dào, học hành thành đạt.", "Biết nắm cơ hội, lên vị trí cao.", "Uy tín lớn, cuộc sống sung túc.",
    "Được nhiều người giúp, làm rạng danh gia đình.", "May mắn, của cải và gia đình đều êm.", "Phúc dày từ nhỏ, đời ít lo.", "Tiền vào mạnh nhưng dễ trôi; nên giữ lại một phần.", "Thuận lợi, có của thừa hưởng; biết giữ thì bền.",
    "Đời thong thả, việc thuận.", "Hiếm gặp; sách tả là rất may mắn.",
  ];
  const docLuong = (t) => `${Math.floor(t / 10)} lượng ${t % 10} chỉ`;
  const nghiaLuong = (t) => CL_Y[Math.min(CL_Y.length - 1, Math.max(0, t - 21))];
  function canLuong(chart) {
    const n = chart.normalized, hoaGiap = mod(n.chart_lunar_year - 4, 60);
    const nam = CL_NAM[hoaGiap], thang = CL_THANG[n.chart_lunar_month - 1], ngay = CL_NGAY[n.chart_lunar_day - 1], gio = CL_GIO[n.hour_branch - 1];
    const tong = nam + thang + ngay + gio;
    const nam2 = CL_KHAC_NAM[hoaGiap] ?? nam, thang2 = CL_KHAC_THANG[n.chart_lunar_month] ?? thang, tong2 = nam2 + thang2 + ngay + gio;
    return { tong, text: docLuong(tong), y: nghiaLuong(tong), phan: { nam, thang, ngay, gio }, khac: tong2 === tong ? null : { tong: tong2, text: docLuong(tong2), y: nghiaLuong(tong2) } };
  }

  /* ---------- Vòng Thái Tuế: cung đứng cùng nhóm nào ---------- */
  const THAI_TUE = [
    { sao: ["Thái tuế", "Quan phù", "Bạch hổ"], ten: "Thái tuế, Quan phù, Bạch hổ", y: "Sống có lý tưởng, đường hoàng, trọng lẽ phải; dễ được nể mà cũng dễ phải gánh trách nhiệm." },
    { sao: ["Thiếu dương", "Tử phù", "Phúc đức"], ten: "Thiếu dương, Tử phù, Phúc đức", y: "Nhanh trí, lanh lợi hơn người; sống ngay thẳng, bớt hơn thua thì bền." },
    { sao: ["Tang môn", "Tuế phá", "Điếu khách"], ten: "Tang môn, Tuế phá, Điếu khách", y: "Hay thấy việc chưa như ý, thích phản biện; đổi bức xúc thành hành động thì làm được việc." },
    { sao: ["Thiếu âm", "Long đức", "Trực phù"], ten: "Thiếu âm, Long đức, Trực phù", y: "Hiền, hay nhường, dễ chịu thiệt; bù lại được người thương, về sau yên." },
  ];
  function thaiTue(p) {
    // Quan phù của vòng Thái Tuế mang mã 19, sao Phúc đức mã 24; so theo tên và nhóm cho chắc.
    return THAI_TUE.find((n) => p.stars.some((s) => n.sao.includes(s.saoTen))) || null;
  }

  /* ---------- Giải thích phần đầu lá số ---------- */
  const THUAN_LY = {
    thuan: "Tuổi và cung Mệnh cùng âm hoặc cùng dương: làm việc thường xuôi hơn.",
    nghich: "Tuổi Dương mà Mệnh ở cung Âm, hoặc ngược lại: việc gì cũng cần cố thêm một chút. Không phải dấu hiệu xấu.",
  };
  const CUC_MENH = {
    "Cục sinh Bản Mệnh": "Hoàn cảnh nâng đỡ mình, dễ gặp môi trường hợp.",
    "Bản Mệnh sinh Cục": "Mình phải bỏ sức nhiều cho công việc, hoàn cảnh; nên giữ sức.",
    "Bản Mệnh khắc Cục": "Mình làm chủ được hoàn cảnh nhưng tốn công.",
    "Cục khắc Bản Mệnh": "Hoàn cảnh hay thử thách; càng rèn càng vững.",
    "Cục hòa Bản Mệnh": "Mình và hoàn cảnh hợp nhau, việc đều đều.",
  };
  function cucMenh(text) {
    const t = String(text || "").normalize("NFC");
    if (CUC_MENH[t]) return CUC_MENH[t];
    if (/hòa/i.test(t)) return CUC_MENH["Cục hòa Bản Mệnh"];
    const m = /^(Cục|Bản Mệnh)\s+(sinh|khắc)/i.exec(t);
    return m ? CUC_MENH[`${/^cục/i.test(m[1]) ? "Cục" : "Bản Mệnh"} ${m[2].toLowerCase()} ${/^cục/i.test(m[1]) ? "Bản Mệnh" : "Cục"}`] || "" : "";
  }

  /* ---------- 12 đại hạn, xếp theo tuổi ---------- */
  function daiHan(chart, namXem) {
    const sinh = chart.normalized.chart_lunar_year, tuoi = (Number(namXem) || chart.annual?.year || chart.heaven.annual_year) - sinh + 1;
    return [...chart.palaces].sort((a, b) => a.major_limit - b.major_limit).map((p) => ({
      cung: p.palace_name, branch_id: p.branch_id, chi: p.branch_name, tu: p.major_limit, den: p.major_limit + 9,
      tuNam: sinh + p.major_limit - 1, denNam: sinh + p.major_limit + 8, dangO: tuoi >= p.major_limit && tuoi <= p.major_limit + 9,
      chinh: p.stars.filter((s) => s.nature === "main"), tot: p.stars.filter((s) => s.nature === "good"), xau: p.stars.filter((s) => s.nature === "bad"),
      trangSinh: p.stars.find((s) => s.nature === "trang_sinh")?.saoTen || "", tuan: Boolean(p.has_tuan), triet: Boolean(p.has_triet), than: Boolean(p.is_body),
    }));
  }

  // Trẻ chưa tới đại hạn đầu tiên: xem theo cung của từng tuổi (sách gọi là đồng hạn).
  const DONG_HAN = ["Mệnh", "Tài bạch", "Tật ách", "Phu thê", "Phúc đức", "Quan lộc"];
  function dongHan(chart, namXem) {
    const tuoi = (Number(namXem) || chart.annual?.year || chart.heaven.annual_year) - chart.normalized.chart_lunar_year + 1;
    const dau = Math.min(...chart.palaces.map((p) => p.major_limit));
    if (tuoi < 1 || tuoi >= dau || !DONG_HAN[tuoi - 1]) return null;
    const p = chart.palaces.find((x) => x.palace_name.toLowerCase() === DONG_HAN[tuoi - 1].toLowerCase());
    return p ? { tuoi, dau, cung: p.palace_name, branch_id: p.branch_id } : null;
  }

  /* ---------- Tháng trong năm xem ---------- */
  // Cách 1 (đang dùng sẵn ở tab Vận hạn): Đẩu quân, đếm từ cung lưu Thái Tuế.
  // Cách 2 (TraCuuTuVi): đếm từ cung tiểu hạn của năm xem. Cả hai đều lùi tới tháng sinh rồi tiến tới giờ sinh.
  function thangTheoTieuHan(chart, namXem) {
    const chiNam = CHI[chiOf(Number(namXem) || chart.annual?.year || chart.heaven.annual_year)];
    const p = chart.palaces.find((x) => x.minor_limit === chiNam);
    if (!p) return null;
    const n = chart.normalized, dau = mod(p.branch_id - 1 - (n.chart_lunar_month - 1) + (n.hour_branch - 1), 12) + 1;
    return { tieuHan: p.branch_id, thang: Array.from({ length: 12 }, (_, i) => mod(dau - 1 + i, 12) + 1) };
  }

  // Cách 1, đếm từ cung lưu Thái Tuế của năm xem (cùng phép với VanHan.dauQuan), kèm can chi của tháng.
  function thangTheoThaiTue(chart, namXem) {
    const nam = Number(namXem) || chart.annual?.year || chart.heaven.annual_year, n = chart.normalized;
    const dau = mod(chiOf(nam) - (n.chart_lunar_month - 1) + (n.hour_branch - 1), 12);
    return Array.from({ length: 12 }, (_, i) => ({ thang: i + 1, branch_id: mod(dau + i, 12) + 1, canChi: `${CAN[mod((canOf(nam) % 5) * 2 + 2 + i, 10)]} ${CHI[mod(i + 2, 12)]}` }));
  }

  /* ---------- Tứ Hóa của đại hạn ---------- */
  const TAM_HOP = [["Thân", "Tý", "Thìn"], ["Dần", "Ngọ", "Tuất"], ["Tỵ", "Dậu", "Sửu"], ["Hợi", "Mão", "Mùi"]];
  const LUC_HOP = { Tý: "Sửu", Sửu: "Tý", Dần: "Hợi", Hợi: "Dần", Mão: "Tuất", Tuất: "Mão", Thìn: "Dậu", Dậu: "Thìn", Tỵ: "Thân", Thân: "Tỵ", Ngọ: "Mùi", Mùi: "Ngọ" };
  function tuoiHop(chart) {
    const chi = CHI[chiOf(chart.normalized.chart_lunar_year)];
    return { chi, tamHop: TAM_HOP.find((n) => n.includes(chi)).filter((c) => c !== chi), lucHop: LUC_HOP[chi], xung: CHI[mod(CHI.indexOf(chi) + 6, 12)] };
  }


  /* ---------- Tứ Hóa phi tinh (theo can cung) và Tứ Hóa đại hạn ----------
   * Bảng can → Lộc, Quyền, Khoa, Kỵ giống hệt bảng bộ máy dùng cho Tứ Hóa năm sinh (theo mã sao, đúng phái đã chọn).
   * Phi hóa: lấy can của một cung, xem bốn sao được hóa đang nằm ở cung nào. Sao hóa nằm ngay trong cung đó gọi là tự hóa.
   * Tứ Hóa đại hạn: lấy can của cung đại hạn đang đi. Phép này thuộc phái phi tinh; Nam phái truyền thống ít dùng. */
  const TU_HOA_CAN = { 1: [2, 14, 4, 5], 2: [6, 12, 1, 8], 3: [3, 6, 57, 2], 4: [8, 3, 6, 10], 5: [9, 8, 62, 6], 6: [4, 9, 12, 58], 7: [5, 4, 3, 8], 8: [10, 5, 58, 57], 9: [12, 1, 61, 4], 10: [14, 10, 8, 9] };
  const HOA = ["Lộc", "Quyền", "Khoa", "Kỵ"];
  function saoHoa(canIdx, method) {
    const can = canIdx + 1;
    let [loc, quyen, khoa, ky] = TU_HOA_CAN[can];
    if (can === 7 && method === "toan_tap") [khoa, ky] = [8, 3];
    if (can === 9 && method === "toan_thu") khoa = 7;
    return [loc, quyen, khoa, ky];
  }
  function timSao(chart, id) {
    for (const p of chart.palaces) {
      const s = p.stars.find((x) => x.saoID === id);
      if (s) return { sao: s.saoTen, branch_id: p.branch_id, cung: p.palace_name };
    }
    return null;
  }
  function hoaTheoCan(chart, canTen, tuCung) {
    const method = chart.input?.tu_hoa_method || chart.heaven?.tu_hoa_method || "nam_phai_viet";
    return saoHoa(CAN.indexOf(canTen), method).map((id, i) => {
      const o = timSao(chart, id);
      return o ? { hoa: HOA[i], ...o, tuHoa: tuCung != null && o.branch_id === tuCung } : { hoa: HOA[i], sao: "", branch_id: null, cung: "", tuHoa: false };
    });
  }
  // Kỵ nhập cung nào thì xung cung đối diện của cung đó.
  const cungDoi = (chart, b) => chart.palaces.find((p) => p.branch_id === mod(b + 5, 12) + 1);
  function phiHoa(chart, branchId) {
    const can = canCung(chart)[branchId];
    if (!can) return null;
    const ds = hoaTheoCan(chart, can, branchId).map((x) => (x.hoa === "Kỵ" && x.branch_id ? { ...x, xung: cungDoi(chart, x.branch_id)?.palace_name || "" } : x));
    return { can, ds, tuHoa: ds.filter((x) => x.tuHoa).map((x) => x.hoa) };
  }
  // Các cung phi hóa vào cung này (kể cả chính nó, tức tự hóa); cung đối diện phi vào gọi là hướng tâm.
  function nhapCung(chart, branchId) {
    const doi = cungDoi(chart, branchId)?.branch_id, ra = [];
    for (const p of chart.palaces) {
      const f = phiHoa(chart, p.branch_id);
      for (const x of f?.ds || []) if (x.branch_id === branchId) ra.push({ tu: p.palace_name, tuBranch: p.branch_id, can: f.can, hoa: x.hoa, sao: x.sao, tuHoa: p.branch_id === branchId, huongTam: p.branch_id === doi });
    }
    return ra;
  }
  // Cung bị Kỵ xung: cung nào phi Kỵ vào cung đối diện của cung này.
  function biKyXung(chart, branchId) {
    const doi = cungDoi(chart, branchId)?.branch_id;
    return doi ? nhapCung(chart, doi).filter((x) => x.hoa === "Kỵ") : [];
  }
  function tuHoaDaiHan(chart, namXem) {
    const dh = daiHan(chart, namXem).find((x) => x.dangO);
    if (!dh) return null;
    const can = canCung(chart)[dh.branch_id];
    return { ...dh, can, ds: hoaTheoCan(chart, can, null) };
  }

  function moRong(chart) {
    if (!chart?.palaces?.length || !chart.normalized) return null;
    const h = chart.heaven, menh = chart.palaces.find((p) => p.branch_id === h.menh_branch), than = chart.palaces.find((p) => p.is_body);
    return {
      canCung: canCung(chart), laiNhan: laiNhan(chart), canLuong: canLuong(chart), tuoiHop: tuoiHop(chart),
      napAm: { ten: hoaTen(h.ban_menh), y: nghiaNapAm(h.ban_menh) },
      thuanLy: { text: h.am_duong_menh, y: /thuận/i.test(h.am_duong_menh) ? THUAN_LY.thuan : THUAN_LY.nghich },
      cucMenh: { text: h.menh_cuc_relation, y: cucMenh(h.menh_cuc_relation) },
      thaiTueMenh: menh ? thaiTue(menh) : null, thaiTueThan: than && than !== menh ? thaiTue(than) : null,
    };
  }

  const api = Object.freeze({ VERSION, CAN, CHI, NAP_AM, nghiaNapAm, hoaTen, canCung, laiNhan, canLuong, docLuong, thaiTue, cucMenh, daiHan, dongHan, thangTheoTieuHan, thangTheoThaiTue, tuoiHop, moRong, phiHoa, nhapCung, biKyXung, tuHoaDaiHan, saoHoa });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LaSoMoRong = api;
})(typeof window !== "undefined" ? window : globalThis);
