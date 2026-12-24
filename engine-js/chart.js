/* Lập lá số đầy đủ (Tử Vi + Bát Tự + lưu niên + đối chiếu), chép đúng tuvi_engine/chart.py, integration.py và models.py. */
(function (root) {
  "use strict";
  const isNode = typeof module !== "undefined" && module.exports;
  const E = root.TuViEngineJS || {};
  const A = isNode ? require("./am-duong.js") : E.AmDuong;
  const H = isNode ? require("./lich-hnd.js") : E.LichHND;
  const D = isNode ? require("./dia-ban.js") : E.DiaBan;
  const C = isNode ? require("./chart-core.js") : E.ChartCore;
  const B = isNode ? require("./bazi.js") : E.Bazi;
  const P = isNode ? require("./py.js") : E.Py;
  const { diaChi, thienCan, pmod } = A;

  const ENGINE_VERSION = "web-tuvi-bazi-1.12.0+fixed-branch-frame+reference-annual-9-stars+luu-tu-hoa+gemini";
  const PROMPT_PROFILE_VERSION = "practical-clear-v1.15-sequential";
  const BRANCH_ELEMENTS = { 1: "Thủy", 2: "Thổ", 3: "Mộc", 4: "Mộc", 5: "Thổ", 6: "Hỏa", 7: "Hỏa", 8: "Thổ", 9: "Kim", 10: "Kim", 11: "Thổ", 12: "Thủy" };
  const PALACE_NAMES = ["Mệnh", "Phụ mẫu", "Phúc đức", "Điền trạch", "Quan lộc", "Nô bộc", "Thiên di", "Tật Ách", "Tài Bạch", "Tử tức", "Phu thê", "Huynh đệ"];
  const FIXED = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];
  const BRANCH_ID_BY_NAME = {}; for (let i = 1; i <= 12; i++) BRANCH_ID_BY_NAME[diaChi[i].tenChi] = i;
  const nb = (v) => pmod(Math.trunc(v) - 1, 12) + 1;
  const referenceBranch = (legacy) => nb(legacy);
  const fold = (t) => (t || "").normalize("NFD").replace(/\p{Mn}/gu, "").toLowerCase();

  function buildChartId(gender, y, m, d, h) {
    const g = gender === 1 ? 0 : 1, yc = pmod(y - 1984, 60);
    return ((((g * 60 + yc) * 12 + (m - 1)) * 30 + (d - 1)) * 12 + (h - 1)) + 1;
  }
  function extractLegacyPalaces(board) {
    return board.thapNhiCung.slice(1).map((item) => {
      const stars = item.cungSao.map((s) => ({ ...s }));
      for (const s of stars) { s.nature = C.starNature(s); s.element_name = C.starElementName(s); s.element_color = C.starColor(s); }
      const k = (s) => [s.saoLoai === 1 ? 0 : 1, s.saoLoai ?? 99, s.saoID ?? 999];
      stars.sort((a, b) => { const x = k(a), y = k(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; });
      return { branch_id: item.cungSo, branch_name: item.cungTen, element: item.hanhCung, palace_name: item.cungChu ?? "", is_body: Boolean(item.cungThan ?? false),
        major_limit: Math.trunc(item.cungDaiHan ?? 0), minor_limit: String(item.cungTieuHan ?? ""), has_tuan: Boolean(item.tuanTrung ?? false),
        has_triet: Boolean(item.trietLo ?? false), stars, annual_stars: [] };
    });
  }
  function palaceNameAt(branch, menh) {
    return PALACE_NAMES[pmod(FIXED.indexOf(nb(branch)) - FIXED.indexOf(nb(menh)), 12)];
  }
  function validateFixed(palaces, menh) {
    const by = new Map(palaces.map((p) => [Math.trunc(p.branch_id), p]));
    const mi = FIXED.indexOf(nb(menh));
    PALACE_NAMES.forEach((exp, off) => {
      const b = FIXED[(mi + off) % 12], p = by.get(b);
      if (!p) throw new Error(`Thiếu địa chi cố định ${diaChi[b].tenChi}`);
      if (p.palace_name.toLowerCase() !== exp.toLowerCase()) throw new Error(`Sai cung chức tại ${diaChi[b].tenChi}: cần ${exp}, nhận ${p.palace_name}`);
    });
    if (by.get(nb(menh)).palace_name.toLowerCase() !== "mệnh") throw new Error("Cung Mệnh không nằm trên địa chi Mệnh đã tính");
  }
  function transformMinor(m) {
    const id = BRANCH_ID_BY_NAME[String(m)];
    return id ? diaChi[referenceBranch(id)].tenChi : String(m || "");
  }
  function transformPalaces(palaces, menh) {
    return palaces.map((p) => {
      const nbr = referenceBranch(p.branch_id);
      return { branch_id: nbr, branch_name: diaChi[nbr].tenChi, element: BRANCH_ELEMENTS[nbr], palace_name: palaceNameAt(nbr, menh), is_body: p.is_body,
        major_limit: p.major_limit, minor_limit: transformMinor(p.minor_limit), has_tuan: p.has_tuan, has_triet: p.has_triet, stars: p.stars, annual_stars: p.annual_stars };
    }).sort((a, b) => a.branch_id - b.branch_id);
  }
  function transformAnnual(annual) {
    for (const it of annual.placements || []) {
      const old = Math.trunc(it.branch_id ?? 1), nw = referenceBranch(old);
      it.legacy_branch_id = old; it.branch_id = nw; it.branch = diaChi[nw].tenChi;
    }
    annual.display_coordinate = "standard_fixed_branch_frame";
  }
  const p2 = (x) => String(x).padStart(2, "0");
  const dmy = (d) => `${p2(d.d)}/${p2(d.m)}/${String(d.y).padStart(4, "0")}`;
  const REL = { "1": "Bản Mệnh sinh Cục", "-1": "Bản Mệnh khắc Cục", "-j": "Cục khắc Bản Mệnh", "j": "Cục sinh Bản Mệnh", "0": "Cục hòa Bản Mệnh" };

  function buildHeaven(data, n, board, palaces) {
    const [canThang, canNam, chiNam] = A.ngayThangNamCanChi(n.chart_lunar_day, n.chart_lunar_month, n.chart_lunar_year, false, 7);
    const [canNgay, chiNgay] = A.canChiNgay(n._eff.d, n._eff.m, n._eff.y, true, 7);
    let canGio = pmod(pmod((H.jdFromDate(n._eff.d, n._eff.m, n._eff.y) - 1) * 2, 10) + n.hour_branch, 10);
    if (canGio === 0) canGio = 10;
    const cuc = A.nguHanh(A.timCuc(board.cungMenh, canNam));
    const menhId = A.nguHanh(A.nguHanhNapAm(chiNam, canNam)).id;
    const relationText = REL[String(A.sinhKhac(menhId, cuc.id))] ?? "Quan hệ Mệnh–Cục chưa xác định";
    const displayMenh = referenceBranch(board.cungMenh), displayThan = referenceBranch(board.cungThan);
    // Thuận lý: tuổi Dương an Mệnh ở cung Dương, tuổi Âm an Mệnh ở cung Âm; không xét giới tính.
    const menhYY = displayMenh % 2 === 1 ? 1 : -1;
    const body = palaces.find((p) => p.is_body);
    const monthBranch = pmod(n.chart_lunar_month + 1, 12) + 1;
    return {
      name: data.name || "Không ghi tên",
      gender: data.gender === 1 ? "Nam" : "Nữ",
      input_time: `${dmy(n._input)} ${p2(n._hour)}:${p2(n._minute)}`,
      solar_date: dmy(n._eff),
      lunar_date: `${n.lunar_day}/${n.lunar_month}/${n.lunar_year}` + (n.lunar_leap ? " nhuận" : ""),
      chart_lunar_date: `${n.chart_lunar_day}/${n.chart_lunar_month}/${n.chart_lunar_year}`,
      year_can_chi: `${thienCan[canNam].tenCan} ${diaChi[chiNam].tenChi}`,
      month_can_chi: `${thienCan[canThang].tenCan} ${diaChi[monthBranch].tenChi}`,
      day_can_chi: `${thienCan[canNgay].tenCan} ${diaChi[chiNgay].tenChi}`,
      hour_can_chi: `${thienCan[canGio].tenCan} ${diaChi[n.hour_branch].tenChi}`,
      ban_menh: A.nguHanhNapAm(chiNam, canNam, true),
      cuc: cuc.tenCuc,
      menh_cuc_relation: relationText,
      am_duong_year: thienCan[canNam].amDuong === 1 ? "Dương" : "Âm",
      am_duong_menh: menhYY === thienCan[canNam].amDuong ? "Âm dương thuận lý" : "Âm dương nghịch lý",
      menh_chu: diaChi[chiNam].menhChu,
      than_chu: diaChi[chiNam].thanChu,
      menh_branch: displayMenh, than_branch: displayThan, legacy_menh_branch: board.cungMenh, legacy_than_branch: board.cungThan,
      than_cu: body ? body.palace_name : "",
      major_limit_direction: thienCan[canNam].amDuong * data.gender === 1 ? "Thuận" : "Nghịch",
      rolled_at_23: n.rolled_at_23,
      time_rule: "Dùng trực tiếp giờ nhập; không hiệu chỉnh giờ mặt trời. Âm lịch tính theo múi giờ UTC+7.",
      tu_hoa_method: data.tu_hoa_method,
      placement_profile: data.placement_profile,
      palace_direction: "Khung địa chi cố định: Dần → Mão → Thìn → Tỵ → Ngọ → Mùi → Thân → Dậu → Tuất → Hợi → Tý → Sửu; từ Mệnh đi tiếp Phụ Mẫu, Phúc Đức...",
      coordinate_rule: "Không xoay địa bàn theo giờ sinh. Cung Mệnh lấy trực tiếp từ công thức an Mệnh gốc; 11 cung chức an tiếp theo khung địa chi cố định. Tiểu hạn chỉ là lớp hạn riêng.",
      placement_profile_label: { tracuutuvi_reference: "Theo hai lá số tham chiếu TraCuuTuVi", legacy_v1: "Quy tắc legacy v1.0" }[data.placement_profile] ?? data.placement_profile,
      rule_profile: { nam_phai_viet: "Nam phái Việt (cấu hình dự án): Canh Đồng Khoa/Âm Kỵ; Nhâm Tả Phụ Khoa",
        toan_thu: "Tử Vi Đẩu Số Toàn Thư: Canh Đồng Khoa/Âm Kỵ; Nhâm Thiên Phủ Khoa",
        toan_tap: "Tử Vi Đẩu Số Toàn Tập: Canh Thái Âm Khoa/Thiên Đồng Kỵ; Nhâm Tả Phụ Khoa" }[data.tu_hoa_method] ?? data.tu_hoa_method,
      star_placement_audit: { status: "standard_formula_regression_checked",
        verified_scope: ["Công thức an Mệnh theo tháng âm và giờ địa chi", "Khung 12 địa chi cố định không xoay", "12 cung chức an từ Mệnh theo Dần-Mão-Thìn-...-Sửu",
          "Cung Thân giữ đúng địa chi engine gốc", "Tiểu hạn độc lập với cung chức"],
        pending_rules: ["Chưa đủ mẫu độc lập để chứng minh toàn bộ 518.400 tổ hợp", "Một số bảng miếu-vượng phụ tinh vẫn có dị bản"] },
    };
  }

  /* ---- integration.py ---- */
  const ELEMENTS = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  function relationFor(chart, name) {
    const t = fold(name), p = chart.palaces.find((x) => fold(x.palace_name) === t);
    return p ? (chart.relations[String(p.branch_id)] ?? null) : null;
  }
  function extractElement(text) { const f = fold(text); return ELEMENTS.find((e) => f.includes(fold(e))) ?? null; }
  function tgGroup(dist, ns) {
    const items = {}; let s = 0;
    for (const x of ns) { items[x] = dist[x] ?? 0.0; s += items[x]; }
    return { items, total: P.round(s, 2) };
  }
  function buildCombinedAnalysis(chart) {
    const bz = chart.bazi, dist = bz.ten_god_distribution, dm = bz.day_master, bal = bz.element_balance;
    const spouse = chart.input.gender === 1 ? ["Chính Tài", "Thiên Tài"] : ["Chính Quan", "Thất Sát"];
    const me = extractElement(chart.heaven.ban_menh ?? ""), ce = extractElement(chart.heaven.cuc ?? ""), de = dm.element, dom = bal.dominant;
    const signals = [];
    if (me) signals.push({ code: "MENH_NAP_AM_VS_DAY_MASTER", tu_vi: me, bat_tu: de, relation: me === de ? "Trùng hành" : "Khác hành",
      note: "Nạp âm năm sinh và Nhật chủ là hai lớp khác nhau; chỉ dùng làm tín hiệu đối chiếu." });
    if (ce) signals.push({ code: "CUC_VS_DAY_MASTER", tu_vi: ce, bat_tu: de, relation: ce === de ? "Trùng hành" : "Khác hành" });
    signals.push({ code: "CUC_VS_BAZI_DOMINANT", tu_vi: ce, bat_tu: dom, relation: ce === dom ? "Trùng hành" : "Khác hành" });
    const r = (x) => relationFor(chart, x);
    const topics = [
      { topic: "Bản thân và khí chất", tu_vi_palaces: ["Mệnh"], tu_vi_facts: [r("Mệnh")],
        bat_tu_facts: { day_master: dm, month_pillar: bz.pillars[1], element_balance: bal.percentages, peer_resource: tgGroup(dist, ["Tỷ Kiên", "Kiếp Tài", "Chính Ấn", "Thiên Ấn"]) } },
      { topic: "Sự nghiệp và năng lực làm việc", tu_vi_palaces: ["Quan Lộc", "Mệnh"], tu_vi_facts: [r("Quan Lộc"), r("Mệnh")],
        bat_tu_facts: { officer: tgGroup(dist, ["Chính Quan", "Thất Sát"]), resource: tgGroup(dist, ["Chính Ấn", "Thiên Ấn"]), output: tgGroup(dist, ["Thực Thần", "Thương Quan"]), luck_cycles: bz.luck_cycles } },
      { topic: "Tài chính và khả năng tạo nguồn lực", tu_vi_palaces: ["Tài Bạch", "Điền Trạch"], tu_vi_facts: [r("Tài Bạch"), r("Điền Trạch")],
        bat_tu_facts: { wealth: tgGroup(dist, ["Chính Tài", "Thiên Tài"]), output: tgGroup(dist, ["Thực Thần", "Thương Quan"]), wealth_element: ELEMENTS[(ELEMENTS.indexOf(de) + 2) % 5] } },
      { topic: "Hôn nhân và quan hệ gắn bó", tu_vi_palaces: ["Phu Thê"], tu_vi_facts: [r("Phu Thê")],
        bat_tu_facts: { day_branch_spouse_palace: bz.pillars[2].branch, spouse_ten_gods: tgGroup(dist, spouse), spouse_rule: "Nam xét Tài; Nữ xét Quan/Sát trong lớp đối chiếu sơ bộ." } },
      { topic: "Gia đình, nền tảng và phúc khí", tu_vi_palaces: ["Phụ Mẫu", "Phúc Đức", "Điền Trạch"], tu_vi_facts: [r("Phụ Mẫu"), r("Phúc Đức"), r("Điền Trạch")],
        bat_tu_facts: { year_pillar: bz.pillars[0], month_pillar: bz.pillars[1], resource: tgGroup(dist, ["Chính Ấn", "Thiên Ấn"]) } },
      { topic: "Sức khỏe và cân bằng thể chất", tu_vi_palaces: ["Tật Ách"], tu_vi_facts: [r("Tật Ách")],
        bat_tu_facts: { element_balance: bal.percentages, dominant_element: dom, weakest_element: bal.weakest, warning: "Chỉ là dữ kiện huyền học, không dùng chẩn đoán bệnh." } },
      { topic: "Môi trường xã hội và dịch chuyển", tu_vi_palaces: ["Thiên Di", "Nô Bộc"], tu_vi_facts: [r("Thiên Di"), r("Nô Bộc")],
        bat_tu_facts: { output: tgGroup(dist, ["Thực Thần", "Thương Quan"]), peer: tgGroup(dist, ["Tỷ Kiên", "Kiếp Tài"]), hour_pillar: bz.pillars[3] } },
    ];
    for (const t of topics) t.tu_vi_facts = t.tu_vi_facts.filter((x) => x);
    return { engine_version: "tuvi-bazi-bridge-0.6.0",
      principle: "Giữ Tử Vi và Bát Tự độc lập, chỉ đối chiếu theo từng chủ đề; không cộng thành một điểm số tuyệt đối.",
      cross_system_signals: signals, topics,
      ai_contract: { must_use_only_supplied_facts: true, must_separate_tu_vi_and_bat_tu_evidence: true, must_explain_agreement_and_conflict: true,
        must_not_invent_stars_pillars_or_relations: true, must_not_make_medical_legal_financial_certainties: true,
        recommended_structure: ["Dữ kiện Tử Vi", "Dữ kiện Bát Tự", "Điểm đồng quy", "Điểm khác biệt hoặc điều kiện hóa", "Kết luận có mức độ, không tuyệt đối"] } };
  }
  function promptProfileMetadata() {
    return { version: PROMPT_PROFILE_VERSION, style: "ngắn gọn, dễ hiểu, cân bằng, có điều kiện",
      available_prompts: ["Quan hệ một cung", "Quan hệ đủ 12 cung", "Tổng hợp một chủ đề Tử Vi + Bát Tự", "Báo cáo toàn bộ Tử Vi + Bát Tự", "Báo cáo tự động 15 bước: tổng quan, 12 cung, Bát Tự, kết luận"],
      safety: ["không kết luận tuyệt đối", "không chẩn đoán bệnh", "không trộn sao lưu niên với sao gốc", "không tự thêm dữ kiện"] };
  }
  const INPUT_KEYS = ["name", "gender", "calendar_type", "day", "month", "year", "hour", "minute", "is_leap_month", "bazi_month_method", "tu_hoa_method", "placement_profile", "annual_year"];
  const INPUT_DEF = { is_leap_month: false, bazi_month_method: "jieqi", tu_hoa_method: "nam_phai_viet", placement_profile: "tracuutuvi_reference", annual_year: 2026 };

  // Trả về đối tượng giống ChartData.to_dict() bên Python; n (bản chuẩn hóa) giữ trong thuộc tính ẩn _n.
  function generateChart(input) {
    const data = {}; for (const k of INPUT_KEYS) data[k] = input[k] ?? INPUT_DEF[k];
    const n = C.normalizeBirth(data);
    const board = D.lapDiaBan(n.chart_lunar_day, n.chart_lunar_month, n.chart_lunar_year, n.hour_branch, data.gender, false, 7, data.tu_hoa_method, data.placement_profile);
    const legacy = extractLegacyPalaces(board);
    const annual = C.buildAnnualLayer(data.annual_year, legacy, data.tu_hoa_method);
    const menh = referenceBranch(board.cungMenh);
    const palaces = transformPalaces(legacy, menh);
    validateFixed(palaces, menh);
    transformAnnual(annual);
    const relations = C.buildRelations(palaces);
    const heaven = buildHeaven(data, n, board, palaces);
    heaven.annual_year = annual.year; heaven.annual_year_can_chi = annual.year_can_chi;
    const chart = { chart_id: buildChartId(data.gender, n.chart_lunar_year, n.chart_lunar_month, n.chart_lunar_day, n.hour_branch), engine_version: ENGINE_VERSION,
      input: data, normalized: C.normalizedToDict(n), heaven, palaces, relations, bazi: B.generateBazi(data, n), combined_analysis: {}, annual };
    chart.combined_analysis = buildCombinedAnalysis(chart);
    chart.combined_analysis.prompt_profile = promptProfileMetadata();
    Object.defineProperty(chart, "_n", { value: n, enumerable: false });
    return chart;
  }

  const api = { ENGINE_VERSION, PROMPT_PROFILE_VERSION, buildChartId, referenceBranch, generateChart, promptProfileMetadata, fold };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.Chart = api;
  if (isNode) module.exports = api;
})(typeof self !== "undefined" ? self : this);
