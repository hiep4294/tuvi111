/* Bát Tự mở rộng, tính từ bốn trụ mà bộ máy đã lập (không sửa bộ máy):
 * vòng trường sinh, sao trong trụ (thần sát), hợp xung hình hại phá, tuần không, thai nguyên, mệnh cung,
 * ý nghĩa thập thần, quan hệ của năm đang xem và 10 năm tới với bốn trụ.
 * Chỉ để tham khảo, không tự chọn Dụng thần. */
(function (root) {
  "use strict";
  const VERSION = "1.2.0";
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const HANH = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  const hanhCan = (c) => Math.floor(c / 2);
  const TRU = ["Năm", "Tháng", "Ngày", "Giờ"];
  const mod = (n, m) => ((n % m) + m) % m;

  /* ---------- Thập thần ---------- */
  // Tính của can ngày sinh (Nhật chủ), theo hình ảnh quen dùng trong sách Bát Tự.
  const CAN_Y = Object.freeze({
    "Giáp": "Ví như cây lớn. Thẳng, có chí, chậm đổi ý.",
    "Ất": "Ví như cây leo, hoa cỏ. Mềm, khéo, biết tìm chỗ dựa.",
    "Bính": "Ví như mặt trời. Nhiệt tình, rộng rãi, dễ nóng.",
    "Đinh": "Ví như ngọn đèn. Ấm, tinh ý, hay nghĩ.",
    "Mậu": "Ví như núi, đất lớn. Vững, giữ lời, chậm mà chắc.",
    "Kỷ": "Ví như đất vườn. Kín đáo, chăm chút, hay lo.",
    "Canh": "Ví như sắt thép. Cứng, dứt khoát, trọng lẽ phải.",
    "Tân": "Ví như ngọc, trang sức. Kỹ tính, tự trọng, thích đẹp.",
    "Nhâm": "Ví như sông lớn. Lanh, rộng, thích đi và đổi.",
    "Quý": "Ví như mưa, sương. Nhẹ nhàng, nhạy, nghĩ sâu.",
  });
  const THAP_THAN = {
    "Tỷ Kiên": "người ngang vai: anh em, bạn; tự lập, cạnh tranh lành mạnh",
    "Kiếp Tài": "chia phần, giành phần: dám làm, dễ hao tiền vì người khác",
    "Thực Thần": "ăn uống, sáng tạo, hiền hòa; niềm vui và con cái",
    "Thương Quan": "tài hoa, nói thẳng, không thích bị quản",
    "Chính Tài": "tiền lương, tài sản ổn định, tính cần kiệm",
    "Thiên Tài": "tiền buôn bán, cơ hội, hào phóng",
    "Chính Quan": "kỷ luật, chức vụ, danh dự",
    "Thất Sát": "áp lực, thử thách, quyết đoán",
    "Chính Ấn": "học hành, bằng cấp, sự che chở của mẹ và thầy",
    "Thiên Ấn": "kiến thức riêng, nghiên cứu, trực giác",
    "Nhật chủ": "chính mình (can ngày sinh)",
  };
  function thapThan(ngay, can) {
    const d = hanhCan(ngay), t = hanhCan(can), cung = mod(ngay, 2) === mod(can, 2);
    const k = mod(t - d, 5);
    return [["Tỷ Kiên", "Kiếp Tài"], ["Thực Thần", "Thương Quan"], ["Thiên Tài", "Chính Tài"], ["Thất Sát", "Chính Quan"], ["Thiên Ấn", "Chính Ấn"]][k][cung ? 0 : 1];
  }

  /* ---------- Vòng trường sinh của can ngày (dương đi thuận, âm đi nghịch) ---------- */
  const TRUONG_SINH = ["Trường sinh", "Mộc dục", "Quan đới", "Lâm quan", "Đế vượng", "Suy", "Bệnh", "Tử", "Mộ", "Tuyệt", "Thai", "Dưỡng"];
  const KHOI = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3]; // chi mà can ở Trường sinh
  const TS_Y = { "Trường sinh": "khỏe, mới bắt đầu", "Mộc dục": "chưa ổn định", "Quan đới": "đang lên", "Lâm quan": "mạnh, tự đứng được", "Đế vượng": "mạnh nhất", "Suy": "giảm dần", "Bệnh": "yếu", "Tử": "rất yếu", "Mộ": "cất giữ", "Tuyệt": "yếu nhất, sắp đổi vòng", "Thai": "mầm mới", "Dưỡng": "đang nuôi" };
  const truongSinh = (can, chi) => TRUONG_SINH[mod((chi - KHOI[can]) * (can % 2 === 0 ? 1 : -1), 12)];

  /* ---------- Sao trong trụ ---------- */
  const tam = (chi) => mod(chi, 4); // nhóm tam hợp: 0 Thân Tý Thìn, 1 Tỵ Dậu Sửu, 2 Dần Ngọ Tuất, 3 Hợi Mão Mùi
  const THEO_CAN = {
    "Thiên Ất quý nhân": [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]],
    "Thái Cực quý nhân": [[0, 6], [0, 6], [9, 3], [9, 3], [4, 10, 1, 7], [4, 10, 1, 7], [2, 11], [2, 11], [5, 8], [5, 8]],
    "Văn Xương": [[5], [6], [8], [9], [8], [9], [11], [0], [2], [3]],
    "Kim Dư": [[4], [5], [7], [8], [7], [8], [10], [11], [1], [2]],
    "Quốc Ấn": [[10], [11], [1], [2], [1], [2], [4], [5], [7], [8]],
  };
  const THEO_NGAY = {
    "Lộc thần": [2, 3, 5, 6, 5, 6, 8, 9, 11, 0],
    "Hồng Diễm": [6, 6, 2, 7, 4, 4, 10, 9, 0, 8],
  };
  const DUONG_NHAN = { 0: 3, 2: 6, 4: 6, 6: 9, 8: 0 };
  const THEO_NHOM = { // theo chi năm hoặc chi ngày, thứ tự nhóm: Thân Tý Thìn, Tỵ Dậu Sửu, Dần Ngọ Tuất, Hợi Mão Mùi
    "Dịch Mã": [2, 11, 8, 5], "Đào Hoa": [9, 6, 3, 0], "Hoa Cái": [4, 1, 10, 7], "Tướng Tinh": [0, 9, 6, 3], "Kiếp Sát": [5, 2, 11, 8], "Vong Thần": [11, 8, 5, 2],
  };
  const THIEN_DUC = { 2: "Đinh", 3: "Thân", 4: "Nhâm", 5: "Tân", 6: "Hợi", 7: "Giáp", 8: "Quý", 9: "Dần", 10: "Bính", 11: "Ất", 0: "Tỵ", 1: "Canh" };
  const NGUYET_DUC = [8, 6, 2, 0]; // can theo nhóm của chi tháng: Nhâm, Canh, Bính, Giáp
  const KHOI_CANH = ["Canh Thìn", "Canh Tuất", "Nhâm Thìn", "Mậu Tuất"];
  const SAO_Y = {
    "Thiên Ất quý nhân": ["tot", "Quý nhân lớn nhất: gặp khó hay có người giúp."],
    "Thái Cực quý nhân": ["tot", "Ham tìm hiểu, có trực giác, hợp nghiên cứu."],
    "Thiên Đức": ["tot", "Lòng tốt, được che chở, làm nhẹ điều xấu."],
    "Nguyệt Đức": ["tot", "Hiền hòa, ít gặp tai họa lớn."],
    "Văn Xương": ["tot", "Học hành, thi cử, văn chương."],
    "Lộc thần": ["tot", "Lộc của mình: có sức làm, có miếng ăn."],
    "Kim Dư": ["tot", "Xe cộ, tiện nghi, được bạn đời giúp."],
    "Quốc Ấn": ["tot", "Đáng tin, hợp việc cần con dấu, quy củ."],
    "Tướng Tinh": ["tot", "Khả năng dẫn dắt, tổ chức."],
    "Thiên Y": ["tot", "Hợp nghề y, biết chăm sức khỏe."],
    "Tam Kỳ": ["tot", "Ba can đứng liền theo thứ tự: tài năng khác người."],
    "Thiên Hỷ": ["tot", "Tin vui, cưới hỏi, sinh nở."],
    "Hồng Loan": ["tuy", "Duyên cưới hỏi, tình cảm."],
    "Đào Hoa": ["tuy", "Duyên dáng, được mến; cần giữ chừng mực."],
    "Hồng Diễm": ["tuy", "Lãng mạn, có sức hút."],
    "Dịch Mã": ["tuy", "Hay đi, hay đổi chỗ; động thì có lợi."],
    "Hoa Cái": ["tuy", "Thích nghệ thuật, đời sống tinh thần; hơi cô độc."],
    "Khôi Canh": ["tuy", "Mạnh mẽ, quyết đoán, yêu ghét rõ."],
    "Dương Nhận": ["tuy", "Sức mạnh sắc như dao: dám làm, cần giữ bình tĩnh và an toàn."],
    "Kiếp Sát": ["xau", "Dễ hao hụt bất ngờ; giữ đồ, giữ tiền cẩn thận."],
    "Vong Thần": ["xau", "Dễ phân tâm, thất thoát; nên ghi chép rõ."],
    "Cô Thần": ["xau", "Có lúc thấy lẻ loi; nên chủ động kết nối."],
    "Quả Tú": ["xau", "Kín, ít chia sẻ; nên nói ra điều mình cần."],
  };
  function saoTrongTru(tru) {
    // tru: [{can, chi}] theo thứ tự năm, tháng, ngày, giờ (thêm phần tử thứ 5 nếu xem đại vận hoặc năm).
    const nam = tru[0], thang = tru[1], ngay = tru[2];
    return tru.map((t, i) => {
      const s = [], them = (ten, dk) => { if (dk && !s.includes(ten)) s.push(ten); };
      for (const [ten, bang] of Object.entries(THEO_CAN)) them(ten, bang[ngay.can].includes(t.chi) || bang[nam.can].includes(t.chi));
      for (const [ten, bang] of Object.entries(THEO_NGAY)) them(ten, bang[ngay.can] === t.chi);
      them("Dương Nhận", DUONG_NHAN[ngay.can] === t.chi);
      for (const [ten, bang] of Object.entries(THEO_NHOM)) them(ten, (i !== 0 && bang[tam(nam.chi)] === t.chi) || (i !== 2 && bang[tam(ngay.chi)] === t.chi));
      const td = THIEN_DUC[thang.chi]; them("Thiên Đức", td === CAN[t.can] || td === CHI[t.chi]);
      them("Nguyệt Đức", NGUYET_DUC[tam(thang.chi)] === t.can);
      them("Thiên Y", i !== 1 && mod(thang.chi - 1, 12) === t.chi);
      if (i !== 0) {
        const mua = Math.floor(mod(nam.chi - 2, 12) / 3); // Dần Mão Thìn, Tỵ Ngọ Mùi, Thân Dậu Tuất, Hợi Tý Sửu
        them("Cô Thần", [5, 8, 11, 2][mua] === t.chi); them("Quả Tú", [1, 4, 7, 10][mua] === t.chi);
        them("Hồng Loan", mod(3 - nam.chi, 12) === t.chi); them("Thiên Hỷ", mod(9 - nam.chi, 12) === t.chi);
      }
      them("Khôi Canh", i === 2 && KHOI_CANH.includes(`${CAN[t.can]} ${CHI[t.chi]}`));
      return s;
    });
  }
  function tamKy(tru) {
    const c = tru.slice(0, 4).map((t) => t.can);
    for (const b of [[0, 4, 6], [1, 2, 3], [8, 9, 7]]) for (const k of [0, 1]) if (b.every((x, i) => c[k + i] === x) || b.every((x, i) => c[k + 2 - i] === x)) return b.map((x) => CAN[x]).join(", ");
    return "";
  }

  /* ---------- Hợp, xung, hình, hại, phá ---------- */
  const CAN_HOP = { "0-5": "Thổ", "1-6": "Kim", "2-7": "Thủy", "3-8": "Mộc", "4-9": "Hỏa" };
  const CAN_XUNG = ["0-6", "1-7", "2-8", "3-9"];
  const CHI_HOP = { "0-1": "Thổ", "2-11": "Mộc", "3-10": "Hỏa", "4-9": "Kim", "5-8": "Thủy", "6-7": "Thổ" };
  const TAM_HOP = [[[8, 0, 4], "Thủy"], [[11, 3, 7], "Mộc"], [[2, 6, 10], "Hỏa"], [[5, 9, 1], "Kim"]];
  const TAM_HOI = [[[2, 3, 4], "Mộc"], [[5, 6, 7], "Hỏa"], [[8, 9, 10], "Kim"], [[11, 0, 1], "Thủy"]];
  const HAI = ["0-7", "1-6", "2-5", "3-4", "8-11", "9-10"], PHA = ["0-9", "3-6", "5-8", "2-11", "1-4", "7-10"];
  const HINH = ["0-3", "2-5", "5-8", "2-8", "1-10", "7-10", "1-7"], TU_HINH = [4, 6, 9, 11];
  const QH_Y = {
    "Can hợp": ["tot", "hút nhau, dễ hợp tác"], "Can xung": ["xau", "ý khác nhau, dễ tranh cãi"], "Lục hợp": ["tot", "gắn bó, hỗ trợ"], "Tam hợp": ["tot", "ba chi cùng hướng, sức mạnh rõ"],
    "Bán hợp": ["tot", "hợp nhau một phần"], "Tam hội": ["tot", "ba chi cùng mùa, hành đó rất mạnh"], "Lục xung": ["xau", "va chạm, thay đổi, di chuyển"], "Hình": ["xau", "gò ép, vướng quy định, dễ làm khó nhau"],
    "Tự hình": ["xau", "tự làm khó mình"], "Hại": ["xau", "bất đồng ngầm, cản nhau"], "Phá": ["xau", "sứt mẻ nhỏ, hay làm lại"],
  };
  const cap = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
  function quanHe(tru, ten = TRU) {
    const ra = [], them = (loai, i, j, chu, hanh) => ra.push({ loai, tot: QH_Y[loai][0] === "tot", y: QH_Y[loai][1], tru: j == null ? i.map((x) => ten[x]) : [ten[i], ten[j]], chu, hanh: hanh || "" });
    for (let i = 0; i < tru.length; i++) for (let j = i + 1; j < tru.length; j++) {
      const a = tru[i], b = tru[j], c = cap(a.can, b.can), h = cap(a.chi, b.chi), cc = `${CAN[a.can]} ${CAN[b.can]}`, hh = `${CHI[a.chi]} ${CHI[b.chi]}`;
      if (CAN_HOP[c]) them("Can hợp", i, j, cc, CAN_HOP[c]);
      if (CAN_XUNG.includes(c)) them("Can xung", i, j, cc);
      if (CHI_HOP[h]) them("Lục hợp", i, j, hh, CHI_HOP[h]);
      if (mod(a.chi - b.chi, 12) === 6) them("Lục xung", i, j, hh);
      if (HINH.includes(h)) them("Hình", i, j, hh);
      if (a.chi === b.chi && TU_HINH.includes(a.chi)) them("Tự hình", i, j, hh);
      if (HAI.includes(h)) them("Hại", i, j, hh);
      if (PHA.includes(h)) them("Phá", i, j, hh);
    }
    const chi = tru.map((t) => t.chi);
    for (const [bo, hanh] of TAM_HOP) {
      const co = bo.filter((x) => chi.includes(x)), o = tru.map((t, i) => (bo.includes(t.chi) ? i : -1)).filter((i) => i >= 0);
      if (co.length === 3) them("Tam hợp", o, null, bo.map((x) => CHI[x]).join(" "), hanh);
      else if (co.length === 2 && co.includes(bo[1])) them("Bán hợp", o, null, co.map((x) => CHI[x]).join(" "), hanh);
    }
    for (const [bo, hanh] of TAM_HOI) if (bo.every((x) => chi.includes(x))) them("Tam hội", tru.map((t, i) => (bo.includes(t.chi) ? i : -1)).filter((i) => i >= 0), null, bo.map((x) => CHI[x]).join(" "), hanh);
    return ra;
  }

  /* ---------- Tuần không, thai nguyên, mệnh cung ---------- */
  function tuanKhong(can, chi) { const dau = mod(chi - can, 12); return [mod(dau + 10, 12), mod(dau + 11, 12)]; }
  const thaiNguyen = (thang) => ({ can: mod(thang.can + 1, 10), chi: mod(thang.chi + 3, 12) });
  // Mệnh cung của Bát Tự (khác cung Mệnh của Tử Vi): đếm từ chi tháng và chi giờ, can theo Ngũ hổ độn của năm.
  function menhCung(nam, thang, gio) {
    const m = mod(thang.chi - 2, 12) + 1, g = mod(gio.chi - 2, 12) + 1; // Dần = 1
    let k = 14 - (m + g); if (k <= 0) k += 12;
    const chi = mod(k + 1, 12); // 1 ứng với Dần
    return { can: mod((nam.can % 5) * 2 + 2 + (k - 1), 10), chi };
  }

  const ten = (t) => `${CAN[t.can]} ${CHI[t.chi]}`;
  const truNam = (y) => ({ can: mod(y - 4, 10), chi: mod(y - 4, 12) });

  // Quan hệ của một năm (hoặc đại vận) với bốn trụ gốc.
  function xetNam(tru, y) {
    const n = truNam(y), qh = quanHe([...tru, n], [...TRU, "năm xem"]).filter((q) => q.tru.includes("năm xem") && !(q.tru.length > 2 && q.loai === "Bán hợp" && q.tru.every((x) => x === "năm xem")));
    return { nam: y, text: ten(n), thapThan: thapThan(tru[2].can, n.can), truongSinh: truongSinh(tru[2].can, n.chi), quanHe: qh, sao: saoTrongTru([...tru, n])[4], tuanKhong: tuanKhong(tru[2].can, tru[2].chi).includes(n.chi) };
  }


  /* ---------- Cách cục (theo Tử Bình Chân Thuyên: lấy cách theo tháng sinh) ----------
   * Tàng can của chi tháng xét theo thứ tự bản khí, trung khí, dư khí. Can nào lộ ra ở can năm, tháng hoặc giờ thì lấy
   * thập thần của can đó làm cách; không can nào lộ thì lấy bản khí. Bản khí là Tỷ Kiên, Kiếp Tài thì gọi Kiến lộc
   * (chi tháng là Lộc của can ngày), Dương nhận (can dương, chi tháng là Đế vượng) hoặc Nguyệt kiếp.
   * Phái khác lấy cách theo vượng suy hoặc có thêm ngoại cách (tòng, hóa khí); ở đây chỉ xét chính cách. */
  const TANG_CAN = [[9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 4, 6], [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0]];
  const CACH_Y = {
    "Chính Quan": ["Chính quan cách", "thiện", "Trọng nề nếp, hợp làm trong tổ chức, có đường công danh. Mừng có Tài sinh Quan, Ấn bảo vệ; sợ Thương Quan lộ ra phá Quan."],
    "Thất Sát": ["Thất sát cách", "ác", "Quyết đoán, chịu áp lực tốt, hợp việc cần dũng khí. Cần Thực Thần chế hoặc Ấn hóa thì Sát thành quyền; không có gì chế thì dễ chịu sức ép."],
    "Chính Tài": ["Chính tài cách", "thiện", "Cần kiệm, giữ của, làm ăn chắc chắn. Mừng Thực Thương sinh Tài hoặc Quan đi kèm; sợ Tỷ Kiếp lộ ra tranh tài."],
    "Thiên Tài": ["Thiên tài cách", "thiện", "Hào phóng, nhạy cơ hội, hợp buôn bán. Mừng Thực Thương sinh Tài; sợ Tỷ Kiếp lộ ra tranh tài."],
    "Chính Ấn": ["Chính ấn cách", "thiện", "Hiền, ham học, được che chở. Mừng Quan Sát sinh Ấn; sợ Tài mạnh lộ ra phá Ấn."],
    "Thiên Ấn": ["Thiên ấn cách", "ác", "Suy nghĩ riêng, giỏi nghiên cứu, trực giác tốt. Mừng Tài chế bớt; sợ gặp Thực Thần (Kiêu đoạt thực)."],
    "Thực Thần": ["Thực thần cách", "thiện", "Ôn hòa, khéo tay, có khiếu sáng tạo, biết hưởng. Mừng Tài đi theo; sợ Thiên Ấn lộ ra đoạt thực."],
    "Thương Quan": ["Thương quan cách", "ác", "Tài hoa, nói thẳng, không thích gò bó. Mừng Ấn chế hoặc Tài tiết bớt; sợ gặp Chính Quan."],
    "Kiến lộc": ["Kiến lộc cách", "", "Nhật chủ có gốc ở tháng, tự lập, tự gây dựng. Không lấy chính tháng làm dụng mà xem Quan, Tài, Thực lộ ra ở trụ khác."],
    "Dương nhận": ["Dương nhận cách", "ác", "Nhật chủ rất mạnh, cứng, dám làm. Cần Quan Sát chế; không có thì dễ nóng vội, va chạm."],
    "Nguyệt kiếp": ["Nguyệt kiếp cách", "", "Tháng sinh là Kiếp Tài: tự lập, có bạn bè anh em quanh mình. Xem thêm Quan, Tài, Thực lộ ra ở trụ khác."],
  };
  const CACH_PHA = { "Chính Quan": ["Thương Quan"], "Chính Tài": ["Kiếp Tài", "Tỷ Kiên"], "Thiên Tài": ["Kiếp Tài", "Tỷ Kiên"], "Chính Ấn": ["Chính Tài", "Thiên Tài"], "Thực Thần": ["Thiên Ấn"], "Thương Quan": ["Chính Quan"] };
  const CACH_CUU = { "Chính Quan": ["Chính Ấn", "Thiên Ấn"], "Chính Tài": ["Chính Quan", "Thất Sát"], "Thiên Tài": ["Chính Quan", "Thất Sát"], "Chính Ấn": ["Tỷ Kiên", "Kiếp Tài"], "Thực Thần": ["Thiên Tài", "Chính Tài"], "Thương Quan": ["Chính Ấn", "Thiên Ấn"] };
  const CACH_CHE = { "Thất Sát": ["Thực Thần", "Chính Ấn", "Thiên Ấn"], "Dương nhận": ["Chính Quan", "Thất Sát"], "Thiên Ấn": ["Thiên Tài", "Chính Tài"] };
  function cachCuc(tru) {
    const ngay = tru[2].can, chiThang = tru[1].chi, lo = [tru[0].can, tru[1].can, tru[3].can], tt = (c) => thapThan(ngay, c);
    const tang = TANG_CAN[chiThang], loThan = lo.map(tt);
    let goc = tang[0], cach;
    const ban = tt(tang[0]);
    if (ban === "Tỷ Kiên" || ban === "Kiếp Tài") {
      const ts = truongSinh(ngay, chiThang);
      cach = ts === "Lâm quan" ? "Kiến lộc" : ts === "Đế vượng" && ngay % 2 === 0 ? "Dương nhận" : "Nguyệt kiếp";
    } else {
      goc = tang.find((c) => lo.includes(c) && !["Tỷ Kiên", "Kiếp Tài"].includes(tt(c))) ?? tang[0];
      cach = tt(goc);
    }
    const [ten, loai, y] = CACH_Y[cach];
    const pha = (CACH_PHA[cach] || []).filter((x) => loThan.includes(x)), cuu = (CACH_CUU[cach] || []).filter((x) => loThan.includes(x)), che = (CACH_CHE[cach] || []).filter((x) => loThan.includes(x));
    let xet = "";
    if (pha.length) xet = `Can lộ có ${pha.join(", ")}: cách bị phá${cuu.length ? `, nhưng có ${cuu.join(", ")} lộ ra cứu` : ""}.`;
    else if (CACH_CHE[cach]) xet = che.length ? `Có ${che.join(", ")} lộ ra chế hóa: cách thành.` : "Can lộ chưa thấy thần chế hóa.";
    else if (CACH_PHA[cach]) xet = "Can lộ không thấy thần phá cách.";
    return { cach, ten, loai, y, xet, can: CAN[goc], lo: lo.includes(goc) && !["Kiến lộc", "Dương nhận", "Nguyệt kiếp"].includes(cach) };
  }


  /* ---------- Dấu hiệu ngoại cách (tòng cách) ----------
   * Tòng nhược: can ngày không có gốc (không chi nào tàng can cùng hành), can năm, tháng, giờ không có Tỷ Kiếp, Ấn,
   * bản khí các chi cũng không có Ấn; khi đó theo hành mạnh nhất trong Thực Thương, Tài, Quan Sát: Tòng nhi, Tòng tài, Tòng sát.
   * Chuyên vượng: ba can và bản khí bốn chi đều là Tỷ Kiếp hoặc Ấn, không có Quan Sát. Chưa xét hóa khí cách.
   * Các phái định tòng cách khác nhau nhiều (có phái chấp nhận gốc yếu, có phái không), nên chỉ ghi là "dấu hiệu". */
  const NHOM_TT = { "Tỷ Kiên": "ty", "Kiếp Tài": "ty", "Chính Ấn": "an", "Thiên Ấn": "an", "Thực Thần": "thuc", "Thương Quan": "thuc", "Chính Tài": "tai", "Thiên Tài": "tai", "Chính Quan": "sat", "Thất Sát": "sat" };
  const TEN_TONG = { thuc: ["Tòng nhi", "Thực Thương"], tai: ["Tòng tài", "Tài"], sat: ["Tòng sát", "Quan Sát"] };
  function ngoaiCach(tru) {
    const ngay = tru[2].can, nhom = (c) => NHOM_TT[thapThan(ngay, c)];
    const can3 = [tru[0].can, tru[1].can, tru[3].can], ban = tru.map((t) => TANG_CAN[t.chi][0]);
    const coGoc = tru.some((t) => TANG_CAN[t.chi].some((c) => hanhCan(c) === hanhCan(ngay)));
    const nhomCan = can3.map(nhom), nhomBan = ban.map(nhom);
    if (!coGoc && !nhomCan.some((n) => n === "ty" || n === "an") && !nhomBan.includes("an")) {
      const diem = { thuc: 0, tai: 0, sat: 0 };
      nhomCan.forEach((n) => { if (n in diem) diem[n] += 1; });
      tru.forEach((t, i) => TANG_CAN[t.chi].forEach((c, k) => { const n = nhom(c); if (n in diem) diem[n] += (k === 0 ? 1 : 0.3) * (i === 1 ? 1.5 : 1); }));
      const theo = Object.entries(diem).sort((a, b) => b[1] - a[1])[0][0];
      return { loai: "tong", ten: TEN_TONG[theo][0], theo: TEN_TONG[theo][1], y: `Can ngày không có gốc, không được Tỷ Kiếp hay Ấn giúp; thế ${TEN_TONG[theo][1]} mạnh nhất nên có thể theo cách ${TEN_TONG[theo][0]}: thuận theo ${TEN_TONG[theo][1]} thì tốt, gặp Tỷ Kiếp, Ấn lại không hợp.` };
    }
    if ([...nhomCan, ...nhomBan].every((n) => n === "ty" || n === "an")) return { loai: "vuong", ten: "Chuyên vượng", theo: "Tỷ Kiếp, Ấn", y: "Cả ba can và bản khí bốn chi đều là Tỷ Kiếp hoặc Ấn, không có Quan Sát lộ ra: thế một hành rất mạnh, nên thuận theo hành đó, kỵ gặp Quan Sát khắc mạnh." };
    return null;
  }

  function moRong(bazi, namXem) {
    if (!bazi?.pillars || bazi.pillars.length !== 4) return null;
    const tru = bazi.pillars.map((p) => ({ can: p.stem_id, chi: p.branch_id }));
    if (tru.some((t) => !Number.isInteger(t.can) || !Number.isInteger(t.chi))) return null;
    const sao = saoTrongTru(tru), khong = tuanKhong(tru[2].can, tru[2].chi), ky = tamKy(tru), nam = Number(namXem);
    return {
      tru: tru.map((t, i) => ({ ten: TRU[i], text: ten(t), truongSinh: truongSinh(tru[2].can, t.chi), sao: sao[i], khong: khong.includes(t.chi) })),
      quanHe: quanHe(tru), tuanKhong: khong.map((c) => CHI[c]), tamKy: ky, cachCuc: cachCuc(tru), ngoaiCach: ngoaiCach(tru),
      thaiNguyen: ten(thaiNguyen(tru[1])), menhCung: ten(menhCung(tru[0], tru[1], tru[3])),
      namXem: Number.isFinite(nam) ? xetNam(tru, nam) : null,
      muoiNam: Number.isFinite(nam) ? Array.from({ length: 10 }, (_, i) => xetNam(tru, nam + i)) : [],
    };
  }

  const api = Object.freeze({ VERSION, CAN, CHI, HANH, CAN_Y, THAP_THAN, TS_Y, SAO_Y, QH_Y, thapThan, truongSinh, saoTrongTru, tamKy, quanHe, tuanKhong, thaiNguyen, menhCung, truNam, ten, xetNam, moRong, cachCuc, ngoaiCach, TANG_CAN });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.BatTuMoRong = api;
})(typeof window !== "undefined" ? window : globalThis);
