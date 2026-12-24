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
    return {
      goc, tp, o,
      thu: (sao) => (cho.get(key(sao)) || []).includes(goc),
      hoi: (sao) => (cho.get(key(sao)) || []).some((b) => tp.includes(b)),
      cung: (a, b) => o(a) > 0 && o(a) === o(b),
      giap: (a, b) => { const x = o(a), y = o(b), t = mod(goc - 1), s = mod(goc + 1); return (x === t && y === s) || (x === s && y === t); },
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
    return ds.sort((a, b) => Number(a.cung !== "Mệnh") - Number(b.cung !== "Mệnh") || thuTu[a.loai] - thuTu[b.loai]);
  }

  const api = Object.freeze({ VERSION, timCachCuc, DANH_SACH: CACH.map(([ma, ten, loai, y]) => ({ ma, ten, loai, y })) });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.CachCuc = api;
})(typeof window !== "undefined" ? window : globalThis);
