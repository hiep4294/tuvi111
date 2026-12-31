/* Kinh Dịch: 64 quẻ, lập quẻ Mai Hoa theo thời gian hoặc theo số, gieo 3 đồng xu, an nạp giáp (Kinh Phòng).
 * Lời 384 hào và gợi ý theo việc nằm ở kinh-dich-hao.js.
 * Lời giải là tóm tắt ngắn tự biên soạn, chỉ để tham khảo. */
(function (root) {
  "use strict";
  const VERSION = "1.8.0";

  // Bát quái theo số Tiên thiên. lines: hào 1 (dưới) → hào 3 (trên), 1 = dương.
  const QUAI = {
    1: { ten: "Càn", tuong: "Thiên", hanh: "Kim", lines: [1, 1, 1], ky: "☰" },
    2: { ten: "Đoài", tuong: "Trạch", hanh: "Kim", lines: [1, 1, 0], ky: "☱" },
    3: { ten: "Ly", tuong: "Hỏa", hanh: "Hỏa", lines: [1, 0, 1], ky: "☲" },
    4: { ten: "Chấn", tuong: "Lôi", hanh: "Mộc", lines: [1, 0, 0], ky: "☳" },
    5: { ten: "Tốn", tuong: "Phong", hanh: "Mộc", lines: [0, 1, 1], ky: "☴" },
    6: { ten: "Khảm", tuong: "Thủy", hanh: "Thủy", lines: [0, 1, 0], ky: "☵" },
    7: { ten: "Cấn", tuong: "Sơn", hanh: "Thổ", lines: [0, 0, 1], ky: "☶" },
    8: { ten: "Khôn", tuong: "Địa", hanh: "Thổ", lines: [0, 0, 0], ky: "☷" },
  };
  const quaiByLines = (l) => Number(Object.keys(QUAI).find((k) => QUAI[k].lines.join("") === l.join("")));

  // [số thứ tự Văn Vương, tên quẻ, quái trên, quái dưới, xu hướng (1 tốt, 0 bình, -1 khó), lời giải ngắn]
  const QUE = [
    [1, "Càn", 1, 1, 1, "Sức mạnh sáng tạo, chủ động dẫn dắt. Tốt khi giữ chính đạo, tránh kiêu căng quá đà."],
    [2, "Khôn", 8, 8, 1, "Nhu thuận, bao dung, nâng đỡ. Đi theo người dẫn đường đúng thì được việc."],
    [3, "Truân", 6, 4, 0, "Khởi đầu gian nan như mầm vừa nhú. Kiên nhẫn, tìm người giúp, chưa nên vội làm lớn."],
    [4, "Mông", 7, 6, 0, "Còn non nớt, chưa rõ đường. Nên học hỏi, hỏi người hiểu biết, đừng hỏi đi hỏi lại."],
    [5, "Nhu", 6, 1, 1, "Chờ đợi đúng lúc. Chuẩn bị đủ, giữ lòng tin, thời cơ sẽ tới."],
    [6, "Tụng", 1, 6, -1, "Tranh chấp, kiện cáo. Nên hòa giải giữa chừng, đi đến cùng thì bất lợi."],
    [7, "Sư", 8, 6, 0, "Quân đội, tổ chức đông người. Cần người cầm đầu chính trực và kỷ luật rõ."],
    [8, "Tỷ", 6, 8, 1, "Gần gũi, liên kết. Chọn đúng người để gắn bó, đến sớm thì tốt."],
    [9, "Tiểu Súc", 5, 1, 0, "Tích lũy nhỏ, bị kìm lại chút ít. Mây dày chưa mưa, làm từng bước nhỏ."],
    [10, "Lý", 1, 2, 0, "Đi trên đuôi hổ: thận trọng, lễ độ thì qua được nguy."],
    [11, "Thái", 8, 1, 1, "Trời đất giao hòa, hanh thông. Thời vận thuận, nên tranh thủ làm việc lớn."],
    [12, "Bĩ", 1, 8, -1, "Bế tắc, trên dưới không thông. Giữ mình, chờ thời, tránh mạo hiểm."],
    [13, "Đồng Nhân", 1, 3, 1, "Đồng lòng với người. Hợp tác công khai, vì việc chung thì thành."],
    [14, "Đại Hữu", 3, 1, 1, "Có nhiều, thịnh vượng. Giữ khiêm tốn và chia sẻ thì bền."],
    [15, "Khiêm", 8, 7, 1, "Khiêm nhường. Hạ mình mà được người quý, việc gì cũng có kết quả tốt."],
    [16, "Dự", 4, 8, 1, "Vui vẻ, hứng khởi, được lòng người. Hợp tổ chức, khởi sự; tránh ham vui quên việc."],
    [17, "Tùy", 2, 4, 1, "Đi theo, thích ứng. Theo điều đúng, biết thay đổi theo thời thì tốt."],
    [18, "Cổ", 7, 5, 0, "Đồ hư cần sửa. Sửa lỗi cũ, chấn chỉnh việc nhà, việc chung."],
    [19, "Lâm", 8, 2, 1, "Đến gần, lớn mạnh dần. Thời tốt nhưng không kéo dài mãi, nên làm sớm."],
    [20, "Quan", 5, 8, 0, "Quan sát, xem xét. Nhìn kỹ trước khi làm, làm gương cho người khác."],
    [21, "Phệ Hạp", 3, 4, 0, "Cắn vỡ vật cản. Dùng phép công bằng, giải quyết dứt khoát chướng ngại."],
    [22, "Bí", 7, 3, 0, "Trang sức, vẻ ngoài. Đẹp hình thức hợp việc nhỏ; việc lớn cần thực chất."],
    [23, "Bác", 7, 8, -1, "Bóc mòn, suy giảm. Không nên tiến, giữ gốc, chờ qua thời suy."],
    [24, "Phục", 8, 4, 1, "Trở lại, hồi phục. Điều tốt bắt đầu quay về, làm lại từ đầu thuận lợi."],
    [25, "Vô Vọng", 1, 4, 0, "Không càn bậy. Chân thật, làm đúng phận thì tốt; mưu tính sai lệch thì gặp họa."],
    [26, "Đại Súc", 7, 1, 1, "Tích lũy lớn, nuôi dưỡng tài đức. Hợp học hành, làm việc xa."],
    [27, "Di", 7, 4, 0, "Nuôi dưỡng. Cẩn trọng lời nói, ăn uống; nuôi mình và nuôi người đúng cách."],
    [28, "Đại Quá", 2, 5, -1, "Quá tải, cột kèo cong. Cần hành động khác thường nhưng có chừng mực."],
    [29, "Khảm", 6, 6, -1, "Hiểm trùng trùng. Giữ lòng tin, vững tâm như nước chảy qua khe."],
    [30, "Ly", 3, 3, 1, "Sáng sủa, nương tựa. Bám vào điều đúng, giữ sự mềm mỏng thì tốt."],
    [31, "Hàm", 2, 7, 1, "Cảm ứng, rung động. Tình cảm, hôn nhân thuận; lấy chân thành mà đối đãi."],
    [32, "Hằng", 4, 5, 1, "Bền lâu. Kiên trì con đường đúng, giữ đạo vợ chồng, nghề nghiệp ổn định."],
    [33, "Độn", 1, 7, 0, "Lui ẩn. Thời người tiểu nhân lấn tới, rút lui đúng lúc là khôn."],
    [34, "Đại Tráng", 4, 1, 0, "Sức mạnh lớn. Mạnh mà phải chính, tránh hung hăng húc càn."],
    [35, "Tấn", 3, 8, 1, "Tiến lên như mặt trời mọc. Thăng tiến, được trọng dụng."],
    [36, "Minh Di", 8, 3, -1, "Ánh sáng bị che. Giấu tài, giữ vững bên trong, chịu khó qua thời tối."],
    [37, "Gia Nhân", 5, 3, 1, "Người trong nhà. Lo việc gia đình, nội bộ; mỗi người đúng vai thì yên."],
    [38, "Khuê", 3, 2, 0, "Trái ngược, chia lìa. Việc nhỏ còn được, việc lớn khó đồng lòng."],
    [39, "Kiển", 6, 7, -1, "Gian nan, khó đi. Dừng lại tự xét, tìm người giúp, không nên đi về phía hiểm."],
    [40, "Giải", 4, 6, 1, "Cởi bỏ, giải thoát. Khó khăn tan dần, nên giải quyết nhanh rồi quay về ổn định."],
    [41, "Tổn", 7, 2, 0, "Bớt đi. Bớt cái thừa, giảm ham muốn; bớt đúng chỗ lại được lợi."],
    [42, "Ích", 5, 4, 1, "Tăng thêm. Có lợi cho việc lớn, đi xa; giúp người thì mình cũng được."],
    [43, "Quải", 2, 1, 0, "Quyết đoán, dứt bỏ. Nói rõ điều sai, dứt khoát nhưng đừng dùng vũ lực."],
    [44, "Cấu", 1, 5, -1, "Gặp gỡ bất ngờ. Cái yếu len vào, cẩn thận người hoặc việc đến dễ dàng."],
    [45, "Tụy", 2, 8, 1, "Tụ họp. Hợp lễ tế, gặp gỡ, gom người, gom của; cần phòng bất trắc."],
    [46, "Thăng", 8, 5, 1, "Đi lên từng bậc như cây lớn. Thăng tiến, gặp người giúp đỡ."],
    [47, "Khốn", 2, 6, -1, "Khốn cùng. Lời nói ít người tin; giữ chí, chịu đựng thì sau qua được."],
    [48, "Tỉnh", 6, 5, 0, "Cái giếng. Nguồn lợi chung cần giữ sạch; sửa sang cái nền tảng."],
    [49, "Cách", 2, 3, 0, "Đổi mới. Thay cái cũ khi đã đến lúc và được người tin theo."],
    [50, "Đỉnh", 3, 5, 1, "Cái vạc. Xây dựng cái mới, nuôi người tài; thời cơ tốt."],
    [51, "Chấn", 4, 4, 0, "Sấm động. Có việc bất ngờ làm giật mình; giữ bình tĩnh thì sau vui."],
    [52, "Cấn", 7, 7, 0, "Dừng lại. Biết dừng đúng chỗ, tĩnh tâm, không vọng động."],
    [53, "Tiệm", 5, 7, 1, "Tiến dần. Làm từng bước như chim bay theo lối; hôn nhân tốt."],
    [54, "Quy Muội", 4, 2, -1, "Em gái về nhà chồng. Quan hệ không ở thế chủ động; vội tiến thì không lợi."],
    [55, "Phong", 4, 3, 1, "Thịnh lớn như mặt trời đứng bóng. Tận dụng lúc thịnh, nhớ thịnh rồi sẽ suy."],
    [56, "Lữ", 3, 7, 0, "Đi xa, ở trọ. Việc nhỏ được; nơi lạ cần khiêm tốn, cẩn thận."],
    [57, "Tốn", 5, 5, 0, "Gió, thuận theo. Mềm mỏng, len lỏi mà vào; hợp đi lại, gặp người có địa vị."],
    [58, "Đoài", 2, 2, 1, "Vui vẻ, trao đổi. Giao tiếp, buôn bán, học cùng bạn thuận lợi; giữ chính trực."],
    [59, "Hoán", 5, 6, 0, "Ly tán, tan ra. Gom lòng người lại, xóa bỏ hiềm khích; đi xa được."],
    [60, "Tiết", 6, 2, 0, "Tiết chế. Có chừng mực thì tốt, nhưng khắt khe quá thì khổ."],
    [61, "Trung Phu", 5, 2, 1, "Lòng thành tín. Chân thật cảm được cả người khó tính; hợp vượt sông lớn."],
    [62, "Tiểu Quá", 4, 7, 0, "Hơi quá. Việc nhỏ được, việc lớn không nên; nên thấp không nên cao."],
    [63, "Ký Tế", 6, 3, 0, "Đã xong. Mọi việc đã đâu vào đấy, phải giữ gìn kẻo cuối cùng rối loạn."],
    [64, "Vị Tế", 3, 6, 0, "Chưa xong. Sắp thành mà chưa thành, cẩn thận bước cuối."],
  ];

  const byLines = new Map();
  for (const q of QUE) {
    const lines = [...QUAI[q[3]].lines, ...QUAI[q[2]].lines];
    byLines.set(lines.join(""), q);
  }

  function hexagram(lines) {
    const q = byLines.get(lines.join(""));
    const tren = QUAI[q[2]], duoi = QUAI[q[3]];
    const fullName = q[2] === q[3] ? `Thuần ${tren.ten}` : `${tren.tuong} ${duoi.tuong} ${q[1]}`;
    return { so: q[0], ten: q[1], tenDay: fullName, tren: q[2], duoi: q[3], trenTen: tren.ten, duoiTen: duoi.ten, xuHuong: q[4], loiGiai: q[5], lines: [...lines] };
  }

  const fromTrigrams = (upper, lower) => hexagram([...QUAI[lower].lines, ...QUAI[upper].lines]);
  const mod = (n, m) => { const r = n % m; return r === 0 ? m : r; };

  // moving: mảng chỉ số hào động (1..6).
  function build(lines, moving, extra = {}) {
    const chu = hexagram(lines);
    const ho = hexagram([lines[1], lines[2], lines[3], lines[2], lines[3], lines[4]]);
    const bienLines = lines.map((v, i) => (moving.includes(i + 1) ? 1 - v : v));
    const bien = moving.length ? hexagram(bienLines) : null;
    let theDung = null;
    if (moving.length === 1) {
      const dungLower = moving[0] <= 3;
      const the = QUAI[dungLower ? chu.tren : chu.duoi];
      const dung = QUAI[dungLower ? chu.duoi : chu.tren];
      theDung = { the: the.ten, theHanh: the.hanh, dung: dung.ten, dungHanh: dung.hanh, ketLuan: sinhKhac(the.hanh, dung.hanh) };
    }
    return { chu, ho, bien, dong: [...moving].sort((a, b) => a - b), theDung, ...extra };
  }

  const SINH = { Mộc: "Hỏa", Hỏa: "Thổ", Thổ: "Kim", Kim: "Thủy", Thủy: "Mộc" };
  const KHAC = { Mộc: "Thổ", Thổ: "Thủy", Thủy: "Hỏa", Hỏa: "Kim", Kim: "Mộc" };
  function sinhKhac(the, dung) {
    if (the === dung) return { muc: 1, text: "Thể Dụng tỷ hòa: thuận lợi, mọi việc êm." };
    if (SINH[dung] === the) return { muc: 2, text: "Dụng sinh Thể: rất tốt, có người giúp, được lợi." };
    if (KHAC[the] === dung) return { muc: 1, text: "Thể khắc Dụng: tốt, việc thành nhưng phải tự bỏ công." };
    if (SINH[the] === dung) return { muc: -1, text: "Thể sinh Dụng: hao tổn, mất công sức hoặc tiền bạc." };
    return { muc: -2, text: "Dụng khắc Thể: bất lợi, nên hoãn hoặc đề phòng." };
  }

  /* Mai Hoa theo thời gian: năm chi số + tháng âm + ngày âm (+ giờ chi số). Tý = 1 … Hợi = 12. */
  function maiHoaThoiGian(yearChi, lunarMonth, lunarDay, hourChi) {
    const y = yearChi + 1, h = hourChi + 1;
    const upper = mod(y + lunarMonth + lunarDay, 8);
    const lower = mod(y + lunarMonth + lunarDay + h, 8);
    const dong = mod(y + lunarMonth + lunarDay + h, 6);
    const lines = [...QUAI[lower].lines, ...QUAI[upper].lines];
    return build(lines, [dong], { cach: "Mai Hoa theo thời gian", soLieu: { nam: y, thang: lunarMonth, ngay: lunarDay, gio: h } });
  }

  /* Mai Hoa theo hai số người hỏi nghĩ ra (số trên, số dưới) cộng giờ chi số để tìm hào động. */
  function maiHoaTheoSo(a, b, hourChi) {
    const h = hourChi + 1;
    const upper = mod(a, 8), lower = mod(b, 8), dong = mod(a + b + h, 6);
    return build([...QUAI[lower].lines, ...QUAI[upper].lines], [dong], { cach: "Mai Hoa theo số", soLieu: { a, b, gio: h } });
  }

  /* Gieo 3 đồng xu 6 lần. tosses: 6 tổng (6, 7, 8, 9) từ hào 1 lên. Không truyền thì gieo ngẫu nhiên. */
  function gieoDongXu(tosses, rand) {
    const rnd = rand || (() => {
      const c = root.crypto;
      if (c?.getRandomValues) return c.getRandomValues(new Uint32Array(1))[0] / 4294967296;
      return Math.random();
    });
    const t = tosses || Array.from({ length: 6 }, () => [0, 0, 0].reduce((s) => s + (rnd() < 0.5 ? 2 : 3), 0));
    const lines = t.map((v) => (v === 7 || v === 9 ? 1 : 0));
    const moving = t.map((v, i) => (v === 6 || v === 9 ? i + 1 : 0)).filter(Boolean);
    return build(lines, moving, { cach: "Gieo 3 đồng xu", tosses: t });
  }

  /** Lời nào nên đọc, theo số hào động (lệ của Chu Hy). muc: các hào cần đọc, hào chính đứng trước. */
  function loiCanDoc(r) {
    const n = r.dong.length, tinh = [1, 2, 3, 4, 5, 6].filter((i) => !r.dong.includes(i));
    const hao = (q, i, ten) => ({ que: ten, so: q.so, hao: i, duong: i <= 6 ? q.lines[i - 1] : 0 });
    if (n === 0) return { ghi: "Không có hào động: đọc lời quẻ chủ.", muc: [] };
    if (n === 1) return { ghi: "Có một hào động: đọc lời hào đó.", muc: [hao(r.chu, r.dong[0], "Quẻ chủ")] };
    if (n === 2) return { ghi: "Có hai hào động: đọc cả hai, lấy hào trên làm chính.", muc: [hao(r.chu, r.dong[1], "Quẻ chủ"), hao(r.chu, r.dong[0], "Quẻ chủ")] };
    if (n === 3) return { ghi: "Có ba hào động: đọc lời quẻ chủ trước, lời quẻ biến sau.", muc: [] };
    if (n === 4) return { ghi: "Có bốn hào động: đọc hai hào không động của quẻ biến, lấy hào dưới làm chính.", muc: tinh.map((i) => hao(r.bien, i, "Quẻ biến")) };
    if (n === 5) return { ghi: "Có năm hào động: đọc hào không động của quẻ biến.", muc: [hao(r.bien, tinh[0], "Quẻ biến")] };
    if (r.chu.so <= 2) return { ghi: "Cả sáu hào đều động ở quẻ Càn, Khôn: đọc lời dùng riêng.", muc: [hao(r.chu, 7, "Quẻ chủ")] };
    return { ghi: "Cả sáu hào đều động: đọc lời quẻ biến.", muc: [] };
  }

  /* ---------- Nạp giáp theo Kinh Phòng ---------- */
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const HANH_CHI = ["Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy"];
  // Mỗi quái: [can hào 1–3, can hào 4–6, chi hào 1, bước]. Quái dương đi thuận, quái âm đi nghịch, cách một chi.
  const NAP = { 1: ["Giáp", "Nhâm", 0, 2], 2: ["Đinh", "Đinh", 5, -2], 3: ["Kỷ", "Kỷ", 3, -2], 4: ["Canh", "Canh", 0, 2], 5: ["Tân", "Tân", 1, -2], 6: ["Mậu", "Mậu", 2, 2], 7: ["Bính", "Bính", 4, 2], 8: ["Ất", "Quý", 7, -2] };
  const LUC_THU = ["Thanh Long", "Chu Tước", "Câu Trần", "Đằng Xà", "Bạch Hổ", "Huyền Vũ"];
  const THU_DAU = [0, 0, 1, 1, 2, 3, 4, 4, 5, 5]; // con thú ở hào 1 theo can ngày
  const LUC_THAN = ["Phụ mẫu", "Huynh đệ", "Tử tôn", "Thê tài", "Quan quỷ"];
  const DOI = ["Bát thuần", "Đời 1", "Đời 2", "Đời 3", "Đời 4", "Đời 5", "Du hồn", "Quy hồn"];
  const THE_HAO = [6, 1, 2, 3, 4, 5, 4, 3];

  // 64 quẻ chia 8 cung: từ quẻ thuần đổi dần hào 1 → 5, rồi trả lại hào 4 (du hồn), rồi trả lại ba hào dưới (quy hồn).
  const CUNG_QUE = new Map();
  for (const q of Object.keys(QUAI).map(Number)) {
    let l = [...QUAI[q].lines, ...QUAI[q].lines];
    const ghi = (doi) => CUNG_QUE.set(l.join(""), { cung: q, doi });
    ghi(0);
    for (let i = 0; i < 5; i++) { l = l.map((v, j) => (j === i ? 1 - v : v)); ghi(i + 1); }
    l = l.map((v, j) => (j === 3 ? 1 - v : v)); ghi(6);
    l = l.map((v, j) => (j < 3 ? 1 - v : v)); ghi(7);
  }

  const lucThan = (cungHanh, hanh) => (hanh === cungHanh ? "Huynh đệ" : SINH[cungHanh] === hanh ? "Tử tôn" : KHAC[cungHanh] === hanh ? "Thê tài" : KHAC[hanh] === cungHanh ? "Quan quỷ" : "Phụ mẫu");
  function napHao(h, cungHanh) {
    return h.lines.map((_, i) => {
      const [canDuoi, canTren, dau, buoc] = NAP[i < 3 ? h.duoi : h.tren], chi = (dau + buoc * i + 24) % 12;
      return { hao: i + 1, can: i < 3 ? canDuoi : canTren, chi, hanh: HANH_CHI[chi], than: lucThan(cungHanh, HANH_CHI[chi]) };
    });
  }

  /** An nạp giáp cho quẻ đã lập. ngay = { canNgay, chiNgay, chiThang } (số thứ tự từ 0); thiếu thì bỏ lục thú, tuần không. */
  function napGiap(r, ngay) {
    const { cung, doi } = CUNG_QUE.get(r.chu.lines.join("")), hanh = QUAI[cung].hanh;
    const the = THE_HAO[doi], ung = the > 3 ? the - 3 : the + 3;
    const khong = ngay ? tuanKhong(ngay.canNgay, ngay.chiNgay) : [];
    const goc = napHao(fromTrigrams(cung, cung), hanh), bien = r.bien ? napHao(r.bien, hanh) : null;
    const hao = napHao(r.chu, hanh).map((x, i) => ({
      ...x, thu: ngay ? LUC_THU[(THU_DAU[ngay.canNgay] + i) % 6] : "", the: x.hao === the, ung: x.hao === ung,
      dong: r.dong.includes(x.hao), khong: khong.includes(x.chi), bien: r.dong.includes(x.hao) ? bien[i] : null, phuc: null,
    }));
    // Lục thân nào không hiện trong quẻ thì nằm ẩn dưới hào tương ứng của quẻ thuần cùng cung (phục thần).
    for (const t of LUC_THAN) if (!hao.some((x) => x.than === t)) for (const g of goc) if (g.than === t) hao[g.hao - 1].phuc = { ...g, khong: khong.includes(g.chi) };
    return { cung: QUAI[cung].ten, hanh, doi: DOI[doi], the, ung, hao, khong, ngay: ngay || null };
  }
  function tuanKhong(can, chi) { const dau = (chi - can + 12) % 12; return [(dau + 10) % 12, (dau + 11) % 12]; }

  /* ---------- Xem gọn theo dụng thần ---------- */
  const HOI = {
    minh: ["Việc của chính mình", null], viec: ["Công việc, chức vụ", "Quan quỷ"], tien: ["Tiền bạc, buôn bán", "Thê tài"],
    hoc: ["Học hành, thi cử, giấy tờ, nhà cửa", "Phụ mẫu"], cha: ["Cha mẹ, người lớn tuổi", "Phụ mẫu"], con: ["Con cái", "Tử tôn"],
    ban: ["Anh em, bạn bè", "Huynh đệ"], vo: ["Vợ, bạn gái", "Thê tài"], chong: ["Chồng, bạn trai", "Quan quỷ"],
  };
  const xung = (a, b) => (a + 6) % 12 === b;
  // Sức của một hào so với chi của tháng hoặc ngày.
  function soVoi(x, chi, ten) {
    const h = HANH_CHI[chi];
    if (x.chi === chi) return [2, `trùng chi của ${ten} nên rất mạnh`];
    if (xung(x.chi, chi)) return [h === x.hanh ? -1 : -2, `bị ${ten} xung, dễ lung lay`];
    if (h === x.hanh || SINH[h] === x.hanh) return [2, `được ${ten} nâng đỡ`];
    if (KHAC[h] === x.hanh) return [-2, `bị ${ten} khắc nên yếu`];
    return [0, `không được ${ten} giúp`];
  }
  /** Tìm hào đại diện cho việc đang hỏi (dụng thần), cân sức theo tháng, ngày và các hào động. */
  function xemViec(ng, hoi) {
    if (!ng?.ngay || !HOI[hoi]) return null;
    const { chiThang, chiNgay } = ng.ngay, than = HOI[hoi][1];
    const can = (x) => { const a = soVoi(x, chiThang, "tháng này"), b = soVoi(x, chiNgay, "ngày này"); return { diem: a[0] + b[0], ly: [a[1], b[1]] }; };
    let ds = than ? ng.hao.filter((x) => x.than === than) : ng.hao.filter((x) => x.the), an = false;
    if (!ds.length) { ds = ng.hao.filter((x) => x.phuc?.than === than).map((x) => ({ ...x.phuc, duoi: x })); an = true; }
    // Có hai hào cùng loại: ưu tiên hào động, rồi hào giữ Thế, rồi hào mạnh hơn.
    const x = ds.map((v) => ({ v, u: (v.dong ? 100 : 0) + (v.the ? 50 : 0) + can(v).diem })).sort((a, b) => b.u - a.u)[0].v;
    let { diem, ly } = can(x);
    if (an) { diem -= 1; ly.push(`đang ẩn dưới hào ${x.hao}, việc chưa lộ ra`); }
    if (x.khong) { diem -= 1; ly.push("đang ở tuần trống, phải chờ qua tuần mới có kết quả"); }
    if (x.dong) {
      const b = x.bien;
      if (SINH[b.hanh] === x.hanh) { diem += 1; ly.push("đang động và biến ra chỗ nâng lại mình, càng về sau càng tốt"); }
      else if (KHAC[b.hanh] === x.hanh) { diem -= 2; ly.push("đang động nhưng biến ra chỗ khắc lại mình, đầu có vẻ được, sau dễ hỏng"); }
      else ly.push("đang động nên việc sẽ có thay đổi");
    }
    for (const y of ng.hao) {
      if (!y.dong || y.hao === x.hao) continue;
      if (SINH[y.hanh] === x.hanh) { diem += 1; ly.push(`hào ${y.hao} động nâng đỡ`); }
      else if (KHAC[y.hanh] === x.hanh) { diem -= 1; ly.push(`hào ${y.hao} động gây cản`); }
    }
    const muc = diem >= 3 ? 2 : diem >= 1 ? 1 : diem >= -1 ? 0 : -1;
    const ket = { 2: "Thuận: có sức, nên làm.", 1: "Khá thuận: làm được nhưng phải bỏ công.", 0: "Lưng chừng: chưa rõ, nên chờ thêm hoặc làm nhỏ.", "-1": "Khó: chưa phải lúc, nên hoãn hoặc đổi cách." }[muc];
    return { hoi: HOI[hoi][0], than: x.than, hao: x.hao, an, chi: CHI[x.chi], hanh: x.hanh, diem, muc, ket, ly };
  }

  /** Lịch sử quẻ đã lập: lưu trên máy này, tối đa 20 quẻ, mới nhất trước. */
  const KHOA_LS = "tuvi.kinhdich.lichsu";
  const MAX_LS = 20;
  function hopLe(x) {
    if (x?.lap && !root.PhuongPhap?.hopLe(x.lap)) return false;
    if (x?.ban) return x.ban === true && typeof x.cach === "string" && Number.isFinite(x.t)
      && ["tieu","ba","dai","ky"].includes(x.lap?.k);
    return x && typeof x.cach === "string" && typeof x.lines === "string" && /^[01]{6}$/.test(x.lines) && Array.isArray(x.dong)
      && x.dong.every((d) => Number.isInteger(d) && d >= 1 && d <= 6) && Number.isFinite(x.t)
      && (Array.isArray(x.tosses) ? x.tosses.length === 6 && x.tosses.every((v) => [6, 7, 8, 9].includes(v)) : x.soLieu && typeof x.soLieu === "object");
  }
  function docLichSu(kho) {
    try { const ds = JSON.parse((kho && kho.getItem(KHOA_LS)) || "[]"); return Array.isArray(ds) ? ds.filter(hopLe).slice(0, MAX_LS) : []; }
    catch (_) { return []; }
  }
  function themLichSu(kho, r, t = Date.now()) {
    const muc = { t, cach: r.cach };
    if (r.lap) muc.lap = r.lap;
    if (r.ban) muc.ban = true;
    else {
      muc.lines = r.chu.lines.join("");
      muc.dong = r.dong;
      if (r.tosses) muc.tosses = r.tosses; else muc.soLieu = r.soLieu;
    }
    const ds = [muc, ...docLichSu(kho)].slice(0, MAX_LS);
    try { if (kho) kho.setItem(KHOA_LS, JSON.stringify(ds)); } catch (_) { /* bỏ qua */ }
    return ds;
  }
  function moLaiLichSu(x) {
    if (x.ban) return x;
    return build(x.lines.split("").map(Number), x.dong, { cach: x.cach, t: x.t, lap: x.lap, ...(x.tosses ? { tosses: x.tosses } : { soLieu: x.soLieu }) });
  }
  function xoaLichSu(kho) { try { if (kho) kho.removeItem(KHOA_LS); } catch (_) { /* bỏ qua */ } }

  /** Các số của một thời điểm. Từ 23:00 tính sang ngày hôm sau, giống phần lập lá số. */
  function ngayGio(d) {
    const L = root.LichNgayTot, n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (d.getHours() === 23 ? 1 : 0));
    const dd = n.getDate(), mm = n.getMonth() + 1, yy = n.getFullYear(), jd = L.jdFromDate(dd, mm, yy), lunar = L.solarToLunar(dd, mm, yy), c = L.canChiDay(jd);
    const chiThang = (Math.floor(((L.kinhDoMatTroi(jd) - 315 + 360) % 360) / 30) + 2) % 12; // tháng theo tiết khí, Lập xuân là tháng Dần
    return { lunar, yearChi: L.canChiYear(lunar.year).chi, hourChi: Math.floor(((d.getHours() + 1) % 24) / 2), canNgay: c.can, chiNgay: c.chi, chiThang };
  }

  const api = { VERSION, QUAI, QUE, hexagram, fromTrigrams, build, maiHoaThoiGian, maiHoaTheoSo, gieoDongXu, quaiByLines, docLichSu, themLichSu, moLaiLichSu, xoaLichSu,
    loiCanDoc, napGiap, xemViec, tuanKhong, HOI, LUC_THAN, CAN, CHI, ngayGio };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.KinhDich = api;

  /* ---------- Giao diện ---------- */
  if (typeof document === "undefined") return;
  const el = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const XU = { 1: "Thiên về thuận lợi", 0: "Trung bình, tùy cách làm", "-1": "Thiên về trở ngại" };

  function drawHex(h, moving = []) {
    const rows = [];
    for (let i = 5; i >= 0; i--) {
      const mv = moving.includes(i + 1);
      rows.push(`<div class="kd-line ${h.lines[i] ? "kd-duong" : "kd-am"}${mv ? " kd-dong" : ""}" title="Hào ${i + 1}${mv ? " động" : ""}"><span></span><span></span>${mv ? "<em>động</em>" : ""}</div>`);
    }
    return `<div class="kd-hex">${rows.join("")}</div>`;
  }

  function hexCard(label, h, moving) {
    return `<div class="kd-card">
      <span class="section-kicker">${esc(label)}</span>
      ${drawHex(h, moving)}
      <strong>Quẻ ${h.so}: ${esc(h.tenDay)}</strong>
      <small>${esc(h.trenTen)} trên, ${esc(h.duoiTen)} dưới · ${esc(XU[h.xuHuong])}</small>
      <p>${esc(h.loiGiai)}</p>
    </div>`;
  }

  const kho = (() => { try { return root.localStorage || null; } catch (_) { return null; } })();
  const gioNgan = (t) => { const d = new Date(t); const p = (n) => String(n).padStart(2, "0"); return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`; };
  const PP = root.PhuongPhap;
  function tenDaLuu(x) {
    if (x.ban) return esc(x.cach);
    const h = hexagram(x.lines.split("").map(Number));
    return `Quẻ ${h.so}: ${esc(h.tenDay)}${x.dong.length ? ` · động ${x.dong.join(", ")}` : ""}`;
  }
  function renderHistory() {
    const o = el("kdHistory");
    if (!o) return;
    const ds = docLichSu(kho);
    o.innerHTML = ds.length ? `<details class="card lich-block"><summary>Quẻ đã lập gần đây (${ds.length}), lưu trên máy này</summary>
      <ul class="xam-lichsu">${ds.map((x, i) => `<li><button type="button" data-i="${i}">${tenDaLuu(x)}</button> <small>${esc(x.lap ? PP.moTa(x.lap) : gioNgan(x.t))}${x.ban ? "" : " · " + esc(x.cach)}</small></li>`).join("")}</ul>
      <p><button type="button" class="kd-xoa-ls">Xóa lịch sử</button></p></details>` : "";
  }
  function lapQue(r) {
    themLichSu(kho, r); renderResult(r); renderHistory();
    el("kdResult").focus({ preventScroll: true });
    el("kdResult").scrollIntoView?.({ block: "nearest" });
  }

  const H = () => root.KinhDichHao || null;
  const TT = () => root.KinhDichTuong || null;
  const tuongHtml = (so, i) => {
    const t = so ? TT()?.tieuTuong(so, i) : null;
    return t ? `<br><small class="kd-tieu-tuong"><strong>Tiểu Tượng:</strong> ${esc(t.y)} <em lang="vi">${esc(t.am)}</em> <span lang="zh-Hant">${esc(t.han)}</span></small>` : "";
  };
  const haoHtml = (l, so) => (l ? `<p class="kd-hao"><strong>Hào ${l.hao <= 6 ? l.hao : "dùng riêng"} · ${esc(l.ten)}:</strong> ${esc(l.y)}<br><em lang="vi">${esc(l.han)}</em>${tuongHtml(so, l.hao)}</p>` : "");
  const T = () => root.KinhDichThoan || null;
  const thoanTruyenHtml = (so) => {
    const t = TT()?.thoanTruyen(so);
    return t ? `<details class="kd-thoan-truyen"><summary>Thoán truyện (lời giải quẻ)</summary><p>${esc(t.y)}</p><p><em lang="vi">${esc(t.am)}</em></p><p lang="zh-Hant">${esc(t.han)}</p></details>` : "";
  };
  const vanNgonHtml = (so) => {
    const ds = TT()?.vanNgon?.(so);
    return ds ? `<details class="kd-van-ngon"><summary>Văn Ngôn (lời bàn của Khổng Tử, ${ds.length} đoạn)</summary>${ds.map((d) => `<p>${esc(d.y)}<br><em lang="vi">${esc(d.am)}</em><br><span lang="zh-Hant">${esc(d.han)}</span></p>`).join("")}</details>` : "";
  };
  const tuTapHtml = (so) => {
    const a = TT()?.tuQuai?.(so);
    const b = TT()?.tapQuai?.(so);
    if (!a && !b) return "";
    const p1 = a ? `<p><strong>Tự quái (vì sao quẻ đứng ở chỗ này):</strong> ${esc(a.y)}<br><em lang="vi">${esc(a.am)}</em><br><span lang="zh-Hant">${esc(a.han)}</span></p>` : "";
    const p2 = b ? `<p><strong>Tạp quái (tóm ý quẻ đi cặp):</strong> ${esc(b.y)}<br><em lang="vi">${esc(b.am)}</em><br><span lang="zh-Hant">${esc(b.han)}</span>${b.diBan ? `<br><small>${esc(b.diBan)}</small>` : ""}</p>` : "";
    return `<details class="kd-tu-tap"><summary>Tự quái và Tạp quái</summary>${p1}${p2}</details>`;
  };
  const thoanHtml = (h, nhan) => {
    const l = T()?.loiQue(h.so);
    return l ? `<div class="kd-thoan"><h4>${esc(nhan)}: quẻ ${h.so} ${esc(h.tenDay)}</h4><p><strong>Lời quẻ (Thoán):</strong> ${esc(l.yThoan)}<br><em lang="vi">${esc(l.thoan)}</em></p><p><strong>Đại Tượng:</strong> ${esc(l.yTuong)}<br><em lang="vi">${esc(l.tuong)}</em></p>${thoanTruyenHtml(h.so)}${vanNgonHtml(h.so)}${tuTapHtml(h.so)}</div>` : "";
  };
  const viecHtml = (so) => {
    const v = H()?.viec(so);
    return v ? `<dl class="kd-viec"><div><dt>Công việc</dt><dd>${esc(v.congViec)}</dd></div><div><dt>Tiền bạc</dt><dd>${esc(v.tienBac)}</dd></div><div><dt>Tình cảm</dt><dd>${esc(v.tinhCam)}</dd></div></dl>` : "";
  };

  function bangNapGiap(ng) {
    const ten = (x) => `${esc(x.than)} ${esc(CHI[x.chi])} <small>${esc(x.hanh)}</small>`;
    const n = ng.ngay;
    return `<p>Cung ${esc(ng.cung)} (${esc(ng.hanh)}), ${esc(ng.doi)}. Thế ở hào ${ng.the}, Ứng ở hào ${ng.ung}.${n ? ` Tháng ${esc(CHI[n.chiThang])}, ngày ${esc(CAN[n.canNgay])} ${esc(CHI[n.chiNgay])}, tuần trống ở ${ng.khong.map((c) => esc(CHI[c])).join(", ")}.` : ""}</p>
      <div class="kd-cuon"><table class="kd-bang"><thead><tr><th>Hào</th><th>Lục thú</th><th>Lục thân</th><th>Biến ra</th><th>Ẩn dưới</th></tr></thead><tbody>
      ${[...ng.hao].reverse().map((x) => `<tr${x.dong ? ' class="dong"' : ""}><th>${x.hao}${x.the ? " Thế" : x.ung ? " Ứng" : ""}</th><td>${esc(x.thu)}</td><td>${ten(x)}${x.khong ? " <small>(trống)</small>" : ""}</td><td>${x.bien ? ten(x.bien) : ""}</td><td>${x.phuc ? ten(x.phuc) : ""}</td></tr>`).join("")}
      </tbody></table></div>`;
  }
  function viecDangHoi(ng, hoi) {
    const x = xemViec(ng, hoi);
    return x ? `<p><strong>${esc(x.ket)}</strong></p><p>Hào đại diện: ${esc(x.than)} ở hào ${x.hao}${x.an ? " (đang ẩn)" : ""}, ${esc(x.chi)} ${esc(x.hanh)}. Lý do: ${esc(x.ly.join("; "))}.</p>` : "";
  }

  function renderResult(r) {
    if (r.ban) {
      el("kdResult").innerHTML = PP.hienBan(r.lap);
      return;
    }
    const hoi = r.lap && Object.hasOwn(HOI, r.lap.viec) ? r.lap.viec : "minh";
    const info = r.tosses ? `Kết quả gieo từ hào 1 lên: ${r.tosses.join(", ")} (6 và 9 là hào động).`
      : r.soLieu?.a != null ? `Số trên ${r.soLieu.a}, số dưới ${r.soLieu.b}, giờ ${r.soLieu.gio}.`
      : `Số năm ${r.soLieu.nam}, tháng ${r.soLieu.thang}, ngày ${r.soLieu.ngay}, giờ ${r.soLieu.gio}.`;
    const doc = loiCanDoc(r), ng = root.LichNgayTot ? napGiap(r, r.lap ? PP.thoiDiem(r.lap.luc) : ngayGio(new Date(r.t ?? Date.now()))) : null;
    el("kdResult").innerHTML = `
      <section class="card lich-block">
        <h2>${esc(r.cach)}</h2>
        ${r.lap ? `<p>${esc(PP.moTa(r.lap))}</p>${PP.chiTiet(r.lap, esc)}` : ""}
        <p>${esc(info)} Hào động: ${r.dong.length ? r.dong.join(", ") : "không có"}.</p>
        <div class="kd-grid">
          ${hexCard("Quẻ chủ (hiện tại)", r.chu, r.dong)}
          ${hexCard("Quẻ hỗ (diễn biến)", r.ho, [])}
          ${r.bien ? hexCard("Quẻ biến (kết quả)", r.bien, []) : ""}
        </div>
        ${r.theDung ? `<p><strong>Thể ${esc(r.theDung.the)} (${esc(r.theDung.theHanh)}), Dụng ${esc(r.theDung.dung)} (${esc(r.theDung.dungHanh)}):</strong> ${esc(r.theDung.ketLuan.text)}</p>` : ""}
        <h3>Lời quẻ và Đại Tượng</h3>
        ${thoanHtml(r.chu, "Quẻ chủ")}${r.bien ? thoanHtml(r.bien, "Quẻ biến") : ""}
        <h3>Lời nên đọc</h3>
        <p>${esc(doc.ghi)}</p>
        ${doc.muc.map((m) => haoHtml(H()?.loiHao(m.so, m.hao, m.duong), m.so)).join("")}
        <h3>Gợi ý theo việc</h3>
        ${viecHtml(r.chu.so)}
        ${ng ? `<details class="kd-nap in-mo"><summary>Xem kỹ hơn theo lục hào</summary>
          <label>Bạn hỏi về việc gì
            <select id="kdHoi">${Object.entries(HOI).map(([k, v]) => `<option value="${k}"${k === hoi ? " selected" : ""}>${esc(v[0])}</option>`).join("")}</select>
          </label>
          <div id="kdHoiKet" aria-live="polite">${viecDangHoi(ng, hoi)}</div>
          ${bangNapGiap(ng)}
          <p class="lich-note">Cách xem gọn: tìm hào đại diện cho việc đang hỏi, rồi xét sức của nó theo tháng, ngày và các hào động. Chỉ để tham khảo.</p>
        </details>` : ""}
        <p class="lich-note">Chỉ để tham khảo.</p>
      </section>`;
    el("kdHoi")?.addEventListener("change", (e) => { el("kdHoiKet").innerHTML = viecDangHoi(ng, e.target.value); });
  }

  const boDau = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
  // Chữ để tìm: tên, lời giải, việc nên làm, lời hào, Thoán, cùng nghĩa của Thoán truyện, Tự quái, Tạp quái và Tiểu Tượng.
  const chuTim = (h) => {
    const x = H(), t = TT();
    const them = t ? [t.thoanTruyen?.(h.so)?.y, t.tuQuai?.(h.so)?.y, t.tapQuai?.(h.so)?.y,
      ...[1, 2, 3, 4, 5, 6].map((i) => t.tieuTuong?.(h.so, i)?.y)] : [];
    return boDau([h.so, h.ten, h.tenDay, h.loiGiai, x ? x.VIEC[h.so - 1] : "", x ? x.HAO[h.so - 1].join(" ") : "", T()?.THOAN[h.so - 1] || "", ...them].filter(Boolean).join(" "));
  };
  let khoTim = null; // 64 quẻ kèm chữ không dấu để tìm
  function renderList() {
    khoTim ||= QUE.map((x) => { const h = fromTrigrams(x[2], x[3]); return { h, chu: chuTim(h) }; });
    const q = boDau(el("kdSearch").value || "").trim();
    const items = khoTim.filter(({ h, chu }) => !q || (/^\d+$/.test(q) ? String(h.so) === q : chu.includes(q)));
    el("kdList").innerHTML = items.map(({ h }) => `
      <details class="kd-item" data-so="${h.so}">
        <summary><span class="kd-num">${h.so}</span> ${esc(h.tenDay)} <small>${esc(XU[h.xuHuong])}</small></summary>
      </details>`).join("") || `<p class="lich-note">Không tìm thấy quẻ.</p>`;
  }
  // Nội dung từng quẻ chỉ dựng khi mở, để trang nhẹ.
  function moQue(e) {
    const d = e.target;
    if (!d.open || !d.dataset?.so || d.querySelector(".kd-item-body")) return;
    const { h } = khoTim[Number(d.dataset.so) - 1], x = H();
    const hao = x ? x.HAO[h.so - 1].map((_, i) => haoHtml(x.loiHao(h.so, i + 1, h.lines[i]), h.so)).join("") : "";
    d.insertAdjacentHTML("beforeend", `<div class="kd-item-body">${drawHex(h)}<p>${esc(h.trenTen)} trên, ${esc(h.duoiTen)} dưới. ${esc(h.loiGiai)}</p></div>${thoanHtml(h, "Lời quẻ").replace(/<h4>.*?<\/h4>/, "")}${viecHtml(h.so)}${hao}`);
  }

  // Thuyết quái truyện: một mục gập dưới danh sách 64 quẻ, nội dung chỉ dựng khi mở.
  // Hệ từ thượng, hạ: cùng cách hiện như Thuyết quái.
  function moHeTu(e) {
    const d = e.target;
    if (!d.open || d.querySelector(".kd-tq-body")) return;
    const ds = TT()?.heTu?.(d.dataset.thien || "thuong") || [];
    d.insertAdjacentHTML("beforeend", `<div class="kd-tq-body">${ds.map((c) => `<h4>Chương ${c.chuong}</h4>${c.doan.map((p) => `<p>${esc(p.y)}<br><em lang="vi">${esc(p.am)}</em><br><span lang="zh-Hant">${esc(p.han)}</span></p>`).join("")}`).join("")}</div>`);
  }
  function moThuyetQuai(e) {
    const d = e.target;
    if (!d.open || d.querySelector(".kd-tq-body")) return;
    const ds = TT()?.thuyetQuai?.() || [];
    d.insertAdjacentHTML("beforeend", `<div class="kd-tq-body">${ds.map((c) => `<h4>Chương ${c.chuong}</h4>${c.doan.map((p) => `<p>${esc(p.y)}<br><em lang="vi">${esc(p.am)}</em><br><span lang="zh-Hant">${esc(p.han)}</span></p>`).join("")}`).join("")}</div>`);
  }

  function init() {
    if (!el("tab-kinhdich")) return;
    el("kdThuyetQuai")?.addEventListener("toggle", moThuyetQuai);
    el("kdHeTuThuong")?.addEventListener("toggle", moHeTu);
    el("kdHeTuHa")?.addEventListener("toggle", moHeTu);
    const lapCu = PP.init(lapQue);
    el("kdTimeButton").addEventListener("click", () => lapCu(p => maiHoaThoiGian(p.yearChi, p.lunar.month, p.lunar.day, p.hourChi)));
    el("kdNumberForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const a = Number(el("kdNumA").value), b = Number(el("kdNumB").value);
      if (!(Number.isInteger(a) && Number.isInteger(b) && a > 0 && b > 0)) return;
      lapCu(p => maiHoaTheoSo(a, b, p.hourChi));
    });
    el("kdCoinButton").addEventListener("click", () => lapCu(() => gieoDongXu()));
    const o = el("kdHistory");
    if (o) o.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.classList.contains("kd-xoa-ls")) { xoaLichSu(kho); renderHistory(); return; }
      const x = docLichSu(kho)[Number(b.dataset.i)];
      if (x) {
        PP.khoiPhuc(x.lap);
        renderResult(moLaiLichSu(x));
        el("kdResult").focus({ preventScroll: true });
        el("kdResult").scrollIntoView?.({ block: "start" });
      }
    });
    renderHistory();
    el("kdSearch").addEventListener("input", renderList);
    el("kdList").addEventListener("toggle", moQue, true);
    renderList();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(typeof window !== "undefined" ? window : globalThis);
