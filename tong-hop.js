/* Tab Tổng hợp v1.0.0: đọc Tử Vi và Bát Tự theo 7 chủ đề, nói rõ chỗ hai bên khớp hoặc khác nhau, năm đáng chú ý, việc nên làm.
   Không đếm sao để chấm điểm. Mỗi câu kèm tên sao hoặc con số để người đọc tự kiểm. Lời tự viết, chỉ để tham khảo. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0", HANH = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];

  const SUC = {
    "Khá vượng": ["Sức mình mạnh, hợp việc chủ động, gánh vác; cần chỗ để dùng sức và đừng ôm hết.", "hợp vai chủ động"],
    "Khá nhược": ["Sức mình vừa phải, hợp làm có người đỡ, có thầy, có nhóm; đừng gánh một mình.", "hợp vai có người đỡ"],
    "Tương đối cân bằng": ["Sức mình cân, xoay xở được nhiều việc, miễn là không làm quá nhiều thứ cùng lúc.", "hợp vai linh hoạt"],
  };

  // Năm nhóm thập thần. lech đếm từ hành của Nhật chủ: cùng hành, mình sinh, mình khắc, khắc mình, sinh mình.
  const NHOM = {
    ty: { ten: "Tỷ Kiếp", la: "bạn bè, anh em, sức tự lập", co: ["Tỷ Kiên", "Kiếp Tài"], lech: 0,
      nhieu: "Tự lập, nhiều bạn, dễ phải chia phần; góp vốn chung thì ghi rõ trên giấy.", vua: "Có bạn đồng hành mà vẫn tự quyết được.", it: "Ít người ngang vai đỡ đần; nên chủ động kết bạn trong nghề." },
    thuc: { ten: "Thực Thương", la: "tay nghề, lời nói, sáng tạo", co: ["Thực Thần", "Thương Quan"], lech: 1,
      nhieu: "Nhiều ý tưởng, nói khéo, thích tự do; cần lịch làm việc để không bỏ dở.", vua: "Nói và làm cân nhau, có tay nghề để dựa.", it: "Ít bộc lộ ý mình; nên tập nói ra và làm ra thứ cụ thể." },
    tai: { ten: "Tài tinh", la: "tiền bạc, của cải", co: ["Chính Tài", "Thiên Tài"], lech: 2,
      nhieu: "Nhiều cửa kiếm tiền mà cũng nhiều việc phải lo; giữ tiền khó hơn kiếm tiền.", vua: "Tiền vào đều theo công sức; tích dần thì dư.", it: "Tiền không tự đến; dựa vào lương, tay nghề và để dành đều." },
    quan: { ten: "Quan Sát", la: "khuôn phép, chức vụ, áp lực", co: ["Chính Quan", "Thất Sát"], lech: 3,
      nhieu: "Trách nhiệm và áp lực lớn; hợp nơi có quy củ, nhớ nghỉ ngơi.", vua: "Chịu được khuôn phép, có cửa lên chức.", it: "Ít bị gò bó; hợp làm chuyên môn hoặc làm riêng hơn là giữ chức." },
    an: { ten: "Ấn tinh", la: "học hành, mẹ, thầy, người che chở", co: ["Chính Ấn", "Thiên Ấn"], lech: 4,
      nhieu: "Ham học, được che chở; coi chừng nghĩ nhiều làm ít.", vua: "Học được, có người đỡ khi cần.", it: "Ít chỗ dựa sẵn; bằng cấp và người thầy phải tự đi tìm." },
  };
  // Hôn nhân: sách xem Tài tinh cho nam, Quan Sát cho nữ.
  const DUYEN = { nhieu: "Dễ có duyên, nhiều lựa chọn; cần rõ ràng để khỏi rối.", vua: "Duyên đến vừa lúc, giữ được nếu quan tâm đều.", it: "Duyên đến chậm hoặc ít; nên chủ động gặp gỡ, đừng so sánh." };
  const HANH_THAN = { "Mộc": "gan, mật, gân, mắt", "Hỏa": "tim, mạch máu", "Thổ": "dạ dày, tiêu hóa, cơ", "Kim": "phổi, da, mũi họng", "Thủy": "thận, đường tiểu, xương, tai" };
  const MUC = { nhieu: "nhiều", vua: "vừa", it: "ít" };
  const THE_Y = { du: " Đây là phần Bát Tự đang cần và có sẵn để dùng.", thieu: " Đây là phần Bát Tự đang cần mà ít, nên bù bằng việc làm cụ thể.", thua: " Phần này đã nhiều, không nên dồn thêm.", binh: "" };

  // Lời so sánh: tot = hai bên cùng thuận; vuong = Bát Tự thuận mà Tử Vi nhắc giữ; ca = Tử Vi có cả hai mặt; cham = cùng nhắc giữ; còn lại theo thế của Bát Tự.
  const LOI = {
    tot: "Đây là mặt mạnh, đáng dồn sức.", vuong: "có sức để làm nhưng dễ vướng ở những chỗ cần giữ đã nêu", ca: "làm được, miễn là giữ kỹ những chỗ đã nêu",
    cham: "Nên đi chậm, chuẩn bị trước và", thieu: "phải tự bù phần đang thiếu", thua: "phải biết dừng đúng lúc", xung: "cần nhường nhau",
  };
  // Thứ tự đúng với danh sách chủ đề của bộ máy (combined_analysis.topics). tre = việc nên làm khi lá số là của trẻ nhỏ.
  const CHU_DE = [
    { ma: "ban-than", tre: "để ý trẻ vui, giận, sợ vì điều gì; khen chỗ trẻ đã cố gắng, đừng so với bạn." },
    { ma: "su-nghiep", nhom: ["quan", "an", "thuc"], sao: ["Văn Xương"], saoY: "Năm có Văn Xương (hợp học, thi)", tre: "cho thử nhiều môn, xem trẻ mê việc gì lâu nhất; chưa cần chọn nghề.",
      gia: "truyền nghề, kể lại kinh nghiệm cho con cháu; việc nặng và việc phải gánh trách nhiệm thì giao bớt." },
    { ma: "tai-chinh", nhom: ["tai", "thuc"], sao: ["Lộc thần"], saoY: "Năm có Lộc thần (dễ có thêm nguồn thu)", tre: "tập cho trẻ giữ một khoản nhỏ, chia phần tiêu và phần để dành.",
      gia: "giữ sẵn một khoản chữa bệnh, giấy tờ nhà đất và tiền gửi để một chỗ, nói cho người nhà tin cậy biết; cẩn thận với lời mời đầu tư, trúng thưởng." },
    { ma: "hon-nhan", sao: ["Hồng Loan", "Thiên Hỷ", "Đào Hoa"], saoY: "Năm có sao duyên",
      gia: "chăm nhau lúc ốm, nói chuyện mỗi ngày; ở một mình thì giữ liên lạc đều với con cháu, bạn cũ.",
      loi: { tot: "Duyên có chỗ dựa tốt, nên giữ gìn.", vuong: "duyên có sẵn nhưng dễ vướng ở những chỗ cần giữ đã nêu", ca: "duyên có sẵn, miễn là giữ kỹ những chỗ đã nêu", cham: "Nên tìm hiểu kỹ và", thieu: "phải chủ động, đừng chờ", thua: "cần rõ ràng để khỏi rối" } },
    { ma: "gia-dinh", nhom: ["an"], tre: "giữ bữa cơm chung và giờ ngủ đều; cha mẹ nói cùng một ý trước mặt trẻ.",
      loi: { tot: "Gia đình là chỗ dựa tốt, nên giữ gìn.", vuong: "có người đỡ nhưng dễ vướng ở những chỗ cần giữ đã nêu", ca: "nhờ được người nhà, miễn là giữ kỹ những chỗ đã nêu", cham: "Nên nói chuyện sớm và", thieu: "phải tự lo nhiều hơn người khác", thua: "đừng ỷ vào người nhà", xung: "cần giữ hòa khí trong nhà" } },
    { ma: "suc-khoe", tre: "theo lịch tiêm và khám định kỳ; có triệu chứng thì đưa đi bác sĩ, không dựa vào lá số.",
      loi: { tot: "Chưa thấy chỗ lệch lớn; vẫn khám định kỳ như thường.", vuong: "ngũ hành khá đều, chỉ cần để ý những chỗ cần giữ đã nêu và khám định kỳ", ca: "sinh hoạt điều độ là được, nhớ để ý những chỗ cần giữ đã nêu", cham: "Vì vậy", thua: "phải giữ điều độ ăn, ngủ, vận động" } },
    { ma: "xa-hoi", nhom: ["ty", "thuc"], sao: ["Dịch Mã"], saoY: "Năm có Dịch Mã (hay đi, hay đổi chỗ)", tre: "cho trẻ chơi với bạn cùng tuổi, tập tự chuẩn bị đồ khi ra ngoài." },
  ];
  const TUOI_GIA = 70;
  // Kết luận cho người từ 70 tuổi: không giục làm thêm, không giục tìm duyên.
  const LOI_GIA = {
    "su-nghiep": { tot: "Nghề nghiệp cả đời có chỗ dựa tốt; nay giữ sức, truyền lại kinh nghiệm.", vuong: "làm được việc nhưng từng dễ vướng ở những chỗ cần giữ đã nêu", ca: "việc làm nên nhờ giữ kỹ những chỗ đã nêu", cham: "Nay cứ thong thả và", thieu: "không cần gánh thêm việc", thua: "nên để người khác đỡ bớt việc" },
    "tai-chinh": { tot: "Tiền bạc có chỗ dựa tốt, nên giữ cho yên.", vuong: "có của nhưng dễ vướng ở những chỗ cần giữ đã nêu", ca: "đủ dùng, miễn là giữ kỹ những chỗ đã nêu", cham: "Nay cứ thong thả và", thieu: "cần chi tiêu vừa phải", thua: "cần bàn với người nhà trước khi xuất khoản lớn" },
    "xa-hoi": { tot: "Bạn bè, họ hàng là chỗ dựa tốt, nên giữ qua lại.", vuong: "nhiều người quen nhưng dễ vướng ở những chỗ cần giữ đã nêu", ca: "đi lại, gặp gỡ được, miễn là giữ kỹ những chỗ đã nêu", cham: "Nay cứ thong thả và", thieu: "cần có người đi cùng, trò chuyện cùng", thua: "cần giữ sức, bớt việc chung" },
    "hon-nhan": { cham: "Nên sống chậm rãi và", thieu: "cần có người thân ở gần", thua: "cần nói năng nhẹ nhàng với nhau" },
  };
  const DUYEN_GIA = "Nhóm này lúc trẻ nói về duyên; nay đọc là tình nghĩa và cách chăm sóc nhau.";
  const THIEN_HUONG = new Set(["su-nghiep", "tai-chinh", "xa-hoi"]);

  const phay = (n) => String(Math.round(Number(n) * 10) / 10).replace(".", ",");
  const thuong = (s) => { const t = String(s || ""); return t.charAt(0).toLocaleLowerCase("vi") + t.slice(1); };
  const boCham = (s) => String(s || "").replace(/[.\s]+$/, "");
  const cauDau = (s) => boCham((/^.*?[.;:](?=\s|$)/.exec(String(s || "")) || [String(s || "")])[0].replace(/[;:]$/, ""));

  // Tỉ trọng từng nhóm. Mốc 11% và 29% là 1/4 thấp nhất và 1/4 cao nhất đo trên lá số ngẫu nhiên.
  function nhomSao(bazi) {
    const d = bazi?.ten_god_distribution || {}, tong = Object.values(d).reduce((a, b) => a + Number(b || 0), 0) || 1;
    const goc = HANH.indexOf(bazi?.day_master?.element), can = bazi?.day_master?.balancing_elements_preliminary || [], kq = {};
    for (const [ma, n] of Object.entries(NHOM)) {
      const phan = (n.co.reduce((a, t) => a + Number(d[t] || 0), 0) / tong) * 100, muc = phan > 29 ? "nhieu" : phan < 11 ? "it" : "vua";
      const hanh = goc < 0 ? "" : HANH[(goc + n.lech) % 5], canThem = can.includes(hanh);
      kq[ma] = { ma, ten: n.ten, la: n.la, co: n.co, phan, muc, hanh, canThem, y: n[muc], the: muc === "nhieu" ? (canThem ? "du" : "thua") : muc === "vua" ? (canThem ? "du" : "binh") : canThem ? "thieu" : "binh" };
    }
    return kq;
  }
  const dongNhom = (g, y) => ({ ten: `${g.ten} (${g.la}), mức ${MUC[g.muc]} ${phay(g.phan)}%`, y: y || g.y + THE_Y[g.the] });

  const theTuVi = (c) => (!c ? "trong" : c.manh.length && c.yeu.length ? "ca" : c.manh.length ? "dua" : c.yeu.length ? "giu" : "trong");
  function doiChieu(tv, bt, rieng) {
    const l = { ...LOI, ...rieng }, thuan = bt === "du", canGiu = !thuan && bt !== "binh", cach = l[bt];
    if (tv === "dua") return thuan ? ["khop", `Hai bên cùng thuận. ${l.tot}`] : canGiu ? ["khac", `Tử Vi thuận, Bát Tự nhắc giữ: có nền tốt nhưng ${cach}.`] : ["binh", "Tử Vi thuận, Bát Tự không nghiêng về đâu: có nền tốt, cứ đều đặn là được."];
    if (tv === "giu") return thuan ? ["khac", `Bát Tự thuận, Tử Vi nhắc giữ: ${l.vuong}.`] : canGiu ? ["giu", `Hai bên cùng nhắc giữ gìn. ${l.cham} ${cach}.`] : ["binh", "Tử Vi nhắc giữ, Bát Tự không nghiêng về đâu: biết trước để phòng là đủ."];
    if (tv === "ca") return thuan ? ["khop", `Tử Vi có cả chỗ dựa lẫn chỗ cần giữ, Bát Tự thuận: ${l.ca}.`] : canGiu ? ["giu", `Tử Vi có cả chỗ dựa lẫn chỗ cần giữ, Bát Tự cũng nhắc giữ: dựa vào mặt mạnh và ${cach}.`] : ["binh", "Tử Vi có cả chỗ dựa lẫn chỗ cần giữ, Bát Tự không nghiêng về đâu: phần lớn tùy cách mình làm."];
    return thuan ? ["binh", "Tử Vi không có sao nổi bật, Bát Tự thuận: đọc theo Bát Tự là chính."] : canGiu ? ["giu", `Tử Vi không có sao nổi bật, Bát Tự nhắc giữ: ${cach}.`] : ["binh", "Cả hai bên đều không nghiêng về đâu: phần lớn tùy cách mình sống."];
  }

  const yThapThan = (ten) => { const y = root.BatTuMoRong.THAP_THAN[ten] || ""; return y ? `${y.charAt(0).toLocaleUpperCase("vi")}${y.slice(1)}.` : ""; };
  // Xung và hình mới đủ nặng để đổi kết luận; hại, phá, can xung chỉ liệt kê cho biết.
  const NANG = new Set(["Lục xung", "Tam hình", "Hình", "Tự hình"]);
  const coTru = (q, ...tru) => tru.some((t) => q.tru.includes(t));
  const dongQuanHe = (q) => ({ ten: `${q.loai}${q.chu ? ` ${q.chu}` : ""} (trụ ${q.tru.join(", ")})`, y: `${q.y.charAt(0).toLocaleUpperCase("vi")}${boCham(q.y.slice(1))}.` });

  // Phần Bát Tự của từng chủ đề: các dòng để đọc và một thế chung để so với Tử Vi.
  function phanBatTu(cd, chart, r, nhom, gia) {
    const b = chart.bazi || {}, dm = b.day_master || {}, dong = [], nam = chart.heaven?.gender !== "Nữ", tru = (ten) => (b.pillars || []).find((p) => p.label === ten);
    const nhomDong = (cd.nhom || []).map((m) => dongNhom(nhom[m]));
    if (cd.ma === "ban-than") {
      const lon = Object.values(nhom).sort((x, y) => y.phan - x.phan)[0];
      dong.push({ ten: `Can ngày sinh ${dm.stem} ${dm.element}`, y: root.BatTuMoRong.CAN_Y[dm.stem] || "" });
      dong.push({ ten: `Sức ${thuong(dm.preliminary_strength)} (phần trợ giúp ${phay(dm.support_ratio_percent)}%)`, y: SUC[dm.preliminary_strength]?.[0] || "" });
      dong.push({ ten: `Nhóm nổi nhất là ${lon.ten} (${lon.la}), ${phay(lon.phan)}%`, y: lon.y });
      return { dong, the: "binh" };
    }
    if (cd.ma === "hon-nhan") {
      const g = nhom[nam ? "tai" : "quan"], qh = r.quanHe.filter((q) => coTru(q, "Ngày"));
      dong.push(dongNhom({ ...g, la: `sách xem duyên của ${nam ? "nam" : "nữ"} ở nhóm này` }, gia ? DUYEN_GIA : DUYEN[g.muc]));
      dong.push({ ten: `Chi ngày ${tru("Ngày")?.branch || ""}, chỗ của bạn đời`, y: qh.length ? "Có gặp trụ khác, xem dòng dưới." : "Yên, không xung, không hợp với trụ nào." }, ...qh.map(dongQuanHe));
      return { dong, the: qh.some((q) => NANG.has(q.loai)) && ["du", "binh"].includes(g.the) ? "xung" : g.the };
    }
    if (cd.ma === "gia-dinh") {
      const qh = r.quanHe.filter((q) => coTru(q, "Năm", "Tháng")), n = tru("Năm"), t = tru("Tháng");
      dong.push({ ten: `Trụ năm ${n?.text || ""} (ông bà, gốc gác), ${n?.ten_god || ""}`, y: yThapThan(n?.ten_god) }, { ten: `Trụ tháng ${t?.text || ""} (cha mẹ, anh chị em), ${t?.ten_god || ""}`, y: yThapThan(t?.ten_god) }, ...nhomDong, ...qh.map(dongQuanHe));
      return { dong, the: qh.some((q) => q.loai === "Lục xung") && ["du", "binh"].includes(nhom.an.the) ? "xung" : nhom.an.the };
    }
    if (cd.ma === "suc-khoe") {
      const pc = Object.entries(b.element_balance?.percentages || {}).sort((x, y) => y[1] - x[1]), [lon, nho] = [pc[0], pc[pc.length - 1]];
      if (!lon) return { dong, the: "binh" };
      const lechLon = lon[1] >= 41, lechNho = nho[1] < 2;
      dong.push({ ten: `Nhiều nhất là ${lon[0]}, ${phay(lon[1])}% (chia đều là 20%)`, y: `Sách xưa gắn với ${HANH_THAN[lon[0]]}.${lechLon ? " Lệch hẳn về một hành, nên giữ điều độ." : ""}` });
      dong.push({ ten: `Ít nhất là ${nho[0]}, ${phay(nho[1])}%`, y: `Sách xưa gắn với ${HANH_THAN[nho[0]]}.${lechNho ? " Gần như không có, nên để ý hơn khi khám định kỳ." : ""}` });
      dong.push({ ten: "Lưu ý", y: "Đây là cách ví của sách xưa, không dùng để đoán bệnh." });
      return { dong, the: lechLon || lechNho ? "thua" : "du" };
    }
    return { dong: nhomDong, the: nhom[cd.nhom[0]].the };
  }

  function phanThoiDiem(cd, chart, r, cung, nhom, gia) {
    const nam = Number(chart.annual?.year), dong = [], muoi = r.muoiNam || [], ke = (ds, kem) => ds.map((x) => `${x.nam}${kem ? ` (${kem(x)})` : ""}`).join(", ");
    for (const c of cung) {
      const h = root.LaSoMoRong.daiHan(chart, nam).find((x) => x.branch_id === c.branchId);
      if (h && h.tu <= 90) dong.push({ ten: `Đại hạn đi qua cung ${c.cung}`, y: `${h.tu}–${h.den} tuổi (${h.tuNam}–${h.denNam})${h.dangO ? ", đang đi" : h.denNam < nam ? ", đã qua" : ""}.` });
    }
    const g = cd.ma === "hon-nhan" ? nhom[chart.heaven?.gender !== "Nữ" ? "tai" : "quan"] : nhom[cd.nhom?.[0]];
    if (g) { const ds = muoi.filter((x) => g.co.includes(x.thapThan)); if (ds.length) dong.push({ ten: `Năm chạm tới ${g.ten}`, y: `${ke(ds, (x) => x.thapThan)}.` }); }
    if (cd.sao && !(gia && ["su-nghiep", "hon-nhan"].includes(cd.ma))) { const ds = muoi.filter((x) => x.sao.some((s) => cd.sao.includes(s))); if (ds.length) dong.push({ ten: cd.saoY, y: `${ke(ds, cd.sao.length > 1 ? (x) => x.sao.filter((s) => cd.sao.includes(s)).join(", ") : null)}.` }); }
    const gap = (loai, ...tru) => muoi.filter((x) => x.quanHe.some((q) => q.loai === loai && coTru(q, ...tru)));
    const them = (nhan, ds) => { if (ds.length) dong.push({ ten: nhan, y: `${ke(ds)}.` }); };
    if (cd.ma === "hon-nhan") { them("Năm hợp với chi ngày (dễ gắn bó)", gap("Lục hợp", "Ngày")); them("Năm xung chi ngày (dễ xáo trộn, nên nhường nhau)", gap("Lục xung", "Ngày")); }
    if (cd.ma === "gia-dinh") them("Năm xung trụ năm hoặc trụ tháng (nhà cửa, họ hàng có việc phải lo)", gap("Lục xung", "Năm", "Tháng"));
    if (cd.ma === "suc-khoe") them("Năm xung trụ ngày (nên giữ sức, đừng ôm việc)", gap("Lục xung", "Ngày"));
    if (cd.ma === "ban-than") {
      const [y, m, d] = String(chart.normalized?.input_solar_datetime || "").slice(0, 10).split("-").map(Number), tuoi = nam + 0.5 - (y + (m - 1) / 12 + (d - 1) / 365);
      const v = (chart.bazi?.luck_cycles?.cycles || []).find((x) => tuoi >= x.start_age && tuoi < x.end_age);
      if (v) dong.push({ ten: `Đại vận Bát Tự đang đi, ${v.text} (${v.ten_god})`, y: yThapThan(v.ten_god) });
    }
    return dong;
  }

  // Đọc một chủ đề (0–6). Trả về dữ liệu, không dính tới trang.
  function doc(chart, i) {
    const cd = CHU_DE[i], t = chart?.combined_analysis?.topics?.[i];
    if (!cd || !t || !chart.bazi) return null;
    const nam = Number(chart.annual?.year), tuoi = nam - Number(chart.normalized?.chart_lunar_year) + 1, nho = tuoi >= 1 && tuoi < 16, gia = tuoi >= TUOI_GIA;
    const cung = (t.tu_vi_palaces || []).map((x) => root.OfflineReading.tomLuocCung(chart, x)).filter(Boolean);
    if (nho && cd.ma === "hon-nhan") return { ma: cd.ma, ten: t.topic, boQua: `Người xem mới ${tuoi} tuổi âm. Chuyện hôn nhân để sau, chưa nên đọc mục này.` };
    const r = root.BatTuMoRong.moRong(chart.bazi, nam), nhom = nhomSao(chart.bazi), bt = phanBatTu(cd, chart, r, nhom, gia);
    const ket = cd.ma === "ban-than"
      ? ["binh", `Tử Vi tả nét tính, Bát Tự đo sức. Ghép lại: ${thuong(cauDau(cung[0]?.chinh[0]?.y))}; ${SUC[chart.bazi.day_master?.preliminary_strength]?.[1] || "sức chưa rõ"}.`]
      : doiChieu(theTuVi(cung[0]), bt.the, gia ? { ...cd.loi, ...LOI_GIA[cd.ma] } : cd.loi);
    return {
      ma: cd.ma, ten: t.topic, ghiChu: nho && THIEN_HUONG.has(cd.ma) ? "Lá số của trẻ nhỏ: đọc như thiên hướng khi lớn lên, chưa phải chuyện bây giờ." : gia && ["su-nghiep", "hon-nhan"].includes(cd.ma) ? "Người xem đã lớn tuổi: đọc để nhìn lại quãng đời đã qua, không phải lời giục làm thêm." : "",
      cung, batTu: bt.dong, ket: { loai: ket[0], y: ket[1] }, thoiDiem: phanThoiDiem(cd, chart, r, cung, nhom, gia),
      nenLam: nho ? [cd.tre] : gia && cd.gia ? [cd.gia] : [...new Set(cung.filter((c, k) => k === 0 || c.cung !== "Mệnh").map((c) => c.nenLam).filter(Boolean))], nhom: Object.values(nhom),
    };
  }

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NHAN = { khop: ["lich-tot", "Thuận"], giu: ["lich-xau", "Cần giữ"], khac: ["lich-kha", "Hai bên khác nhau"], binh: ["lich-binh", "Tùy cách làm"] };
  const li = (ds) => `<ul>${ds.map((x) => `<li><b>${esc(x.ten)}${/[.:]$/.test(x.ten) ? "" : ":"}</b> ${esc(x.y)}</li>`).join("")}</ul>`;
  function html(chart, i) {
    const d = doc(chart, i);
    if (!d) return '<section class="combined-report card"><p class="muted">Chưa đủ dữ liệu cho chủ đề này.</p></section>';
    if (d.boQua) return `<section class="combined-report card"><h2>${esc(d.ten)}</h2><p>${esc(d.boQua)}</p></section>`;
    const [lop, nhan] = d.ma === "ban-than" ? ["lich-binh", "Ghép hai bên"] : NHAN[d.ket.loai];
    const cung = d.cung.map((c, k) => {
      const dua = c.manh.length ? `<b>Chỗ dựa:</b> ${esc(c.manh.join(", "))}. ` : "", giu = c.yeu.length ? `<b>Cần giữ:</b> ${esc(c.yeu.join(", "))}.` : "";
      return `<h4>${esc(c.cung)} (${esc(c.chi)})</h4>${k === 0 || c.cung !== "Mệnh" ? li(c.chinh) : ""}<p>${dua}${giu}${dua || giu ? "" : "Không có sao nổi bật."}</p><button type="button" class="nut-chu" data-xem-cung="${Number(c.branchId)}">Đọc đủ cung ${esc(c.cung)}</button>`;
    }).join("");
    const bang = d.nhom.map((g) => `<tr><td><b>${esc(g.ten)}</b><br><small>${esc(g.la)}</small></td><td>${esc(g.hanh)}</td><td>${phay(g.phan)}%, ${MUC[g.muc]}</td><td>${g.canThem ? "đang cần" : "—"}</td></tr>`).join("");
    return `<section class="combined-report card th-chu-de"><h2>${esc(d.ten)}</h2>
      ${d.ghiChu ? `<p class="lich-note">${esc(d.ghiChu)}</p>` : ""}
      <p class="th-ket"><span class="lich-badge ${lop}">${nhan}</span> ${esc(d.ket.y)}</p>
      <div class="th-cot"><article class="system-column"><h3>Tử Vi nói</h3>${cung}</article><article class="system-column"><h3>Bát Tự nói</h3>${li(d.batTu)}</article></div>
      ${d.thoiDiem.length ? `<h3>Thời điểm đáng chú ý</h3>${li(d.thoiDiem)}` : ""}
      ${d.nenLam.length ? `<h3>Nên làm</h3><ul>${d.nenLam.map((x) => `<li>${esc(x.charAt(0).toLocaleUpperCase("vi") + x.slice(1))}</li>`).join("")}</ul>` : ""}
      <details class="lich-giai-thich"><summary>Số liệu Bát Tự dùng để so</summary><div class="vh-scroll"><table class="vh-table"><thead><tr><th>Nhóm</th><th>Hành</th><th>Tỉ trọng</th><th>Cân bằng</th></tr></thead><tbody>${bang}</tbody></table></div>
        <p class="lich-note">Chia đều thì mỗi nhóm 20%. “Ít” là dưới 11%, “nhiều” là trên 29%. “Đang cần” là hành giúp cân bằng tính sơ bộ, không thay cho người học sâu.</p></details>
    </section>`;
  }

  if (typeof document !== "undefined") document.addEventListener?.("click", (e) => {
    const b = e.target.closest?.("[data-xem-cung]");
    if (b) root.LaSoUI?.moCung?.(Number(b.dataset.xemCung));
  });

  root.TongHop = Object.freeze({ VERSION, CHU_DE, NHOM, nhomSao, doiChieu, doc, html });
})(typeof window !== "undefined" ? window : globalThis);
