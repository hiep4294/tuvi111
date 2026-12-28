"use strict";

/*
 * Báo cáo luận giải tạo ngay trên máy, không cần mạng.
 * Vị trí sao và số liệu lấy nguyên từ bộ máy lập lá số; tệp này chỉ ghép lời giải thích, không an lại sao.
 * Lời nằm trong: knowledge/y-nghia-sao.js (nghĩa sao), knowledge/luan-cung.js (sao theo cung),
 * cach-cuc.js (bộ sao), la-so-mo-rong.js (đại hạn, cân lượng...), bat-tu-mo-rong.js (Bát Tự).
 * Thiếu tệp nào thì bỏ phần đó, không làm hỏng cả báo cáo.
 */
(function installOfflineReading() {
  const VERSION = "3.0.0";
  const PALACE_ORDER = Object.freeze([
    "Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc",
    "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ",
  ]);
  const ROMAN = Object.freeze(["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"]);

  // Việc nên làm ở mỗi cung, theo thứ tự PALACE_ORDER.
  const NEN_LAM = Object.freeze([
    "để ý cách mình phản ứng khi bị ép và khi phải chọn; đó là chỗ dễ sửa nhất.",
    "nói rõ mong muốn và giới hạn với cha mẹ, hỏi thăm đều thay vì đợi có việc.",
    "giữ giờ ngủ, có một việc làm lòng mình nhẹ và làm đều mỗi tuần.",
    "trước khi mua bán nhà đất, kiểm tra giấy tờ và chỉ vay mức vẫn trả được khi mất thu nhập 6 tháng.",
    "chọn kiểu làm hợp mình (một mình hay theo nhóm, ổn định hay hay đổi), đừng tự khóa vào một nghề.",
    "giao việc có hạn, có ghi lại; không đoán lòng người khác bằng lá số.",
    "so mình khi ở nhà và khi đi xa, nơi nào làm được việc hơn thì tăng thời gian ở đó.",
    "khám sức khỏe định kỳ; có triệu chứng thì gặp bác sĩ, không dựa vào lá số.",
    "ghi thu chi ba tháng, để riêng khoản dự phòng đủ sống 3–6 tháng.",
    "dành thời gian nghe con; lá số không nói được chuyện sinh nở hay giới tính con.",
    "nói ra điều mình cần trước khi giận; không suy đoán bạn đời bằng lá số.",
    "chuyện tiền bạc với anh em nên viết ra giấy.",
  ]);

  // Lá số trẻ dưới 16 tuổi: lời dặn cho cha mẹ, cùng thứ tự 12 cung ở trên.
  const NEN_LAM_TRE = Object.freeze([
    "để ý trẻ vui, giận, sợ vì điều gì; khen chỗ trẻ đã cố gắng, đừng so với bạn.",
    "cha mẹ nói cùng một ý trước mặt trẻ; mỗi ngày có một lúc ngồi nghe trẻ kể.",
    "giữ giờ ngủ đều, bớt màn hình, cho trẻ một việc làm trẻ thấy yên lòng.",
    "cho trẻ một góc riêng để tự giữ gọn; nhà cửa là việc của người lớn.",
    "cho thử nhiều môn, xem trẻ mê việc gì lâu nhất; chưa cần chọn nghề.",
    "biết bạn thân của trẻ là ai; dạy trẻ nói không khi bị rủ làm điều sai.",
    "tập cho trẻ tự chuẩn bị đồ, nhớ số điện thoại người nhà khi ra ngoài.",
    "theo lịch tiêm và khám định kỳ; có triệu chứng thì đưa đi bác sĩ, không dựa vào lá số.",
    "tập cho trẻ giữ một khoản nhỏ, chia phần tiêu và phần để dành.",
    "để sau; lúc này chỉ cần cho trẻ chơi và chăm em nhỏ, vật nuôi cho biết thương người khác.",
    "để sau; lúc này dạy trẻ tôn trọng bạn và giữ an toàn thân thể.",
    "chia việc công bằng giữa anh chị em, đừng bắt đứa lớn nhường mãi.",
  ]);
  const Y_TRE = { "tai bach": "cách trẻ giữ đồ, tiêu tiền; sau này là chuyện tiền bạc.", "quan loc": "việc học; sau này là nghề nghiệp.", "no boc": "bạn bè, bạn học.", "tu tuc": "chuyện con cái, để sau này.", "phu the": "chuyện vợ chồng, để sau này.", "dien trach": "nhà ở, chỗ học, chỗ ngủ." };
  const laTre = (chart, nam) => { const t = tuoiAm(chart, nam); return t >= 1 && t < 16; };
  const nenLam = (chart, index) => (laTre(chart) ? NEN_LAM_TRE : NEN_LAM)[index] || "";
  const deSau = (chart, cung, nam) => laTre(chart, nam) && ["phu the", "tu tuc"].includes(normalize(cung));
  const yCung = (chart, cung, nam) => (laTre(chart, nam) && Y_TRE[normalize(cung)]) || thuong(du.cung?.yCung?.(cung) || "");

  const du = {
    get sao() { return window.YNghiaSao; },
    get cung() { return window.LuanCung; },
    get phu() { return window.PhuTinhCung; },
    get cach() { return window.CachCuc; },
    get moRong() { return window.LaSoMoRong; },
    get batTu() { return window.BatTuMoRong; },
  };

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLocaleLowerCase("vi")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[char]);
  }

  /* ---------- Đọc dữ liệu sao ---------- */
  const starName = (star) => String(star?.saoTen || star?.name || star?.label || "").trim();
  const nghia = (ten) => du.sao?.tim?.(ten) || null;
  const nhom = (star) => nghia(starName(star))?.nhom || "";
  const laHoa = (star) => /^hóa\s/i.test(starName(star)) || star?.nature === "transformation";
  const chinhTinh = (palace) => (palace?.stars || []).filter((star) => star?.nature === "main");
  const tuHoa = (palace) => (palace?.stars || []).filter(laHoa);
  const trangSinh = (palace) => (palace?.stars || []).find((star) => star?.nature === "trang_sinh") || null;
  const caiTen = (cung) => du.cung?.tenCung?.(cung) || String(cung || "");
  const thuong = (text) => { const s = String(text || ""); return s.charAt(0).toLocaleLowerCase("vi") + s.slice(1); };
  const boCham = (text) => String(text || "").replace(/[.\s]+$/, "");
  const cauDau = (text) => boCham((/^.*?[.;](?=\s|$)/.exec(String(text || "")) || [String(text || "")])[0].replace(/;$/, ""));

  // Độ sáng: bộ máy ghi một chữ (M, V, Đ, B, H); cũng nhận chữ đầy đủ.
  function doSang(star) {
    const v = String(star?.saoDacTinh || star?.dignity || "").trim();
    if (!v) return null;
    const bang = du.sao?.DO_SANG || {};
    return bang[v] || Object.values(bang).find((x) => normalize(x.ten) === normalize(v)) || { ten: v, muc: 0, y: "" };
  }
  function tenSao(star) {
    const d = doSang(star);
    return d ? `${starName(star)} (${d.ten})` : starName(star);
  }

  function timCung(chart, name) {
    const target = normalize(name);
    return (chart?.palaces || []).find((palace) => normalize(palace?.palace_name) === target) || null;
  }
  const cungTheoChi = (chart, id) => (chart?.palaces || []).find((palace) => palace?.branch_id === id) || null;
  const xoay = (id, n) => (((id - 1 + n) % 12) + 12) % 12 + 1;
  const tuanTriet = (palace) => [palace?.has_tuan ? "Tuần" : "", palace?.has_triet ? "Triệt" : ""].filter(Boolean);
  const namXem = (chart) => Number(chart?.annual?.year || chart?.heaven?.annual_year);
  const tuoiAm = (chart, nam = namXem(chart)) => nam - Number(chart?.normalized?.chart_lunar_year) + 1;

  /* ---------- Một cung ---------- */
  function dongSao(palace) {
    const theo = [
      ...chinhTinh(palace), ...tuHoa(palace),
      ...(palace?.stars || []).filter((s) => s?.nature === "bad" || nhom(s) === "sat"),
      ...(palace?.stars || []).filter((s) => s?.nature === "good"),
      trangSinh(palace), ...(palace?.stars || []),
    ].filter(Boolean);
    const thay = new Set(), ra = [];
    for (const star of theo) {
      const key = starName(star);
      if (!key || thay.has(key)) continue;
      thay.add(key); ra.push(tenSao(star));
      if (ra.length >= 8) break;
    }
    if (!chinhTinh(palace).length) ra.unshift("Vô chính diệu");
    return ra.join(" – ");
  }

  // Bỏ câu chỉ dành cho giới còn lại ("Với nữ, …", "Với nam, …").
  const theoGioi = (chart, text) => String(text || "").replace(chart?.heaven?.gender === "Nữ" ? /Với nam, [^.]*\.\s*/g : /Với nữ, [^.]*\.\s*/g, "").trim();

  function motSaoChinh(chart, star, cung) {
    const o = nghia(starName(star)), d = doSang(star), dong = theoGioi(chart, du.cung?.chinhTinh?.(starName(star), cung) || o?.y);
    const sang = !o || !d ? "" : d.muc >= 1 ? ` Nét chung khi sao sáng: ${thuong(o.sang)}` : d.muc < 0 ? ` Nét chung khi sao tối: ${thuong(o.toi)}` : " Độ sáng trung bình, tùy các sao đi cùng.";
    return `- **${tenSao(star)}:** ${dong}${sang}`;
  }

  function phanChinhTinh(chart, palace, cung) {
    const ds = chinhTinh(palace);
    if (ds.length) {
      const dong = ds.map((star) => motSaoChinh(chart, star, cung));
      const doi = du.cung?.dongCung?.(ds.map(starName));
      if (doi) dong.push(`- **Hai sao đứng chung (${doi.ten}):** ${doi.y}`);
      return ["**Sao chính**", ...dong].join("\n");
    }
    const dong = [`**Cung không có sao chính (vô chính diệu).** ${du.cung?.voChinhDieu?.(cung) || "Đọc theo cung đối diện và hai cung tam hợp."}`];
    const doi = cungTheoChi(chart, xoay(palace.branch_id, 6)), muon = chinhTinh(doi);
    if (muon.length) dong.push("", `Mượn sao của cung đối diện là ${caiTen(doi.palace_name)}, lực nhẹ hơn sao đứng tại chỗ:`, ...muon.map((star) => `- **${tenSao(star)}:** ${theoGioi(chart, du.cung?.chinhTinh?.(starName(star), cung) || nghia(starName(star))?.y)}`));
    return dong.join("\n");
  }

  function phanSaoPhu(palace, cung) {
    const sao = palace?.stars || [], cap = du.cung?.cap?.(sao.map(starName), cung) || [], trongCap = new Set(cap.flatMap((c) => c.co.map(normalize)));
    const conLai = sao.filter((s) => !["main", "trang_sinh"].includes(s?.nature) && !laHoa(s) && !trongCap.has(normalize(starName(s))));
    const ghiCap = (c) => `- **${sao.filter((s) => c.co.some((x) => normalize(x) === normalize(starName(s)))).map(tenSao).join(", ")}:** ${c.y}`;
    const ghiSao = (s) => {
      const o = nghia(starName(s)), d = doSang(s), xem = o?.xem || "", hopDoSang = d && ((d.muc >= 1 && /đắc địa|sáng/i.test(xem)) || (d.muc < 0 && /hãm/i.test(xem)));
      return `- **${tenSao(s)}:** ${du.phu?.loi?.(starName(s), cung) || o?.y || "chưa có lời giải thích."}${hopDoSang ? ` ${xem}` : ""}`;
    };
    const tot = [...cap.filter((c) => c.tot).map(ghiCap), ...conLai.filter((s) => s?.nature === "good").map(ghiSao)];
    const xau = [...cap.filter((c) => !c.tot).map(ghiCap), ...conLai.filter((s) => s?.nature === "bad").map(ghiSao)];
    const khac = conLai.filter((s) => !["good", "bad"].includes(s?.nature)).map(ghiSao);
    return [["**Sao nâng đỡ**", tot], ["**Sao thử thách**", xau], ["**Sao khác**", khac]].filter(([, ds]) => ds.length).map(([t, ds]) => [t, ...ds].join("\n")).join("\n\n");
  }

  function tomCung(palace) {
    const sao = [...chinhTinh(palace), ...tuHoa(palace)].map(tenSao);
    return `${caiTen(palace.palace_name)} (${palace.branch_name}): ${[...(chinhTinh(palace).length ? [] : ["không có sao chính"]), ...sao, ...tuanTriet(palace)].join(", ")}`;
  }

  function phanCungLienQuan(chart, palace) {
    const lay = (n) => cungTheoChi(chart, xoay(palace.branch_id, n));
    const doi = lay(6), tam = [lay(4), lay(8)].filter(Boolean), ben = [lay(-1), lay(1)].filter(Boolean);
    const nhi = cungTheoChi(chart, xoay(15 - palace.branch_id, 0)); // Tý–Sửu, Dần–Hợi, Mão–Tuất, Thìn–Dậu, Tỵ–Thân, Ngọ–Mùi
    if (!doi || tam.length < 2) return "";
    const dong = ["**Các cung cùng ảnh hưởng**", `- Đối diện: ${tomCung(doi)}.`, `- Tam hợp: ${tam.map(tomCung).join("; ")}.`];
    if (nhi) dong.push(`- Nhị hợp: ${tomCung(nhi)}.`);
    if (ben.length === 2) dong.push(`- Hai bên: ${ben.map(tomCung).join("; ")}.`);
    return dong.join("\n");
  }

  const TUAN_Y = "Tuần như tấm màn: che bớt, làm chậm cả điều hay lẫn điều dở, nhẹ dần theo tuổi.";
  const TRIET_Y = "Triệt như cắt ngang: lúc trẻ hay bị gián đoạn, ngoài 30 tuổi thì nhẹ đi.";

  // Chỗ dựa và chỗ cần giữ, nêu tên sao để người đọc tự kiểm được.
  function manhYeu(palace, cung) {
    const manh = [], yeu = [];
    for (const s of chinhTinh(palace)) { const d = doSang(s); if (d?.muc >= 1) manh.push(`${starName(s)} sáng`); else if (d?.muc < 0) yeu.push(`${starName(s)} hãm`); }
    for (const s of tuHoa(palace)) (/kỵ/i.test(starName(s)) ? yeu : manh).push(starName(s));
    for (const c of du.cung?.cap?.((palace?.stars || []).map(starName), cung) || []) (c.tot ? manh : yeu).push(...c.co);
    yeu.push(...tuanTriet(palace));
    return { manh, yeu };
  }

  function ketCung(chart, palace, cung, index) {
    const { manh, yeu } = manhYeu(palace, cung), co = new Set((palace?.stars || []).map((s) => normalize(starName(s))));
    const rieng = index === 11 && co.has("thai duong") && co.has("hoa ky")
      ? "Có tình cảm và nhu cầu gắn kết, nhưng tính cạnh tranh/so sánh về vai trò và mức được công nhận cần được giữ chừng mực. " : "";
    const chung = manh.length && yeu.length ? `Chỗ dựa: ${manh.join(", ")}. Chỗ cần giữ: ${yeu.join(", ")}.`
      : manh.length ? `Chỗ dựa: ${manh.join(", ")}; vẫn phải bỏ công thì mới thành.`
        : yeu.length ? `Chỗ cần giữ: ${yeu.join(", ")}; biết trước để phòng, không phải việc chắc xảy ra.`
          : "Không có sao nổi bật, tùy nhiều vào cách mình sống.";
    return `> **Tóm lại:** ${rieng}${chung} Nên làm: ${nenLam(chart, index)}`;
  }

  function buildPalaceSection(chart, palaceName, index) {
    const palace = timCung(chart, palaceName);
    if (!palace) return `## ${ROMAN[index]}. CUNG ${palaceName.toLocaleUpperCase("vi")} – CHƯA CÓ DỮ LIỆU\n\nBộ máy lập lá số chưa trả cung này.`;
    const cung = caiTen(palace.palace_name), chi = String(palace.branch_name || "?").toLocaleUpperCase("vi");
    const hoa = tuHoa(palace), ts = trangSinh(palace), tt = tuanTriet(palace), dau = du.cung?.yCung?.(cung);
    const than = palace.is_body || normalize(chart?.heaven?.than_cu) === normalize(palace.palace_name);
    // Chuyện vợ chồng, con cái của trẻ nhỏ: chỉ ghi sao và các cung liên quan, không luận.
    if (deSau(chart, cung)) return [
      `## ${ROMAN[index]}. CUNG ${cung.toLocaleUpperCase("vi")} – ${chi}`, `### ${dongSao(palace)}`,
      `Người xem còn nhỏ nên phần này để sau, chưa luận.${than ? " Thân đóng ở cung này, nhưng Thân nói về nửa đời sau." : ""}`,
      `**Sao trong cung:** ${(palace.stars || []).map(tenSao).join(", ")}.${tt.length ? ` Có ${tt.join(" và ")}.` : ""}`,
      phanCungLienQuan(chart, palace), `> **Nên làm:** ${nenLam(chart, index)}`,
    ].filter(Boolean).join("\n\n");
    return [
      `## ${ROMAN[index]}. CUNG ${cung.toLocaleUpperCase("vi")} – ${chi}`,
      `### ${dongSao(palace)}`,
      dau ? `**Cung này nói về:** ${thuong(dau)}` : "",
      phanChinhTinh(chart, palace, cung),
      hoa.length ? ["**Tứ Hóa**", ...hoa.map((s) => `- **${starName(s)}:** ${du.cung?.tuHoa?.(starName(s), cung) || nghia(starName(s))?.y || ""}`)].join("\n") : "",
      than ? `**Thân đóng ở đây:** ${du.cung?.thanCu?.(cung) || "nửa đời sau nghiêng về việc của cung này."}` : "",
      tt.length ? `**Có ${tt.join(" và ")}:** ${du.cung?.tuanTriet?.(cung) || ""} ${palace.has_tuan ? TUAN_Y : ""} ${palace.has_triet ? TRIET_Y : ""}`.replace(/\s+/g, " ").trim() : "",
      phanSaoPhu(palace, cung),
      ts ? `**Vòng Tràng Sinh – ${starName(ts)}:** ${thuong(nghia(starName(ts))?.y || "")} ${du.phu?.loi?.(starName(ts), cung) || ""}`.trim() : "",
      phanCungLienQuan(chart, palace),
      ketCung(chart, palace, cung, index),
    ].filter(Boolean).join("\n\n");
  }

  /* ---------- Tổng quan ---------- */
  function motCau(chart, ten, nhan) {
    const palace = timCung(chart, ten);
    if (!palace) return "";
    const cung = caiTen(palace.palace_name), ds = chinhTinh(palace);
    const loi = ds.length ? ds.map((s) => cauDau(du.cung?.chinhTinh?.(starName(s), cung) || nghia(starName(s))?.y)).filter(Boolean).join(". ") : cauDau(du.cung?.voChinhDieu?.(cung));
    const yeu = manhYeu(palace, cung).yeu.filter((x) => !/ hãm$/.test(x)), ten4 = (s) => `${starName(s)}${doSang(s) ? ` ${doSang(s).ten}` : ""}`;
    return loi ? `- **${nhan} – ${ds.length ? ds.map(ten4).join(", ") : "không có sao chính"}:** ${loi}.${yeu.length ? ` Cần giữ: ${yeu.slice(0, 3).join(", ")}.` : ""}` : "";
  }

  // Trẻ dưới 16 tuổi: chưa nói chuyện chức vụ, vợ chồng; thay bằng học hành, cha mẹ, sức khỏe.
  const DOC_NHANH_LON = [["Mệnh", "Tính cách"], ["Quan Lộc", "Công việc"], ["Tài Bạch", "Tiền bạc"], ["Phu Thê", "Tình cảm"], ["Phúc Đức", "Phúc nhà, tinh thần"]];
  const DOC_NHANH_NHO = [["Mệnh", "Tính cách"], ["Phụ Mẫu", "Với cha mẹ"], ["Phúc Đức", "Phúc nhà, tinh thần"], ["Tật Ách", "Sức khỏe"], ["Quan Lộc", "Học hành, nghề sau này"]];

  function overviewSection(chart) {
    const h = chart?.heaven || {}, m = du.moRong?.moRong?.(chart) || null, dong = [], nam = namXem(chart), tuoi = tuoiAm(chart), nho = tuoi >= 1 && tuoi < 16;
    const them = (nhan, chu, y) => { if (chu) dong.push(`- **${nhan}:** ${boCham(chu)}${y ? `. ${y}` : "."}`); };
    const dau = Math.min(...(chart?.palaces || []).map((p) => Number(p.major_limit) || 99));
    them("Người xem", [h.gender, tuoi >= 1 ? `${tuoi} tuổi âm trong năm ${nam}` : ""].filter(Boolean).join(", "), nho ? "Lá số của trẻ nhỏ: chuyện nghề nghiệp, hôn nhân để sau; lúc này đọc cung Phụ mẫu, Phúc đức, Tật ách là chính." : "");
    them("Bản mệnh", m?.napAm?.ten || h.ban_menh, m?.napAm?.y ? `Nghĩa: ${m.napAm.y}.` : "");
    them("Cục", h.cuc, dau < 99 ? `Đại hạn đầu tiên bắt đầu lúc ${dau} tuổi.` : "");
    them("Mệnh và Cục", h.menh_cuc_relation, m?.cucMenh?.y);
    them("Âm dương", h.am_duong_menh, m?.thuanLy?.y);
    them("Mệnh chủ, Thân chủ", [h.menh_chu, h.than_chu].filter(Boolean).join(", "));
    them("Thân cư", caiTen(h.than_cu || h.than_palace), du.cung?.thanCu?.(h.than_cu || h.than_palace));
    if (m?.laiNhan) them("Lai nhân cung", `${caiTen(m.laiNhan.cung)} (${m.laiNhan.canChi})`, "Nơi sách coi là gốc duyên của lá số; việc của cung này hay lặp lại trong đời.");
    if (m?.canLuong) them("Cân lượng", m.canLuong.text, `${m.canLuong.y}${m.canLuong.khac ? ` Bảng khác ghi ${m.canLuong.khac.text}.` : ""}`);
    if (m?.tuoiHop) them("Tuổi hợp", `tam hợp ${m.tuoiHop.tamHop.join(", ")}; lục hợp ${m.tuoiHop.lucHop}; xung ${m.tuoiHop.xung}`);
    const nhanh = (nho ? DOC_NHANH_NHO : DOC_NHANH_LON).map(([ten, nhan]) => motCau(chart, ten, nhan)).filter(Boolean);
    const coLich = du.moRong?.daiHan && chart?.normalized, han = coLich ? du.moRong.daiHan(chart, nam).find((x) => x.dangO) : null, dong1 = coLich ? du.moRong.dongHan?.(chart, nam) : null;
    if (han) nhanh.push(`- **Đang đi đại hạn ${han.tu}–${han.den} tuổi** (${han.tuNam}–${han.denNam}) ở cung ${caiTen(han.cung)}: ${thuong(du.cung?.daiHan?.(han.cung) || "")}`);
    else if (dong1) nhanh.push(`- **Chưa vào đại hạn đầu tiên.** Năm ${nam} (${dong1.tuoi} tuổi) xem theo cung ${caiTen(dong1.cung)}: ${yCung(chart, dong1.cung)}`);
    const th = tieuHan(chart);
    if (th) nhanh.push(`- **Năm ${nam}** tiểu hạn ở cung ${caiTen(th.palace_name)}: ${yCung(chart, th.palace_name)}`);
    return ["# HIEP TUVI – BÁO CÁO CỤC BỘ ĐẦY ĐỦ", "## TỔNG QUAN", dong.join("\n"), nhanh.length ? `### Đọc nhanh trong một phút\n\n${nhanh.join("\n")}` : ""].filter(Boolean).join("\n\n");
  }

  /* ---------- Cách cục ---------- */
  const LOAI = { tot: "thuận", tuy: "tùy cách dùng", xau: "cần giữ" };
  function patternSection(chart) {
    let ds = [];
    try { ds = du.cach?.timCachCuc?.(chart) || []; } catch (_) { ds = []; }
    const dau = ["## CÁCH CỤC NỔI BẬT", "Cách cục là bộ sao đứng đúng vị trí với nhau quanh cung Mệnh hoặc cung Thân. Mỗi dòng ghi rõ vị trí sao để tự kiểm lại."];
    if (!ds.length) return [...dau, "- Lá số không rơi vào bộ sao kinh điển nào. Đây là chuyện thường gặp; đọc theo từng cung bên dưới."].join("\n\n");
    return [...dau, ds.map((c) => `- **${c.ten}** (${LOAI[c.loai] || c.loai}, xét từ ${c.cung}): ${c.y} Vị trí: ${boCham(c.vi)}.${c.yeu?.length ? ` Bị giảm lực vì gặp ${c.yeu.join(", ")}.` : ""}`).join("\n")].join("\n\n");
  }

  /* ---------- Bát Tự ---------- */
  const phay = (n) => String(n).replace(".", ",");
  function baziSection(chart) {
    const b = chart?.bazi || {}, dm = b.day_master || {}, can = b.element_balance || {}, B = du.batTu, r = B?.moRong?.(b, namXem(chart)) || null;
    const tru = Array.isArray(b.pillars) ? b.pillars : [], text = tru.map((p) => (typeof p === "string" ? p : p?.text || "")).filter(Boolean);
    const phan = ["## XIII. TỨ TRỤ BÁT TỰ – NGŨ HÀNH", `### ${text.join(" – ") || "chưa đủ dữ liệu"}`];
    phan.push(`**Nhật chủ (can ngày sinh, chỉ chính mình):** ${dm.stem || "—"} ${dm.element || "—"}, ${dm.yin_yang || "—"}. Sức: ${thuong(dm.preliminary_strength || "chưa rõ")}${dm.support_ratio_percent != null ? `, phần trợ giúp ${phay(dm.support_ratio_percent)}%` : ""}.${B?.CAN_Y?.[dm.stem] ? ` ${B.CAN_Y[dm.stem]}` : ""}`);
    const pc = can.percentages ? Object.entries(can.percentages).map(([k, v]) => `${k} ${phay(v)}%`).join(", ") : "";
    phan.push(`**Ngũ Hành:** ${pc ? `${pc}. ` : ""}Nhiều nhất ${can.dominant || "—"}, ít nhất ${can.weakest || "—"}. Hành giúp cân bằng (tính sơ bộ): ${(dm.balancing_elements_preliminary || []).join(", ") || "chưa rõ"}. Đây không phải cách “thiếu gì bù nấy”.`);
    if (r) {
      phan.push(["**Bốn trụ**", ...r.tru.map((t, i) => {
        const p = tru[i], than = i === 2 ? "Can ngày là chính mình, chi ngày là chỗ bạn đời" : `Thập thần: ${p.ten_god || "chưa rõ"}`;
        return `- **${t.ten} ${t.text}** (${du.moRong?.hoaTen?.(p.nap_am) || p.nap_am || ""}). ${than}. Vòng Trường sinh: ${t.truongSinh} (${B.TS_Y[t.truongSinh]}).${t.sao.length ? ` Sao: ${t.sao.join(", ")}.` : ""}${t.khong ? " Gặp Tuần không, lực nhẹ đi." : ""}`;
      })].join("\n"));
      const saoCo = [...new Set(r.tru.flatMap((t) => t.sao))];
      if (saoCo.length || r.tamKy) phan.push(["**Sao trong Bát Tự**", ...saoCo.map((s) => `- **${s}:** ${B.SAO_Y[s][1]}`), ...(r.tamKy ? [`- **Tam Kỳ (${r.tamKy}):** ${B.SAO_Y["Tam Kỳ"][1]}`] : [])].join("\n"));
      phan.push(r.quanHe.length ? ["**Hợp, xung giữa các trụ**", ...r.quanHe.map((q) => `- **${q.loai} ${q.chu}** (trụ ${q.tru.join(", ")})${q.hanh ? `, thiên về ${q.hanh}` : ""}: ${q.y}.`)].join("\n") : "**Hợp, xung giữa các trụ:** không có cặp nào rõ.");
    }
    const noi = b.ten_god_distribution ? Object.entries(b.ten_god_distribution).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([k]) => k) : [];
    const thap = [...new Set([...noi, ...tru.map((p) => p?.ten_god)])].filter((k) => k && k !== "Nhật chủ" && B?.THAP_THAN?.[k]);
    if (thap.length) phan.push([`**Thập thần** (nhiều nhất: ${noi.join(", ") || "chưa rõ"})`, ...thap.map((k) => `- **${k}:** ${B.THAP_THAN[k]}.`)].join("\n"));
    if (r) phan.push(`**Thêm để tham khảo:** Tuần không ở ${r.tuanKhong.join(", ")}; thai nguyên ${r.thaiNguyen}; mệnh cung theo Bát Tự ${r.menhCung} (khác cung Mệnh của Tử Vi).`);
    phan.push("> **Tóm lại:** đọc Bát Tự như một góc nhìn khác, không ép cho khớp với Tử Vi. Chọn hành cần bổ sung là việc của người học sâu; phần mềm chỉ tính sơ bộ.");
    return phan.join("\n\n");
  }

  /* ---------- Đại hạn ---------- */
  function fortuneSection(chart) {
    const dau = "## XIV. ĐẠI HẠN – MỖI CHẶNG 10 NĂM";
    if (!du.moRong?.daiHan || !chart?.normalized) return `${dau}\n\nChưa đủ dữ liệu để xếp đại hạn.`;
    const ds = du.moRong.daiHan(chart, namXem(chart)), dong = ds.filter((x) => x.tu <= 96 || x.dangO).map((x) => {
      const palace = cungTheoChi(chart, x.branch_id), sao = [...x.chinh.map(tenSao), ...tuHoa(palace).map(starName), ...tuanTriet(palace)];
      return `- **${x.tu}–${x.den} tuổi (${x.tuNam}–${x.denNam}), cung ${caiTen(x.cung)} (${x.chi})${x.dangO ? " – đang đi" : ""}:** ${du.cung?.daiHan?.(x.cung) || ""} Sao: ${sao.length ? sao.join(", ") : "không có sao chính"}.`;
    });
    const o = ds.findIndex((x) => x.dangO), nay = ds[o], phan = [dau, "Tuổi tính theo tuổi âm. Đại hạn đi tới cung nào thì việc của cung đó nổi lên trong 10 năm.", dong.join("\n")];
    if (nay) {
      const cung = caiTen(nay.cung), { manh, yeu } = manhYeu(cungTheoChi(chart, nay.branch_id), cung), sau = ds[o + 1];
      phan.push(`### Chặng đang đi: ${nay.tu}–${nay.den} tuổi`, [
        manh.length ? `- Chỗ dựa: ${manh.join(", ")}.` : "", yeu.length ? `- Chỗ cần giữ: ${yeu.join(", ")}.` : "",
        `- Việc nên làm: ${nenLam(chart, PALACE_ORDER.findIndex((x) => normalize(x) === normalize(cung)))}`,
        hoaDaiHan(chart, nay.branch_id),
        sau ? `- Chặng sau, từ năm ${sau.tuNam}, chuyển sang cung ${caiTen(sau.cung)}: ${thuong(du.cung?.daiHan?.(sau.cung) || "")}` : "",
      ].filter(Boolean).join("\n"));
    }
    return phan.join("\n\n");
  }

  // Bốn sao Hóa theo can của cung đại hạn, chồng lên lá số gốc trong 10 năm đó.
  function hoaDaiHan(chart, branchId) {
    const h = du.moRong?.phiHoa?.(chart, branchId), ds = (h?.ds || []).filter((x) => x.sao);
    return ds.length ? `- Bốn sao Hóa của chặng này (theo can ${h.can} của cung đại hạn): ${ds.map((x) => `${x.sao} Hóa ${x.hoa.toLowerCase()} ở ${caiTen(x.cung)}`).join("; ")}. Lộc, Quyền, Khoa là chỗ dễ thuận; Kỵ là chỗ dễ vướng. Có phái không dùng lớp này.` : "";
  }

  /* ---------- Năm đang xem ---------- */
  const saoGoc = (s) => starName(s).replace(/^L\.\s*/, "");
  // Lời của một sao lưu: sao Hóa nói theo cung nó rơi vào, sao khác dùng nghĩa của sao gốc.
  const loiSaoLuu = (s, cung) => (/hóa\s/i.test(starName(s)) && du.cung?.tuHoa?.(saoGoc(s), cung)) || nghia(saoGoc(s))?.y || "";
  function tieuHan(chart) {
    const nam = namXem(chart), CHI = du.moRong?.CHI;
    if (!CHI || !Number.isFinite(nam)) return null;
    const chi = CHI[(((nam - 4) % 12) + 12) % 12];
    return (chart?.palaces || []).find((p) => p.minor_limit === chi) || null;
  }
  const THU_TU_LUU = ["hoa loc", "hoa quyen", "hoa khoa", "hoa ky", "thai tue", "loc ton", "kinh duong", "da la", "thien ma", "tang mon", "bach ho", "thien khoc", "thien hu"];
  // Lời ngắn cho 12 tháng âm: việc của cung, chỗ dựa, chỗ cần giữ, sao của năm đang ở đó.
  function tungThang(chart, namKhac) {
    const nam = Number(namKhac) || namXem(chart);
    if (!du.moRong?.thangTheoThaiTue || !chart?.normalized || !Number.isFinite(nam)) return [];
    return du.moRong.thangTheoThaiTue(chart, nam).map((t) => {
      const p = cungTheoChi(chart, t.branch_id);
      if (!p) return null;
      const cung = caiTen(p.palace_name), { manh, yeu } = manhYeu(p, cung), luu = nam === namXem(chart) ? (p.annual_stars || []).map(starName) : [];
      if (deSau(chart, cung, nam)) return { ...t, cung, chi: p.branch_name, loi: "chuyện người lớn, để sau này; trẻ chưa cần xem mục này." };
      const loi = [`để ý ${boCham(yCung(chart, cung, nam).split(";")[0])}.`, manh.length ? `Chỗ dựa: ${manh.join(", ")}.` : "", yeu.length ? `Cần giữ: ${yeu.join(", ")}.` : "", luu.length ? `Sao của năm ở đây: ${luu.join(", ")}.` : ""].filter(Boolean).join(" ");
      return { ...t, cung, chi: p.branch_name, loi };
    }).filter(Boolean);
  }
  function annualSection(chart) {
    const nam = namXem(chart) || "đang xem", canChi = chart?.annual?.year_can_chi || chart?.heaven?.annual_year_can_chi || "";
    const phan = [`## XV. NĂM ${nam}${canChi ? ` – ${String(canChi).toLocaleUpperCase("vi")}` : ""}`], th = tieuHan(chart);
    if (th) {
      const cung = caiTen(th.palace_name), { manh, yeu } = manhYeu(th, cung);
      phan.push(`**Tiểu hạn ở cung ${cung} (${th.branch_name}):** ${deSau(chart, cung) ? "chuyện người lớn, để sau này; trẻ chưa cần xem mục này." : `năm này để ý ${yCung(chart, cung)}${manh.length ? ` Chỗ dựa: ${manh.join(", ")}.` : ""}${yeu.length ? ` Chỗ cần giữ: ${yeu.join(", ")}.` : ""}`}`);
    }
    const luu = (chart?.palaces || []).flatMap((p) => (p.annual_stars || []).map((s) => ({ s, p })));
    const hang = (s) => { const i = THU_TU_LUU.indexOf(normalize(saoGoc(s))); return i < 0 ? 99 : i; };
    luu.sort((a, b) => hang(a.s) - hang(b.s));
    const hoa = luu.filter(({ s }) => /hóa\s/i.test(starName(s))), khac = luu.filter(({ s }) => !/hóa\s/i.test(starName(s)));
    if (hoa.length) phan.push(["**Bốn sao Hóa của năm**", ...hoa.map(({ s, p }) => `- **${starName(s)} ở ${caiTen(p.palace_name)}:** ${deSau(chart, p.palace_name) ? "chuyện người lớn, để sau này." : loiSaoLuu(s, caiTen(p.palace_name))}`)].join("\n"));
    if (khac.length) phan.push(["**Sao lưu khác**", ...khac.map(({ s, p }) => `- **${starName(s)} ở ${caiTen(p.palace_name)}:** ${thuong(loiSaoLuu(s, caiTen(p.palace_name)))}`)].join("\n"));
    const x = du.batTu?.moRong?.(chart?.bazi, namXem(chart))?.namXem;
    if (x) phan.push(`**Theo Bát Tự:** năm ${x.text} là ${x.thapThan} (${du.batTu.THAP_THAN[x.thapThan]}).${x.quanHe.length ? ` Với bốn trụ: ${x.quanHe.map((q) => `${q.loai} ${q.chu} với trụ ${q.tru.filter((t) => t !== "năm xem").join(", ")} (${q.y})`).join("; ")}.` : " Không xung, không hợp rõ với bốn trụ."}`);
    if (!luu.length && !th) phan.push("Chưa có dữ liệu sao lưu của năm này.");
    const thang = tungThang(chart);
    if (thang.length) phan.push([`**Từng tháng âm lịch của năm ${nam}** (tháng Giêng khởi từ lưu Thái Tuế; cách khởi từ tiểu hạn có ở tab Vận hạn năm)`, ...thang.map((t) => `- **Tháng ${t.thang} ${t.canChi}, cung ${t.cung}:** ${t.loi}`)].join("\n"));
    phan.push("> **Tóm lại:** lá số gốc là nền, sao của năm chỉ làm một việc nổi lên trong năm đó; tháng thì nhẹ hơn năm.");
    return phan.join("\n\n");
  }

  /* ---------- Đối chiếu, phản biện, kết luận ---------- */
  const HANH = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  function soHanh(a, b) {
    const i = HANH.indexOf(a), j = HANH.indexOf(b);
    if (i < 0 || j < 0) return "";
    return ["cùng hành", `${a} sinh ${b}`, `${a} khắc ${b}`, `${b} khắc ${a}`, `${b} sinh ${a}`][(j - i + 5) % 5];
  }
  const DOI_CHIEU = {
    MENH_NAP_AM_VS_DAY_MASTER: ["Bản mệnh theo năm sinh", "Nhật chủ theo ngày sinh"],
    CUC_VS_DAY_MASTER: ["Cục của Tử Vi", "Nhật chủ theo ngày sinh"],
    CUC_VS_BAZI_DOMINANT: ["Cục của Tử Vi", "hành nhiều nhất trong Bát Tự"],
  };
  function synthesisSection(chart) {
    const h = chart?.heaven || {}, tin = chart?.combined_analysis?.cross_system_signals;
    const doi = (Array.isArray(tin) ? tin : []).map((s) => { const n = DOI_CHIEU[s.code], q = soHanh(s.tu_vi, s.bat_tu); return n && q ? `- ${n[0]} là ${s.tu_vi}, ${n[1]} là ${s.bat_tu}: ${q}.` : ""; }).filter(Boolean);
    return [
      "## XVI. ĐỐI CHIẾU – PHẢN BIỆN – KẾT LUẬN",
      ["### Tử Vi và Bát Tự nói gì với nhau", "", ...(doi.length ? doi : ["- Chưa đủ dữ liệu để so hai hệ."]), "- Hai hệ tính khác nhau nên không cần khớp. Chỗ khác nhau là thông tin, không phải lỗi."].join("\n"),
      ["### Đọc cho đúng", "",
        "1. Một sao không đủ để kết luận; phải xem cả cung, cung đối diện và hai cung tam hợp.",
        "2. Không đếm sao tốt, sao xấu rồi lấy bên nhiều hơn.",
        "3. Lá số gốc là nền; đại hạn và sao của năm chỉ làm một việc nổi lên trong một thời gian.",
        "4. Đời thật khác lời luận thì tin đời thật.",
        "5. Người cùng lá số vẫn sống khác nhau vì gia đình, việc học và lựa chọn khác nhau.",
      ].join("\n"),
      laTre(chart) ? "### Nên đọc theo thứ tự nào\n\nMệnh, Phụ mẫu, Phúc đức, Tật ách. Các cung khác để khi trẻ lớn." : `### Nên đọc theo thứ tự nào\n\nMệnh, rồi Tài bạch, Quan lộc, Thiên di, tới cung an Thân (${caiTen(h.than_cu || h.than_palace) || "chưa rõ"}). Sau đó mới tới Phúc đức, Phu thê, Điền trạch.`,
      laTre(chart) ? ["### 3 hành động thực tế", "",
        "1. Chọn một hai điều về tính trẻ ở mục Đọc nhanh, để ý trong 90 ngày. Điều nào không khớp thì bỏ.",
        "2. Đừng nói trước mặt trẻ rằng số trẻ tốt hay xấu; trẻ dễ tin và sống theo lời đó.",
        "3. Sức khỏe hỏi bác sĩ, việc học hỏi thầy cô, lá số chỉ để tham khảo.",
      ].join("\n") : ["### 3 hành động thực tế", "",
        "1. Chọn một hai điều ở mục Đọc nhanh, ghi lại việc thật trong 90 ngày rồi so. Điều nào không khớp thì bỏ.",
        "2. Việc tiền bạc, công việc: quyết theo con số và giới hạn rủi ro; lá số chỉ gợi ý câu nên hỏi.",
        "3. Sức khỏe hỏi bác sĩ, giấy tờ hỏi luật sư, chuyện hai người thì nói trực tiếp với nhau.",
      ].join("\n"),
    ].join("\n\n");
  }

  /* ---------- Ghép báo cáo ---------- */
  function buildOfflineReading(chart) {
    if (!chart?.heaven || !Array.isArray(chart?.palaces)) throw new Error("Dữ liệu lá số chưa đầy đủ.");
    const phan = [
      { id: "tong-quan", ten: "Tổng quan", md: overviewSection(chart), mo: true },
      { id: "cach-cuc", ten: "Cách cục nổi bật", md: patternSection(chart), mo: true },
      ...PALACE_ORDER.map((name, index) => {
        const palace = timCung(chart, name);
        return {
          id: `cung-${index + 1}`, ten: `${ROMAN[index]}. Cung ${caiTen(name)}`, cung: palace?.branch_id || null, mo: index === 0,
          phu: palace ? [palace.branch_name, chinhTinh(palace).map(tenSao).join(", ") || "không có sao chính"].join(" · ") : "", md: buildPalaceSection(chart, name, index),
        };
      }),
      { id: "bat-tu", ten: "XIII. Bát Tự – Ngũ Hành", md: baziSection(chart) },
      { id: "dai-han", ten: "XIV. Đại hạn 10 năm", md: fortuneSection(chart) },
      { id: "nam-xem", ten: `XV. Năm ${namXem(chart) || "đang xem"}`, md: annualSection(chart) },
      { id: "ket-luan", ten: "XVI. Đối chiếu, phản biện, kết luận", md: synthesisSection(chart) },
    ];
    const sections = phan.map((p) => p.md);
    return {
      phan,
      sections,
      markdown: sections.join("\n\n"),
      generatedBy: `Hiep TuVi, báo cáo cục bộ bản ${VERSION}`,
      mode: "deterministic_full_report",
    };
  }

  function readingToText(reading) {
    return `${reading.markdown || (reading.sections || []).join("\n\n")}\n\n${reading.generatedBy} · Vị trí sao lấy nguyên từ lá số · Chỉ để tham khảo.`;
  }

  // Bỏ dòng tiêu đề lớn của phần, vì tên phần đã nằm ở nút đóng mở.
  const thanBai = (md) => String(md).replace(/^(?:#{1,2} .*\n+)+/, "");
  const veMarkdown = (md) => (typeof window.renderMarkdownSafe === "function" ? window.renderMarkdownSafe(md) : `<pre class="offline-pre">${escapeHtml(md)}</pre>`);

  function reportHtml(reading) {
    const mucLuc = reading.phan.map((p) => `<button type="button" data-luan="${escapeHtml(p.id)}">${escapeHtml(p.ten)}</button>`).join("");
    const phan = reading.phan.map((p) => `<details class="luan-phan" id="luan-${escapeHtml(p.id)}"${p.cung ? ` data-cung="${escapeHtml(p.cung)}"` : ""}${p.mo ? " open" : ""}><summary><span>${escapeHtml(p.ten)}</span>${p.phu ? `<small>${escapeHtml(p.phu)}</small>` : ""}</summary><div class="luan-than">${veMarkdown(thanBai(p.md))}</div></details>`).join("");
    return `
        <div class="ai-meta offline-meta">Tạo ngay trên máy của bạn, không cần mạng</div>
        <nav class="luan-mucluc" aria-label="Mục lục báo cáo">${mucLuc}</nav>
        <div class="luan-nut"><button type="button" class="ghost" data-luan-tatca="mo">Mở tất cả</button><button type="button" class="ghost" data-luan-tatca="dong">Thu gọn</button></div>
        <div class="offline-reading full-offline-reading">${phan}</div>
        <p class="offline-disclaimer">Báo cáo theo cách hiểu truyền thống, để tham khảo; không thay lời khuyên của bác sĩ, luật sư hay chuyên gia tài chính.</p>`;
  }

  // Phần luận của một cung theo địa chi (1 = Tý … 12 = Hợi), cho khung chi tiết khi bấm vào cung trên lá số.
  function luanCung(chart, branchId) {
    const palace = cungTheoChi(chart, Number(branchId));
    if (!palace) return null;
    const cung = caiTen(palace.palace_name), index = PALACE_ORDER.findIndex((x) => normalize(x) === normalize(cung));
    const luu = (palace.annual_stars || []).map((s) => `- **${starName(s)}:** ${deSau(chart, cung) && /hóa\s/i.test(starName(s)) ? "chuyện người lớn, để sau này." : loiSaoLuu(s, cung)}`);
    return { palace, index, ten: cung, md: thanBai(buildPalaceSection(chart, PALACE_ORDER[index] || cung, Math.max(0, index))).replace(/^### .*\n+/, ""), luu: luu.length ? [`**Sao lưu năm ${namXem(chart)}**`, ...luu].join("\n") : "" };
  }

  // Tóm lược một cung cho tab Tổng hợp: lời từng sao chính, chỗ dựa, chỗ cần giữ, việc nên làm.
  function tomLuocCung(chart, ten) {
    const palace = timCung(chart, ten);
    if (!palace) return null;
    const cung = caiTen(palace.palace_name), index = PALACE_ORDER.findIndex((x) => normalize(x) === normalize(cung)), ds = chinhTinh(palace);
    const chinh = ds.length ? ds.map((s) => ({ ten: tenSao(s), y: theoGioi(chart, du.cung?.chinhTinh?.(starName(s), cung) || nghia(starName(s))?.y) })) : [{ ten: "Không có sao chính", y: du.cung?.voChinhDieu?.(cung) || "" }];
    return { branchId: palace.branch_id, chi: palace.branch_name, cung, chinh, ...manhYeu(palace, cung), nenLam: nenLam(chart, index) };
  }

  // Mở đúng phần rồi cuộn tới; dùng cho mục lục và cho nút đọc luận cung trên lá số.
  function moPhan(id) {
    const el = document.getElementById(`luan-${id}`);
    if (!el) return false;
    const boc = el.closest?.(".local-report-source");
    if (boc) boc.open = true;
    el.open = true;
    el.scrollIntoView?.({ behavior: "smooth", block: "start" });
    el.querySelector?.("summary")?.focus?.({ preventScroll: true });
    return true;
  }
  const moCung = (branchId) => {
    const el = document.querySelector?.(`.luan-phan[data-cung="${Number(branchId)}"]`);
    return el ? moPhan(el.id.replace(/^luan-/, "")) : false;
  };

  function bindReport(output) {
    if (output.dataset.luanDaGan || typeof output.addEventListener !== "function") return;
    output.dataset.luanDaGan = "1";
    output.addEventListener("click", (event) => {
      const link = event.target.closest?.("[data-luan]"), tat = event.target.closest?.("[data-luan-tatca]");
      if (link) moPhan(link.dataset.luan);
      else if (tat) output.querySelectorAll(".luan-phan").forEach((d) => { d.open = tat.dataset.luanTatca === "mo"; });
    });
  }

  // Khi in: mở hết các phần, in xong trả lại như cũ. Sự kiện có thể đến hai lần (nút in và trình duyệt) nên giữ trạng thái của lần đầu.
  let dangMo = null;
  window.addEventListener?.("beforeprint", () => {
    const cu = new Map(dangMo || []);
    dangMo = [...document.querySelectorAll(".luan-phan, .local-report-source, .in-mo")].map((d) => [d, cu.has(d) ? cu.get(d) : d.open]);
    for (const [d] of dangMo) d.open = true;
  });
  window.addEventListener?.("afterprint", () => {
    for (const [d, mo] of dangMo || []) d.open = mo;
    dangMo = null;
  });

  function renderOfflineSummary(chart) {
    const output = document.getElementById("geminiOutput");
    const panel = document.getElementById("geminiResultPanel");
    if (!output || !panel) return;
    try {
      const reading = buildOfflineReading(chart);
      const heading = panel.querySelector("h2");
      const kicker = panel.querySelector(".section-kicker");
      const tag = panel.querySelector(".tag");
      const actions = panel.querySelector(".inline-gemini-actions");
      if (heading) heading.textContent = "Hiep TuVi — báo cáo cục bộ đầy đủ";
      if (kicker) kicker.textContent = "12 CUNG · CÁCH CỤC · BÁT TỰ · ĐẠI HẠN";
      if (tag) tag.textContent = "TẠO TRÊN MÁY";
      if (actions) actions.hidden = false;
      output.dataset.raw = readingToText(reading);
      output.innerHTML = reportHtml(reading);
      bindReport(output);
    } catch (error) {
      output.textContent = `Không tạo được báo cáo cục bộ: ${error.message}`;
    }
  }

  window.OfflineReading = Object.freeze({ VERSION, PALACE_ORDER, buildOfflineReading, readingToText, normalize, luanCung, tomLuocCung, tungThang, moPhan, moCung });
  window.renderOfflineSummary = renderOfflineSummary;
})();
