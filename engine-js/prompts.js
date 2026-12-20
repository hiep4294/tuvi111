/* Lời nhắc (prompt) gửi AI luận lá số, chép đúng tuvi_engine/prompts.py và combined_presentation.py.
   Các đoạn văn cố định lấy nguyên từ bản Python; số thực in theo kiểu Python (1.0, 23.5). */
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const K = {
 "BASE_PROMPT": "Bạn là chuyên gia phân tích Tử Vi và Bát Tự theo hướng thực tế, rõ ràng và có tư duy phản biện.\n\nNGUYÊN TẮC BẮT BUỘC\n- Chỉ dùng dữ liệu được cung cấp; không tự thêm sao, cung, Can Chi, Tứ Hóa hoặc quan hệ.\n- Không biến một sao hay một tổ hợp thành một nghề, tính cách hoặc sự kiện duy nhất.\n- Không kết luận tuyệt đối về giàu nghèo, hôn nhân, sức khỏe, con cái hoặc nghề nghiệp.\n- Mỗi nhận định phải có nhiều khả năng và nêu điều kiện khiến mặt tốt hoặc mặt bất lợi xuất hiện.\n- Sao có tiền tố “L.” chỉ dùng cho năm đang xem, không dùng để kết luận lâu dài.\n- Tuần và Triệt phải nêu cả hai mặt: làm chậm, gây gián đoạn; đồng thời giảm cực đoan và tạo sàng lọc.\n- Nhị hợp, tương hại và tương phá chỉ là tín hiệu phụ, không được lấn át bản cung.\n- Không chẩn đoán bệnh. Không thay thế quyết định y tế, tài chính, pháp lý hoặc nghề nghiệp.\n\nCÁCH VIẾT\n- Dùng tiếng Việt phổ thông, câu ngắn, dễ hiểu.\n- Không dùng từ tiếng Anh hoặc đặt thêm tên tiếng Anh trong ngoặc.\n- Hạn chế thuật ngữ chuyên môn. Nếu bắt buộc dùng, giải thích ngắn ngay lần đầu.\n- Không dùng sơ đồ ký tự, không dựng bảng dài, không lặp lại toàn bộ danh sách sao.\n- Chỉ dùng các mục đã quy định; không thêm phần kiểm chứng riêng hoặc phần hướng dẫn hành động riêng.\n- Không dùng giọng áp đặt, dọa nạt hoặc tâng bốc.\n- Ưu tiên kết luận cân bằng, ngắn gọn và dễ đọc.",
 "RELATION_PRIORITY": "THỨ TỰ XEM XÉT\n1. Bản cung và chính tinh.\n2. Phụ tinh tại bản cung.\n3. Tứ Hóa gốc.\n4. Tuần/Triệt.\n5. Đối cung.\n6. Hai cung tam hợp.\n7. Giáp cung.\n8. Nhị hợp.\n9. Tương hại và tương phá chỉ dùng bổ sung.",
 "PALACE_FOCUS": {
  "Mệnh": "Khí chất, tư duy, cách quyết định, thích nghi và phản ứng khi chịu áp lực.",
  "Phụ Mẫu": "Nền tảng gia đình, cách cha mẹ hỗ trợ, khác biệt quan điểm và mức độ độc lập.",
  "Phúc Đức": "Nền tảng tinh thần, khả năng phục hồi, nếp sống gia đình và ảnh hưởng lâu dài.",
  "Điền Trạch": "Cách tạo dựng, giữ gìn tài sản và xu hướng ổn định hoặc thay đổi nơi ở.",
  "Quan Lộc": "Cách làm việc, năng lực chuyên môn, quản lý, phối hợp và môi trường phù hợp. Không đóng khung một nghề.",
  "Nô Bộc": "Bạn bè, đồng nghiệp, nhân viên, đối tác, khả năng làm việc nhóm và ranh giới lợi ích.",
  "Thiên Di": "Khả năng thích nghi khi ra ngoài, hình ảnh xã hội, cơ hội và rủi ro khi đổi môi trường.",
  "Tật Ách": "Khả năng chịu áp lực, thói quen gây mất cân bằng và khả năng phục hồi; không chẩn đoán bệnh.",
  "Tài Bạch": "Cách tạo thu nhập, giữ tiền, mức ổn định dòng tiền và rủi ro trong quyết định tài chính.",
  "Tử Tức": "Hai lớp: con cái và thành quả như dự án, sản phẩm, học trò hoặc đội ngũ kế thừa.",
  "Phu Thê": "Mẫu tương tác, nhu cầu tình cảm, điểm dễ mâu thuẫn và điều kiện để quan hệ ổn định.",
  "Huynh Đệ": "Mức độ hỗ trợ, khác biệt tính cách, tiền bạc và trách nhiệm chung giữa anh chị em."
 },
 "RELATION_OUTPUT": "CẤU TRÚC MỖI CUNG\n1. Cơ chế vận hành: giải thích ngắn cách cung này tác động đến suy nghĩ, phản ứng hoặc cách xử lý vấn đề.\n2. Biểu hiện thực tế: nêu 2–3 khả năng dễ gặp, viết ngắn và không khẳng định một kết quả duy nhất.\n3. Mặt mạnh: nêu lợi thế hoặc năng lực có thể phát huy.\n4. Điểm yếu/Rủi ro có điều kiện: nêu mặt bất lợi và điều kiện khiến nó xuất hiện.\n\nMỗi cung khoảng 70–110 từ. Chỉ dùng đúng bốn mục trên, không thêm mục phụ, không lặp lại toàn bộ danh sách sao.",
 "COMBINED_RULES": "QUY TẮC KẾT HỢP TỬ VI VÀ BÁT TỰ\n- Giữ hai hệ riêng, sau đó chỉ ra chỗ giống nhau và chỗ khác nhau.\n- Khi hai hệ khác nhau, giải thích theo hoàn cảnh, cách sử dụng năng lực hoặc từng giai đoạn; không chọn tùy ý một bên.\n- Không cộng các sao và Ngũ Hành thành một điểm số tuyệt đối.\n- Đại vận và lưu niên chỉ dùng cho giai đoạn tương ứng, không thay cho đặc điểm lâu dài.\n- Với Bát Tự, dùng từ dễ hiểu. Ví dụ: thay “cường vượng” bằng “năng lượng mạnh”, thay “Kiếp Tài” bằng “tính cạnh tranh hoặc xu hướng chia sẻ nguồn lực” khi cần diễn giải.",
 "COMBINED_OUTPUT": "CÁCH TRÌNH BÀY PHẦN KẾT HỢP\n1. Tử Vi cho thấy gì.\n2. Bát Tự cho thấy gì.\n3. Hai hệ cùng nhấn mạnh điểm nào.\n4. Điểm khác nhau và điều kiện làm mỗi biểu hiện xuất hiện.\n\nKhông tạo mục riêng về mức độ tin cậy hoặc cách ứng dụng.",
 "FULL_OUTPUT": "TRÌNH TỰ BÁO CÁO\n1. Tổng quan lá số.\n2. Luận lần lượt 12 cung theo thứ tự: Mệnh, Phụ Mẫu, Phúc Đức, Điền Trạch, Quan Lộc, Nô Bộc, Thiên Di, Tật Ách, Tài Bạch, Tử Tức, Phu Thê, Huynh Đệ.\n3. Bát Tự.\n4. Kết luận chung.\n\nMỗi cung chỉ dùng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Tổng báo cáo nên ngắn gọn, dễ hiểu và không áp đặt.",
 "AUTO_REPORT_PARTS": [
  {
   "kind": "overview",
   "title": "TỔNG QUAN LÁ SỐ",
   "instructions": "Viết 5–7 ý ngắn, tổng cộng khoảng 250–350 từ. Nêu khí chất chung, cách suy nghĩ, điểm mạnh nổi bật, điểm dễ vướng và xu hướng phát triển. Không luận chi tiết từng cung ở bước này. Không dùng bảng, sơ đồ hoặc lời mở đầu dài."
  },
  {
   "kind": "palace",
   "title": "CUNG MỆNH",
   "palace": "Mệnh",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG PHỤ MẪU",
   "palace": "Phụ Mẫu",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG PHÚC ĐỨC",
   "palace": "Phúc Đức",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG ĐIỀN TRẠCH",
   "palace": "Điền Trạch",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG QUAN LỘC",
   "palace": "Quan Lộc",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG NÔ BỘC",
   "palace": "Nô Bộc",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG THIÊN DI",
   "palace": "Thiên Di",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG TẬT ÁCH",
   "palace": "Tật Ách",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG TÀI BẠCH",
   "palace": "Tài Bạch",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG TỬ TỨC",
   "palace": "Tử Tức",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG PHU THÊ",
   "palace": "Phu Thê",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "palace",
   "title": "CUNG HUYNH ĐỆ",
   "palace": "Huynh Đệ",
   "instructions": "Chỉ luận đúng cung được giao. Dùng đúng bốn mục: Cơ chế vận hành; Biểu hiện thực tế; Mặt mạnh; Điểm yếu/Rủi ro có điều kiện. Mỗi cung khoảng 70–110 từ. Biểu hiện thực tế chỉ cần 2–3 ý ngắn. Không thêm mục khác."
  },
  {
   "kind": "bazi",
   "title": "BÁT TỰ",
   "instructions": "Tóm tắt Bát Tự trong khoảng 250–350 từ. Dùng tiếng Việt phổ thông. Nêu Nhật chủ, sự cân bằng Ngũ Hành, cách phản ứng, điểm mạnh, điểm dễ mất cân bằng và các giai đoạn vận chính. Không lặp lại toàn bộ Can Chi hoặc thuật ngữ khó hiểu."
  },
  {
   "kind": "conclusion",
   "title": "KẾT LUẬN CHUNG",
   "instructions": "Viết 5–7 ý kết luận, khoảng 250–350 từ. Tổng hợp điểm nổi bật của Tử Vi và Bát Tự, nêu mặt thuận và rủi ro có điều kiện. Không ra lệnh, không áp đặt, không nhắc lại toàn bộ từng cung, không tạo mục về mức độ tin cậy hoặc cách ứng dụng."
  }
 ],
 "LABELS": {
  "day_master": "Nhật chủ",
  "month_pillar": "Trụ Tháng",
  "year_pillar": "Trụ Năm",
  "hour_pillar": "Trụ Giờ",
  "element_balance": "Phân bố Ngũ Hành",
  "peer_resource": "Tỷ Kiếp và Ấn",
  "officer": "Quan và Sát",
  "resource": "Ấn tinh",
  "output": "Thực Thương",
  "luck_cycles": "Đại vận",
  "wealth": "Tài tinh",
  "wealth_element": "Hành Tài tinh",
  "day_branch_spouse_palace": "Cung phối ngẫu Bát Tự",
  "spouse_ten_gods": "Tinh phối ngẫu",
  "spouse_rule": "Quy tắc phối ngẫu",
  "dominant_element": "Ngũ Hành trội",
  "weakest_element": "Ngũ Hành yếu",
  "warning": "Lưu ý",
  "peer": "Tỷ Kiếp"
 },
 "FOCUS_BY_TOPIC": {
  "Bản thân và khí chất": "Đối chiếu cung Mệnh với Nhật chủ, tháng lệnh và tỷ lệ Ngũ Hành. Tử Vi mô tả cấu trúc cung; Bát Tự mô tả khí thế của Nhật chủ.",
  "Sự nghiệp và năng lực làm việc": "Đối chiếu Quan Lộc–Mệnh với Quan/Sát, Ấn và Thực Thương. Đại vận chỉ dùng để xác định giai đoạn phát huy, không thay thế lá số gốc.",
  "Tài chính và khả năng tạo nguồn lực": "Đối chiếu Tài Bạch–Điền Trạch với Tài tinh và Thực Thương. Một hệ mạnh, một hệ yếu được hiểu là có năng lực nhưng điều kiện phát huy không đồng đều.",
  "Hôn nhân và quan hệ gắn bó": "Đối chiếu cung Phu Thê với chi ngày và tinh phối ngẫu. Không kết luận tuyệt đối chỉ từ một sao hoặc một Thập Thần.",
  "Gia đình, nền tảng và phúc khí": "Đối chiếu Phụ Mẫu–Phúc Đức–Điền Trạch với trụ Năm, trụ Tháng và Ấn tinh.",
  "Sức khỏe và cân bằng thể chất": "Đối chiếu Tật Ách với phân bố Ngũ Hành; chỉ dùng như dữ kiện huyền học, không chẩn đoán bệnh.",
  "Môi trường xã hội và dịch chuyển": "Đối chiếu Thiên Di–Nô Bộc với Tỷ Kiếp, Thực Thương và trụ Giờ."
 }
};

  // Số thực in như str(float) của Python cho các giá trị trong lá số (đều là số thực ở bản Python).
  function pf(x) {
    if (typeof x !== "number") return String(x);
    if (!Number.isFinite(x)) return Number.isNaN(x) ? "nan" : x > 0 ? "inf" : "-inf";
    if (Number.isInteger(x) && Math.abs(x) < 1e16) return x.toFixed(1);
    const a = Math.abs(x);
    if (a >= 1e-4 && a < 1e16) return String(x);
    return x.toExponential().replace(/e([+-])(\d)$/, "e$10$2");
  }
  // Giá trị Python là số nguyên (năm, id...) in thường.
  const g = (o, k, d = "—") => (o && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : d);
  const s = (v) => (v === null || v === undefined ? "None" : v === true ? "True" : v === false ? "False" : String(v));
  const isDict = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  const join = (items, empty = "—") => { const v = [...items].filter((x) => x !== null && x !== undefined && x !== "").map(s); return v.length ? v.join(", ") : empty; };
  const PALACES = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];
  const cf = (t) => String(t).toLowerCase();

  /* ---- combined_presentation.py ---- */
  function starLabels(item, group) {
    const dk = { major: "major_star_details", good: "good_star_details", bad: "bad_star_details", transformations: "transformation_details" }[group];
    const lk = { major: "major_stars", good: "good_stars", bad: "bad_stars", transformations: "transformations" }[group];
    const det = g(item, dk, []) || [];
    if (Array.isArray(det) && det.length) {
      const l = det.filter((d) => isDict(d) && d.label).map((d) => String(d.label));
      if (l.length) return l;
    }
    return (g(item, lk, []) || []).filter((v) => v !== null && v !== undefined && v !== "").map(String);
  }
  function annualLabels(item) {
    const l = (g(item, "annual_star_details", []) || []).filter((d) => isDict(d) && d.label).map((d) => String(d.label));
    return l.length ? l : (g(item, "annual_stars", []) || []).filter((v) => v).map(String);
  }
  function trangSinhLabel(item) {
    const d = g(item, "trang_sinh_detail", null);
    if (isDict(d) && d.label) return String(d.label);
    return s(g(item, "trang_sinh", null) || "—");
  }
  function relationItemSummary(item) {
    const flags = []; if (g(item, "tuan", null)) flags.push("Tuần"); if (g(item, "triet", null)) flags.push("Triệt");
    return `${s(g(item, "palace"))} tại ${s(g(item, "branch"))} | Chính tinh: ${join(starLabels(item, "major"), "Vô chính diệu")} | Sao tốt: ${join(starLabels(item, "good"))} | `
      + `Sao xấu: ${join(starLabels(item, "bad"))} | Tứ Hóa: ${join(starLabels(item, "transformations"))} | Lưu niên: ${join(annualLabels(item))} | `
      + `Tràng Sinh: ${trangSinhLabel(item)} | Tuần/Triệt: ${join(flags)}`;
  }
  const factLines = (r) => ["Bản cung: " + relationItemSummary(r.self), "Đối cung: " + relationItemSummary(r.opposite),
    "Tam hợp: " + r.trine.map(relationItemSummary).join(" || "), "Giáp cung: " + r.adjacent.map(relationItemSummary).join(" || ")];
  const fmtPillar = (v) => `${s(g(v, "text"))} | ${s(g(v, "yin_yang"))} ${s(g(v, "stem_element"))} | Thập thần: ${s(g(v, "ten_god"))} | `
    + `Tàng can: ${join((g(v, "hidden_stems", []) || []).map((i) => `${s(g(i, "stem"))} (${s(g(i, "ten_god"))})`))}`;
  const fmtTG = (v) => `${join(Object.entries(g(v, "items", {}) || {}).map(([n, a]) => `${n}: ${pf(a)}`))} | Tổng: ${pf(g(v, "total", 0))}`;
  const fmtDM = (v) => `${s(g(v, "stem"))} — ${s(g(v, "yin_yang"))} ${s(g(v, "element"))} | Cường nhược sơ bộ: ${s(g(v, "preliminary_strength"))} | Trợ thân: ${pf(g(v, "support_ratio_percent"))}%`;
  const fmtLuck = (v) => `${s(g(v, "direction"))} | Khởi vận ${s(g(v, "start_age_text"))} | `
    + join((g(v, "cycles", []) || []).map((i) => `${s(g(i, "text"))} (${pf(g(i, "start_age"))}–${pf(g(i, "end_age"))} tuổi)`));
  function fmtBalance(v) {
    const p = g(v, "percentages", v) || {};
    if (!isDict(p)) return s(p);
    return join(Object.entries(p).map(([n, a]) => `${n}: ${pf(a)}%`));
  }
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  function formatBaziValue(key, value) {
    if (isDict(value)) {
      if (key === "day_master" || (has(value, "stem") && has(value, "element") && has(value, "preliminary_strength"))) return fmtDM(value);
      if (has(value, "text") && has(value, "hidden_stems")) return fmtPillar(value);
      if (has(value, "items") && has(value, "total")) return fmtTG(value);
      if (key === "luck_cycles" || has(value, "cycles")) return fmtLuck(value);
      if (key === "element_balance" || has(value, "percentages")) return fmtBalance(value);
      return join(Object.entries(value).map(([k, v]) => `${K.LABELS[k] ?? k}: ${formatBaziValue(k, v)}`));
    }
    if (Array.isArray(value)) return join(value);
    if (typeof value === "number" && !Number.isInteger(value)) return value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
    return s(value);
  }
  const titleCase = (t) => t.replace(/\S+/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());
  const baziRows = (facts) => Object.entries(facts).map(([k, v]) => [K.LABELS[k] ?? titleCase(k.replace(/_/g, " ")), formatBaziValue(k, v)]);
  const topicFocus = (n) => K.FOCUS_BY_TOPIC[n] ?? "So sánh hai nhóm dữ kiện theo cùng chủ đề; ghi rõ điểm đồng quy và điểm cần điều kiện hóa.";
  function combinedTopicText(topic) {
    const lines = [String(topic.topic).toUpperCase(), "=".repeat(92), "TỬ VI"];
    (g(topic, "tu_vi_facts", []) || []).forEach((r, i) => { lines.push(`[${i + 1}] ${r.self.palace} tại ${r.self.branch}`); for (const l of factLines(r)) lines.push(`  ${l}`); });
    lines.push("", "BÁT TỰ");
    for (const [l, v] of baziRows(g(topic, "bat_tu_facts", {}))) lines.push(`  ${l}: ${v}`);
    lines.push("", "ĐỐI CHIẾU", "  " + topicFocus(String(topic.topic)), "  Khi hai hệ cùng hướng: tăng độ tin cậy của nhận định.",
      "  Khi hai hệ khác hướng: giữ cả hai điều kiện, không ép thành kết luận tốt/xấu tuyệt đối.");
    return lines.join("\n");
  }
  function crossSignalText(signals) {
    const lines = ["TÍN HIỆU GIAO THOA NGŨ HÀNH", "=".repeat(92)];
    for (const x of signals) {
      lines.push(`- ${s(g(x, "code"))}: Tử Vi ${s(g(x, "tu_vi", null) || "—")} | Bát Tự ${s(g(x, "bat_tu", null) || "—")} | ${s(g(x, "relation"))}`);
      if (g(x, "note", null)) lines.push(`  ${x.note}`);
    }
    return lines.join("\n");
  }
  function allCombinedText(c) {
    const b = ["TỔNG HỢP TỬ VI + BÁT TỰ", "#".repeat(92), s(g(c, "principle", "")), crossSignalText(g(c, "cross_system_signals", []))];
    for (const t of g(c, "topics", [])) b.push(combinedTopicText(t));
    b.push("Dữ liệu được trình bày theo từng chủ đề để đưa vào Rule Matcher hoặc AI; không hiển thị JSON trong phần tổng hợp.");
    return b.join("\n\n\n");
  }

  /* ---- prompts.py ---- */
  function orderedPalaces(chart) {
    const rank = {}; PALACES.forEach((n, i) => { rank[cf(n)] = i; });
    return [...chart.palaces].sort((a, b) => (rank[cf(a.palace_name)] ?? 99) - (rank[cf(b.palace_name)] ?? 99));
  }
  const relationText = (r) => [`Cung ${r.palace} tại ${r.branch}`, "Bản cung: " + relationItemSummary(r.self), "Đối cung: " + relationItemSummary(r.opposite),
    "Tam hợp: " + r.trine.map(relationItemSummary).join(" || "), "Giáp cung: " + r.adjacent.map(relationItemSummary).join(" || "),
    "Nhị hợp: " + relationItemSummary(r.six_harmony), "Tương hại: " + relationItemSummary(r.harm), "Tương phá: " + relationItemSummary(r.break)].join("\n");
  function relationOf(chart, b) {
    const k = String(b);
    if (!has(chart.relations, k)) throw new Error(`KeyError: '${k}'`);
    return chart.relations[k];
  }
  function chartContext(chart) {
    const h = chart.heaven, b = chart.bazi, dm = g(b, "day_master", {});
    return `Họ tên: ${s(g(h, "name"))}\nGiới tính: ${s(g(h, "gender"))}\nDương lịch: ${s(g(h, "input_time"))}\nÂm lịch hiệu dụng: ${s(g(h, "chart_lunar_date"))}\n`
      + `Năm/tháng/ngày/giờ Can Chi: ${s(g(h, "year_can_chi"))} | ${s(g(h, "month_can_chi"))} | ${s(g(h, "day_can_chi"))} | ${s(g(h, "hour_can_chi"))}\n`
      + `Mệnh–Cục: ${s(g(h, "ban_menh"))} | ${s(g(h, "cuc"))} | ${s(g(h, "menh_cuc_relation"))}\n`
      + `Năm lưu niên: ${s(g(h, "annual_year"))} (${s(g(h, "annual_year_can_chi"))})\n`
      + `Bát Tự: ${(g(b, "pillars", [])).map((p) => s(g(p, "text"))).join(" | ")}\n`
      + `Nhật chủ: ${s(g(dm, "stem"))} ${s(g(dm, "element"))} | Tháng Bát Tự: ${s(g(b, "month_method_name", "Theo tiết khí"))}`;
  }
  function buildRelationPrompt(chart, branchId) {
    const r = relationOf(chart, branchId), palace = String(r.palace);
    const focus = K.PALACE_FOCUS[palace] ?? "Bám đúng chức năng của cung; không suy diễn ngoài dữ liệu.";
    return [K.BASE_PROMPT, `NHIỆM VỤ\nPhân tích riêng cung ${palace}. Trọng tâm: ${focus}`, K.RELATION_PRIORITY, K.RELATION_OUTPUT,
      "THÔNG TIN NỀN\n" + chartContext(chart), "DỮ LIỆU CUNG ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n" + relationText(r),
      "Hãy viết đúng 4 mục, ngắn gọn và không lặp lại toàn bộ danh sách sao."].join("\n\n");
  }
  function buildAllRelationsPrompt(chart) {
    const blocks = orderedPalaces(chart).map((p) => relationText(relationOf(chart, p.branch_id)));
    return [K.BASE_PROMPT, "NHIỆM VỤ\nLuận toàn bộ 12 cung theo thứ tự ưu tiên và chức năng riêng của từng cung.", K.RELATION_PRIORITY, K.RELATION_OUTPUT, K.FULL_OUTPUT,
      "THÔNG TIN NỀN\n" + chartContext(chart), "DỮ LIỆU 12 CUNG ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n\n" + blocks.join("\n\n---\n\n"),
      "Hãy viết theo thứ tự: tổng quan, 12 cung, Bát Tự, kết luận. Mỗi cung chỉ dùng đúng bốn mục đã quy định."].join("\n\n");
  }
  function buildCombinedTopicPrompt(chart, i) {
    const topics = g(chart.combined_analysis, "topics", []);
    if (i < 0 || i >= topics.length) throw new Error("IndexError: Chủ đề tổng hợp không hợp lệ");
    const t = topics[i];
    return [K.BASE_PROMPT, `NHIỆM VỤ\nĐối chiếu chủ đề: ${t.topic}.`, K.COMBINED_RULES, K.COMBINED_OUTPUT, "THÔNG TIN NỀN\n" + chartContext(chart),
      "DỮ LIỆU ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n" + combinedTopicText(t), "TÍN HIỆU GIAO THOA\n" + crossSignalText(g(chart.combined_analysis, "cross_system_signals", [])),
      "Hãy trả lời đúng 4 mục, dùng từ phổ thông và tránh kết luận một chiều."].join("\n\n");
  }
  function fullBaziText(chart) {
    const b = chart.bazi;
    const L = ["BÁT TỰ ĐẦY ĐỦ", "=".repeat(92), `Thời điểm dương lịch: ${s(g(b, "birth_solar_datetime"))}`, `Ngày hiệu dụng: ${s(g(b, "effective_day_date"))}`,
      `Âm lịch hiệu dụng: ${s(g(b, "effective_lunar_date"))}`, `Năm Bát Tự: ${s(g(b, "bazi_year"))}`,
      `Cách xác định tháng: ${s(g(b, "month_method_name"))} | ${s(g(b, "month_basis_label"))}`, `Tiết khí tháng: ${s(g(b, "month_jie"))}`, "", "TỨ TRỤ"];
    for (const p of g(b, "pillars", []) || []) {
      const hidden = (g(p, "hidden_stems", []) || []).map((i) => `${s(g(i, "stem"))} (${s(g(i, "ten_god"))}, ${s(g(i, "element"))})`).join(", ") || "—";
      L.push(`- Trụ ${s(g(p, "label"))}: ${s(g(p, "text"))} | ${s(g(p, "yin_yang"))} | Can ${s(g(p, "stem_element"))} | Chi ${s(g(p, "branch_element"))} | `
        + `Thập thần ${s(g(p, "ten_god"))} | Nạp âm ${s(g(p, "nap_am"))} | Tàng can: ${hidden}`);
    }
    const dm = g(b, "day_master", {}) || {};
    L.push("", "NHẬT CHỦ", `${s(g(dm, "stem"))} — ${s(g(dm, "yin_yang"))} ${s(g(dm, "element"))} | Cường nhược sơ bộ: ${s(g(dm, "preliminary_strength"))} | `
      + `Trợ thân: ${pf(g(dm, "support_ratio_percent"))}% | Hành cân bằng sơ bộ: ${(g(dm, "balancing_elements_preliminary", []) || []).join(", ") || "—"}`,
      `Lưu ý: ${s(g(dm, "warning"))}`, "", "PHÂN BỐ NGŨ HÀNH");
    const bal = g(b, "element_balance", {}) || {}, pc = g(bal, "percentages", {}) || {};
    L.push(Object.entries(pc).map(([n, v]) => `${n}: ${pf(v)}%`).join(" | ") || "—");
    L.push(`Hành trội: ${s(g(bal, "dominant"))} | Hành yếu: ${s(g(bal, "weakest"))}`, "", "PHÂN BỐ THẬP THẦN");
    for (const [n, v] of Object.entries(g(b, "ten_god_distribution", {}) || {})) L.push(`- ${n}: ${pf(v)}`);
    const lk = g(b, "luck_cycles", {}) || {};
    L.push("", "ĐẠI VẬN", `Chiều: ${s(g(lk, "direction"))} | Khởi vận: ${s(g(lk, "start_age_text"))} | Căn cứ: ${s(g(lk, "method"))}`);
    for (const c of g(lk, "cycles", []) || []) L.push(`- ${s(g(c, "label"))}: ${s(g(c, "text"))} | ${pf(g(c, "start_age"))}–${pf(g(c, "end_age"))} tuổi | Thập thần ${s(g(c, "ten_god"))} | Nạp âm ${s(g(c, "nap_am"))}`);
    const cv = g(b, "conventions", {}) || {};
    if (Object.keys(cv).length) { L.push("", "QUY ƯỚC BÁT TỰ"); for (const [k, v] of Object.entries(cv)) L.push(`- ${k}: ${s(v)}`); }
    return L.join("\n");
  }
  function buildFullReportPrompt(chart) {
    return [K.BASE_PROMPT, "NHIỆM VỤ\nPhân tích toàn bộ lá số Tử Vi và Bát Tự, ưu tiên giá trị ứng dụng.", K.RELATION_PRIORITY, K.COMBINED_RULES, K.FULL_OUTPUT,
      "THÔNG TIN NỀN\n" + chartContext(chart), "DỮ LIỆU ĐỐI CHIẾU TỬ VI + BÁT TỰ ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n" + allCombinedText(chart.combined_analysis), fullBaziText(chart),
      "DỮ LIỆU TỬ VI ĐẦY ĐỦ 12 CUNG\n" + orderedPalaces(chart).map((p) => relationText(relationOf(chart, p.branch_id))).join("\n\n---\n\n"),
      "Hãy viết theo thứ tự: tổng quan lá số, lần lượt 12 cung, Bát Tự, kết luận chung. Không thêm các mục ngoài yêu cầu."].join("\n\n");
  }
  function buildAutoReportPartPrompt(chart, i) {
    const parts = K.AUTO_REPORT_PARTS;
    if (i < 0 || i >= parts.length) throw new Error("IndexError: Bước báo cáo tự động không hợp lệ");
    const c = parts[i];
    const sec = [K.BASE_PROMPT, `NHIỆM VỤ\nBƯỚC ${i + 1}/${parts.length} — ${c.title}`, c.instructions, "THÔNG TIN NỀN\n" + chartContext(chart)];
    if (c.kind === "overview") sec.push(K.COMBINED_RULES, "DỮ LIỆU TỔNG QUAN ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n" + allCombinedText(chart.combined_analysis), "Không đi sâu từng cung trong bước này.");
    else if (c.kind === "palace") {
      const p = orderedPalaces(chart).find((x) => cf(x.palace_name) === cf(c.palace));
      if (!p) throw new Error("StopIteration: ");
      sec.push(K.RELATION_PRIORITY, K.RELATION_OUTPUT, `TRỌNG TÂM CUNG ${c.palace.toUpperCase()}\n${K.PALACE_FOCUS[c.palace] ?? ""}`,
        "DỮ LIỆU CUNG ĐÃ ĐƯỢC ENGINE XÁC ĐỊNH\n" + relationText(relationOf(chart, p.branch_id)));
    } else if (c.kind === "bazi") sec.push(K.COMBINED_RULES, fullBaziText(chart), "Chỉ tóm tắt Bát Tự ở bước này; không luận lại 12 cung.");
    else if (c.kind === "conclusion") sec.push(K.COMBINED_RULES, "DỮ LIỆU TỔNG HỢP TỬ VI VÀ BÁT TỰ\n" + allCombinedText(chart.combined_analysis),
      "TÓM TẮT BÁT TỰ\n" + chartContext(chart), "Chỉ kết luận chung; không chép lại từng cung.");
    sec.push("Dùng câu ngắn, từ phổ thông và chỉ viết đúng bước được giao.");
    return sec.join("\n\n");
  }
  function buildPrompt(chart, kind, index = 0) {
    const i = Math.trunc(Number(index));
    if (kind === "relation") return buildRelationPrompt(chart, i);
    if (kind === "relations_all") return buildAllRelationsPrompt(chart);
    if (kind === "combined") return buildCombinedTopicPrompt(chart, i);
    if (kind === "full") return buildFullReportPrompt(chart);
    if (kind === "auto_report_part") return buildAutoReportPartPrompt(chart, i);
    throw new Error("ValueError: Loại prompt không hợp lệ");
  }

  const api = { pf, relationItemSummary, combinedTopicText, crossSignalText, allCombinedText, chartContext, fullBaziText, buildRelationPrompt, buildAllRelationsPrompt,
    buildCombinedTopicPrompt, buildFullReportPrompt, buildAutoReportPartPrompt, buildPrompt, AUTO_REPORT_PARTS: K.AUTO_REPORT_PARTS };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.Prompts = api;
  if (isNode) module.exports = api;
})(typeof self !== "undefined" ? self : this);
