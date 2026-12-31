/* Phần thêm cho tab So giờ sinh: sáu mặt còn lại của đời sống, các chặng mười năm và chỗ khác với giờ kề bên.
 * Lời lấy từ knowledge/luan-cung.js, chỉ giữ một hai câu cho gọn. Tệp này chỉ tính, gio-sinh.js trình bày. */
(function (root) {
  "use strict";
  if (typeof module !== "undefined" && module.exports && !root.LuanCung) require("./knowledge/luan-cung.js");
  const DAU = { M: "Miếu", V: "Vượng", "Đ": "Đắc", B: "Bình hòa", H: "Hãm" };
  const thuong = (s) => String(s || "").normalize("NFC").toLowerCase();
  const chuDau = (s) => s && s[0].toUpperCase() + s.slice(1);
  const thuongDau = (s) => s && s[0].toLowerCase() + s.slice(1);
  const chinhTinh = (p) => p.stars.filter((s) => s.nature === "main");
  const sang = (s) => ({ M: 3, V: 2, "Đ": 1, B: 0, H: -1 })[s.saoDacTinh] ?? 0;
  const tenSao = (s) => s.saoTen + (DAU[s.saoDacTinh] ? ` (${DAU[s.saoDacTinh]})` : "");
  const chan = (p) => [p.has_tuan && "Tuần", p.has_triet && "Triệt"].filter(Boolean);
  const cungTen = (chart, ten) => chart.palaces.find((p) => thuong(p.palace_name) === thuong(ten));
  const doiCung = (chart, p) => chart.palaces.find((q) => q.branch_id === (p.branch_id + 5) % 12 + 1);
  const tachCau = (s) => s.split(".").map((y) => y.trim()).filter(Boolean);

  function doc(chart, p) {
    const co = chinhTinh(p), q = co.length ? p : doiCung(chart, p);
    return { p, q, sao: (co.length ? co : chinhTinh(q)).sort((a, b) => sang(b) - sang(a)) };
  }
  // Cùng khuôn với bảy mục cũ: cung gốc trước, cung cho mượn sau.
  function canCu({ p, q, sao }) {
    const dong = (o, ds, muon) => ({ chi: o.branch_id, cung: o.palace_name, sao: ds.map((s) => s.saoTen), chan: chan(o), muon, han: undefined });
    const loi = (o, ds, muon) => `${o.palace_name} (${o.branch_name}) — ` + [muon && "không có sao chính, mượn cung đối diện " + muon, ...ds.map(tenSao), ...chan(o)].filter(Boolean).join(", ");
    const ds = p === q ? [[p, sao]] : [[p, [], q.palace_name], [q, sao]];
    return { duLieu: ds.map((x) => dong(...x)), duaVao: ds.map((x) => loi(...x)).join(" · ") };
  }

  /* ---------- Ý thêm cho một cung ---------- */
  const HOA = ["Hóa lộc", "Hóa quyền", "Hóa khoa", "Hóa kỵ"];
  function yThem(chart, ten, toiDa, tre) {
    const LC = root.LuanCung, p = cungTen(chart, ten), tenSaoCung = p.stars.map((s) => s.saoTen), ds = [];
    const ghi = (nhan, y, sao) => { if (y) ds.push({ nhan, y: chuDau(y.replace(/\.$/, "").replace("đầu tư cho con", "dành công cho con").replace("đầu tư liều", "làm ăn liều").replace("chắc chắn", "chắc tay")) + ".", duaVao: sao }); };
    if (ten === "Mệnh") {
      const d = LC.dongCung(tenSaoCung);
      if (d) ghi("Hai mặt trong tính nết", d.y, d.ten);
    } else for (const h of HOA) if (tenSaoCung.includes(h)) ghi(h === "Hóa kỵ" ? "Nên lưu ý" : "Điểm thuận", LC.tuHoa(h, ten), h);
    for (const c of LC.cap(tenSaoCung, ten)) {
      if (!c.du || (tre && c.co.includes("Thiên riêu"))) continue;
      // "Đắc địa thì..." chỉ đúng với một số lá số, nên bỏ vế đó.
      ghi(c.tot ? "Nét thuận" : "Nét riêng", c.y.split(";").filter((y) => !/đắc địa/i.test(y)).join(";"), c.co.join(", "));
    }
    return ds.slice(0, toiDa);
  }

  /* ---------- Sáu mục thêm ---------- */
  const MUC = [["Tử tức", "Con cái"], ["Tật ách", "Sức khỏe"], ["Thiên di", "Ra ngoài, đi xa"], ["Nô bộc", "Bạn bè, đồng nghiệp"], ["Điền trạch", "Nhà cửa"], ["Phúc đức", "Đời sống tinh thần"]];
  // Lời cho cha mẹ của trẻ dưới 16 tuổi: nếp chăm sức khỏe, khi ra ngoài, với bạn, góc ở nhà, lúc không vui.
  const TRE = {
    "Tử vi": ["Con hay cố quá sức khi được khen, nên nhắc nghỉ đúng giờ", "Ra ngoài con khá tự tin và dễ được người lớn quý", "Với bạn, con thích được giao vai chính", "Con muốn có góc riêng gọn gàng của mình", "Khi buồn, con cần được hỏi ý chứ không thích bị ra lệnh"],
    "Thiên cơ": ["Con hay nghĩ trước giờ ngủ, nên có nếp tắt màn hình sớm", "Con thích đi, ngồi yên lâu dễ bồn chồn", "Nhóm bạn của con hay thay đổi theo sở thích", "Góc học nên có chỗ để tháo lắp đồ chơi", "Con hay lo xa, giải thích rõ thì con yên lòng"],
    "Thái Dương": ["Con ham chơi ngoài nắng, nên nhắc uống nước và cho mắt nghỉ", "Ra ngoài con dễ được chú ý", "Con hay giúp bạn trước khi nghĩ tới mình", "Con hợp phòng thoáng, nhiều ánh sáng", "Con vui khi được góp sức vào việc chung"],
    "Vũ khúc": ["Con hợp vận động đều, nhớ đồ bảo hộ khi chơi mạnh", "Ở chỗ lạ con ít nói nhưng tự xoay xở được", "Con ít bạn mà chơi lâu", "Con thích đồ dùng bền, để đúng chỗ", "Con hay giấu chuyện buồn, nên hỏi nhẹ lúc chỉ có hai người"],
    "Thiên đồng": ["Con dễ ăn vặt và ngại vận động, nên chơi cùng con mỗi ngày", "Ra ngoài con dễ được giúp đỡ", "Con hòa đồng, ít khi giận bạn lâu", "Con thích góc ở êm ái, có đồ quen", "Con mau vui lại khi được vỗ về"],
    "Liêm trinh": ["Con dễ thức khuya vì mải việc mình thích, nên giữ giờ ngủ", "Ra ngoài con năng động, cần nhắc luật đi đường", "Con chọn bạn kỹ và ghét bị thất hứa", "Con muốn tự quyết cách bày phòng", "Con cần thời gian nguôi giận rồi mới nói chuyện được"],
    "Thiên phủ": ["Con ăn uống khá tốt, chỉ cần giữ chừng mực", "Con thích chuẩn bị đủ đồ rồi mới đi", "Con rộng rãi, hay chia đồ cho bạn", "Con giữ đồ cẩn thận, không thích bị xáo trộn", "Con yên lòng khi mọi việc theo nếp quen"],
    "Thái âm": ["Con ngủ nhạy, nên giữ phòng ấm và yên", "Đi xa con hay nhớ nhà", "Con tinh ý, hợp nhóm bạn nhỏ", "Con thích góc yên tĩnh, có đồ xinh xắn", "Con dễ tủi thân, cần được lắng nghe trước"],
    "Tham lang": ["Con dễ quên giờ ăn ngủ khi vui, nên có giờ cố định", "Ra ngoài con mau bắt chuyện", "Con nhiều bạn, chơi được với nhiều nhóm", "Góc ở của con hay đầy đồ đủ loại", "Con cần một môn năng khiếu để xả năng lượng"],
    "Cự môn": ["Con nên ăn đúng giờ và chăm răng miệng", "Ở chỗ lạ con hay hỏi nhiều", "Con góp ý thẳng, có lúc làm bạn phật ý", "Con cần một chỗ yên để đọc và tìm hiểu", "Con hay để bụng một câu nói, nên cho con kể hết"],
    "Thiên tướng": ["Con nên có nếp chăm da và tắm rửa đều", "Ra ngoài con lễ phép, dễ được tin", "Con hay đứng giữa giảng hòa cho bạn", "Con thích ở gọn, mặc đẹp", "Con hay chiều ý người khác, nên hỏi con thật sự muốn gì"],
    "Thiên lương": ["Con nên ăn chậm, đủ bữa", "Ra ngoài con dễ gặp người tốt bụng", "Con chơi được với bạn lớn tuổi hơn", "Con hợp nơi yên, gần ông bà", "Con hay lo cho người khác, cần được nhắc là con cứ chơi thoải mái"],
    "Thất sát": ["Con hiếu động, nhớ mũ và đồ bảo hộ khi chơi", "Con thích tự đi, tự làm ở chỗ mới", "Con trung thành với bạn nhưng khó bảo", "Con hợp chỗ rộng để chạy nhảy", "Khi bực, con dịu lại nhờ vận động"],
    "Phá quân": ["Sức con lên xuống theo nếp sinh hoạt, nên giữ giờ giấc", "Con thích nơi mới, đồ mới", "Bạn của con thay đổi khá nhanh", "Con hay bày ra, tháo ra rồi xếp lại", "Con ổn hơn khi được làm việc bằng tay"],
  };
  const TEN_TRE = { "Nô bộc": "Bạn bè", "Điền trạch": "Góc ở nhà" };

  function loiCung(s, ten) {
    const cau = tachCau(root.LuanCung.chinhTinh(s.saoTen, ten)
      .replace(/^(Chỗ tốt của sao này|Rất hợp cung này|Là sao giải bệnh): /, ""))
      .filter((y) => !/^Với (nam|nữ),/.test(y));
    // Vài lời gốc nêu cả hai trường hợp sáng và tối: chọn đúng một.
    if (ten === "Điền trạch" && s.saoTen === "Thái Dương") cau[1] = sang(s) > 0 ? "Nhà đất thường khá dần" : "Nhà đất phần lớn phải tự gây dựng";
    if (ten === "Nô bộc" && s.saoTen === "Thái âm") cau[1] = sang(s) < 0 ? "Nên giữ chuyện riêng cho mình" : "Dễ có người để tâm sự";
    return cau.map(chuDau);
  }
  function mucThem(chart, tre) {
    return MUC.filter(([ten]) => !tre || ten !== "Tử tức").map(([ten, nhan], i) => {
      const d = doc(chart, cungTen(chart, ten));
      const cau = tre ? d.sao.map((s) => TRE[s.saoTen][i])
        : d.sao.length > 1 ? d.sao.map((s) => loiCung(s, ten)[0]) : loiCung(d.sao[0], ten).slice(0, 2);
      return { ten: (tre && TEN_TRE[ten]) || nhan, y: cau.join(". ") + ".", ...canCu(d), them: tre ? [] : yThem(chart, ten, 1) };
    });
  }

  /* ---------- Các chặng mười năm: đã qua, hiện nay và hai chặng tới ---------- */
  const CHUYEN = {
    "Mệnh": "chuyện nếp sống, tính nết", "Phụ mẫu": "chuyện cha mẹ hoặc người trên", "Phúc đức": "chuyện họ hàng và đời sống tinh thần",
    "Điền trạch": "chuyện nhà cửa, chỗ ở", "Quan lộc": "chuyện nghề nghiệp, chức vụ", "Nô bộc": "chuyện bạn bè, đồng nghiệp", "Thiên di": "chuyện đi xa, đổi môi trường",
    "Tật ách": "chuyện sức khỏe, nếp sinh hoạt", "Tài bạch": "chuyện tiền bạc", "Tử tức": "chuyện con cái hoặc người mình dìu dắt", "Phu thê": "chuyện hôn nhân, chung sống", "Huynh đệ": "chuyện anh chị em, bạn thân",
  };
  const CHUYEN_NHO = { "Mệnh": "chuyện nếp ăn ở, tính nết", "Phụ mẫu": "chuyện cha mẹ, trường lớp", "Huynh đệ": "chuyện anh chị em, bạn học" };
  const TRO = ["Hóa lộc", "Hóa quyền", "Hóa khoa", "Lộc tồn", "Tả phù", "Hữu bật", "Thiên khôi", "Thiên việt", "Văn xương", "Văn Khúc"];
  const CAN = ["Hóa kỵ", "Địa không", "Địa kiếp", "Kình dương", "Đà la", "Hỏa tinh", "Linh tinh"];
  const chuyen = (ten, dau) => { const tim = (b) => Object.entries(b).find(([k]) => thuong(k) === thuong(ten))?.[1]; return (dau < 18 && tim(CHUYEN_NHO)) || tim(CHUYEN); };

  function chang(chart, namNay = new Date().getFullYear()) {
    const sinh = chart.normalized.chart_lunar_year, tuoiNay = namNay - sinh + 1;
    return [...chart.palaces].sort((a, b) => a.major_limit - b.major_limit).filter((p) => p.major_limit <= Math.min(80, Math.max(tuoiNay, 1) + 20)).map((p) => {
      const tu = p.major_limit, den = tu + 9, d = doc(chart, p);
      const phu = p.stars.filter((s) => TRO.includes(s.saoTen) || CAN.includes(s.saoTen));
      const diem = d.sao.reduce((t, s) => t + Math.sign(sang(s)), 0) + phu.reduce((t, s) => t + (TRO.includes(s.saoTen) ? 1 : -1), 0) - (chan(p).length ? 1 : 0);
      const nhip = diem > 0 ? "khá thuận" : diem < 0 ? "nhiều chỗ phải gắng" : "lúc thuận lúc chậm";
      const luc = tuoiNay > den ? "qua" : tuoiNay >= tu ? "nay" : "toi", c = chuyen(p.palace_name, tu);
      const y = luc === "qua" ? `Đối chiếu xem lúc đó có nổi rõ ${c} không; nhịp chung ${nhip}.`
        : luc === "nay" ? `Đang nổi ${c}; nhịp chung ${nhip}.` : `Có thể nổi ${c}; nhịp chung ${nhip}.`;
      return { tu, den, namTu: sinh + tu - 1, namDen: sinh + den - 1, cung: p.palace_name, luc, chuyen: c, y,
        duaVao: canCu(d).duaVao + (phu.length ? ", " + phu.map((s) => s.saoTen).join(", ") : "") };
    });
  }

  /* ---------- Khác giờ kề bên ---------- */
  const NET = ["dang", "tinh", "hopViec"];
  function nhanRa(ds, i) {
    const x = ds[i], ke = [ds[i - 1], ds[i + 1]].filter(Boolean);
    const khac = ke.map((k) => {
      const y = NET.filter((t) => x[t] !== k[t]).slice(0, 2).map((t) => `ở đây ${thuongDau(x[t])}, bên kia ${thuongDau(k[t])}`);
      if (y.length < 2 && x.thanCu !== k.thanCu) y.push(`Thân ở đây cư ${x.thanCu}, bên kia cư ${k.thanCu}`);
      return { ten: k.ten, y };
    }).filter((k) => k.y.length);
    const rieng = (f) => ke.some((k) => f(k) !== f(x));
    const hoi = [];
    if (rieng((k) => k.dang)) hoi.push(`Nhìn ngoài có phải ${thuongDau(x.dang)} không?`);
    if (rieng((k) => k.tinh)) hoi.push(`Từ nhỏ có phải đã ${thuongDau(x.tinh)} không?`);
    // Chặng gần nhất đã sống đủ lâu để nhớ.
    const c = x.chang.filter((o) => o.luc === "qua" && o.tu >= 10).at(-1);
    if (c && rieng((k) => k.chang.some((o) => o.namTu === c.namTu && o.cung === c.cung))) hoi.push(`Khoảng ${c.namTu}–${c.namDen} có nổi rõ ${c.chuyen} không?`);
    return { khac, hoi };
  }

  const api = { yThem, mucThem, chang, nhanRa };
  root.GioSinhChiTiet = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
