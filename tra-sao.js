/* Tab "Tra cứu": một ô tìm cho mọi thứ trên lá số — sao, cách cục, cặp sao, 12 cung, Bát Tự, nạp âm, thuật ngữ.
 * Lời lấy từ các tệp dữ liệu đã có; nếu đã lập lá số thì ghi thêm mục đó nằm ở đâu trong lá số của người xem. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const THUAT_NGU = [
    ["Lá số", "Bảng 12 cung, ghi vị trí các sao tính từ ngày giờ sinh âm lịch."],
    ["Cung Mệnh", "Cung quan trọng nhất, nói về tính cách và hướng đi chung. Các cung khác xếp theo thứ tự từ cung này."],
    ["Cung an Thân", "Cung có chữ THÂN. Nói về nửa đời sau, từ khoảng 30 tuổi trở đi, và nơi mình dồn sức nhiều nhất."],
    ["Bản mệnh", "Hành của năm sinh theo nạp âm, ví dụ người Canh Ngọ là Lộ Bàng Thổ, tức mệnh Thổ."],
    ["Nạp âm", "Cách gọi ngũ hành cho từng cặp năm can chi. 60 năm chia thành 30 cặp, mỗi cặp có một tên hình tượng."],
    ["Cục", "Một trong năm loại: Thủy nhị cục, Mộc tam cục, Kim tứ cục, Thổ ngũ cục, Hỏa lục cục. Con số cho biết tuổi bắt đầu đại hạn đầu tiên. Cục và Bản mệnh sinh nhau thì hoàn cảnh dễ thuận hơn."],
    ["Âm dương thuận lý, nghịch lý", "So âm dương của năm sinh với âm dương của cung Mệnh. Giống nhau là thuận lý, khác nhau là nghịch lý. Nghịch lý chỉ có nghĩa là phải cố thêm, không phải xấu."],
    ["Chính tinh", "14 sao chính, từ Tử vi tới Phá quân. Khi xem một cung thì đọc nhóm này trước."],
    ["Phụ tinh", "Các sao còn lại, thêm chi tiết tốt hoặc xấu cho sao chính."],
    ["Độ sáng (miếu, vượng, đắc, bình hòa, hãm)", "Sao đứng đúng chỗ thì sáng, mặt tốt rõ hơn; sao hãm thì mặt khó rõ hơn. Trên lá số ghi tắt M, V, Đ, B, H."],
    ["Tứ Hóa", "Bốn sao Hóa lộc, Hóa quyền, Hóa khoa, Hóa kỵ, bám theo bốn sao khác tùy can của năm sinh. Lộc chỉ tiền và duyên, Quyền chỉ sức mạnh, Khoa chỉ tiếng tốt và hóa giải, Kỵ chỉ chỗ vướng mắc."],
    ["Tam hợp", "Ba cung cách nhau bốn cung, ví dụ Dần, Ngọ, Tuất. Các sao ở ba cung này cùng ảnh hưởng tới nhau."],
    ["Xung chiếu (cung đối diện)", "Cung cách sáu cung, nhìn thẳng sang. Đây là cung ảnh hưởng mạnh nhất từ bên ngoài."],
    ["Nhị hợp", "Hai cung hợp nhau từng cặp: Tý Sửu, Dần Hợi, Mão Tuất, Thìn Dậu, Tỵ Thân, Ngọ Mùi. Nói về sự giúp ngầm."],
    ["Giáp cung", "Hai cung nằm hai bên một cung. Hai bên có sao tốt thì được đỡ, có sao xấu thì bị ép."],
    ["Vô chính diệu", "Cung không có sao chính. Khi đọc thì mượn sao chính của cung đối diện, sức nhẹ hơn. Đây không phải là cung xấu."],
    ["Tuần, Triệt", "Hai khoảng che trên lá số, mỗi khoảng phủ hai cung. Làm chậm và giảm sức của sao trong cung, cả sao tốt lẫn sao xấu. Thường nói Triệt mạnh ở tuổi trẻ, Tuần kéo dài hơn."],
    ["Đại hạn", "Chặng 10 năm. Mỗi chặng đi qua một cung và cung đó thành trọng tâm của 10 năm ấy."],
    ["Tiểu hạn", "Cung đại diện cho một năm, tính theo chi của năm xem."],
    ["Lưu niên", "Các sao tính riêng cho năm đang xem, trên lá số có chữ L. đứng trước."],
    ["Thuận, nghịch (chiều đại hạn)", "Nam tuổi dương và nữ tuổi âm đi thuận, từ cung Mệnh sang Phụ mẫu. Nam tuổi âm và nữ tuổi dương đi nghịch, từ Mệnh sang Huynh đệ."],
    ["Can cung", "Thiên can của từng cung, tính từ can năm sinh. Dùng để xem đại hạn và tìm Lai nhân cung."],
    ["Lai nhân cung", "Cung có can trùng với can năm sinh. Một số phái coi đây là nơi khởi đầu các mối duyên và công việc chính của đời người."],
    ["Chủ Mệnh, Chủ Thân", "Hai sao đại diện cho nửa đời trước và nửa đời sau, tính theo cung Mệnh và chi năm sinh."],
    ["Cân lượng", "Cách tính của Viên Thiên Cang: cộng số lượng, số chỉ của năm, tháng, ngày, giờ sinh. Có vài bảng khác nhau nên chỉ để tham khảo."],
    ["Vòng Tràng Sinh", "12 giai đoạn từ sinh ra, lớn lên tới lúc nghỉ, cho biết sức mạnh yếu của từng cung."],
    ["Tuổi âm (tuổi mụ)", "Lấy năm xem trừ năm sinh âm lịch rồi cộng 1. Ví dụ sinh năm 1990 thì năm 2026 là 37 tuổi âm."],
    ["Tứ trụ (Bát Tự)", "Bốn cặp can chi của năm, tháng, ngày, giờ sinh, tổng cộng tám chữ. Tháng tính theo tiết khí nên có thể khác tháng âm lịch."],
    ["Nhật chủ", "Can của ngày sinh, đại diện cho chính mình trong Bát Tự."],
    ["Tàng can", "Các can ẩn trong mỗi địa chi, ví dụ Dần chứa Giáp, Bính, Mậu."],
    ["Thập thần", "Mười tên gọi chỉ quan hệ giữa Nhật chủ và các can khác, như Chính Tài, Chính Quan, Thực Thần."],
    ["Đại vận", "Chặng 10 năm trong Bát Tự, khác với đại hạn của Tử Vi. Tuổi bắt đầu tính theo khoảng cách từ ngày sinh tới tiết khí gần nhất."],
    ["Dụng thần", "Hành giúp Bát Tự cân bằng hơn. Trang này chỉ gợi ý sơ bộ theo tỷ lệ ngũ hành."],
  ];
  const NHOM_KHAC = { cach: "Cách cục", cap: "Hai sao chính cùng cung", cung: "12 cung", battu: "Bát Tự", napam: "Nạp âm 60 năm", thuatngu: "Thuật ngữ" };
  const LOAI = { tot: "thuận", tuy: "tùy trường hợp", xau: "cần để ý" };
  const hoaDau = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
  const cau = (s) => { const t = hoaDau(String(s || "").trim()); return !t || /[.!?]$/.test(t) ? t : `${t}.`; };

  // Vị trí của sao và cách cục trong lá số đang mở.
  function trongLaSo(chart) {
    const sao = new Map(), cach = new Map();
    for (const p of chart?.palaces || []) for (const s of p.stars || []) sao.set(s.saoTen.normalize("NFC").toLowerCase(), `${p.palace_name} (${p.branch_name})`);
    for (const c of (chart && root.CachCuc?.timCachCuc?.(chart)) || []) cach.set(c.ma, `cung ${c.cung}: ${c.vi}`);
    return { sao, cach };
  }

  // Gom mọi mục về một dạng: { id, nhom, ten, phu, noi, y[[nhãn, lời]] }
  function tatCa(chart) {
    const Y = root.YNghiaSao, L = root.LuanCung, P = root.PhuTinhCung, C = root.CachCuc, B = root.BatTuMoRong, M = root.LaSoMoRong, co = trongLaSo(chart), ds = [];
    const them = (nhom, ten, phu, y, noi = "") => ds.push({
      nhom, ten, phu, noi,
      y: y.filter(([, t]) => t).map(([k, t]) => [k, k.endsWith("Nguồn") ? t : cau(t)]),
    });
    // Lời riêng từng cung: chính tinh, Tứ Hóa, các bộ phụ tinh đi đôi, rồi tới phụ tinh lẻ và vòng Tràng Sinh.
    const theoCung = (ten, nhom) => {
      if (P?.CO_DINH?.[ten]) return [[`Ở cung ${P.CO_DINH[ten][0]}`, P.CO_DINH[ten][1]]];
      const bo = Object.entries(L?.CAP || {}).find(([, c]) => c.sao.includes(ten));
      const loi = (c, i) => (nhom === "chinh" ? L?.chinhTinh(ten, c) : nhom === "hoa" ? L?.tuHoa(ten, c) : bo ? bo[1].cung[i] : P?.loi?.(ten, c));
      const ds = (L?.CUNG || []).map((c, i) => [`Ở cung ${c}`, loi(c, i)]).filter(([, t]) => t);
      return bo && bo[1].sao.length > 1 ? [["Lời theo cung", `dùng chung cho bộ ${bo[0]}`], ...ds] : ds;
    };
    for (const o of Y?.tatCa?.() || []) {
      const chinh = o.nhom === "chinh";
      them(o.nhom, o.ten, [o.biet, o.hanh ? `hành ${o.hanh}` : "", Y.NHOM[o.nhom].ten].filter(Boolean).join(" · "),
        [["Nghĩa", o.y], ["Khi sáng", o.sang], ["Khi tối", o.toi], ["Hợp việc", o.hop], ["Lưu ý", o.xem],
          ...theoCung(o.ten, o.nhom)],
        co.sao.get(o.ten.normalize("NFC").toLowerCase()) || "");
    }
    themCachCuc(C, root.CachCuc250, co.cach, them);
    for (const [sao, ten, y] of L?.DONG_CUNG || []) them("cap", ten, sao.join(" và "), [["Nghĩa", y]], sao.every((s) => co.sao.get(s.toLowerCase()) && co.sao.get(s.toLowerCase()) === co.sao.get(sao[0].toLowerCase())) ? co.sao.get(sao[0].toLowerCase()) : "");
    for (const c of L?.CUNG || []) them("cung", `Cung ${c}`, "", [["Nói về", L.CUNG_Y[c]], ["Khi không có sao chính", L.voChinhDieu(c)], ["Khi gặp Tuần hoặc Triệt", L.tuanTriet(c)], ["Khi đại hạn tới đây", L.daiHan(c)]]);
    for (const [k, y] of Object.entries(B?.THAP_THAN || {})) them("battu", k, "Thập thần", [["Nghĩa", y]]);
    for (const [k, y] of Object.entries(B?.TS_Y || {})) them("battu", k, "Vòng trường sinh của Nhật chủ", [["Nghĩa", y]]);
    for (const [k, [loai, y]] of Object.entries(B?.SAO_Y || {})) them("battu", k, `Sao trong Bát Tự · ${LOAI[loai] || ""}`, [["Nghĩa", y]]);
    for (const [k, [loai, y]] of Object.entries(B?.QH_Y || {})) them("battu", k, `Quan hệ giữa các trụ · ${LOAI[loai] || ""}`, [["Nghĩa", y]]);
    for (const [k, y] of Object.entries(M?.NAP_AM || {})) them("napam", M.hoaTen(k), namNapAm(k), [["Hình tượng", y]]);
    for (const [k, y] of THUAT_NGU) them("thuatngu", k, "Thuật ngữ", [["Nghĩa", y]]);
    return ds.map((x, i) => ({ id: i, ...x }));
  }
  // 30 nạp âm xếp theo thứ tự 60 hoa giáp: cặp thứ i ứng với hai năm liền nhau.
  function namNapAm(k) {
    const M = root.LaSoMoRong, i = Object.keys(M.NAP_AM).indexOf(k) * 2;
    return `${M.CAN[i % 10]} ${M.CHI[i % 12]}, ${M.CAN[(i + 1) % 10]} ${M.CHI[(i + 1) % 12]}`;
  }

  // Giữ mục của bộ dò làm đầu mối. Tên chung có thể bao gồm nhiều biến thể
  // với điều kiện riêng, chẳng hạn Hỏa Tham và Linh Tham.
  function themCachCuc(C, sach, co, them) {
    const bang = new Map();
    const cach = C?.DANH_SACH || [];
    // Khi dùng riêng tra-sao.js mà không nạp danh mục, giữ bộ tra cứu gốc.
    for (const c of sach ? cach : cach.slice(0, C?.SO_CACH_GOC ?? cach.length)) {
      bang.set(c.ma, { c, muc: [] });
    }
    for (const x of [...(sach?.DANH_SACH || []), ...(sach?.BO_SUNG || [])]) {
      const id = x.ma || x.trung || x.stt;
      if (!bang.has(id)) bang.set(id, { muc: [] });
      bang.get(id).muc.push(x);
    }
    for (const { c, muc } of bang.values()) {
      const chinh = muc.filter(x => !x.trung);
      const dau = chinh[0] || c;
      const ten = c?.ten || dau.ten;
      const khac = muc.map(x => x.ten).filter(t => t.toLowerCase() !== ten.toLowerCase());
      const han = [...new Set(muc.flatMap(x => [x.han, x.hanKhac]).filter(Boolean))];
      const phu = [LOAI[c?.loai ?? dau.loai], sach?.NHOM[dau.nhom], ...han];
      const y = [["Tên khác", khac.join(", ")], ["Chữ Hán", han.join(", ")]];
      for (const x of chinh) {
        const nhan = chinh.length > 1 ? x.ten + " · " : "";
        if (x.tt === "chua-xac-minh") phu.push("Chưa xác minh");
        y.push([nhan + "Điều kiện", x.dk], [nhan + "Nghĩa", x.y], [nhan + "Nguồn", x.nguon]);
      }
      if (c && !chinh.some(x => x.y === c.y)) y.push([muc.length ? "Lời của bộ dò" : "Nghĩa", c.y]);
      them("cach", ten, phu.filter(Boolean).join(" · "), y, co.get(c?.ma) || "");
    }
  }

  const boDau = (s) => (root.YNghiaSao?.boDau ? root.YNghiaSao.boDau(s) : String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase());
  // Tên khớp đứng trước, rồi tới chữ phụ, sau cùng là lời giải thích. Tìm không cần gõ dấu.
  function tim(ds, chu, nhom = "") {
    const q = boDau(String(chu || "").trim()).replace(/\s+/g, " "), loc = ds.filter((x) => !nhom || x.nhom === nhom || (nhom === "sao" && !NHOM_KHAC[x.nhom]) || (nhom === "cua-toi" && x.noi));
    if (!q) return loc;
    const bien = root.YNghiaSao?.tim?.(chu)?.ten; // tên gọi khác, ví dụ Thiên Diêu là Thiên riêu
    const diem = (x) => {
      const t = boDau(x.ten);
      if (x.nhom === "cach" && x.ten.toLowerCase() === String(chu).trim().toLowerCase()) return -1;
      if (x.ten === bien || t === q) return 0;
      if (x.nhom === "cach" && x.y.some(([k, y]) => ["Tên khác", "Chữ Hán"].includes(k) && boDau(y).replace(/\.$/, "").split(", ").includes(q))) return 0;
      return t.startsWith(q) ? 1 : t.includes(q) ? 2 : boDau(x.phu).includes(q) ? 3 : x.y.some(([, y]) => boDau(y).includes(q)) ? 4 : 9;
    };
    return loc.map((x) => [diem(x), x]).filter(([d]) => d < 9).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
  }

  const api = { VERSION, THUAT_NGU, NHOM_KHAC, tatCa, tim, namNapAm };
  root.TraSao = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  /* ---------- Giao diện ---------- */
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const MOI_LAN = 60;
  let ds = [], cuaChart, hien = MOI_LAN;
  const muc = (x) => `<details class="kd-item tc-muc"><summary>${esc(x.ten)}${x.phu ? ` <small>${esc(x.phu)}</small>` : ""}${x.noi ? ` <span class="lich-badge lich-kha">${esc(x.noi.startsWith("cung ") ? "có trong lá số" : x.noi)}</span>` : ""}</summary>
    <dl class="lich-facts">${x.noi.startsWith("cung ") ? `<dt>Trong lá số</dt><dd>${esc(cau(x.noi))}</dd>` : ""}${x.y.map(([k, y]) => `<dt>${esc(k)}</dt><dd>${esc(y)}</dd>`).join("")}</dl></details>`;
  function ve() {
    const chart = root.TuviHopHonHost?.chart?.() || null;
    if (chart !== cuaChart || !ds.length) { cuaChart = chart; ds = tatCa(chart); }
    const kq = tim(ds, $("tcTim").value, $("tcNhom").value);
    $("tcDem").textContent = kq.length ? `${kq.length} mục${kq.length > hien ? `, đang hiện ${hien} mục đầu` : ""}.` : $("tcNhom").value === "cua-toi" && !chart ? "Chưa lập lá số. Lập lá số trước để xem các sao của bạn." : "Không tìm thấy. Thử gõ ngắn hơn, ví dụ “đào hoa”, “tam hợp”.";
    $("tcKetQua").innerHTML = kq.slice(0, hien).map(muc).join("") + (kq.length > hien ? '<button type="button" class="secondary-button" id="tcThem">Hiện thêm</button>' : "");
    if (kq.length === 1) $("tcKetQua").querySelector("details").open = true;
  }
  function init() {
    const o = $("tcTim");
    if (!o || o.dataset.daGan) return;
    o.dataset.daGan = "1";
    const nhom = [["", "Tất cả"], ["cua-toi", "Có trong lá số của tôi"], ["sao", "Mọi sao"], ...Object.entries(root.YNghiaSao?.NHOM || {}).map(([k, v]) => [k, `Sao: ${v.ten}`]), ...Object.entries(NHOM_KHAC)];
    $("tcNhom").innerHTML = nhom.map(([k, t]) => `<option value="${esc(k)}">${esc(t)}</option>`).join("");
    const lai = () => { hien = MOI_LAN; ve(); };
    o.addEventListener("input", lai); $("tcNhom").addEventListener("change", lai);
    $("tcKetQua").addEventListener("click", (e) => { if (e.target.id === "tcThem") { hien += MOI_LAN; ve(); } });
    document.querySelector('.tab-button[data-tab="tracuu"]')?.addEventListener("click", ve);
    ve();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(typeof window !== "undefined" ? window : globalThis);
