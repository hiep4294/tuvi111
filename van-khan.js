/* Văn khấn — các bài cúng phổ thông, điền sẵn tên, địa chỉ, ngày âm lịch.
 * Lời văn do ứng dụng soạn theo lối khấn truyền thống phổ biến ở Việt Nam; mỗi vùng, mỗi nhà có thể khác.
 * Tên và địa chỉ chỉ lưu trong trình duyệt của máy này nếu người dùng chọn nhớ. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.VanKhan = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";
  const TRONG = "……………………";
  const SO = ["", "Một", "Hai", "Ba", "Bốn", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười"];
  const THANG = ["", "Giêng", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười", "Mười một", "Chạp"];

  function tenNgay(d) { return d === 15 ? "Rằm" : d <= 10 ? `mùng ${SO[d]}` : String(d); }
  function ngayAm(i) {
    const l = i.lunar;
    return `ngày ${tenNgay(l.day)} tháng ${THANG[l.month]}${l.leap ? " (nhuận)" : ""} năm ${i.canChiNam} (âm lịch)`;
  }
  const ten = (i) => (i.hoTen || "").trim() || TRONG;
  const noi = (i) => (i.diaChi || "").trim() || TRONG;
  const noiLe = (i) => (i.noiLe || "").trim() || "nơi đây";
  const cauXin = (i, macDinh) => { const c = (i.cau || "").trim(); return c ? [`Con xin thành tâm cầu: ${c}.`, macDinh] : [macDinh]; };
  /** Họ gia tiên: chữ đầu của họ tên, nếu có. */
  const ho = (i) => { const h = (i.hoTen || "").trim().split(/\s+/)[0]; return h ? ` họ ${h}` : ""; };

  const MO = ["Nam mô A Di Đà Phật! (3 lần)", "Con lạy chín phương Trời, mười phương chư Phật, chư Phật mười phương."];
  const KET = ["Chúng con lễ bạc tâm thành, cúi xin chứng giám.", "Nam mô A Di Đà Phật! (3 lần)"];
  const THAN_LINH = [
    "Con kính lạy Hoàng thiên Hậu thổ chư vị Tôn thần.",
    "Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản xứ Thổ địa, Ngài Bản gia Táo quân cùng chư vị Tôn thần cai quản trong xứ này.",
  ];
  const giaTien = (i) => `Con kính lạy các cụ Tổ khảo, Tổ tỷ, chư vị Hương linh gia tiên nội ngoại${ho(i)}.`;
  const dongHo = (i) => (i.dongHo || "").trim() || ho(i).trim().replace(/^họ /, "") || TRONG;
  const VIEC_BAO = {
    "cuoi": "nhà con có việc cưới hỏi cho con cháu, xin phép Tổ tiên cho con cháu được thành gia thất",
    "sinh": "nhà con mới có thêm cháu, xin báo cùng Tổ tiên để các cụ biết và che chở cho cháu",
    "do-dat": "con cháu trong nhà vừa thi cử đỗ đạt, xin báo cùng Tổ tiên để các cụ vui lòng",
    "di-xa": "con cháu trong nhà sắp đi xa học hành, làm ăn, xin các cụ phù hộ đi đến nơi, về đến chốn",
    "nha-moi": "nhà con vừa làm xong nhà mới, xin báo cùng Tổ tiên và kính mời các cụ về nơi ở mới",
  };
  const tinChu = (i) => `Tín chủ con là ${ten(i)}, ngụ tại ${noi(i)}.`;

  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const canChi = (y) => `${CAN[(((y + 6) % 10) + 10) % 10]} ${CHI[(((y + 8) % 12) + 12) % 12]}`;
  /** Năm cũ và năm mới của đêm Giao thừa: chọn ngày trong tháng Chạp thì năm mới là năm sau. */
  function haiNam(l) { const moi = l.month === 12 ? l.year + 1 : l.year; return { cu: canChi(moi - 1), moi: canChi(moi) }; }
  const goiYGiaoThua = (i) => ((i.lunar.month === 12 && i.lunar.day >= 29) || (i.lunar.month === 1 && i.lunar.day === 1) ? "" : "Lễ Giao thừa làm vào đêm 30 Tết (tháng thiếu là đêm 29), đúng lúc chuyển sang mùng Một.");

  const BAI = [
    {
      ma: "mung1-ram", ten: "Mùng Một và ngày Rằm (thần linh, gia tiên)",
      goiY: (i) => (i.lunar.day === 1 || i.lunar.day === 15 ? "" : "Ngày đã chọn không phải mùng Một hay ngày Rằm âm lịch."),
      soan: (i) => {
        const dip = i.lunar.day === 15 ? "ngày Rằm" : i.lunar.day === 1 ? "ngày mùng Một" : "ngày hôm nay";
        return [...MO, ...THAN_LINH, giaTien(i),
          `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
          `Nhân ${dip}, con thành tâm sắm sửa hương hoa, trà quả, thắp nén hương thơm dâng lên trước án.`,
          "Kính mời chư vị Tôn thần và các cụ gia tiên về chứng giám lòng thành, phù hộ cho cả nhà mạnh khỏe, bình an, làm ăn thuận lợi, gia đạo hòa thuận.",
          ...KET];
      },
    },
    {
      ma: "gia-tien", ten: "Gia tiên (ngày thường, có việc thưa)",
      soan: (i) => [...MO, giaTien(i),
        `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
        "Con thành tâm sắm lễ, thắp nén hương thơm kính mời các cụ gia tiên về hưởng lễ.",
        ...((i.viec || "").trim() ? [`Nay con xin thưa: ${i.viec.trim()}.`] : []),
        "Cúi xin các cụ phù hộ độ trì cho con cháu mạnh khỏe, học hành tấn tới, công việc hanh thông, trong nhà êm ấm.",
        ...KET],
    },
    {
      ma: "tho-cong", ten: "Thổ Công, thần linh trong nhà",
      soan: (i) => [...MO,
        "Con kính lạy Ngài Đông trù Tư mệnh Táo phủ Thần quân.",
        "Con kính lạy Ngài Bản gia Thổ địa Long mạch Tôn thần, Ngài Ngũ phương Ngũ thổ Phúc đức Chính thần cùng chư vị Thần linh cai quản trong nhà.",
        `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
        "Con thành tâm sắm lễ, thắp nén hương thơm dâng lên các Ngài.",
        "Cúi xin các Ngài che chở cho cả nhà được bình yên, ra vào gặp điều lành, giữ gìn nhà cửa yên ổn, bếp lửa ấm êm.",
        ...KET],
    },
    {
      ma: "tien-tao", ten: "Tiễn Táo Quân (23 tháng Chạp)",
      goiY: (i) => (i.lunar.month === 12 && i.lunar.day === 23 ? "" : "Lễ tiễn Táo Quân thường làm ngày 23 tháng Chạp, trước giờ Ngọ."),
      soan: (i) => [...MO,
        "Con kính lạy Ngài Đông trù Tư mệnh Táo phủ Thần quân.",
        `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
        "Nhân dịp Ngài về chầu Thượng giới, con thành tâm sắm lễ, hương hoa, cá chép, áo mũ, kính dâng tiễn Ngài lên đường.",
        "Một năm qua nếu trong nhà có điều gì sơ suất, cúi xin Ngài lượng thứ, tâu lên những điều tốt đẹp, xin cho năm mới cả nhà mạnh khỏe, bình an, mọi việc hanh thông.",
        ...KET],
    },
    {
      ma: "gio", ten: "Ngày giỗ",
      goiY: (i) => {
        const n = i.nguoiMat?.ngayAm;
        if (!n || trungNgayGio(n, i.lunar)) return "";
        if (i.lunar.leap && n.month === i.lunar.month) return `Ngày giỗ ${n.day}/${n.month} âm lịch tính theo tháng ${n.month} thường, không lặp lại ở tháng nhuận.`;
        return `Ngày chọn không trùng ngày giỗ ${n.day}/${n.month} âm lịch.`;
      },
      soan: (i) => {
        const n = i.nguoiMat || {};
        const nguoi = [(n.quanHe || "").trim(), (n.ten || "").trim() || TRONG].filter(Boolean).join(" ");
        const lan = n.lan === 1 ? "giỗ đầu" : n.lan === 2 ? "giỗ hết" : "ngày giỗ";
        return [...MO, ...THAN_LINH, giaTien(i),
          `Hôm nay là ${ngayAm(i)}, là ${lan} của ${nguoi}.`, tinChu(i),
          "Nhớ ơn sinh thành, dưỡng dục, con cháu thành tâm sắm sửa hương hoa, lễ vật, cỗ bàn, kính dâng trước linh vị.",
          `Kính mời hương linh ${nguoi} về hưởng lễ, chứng giám lòng thành của con cháu. Kính mời các cụ gia tiên nội ngoại cùng về hưởng lễ.`,
          "Cúi xin phù hộ cho con cháu mạnh khỏe, hòa thuận, làm ăn yên ổn.",
          ...KET];
      },
    },
    {
      ma: "sao-giai-han", ten: "Cúng sao giải hạn",
      goiY: (i) => (i.sao && i.sao.ngay !== i.lunar.day ? `Sao ${i.sao.ten} thường cúng ngày ${i.sao.ngay} âm lịch hằng tháng, buổi tối.` : ""),
      soan: (i) => {
        const s = i.sao;
        const tt = i.thaiTue?.pham ? i.thaiTue : null;
        return [...MO,
          "Con kính lạy Đức Hữu Thiên Chí Tôn Kim Khuyết Ngọc Hoàng Thượng đế.",
          "Con kính lạy Đức Trung Thiên Tinh chủ Bắc Cực Tử Vi Tràng Sinh Đại đế.",
          `Con kính lạy Ngài ${s ? s.vi : `${TRONG} Tinh quân`}.`,
          ...(tt ? [`Con kính lạy Đương niên Thái Tuế năm ${i.canChiNam} chí đức Tôn thần.`] : []),
          `Hôm nay là ${ngayAm(i)}.`,
          `Tín chủ con là ${ten(i)}, sinh năm ${s ? s.canChiSinh : TRONG}, năm nay ${s ? s.tuoi : TRONG} tuổi, ngụ tại ${noi(i)}.`,
          `Năm nay tín chủ gặp sao ${s ? s.ten : TRONG} chiếu mệnh${tt ? `, lại phạm ${tt.loai.join(", ")}` : ""}.`,
          `Con thành tâm sắm lễ, thắp ${s ? s.den : TRONG} ngọn đèn, quay về hướng ${s ? s.huong : TRONG}, kính dâng lên các Ngài.`,
          "Cúi xin các Ngài giải trừ vận hạn, ban phúc lành, cho con cùng gia đình được mạnh khỏe, bình an, mọi việc hanh thông.",
          ...KET];
      },
    },
    {
      ma: "ram-gieng", ten: "Rằm tháng Giêng (Thượng nguyên)",
      goiY: (i) => (i.lunar.month === 1 && i.lunar.day === 15 ? "" : "Lễ Thượng nguyên làm vào ngày Rằm tháng Giêng."),
      soan: (i) => [...MO, ...THAN_LINH, giaTien(i),
        `Hôm nay là ${ngayAm(i)}, nhằm tiết Thượng nguyên đầu năm.`, tinChu(i),
        "Con thành tâm sắm lễ hương hoa, trà quả, phẩm vật, dâng lên trước án.",
        "Kính mời chư vị Tôn thần và các cụ gia tiên về chứng giám, phù hộ cho cả nhà một năm mạnh khỏe, bình an, làm ăn phát đạt, mọi điều như ý.",
        ...KET],
    },
    {
      ma: "vu-lan", ten: "Vu Lan, Rằm tháng Bảy (gia tiên)",
      goiY: (i) => (i.lunar.month === 7 && i.lunar.day <= 15 ? "" : "Lễ Vu Lan thường làm từ mùng Một đến Rằm tháng Bảy."),
      soan: (i) => [...MO, ...THAN_LINH, giaTien(i),
        `Hôm nay là ${ngayAm(i)}, nhằm tiết Trung nguyên, mùa Vu Lan báo hiếu.`, tinChu(i),
        "Nhớ công ơn sinh thành, dưỡng dục của ông bà cha mẹ, con cháu thành tâm sắm lễ, hương hoa, trà quả, kính dâng trước án.",
        "Kính mời các cụ gia tiên về hưởng lễ, chứng giám lòng thành, phù hộ cho con cháu mạnh khỏe, sống hiền lành, hiếu thuận.",
        "Con xin hồi hướng công đức cho hương linh những người đã khuất được siêu thoát.",
        ...KET],
    },
    {
      ma: "tat-nien", ten: "Tất niên (cuối năm)",
      goiY: (i) => (i.lunar.month === 12 && i.lunar.day >= 23 ? "" : "Lễ tất niên thường làm vào một ngày từ 23 đến 30 tháng Chạp."),
      soan: (i) => [...MO, ...THAN_LINH, giaTien(i),
        `Hôm nay là ${ngayAm(i)}, năm cũ sắp qua.`, tinChu(i),
        "Con thành tâm sắm sửa hương hoa, phẩm vật, cỗ bàn, làm lễ tất niên, tạ ơn chư vị Tôn thần và các cụ gia tiên đã che chở cho cả nhà trong năm qua.",
        "Kính mời các cụ gia tiên về ăn Tết cùng con cháu, phù hộ cho cả nhà năm mới mạnh khỏe, bình an, mọi việc hanh thông.",
        ...KET],
    },
    {
      ma: "mung1-tet", ten: "Sáng mùng Một Tết (gia tiên)",
      goiY: (i) => (i.lunar.month === 1 && i.lunar.day <= 3 ? "" : "Lễ cúng gia tiên ngày Tết làm sáng mùng Một (và các ngày mùng Hai, mùng Ba)."),
      soan: (i) => [...MO, ...THAN_LINH, giaTien(i),
        `Hôm nay là ${ngayAm(i)}, ngày đầu Xuân năm mới.`, tinChu(i),
        "Con cháu thành tâm sắm lễ hương hoa, trà quả, bánh trái, kính dâng trước án mừng năm mới.",
        "Kính mời các cụ gia tiên về vui Xuân cùng con cháu, phù hộ cho cả nhà một năm mạnh khỏe, bình an, làm ăn phát đạt, gia đạo hòa thuận.",
        ...KET],
    },
    {
      ma: "via-than-tai", ten: "Vía Thần Tài (mùng 10 tháng Giêng)",
      goiY: (i) => (i.lunar.month === 1 && i.lunar.day === 10 ? "" : "Ngày vía Thần Tài là mùng 10 tháng Giêng; ngày thường có thể cúng Thần Tài vào mùng Một, ngày Rằm."),
      soan: (i) => [...MO,
        "Con kính lạy Ngài Thần Tài, Ngài Thổ địa cai quản nơi này.",
        "Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản gia Táo quân cùng chư vị Tôn thần.",
        `Hôm nay là ${ngayAm(i)}${i.lunar.month === 1 && i.lunar.day === 10 ? ", ngày vía Thần Tài" : ""}.`, tinChu(i),
        "Con thành tâm sắm lễ hương hoa, trà quả, phẩm vật, kính dâng lên các Ngài.",
        "Cúi xin các Ngài phù hộ cho việc làm ăn được thuận lợi, buôn bán hanh thông, tiền vào dồi dào, gia đình mạnh khỏe, bình an.",
        ...KET],
    },
    {
      ma: "giao-thua-ngoai", ten: "Giao thừa ngoài trời",
      goiY: goiYGiaoThua,
      soan: (i) => {
        const n = haiNam(i.lunar);
        return [...MO,
          "Con kính lạy Đức Đương lai Hạ sinh Di Lặc Tôn Phật.",
          "Con kính lạy Hoàng thiên Hậu thổ chư vị Tôn thần.",
          `Con kính lạy Ngài Đương niên Hành khiển, Đương cai Thái Tuế năm ${n.moi} chí đức Tôn thần, cùng Ngài Cựu niên Hành khiển năm ${n.cu}.`,
          "Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản xứ Thổ địa, Ngài Bản gia Táo quân, Long mạch cùng chư vị Tôn thần.",
          `Hôm nay là ${ngayAm(i)}, phút Giao thừa, năm ${n.cu} đã hết, năm ${n.moi} vừa sang.`, tinChu(i),
          `Con thành tâm sắm lễ hương hoa, phẩm vật, bày ngoài trời kính tiễn quan cũ năm ${n.cu} về chầu, kính đón quan mới năm ${n.moi} giáng lâm.`,
          "Cúi xin các Ngài phù hộ cho cả nhà năm mới mạnh khỏe, bình an, làm ăn thuận lợi, vạn sự như ý.",
          ...KET];
      },
    },
    {
      ma: "giao-thua-trong", ten: "Giao thừa trong nhà",
      goiY: goiYGiaoThua,
      soan: (i) => {
        const n = haiNam(i.lunar);
        return [...MO, ...THAN_LINH, giaTien(i),
          `Hôm nay là ${ngayAm(i)}, phút Giao thừa, năm ${n.cu} đã hết, năm ${n.moi} vừa sang.`, tinChu(i),
          "Con thành tâm sắm lễ hương hoa, mâm ngũ quả, bánh chưng và phẩm vật, kính dâng trước án.",
          "Kính mời chư vị Tôn thần và các cụ gia tiên về đón Xuân cùng con cháu, chứng giám lòng thành, phù hộ cho cả nhà năm mới bình an, hòa thuận, mọi việc hanh thông.",
          ...KET];
      },
    },
    {
      ma: "han-thuc", ten: "Tết Hàn thực (mùng 3 tháng Ba)",
      goiY: (i) => (i.lunar.month === 3 && i.lunar.day === 3 ? "" : "Tết Hàn thực là mùng 3 tháng Ba âm lịch; lễ thường có bánh trôi, bánh chay."),
      soan: (i) => [...MO, ...THAN_LINH, giaTien(i),
        `Hôm nay là ${ngayAm(i)}${i.lunar.month === 3 && i.lunar.day === 3 ? ", Tết Hàn thực" : ""}.`, tinChu(i),
        "Con thành tâm sắm lễ bánh trôi, bánh chay, hương hoa, trà quả, kính dâng chư vị Tôn thần và các cụ gia tiên.",
        "Cúi xin các cụ về hưởng lễ, phù hộ cho con cháu mạnh khỏe, trong nhà êm ấm, mọi việc hanh thông.",
        ...KET],
    },
    {
      ma: "doan-ngo", ten: "Tết Đoan Ngọ (mùng 5 tháng Năm)",
      goiY: (i) => (i.lunar.month === 5 && i.lunar.day === 5 ? "" : "Tết Đoan Ngọ là mùng 5 tháng Năm âm lịch; nhiều nơi cúng vào giờ Ngọ."),
      soan: (i) => [...MO, ...THAN_LINH, giaTien(i),
        `Hôm nay là ${ngayAm(i)}${i.lunar.month === 5 && i.lunar.day === 5 ? ", Tết Đoan Ngọ" : ""}.`, tinChu(i),
        "Con thành tâm sắm lễ rượu nếp, hoa quả, bánh tro, hương hoa, kính dâng chư vị Tôn thần và các cụ gia tiên.",
        "Cúi xin chư vị phù hộ cho cả nhà mạnh khỏe, tránh được bệnh tật, mùa màng tươi tốt, mọi việc bình an.",
        ...KET],
    },
    {
      ma: "trung-thu", ten: "Rằm tháng Tám (Trung thu)",
      goiY: (i) => (i.lunar.month === 8 && i.lunar.day === 15 ? "" : "Tết Trung thu là Rằm tháng Tám âm lịch; lễ thường có bánh nướng, bánh dẻo, hoa quả."),
      soan: (i) => [...MO, ...THAN_LINH, giaTien(i),
        `Hôm nay là ${ngayAm(i)}${i.lunar.month === 8 && i.lunar.day === 15 ? ", Tết Trung thu" : ""}.`, tinChu(i),
        "Con thành tâm sắm lễ bánh trái, hoa quả, hương hoa, trà nước, kính dâng chư vị Tôn thần và các cụ gia tiên.",
        "Cúi xin chư vị phù hộ cho con cháu mạnh khỏe, ngoan ngoãn, học hành tấn tới, gia đình sum vầy, an khang.",
        ...KET],
    },
    {
      ma: "le-phat", ten: "Lễ Phật ở chùa (chính điện)",
      goiY: () => "Theo lệ, vào chùa nên lễ ban Đức Ông trước rồi mới lên chính điện. Lễ dâng Phật là đồ chay: hương, hoa, quả, oản; không dâng đồ mặn ở chính điện.",
      soan: (i) => [...MO,
        "Con kính lạy Đức Bổn sư Thích Ca Mâu Ni Phật, Đức A Di Đà Phật, Đức Quán Thế Âm Bồ Tát, Đức Địa Tạng Vương Bồ Tát.",
        "Con kính lạy chư Phật mười phương, chư Đại Bồ Tát, chư Hiền Thánh Tăng.",
        `Hôm nay là ${ngayAm(i)}. ${tinChu(i)}`,
        `Con về ${noiLe(i)} thành tâm dâng hương hoa, phẩm vật, kính lễ Tam bảo.`,
        ...cauXin(i, "Cúi xin chư Phật, chư Bồ Tát từ bi gia hộ cho con và gia đình thân tâm an lạc, tai qua nạn khỏi, phúc tuệ tăng trưởng, mọi việc thuận duyên."),
        "Nam mô A Di Đà Phật! (3 lần)"],
    },
    {
      ma: "duc-ong", ten: "Lễ Đức Ông ở chùa",
      goiY: () => "Ban Đức Ông thường ở bên phải chính điện (nhìn từ ngoài vào). Nên lễ Đức Ông trước khi lên chính điện.",
      soan: (i) => [...MO,
        "Con kính lạy Đức Ông Tu Đạt Đa, Đức Hộ pháp Già lam Chân tể, chư vị Hộ pháp Thiện thần cai quản nơi chùa này.",
        `Hôm nay là ${ngayAm(i)}. ${tinChu(i)}`,
        `Con về ${noiLe(i)} thành tâm sắm lễ, kính dâng trước án, xin phép Đức Ông cho con được vào lễ Phật.`,
        ...cauXin(i, "Cúi xin Đức Ông chứng giám lòng thành, che chở cho con và gia đình được bình an, làm ăn ngay thẳng, gặp nhiều may mắn."),
        ...KET],
    },
    {
      ma: "thanh-hoang", ten: "Lễ đình làng (Thành hoàng)",
      goiY: () => "Đình thờ Thành hoàng làng; lễ thường có hương, hoa, quả, trầu cau, rượu.",
      soan: (i) => [...MO,
        "Con kính lạy Đức Đương cảnh Thành hoàng bản thổ, chư vị Tôn thần được phụng thờ tại đình làng.",
        `Hôm nay là ${ngayAm(i)}. ${tinChu(i)}`,
        `Con đến ${noiLe(i)} thành tâm sắm lễ hương hoa, trầu cau, phẩm vật, kính dâng trước án.`,
        ...cauXin(i, "Cúi xin Ngài chứng giám, phù hộ cho dân làng yên ổn, mùa màng tươi tốt, gia đình con mạnh khỏe, làm ăn thuận lợi."),
        ...KET],
    },
    {
      ma: "thanh-mau", ten: "Lễ đền, phủ thờ Mẫu",
      goiY: () => "Đền, phủ thờ Mẫu thường lễ Phật ở điện Phật trước, rồi đến ban Mẫu; lễ có hương, hoa, quả, trầu cau, oản.",
      soan: (i) => [...MO,
        "Con kính lạy Đệ nhất Thượng thiên Thánh Mẫu, Đệ nhị Thượng ngàn Thánh Mẫu, Đệ tam Thoải phủ Thánh Mẫu.",
        "Con kính lạy chư vị Quan lớn, Chầu bà, Ông Hoàng, Cô, Cậu cùng chư vị Thánh hiền tại đền phủ.",
        `Hôm nay là ${ngayAm(i)}. ${tinChu(i)}`,
        `Con về ${noiLe(i)} thành tâm dâng lễ, kính trình lên Thánh Mẫu.`,
        ...cauXin(i, "Cúi xin Thánh Mẫu ban phúc lộc, độ cho con và gia đình bình an, khỏe mạnh, buôn bán hanh thông, cầu gì được nấy."),
        ...KET],
    },
    {
      ma: "thanh-tran", ten: "Lễ Đức Thánh Trần",
      goiY: () => "Đền thờ Đức Thánh Trần (Hưng Đạo Đại Vương); lễ hội chính vào tháng Tám âm lịch.",
      soan: (i) => [...MO,
        "Con kính lạy Đức Thánh Trần Hưng Đạo Đại Vương, cùng phu nhân, các con và chư vị tướng lĩnh được phối thờ.",
        `Hôm nay là ${ngayAm(i)}. ${tinChu(i)}`,
        `Con đến ${noiLe(i)} thành tâm dâng lễ, ghi nhớ công đức Ngài giữ nước an dân.`,
        ...cauXin(i, "Cúi xin Đức Thánh chứng giám, phù hộ cho con và gia đình mạnh khỏe, gặp điều lành, tránh điều dữ, công việc thuận lợi."),
        ...KET],
    },
    {
      ma: "quan-thanh", ten: "Lễ Quan Thánh Đế Quân",
      goiY: () => "Quan Thánh thường được thờ ở đền, miếu, hội quán; hai bên là Quan Bình và Châu Xương.",
      soan: (i) => [...MO,
        "Con kính lạy Hiệp thiên Đại đế Quan Thánh Đế Quân, cùng Quan Bình Thái tử và Châu Xương tướng quân.",
        `Hôm nay là ${ngayAm(i)}. ${tinChu(i)}`,
        `Con đến ${noiLe(i)} thành tâm dâng lễ, kính trình trước án.`,
        ...cauXin(i, "Cúi xin Đức Thánh soi xét lòng thành, phù hộ cho con giữ được chữ tín, làm ăn ngay thẳng, gia đình bình an."),
        ...KET],
    },
    {
      ma: "thien-hau", ten: "Lễ Thiên Hậu Thánh Mẫu (chùa Bà)",
      goiY: () => "Thiên Hậu thường được thờ ở chùa Bà, hội quán người Hoa; vía Bà vào ngày 23 tháng Ba âm lịch.",
      soan: (i) => [...MO,
        "Con kính lạy Thiên Hậu Thánh Mẫu cùng chư vị Thần linh được phối thờ nơi đây.",
        `Hôm nay là ${ngayAm(i)}. ${tinChu(i)}`,
        `Con đến ${noiLe(i)} thành tâm dâng lễ, kính trình trước án.`,
        ...cauXin(i, "Cúi xin Thánh Mẫu che chở cho con và gia đình đi lại bình an, làm ăn thuận lợi, sức khỏe dồi dào."),
        ...KET],
    },
    {
      ma: "ba-chua-xu", ten: "Lễ Bà Chúa Xứ",
      goiY: () => "Lễ vía Bà Chúa Xứ núi Sam (An Giang) từ 23 đến 27 tháng Tư âm lịch.",
      soan: (i) => [...MO,
        "Con kính lạy Bà Chúa Xứ Thánh Mẫu cùng chư vị Thần linh cai quản nơi đây.",
        `Hôm nay là ${ngayAm(i)}. ${tinChu(i)}`,
        `Con đến ${noiLe(i)} thành tâm dâng hương hoa, phẩm vật, kính trình trước án.`,
        ...cauXin(i, "Cúi xin Bà phù hộ cho con và gia đình mạnh khỏe, buôn bán hanh thông, tai qua nạn khỏi, mọi việc hanh thông."),
        ...KET],
    },
    {
      ma: "ba-chua-kho", ten: "Lễ Bà Chúa Kho (cầu tài lộc)",
      goiY: () => "Đầu năm nhiều người đến đền Bà Chúa Kho xin lộc; cuối năm quay lại lễ tạ.",
      soan: (i) => [...MO,
        "Con kính lạy Bà Chúa Kho cùng chư vị Thần linh cai quản nơi đây.",
        `Hôm nay là ${ngayAm(i)}. ${tinChu(i)}`,
        `Con đến ${noiLe(i)} thành tâm sắm lễ, kính dâng trước án.`,
        ...cauXin(i, "Cúi xin Bà ban lộc, cho con làm ăn chân chính, tiền vào như nước, giữ được của, cuối năm con xin về lễ tạ."),
        ...KET],
    },
    {
      ma: "mieu-tho-dia", ten: "Lễ miếu Thổ địa, Sơn thần",
      goiY: () => "Miếu nhỏ ở đầu làng, ven đường, chân núi; lễ đơn giản với hương, hoa, quả.",
      soan: (i) => [...MO,
        "Con kính lạy Ngài Thổ địa, Ngài Sơn thần cùng chư vị Thần linh cai quản xứ này.",
        `Hôm nay là ${ngayAm(i)}. ${tinChu(i)}`,
        `Con đi qua ${noiLe(i)}, thành tâm thắp nén hương, kính dâng lên các Ngài.`,
        ...cauXin(i, "Cúi xin các Ngài che chở cho con đi lại bình an, gặp điều lành, tránh điều dữ."),
        ...KET],
    },
    {
      ma: "gio-to", ten: "Giỗ Tổ dòng họ (tại nhà thờ họ)",
      soan: (i) => {
        const h = dongHo(i);
        const to = (i.thuyTo || "").trim();
        return [...MO,
          "Con kính lạy Hoàng thiên Hậu thổ chư vị Tôn thần.",
          "Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản xứ Thổ địa, Ngài Bản gia Táo quân cùng chư vị Tôn thần cai quản nơi này.",
          `Con kính lạy ${to ? `cụ Thủy tổ ${to}` : "cụ Thủy tổ"} dòng họ ${h}, cùng các cụ Cao tổ, Tằng tổ, Hiển tổ, liệt vị Tiên linh nội ngoại của dòng họ ${h}.`,
          `Hôm nay là ${ngayAm(i)}, là ngày giỗ Tổ của dòng họ ${h}.`,
          `Con là ${ten(i)}, thay mặt con cháu trong họ, tại nhà thờ họ ở ${(i.nhaTho || "").trim() || noi(i)}.`,
          "Nhớ công đức Tổ tiên gây dựng cơ nghiệp, con cháu các chi, các phái cùng về đây, thành tâm sắm sửa hương hoa, lễ vật, kính dâng trước án.",
          "Kính mời các cụ Tổ tiên về hưởng lễ, chứng giám lòng thành của con cháu.",
          "Cúi xin các cụ phù hộ cho con cháu trong họ mạnh khỏe, hòa thuận, đoàn kết, học hành tiến tới, làm ăn yên ổn, giữ gìn nề nếp gia phong.",
          ...KET];
      },
    },
    {
      ma: "thanh-minh", ten: "Tảo mộ Thanh minh (tại mộ)",
      goiY: () => "Tảo mộ thường làm trong tiết Thanh minh (từ khoảng ngày 4 hoặc 5 tháng 4 dương lịch); thăm mộ xong rồi mới cúng ở nhà.",
      soan: (i) => {
        const n = i.nguoiMat || {};
        const nguoi = [(n.quanHe || "").trim(), (n.ten || "").trim()].filter(Boolean).join(" ");
        return [...MO,
          "Con kính lạy Hoàng thiên Hậu thổ chư vị Tôn thần.",
          "Con kính lạy Ngài Sơn thần, Thổ địa cùng chư vị Tôn thần cai quản khu mộ này.",
          `Hôm nay là ${ngayAm(i)}, gặp tiết Thanh minh.`, tinChu(i),
          `Con cháu dòng họ ${dongHo(i)} đến thăm phần mộ của ${nguoi || TRONG}, sửa sang, đắp lại, nhổ cỏ, quét dọn cho sạch sẽ.`,
          "Con thành tâm sắm lễ hương hoa, phẩm vật, kính lễ chư vị Tôn thần, xin cho phần mộ được yên ổn, mát mẻ.",
          `Kính mời hương linh ${nguoi || "người đã khuất"} về hưởng lễ, chứng giám lòng thành, phù hộ cho con cháu mạnh khỏe, bình an.`,
          ...KET];
      },
    },
    {
      ma: "chung-that", ten: "Cúng 49 ngày, 100 ngày (người mới mất)",
      goiY: (i) => {
        const l = i.ngayLe;
        if (!l) return "";
        const ten = i.tuan === "100" ? "100 ngày" : "49 ngày";
        const trung = i.ngayChon && l.d === i.ngayChon.d && l.m === i.ngayChon.m && l.y === i.ngayChon.y;
        return `Theo ngày mất trong gia phả (tính cả ngày mất là ngày thứ nhất), lễ ${ten} rơi vào ngày ${l.d}/${l.m}/${l.y} dương lịch${trung ? ", đúng ngày đang chọn." : "; ngày đang chọn chưa trùng."}`;
      },
      soan: (i) => {
        const n = i.nguoiMat || {};
        const nguoi = [(n.quanHe || "").trim(), (n.ten || "").trim() || TRONG].filter(Boolean).join(" ");
        const le = i.tuan === "100" ? "lễ Tốt khốc (một trăm ngày)" : "lễ Chung thất (bốn mươi chín ngày)";
        return [...MO, ...THAN_LINH, giaTien(i),
          `Hôm nay là ${ngayAm(i)}, là ${le} của ${nguoi}.`, tinChu(i),
          "Thương nhớ người đã khuất, con cháu thành tâm sắm sửa hương hoa, lễ vật, kính dâng trước linh vị.",
          `Kính mời hương linh ${nguoi} về hưởng lễ, chứng giám lòng thành của con cháu. Nguyện cho hương linh được siêu thoát, an nhiên nơi cõi lành.`,
          "Kính mời các cụ gia tiên nội ngoại cùng về hưởng lễ, dẫn dắt hương linh, phù hộ cho con cháu mạnh khỏe, bình an.",
          ...KET];
      },
    },
    {
      ma: "cung-mu", ten: "Cúng đầy tháng, thôi nôi (cúng Mụ)",
      soan: (i) => {
        const be = (i.tenBe || "").trim() || TRONG;
        const le = i.leBe === "thoi-noi" ? "lễ thôi nôi tròn một năm" : "lễ đầy tháng";
        return [...MO,
          "Con kính lạy Đức Ông, mười hai Bà Mụ cùng chư vị Tiên bà đã nặn hình, giữ vóc cho cháu.",
          "Con kính lạy Ngài Bản gia Thổ công, Táo quân cùng chư vị Tôn thần.",
          "Con kính lạy các cụ Tổ tiên nội ngoại.",
          `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
          `Nhân ${le} của cháu ${be}, con thành tâm sắm lễ hương hoa, xôi chè, phẩm vật, kính dâng trước án.`,
          "Kính mong Đức Ông, các Bà Mụ cùng Tổ tiên chứng giám, phù hộ cho cháu hay ăn chóng lớn, mạnh khỏe, ngoan ngoãn, ngủ yên giấc, cả nhà bình an.",
          ...KET];
      },
    },
    {
      ma: "co-hon", ten: "Cúng chúng sinh (cô hồn)",
      goiY: () => "Lễ này cúng ngoài trời hoặc trước cửa, thường vào Rằm tháng Bảy; nhiều nhà buôn bán cúng thêm mùng 2 và 16 âm lịch hằng tháng.",
      soan: (i) => [
        "Nam mô A Di Đà Phật! (3 lần)",
        "Nam mô Đại Bi Quán Thế Âm Bồ Tát.",
        "Con kính lạy Đức Địa Tạng Vương Bồ Tát, chư vị Tôn thần cai quản nơi này.",
        `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
        "Con thành tâm sắm sửa cháo lá đề, gạo muối, bánh trái, hương hoa, phẩm vật, đặt trước cửa nhà.",
        "Kính mời các vị cô hồn, các hương linh không nơi nương tựa quanh vùng này về đây thụ hưởng, chia nhau cho đều, no đủ rồi an lòng, sớm được siêu thoát.",
        "Cầu cho gia đình con được bình an, ra vào thuận lợi, làm ăn yên ổn.",
        "Nam mô A Di Đà Phật! (3 lần)"],
    },
    {
      ma: "bao-to", ten: "Báo cáo Tổ tiên (cưới hỏi, sinh con, đỗ đạt, đi xa...)",
      soan: (i) => {
        const viec = VIEC_BAO[i.viecBao] || (i.viecBao || "").trim() || TRONG;
        return [...MO, ...THAN_LINH,
          `Con kính lạy các cụ Tổ khảo, Tổ tỷ, chư vị Hương linh gia tiên nội ngoại dòng họ ${dongHo(i)}.`,
          `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
          `Con thành tâm sắm lễ hương hoa, phẩm vật, kính cáo cùng Tổ tiên: ${viec}.`,
          "Kính mời các cụ về hưởng lễ, chứng giám, phù hộ cho việc này được thuận lợi, mọi người trong nhà mạnh khỏe, bình an.",
          ...KET];
      },
    },
    ...[
      ["nhap-trach", "Nhập trạch (về nhà mới)"],
      ["khai-truong", "Khai trương cửa hàng"],
      ["dong-tho", "Động thổ, khởi công"],
    ].map(([ma, tenBai]) => ({
      ma, ten: tenBai,
      goiY: (i) => (i.danhGiaNgay ? `Theo tab Ngày tốt, ngày này được xếp loại: ${i.danhGiaNgay}.` : ""),
      soan: (i) => {
        const noiMoi = (i.noiMoi || "").trim() || TRONG;
        const dau = [...MO, "Con kính lạy Hoàng thiên Hậu thổ chư vị Tôn thần.", `Con kính lạy Ngài Đương niên Thái Tuế năm ${i.canChiNam} chí đức Tôn thần.`];
        if (ma === "nhap-trach") return [...dau,
          "Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản xứ Thổ địa, Ngài Bản gia Táo quân, Ngũ phương Long mạch, Tài thần cùng chư vị Tôn thần cai quản nơi này.",
          "Con kính lạy các vị Tiền chủ, Hậu chủ từng ngụ tại nơi này.",
          `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
          `Nay con dọn về ở tại ${noiMoi}. Con thành tâm sắm lễ hương hoa, phẩm vật, kính cáo cùng các Ngài, xin cho gia đình được nhập trạch, cư ngụ lâu dài nơi đây.`,
          "Cúi xin các Ngài che chở cho cả nhà mạnh khỏe, bình an, ra vào thuận lợi, làm ăn phát đạt.",
          "Con cũng kính mời các cụ gia tiên nội ngoại về nơi ở mới, phù hộ cho con cháu.",
          ...KET];
        if (ma === "khai-truong") return [...dau,
          "Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản xứ Thổ địa, Ngài Thần Tài cùng chư vị Tôn thần cai quản nơi này.",
          `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
          `Hôm nay con khai trương ${(i.tenCoSo || "").trim() || TRONG} tại ${noiMoi}.`,
          "Con thành tâm sắm lễ hương hoa, phẩm vật, kính mời các Ngài về chứng giám, phù hộ cho việc buôn bán được thuận lợi, khách hàng tin cậy, tiền vào dồi dào, mọi việc hanh thông.",
          ...KET];
        return [...dau,
          "Con kính lạy Ngài Bản cảnh Thành hoàng, Ngài Bản xứ Thổ địa, Ngũ phương Long mạch Tôn thần, Thổ địa Phúc đức Chính thần cai quản khu đất này.",
          "Con kính lạy các vị Tiền chủ, Hậu chủ và các hương linh còn vương nơi đây.",
          `Hôm nay là ${ngayAm(i)}.`, tinChu(i),
          `Nay con chọn được ngày lành, khởi công ${(i.congViec || "").trim() || "xây dựng"} tại ${noiMoi}.`,
          "Con thành tâm sắm lễ hương hoa, phẩm vật, kính cáo cùng các Ngài, xin cho việc khởi công được thuận lợi, thợ thầy an toàn, công trình vững bền, sớm hoàn thành.",
          ...KET];
      },
    })),
  ];

  function timBai(ma) { return BAI.find((b) => b.ma === ma) || null; }
  /** info: { hoTen, diaChi, lunar: {day, month, year, leap}, canChiNam, ... } */
  function soan(ma, info) {
    const b = timBai(ma);
    if (!b) return null;
    return { tieuDe: `Văn khấn ${b.ten}`, dong: b.soan(info), goiY: b.goiY ? b.goiY(info) : "" };
  }
  function vanBan(bai) { return [bai.tieuDe.toUpperCase(), "", ...bai.dong].join("\n"); }

  /* ---------- Nhớ tên, địa chỉ ---------- */
  const KHOA = "tuvi.vankhan.nguoi";
  function docNguoi(kho) {
    try {
      const o = JSON.parse((kho && kho.getItem(KHOA)) || "null");
      if (!o || typeof o !== "object") return null;
      return { hoTen: String(o.hoTen || "").slice(0, 120), diaChi: String(o.diaChi || "").slice(0, 300) };
    } catch (_) { return null; }
  }
  function luuNguoi(kho, o) {
    try { if (kho) kho.setItem(KHOA, JSON.stringify({ hoTen: String(o.hoTen || "").slice(0, 120), diaChi: String(o.diaChi || "").slice(0, 300) })); } catch (_) { /* bỏ qua */ }
  }
  function xoaNguoi(kho) { try { if (kho) kho.removeItem(KHOA); } catch (_) { /* bỏ qua */ } }

  /** Người đã mất trong gia phả (chỉ đọc). */
  const KHOA_GP = "tuvi111.giaPha.v1";
  function nguoiMatGiaPha(kho) {
    try {
      const ds = JSON.parse((kho && kho.getItem(KHOA_GP)) || "[]");
      if (!Array.isArray(ds)) return [];
      const so = (v, a, b) => (Number.isInteger(Number(v)) && Number(v) >= a && Number(v) <= b ? Number(v) : null);
      return ds.filter((p) => p && p.deceased && String(p.name || "").trim()).map((p) => {
        const dl = p.deathLunar || {};
        const day = so(dl.day, 1, 30), month = so(dl.month, 1, 12);
        return { id: String(p.id || ""), ten: String(p.name).trim().slice(0, 120), ngayAm: day && month ? { day, month, year: so(dl.year, 1600, 2600), ...(dl.leap ? { leap: true } : {}) } : null };
      });
    } catch (_) { return []; }
  }
  /** Giỗ đầu là năm thứ nhất sau năm mất, giỗ hết năm thứ hai. */
  const lanGio = (namMat, namNay) => (namMat ? namNay - namMat : null);

  /* ---------- Giao diện ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Bài văn khấn hợp với ngày âm lịch (chỉ các ngày lễ cố định).
  const LE_CO_DINH = { "1/1": ["mung1-tet"], "10/1": ["via-than-tai"], "15/1": ["ram-gieng"], "3/3": ["han-thuc"], "5/5": ["doan-ngo"], "15/7": ["vu-lan", "co-hon"], "15/8": ["trung-thu"], "23/12": ["tien-tao"] };
  // ngayMai: âm lịch của hôm sau, để biết ngày cuối năm (29 hay 30 Tết).
  function baiTheoNgay(lunar, ngayMai) {
    if (!lunar) return [];
    if (ngayMai && ngayMai.day === 1 && ngayMai.month === 1 && !lunar.leap) return ["tat-nien", "giao-thua-ngoai", "giao-thua-trong"];
    const ds = (!lunar.leap && LE_CO_DINH[`${lunar.day}/${lunar.month}`]) || []; // lễ và ngày giỗ chỉ tính ở tháng thường, không lặp lại ở tháng nhuận
    if (ds.length) return ds.slice();
    return lunar.day === 1 || lunar.day === 15 ? ["mung1-ram"] : [];
  }
  // Người trong gia phả có ngày giỗ (âm lịch) trùng ngày đang chọn.
  // Mất ngày 30 mà năm nay tháng đó chỉ có 29 ngày thì giỗ vào ngày 29, giống tab Gia phả.
  function trungNgayGio(ngayAm, lunar) {
    if (!ngayAm || !lunar || lunar.leap || ngayAm.month !== lunar.month) return false;
    let L = root.LichNgayTot;
    if (!L && typeof require === "function") { try { L = require("./lich-ngay-tot.js"); } catch (_) { /* so khớp đúng ngày */ } }
    const dai = ngayAm.day === 30 && lunar.year && L ? L.lunarMonthLength(lunar.month, lunar.year, false) || 29 : 30;
    return Math.min(ngayAm.day, dai) === lunar.day;
  }
  function gioTrongNgay(ds, lunar) {
    if (!lunar || !Array.isArray(ds)) return [];
    return ds.filter((p) => p && trungNgayGio(p.ngayAm, lunar));
  }
  // Đường link mở thẳng một bài: #vankhan=<mã bài>.
  function maLink(ma) { return `#vankhan=${ma}`; }
  function giaiMaLink(hash) {
    const m = /^#vankhan=([a-z0-9-]{1,40})$/.exec(String(hash || ""));
    return m && timBai(m[1]) ? m[1] : null;
  }
  const NHOM = [
    ["Ngày thường, mùng Một, ngày Rằm", ["mung1-ram", "gia-tien", "tho-cong", "sao-giai-han"]],
    ["Tết và lễ trong năm", ["tien-tao", "tat-nien", "giao-thua-ngoai", "giao-thua-trong", "mung1-tet", "via-than-tai", "ram-gieng", "han-thuc", "doan-ngo", "vu-lan", "co-hon", "trung-thu"]],
    ["Người đã mất, dòng họ", ["gio", "chung-that", "thanh-minh", "gio-to", "bao-to"]],
    ["Việc trong nhà", ["cung-mu", "nhap-trach", "dong-tho", "khai-truong"]],
    ["Đi lễ đình, đền, chùa", ["le-phat", "duc-ong", "thanh-hoang", "thanh-mau", "thanh-tran", "quan-thanh", "thien-hau", "ba-chua-xu", "ba-chua-kho", "mieu-tho-dia"]],
  ];
  function nhomBai() {
    const theoMa = new Map(BAI.map((b) => [b.ma, b]));
    const daXep = new Set();
    const ra = NHOM.map(([ten, ds]) => ({ ten, bai: ds.filter((ma) => theoMa.has(ma)).map((ma) => { daXep.add(ma); return theoMa.get(ma); }) })).filter((g) => g.bai.length);
    const con = BAI.filter((b) => !daXep.has(b.ma));
    if (con.length) ra.push({ ten: "Khác", bai: con });
    return ra;
  }

  function ganGiaoDien() {
    const $ = (id) => document.getElementById(id);
    const form = $("vkForm");
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "1";
    const L = root.LichNgayTot;
    const kho = (() => { try { return root.localStorage || null; } catch (_) { return null; } })();
    const chon = $("vkLoai");
    chon.innerHTML = nhomBai().map((g) => `<optgroup label="${esc(g.ten)}">` + g.bai.map((b) => `<option value="${b.ma}">${esc(b.ten)}</option>`).join("") + "</optgroup>").join("");
    const daLuu = docNguoi(kho);
    if (daLuu) { $("vkTen").value = daLuu.hoTen; $("vkDiaChi").value = daLuu.diaChi; $("vkNho").checked = true; }
    if (!$("vkNgay").value) {
      const d = new Date(); const p = (n) => String(n).padStart(2, "0");
      $("vkNgay").value = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    }
    let dsMat = [];
    const napNguoiMat = () => {
      const o = $("vkNguoiMat"), dangChon = o.value;
      dsMat = nguoiMatGiaPha(kho);
      o.innerHTML = `<option value="">Tự nhập tên</option>` + dsMat.map((p) => `<option value="${esc(p.id)}">${esc(p.ten)}${p.ngayAm ? ` (giỗ ${p.ngayAm.day}/${p.ngayAm.month} âm)` : ""}</option>`).join("");
      o.value = dsMat.some((p) => p.id === dangChon) ? dangChon : "";
    };
    napNguoiMat();
    document.addEventListener("giapha:changed", () => { napNguoiMat(); ve(); });
    let hienTai = null;
    const ve = () => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec($("vkNgay").value);
      if (!m || !L) { $("vkVanBan").innerHTML = ""; return; }
      document.querySelectorAll("#vkForm [data-bai]").forEach((x) => { x.hidden = !x.dataset.bai.split(" ").includes(chon.value); });
      if ($("vkViecBao")?.value !== "khac") { const o = $("vkViecKhac")?.closest("label"); if (o) o.hidden = true; }
      const lunar = L.solarToLunar(Number(m[3]), Number(m[2]), Number(m[1]));
      const info = { hoTen: $("vkTen").value, diaChi: $("vkDiaChi").value, viec: $("vkViec")?.value || "", lunar, canChiNam: L.canChiName(L.canChiYear(lunar.year)),
        dongHo: $("vkDongHo")?.value || "", thuyTo: $("vkThuyTo")?.value || "", nhaTho: $("vkNhaTho")?.value || "", viecBao: $("vkViecBao")?.value || "", tuan: $("vkTuan")?.value || "49", tenBe: $("vkTenBe")?.value || "", leBe: $("vkLeBe")?.value || "" };
      if (chon.value === "bao-to" && info.viecBao === "khac") info.viecBao = $("vkViecKhac")?.value || "";
      if (["gio", "thanh-minh", "chung-that"].includes(chon.value)) {
        const p = dsMat.find((x) => x.id === $("vkNguoiMat").value);
        info.nguoiMat = { ten: p ? p.ten : $("vkTenMat").value, quanHe: $("vkQuanHe").value, ngayAm: p ? p.ngayAm : null, lan: p && p.ngayAm ? lanGio(p.ngayAm.year, lunar.year) : null };
        $("vkTenMatWrap").hidden = Boolean(p);
        if (chon.value === "chung-that" && p && p.ngayAm && p.ngayAm.year && typeof L.lunarToSolar === "function") {
          try {
            const [d0, m0, y0] = L.lunarToSolar(p.ngayAm.day, p.ngayAm.month, p.ngayAm.year, p.ngayAm.leap ? 1 : 0);
            const [d, mm, y] = L.jdToDate(L.jdFromDate(d0, m0, y0) + (info.tuan === "100" ? 99 : 48));
            info.ngayLe = { d, m: mm, y };
            info.ngayChon = { d: Number(m[3]), m: Number(m[2]), y: Number(m[1]) };
          } catch (_) { /* bỏ qua */ }
        }
      }
      info.noiLe = $("vkNoiLe")?.value || ""; info.cau = $("vkCau")?.value || "";
      if (["nhap-trach", "khai-truong", "dong-tho"].includes(chon.value)) {
        info.noiMoi = $("vkNoiMoi").value; info.tenCoSo = $("vkTenCoSo").value; info.congViec = $("vkCongViec").value;
        try { info.danhGiaNgay = L.analyzeDay(Number(m[3]), Number(m[2]), Number(m[1])).ratingText; } catch (_) { /* bỏ qua */ }
      }
      const V = root.VanHan;
      const namSinh = Number($("vkNamSinh").value);
      if (chon.value === "sao-giai-han" && V && Number.isInteger(namSinh) && namSinh >= 1900 && namSinh <= lunar.year) {
        const gt = Number($("vkGioiTinh").value) === -1 ? -1 : 1;
        const tuoi = V.tuoiMu(namSinh, lunar.year);
        const sao = V.saoCuuDieu(tuoi, gt);
        info.sao = { ten: sao.ten, ...sao.cung, tuoi, canChiSinh: L.canChiName(L.canChiYear(namSinh)) };
        info.thaiTue = V.thaiTue(namSinh, lunar.year);
      }
      const bai = soan(chon.value, info);
      hienTai = bai;
      $("vkVanBan").innerHTML = `<h2>${esc(bai.tieuDe)}</h2>${bai.dong.map((d) => `<p>${esc(d)}</p>`).join("")}`;
      const mai = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + 1);
      const leNgay = baiTheoNgay(lunar, L.solarToLunar(mai.getDate(), mai.getMonth() + 1, mai.getFullYear())).filter((ma) => ma !== chon.value).map((ma) => timBai(ma)).filter(Boolean);
      const gioHom = chon.value === "gio" ? [] : gioTrongNgay(dsMat, lunar);
      $("vkGoiY").textContent = [bai.goiY, leNgay.length ? `Ngày này có lễ: ${leNgay.map((b) => b.ten).join("; ")}.` : "",
        gioHom.length ? `Ngày giỗ trong gia phả: ${gioHom.map((p) => p.ten).join(", ")}.` : ""].filter(Boolean).join(" ");
      if ($("vkNho").checked) luuNguoi(kho, info);
    };
    form.addEventListener("input", ve);
    form.addEventListener("change", ve);
    form.addEventListener("submit", (e) => { e.preventDefault(); ve(); });
    $("vkNho").addEventListener("change", () => { if (!$("vkNho").checked) xoaNguoi(kho); });
    const tb = $("vkThongBao");
    $("vkChep").addEventListener("click", () => {
      if (!hienTai) return;
      const chu = vanBan(hienTai);
      const loi = () => { tb.textContent = "Máy không cho sao chép tự động; hãy chọn chữ rồi sao chép."; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(chu).then(() => { tb.textContent = "Đã sao chép."; }, loi);
      else loi();
    });
    $("vkIn").addEventListener("click", () => { const f = root.inTrang || root.print; if (typeof f === "function") f.call(root); });
    const nutLink = $("vkLink");
    if (nutLink) nutLink.addEventListener("click", () => {
      const link = location.origin + location.pathname + maLink(chon.value);
      const loi = () => { tb.textContent = `Đường link: ${link}`; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(() => { tb.textContent = "Đã sao chép đường link tới bài này."; }, loi);
      else loi();
    });
    const moTuLink = () => {
      const ma = giaiMaLink(location.hash);
      if (!ma) return;
      chon.value = ma;
      const nutTab = document.querySelector('.tab-button[data-tab="vankhan"]');
      if (nutTab) nutTab.click();
      ve();
    };
    ve();
    if (document.readyState === "complete") moTuLink();
    else addEventListener("load", moTuLink, { once: true });
    addEventListener("hashchange", moTuLink);
  }
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ganGiaoDien);
    else ganGiaoDien();
  }

  return { BAI, NHOM, nhomBai, maLink, giaiMaLink, baiTheoNgay, gioTrongNgay, haiNam, timBai, soan, vanBan, tenNgay, nguoiMatGiaPha, lanGio, docNguoi, luuNguoi, xoaNguoi, ganGiaoDien };
});
