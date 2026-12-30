/* Cách cục Tử Vi: dò trên vị trí sao thật của lá số (đồng cung, tam phương tứ chính, giáp cung).
 * Mỗi cách nêu rõ vì sao có (sao nào ở cung nào) và điều gì làm nó yếu đi, để người xem tự kiểm tra lại.
 * Chỉ đọc lá số, không an sao. Lời giải tóm tắt theo sách phổ thông, để tham khảo. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const CHI = ["", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const [TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const mod = (n) => ((n - 1) % 12 + 12) % 12 + 1;
  const NHI_HOP = { 1: 2, 2: 1, 3: 12, 12: 3, 4: 11, 11: 4, 5: 10, 10: 5, 6: 9, 9: 6, 7: 8, 8: 7 };
  const key = (s) => String(s || "").normalize("NFC").toLowerCase();

  // Khung nhìn từ một cung: hỏi nhanh sao nào ở đâu.
  function khung(chart, goc) {
    const cung = new Map(chart.palaces.map((p) => [p.branch_id, p]));
    const cho = new Map(), sang = new Map();
    for (const p of chart.palaces) for (const s of p.stars) { const k = key(s.saoTen); (cho.get(k) || cho.set(k, []).get(k)).push(p.branch_id); if (s.saoDacTinh) sang.set(k, s.saoDacTinh); }
    const o = (sao) => cho.get(key(sao))?.[0] || 0;
    const tp = [goc, mod(goc + 4), mod(goc + 8), mod(goc + 6)];
    const giapTai = (a, b, tam) => {
      const x = mod(tam - 1), y = mod(tam + 1);
      return tam && ((o(a) === x && o(b) === y) || (o(a) === y && o(b) === x));
    };
    return {
      goc, tp, o,
      laMenh: key(cung.get(goc)?.palace_name) === "mệnh",
      than: chart.palaces.find(p => p.is_body)?.branch_id,
      can: chart.heaven?.year_can_chi?.split(" ")[0],
      viTri: (ten) => chart.palaces.find(p => key(p.palace_name) === key(ten))?.branch_id,
      doi: mod(goc + 6), giapTai,
      tai: (...ds) => ds.includes(goc),
      chieu: (s) => o(s) !== goc && tp.includes(o(s)),
      thuDu: (...ds) => ds.every(s => o(s) === goc) && ds,
      hoiDu: (...ds) => ds.every(s => tp.includes(o(s))) && ds,
      mieuVuong: (s) => ["M", "V"].includes(sang.get(key(s))),
      thu: (sao) => (cho.get(key(sao)) || []).includes(goc),
      hoi: (sao) => (cho.get(key(sao)) || []).some((b) => tp.includes(b)),
      cung: (a, b) => o(a) > 0 && o(a) === o(b),
      giap: (a, b) => giapTai(a, b, goc),
      sang: (sao) => ["M", "V", "Đ"].includes(sang.get(key(sao))),
      ham: (sao) => sang.get(key(sao)) === "H",
      khong: (b) => { const p = cung.get(b); return [p?.has_tuan ? "Tuần" : "", p?.has_triet ? "Triệt" : ""].filter(Boolean); },
      cungO: (b) => cung.get(b),
      noi: (ds) => ds.filter((s) => o(s)).map((s) => `${s} ở ${CHI[o(s)]}`).join(", "),
      chinh: (cung.get(goc)?.stars || []).filter((s) => s.nature === "main").map((s) => s.saoTen),
    };
  }

  const LOC = ["Hóa lộc", "Lộc tồn"];
  const coLoc = (k) => LOC.filter((s) => k.hoi(s));
  const deu = (k, ds) => ds.every((s) => k.hoi(s));

  /* [mã, tên, loại (tot, xau, tuy), nghĩa, hàm dò (trả về chuỗi lý do, hoặc rỗng nếu không có)] */
  const CACH = [
    ["tu-phu-vu-tuong", "Tử Phủ Vũ Tướng", "tot", "Khả năng tổ chức, quản lý, giữ của. Hợp làm ở nơi có hệ thống và đi lên bằng uy tín.", (k) => deu(k, ["Tử vi", "Thiên phủ", "Vũ khúc", "Thiên tướng"]) && k.noi(["Tử vi", "Thiên phủ", "Vũ khúc", "Thiên tướng"])],
    ["sat-pha-tham", "Sát Phá Tham", "tuy", "Đời nhiều thay đổi, thích thử thách, làm nên nhờ dám làm. Cần kỷ luật và tiền dự phòng.", (k) => ["Thất sát", "Phá quân", "Tham lang"].some((s) => k.thu(s)) && k.noi(["Thất sát", "Phá quân", "Tham lang"])],
    ["co-nguyet-dong-luong", "Cơ Nguyệt Đồng Lương", "tot", "Cẩn thận, có chuyên môn, hợp việc ổn định như công vụ, dạy học, y tế, văn phòng.", (k) => deu(k, ["Thiên cơ", "Thái âm", "Thiên đồng", "Thiên lương"]) && k.noi(["Thiên cơ", "Thái âm", "Thiên đồng", "Thiên lương"])],
    ["cu-nhat", "Cự Nhật", "tot", "Ăn nói có sức nặng, có tiếng nhờ lời nói và sự thẳng thắn. Hợp dạy học, luật, truyền thông.", (k) => ["Cự môn", "Thái Dương"].some((s) => k.thu(s)) && deu(k, ["Cự môn", "Thái Dương"]) && !k.ham("Thái Dương") && k.noi(["Cự môn", "Thái Dương"])],
    ["nhat-nguyet-sang", "Nhật Nguyệt cùng sáng", "tot", "Mặt trời, mặt trăng đều sáng chiếu về: thông minh, có tiếng, trước sau có người giúp.", (k) => k.o("Thái Dương") !== k.o("Thái âm") && deu(k, ["Thái Dương", "Thái âm"]) && k.sang("Thái Dương") && k.sang("Thái âm") && k.noi(["Thái Dương", "Thái âm"])],
    ["nhat-nguyet-toi", "Nhật Nguyệt cùng tối", "xau", "Hai nguồn sáng đều yếu: phải tự lực nhiều, thành công thường đến muộn hoặc khi đi xa.", (k) => deu(k, ["Thái Dương", "Thái âm"]) && k.ham("Thái Dương") && k.ham("Thái âm") && k.noi(["Thái Dương", "Thái âm"])],
    ["nhat-chieu-loi-mon", "Nhật chiếu Lôi môn", "tot", "Mặt trời mọc ở cung Mão: nhiệt tình, ngay thẳng, có tiếng, sớm được chú ý.", (k) => k.goc === MAO && k.thu("Thái Dương") && "Thái Dương ở Mão"],
    ["nhat-le-trung-thien", "Nhật lệ trung thiên", "tot", "Mặt trời giữa trưa ở cung Ngọ: rực rỡ, rộng rãi, hợp việc trước đám đông; tránh ôm đồm.", (k) => k.goc === NGO && k.thu("Thái Dương") && "Thái Dương ở Ngọ"],
    ["nguyet-lang-thien-mon", "Nguyệt lãng Thiên môn", "tot", "Trăng sáng ở cung Hợi: tinh tế, có của để dành, hợp nhà đất, văn hóa.", (k) => k.goc === HOI && k.thu("Thái âm") && "Thái âm ở Hợi"],
    ["nguyet-sinh-thuong-hai", "Nguyệt sinh Thương hải", "tot", "Trăng lên mặt biển ở cung Tý: dịu dàng, sáng suốt, dễ được giúp.", (k) => k.goc === TY && k.thu("Thái âm") && k.noi(["Thái âm", "Thiên đồng"])],
    ["thach-trung-an-ngoc", "Thạch trung ẩn ngọc", "tot", "Ngọc giấu trong đá: tài năng lộ ra sau khi rèn giũa; ăn nói, phân tích là vốn quý.", (k) => [TY, NGO].includes(k.goc) && k.thu("Cự môn") && ["Hóa lộc", "Hóa quyền", "Hóa khoa"].some((s) => k.hoi(s)) && `Cự môn ở ${CHI[k.goc]}, hội ${["Hóa lộc", "Hóa quyền", "Hóa khoa"].filter((s) => k.hoi(s)).join(", ")}`],
    ["co-luong", "Cơ Lương đồng cung", "tot", "Vừa mưu trí vừa nhân hậu, giỏi bày kế và khuyên giải.", (k) => k.thu("Thiên cơ") && k.thu("Thiên lương") && `Thiên cơ, Thiên lương cùng ở ${CHI[k.goc]}`],
    ["co-cu-mao", "Cơ Cự ở Mão", "tot", "Thông minh, chuyên môn sâu, nói có lý; thành công nhờ kiến thức.", (k) => k.goc === MAO && k.thu("Thiên cơ") && k.thu("Cự môn") && "Thiên cơ, Cự môn cùng ở Mão"],
    ["tham-vu", "Tham Vũ đồng hành", "tot", "Trước vất vả, sau 30 tuổi khá dần; hợp kinh doanh, biết nắm cơ hội.", (k) => ((k.thu("Vũ khúc") && k.thu("Tham lang")) || (["Vũ khúc", "Tham lang"].some((s) => k.thu(s)) && mod(k.o("Vũ khúc") + 6) === k.o("Tham lang"))) && k.noi(["Vũ khúc", "Tham lang"])],
    ["hoa-tham", "Hỏa Tham, Linh Tham", "tuy", "Có lúc phát rất nhanh. Phát rồi phải cất bớt, vì đến nhanh thì đi cũng nhanh.", (k) => k.thu("Tham lang") && ["Hỏa tinh", "Linh tinh"].some((s) => k.hoi(s)) && k.noi(["Tham lang", ...["Hỏa tinh", "Linh tinh"].filter((s) => k.hoi(s))])],
    ["that-sat-trieu-dau", "Thất Sát triều đẩu", "tot", "Gan dạ, có uy, tự gây dựng được vị trí sau thử thách.", (k) => [TY, NGO, DAN, THAN].includes(k.goc) && k.thu("Thất sát") && `Thất sát ở ${CHI[k.goc]}`],
    ["phu-tuong-trieu-vien", "Phủ Tướng triều viên", "tot", "Kho và ấn cùng chầu về: có người giúp, cuộc sống ổn định, công việc có chỗ đứng.", (k) => !k.thu("Thiên phủ") && !k.thu("Thiên tướng") && [mod(k.goc + 4), mod(k.goc + 8)].includes(k.o("Thiên phủ")) && [mod(k.goc + 4), mod(k.goc + 8)].includes(k.o("Thiên tướng")) && k.noi(["Thiên phủ", "Thiên tướng"])],
    ["anh-tinh", "Anh tinh nhập miếu", "tot", "Phá quân ở chỗ mạnh nhất: dám đổi mới, thắng nhờ bản lĩnh.", (k) => [TY, NGO].includes(k.goc) && k.thu("Phá quân") && `Phá quân ở ${CHI[k.goc]}`],
    ["hung-tu", "Hùng tú triều nguyên", "tot", "Liêm trinh ở chỗ đẹp, không gặp sao thử thách: có phép tắc, được trọng dụng.", (k) => [DAN, THAN, SUU, MUI].includes(k.goc) && k.thu("Liêm trinh") && !["Kình dương", "Đà la", "Hỏa tinh", "Linh tinh", "Địa không", "Địa kiếp", "Hóa kỵ"].some((s) => k.hoi(s)) && `Liêm trinh ở ${CHI[k.goc]}, tam phương không có Lục sát, Hóa kỵ`],
    ["tho-tinh", "Thọ tinh nhập miếu", "tot", "Thiên lương ở Ngọ: uy tín, ngay thẳng, hay gặp may lúc khó.", (k) => k.goc === NGO && k.thu("Thiên lương") && "Thiên lương ở Ngọ"],
    ["duong-luong-xuong-loc", "Dương Lương Xương Lộc", "tot", "Bộ sao học hành, thi cử, nghiên cứu: học tốt, có bằng cấp, có tiếng.", (k) => deu(k, ["Thái Dương", "Thiên lương", "Văn xương"]) && coLoc(k).length > 0 && k.noi(["Thái Dương", "Thiên lương", "Văn xương", ...coLoc(k)])],
    ["quan-than", "Quân thần khánh hội", "tot", "Sao vua có đủ người giúp: làm lãnh đạo được việc, nói có người theo.", (k) => { const co = [["Tả phù", "Hữu bật"], ["Thiên khôi", "Thiên việt"], ["Văn xương", "Văn Khúc"]].filter((c) => deu(k, c)); return k.thu("Tử vi") && co.length >= 2 && `Tử vi thủ, hội đủ ${co.map((c) => c.join(" ")).join("; ")}`; }],
    ["co-quan", "Tử vi thiếu người giúp", "xau", "Có chí lớn mà ít người phò tá: nên chủ động tìm cộng sự, tránh tự làm hết.", (k) => k.thu("Tử vi") && !["Tả phù", "Hữu bật", "Thiên khôi", "Thiên việt"].some((s) => k.hoi(s)) && "Tử vi thủ, tam phương không có Tả phù, Hữu bật, Thiên khôi, Thiên việt"],
    ["loc-ma", "Lộc Mã giao trì", "tot", "Lộc đi cùng ngựa: càng đi càng có, hợp buôn bán, làm ăn xa.", (k) => { const l = coLoc(k), m = k.o("Thiên mã"); return k.hoi("Thiên mã") && l.length > 0 && !k.khong(m).length && k.noi([...l, "Thiên mã"]); }],
    ["ma-gap-khong", "Thiên mã gặp Tuần, Triệt", "xau", "Ngựa vướng chân: việc đi lại, chuyển đổi hay trễ hoặc phải làm lại. Nên chuẩn bị sớm.", (k) => k.hoi("Thiên mã") && k.khong(k.o("Thiên mã")).length > 0 && `Thiên mã ở ${CHI[k.o("Thiên mã")]} gặp ${k.khong(k.o("Thiên mã")).join(", ")}`],
    ["song-loc", "Song Lộc hội chiếu", "tot", "Hai nguồn lộc cùng về: có duyên với tiền bạc, dễ tích lũy.", (k) => deu(k, LOC) && k.noi(LOC)],
    ["loc-am-loc", "Minh Lộc ám Lộc", "tot", "Một Lộc ở ngay cung, một Lộc ở cung nhị hợp: có người hoặc nguồn tiền giúp ngầm.", (k) => ((k.thu("Hóa lộc") && k.o("Lộc tồn") === NHI_HOP[k.goc]) || (k.thu("Lộc tồn") && k.o("Hóa lộc") === NHI_HOP[k.goc])) && k.noi(LOC)],
    ["tam-hoa", "Tam Hóa hội", "tot", "Hóa lộc, Hóa quyền, Hóa khoa cùng chiếu: có lộc, có quyền, có tiếng; nhiều cơ hội phát triển.", (k) => deu(k, ["Hóa lộc", "Hóa quyền", "Hóa khoa"]) && k.noi(["Hóa lộc", "Hóa quyền", "Hóa khoa"])],
    ["ta-huu", "Tả Hữu", "tot", "Có người giúp hai bên, làm việc nhóm hiệu quả.", (k) => (deu(k, ["Tả phù", "Hữu bật"]) || k.giap("Tả phù", "Hữu bật")) && `${k.noi(["Tả phù", "Hữu bật"])}${k.giap("Tả phù", "Hữu bật") ? " (giáp hai bên)" : ""}`],
    ["khoi-viet", "Khôi Việt", "tot", "Quý nhân nâng đỡ, dễ được chọn, được đề bạt.", (k) => (deu(k, ["Thiên khôi", "Thiên việt"]) || k.giap("Thiên khôi", "Thiên việt")) && `${k.noi(["Thiên khôi", "Thiên việt"])}${k.giap("Thiên khôi", "Thiên việt") ? " (giáp hai bên)" : ""}`],
    ["xuong-khuc", "Xương Khúc", "tot", "Ham học, khéo diễn đạt, có năng khiếu văn chương, nghệ thuật.", (k) => (deu(k, ["Văn xương", "Văn Khúc"]) || k.giap("Văn xương", "Văn Khúc")) && `${k.noi(["Văn xương", "Văn Khúc"])}${k.giap("Văn xương", "Văn Khúc") ? " (giáp hai bên)" : ""}`],
    ["tu-phu-giap", "Tử Phủ giáp cung", "tot", "Hai sao lớn đứng kề hai bên: được người trên che chở.", (k) => k.giap("Tử vi", "Thiên phủ") && k.noi(["Tử vi", "Thiên phủ"])],
    ["nhat-nguyet-giap", "Nhật Nguyệt giáp cung", "tot", "Mặt trời, mặt trăng kề hai bên: được nâng đỡ, dễ có tiếng.", (k) => k.giap("Thái Dương", "Thái âm") && k.noi(["Thái Dương", "Thái âm"])],
    ["tu-linh", "Tứ Linh", "tot", "Long trì, Phượng các, Bạch hổ, Hoa cái cùng hội: có danh, được trọng.", (k) => deu(k, ["Long trì", "Phượng các", "Bạch hổ", "Hoa cái"]) && k.noi(["Long trì", "Phượng các", "Bạch hổ", "Hoa cái"])],
    ["dao-hong-hy", "Đào Hồng Hỷ", "tuy", "Có duyên, vui vẻ, dễ có tin vui; hợp nghề giao tiếp. Nên giữ giới hạn rõ trong tình cảm.", (k) => { const c = ["Đào hoa", "Hồng loan", "Thiên hỷ"].filter((s) => k.hoi(s)); return c.length >= 2 && c.some((s) => k.thu(s)) && k.noi(c); }],
    ["kinh-mieu", "Kình dương nhập miếu", "tuy", "Có uy, dám đương đầu, hợp nghề cần quyết đoán. Cần giữ bình tĩnh.", (k) => [THIN, TUAT, SUU, MUI].includes(k.goc) && k.thu("Kình dương") && `Kình dương ở ${CHI[k.goc]}`],
    ["ma-dau-doi-kiem", "Mã đầu đới kiếm", "tuy", "Kiếm treo cổ ngựa ở cung Ngọ: gian nan mà lập công, hợp việc xông pha, đi xa.", (k) => k.goc === NGO && k.thu("Kình dương") && ["Thiên đồng", "Thái âm", "Tham lang"].some((s) => k.thu(s)) && "Kình dương ở Ngọ"],
    ["tai-am-giap-an", "Tài Ấm giáp Ấn", "tot", "Thiên tướng được Hóa lộc và Thiên lương kề hai bên: có người bảo trợ, giấy tờ, tiền bạc thuận.", (k) => k.thu("Thiên tướng") && k.cung("Cự môn", "Hóa lộc") && k.noi(["Thiên tướng", "Cự môn", "Hóa lộc", "Thiên lương"])],
    ["hinh-ky-giap-an", "Hình Kỵ giáp Ấn", "xau", "Thiên tướng bị Hóa kỵ và Thiên lương kẹp hai bên: dễ mệt vì giấy tờ, vì gánh việc cho người khác.", (k) => k.thu("Thiên tướng") && k.cung("Cự môn", "Hóa kỵ") && k.noi(["Thiên tướng", "Cự môn", "Hóa kỵ", "Thiên lương"])],
    ["hinh-tu-giap-an", "Hình tù giáp Ấn", "xau", "Liêm trinh, Thiên tướng gặp Kình dương: phải rất rõ ràng về giấy tờ, luật lệ.", (k) => k.thu("Liêm trinh") && k.thu("Thiên tướng") && k.thu("Kình dương") && `Liêm trinh, Thiên tướng, Kình dương cùng ở ${CHI[k.goc]}`],
    ["kinh-da-giap-ky", "Kình Đà giáp Kỵ", "xau", "Hóa kỵ bị kẹp giữa Kình dương và Đà la: việc hay bị bó, nên đi chậm và chắc.", (k) => k.thu("Hóa kỵ") && k.giap("Kình dương", "Đà la") && k.noi(["Kình dương", "Đà la", "Hóa kỵ"])],
    ["hoa-linh-giap", "Hỏa Linh giáp cung", "xau", "Hai sao nóng kề hai bên: hoàn cảnh dễ thúc ép; tránh quyết vội.", (k) => k.giap("Hỏa tinh", "Linh tinh") && k.noi(["Hỏa tinh", "Linh tinh"])],
    ["khong-kiep-giap", "Không Kiếp giáp cung", "xau", "Hai sao hao hụt kề hai bên: kế hoạch dễ gián đoạn; nên có phương án thay thế.", (k) => k.giap("Địa không", "Địa kiếp") && k.noi(["Địa không", "Địa kiếp"])],
    ["khong-kiep-ty-hoi", "Không Kiếp ở Tỵ, Hợi", "tuy", "Lên rất nhanh nhưng khó giữ: có thành quả thì nên dừng để củng cố.", (k) => [TI, HOI].includes(k.goc) && k.thu("Địa không") && k.thu("Địa kiếp") && `Địa không, Địa kiếp cùng ở ${CHI[k.goc]}`],
    ["loc-gap-khong-kiep", "Lộc gặp Không Kiếp", "xau", "Tiền vào rồi dễ hao: nên tách riêng khoản để dành, tránh mạo hiểm.", (k) => { const c = LOC.filter((l) => k.hoi(l) && ["Địa không", "Địa kiếp"].some((s) => k.cung(l, s))); return c.length > 0 && k.noi([...c, ...["Địa không", "Địa kiếp"].filter((s) => c.some((l) => k.cung(l, s)))]); }],
    ["linh-xuong-da-vu", "Linh Xương Đà Vũ", "xau", "Bốn sao dễ gây bế tắc cùng hội: khi gặp vận khó nên tránh vay lớn và quyết định một mình.", (k) => deu(k, ["Linh tinh", "Văn xương", "Đà la", "Vũ khúc"]) && k.noi(["Linh tinh", "Văn xương", "Đà la", "Vũ khúc"])],
    ["cu-hoa-kinh", "Cự Hỏa Kình", "xau", "Lời nói nóng dễ sinh chuyện: tránh tranh cãi lúc giận, nên có người nhắc nhở.", (k) => deu(k, ["Cự môn", "Hỏa tinh", "Kình dương"]) && k.noi(["Cự môn", "Hỏa tinh", "Kình dương"])],
    ["phiem-thuy", "Tham lang gặp nước", "tuy", "Tham lang ở Tý, Hợi cùng sao tình cảm: nhiều duyên, thích vui; cần chọn lọc quan hệ.", (k) => [TY, HOI].includes(k.goc) && k.thu("Tham lang") && ["Kình dương", "Đà la", "Đào hoa", "Hồng loan", "Thiên riêu"].some((s) => k.thu(s)) && k.noi(["Tham lang", ...["Kình dương", "Đà la", "Đào hoa", "Hồng loan", "Thiên riêu"].filter((s) => k.thu(s))])],
    ["khoc-hu-ty-ngo", "Khốc Hư ở Tý, Ngọ", "tuy", "Trước khó sau có tiếng: nói có người nghe, càng về sau càng vững.", (k) => [TY, NGO].includes(k.goc) && k.thu("Thiên khốc") && k.thu("Thiên hư") && `Thiên khốc, Thiên hư cùng ở ${CHI[k.goc]}`],
    ["vo-chinh-dieu", "Vô chính diệu", "tuy", "Cung không có chính tinh, mượn sao đối cung: linh hoạt, dễ chịu ảnh hưởng môi trường.", (k) => k.chinh.length === 0 && `Đối cung ${CHI[mod(k.goc + 6)]} có ${(k.cungO(mod(k.goc + 6))?.stars || []).filter((s) => s.nature === "main").map((s) => s.saoTen).join(", ") || "cũng không có chính tinh"}`],
    ["hu-khong-sang", "Nhật Nguyệt chiếu hư không", "tot", "Cung trống lại được mặt trời, mặt trăng sáng chiếu: thông minh, càng ra ngoài càng khá.", (k) => k.chinh.length === 0 && deu(k, ["Thái Dương", "Thái âm"]) && k.sang("Thái Dương") && k.sang("Thái âm") && k.noi(["Thái Dương", "Thái âm"])],
    ["tam-khong", "Vô chính diệu gặp Không", "tuy", "Cung trống gặp thêm sao Không lại thành nhẹ nhàng, ứng biến giỏi; công danh lên xuống nhanh.", (k) => { const c = [...k.khong(k.goc), ...["Địa không", "Thiên không"].filter((s) => k.hoi(s))]; return k.chinh.length === 0 && c.length >= 2 && `Có ${c.join(", ")}`; }],
  ];

  // Các điều kiện bổ sung chỉ dùng dữ liệu sao gốc. Danh mục tra cứu được tải riêng.
  const SO_CACH_GOC = CACH.length;
  const TA = ["Tả phù", "Hữu bật"], VAN = ["Văn xương", "Văn Khúc"], KHOI = ["Thiên khôi", "Thiên việt"];
  const PHU = ["Tử vi", "Thiên phủ"], NHAT_NGUYET = ["Thái Dương", "Thái âm"], MA = "Thiên mã";
  const NHOM_DONG = ["Thái âm", "Thiên đồng"];
  const KINH = ["Kình dương", "Đà la"], LUA = ["Hỏa tinh", "Linh tinh"], KHONG = ["Địa không", "Địa kiếp"];
  const SAT = [...KINH, ...LUA, ...KHONG], HOA = ["Hóa lộc", "Hóa quyền", "Hóa khoa"];
  const CAT = ["Lộc tồn", ...HOA, ...TA, ...VAN, ...KHOI];
  const kem = (chinh, phu) => phu.length && [...chinh, ...phu];
  function giapHoa(k) {
    const haiBen = HOA.filter(s => [mod(k.goc - 1), mod(k.goc + 1)].includes(k.o(s)));
    return new Set(haiBen.map(k.o)).size === 2 && haiBen;
  }

  // Mặc định chỉ xét Mệnh. Các cách xét được cả cung an Thân được đánh dấu riêng.
  function boSung(ma, ten, loai, y, tim, caThan = false) {
    CACH.push([ma, ten, loai, y, (k) => {
      if (!caThan && !k.laMenh) return "";
      const ds = tim(k);
      if (!ds) return "";
      const vi = k.noi(ds);
      return ["sinh-bat-phung", "loc-luong-sat"].includes(ma) ? vi + " gặp " + k.khong(k.goc).join(", ") : vi;
    }]);
  }

  boSung("chung-thuy", "Chúng Thủy Triều Đông", "tot", "Hai dòng nước cùng về đông. Có thể kết hợp óc đổi mới với khả năng diễn đạt.",
    k => k.tai(DAN, MAO) && k.thuDu("Phá quân", "Văn Khúc"), true);
  boSung("minh-chau", "Minh Châu Xuất Hải", "tot", "Như viên ngọc nổi lên mặt biển, tài riêng dễ được thấy khi ra ngoài.",
    k => k.goc === MUI && !k.chinh.length && k.o("Thiên đồng") === SUU && k.o("Cự môn") === SUU && k.o("Thái Dương") === MAO && k.o("Thái âm") === HOI && ["Thiên đồng", "Cự môn", ...NHAT_NGUYET]);
  boSung("thiem-cung", "Thiềm Cung Chiết Quế", "tot", "Hái cành quế trên cung trăng là hình ảnh đỗ đạt nhờ học hành.",
    k => k.o("Thái âm") === k.viTri("Phu thê") && kem(["Thái âm"], VAN.filter(s => k.cung(s, "Thái âm"))));
  boSung("dan-tri", "Đan Trì Quế Trì", "tot", "Thềm son và thềm quế gợi cơ hội được công nhận từ sớm.",
    k => (k.tai(THIN, TI) && k.thuDu("Thái Dương")) || (k.tai(DAU, TUAT) && k.thuDu("Thái âm")));
  boSung("nhat-nguyet-bich", "Nhật Nguyệt Chiếu Bích", "tot", "Ánh sáng soi vách nhà, gợi khả năng chăm lo chỗ ở.",
    k => k.o("Thái âm") === k.viTri("Điền trạch") && k.cung(...NHAT_NGUYET) && NHAT_NGUYET);
  boSung("nhat-nguyet-tang", "Nhật Nguyệt Tàng Huy", "xau", "Khi khó giãi bày, nên chọn lúc bình tĩnh để nói rõ.",
    k => NHAT_NGUYET.every(k.ham) && k.hoiDu(...NHAT_NGUYET, "Cự môn"));
  boSung("nhat-nguyet-dong", "Nhật Nguyệt Đồng Cung", "tuy", "Hai nguồn sáng chung chỗ, gợi sự đan xen giữa lý trí và cảm xúc.",
    k => k.thuDu(...NHAT_NGUYET), true);
  boSung("nhi-dieu", "Nhị Diệu Đồng Lâm", "tot", "Hai sao cùng soi từ phía đối diện, dễ được giúp khi ra ngoài.",
    k => k.o("Thái âm") === k.doi && k.cung(...NHAT_NGUYET) && NHAT_NGUYET);
  boSung("nhat-nguyet-tai", "Nhật Nguyệt Giáp Tài", "tot", "Gợi sự hỗ trợ khi thu xếp tiền bạc.",
    k => k.giapTai("Thái Dương", "Thái âm", k.viTri("Tài Bạch")) && NHAT_NGUYET);
  boSung("nhat-nguyet-tat", "Nhật Nguyệt Tật Ách", "xau", "Nên giữ giờ nghỉ đều đặn, tránh làm việc quá sức.",
    k => k.o("Thái âm") === k.viTri("Tật Ách") && k.cung(...NHAT_NGUYET) && k.khong(k.o("Thái âm")).length && NHAT_NGUYET);
  boSung("dong-minh", "Nhật Nguyệt Đồng Minh", "tot", "Nhật và Nguyệt đều sáng, gợi thuận lợi trong học hành.",
    k => k.tai(SUU, MUI) && [MAO, TI].includes(k.o("Thái Dương")) && [DAU, HOI].includes(k.o("Thái âm")) && NHAT_NGUYET);
  boSung("phu-bat", "Phụ Bật Củng Chủ", "tot", "Có người cùng bàn bạc và chia việc khi điều hành.",
    k => k.thu("Tử vi") && (deu(k, TA) || k.giap(...TA)) && ["Tử vi", ...TA]);
  boSung("cuc-huong", "Cực Hướng Ly Minh", "tot", "Có cơ hội đứng ra tổ chức và chịu trách nhiệm.",
    k => k.tai(NGO) && !SAT.some(k.hoi) && k.thuDu("Tử vi"));
  boSung("cuc-cu", "Cực Cư Mão Dậu", "tuy", "Có sức hút riêng, nên cân bằng sở thích với trách nhiệm.",
    k => k.tai(MAO, DAU) && k.thuDu("Tử vi", "Tham lang"), true);
  boSung("nhat-ho", "Nhất Hô Bách Nặc", "tot", "Khi đề xuất việc chung, dễ được người khác hưởng ứng.",
    k => k.thuDu("Tử vi", ...TA), true);
  boSung("thanh-van", "Thanh Vân Đắc Lộ", "tot", "Gặp lúc thuận để tiến thêm một bước trong công việc.",
    k => k.thuDu("Thanh long", "Lưu hà"), true);
  boSung("long-van", "Long Vân Khánh Hội", "tot", "Rồng gặp mây, gợi khả năng xoay xở khi việc khó.",
    k => k.thuDu("Thanh long", "Hóa kỵ"), true);
  boSung("luong-trung", "Lưỡng Trùng Hoa Cái", "xau", "Khi có thêm thu nhập vẫn nên giữ một khoản dự phòng.",
    k => k.thuDu(...LOC) && kem(LOC, KHONG.filter(k.thu)));
  boSung("phong-luu-thai", "Phong Lưu Thái Trượng", "xau", "Cần tỉnh táo khi cảm xúc lấn át quyết định.",
    k => k.tai(DAN) && k.chinh.length === 1 && k.thu("Tham lang") && kem(["Tham lang"], ["Đà la", ...(!k.thu("Thiên không") ? ["Thiên hình"] : [])].filter(k.thu)));
  boSung("phong-luu-hinh", "Phong Lưu Hình Trượng", "xau", "Nên tôn trọng giới hạn của nhau trong chuyện tình cảm.",
    k => k.thuDu("Tham lang", "Thiên hình"), true);
  boSung("tu-phu-dong", "Tử Phủ Đồng Cung", "tot", "Gợi khả năng vừa điều hành vừa trông coi nguồn lực.",
    k => k.tai(DAN, THAN) && k.thuDu("Tử vi", "Thiên phủ"), true);
  boSung("tu-phu-trieu", "Tử Phủ Triều Viên", "tot", "Dễ tìm người có kinh nghiệm để cùng lo việc lớn.",
    k => PHU.every(k.mieuVuong) && deu(k, PHU) && !PHU.some(k.thu) && kem(PHU, CAT.filter(k.hoi)));
  boSung("thien-phu-trieu", "Thiên Phủ Triều Viên", "tot", "Khéo quản lý những gì đang có và lo việc lâu dài.",
    k => k.tai(TUAT) && !SAT.some(k.hoi) && k.thuDu("Thiên phủ"));
  boSung("van-luong", "Văn Lương Chấn Kỷ", "tot", "Biết dùng lời lẽ và lý lẽ để giữ nề nếp.",
    k => k.mieuVuong("Thiên lương") && k.thuDu("Thiên lương", "Văn Khúc"), true);
  boSung("cu-nhat-dong", "Cự Nhật Đồng Cung", "tot", "Có thể dùng lời nói để làm sáng tỏ chuyện khó hiểu.",
    k => k.thuDu("Cự môn", "Thái Dương"), true);
  boSung("co-cu-dong", "Cơ Cự Đồng Lâm", "tuy", "Nhạy trong phân tích, nên nghe kỹ trước khi phản biện.",
    k => k.tai(DAU) && (!k.laMenh || !k.thu("Hóa kỵ")) && k.thuDu("Thiên cơ", "Cự môn"), true);
  boSung("cu-co-dau", "Cự Cơ Hóa Dậu", "xau", "Nên kiểm tra thông tin để tránh hiểu lầm khi tranh luận.",
    k => k.tai(DAU) && k.thuDu("Thiên cơ", "Cự môn", "Hóa kỵ"));
  boSung("luong-cung-nguyet", "Thiên Lương Củng Nguyệt", "xau", "Khi công việc thay đổi, nên chủ động giữ nguồn thu ổn định.",
    k => ((k.tai(TI, HOI, THAN) && k.thu("Thiên lương")) || (k.tai(MAO, THIN, TI, NGO, MUI) && k.thu("Thái âm"))) && k.hoiDu("Thiên lương", "Thái âm") && !CAT.some(k.hoi) && kem(["Thiên lương", "Thái âm"], [...SAT, "Thiên hình", "Thiên riêu", "Hóa kỵ", "Đại hao"].filter(k.hoi)));
  boSung("co-ty-hoi", "Thiên Cơ Tỵ Hợi", "tuy", "Gợi sự nhanh trí, cần cân nhắc cách dùng sở trường.",
    k => k.tai(TI, HOI) && k.thuDu("Thiên cơ"));
  boSung("vu-khuc-mao", "Vũ Khúc Thủ Viên", "tot", "Có sở trường quản việc và sử dụng tiền bạc.",
    k => k.tai(MAO) && k.thuDu("Vũ khúc"));
  boSung("tuong-tinh", "Tướng Tinh Đắc Địa", "tot", "Có thể đảm đương việc cần kỷ luật và quyết tâm.",
    k => k.mieuVuong("Vũ khúc") && k.thuDu("Vũ khúc"));
  boSung("vu-tham-than", "Vũ Tham Thủ Thân", "tuy", "Ra ngoài dễ có dịp thử sức và học cách quản tiền.",
    k => !k.chinh.length && k.than === k.doi && k.o("Vũ khúc") === k.doi && k.cung("Vũ khúc", "Tham lang") && ["Vũ khúc", "Tham lang"]);
  boSung("liem-van-vo", "Liêm Trinh Văn Vũ", "tot", "Vừa biết sắp xếp công việc, vừa biết diễn đạt.",
    k => k.tai(DAN, THAN) && k.thu("Liêm trinh") && k.hoiDu("Liêm trinh", ...VAN));
  boSung("loc-ma-an", "Lộc Mã Bội Ấn", "tot", "Đi xa có thể đi cùng trách nhiệm quản lý.",
    k => k.thuDu(MA, "Lộc tồn", "Thiên tướng"), true);
  boSung("tai-loc-ma", "Tài Lộc Giáp Mã", "tuy", "Có cơ hội làm ăn khi di chuyển, cần tính kỹ chi phí.",
    k => k.thu(MA) && k.giap("Vũ khúc", "Hóa lộc") && [MA, "Vũ khúc", "Hóa lộc"]);
  boSung("ma-trang-sinh", "Mã Ngộ Tràng Sinh", "tot", "Gợi sức vươn lên khi bắt đầu một chặng đường mới.",
    k => k.thuDu(MA, "Tràng sinh"), true);
  boSung("luong-ma", "Lương Mã Phiêu Đãng", "tuy", "Hay phải đi lại, nên dành thời gian cho việc ở nhà.",
    k => k.thuDu(MA, "Thiên lương"), true);
  boSung("phu-du", "Phù Dư Mã", "tot", "Ngựa kéo xe vua, gợi khả năng gánh vác việc chung.",
    k => k.tai(DAN, THAN) && k.thuDu(MA, ...PHU), true);
  boSung("chien-ma", "Chiến Mã", "tuy", "Hợp việc cần phản ứng nhanh, vẫn nên giữ nhịp ổn định.",
    k => k.thu(MA) && kem([MA], LUA.filter(s => k.thu(s) && k.sang(s))), true);
  boSung("chiet-tuc", "Chiết Túc Mã", "xau", "Khi đi lại hay đổi việc, nên chuẩn bị phương án thay thế.",
    k => (k.thu(MA) && k.o("Đà la") === k.doi || k.thu("Đà la") && k.o(MA) === k.doi || k.thuDu(MA, "Đà la")) && [MA, "Đà la"], true);
  boSung("phu-thi", "Phù Thi Mã", "xau", "Khi đi đường nên kiểm tra phương tiện và tránh vội vàng.",
    k => k.thuDu(MA, "Thiên hình"), true);
  boSung("cung-do", "Cùng Đồ Mã", "xau", "Gặp chỗ khó đi tiếp, nên dừng lại để tìm hướng khác.",
    k => k.thuDu(MA, "Tuyệt"), true);
  boSung("tuan-ma", "Tuấn Mã", "tot", "Như ngựa tốt gặp người cưỡi giỏi, có dịp phát huy sở trường.",
    k => k.hoiDu(MA, "Thiên khốc", "Điếu khách"), true);
  boSung("ma-dan", "Mã Trạng Nguyên", "tot", "Tên gọi mượn hình ảnh người đỗ đầu để nói về chí tiến thủ.",
    k => k.tai(DAN) && k.thuDu(MA));
  boSung("ma-ti", "Xích Thố Mã", "tuy", "Hình ảnh ngựa chạy nhanh, gợi sự năng động.",
    k => k.tai(TI) && k.thuDu(MA));
  boSung("ma-than", "Bạch Mã", "tot", "Hình ảnh ngựa trắng, cũng gắn với việc giúp người điều hành.",
    k => k.tai(THAN) && k.thuDu(MA));
  boSung("ma-hoi", "Ô Truy Mã", "tuy", "Hình ảnh ngựa ô, gợi hành trình cần sức bền.",
    k => k.tai(HOI) && k.thuDu(MA));
  boSung("khoa-quyen-giap", "Khoa Quyền Lộc Giáp", "tot", "Dễ có người hỗ trợ cả việc học và việc làm.",
    k => giapHoa(k));
  boSung("quyen-loc-sinh", "Quyền Lộc Sinh Phùng", "tot", "Khi nhận thêm trách nhiệm cũng có cơ hội tăng thu nhập.",
    k => k.chinh.some(k.mieuVuong) && k.thuDu("Hóa quyền", "Hóa lộc") && ["Hóa quyền", "Hóa lộc", ...k.chinh.filter(k.mieuVuong)]);
  boSung("quyen-loc", "Quyền Lộc Tuần Phùng", "tot", "Có điều kiện biến quyền quyết định thành kết quả cụ thể.",
    k => !k.chinh.some(k.mieuVuong) && k.thuDu("Hóa quyền", "Hóa lộc"));
  boSung("khoa-danh", "Khoa Danh Hội Lộc", "tot", "Kiến thức và danh tiếng có thể đem lại thu nhập.",
    k => k.thu("Hóa khoa") && k.chieu("Hóa lộc") && !k.hoi("Lộc tồn") && ["Hóa khoa", "Hóa lộc"]);
  boSung("khoa-danh-loc", "Khoa Danh Lộc Hội", "tot", "Có thể vừa gây dựng uy tín vừa tích lũy tiền của.",
    k => k.thu("Hóa khoa") && k.hoiDu("Hóa khoa", ...LOC));
  boSung("khoa-minh", "Khoa Minh Ám Lộc", "tot", "Thành tích dễ thấy, sự giúp đỡ về tiền bạc có thể kín đáo.",
    k => k.thu("Hóa khoa") && k.o("Lộc tồn") === NHI_HOP[k.goc] && ["Hóa khoa", "Lộc tồn"]);
  boSung("hoa-phan-quy", "Hóa Tinh Phản Quý", "tot", "Có thể tìm được cách phát huy điểm mạnh trong hoàn cảnh khó.",
    k => (k.can === "Đinh" && k.tai(TUAT) && k.thuDu("Thiên đồng")) || (k.can === "Tân" && k.tai(THIN) && k.thuDu("Cự môn")));
  boSung("song-loc-giap", "Song Lộc Giáp Mệnh", "tot", "Có thể nhận giúp đỡ từ hai phía khi cần vốn.",
    k => k.giap(...LOC) && LOC);
  boSung("loc-uyen", "Lộc Hợp Uyên Ương", "tot", "Biết tận dụng vốn sẵn có để tạo thêm thu nhập.",
    k => k.thuDu(...LOC) || LOC.every(s => k.thu(s) || k.o(s) === k.doi) && !k.cung(...LOC) && LOC);
  boSung("loc-van", "Lộc Văn Củng Mệnh", "tot", "Dễ có thu nhập nhờ kỹ năng viết và trình bày.",
    k => k.thu("Lộc tồn") && VAN.every(k.chieu) && ["Lộc tồn", ...VAN]);
  boSung("doi-dien-dau", "Đối Diện Triều Đẩu", "tot", "Ra ngoài có thể gặp cơ hội làm ăn.",
    k => k.tai(TY, NGO) && k.o("Lộc tồn") === k.doi && ["Lộc tồn"]);
  boSung("loc-luong-sat", "Lộc Phùng Lưỡng Sát", "xau", "Đừng dựa vào một khoản thu khi chưa chắc đã nhận được.",
    k => k.thu("Lộc tồn") && k.khong(k.goc).length && kem(["Lộc tồn"], KHONG.filter(k.hoi)));
  boSung("tai-tu", "Tài Dữ Tù Cừu", "xau", "Cần cân nhắc giữa lợi ích trước mắt và nguyên tắc đã đặt ra.",
    k => ["Vũ khúc", "Liêm trinh"].every(s => k.thu(s) || k.o(s) === k.than) && k.than && k.than !== k.goc && ["Vũ khúc", "Liêm trinh"]);
  boSung("ta-huu-dong", "Tả Hữu Đồng Cung", "tot", "Có khả năng phối hợp và thu xếp việc chung.",
    k => k.thuDu(...TA) && (!k.laMenh || !k.hoi("Hóa khoa")) && TA, true);
  boSung("ta-huu-giap", "Tả Hữu Giáp Mệnh", "tot", "Dễ được người thân hay cộng sự đỡ đần.",
    k => k.giap(...TA) && TA);
  boSung("ta-huu-trieu", "Tả Hữu Triều Viên", "tot", "Làm việc có đồng đội hỗ trợ sẽ thuận hơn.",
    k => TA.every(k.chieu) && TA);
  boSung("ta-huu-khoa", "Tả Hữu Thủ Viên", "tot", "Có người giúp sức trong học tập và xây dựng uy tín.",
    k => k.thuDu(...TA) && k.hoiDu(...TA, "Hóa khoa"));
  boSung("khoi-viet-giap", "Khôi Việt Giáp Mệnh", "tot", "Có thể được người có kinh nghiệm dẫn dắt.",
    k => k.giap(...KHOI) && KHOI);
  boSung("thien-at", "Thiên Ất Củng Mệnh", "tot", "Có cơ hội gặp người chỉ cách tháo gỡ việc khó.",
    k => k.than && k.than !== k.doi && k.than !== k.goc && KHOI.some(k.thu) && KHOI.some(s => k.o(s) === k.than) && KHOI);
  boSung("toa-quy", "Tọa Quý Hướng Quý", "tot", "Được hỗ trợ cả ở chỗ quen và khi bước ra ngoài.",
    k => KHOI.some(k.thu) && KHOI.some(s => k.o(s) === k.doi) && KHOI);
  boSung("xuong-khuc-giap", "Xương Khúc Giáp Mệnh", "tot", "Môi trường xung quanh dễ khuyến khích học hành và sáng tác.",
    k => k.giap(...VAN) && VAN);
  boSung("van-tinh-trieu", "Văn Tinh Triều Mệnh", "tot", "Khéo sắp xếp ý nghĩ và trình bày điều mình biết.",
    k => !k.cung(...VAN) && k.hoiDu(...VAN));
  boSung("phu-cung-van", "Phụ Củng Văn Tinh", "tot", "Có người hỗ trợ để biến ý tưởng thành bài viết hoặc kế hoạch.",
    k => k.thu("Văn xương") && k.chieu("Tả phù") && ["Văn xương", "Tả phù"]);
  boSung("van-que", "Văn Quế Văn Hoa", "tot", "Gợi sự ham học và năng khiếu văn chương.",
    k => k.cung(...VAN) && (k.thu(VAN[0]) || (k.laMenh && k.o(VAN[0]) === k.doi)) && kem(VAN, CAT.filter(s => !VAN.includes(s) && k.hoi(s))), true);
  boSung("van-quy", "Văn Quý Văn Hoa", "tot", "Biết chọn lời và trình bày có thứ tự.",
    k => k.cung(...VAN) && (k.laMenh ? k.hoiDu(...VAN) : k.thuDu(...VAN)), true);
  boSung("kiem-van-vo", "Kiêm Văn Vũ", "tot", "Có thể vừa bàn ý tưởng vừa đứng ra thực hiện.",
    k => k.thuDu("Văn Khúc", "Vũ khúc"), true);
  boSung("giap-de", "Giáp Đệ Đăng Dung", "tot", "Chuyên môn được công nhận có thể dẫn đến trách nhiệm mới.",
    k => k.thu("Hóa khoa") && k.chieu("Hóa quyền") && ["Hóa khoa", "Hóa quyền"]);
  boSung("sinh-bat-phung", "Sinh Bất Phùng Thời", "xau", "Khi chưa gặp thời, có thể dùng quãng chờ để trau dồi tay nghề.",
    k => k.khong(k.goc).length && k.thuDu("Liêm trinh"));
  boSung("pha-ham", "Nhất Sinh Cô Bần", "xau", "Nên gây dựng quan hệ tin cậy và duy trì thói quen tiết kiệm.",
    k => k.ham("Phá quân") && k.thuDu("Phá quân"));
  boSung("van-giap", "Văn Tinh Ngộ Giáp", "xau", "Nên chừa thời gian rà lại bài vở và giấy tờ.",
    k => k.giap(...KHONG) && kem(KHONG, VAN.filter(k.thu)));
  boSung("van-that", "Văn Tinh Thất Vị", "xau", "Có thể cần đổi cách học để thể hiện đúng năng lực.",
    k => VAN.some(s => k.thu(s) && k.ham(s)) && kem(VAN.filter(k.thu), [...SAT, "Thiên hình", "Hóa kỵ"].filter(k.hoi)));
  boSung("khoa-pha", "Khoa Tinh Phùng Phá", "xau", "Đừng chủ quan vì kết quả tốt ở những lần trước.",
    k => k.thu("Hóa khoa") && kem(["Hóa khoa"], SAT.filter(k.chieu)));
  boSung("lo-thuong", "Lộ Thượng Mai Thi", "xau", "Tên cổ có sắc thái nặng. Khi đi xa nên tính kỹ lịch trình và tránh vội.",
    k => k.thuDu("Thất sát", "Liêm trinh"), true);
  boSung("nguyet-dong-sat", "Nguyệt Đồng Ngộ Sát", "xau", "Nên cho mình thời gian bình tâm trước quyết định lớn.",
    k => NHOM_DONG.every(k.ham) && k.thuDu(...NHOM_DONG) && kem(NHOM_DONG, SAT.filter(k.hoi)));
  boSung("kinh-da-giap", "Kình Đà Giáp Mệnh", "xau", "Khi chịu sức ép từ hai phía, nên phân rõ việc nào cần làm trước.",
    k => k.giap(...KINH) && KINH);
  boSung("hoa-linh-ky", "Hỏa Linh Giáp Kỵ", "xau", "Khi nóng ruột, nên đợi bình tĩnh rồi mới phản hồi.",
    k => k.giap(...LUA) && k.thuDu("Hóa kỵ") && [...LUA, "Hóa kỵ"], true);
  boSung("khong-kiep-ky", "Không Kiếp Giáp Kỵ", "xau", "Nên giữ bản sao giấy tờ và kiểm tra kỹ trước khi giao việc.",
    k => k.giap(...KHONG) && k.thuDu("Hóa kỵ") && [...KHONG, "Hóa kỵ"], true);
  boSung("kinh-da-sat", "Dương Đà Giáp Sát", "xau", "Nên giảm bớt việc làm cùng lúc khi có nhiều sức ép.",
    k => k.giap(...KINH) && kem(KINH, [...LUA, "Thiên không", "Địa kiếp"].filter(k.thu)), true);
  boSung("hoa-linh-sat", "Hỏa Linh Giáp Sát", "xau", "Nên tránh hành động bốc đồng khi công việc dồn dập.",
    k => k.giap(...LUA) && kem(LUA, [...KINH, "Thiên không", "Địa kiếp"].filter(k.thu)), true);
  boSung("khong-kiep-sat", "Không Kiếp Giáp Sát", "xau", "Nên để dư thời gian xử lý những thay đổi bất ngờ.",
    k => k.giap(...KHONG) && kem(KHONG, [...KINH, ...LUA].filter(k.thu)), true);
  boSung("tam-phuong-sat", "Tam Phương Giai Sát", "xau", "Nên cân đối sức lực giữa công việc, tiền bạc và đi lại.",
    k => k.tp.every(b => SAT.some(s => k.o(s) === b)) && SAT.filter(k.hoi));

  const LAM_YEU = ["Địa không", "Địa kiếp", "Hóa kỵ"];

  function doMot(chart, goc, tenCung) {
    const k = khung(chart, goc), ds = [];
    for (const [ma, ten, loai, y, dk] of CACH) {
      const vi = dk(k);
      if (!vi) continue;
      const yeu = loai === "tot" ? [...k.khong(goc), ...LAM_YEU.filter((s) => k.thu(s))] : [];
      ds.push({ ma, ten, loai, y, vi: String(vi), cung: tenCung, yeu });
    }
    // Hai cách nói cùng một chuyện thì chỉ giữ cách cụ thể hơn.
    const co = new Set(ds.map((c) => c.ma));
    return ds.filter((c) => !(c.ma === "nhat-nguyet-sang" && co.has("hu-khong-sang")) && !(c.ma === "vo-chinh-dieu" && co.has("tam-khong")));
  }

  // Dò ở cung Mệnh, rồi cung an Thân (nếu Thân ở cung khác) và chỉ thêm cách chưa có.
  function timCachCuc(chart) {
    if (!chart?.palaces?.length) return [];
    const menh = chart.palaces.find((p) => key(p.palace_name) === "mệnh");
    const than = chart.palaces.find((p) => p.is_body);
    if (!menh) return [];
    const ds = doMot(chart, menh.branch_id, "Mệnh"), co = new Set(ds.map((c) => c.ma));
    if (than && than.branch_id !== menh.branch_id) for (const c of doMot(chart, than.branch_id, `Thân (${than.palace_name})`)) if (!co.has(c.ma)) ds.push(c);
    const thuTu = { tot: 0, tuy: 1, xau: 2 };
    // Một cặp Xương Khúc đồng cung có thể được nhìn từ cả Mệnh và Thân.
    const coVanQue = ds.some(c => c.ma === "van-que");
    return ds.filter(c => !coVanQue || c.ma !== "van-quy")
      .sort((a, b) => Number(a.cung !== "Mệnh") - Number(b.cung !== "Mệnh") || thuTu[a.loai] - thuTu[b.loai]);
  }

  const api = Object.freeze({ VERSION, SO_CACH_GOC, timCachCuc, DANH_SACH: CACH.map(([ma, ten, loai, y]) => ({ ma, ten, loai, y })) });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.CachCuc = api;
})(typeof window !== "undefined" ? window : globalThis);
