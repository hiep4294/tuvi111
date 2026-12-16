/* Kinh Dịch: 64 quẻ, lập quẻ Mai Hoa theo thời gian hoặc theo số, gieo 3 đồng xu.
 * Lời giải là tóm tắt ngắn tự biên soạn, chỉ để tham khảo. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";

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

  /** Lịch sử quẻ đã lập: lưu trên máy này, tối đa 20 quẻ, mới nhất trước. */
  const KHOA_LS = "tuvi.kinhdich.lichsu";
  const MAX_LS = 20;
  function hopLe(x) {
    return x && typeof x.cach === "string" && /^[01]{6}$/.test(x.lines) && Array.isArray(x.dong)
      && x.dong.every((d) => Number.isInteger(d) && d >= 1 && d <= 6) && Number.isFinite(x.t)
      && (Array.isArray(x.tosses) ? x.tosses.length === 6 && x.tosses.every((v) => [6, 7, 8, 9].includes(v)) : x.soLieu && typeof x.soLieu === "object");
  }
  function docLichSu(kho) {
    try { const ds = JSON.parse((kho && kho.getItem(KHOA_LS)) || "[]"); return Array.isArray(ds) ? ds.filter(hopLe).slice(0, MAX_LS) : []; }
    catch (_) { return []; }
  }
  function themLichSu(kho, r, t = Date.now()) {
    const muc = { t, cach: r.cach, lines: r.chu.lines.join(""), dong: r.dong };
    if (r.tosses) muc.tosses = r.tosses; else muc.soLieu = r.soLieu;
    const ds = [muc, ...docLichSu(kho)].slice(0, MAX_LS);
    try { if (kho) kho.setItem(KHOA_LS, JSON.stringify(ds)); } catch (_) { /* bỏ qua */ }
    return ds;
  }
  function moLaiLichSu(x) {
    return build(x.lines.split("").map(Number), x.dong, x.tosses ? { cach: x.cach, tosses: x.tosses } : { cach: x.cach, soLieu: x.soLieu });
  }
  function xoaLichSu(kho) { try { if (kho) kho.removeItem(KHOA_LS); } catch (_) { /* bỏ qua */ } }

  const api = { VERSION, QUAI, QUE, hexagram, fromTrigrams, build, maiHoaThoiGian, maiHoaTheoSo, gieoDongXu, quaiByLines, docLichSu, themLichSu, moLaiLichSu, xoaLichSu };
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
  function renderHistory() {
    const o = el("kdHistory");
    if (!o) return;
    const ds = docLichSu(kho);
    o.innerHTML = ds.length ? `<details class="card lich-block"><summary>Quẻ đã lập gần đây (${ds.length}), lưu trên máy này</summary>
      <ul class="xam-lichsu">${ds.map((x, i) => { const h = hexagram(x.lines.split("").map(Number)); return `<li><button type="button" data-i="${i}">Quẻ ${h.so}: ${esc(h.tenDay)}${x.dong.length ? ` · động ${x.dong.join(", ")}` : ""}</button> <small>${esc(gioNgan(x.t))} · ${esc(x.cach)}</small></li>`; }).join("")}</ul>
      <p><button type="button" class="kd-xoa-ls">Xóa lịch sử</button></p></details>` : "";
  }
  function lapQue(r) { themLichSu(kho, r); renderResult(r); renderHistory(); }

  function renderResult(r) {
    const info = r.tosses ? `Kết quả gieo từ hào 1 lên: ${r.tosses.join(", ")} (6 và 9 là hào động).`
      : r.soLieu?.a != null ? `Số trên ${r.soLieu.a}, số dưới ${r.soLieu.b}, giờ ${r.soLieu.gio}.`
      : `Số năm ${r.soLieu.nam}, tháng ${r.soLieu.thang}, ngày ${r.soLieu.ngay}, giờ ${r.soLieu.gio}.`;
    el("kdResult").innerHTML = `
      <section class="card lich-block">
        <h2>${esc(r.cach)}</h2>
        <p>${esc(info)} Hào động: ${r.dong.length ? r.dong.join(", ") : "không có"}.</p>
        <div class="kd-grid">
          ${hexCard("Quẻ chủ (hiện tại)", r.chu, r.dong)}
          ${hexCard("Quẻ hỗ (diễn biến)", r.ho, [])}
          ${r.bien ? hexCard("Quẻ biến (kết quả)", r.bien, []) : ""}
        </div>
        ${r.theDung ? `<p><strong>Thể ${esc(r.theDung.the)} (${esc(r.theDung.theHanh)}), Dụng ${esc(r.theDung.dung)} (${esc(r.theDung.dungHanh)}):</strong> ${esc(r.theDung.ketLuan.text)}</p>` : ""}
      </section>`;
  }

  function nowParts() {
    const L = root.LichNgayTot;
    const d = new Date();
    let jdDay = d, hour = d.getHours();
    const lunar = L.solarToLunar(jdDay.getDate(), jdDay.getMonth() + 1, jdDay.getFullYear());
    return { lunar, yearChi: L.canChiYear(lunar.year).chi, hourChi: Math.floor(((hour + 1) % 24) / 2) };
  }

  function renderList() {
    const q = (el("kdSearch").value || "").trim().toLowerCase();
    const items = QUE.map((x) => hexagram([...QUAI[x[3]].lines, ...QUAI[x[2]].lines]))
      .filter((h) => !q || `${h.so} ${h.ten} ${h.tenDay} ${h.loiGiai}`.toLowerCase().includes(q));
    el("kdList").innerHTML = items.map((h) => `
      <details class="kd-item">
        <summary><span class="kd-num">${h.so}</span> ${esc(h.tenDay)} <small>${esc(XU[h.xuHuong])}</small></summary>
        <div class="kd-item-body">${drawHex(h)}<p>${esc(h.trenTen)} trên, ${esc(h.duoiTen)} dưới. ${esc(h.loiGiai)}</p></div>
      </details>`).join("") || `<p class="lich-note">Không tìm thấy quẻ.</p>`;
  }

  function init() {
    if (!el("tab-kinhdich")) return;
    el("kdTimeButton").addEventListener("click", () => {
      const p = nowParts();
      lapQue(maiHoaThoiGian(p.yearChi, p.lunar.month, p.lunar.day, p.hourChi));
    });
    el("kdNumberForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const a = Number(el("kdNumA").value), b = Number(el("kdNumB").value);
      if (!(Number.isInteger(a) && Number.isInteger(b) && a > 0 && b > 0)) return;
      lapQue(maiHoaTheoSo(a, b, nowParts().hourChi));
    });
    el("kdCoinButton").addEventListener("click", () => lapQue(gieoDongXu()));
    const o = el("kdHistory");
    if (o) o.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.classList.contains("kd-xoa-ls")) { xoaLichSu(kho); renderHistory(); return; }
      const x = docLichSu(kho)[Number(b.dataset.i)];
      if (x) { renderResult(moLaiLichSu(x)); el("kdResult").scrollIntoView?.({ block: "start" }); }
    });
    renderHistory();
    el("kdSearch").addEventListener("input", renderList);
    renderList();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(typeof window !== "undefined" ? window : globalThis);
