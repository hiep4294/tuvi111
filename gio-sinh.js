/* So các giờ sinh: cùng một ngày sinh, lập lá số cho đủ 12 giờ (giờ Tý tách làm hai vì sau 23:00 tính sang ngày hôm sau)
 * rồi để người dùng so lời tả với người thật. Lá số do bộ máy lập; tệp này chỉ trình bày.
 * Thêm: chấm điểm theo mốc đời đã xảy ra (cưới, sinh con, đổi việc, tang...). Năm có việc thì cung ứng với việc đó
 * thường bị hạn năm ấy chạm tới: đại hạn, tiểu hạn, lưu Thái Tuế, Tứ Hóa của can năm. Giờ nào chạm nhiều hơn thì xếp lên trước. */
(function (root) {
  "use strict";
  const VERSION = "1.4.0";
  const GIO = [["Tý", "00:00–00:59", 0], ["Sửu", "01:00–02:59", 2], ["Dần", "03:00–04:59", 4], ["Mão", "05:00–06:59", 6], ["Thìn", "07:00–08:59", 8], ["Tỵ", "09:00–10:59", 10],
    ["Ngọ", "11:00–12:59", 12], ["Mùi", "13:00–14:59", 14], ["Thân", "15:00–16:59", 16], ["Dậu", "17:00–18:59", 18], ["Tuất", "19:00–20:59", 20], ["Hợi", "21:00–22:59", 22],
    ["Tý đêm", "23:00–23:59, tính sang ngày hôm sau", 23]].map(([ten, khung, gio]) => ({ ten, khung, gio, phut: gio === 0 || gio === 23 ? 30 : 0 }));
  const LAM_CUNG = [["Mệnh", "Tính nết"], ["Phụ mẫu", "Cha mẹ"], ["Huynh đệ", "Anh chị em"], ["Phu thê", "Hôn nhân"], ["Quan lộc", "Công việc"], ["Tài bạch", "Tiền bạc"]];
  const thuong = (s) => String(s || "").normalize("NFC").toLowerCase();
  const DAU = { M: "Miếu", V: "Vượng", "Đ": "Đắc", B: "Bình hòa", H: "Hãm" };
  const tenSao = (s) => `${s.saoTen}${DAU[s.saoDacTinh] ? ` (${DAU[s.saoDacTinh]})` : ""}`;
  const chinhTinh = (p) => p.stars.filter((s) => s.nature === "main");
  const cungTen = (chart, ten) => chart.palaces.find((p) => thuong(p.palace_name) === thuong(ten));

  const doiCung = (chart, p) => chart.palaces.find(q => q.branch_id === (p.branch_id + 5) % 12 + 1);

  // Lời tả của một cung: sao chính trong cung; không có sao chính thì mượn sao cung đối diện.
  function docCung(chart, ten) {
    const LC = root.LuanCung, p = cungTen(chart, ten);
    if (!p || !LC) return "";
    const co = chinhTinh(p), doi = doiCung(chart, p), dung = co.length ? co : chinhTinh(doi);
    const loi = dung.map((s) => LC.chinhTinh(s.saoTen, ten)).filter(Boolean).join(" ");
    return co.length ? loi : `Không có sao chính, đọc theo cung đối diện. ${loi}`;
  }
  // Giữ nguyên sáu lời cũ trong loi cho nơi gọi API. Thẻ mới dùng muc.
  if (typeof module !== "undefined" && module.exports && !root.LuanCung) require("./knowledge/luan-cung.js");
  const VD = root.VocDang || (typeof module !== "undefined" && module.exports && require("./voc-dang.js"));
  const CT = root.GioSinhChiTiet || (typeof module !== "undefined" && module.exports && require("./gio-sinh-chi-tiet.js"));
  const chuDau = (s) => s[0].toUpperCase() + s.slice(1);
  const thuongDau = (s) => s ? s[0].toLowerCase() + s.slice(1) : s;

  const chan = p => [p.has_tuan && "Tuần", p.has_triet && "Triệt"].filter(Boolean);
  const sang = s => ({ M: 3, V: 2, "Đ": 1, B: 0, H: -1 })[s.saoDacTinh] ?? 0;

  // Chỉ mượn chính tinh. Độ sáng, phụ tinh, Tuần/Triệt và tuổi hạn
  // luôn thuộc về cung gốc của chúng, kể cả khi hai cung cùng được dẫn.
  function docChinh(chart, p) {
    const taiCho = chinhTinh(p), q = taiCho.length ? p : doiCung(chart, p);
    const sao = (taiCho.length ? taiCho : chinhTinh(q)).sort((a, b) => sang(b) - sang(a));
    return { p, q, sao, vuong: chan(p).length > 0 || chan(q).length > 0 };
  }
  function canCu() {
    const ds = new Map();
    function ghi(p, sao = []) {
      if (!ds.has(p)) ds.set(p, { sao: new Set() });
      const o = ds.get(p);
      for (const s of sao) o.sao.add(s);
      return o;
    }
    function chinh({ p, q, sao }) {
      if (p !== q) ghi(p).muon = q.palace_name;
      ghi(q, sao);
    }
    function muc(ten, cau, ngan) {
      const duLieu = [], loi = [];
      for (const [p, o] of ds) {
        const sao = [...o.sao], dau = chan(p);
        const y = [o.than && "an Thân", o.muon && "không có sao chính, mượn cung đối diện " + o.muon,
          ...sao.map(s => s.nature === "main" ? tenSao(s) : s.saoTen), ...dau, o.han && "hạn " + o.han].filter(Boolean);
        duLieu.push({ chi: p.branch_id, cung: p.palace_name, sao: sao.map(s => s.saoTen), chan: dau, muon: o.muon, han: o.han });
        loi.push(p.palace_name + " (" + p.branch_name + ") — " + y.join(", "));
      }
      return { ten, y: cau.join(". ") + ".", ngan, duLieu, duaVao: loi.join(" · ") };
    }
    return { ghi, chinh, muc };
  }

  function vocDang(m) {
    const cc = canCu();
    cc.chinh(m);
    const net = m.sao.map(s => {
      const d = VD.chinh[s.saoTen];
      return (s.saoDacTinh === "M" && d.mieu) || (s.saoDacTinh === "H" && d.ham) || d.net;
    });
    // Với hai sao, lấy dáng của một sao và chi tiết bổ sung của sao kia.
    // Vũ Tham có lời riêng trong 形性賦 (I, 90).
    const vuTham = m.sao.every(s => ["Vũ khúc", "Tham lang"].includes(s.saoTen)) && net.length === 2;
    const [ngan, dacDiem] = vuTham ? VD.chinh["Vũ khúc"].net : net[0];
    const cau = [ngan, dacDiem];
    if (net[1] && !vuTham) {
      const phu = net[1][1];
      if (!/tròn đầy|đầy đặn|mảnh/.test(phu) || !/nhỏ|gọn|đầy/.test(ngan)) cau.push(phu);
    }
    const them = new Set();
    const giongCao = cau.some(y => y.includes("cao và vang"));
    for (const s of m.p.stars) {
      const y = VD.phu[s.saoTen]?.net;
      if (!y || (them.size >= 2 && !them.has(y))) continue;
      if (giongCao && s.saoTen === "Linh tinh") continue;
      if (ngan.includes("đĩnh đạc") && /đĩnh đạc|đường hoàng/.test(y)) continue;
      them.add(y);
      cc.ghi(m.p, [s]);
    }
    if (them.size) cau.push("Nét khác dễ nhận thấy là " + [...them].join(" và "));
    if (m.vuong) cau.push("Những nét này có thể chỉ thoáng thấy, nhất là khi mới gặp");
    return cc.muc("Vóc dáng", cau, ngan);
  }

  // Lời riêng cho mỗi sao ở Mệnh: nét nhận ra ngay, sở trường,
  // điều dễ vướng và cách biểu hiện khi hãm.
  const TINH = {
    "Tử vi": ["thích đứng ra lo việc", "biết chia việc theo sở trường từng người", "dễ tự quyết trước khi hỏi ý cả nhóm"],
    "Thiên cơ": ["hay tìm cách làm mới", "nhìn ra lối tắt khi mọi người còn loay hoay", "dễ đổi ý giữa chừng", "hay nghĩ đi nghĩ lại một việc"],
    "Thái Dương": ["thẳng thắn, rộng lòng", "dám nói giúp người yếu thế", "đôi khi nhận lời quá sức", "dễ chạnh lòng khi công sức ít được ghi nhận"],
    "Vũ khúc": ["quyết nhanh, trọng thực tế", "giữ được bình tĩnh khi việc dồn lại", "lời nói ngắn đôi khi nghe hơi cứng", "dễ giữ chuyện khó cho riêng mình"],
    "Thiên đồng": ["dễ gần, thích hòa khí", "làm dịu không khí khi có người bất đồng", "hay để việc khó sang hôm sau", "dễ nản khi bị thúc liên tục"],
    "Liêm trinh": ["rất rõ điều mình thích", "giữ nguyên tắc dù bị rủ rê", "dễ tranh tới cùng khi thấy bất công", "dễ đáp lời quá nhanh lúc bực"],
    "Thiên phủ": ["điềm tĩnh, lo xa", "thu xếp chu đáo từ trước khi người khác nhờ", "hay ngại thay nếp đã quen"],
    "Thái âm": ["nhạy với cảm xúc người khác", "nhớ cả những sở thích nhỏ của người thân", "ít khi nói rõ điều mình cần", "hay tự đoán ý rồi lo một mình"],
    "Tham lang": ["mau bắt chuyện", "kết nối được những người khác tính", "dễ hứng thú quá nhiều thứ cùng lúc", "hay bỏ dở khi hết cảm giác mới lạ"],
    "Cự môn": ["hay hỏi đến tận cùng", "nhận ra điểm chưa hợp lý trong lời giải thích", "đôi khi hỏi dồn khiến người nghe lúng túng", "dễ bận tâm lâu vì một câu nói"],
    "Thiên tướng": ["coi trọng công bằng", "nghe được cả hai phía khi có bất hòa", "hay cả nể rồi nhận việc thay người khác", "dễ lưỡng lự vì muốn vừa lòng mọi người"],
    "Thiên lương": ["hay che chở người khác", "giúp người mới đỡ bỡ ngỡ", "đôi lúc góp ý cả khi người ta chỉ muốn được lắng nghe", "hay lo hộ người khác quá nhiều"],
    "Thất sát": ["ưa tự lập", "dám nhận phần khó khi cả nhóm còn ngại", "dễ sốt ruột khi phải chờ", "dễ quyết vội khi chịu sức ép"],
    "Phá quân": ["thích thử điều mới", "dám làm lại từ đầu khi cách cũ bế tắc", "hay đổi cả những phần vẫn còn dùng tốt", "dễ bỏ ngang trước khi có cách thay thế"],
  };
  const PHU_MENH = {
    "Thiên mã": "thích đi đây đó để học điều mới", "Lộc tồn": "thường tính trước một bước cho ngày mai",
    "Văn xương": "thích ghi lại ý tưởng cho mạch lạc", "Văn Khúc": "có duyên kể chuyện",
    "Tả phù": "hay chủ động đỡ việc cho bạn", "Hữu bật": "khéo thu xếp việc chung",
    "Thiên khôi": "thích học từ người đi trước", "Thiên việt": "dễ đón nhận lời chỉ bảo riêng",
    "Kình dương": "thường lên tiếng ngay khi thấy điều trái ý", "Đà la": "cần thêm thời gian để đổi ý",
    "Hỏa tinh": "dễ hào hứng ngay từ phút đầu", "Linh tinh": "hay giữ trong lòng đến khi quá bận tâm",
    "Địa không": "thích nghĩ khác số đông", "Địa kiếp": "dám thử dù chưa rõ kết quả",
    "Đào hoa": "dễ tạo thiện cảm khi mới quen", "Hồng loan": "hay bày tỏ tình cảm qua những việc nhỏ",
    "Cô thần": "thích có khoảng riêng để suy nghĩ", "Quả tú": "ít kể những chuyện riêng tư",
    "Hoa cái": "có gu riêng khi chọn đồ", "Thiên hình": "khá nghiêm với bản thân",
    "Thái tuế": "sẵn lòng bảo vệ ý kiến của mình", "Thiếu dương": "mau hiểu ý người khác",
    "Thiếu âm": "thường để ý ai đang cần được giúp", "Tang môn": "hay trăn trở về chuyện gia đình",
    "Quan phù": "muốn nghe lý lẽ rõ ràng", "Tử phù": "hay nghĩ kỹ trước khi hứa",
    "Tuế phá": "thường hỏi lại điều mọi người đã mặc nhiên đồng ý", "Long đức": "dễ bỏ qua lỗi nhỏ",
    "Bạch hổ": "thường xông xáo lúc có việc gấp", "Phúc đức": "quý nếp sinh hoạt gia đình",
    "Điếu khách": "thích trò chuyện với bạn bè", "Trực phù": "thường giữ lời dù việc nhỏ",
  };
  const HOA_MENH = {
    "Hóa lộc": "rộng tay với người thân", "Hóa quyền": "muốn tự chọn cách làm",
    "Hóa khoa": "ưa tìm hiểu kỹ rồi mới giải thích", "Hóa kỵ": "hay xem lại chuyện đã qua",
  };
  const THAN = {
    "quan lộc": "hay đánh giá mình qua việc đã làm được", "tài bạch": "chú ý hơn đến chuyện tự lo chi tiêu",
    "thiên di": "tự tin hơn khi ra ngoài", "phúc đức": "quý hơn những lúc quây quần bên gia đình",
    "phu thê": "muốn bàn với người thân trước khi quyết việc riêng",
  };
  function tinhCach(chart, m) {
    const cc = canCu();
    cc.chinh(m);
    const [a, b] = m.sao, t = TINH[a.saoTen], khac = b && TINH[b.saoTen];
    const manh = sang(a) >= 2 ? "Điểm mạnh là " : sang(a) === 1 ? "Thường " : "Khi thấy thoải mái, người này có thể ";
    const cau = [chuDau(t[0]) + (b ? " và " + khac[0] : ""), manh + t[1]];
    const can = [b, a].find(s => s && sang(s) < 0 && TINH[s.saoTen][3]);
    cau.push(chuDau(can ? TINH[can.saoTen][3] : (khac || t)[2]));
    const tenPhu = Object.keys(PHU_MENH).find(ten => m.p.stars.some(s => s.saoTen === ten));
    const phu = m.p.stars.find(s => s.saoTen === tenPhu);
    const them = [phu, ...m.p.stars.filter(s => HOA_MENH[s.saoTen])].filter(Boolean);
    cc.ghi(m.p, them);
    if (them.length) cau.push(chuDau(them.map(s => PHU_MENH[s.saoTen] || HOA_MENH[s.saoTen]).join(", ")));
    const than = chart.palaces.find(p => p.is_body);
    if (than && than !== m.p) {
      cc.ghi(than).than = true;
      cau.push((chan(than).length ? "Khi đã có thêm trải nghiệm, người này " : "Càng lớn, người này ") + THAN[thuong(than.palace_name)]);
    }
    if (m.vuong) cau[0] = "Khi đã quen mới thấy người này " + thuongDau(cau[0]);
    return cc.muc("Tính cách", cau, t[0]);
  }

  // Những lựa chọn gần với sinh hoạt hằng ngày để người đọc có thể đối chiếu.
  // Nghề, cách làm, nguồn thu, chỗ dễ hao, cách giữ của ở Điền, hoạt động cho trẻ.
  const NGHE = {
    "Tử vi": ["điều hành một nhóm", "chia rõ ai phụ trách việc gì", "quản lý công việc chung", "chi quá tay để giữ thể diện", "thống nhất ai được quyết các khoản lớn trong nhà", "phân vai cho các bạn trong một trò chơi"],
    "Thiên cơ": ["lập kế hoạch hoặc làm kỹ thuật", "thử nhiều cách trước khi chọn", "sửa chữa hoặc tư vấn cách làm", "mua dụng cụ cho từng ý tưởng mới", "tính trước chi phí mỗi lần chuyển chỗ ở", "lắp một món đồ theo hai cách khác nhau"],
    "Thái Dương": ["giảng dạy hoặc truyền thông", "giải thích công khai để mọi người cùng hiểu", "dạy học hoặc giới thiệu sản phẩm", "nhận trả thay phần của người khác", "bàn trước với cả nhà về các khoản giúp người thân", "hướng dẫn bạn nhỏ hơn chơi một trò quen"],
    "Vũ khúc": ["làm kế toán hoặc vận hành máy móc", "đặt mục tiêu cụ thể rồi kiểm tra từng bước", "quản lý chi phí hoặc làm nghề kỹ thuật", "dồn tiền mua thiết bị một lần", "ghi riêng chi phí sửa sang nhà cửa", "tự đo và cắt giấy theo mẫu"],
    "Thiên đồng": ["chăm sóc khách hàng hoặc làm dịch vụ", "hỏi kỹ xem người được giúp cần gì", "làm dịch vụ ăn uống hoặc chăm sóc", "tiêu theo hứng vào những món nhỏ", "để riêng tiền sinh hoạt ngay khi có thu nhập", "chăm một chậu cây và kể lại những thay đổi"],
    "Liêm trinh": ["kiểm tra chất lượng hoặc làm pháp chế", "đối chiếu từng việc với quy định", "kiểm tra hồ sơ hoặc quản lý hợp đồng", "tốn thêm phí do thay đổi thỏa thuận", "giữ đủ giấy tờ cho những món đồ có giá trị", "đặt luật chơi công bằng cho cả nhóm"],
    "Thiên phủ": ["quản lý kho hoặc ngân sách", "chuẩn bị sẵn người và đồ dùng cho từng khâu", "trông coi hàng hóa và sổ sách", "mua dự trữ nhiều hơn cần dùng", "chia tiền nhà thành các khoản cố định từng tháng", "xếp đồ dùng theo nhóm và kiểm lại sau khi chơi"],
    "Thái âm": ["ghi sổ hoặc thiết kế", "chăm chút cả những chi tiết nhỏ", "làm sổ sách hoặc thiết kế theo yêu cầu", "mua lẻ nhiều món để trang trí", "dành đều một khoản nhỏ cho chỗ ở", "vẽ lại một góc nhà theo ý mình"],
    "Tham lang": ["bán hàng hoặc tổ chức sự kiện", "tìm hiểu sở thích của từng khách", "kết nối khách hàng với người cung cấp dịch vụ", "chi nhiều cho gặp gỡ và sở thích mới", "đặt mức chi trước mỗi lần sắm sửa", "kể chuyện bằng nhiều giọng khác nhau"],
    "Cự môn": ["tư vấn hoặc nghiên cứu", "hỏi đến khi tìm ra nguyên nhân", "giải đáp thắc mắc và thương lượng", "mất công đòi lại khoản chỉ hẹn bằng lời", "ghi rõ phần đóng góp của từng người trong nhà", "tìm lý do vì sao một thí nghiệm cho kết quả khác dự đoán"],
    "Thiên tướng": ["làm nhân sự hoặc điều phối", "nghe từng bên rồi phân công cho hợp", "điều phối dịch vụ cho khách quen", "ứng hộ người quen rồi ngại nhắc", "cùng người nhà đối chiếu các khoản chung", "giúp hai bạn chia lượt chơi"],
    "Thiên lương": ["đào tạo hoặc cố vấn", "chỉ cho người mới cách tránh lỗi cũ", "hướng dẫn người khác bằng kinh nghiệm của mình", "giúp người khác quá khả năng", "để riêng một khoản cho việc chăm lo gia đình", "kèm em nhỏ làm một món thủ công"],
    "Thất sát": ["xử lý sự cố hoặc phụ trách hiện trường", "chọn việc cấp thiết nhất để làm trước", "nhận việc khó theo từng đợt", "trả thêm phí vì muốn xong ngay", "dự trù những lần phải thay đồ dùng đột xuất", "tự chọn cách vượt qua một thử thách vừa sức"],
    "Phá quân": ["cải tiến sản phẩm hoặc thi công", "tháo gỡ từng chỗ vướng rồi làm thử bản mới", "làm mới đồ cũ hoặc nhận công trình", "tốn tiền làm lại khi đổi hướng", "chia việc sửa nhà thành từng đợt nhỏ", "biến hộp giấy cũ thành đồ chơi mới"],
  };

  const TAP_TIEN = {
    "Tử vi": "chia tiền đồ chơi cho cả nhóm",
    "Thiên cơ": "nghĩ hai cách mua đủ đồ với cùng một số tiền",
    "Thái Dương": "chọn một món quà vừa túi tiền để tặng bạn",
    "Vũ khúc": "tính tiền thừa khi chơi bán hàng",
    "Thiên đồng": "để dành một ít tiền quà cho món con thích",
    "Liêm trinh": "giải thích vì sao hai món đồ có giá khác nhau",
    "Thiên phủ": "chia tiền tiêu vặt thành từng phần nhỏ",
    "Thái âm": "vẽ bảng theo dõi số tiền đã để dành",
    "Tham lang": "đóng vai người bán và giới thiệu món đồ mình làm",
    "Cự môn": "hỏi giá rồi so sánh hai món đồ tương tự",
    "Thiên tướng": "tính phần mỗi bạn cần góp để mua đồ dùng chung",
    "Thiên lương": "cân nhắc dành bao nhiêu tiền để giúp người khác",
    "Thất sát": "tự chọn một món trong giới hạn đã hẹn",
    "Phá quân": "tính xem tận dụng đồ cũ tiết kiệm được bao nhiêu",
  };

  // [chiều tác động, nghề, tiền, cách cha mẹ hỗ trợ]. Xét sao cố định,
  // không dùng sao lưu của năm đang chọn để luận cả một đại hạn.
  const HOI = {};
  function nhom(ten, diem, viec, tien, tre) {
    for (const s of ten) HOI[s] = { diem, viec, tien, tre };
  }
  nhom(["Hóa quyền"], 2, "có dịp lên phụ trách một nhóm", "có thể kiếm thêm khi nhận trách nhiệm lớn hơn", "để con tự chọn vai trò trong nhóm");
  nhom(["Hóa lộc"], 2, "dễ nhận thêm việc nhờ người quen giới thiệu", "dễ có thêm nguồn thu nhờ lời giới thiệu", "khen con khi biết chia sẻ thành quả");
  nhom(["Hóa khoa"], 2, "có thể tiến xa nhờ học sâu một nghề", "tay nghề được công nhận giúp tiền công khá hơn", "khuyến khích con kể lại điều vừa học");
  nhom(["Hóa kỵ"], -2, "dễ phải làm lại nếu nhận việc qua lời nhắn", "cần soát kỹ các khoản còn chưa thanh toán", "giúp con sửa từng lỗi nhỏ mà không vội làm thay");
  nhom(["Lộc tồn"], 1, "càng làm lâu càng dễ được giao việc ổn định", "có thể tích góp đều từ những khoản nhỏ", "cùng con theo dõi tiến bộ mỗi tuần");
  nhom(["Tả phù", "Hữu bật"], 1, "dễ tiến bộ khi có bạn cùng làm lâu dài", "chia việc với người tin cậy giúp nguồn thu đều hơn", "cho con thử phối hợp với một bạn");
  nhom(["Thiên khôi", "Thiên việt"], 1, "dễ được người có kinh nghiệm dìu dắt", "có thể tìm được việc làm thêm qua người quen", "tìm một người kiên nhẫn làm mẫu cho con");
  nhom(["Văn xương", "Văn Khúc"], 1, "dễ được biết tới qua những lần trình bày ý tưởng", "có thể kiếm thêm từ viết lách hoặc thuyết trình", "cho con vẽ hay kể lại cách mình đã làm");
  nhom(["Thiên mã"], 1, "đổi môi trường có thể mở thêm cơ hội", "đi xa có thể đem lại thêm việc", "đưa con đi quan sát ở nhiều nơi");
  nhom(["Kình dương", "Đà la"], -1, "tiến độ dễ chậm khi chưa thống nhất cách làm", "cần tính cả chi phí khi công việc kéo dài", "cho con tập chờ đến lượt");
  nhom(["Hỏa tinh", "Linh tinh"], -1, "dễ lỡ cơ hội nếu đổi việc lúc nóng lòng", "dễ chi vội lúc đang hào hứng", "cho con nghỉ một lát rồi mới thử lại");
  nhom(["Địa không", "Địa kiếp"], -2, "đôi lúc phải đổi hướng khi kế hoạch bị gián đoạn", "nên chừa một khoản cho lúc thu nhập ngắt quãng", "chuẩn bị một cách khác để con thử khi gặp khó");
  nhom(["Đại hao", "Tiểu hao"], -1, "việc dễ kéo dài nếu chưa tính đủ chi phí", "nhiều khoản lặt vặt có thể cộng thành số lớn", "tập cho con dùng lại đồ còn tốt");

  function xemHoi(chart, doc, tien, cc) {
    const { p, q } = doc, ds = [];
    const trongTam = tien ? ["Hóa lộc", "Lộc tồn", "Đại hao", "Tiểu hao"] : ["Hóa quyền", "Hóa khoa", "Thiên khôi", "Thiên việt"];
    const laHoa = s => s.saoTen.startsWith("Hóa ");
    const uuTien = s => (laHoa(s) ? 4 : 0) + (trongTam.includes(s.saoTen) ? 2 : 0) + Math.abs(HOI[s.saoTen].diem);
    for (const o of [p, ...chart.palaces.filter(o => o !== p && cham(o.branch_id, p.branch_id))]) {
      const phu = o.stars.filter(s => HOI[s.saoTen]);
      const cung = o === p ? doc : docChinh(chart, o);
      cc.chinh(cung);
      // Mỗi cung lấy một dấu hiệu trợ và một dấu hiệu cản rõ nhất.
      phu.sort((a, b) => uuTien(b) - uuTien(a));
      const tro = phu.find(s => HOI[s.saoTen].diem > 0), can = phu.find(s => HOI[s.saoTen].diem < 0);
      const dau = [tro, can].filter(Boolean);
      cc.ghi(o, dau);
      // Sao mượn chỉ tính một lần nếu cung cho mượn đã nằm trong bộ bốn.
      const daTinh = cung.q !== o && cham(cung.q.branch_id, p.branch_id) > 0;
      const diemSao = daTinh ? 0 : cung.sao.reduce((d, s) => d + Math.sign(sang(s)), 0);
      const biChan = daTinh ? chan(o).length > 0 : cung.vuong;
      const diem = diemSao + dau.reduce((d, s) => d + HOI[s.saoTen].diem, 0) - Number(biChan);
      ds.push({ o, dau, diem });
    }
    const diemChung = ds.reduce((d, x) => d + x.diem * (x.o === p || x.o === q ? 2 : 1), 0);
    const dau = ds.flatMap(x => x.dau);
    const chon = dau.find(laHoa) || dau.find(s => HOI[s.saoTen].diem * diemChung > 0) || dau[0];
    return { ds, diemChung, net: HOI[chon?.saoTen] };
  }

  function daiHan(hoi, tien, cc) {
    // Chỉ dẫn các hạn giao tuổi làm việc. Ưu tiên hạn có dấu hiệu rõ,
    // mỗi chiều một hạn nếu có. Không suy thêm tuổi ngoài major_limit.
    const ds = hoi.ds.filter(x => x.o.major_limit + 9 >= 18 && x.o.major_limit <= 70);
    // Nếu sao trong cung hạn cân bằng, xét thêm thế chung của cả bốn cung.
    const diem = x => x.diem || Math.sign(hoi.diemChung) / 2;
    const xep = ds.sort((a, b) => Math.abs(diem(b)) - Math.abs(diem(a)));
    const a = xep[0], b = xep.find(x => diem(x) * diem(a) < 0) || xep[1];
    const han = [a, b].filter(Boolean).sort((a, b) => a.o.major_limit - b.o.major_limit);
    const cungChieu = b && (diem(a) > 0) === (diem(b) > 0);
    const loi = han.map((x, i) => {
      const n = x.o.major_limit;
      const tuoi = n + "–" + (n + 9);
      cc.ghi(x.o).han = tuoi;
      if (cungChieu && !i) return tuoi + " tuổi";
      const thuan = diem(x) > 0;
      const y = tien ? (thuan ? "thuận để tích lũy" : "cần giữ khoản dự phòng")
        : (thuan ? "thuận để nhận thêm trách nhiệm" : "nên giữ nhịp làm việc ổn định");
      return tuoi + " tuổi " + y;
    });
    return "Đại hạn " + loi.join(cungChieu ? " và " : ", còn ");
  }

  function congTai(chart, tien, tre) {
    const ten = tien ? "Tiền bạc" : "Sự nghiệp", cc = canCu(), cau = [];
    const doc = docChinh(chart, cungTen(chart, tien ? "Tài bạch" : "Quan lộc"));
    const [a, b] = doc.sao, chinh = NGHE[a.saoTen], kem = b ? NGHE[b.saoTen] : chinh;
    const hoi = xemHoi(chart, doc, tien, cc), net = hoi.net;
    if (tien) {
      const dien = docChinh(chart, cungTen(chart, "Điền trạch"));
      cc.chinh(dien);
      const giu = NGHE[dien.sao[0].saoTen][4];
      if (tre) {
        cau.push("Cha mẹ có thể cho con thử " + TAP_TIEN[a.saoTen],
          b ? "Một cách khác là để con " + TAP_TIEN[b.saoTen] : "Trước khi mua, hãy hỏi con món nào cần dùng ngay",
          "Có thể làm mẫu cho con bằng cách " + giu);
        if (hoi.diemChung < 0 || dien.vuong || doc.vuong) cau.push("Nếu con quên kế hoạch, hãy cùng con bắt đầu lại với một khoản nhỏ");
      } else {
        cau.push("Có thể kiếm tiền bằng cách " + chinh[2], "Dễ " + kem[3], "Để giữ tiền, nên " + giu);
        const chamTre = doc.vuong ? "tiền có thể về chậm hơn dự tính" : "đôi lúc phải hoãn việc mua sắm cho nhà cửa";
        if (doc.vuong || dien.vuong) {
          if (net?.diem > 0) cau.push(chuDau(net.tien) + ", nhưng " + chamTre);
          else if (net) cau.push(chuDau(chamTre) + (/^(cần|nên) /.test(net.tien) ? ", vì vậy " : ", trong khi ") + net.tien);
          else cau.push(chuDau(chamTre));
        } else if (net) cau.push(chuDau(net.tien));
      }
    } else if (tre) {
      cau.push("Cha mẹ có thể để ý xem con có thích " + chinh[5] + " không",
        b ? "Một hôm khác, hãy cho con thử " + kem[5] : "Hãy để con tự chọn cách làm rồi kể lại phần con thích nhất");
      if (net) cau.push(chuDau(net.tre));
      if (doc.vuong || hoi.diemChung < 0) cau.push("Con có thể cần vài lần làm quen trước khi thấy hứng thú");
    } else {
      cau.push("Hợp với việc " + chinh[0], "Thường " + chinh[1] + (b ? " và " + kem[1] : ""));
      cau.push(net ? chuDau(net.viec) : hoi.diemChung > 0 ? "Có cơ hội đảm nhận phần việc lớn hơn" : "Hợp tích lũy kinh nghiệm từng bước");
      if (doc.vuong) cau.push("Có thể phải qua vài lần điều chỉnh mới tìm được vị trí vừa sức");
    }
    if (!tre) cau.push(daiHan(hoi, tien, cc));
    return cc.muc(ten, cau);
  }

  function giaDinh(chart, { cung, ten }) {
    const cc = canCu(), doc = docChinh(chart, cungTen(chart, cung));
    cc.chinh(doc);
    // Giữ lời luận gia đình, bỏ câu riêng cho nam/nữ. Việc mượn sao
    // đã ghi cạnh cung đối diện, không lặp lại một câu ở nhiều mục.
    const cau = doc.sao.flatMap(s => {
      const loi = root.LuanCung.chinhTinh(s.saoTen, cung).split(".")
        .map(y => y.trim()).filter(y => y && !/^Với (nam|nữ),/.test(y));
      // Hai lời cũ cho Nhật, Nguyệt nêu cả hai trường hợp sáng và tối.
      if (cung === "Phụ mẫu" && s.saoTen === "Thái Dương") {
        loi[1] = sang(s) > 0 ? "Thường được cha chỉ đường khi gặp việc khó" : "Có lúc cha bận rộn, hai bên ít dịp ngồi lại với nhau";
      }
      if (cung === "Phụ mẫu" && s.saoTen === "Thái âm") {
        loi[1] = sang(s) > 0 ? "Mẹ thường khéo thu xếp việc nhà và đỡ đần con" : "Mẹ hay phải lo nhiều việc, con có thể chủ động san sẻ";
      }
      if (cung === "Huynh đệ" && s.saoTen === "Thái Dương") {
        loi[1] = sang(s) > 0 ? "Thường đỡ đần nhau lúc cần" : "Dù ít gặp, đôi bên vẫn có thể chủ động hỏi han";
      }
      if (cung === "Huynh đệ" && s.saoTen === "Thái âm") {
        loi[1] = sang(s) > 0 ? "Có chuyện riêng thường dễ tâm sự với nhau" : "Dù ở xa nhau vẫn nên giữ liên lạc";
      }
      return loi;
    });
    if (doc.vuong) {
      const goiY = { "Huynh đệ": "Khi khó thu xếp gặp mặt, một cuộc gọi ngắn cũng giúp giữ liên lạc",
        "Phụ mẫu": "Có giai đoạn cần chủ động dành thời gian cho cha mẹ",
        "Phu thê": "Hai người có thể cần thời gian để quen nếp sống của nhau" };
      cau.push(goiY[cung]);
    }
    return cc.muc(ten, cau);
  }

  function tomTat(chart) {
    const m = cungTen(chart, "Mệnh"), sao = chinhTinh(m), h = chart.heaven;
    const cach = (root.CachCuc?.timCachCuc?.(chart) || []).filter((x) => x.cung === "Mệnh");
    const doc = docChinh(chart, m);
    const tre = new Date().getFullYear() - (chart.input?.year ?? chart.normalized?.lunar_year) < 16;
    const loi = LAM_CUNG.map(([cung, ten]) => ({ cung, ten, y: docCung(chart, cung) }));
    const muc = [vocDang(doc), tinhCach(chart, doc), congTai(chart, false, tre), congTai(chart, true, tre),
      ...loi.slice(1, 4).map(l => giaDinh(chart, l))];
    // Ý thêm về việc làm, tiền bạc, hôn nhân chỉ dành cho người lớn.
    ["", "Mệnh", !tre && "Quan lộc", !tre && "Tài bạch", "Phụ mẫu", "Huynh đệ", !tre && "Phu thê"].forEach((ten, i) => { muc[i].them = ten ? CT.yThem(chart, ten, 2, tre) : []; });
    return {
      tre, dang: muc[0].ngan, tinh: muc[1].ngan, hopViec: NGHE[docChinh(chart, cungTen(chart, "Quan lộc")).sao[0].saoTen][tre ? 5 : 0],
      mucThem: CT.mucThem(chart, tre), chang: CT.chang(chart),
      menhChi: m.branch_name, sao: sao.map(tenSao), saoText: sao.map(tenSao).join(", ") || "không có sao chính", thanCu: h.than_cu, cuc: h.cuc, truGio: h.hour_can_chi, thuanLy: h.am_duong_menh,
      loi, muc, ngan: muc[0].ngan + " · " + muc[1].ngan,
      cach: cach.map((x) => x.ten), canCuCach: cach.map(x => x.vi).join(" · "),
    };
  }

  /* ---------- Chấm điểm theo mốc đời ---------- */
  const SU_KIEN = {
    cuoi: ["Cưới, kết hôn", "Phu thê"], con: ["Sinh con", "Tử tức"], viec: ["Đổi việc, thăng chức", "Quan lộc"], tien: ["Được hoặc mất khoản tiền lớn", "Tài bạch"],
    nha: ["Mua nhà, chuyển nhà", "Điền trạch"], tang: ["Cha hoặc mẹ mất", "Phụ mẫu"], anhem: ["Anh chị em có việc lớn", "Huynh đệ"], benh: ["Ốm nặng, mổ", "Tật ách"], xa: ["Đi xa, ra nước ngoài", "Thiên di"],
  };
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"], CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const md = (n, m) => ((n % m) + m) % m;
  // 0: không chạm, 1: cung tam hợp hoặc xung chiếu, 2: đúng cung.
  const cham = (a, b) => (a === b ? 2 : [4, 6, 8].includes(md(a - b, 12)) ? 1 : 0);
  function chamSuKien(chart, ds) {
    const sinh = chart.normalized.chart_lunar_year, method = chart.input?.tu_hoa_method || "nam_phai_viet", M = root.LaSoMoRong;
    let diem = 0, toiDa = 0;
    const chiTiet = (ds || []).filter((e) => SU_KIEN[e.loai] && Number(e.nam) > sinh).map((e) => {
      const nam = Number(e.nam), [ten, cungTen] = SU_KIEN[e.loai], p = cungTen ? chart.palaces.find((x) => thuong(x.palace_name) === thuong(cungTen)) : null;
      if (!p) return null;
      const tuoi = nam - sinh + 1, chiNam = CHI[md(nam - 4, 12)];
      const dh = chart.palaces.find((x) => tuoi >= x.major_limit && tuoi <= x.major_limit + 9), th = chart.palaces.find((x) => x.minor_limit === chiNam), tt = chart.palaces.find((x) => x.branch_name === chiNam);
      const hoa = M?.saoHoa ? M.saoHoa(md(nam - 4, 10), method).map((id, i) => ({ hoa: ["Lộc", "Quyền", "Khoa", "Kỵ"][i], o: p.stars.find((s) => s.saoID === id) })).filter((x) => x.o) : [];
      const phan = [["đại hạn", dh], ["tiểu hạn", th], ["lưu Thái Tuế", tt]].map(([t, q]) => ({ t, d: q ? cham(q.branch_id, p.branch_id) : 0 }));
      const d = phan.reduce((a, x) => a + x.d, 0) + Math.min(2, hoa.length);
      diem += d; toiDa += 8;
      const loi = [...phan.filter((x) => x.d).map((x) => `${x.t} ${x.d === 2 ? "vào đúng cung" : "chiếu tới cung"} ${cungTen}`), ...hoa.map((x) => `Hóa ${x.hoa} năm ${CAN[md(nam - 4, 10)]} ${chiNam} rơi vào cung`)];
      return { loai: e.loai, ten, nam, cung: cungTen, diem: d, loi: loi.length ? loi.join("; ") : `năm này hạn không chạm cung ${cungTen}` };
    }).filter(Boolean);
    return { diem, toiDa, chiTiet };
  }

  // Lập lần lượt; lap là hàm gọi bộ máy: (đầu vào) → Promise lá số.
  async function soGio(lap, dau, suKien = []) {
    const ds = [];
    for (const g of GIO) {
      const chart = await lap({ ...dau, name: "", hour: g.gio, minute: g.phut });
      ds.push({ ...g, ...tomTat(chart), ...(suKien.length ? { cham: chamSuKien(chart, suKien) } : {}) });
    }
    return ds.map((x, i) => ({ ...x, nhanRa: CT.nhanRa(ds, i) }));
  }

  const api = { VERSION, GIO, SU_KIEN, tomTat, docCung, soGio, chamSuKien };
  root.GioSinh = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  /* ---------- Giao diện ---------- */
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  let lan = 0;
  let tuSua = false; // người dùng đã tự chọn ngày hoặc giới tính ở tab này
  function layTuForm() {
    if ($("birthDate")?.value) $("gsNgay").value = $("birthDate").value;
    if ($("gender")) $("gsGioi").value = $("gender").value;
    root.GioCu?.capNhat?.();
  }
  function bangNhanh(ds) {
    return `<div class="card gs-bang" tabindex="0" role="region" aria-label="Bảng so nhanh các giờ"><table><thead><tr><th>Giờ</th><th>Vóc dáng</th><th>Tính nết</th><th>Sao ở Mệnh</th><th>${ds[0].tre ? "Con có thể thích" : "Hợp việc"}</th></tr></thead><tbody>${ds.map((x) =>
      `<tr><th scope="row"><button type="button" data-mo="${GIO.findIndex((g) => g.ten === x.ten)}">${esc(x.ten)}</button></th><td>${esc(x.dang)}</td><td>${esc(chuDau(x.tinh))}</td><td>${esc(x.saoText)}</td><td>${esc(chuDau(x.hopViec))}</td></tr>`).join("")}</tbody></table></div>`;
  }
  function moGio(i) {
    const o = $("gsGio" + i);
    if (!o) return;
    o.open = true;
    o.scrollIntoView({ block: "start" });
    o.querySelector("summary").focus({ preventScroll: true });
  }
  function the(x) {
    const i = GIO.findIndex((g) => g.ten === x.ten), c = x.cham;
    const diem = c ? ` <em class="gs-diem">khớp mốc đời ${c.diem}/${c.toiDa}</em>` : "";
    const ghi = (y) => `<small>Dựa vào: ${esc(y)}</small>`;
    const moc = c?.chiTiet.length ? `<dt>Mốc đời</dt><dd><ul>${c.chiTiet.map((m) => `<li><b>${esc(m.ten)} (${m.nam})</b>: ${esc(m.loi)}.</li>`).join("")}</ul>${ghi([...new Set(c.chiTiet.map(m => m.cung))].join(", ") + " · đại hạn, tiểu hạn, lưu Thái Tuế và Tứ Hóa từng năm")}</dd>` : "";
    const mucHtml = (l) => `<dt>${esc(l.ten)}</dt><dd>${esc(l.y)}${l.them.length ? `<ul>${l.them.map((t) => `<li><b>${esc(t.nhan)}:</b> ${esc(t.y)}</li>`).join("")}</ul>` : ""}${ghi(l.duaVao + (l.them.length ? " · ý thêm: " + l.them.map((t) => t.duaVao).join(", ") : ""))}</dd>`;
    const nr = x.nhanRa, nhan = `<div class="gs-nhan"><b>Cách nhận ra giờ này</b><ul>${nr.khac.map((k) => `<li>Khác giờ ${esc(k.ten)}: ${esc(k.y.join("; "))}.</li>`).join("")}</ul>${nr.hoi.length ? `<b>Hỏi người nhà</b><ul>${nr.hoi.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}</div>`;
    const doi = `<details class="gs-chang"><summary>Các chặng đời, mỗi chặng 10 năm</summary><ul>${x.chang.map((c) => `<li${c.luc === "nay" ? ' class="gs-nay"' : ""}><b>${c.tu}–${c.den} tuổi (${c.namTu}–${c.namDen})${c.luc === "nay" ? " · hiện nay" : ""}</b>: ${esc(c.y)}${ghi(c.duaVao)}</li>`).join("")}</ul></details>`;
    return `<details class="card gs-o" id="gsGio${i}"><summary><b>Giờ ${esc(x.ten)}</b> <span>${esc(x.khung)}</span>${diem}<small class="gs-ngan">${esc(x.ngan)}</small><small>Mệnh ở ${esc(x.menhChi)}: ${esc(x.saoText)} · Thân cư ${esc(x.thanCu)} · ${esc(x.cuc)} · trụ giờ ${esc(x.truGio)}</small></summary>
      ${nhan}<dl>${[...x.muc, ...x.mucThem].map(mucHtml).join("")}${x.cach.length ? `<dt>Cách cục ở Mệnh</dt><dd>${esc(x.cach.join(", "))}${ghi(x.canCuCach)}</dd>` : ""}${moc}</dl>${doi}
      <button type="button" class="primary-button" data-gio="${i}">Lập lá số giờ này</button></details>`;
  }
  async function chay(e) {
    e?.preventDefault();
    const kq = $("gsKetQua"), k = /^(\d{4})-(\d{2})-(\d{2})$/.exec($("gsNgay").value);
    if (!k) { kq.innerHTML = '<p class="lich-note">Chọn ngày sinh trước.</p>'; return; }
    const may = root.TuviHopHonHost;
    if (!may) return;
    const ma = ++lan;
    kq.innerHTML = '<p class="lich-note">Đang lập 13 lá số…</p>';
    try {
      const suKien = docSuKien();
      const ds = await soGio(may.lap, { gender: Number($("gsGioi").value), day: Number(k[3]), month: Number(k[2]), year: Number(k[1]), annual_year: Number($("annualYear")?.value) || new Date().getFullYear(), tu_hoa_method: $("tuHoaMethod")?.value || "nam_phai_viet" }, suKien);
      if (ma !== lan) return;
      const xep = suKien.length ? [...ds].sort((a, b) => b.cham.diem - a.cham.diem) : ds;
      const dau = suKien.length ? `<p class="lich-note">Đã xếp theo số điểm khớp ${suKien.length} mốc đời. Cách chấm: năm có việc, đại hạn, tiểu hạn, lưu Thái Tuế vào đúng cung ứng với việc được 2 điểm, chiếu từ cung tam hợp hoặc xung được 1 điểm; Tứ Hóa của can năm rơi vào cung được thêm tối đa 2 điểm. Các phái định giờ khác nhau, nên coi đây là gợi ý; càng nhiều mốc thì càng đáng tin.</p>` : "";
      kq.innerHTML = dau + bangNhanh(xep) + xep.map(the).join("");
    } catch (err) { if (ma === lan) kq.innerHTML = `<p class="lich-note">Không lập được: ${esc(thuongDau(err.message))}</p>`; }
  }
  function docSuKien() {
    return [...document.querySelectorAll(".gs-moc")].map((r) => ({ loai: r.querySelector("select").value, nam: Number(r.querySelector("input").value) })).filter((e) => e.loai && e.nam >= 1600 && e.nam <= 2600);
  }
  function themMoc() {
    const o = $("gsMocDs");
    if (!o || o.children.length >= 8) return;
    const r = document.createElement("div");
    r.className = "gs-moc";
    r.innerHTML = `<select aria-label="Loại việc"><option value="">Chọn việc</option>${Object.entries(SU_KIEN).map(([k, [t]]) => `<option value="${k}">${esc(t)}</option>`).join("")}</select><input type="number" inputmode="numeric" min="1600" max="2600" placeholder="Năm" aria-label="Năm xảy ra"><button type="button" class="gs-bo" aria-label="Bỏ mốc này">×</button>`;
    o.append(r);
  }
  function lapGio(i) {
    const g = GIO[i];
    if (!g || !$("birthDate")) return;
    $("birthDate").value = $("gsNgay").value; $("gender").value = $("gsGioi").value;
    $("birthHour").value = String(g.gio); $("birthMinute").value = String(g.phut);
    root.GioCu?.laGioNay?.($("birthDate").value, g.gio, g.phut);
    root.NhapAm?.capNhat?.();
    document.querySelector('.tab-button[data-tab="chart"]')?.click();
    $("generateButton")?.click();
  }
  function init() {
    const form = $("gioSinhForm");
    if (!form || form.dataset.daGan) return;
    form.dataset.daGan = "1";
    layTuForm();
    form.addEventListener("submit", chay);
    $("gsLay").addEventListener("click", () => { tuSua = false; layTuForm(); });
    ["gsNgay", "gsGioi"].forEach((id) => $(id).addEventListener("input", () => { tuSua = true; }));
    document.querySelector('.tab-button[data-tab="giosinh"]')?.addEventListener("click", () => { if (!tuSua) layTuForm(); });
    $("gsThemMoc")?.addEventListener("click", themMoc);
    $("gsMocDs")?.addEventListener("click", (e) => { if (e.target.closest(".gs-bo")) e.target.closest(".gs-moc").remove(); });
    if ($("gsMocDs") && !$("gsMocDs").children.length) themMoc();
    $("gsKetQua").addEventListener("click", (e) => { const b = e.target.closest("[data-gio]"); if (b) { lapGio(Number(b.dataset.gio)); return; } const m = e.target.closest("[data-mo]"); if (m) moGio(Number(m.dataset.mo)); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(typeof window !== "undefined" ? window : globalThis);
