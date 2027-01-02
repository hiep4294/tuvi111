/* Ô "Tìm nhanh" ở đầu trang: gõ việc cần xem ("cưới", "hướng bếp", "giỗ"…) để tới đúng mục và điền sẵn lựa chọn.
 * Gõ không dấu cũng được. Ngoài các mục cố định, danh sách lấy thêm từ: việc chọn ngày, việc xem theo tuổi, bài văn khấn. Phím tắt: Ctrl+K hoặc /. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const boDau = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  // [tên hiện ra, từ khóa thêm, tab, việc làm sau khi mở: { o: cuộn tới, gia: {id: giá trị}, gui: form bấm hộ, mat: mặt la bàn, nhin: cách nhìn bầu trời }]
  const MUC = [
    ["Lập lá số Tử Vi, Bát Tự", "tu tru ngay gio sinh xem so menh van menh 12 cung", "chart"],
    ["Lá số 3D", "ba chieu hanh tinh", "chart"],
    ["Quan hệ giữa các cung", "tam hop xung chieu nhi hop giap", "relations"],
    ["Bảng tổng hợp lá số", "ket luan tom tat", "combined"],
    ["Vận hạn theo năm", "sao chieu menh la hau ke do tam tai kim lau hoang oc han cung sao giai han nam nay luu nien", "vanhan"],
    ["Bầu trời lúc sinh, bầu trời bây giờ", "3d sao hanh tinh thien van mat trang mat troi khoa hoc 28 tu chom", "bautroi"],
    ["Hệ Mặt Trời, 24 tiết khí", "3d hanh tinh trai dat quy dao", "bautroi", { nhin: "he" }],
    ["Tra cứu sao, cách cục", "y nghia tu dien chinh tinh phu tinh", "tracuu"],
    ["Không nhớ giờ sinh: so 12 giờ", "tim gio sinh quen khong ro", "giosinh"],
    ["Hỏi AI, lời nhắc cho AI", "prompt chatgpt gemini claude tri tue nhan tao", "prompt"],
    ["Sao lưu, chuyển dữ liệu sang máy khác", "backup khoi phuc json xuat nhap", "json"],
    ["Hôm nay: ngày âm, giờ hoàng đạo", "lich am hom nay can chi gio tot", "ngaytot"],
    ["Lịch tháng âm dương", "lich van nien hoang dao hac dao", "ngaytot", { o: "lichThang" }],
    ["Đổi ngày âm sang dương, dương sang âm", "chuyen lich quy doi", "ngaytot", { o: "doiNgayTitle" }],
    ["Tuổi hợp nhau: vợ chồng, làm ăn", "xem tuoi ket hon yeu hop tuoi doi tac", "tuoihop", { o: "thForm" }],
    ["So hai lá số (hợp hôn)", "vo chong cuoi ket hon hai nguoi", "tuoihop", { o: "hhForm" }],
    ["Tuổi làm nhà", "xay nha dong tho kim lau hoang oc tam tai muon tuoi", "tuoihop", { o: "lnForm" }],
    ["Tuổi xông đất", "xong nha tet dau nam", "tuoihop", { o: "xdForm" }],
    ["Chọn năm sinh con", "de con tuoi con hop bo me", "tuoihop", { o: "scForm" }],
    ["Màu, số, tên hợp ngũ hành", "mau xe mau ao dat ten con so dien thoai menh kim moc thuy hoa tho phong thuy", "tuoihop", { o: "nhForm" }],
    ["Thần số học", "so chu dao ngay sinh ten pytago numerology", "thanso"],
    ["Hướng nhà, hướng cửa theo tuổi", "bat trach huong hop cung menh dong tu tay tu", "huong", { gia: { huongNeed: "nha" }, gui: "huongForm" }],
    ["Hướng bếp", "dat bep tao quan", "huong", { gia: { huongNeed: "bep" }, gui: "huongForm" }],
    ["Hướng giường ngủ", "dau giuong phong ngu", "huong", { gia: { huongNeed: "giuong" }, gui: "huongForm" }],
    ["Hướng xuất hành hôm nay", "di xa hy than tai than huong tot", "huong", { gia: { huongNeed: "xuathanh" }, gui: "huongForm" }],
    ["La bàn phong thủy 24 sơn", "do huong nha la kinh bac nam dong tay compa", "laban"],
    ["La kinh cổ: 72 long, 60 long, 28 tú", "la ban phan kim xuyen son thau dia nhan ban thien ban", "laban", { mat: "lakinh" }],
    ["Thái Tuế, Tam sát, Ngũ Hoàng của năm", "sat phuong dong tho sua nha la ban huong ky", "laban", { mat: "sat" }],
    ["Giờ nắng chiếu vào nhà", "huong nang mat troi la ban nong tay", "laban", { mat: "mattroi" }],
    ["La bàn đi đường, hàng hải", "phuong vi ly giac bac that ban do", "laban", { mat: "hanghai" }],
    ["Thước Lỗ Ban", "lo ban kich thuoc cua ban tho 52 42 38", "laban", { o: "lbanForm" }],
    ["Huyền không phi tinh", "sao bay van 9 tinh ban nha", "huyenkhong"],
    ["Gia phả, cây dòng họ", "ong ba to tien ho hang", "giapha"],
    ["Ngày giỗ sắp tới, nhắc giỗ", "gio chap dam gio cung com", "giapha"],
    ["Gieo quẻ Kinh Dịch", "boi que xin que luc hao mai hoa", "kinhdich"],
    ["Lục Nhâm, Kỳ Môn, xem nhanh một việc", "tieu luc nham khong minh doi that lac mat do", "kinhdich", { o: "kdPhuongPhap" }],
    ["Giải xăm", "xin xam the quan am quan thanh", "xinxam"],
    ["Văn khấn", "bai cung le khan vai ram mung mot", "vankhan"],
    ["Hát văn, sớ, văn cúng cổ", "chau van hau dong so", "vankhan", { o: "hvBai" }],
    ["Đình, đền, chùa, lễ hội", "di tich mieu phu than thanh dia chi", "ditich"],
  ].map(([ten, tu, tab, lam]) => ({ ten, tu, tab, lam: lam || {} }));
  const BO_QUA = new Set("xem khi nao cho cua la gi toi muon can nen co khong duoc o dau the coi tra cuu bai".split(" "));

  /** Mục lấy từ các mô-đun đã nạp. */
  function mucThem() {
    const ds = [];
    for (const [k, v] of Object.entries(root.LichNgayTot?.MUC_DICH || {})) ds.push({ ten: `Ngày tốt: ${v.ten}`, tu: "chon ngay dep gio lanh", tab: "ngaytot", lam: { gia: { ngayTotPurpose: k }, gui: "ngayTotForm", o: "ngayTotForm" } });
    for (const [k, v] of Object.entries(root.XemViec?.VIEC || {})) ds.push({ ten: `Xem tuổi: ${v.ten}`, tu: "nam nay tuoi viec", tab: "tuoihop", lam: { gia: { xvViec: k }, o: "xvForm" } });
    for (const b of root.VanKhan?.BAI || []) ds.push({ ten: `Văn khấn: ${b.ten}`, tu: "bai cung le khan", tab: "vankhan", lam: { gia: { vkLoai: b.ma } } });
    return ds;
  }
  const tachTu = (s) => String(s || "").normalize("NFC").toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  /** Điểm khớp của một mục với các từ đã gõ; 0 là không khớp. coDau: các từ gõ có dấu, trùng cả dấu thì hơn ("cưới" không phải "cuối"). */
  function diem(m, tu, coDau = []) {
    const ten = ` ${m._ten ??= boDau(m.ten)} `, them = ` ${m._tu ??= boDau(m.tu)} `, goc = (m._goc ??= tachTu(m.ten));
    let d = m.lam && !/^(Ngày tốt|Xem tuổi|Văn khấn): /.test(m.ten) ? 0.5 : 0, du = 0;
    for (const t of tu) { const x = ten.includes(` ${t}`) ? 5 : them.includes(` ${t}`) ? 3 : 0; if (x) { d += x + ((x === 5 ? ten : them).includes(` ${t} `) ? 1 : 0); du++; } }
    for (const t of coDau) if (goc.includes(t)) d += 4;
    if (!du) return 0;
    const cum = tu.join(" ");
    if (tu.length > 1 && ten.includes(` ${cum}`)) d += 6; else if (tu.length > 1 && them.includes(` ${cum}`)) d += 3;
    return d + (du === tu.length ? 100 : 0) - ten.length / 200;
  }
  /** Tên có từ đọc không dấu thì trùng, nhưng dấu khác hẳn chữ đã gõ: "cuối năm" khi đang tìm "cưới". */
  const saiDau = (m, coDau) => coDau.some((t) => { const k = boDau(t), c = m._goc.filter((x) => boDau(x).startsWith(k)); return c.length > 0 && !c.some((x) => x.startsWith(t)); });
  function tim(chuoi, ds = [...MUC, ...mucThem()], toiDa = 8) {
    const het = boDau(chuoi).split(" ").filter(Boolean), loc = het.filter((t) => !BO_QUA.has(t)), tu = loc.length ? loc : het;
    if (!tu.length) return [];
    const coDau = tachTu(chuoi).filter((t) => boDau(t) !== t && tu.includes(boDau(t)));
    let kq = ds.map((m, i) => ({ m, d: diem(m, tu, coDau), i })).filter((x) => x.d > 0).sort((a, b) => b.d - a.d || a.i - b.i);
    const dung = coDau.length ? kq.filter((x) => !saiDau(x.m, coDau)) : kq; if (dung.length) kq = dung;
    const du = kq.filter((x) => x.d > 90);
    return Object.assign((du.length ? du : kq).slice(0, toiDa).map((x) => x.m), { du: du.length > 0 }); // du: có mục chứa đủ mọi từ đã gõ
  }

  const api = { VERSION, MUC, boDau, tim };
  root.TimNhanh = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  const el = (id) => document.getElementById(id);
  /** Mở mục đã chọn: chuyển tab, chờ mô-đun nạp xong rồi điền lựa chọn. */
  async function mo(m) {
    const L = m.lam;
    try { await root.TabLazy.mo(m.tab); } catch (_) { root.toast?.("Chưa tải được mục này, hãy kiểm tra mạng rồi thử lại."); return; }
    for (const [id, v] of Object.entries(L.gia || {})) { const o = el(id); if (o && o.value !== v) { o.value = v; o.dispatchEvent(new Event("input", { bubbles: true })); o.dispatchEvent(new Event("change", { bubbles: true })); } }
    if (L.gui) el(L.gui)?.requestSubmit();
    if (L.mat) root.LaBanUI?.chonMat(L.mat);
    if (L.nhin) document.querySelector(`#tab-bautroi [data-nhin="${L.nhin}"]`)?.click();
    if (L.o) { const o = el(L.o); o?.closest("details")?.setAttribute("open", ""); (o?.closest(".card") || o)?.scrollIntoView({ block: "start" }); }
  }
  function khoiDong() {
    const o = el("timNhanh"), hop = el("timNhanhDs");
    if (!o || !hop) return;
    const nut = (t) => document.querySelector(`.tab-button[data-tab="${t}"]`)?.textContent.trim() || "";
    let ds = [], chon = -1;
    const dong = () => { hop.hidden = true; o.setAttribute("aria-expanded", "false"); o.removeAttribute("aria-activedescendant"); chon = -1; };
    function danhDau(i) {
      chon = ds.length ? (i + ds.length) % ds.length : -1;
      [...hop.children].forEach((li, k) => { li.setAttribute("aria-selected", String(k === chon)); if (k === chon) { o.setAttribute("aria-activedescendant", li.id); li.scrollIntoView({ block: "nearest" }); } });
    }
    function ve() {
      const chu = o.value.trim();
      if (!chu) return dong();
      ds = tim(chu);
      // Không có mục nào đúng hẳn thì vẫn tra được chữ đó trong từ điển sao và danh sách di tích.
      const tra = chu.length < 2 ? [] : [{ ten: `Tra “${chu}” trong từ điển sao, cách cục`, tab: "tracuu", lam: { gia: { tcTim: chu } } }, { ten: `Tìm đình, đền, chùa “${chu}”`, tab: "ditich", lam: { gia: { dtTim: chu } } }];
      ds = ds.du ? [...ds, ...tra] : [...tra, ...ds.slice(0, 3)];
      hop.replaceChildren(...ds.map((m, i) => {
        const li = document.createElement("li"), b = document.createElement("b"), s = document.createElement("small");
        li.id = `timNhanh${i}`; li.setAttribute("role", "option"); li.dataset.i = String(i);
        b.textContent = m.ten; s.textContent = nut(m.tab); li.append(b, s);
        return li;
      }));
      hop.hidden = false; o.setAttribute("aria-expanded", "true");
      danhDau(0);
    }
    const di = (i) => { const m = ds[i]; if (!m) return; o.value = ""; dong(); o.blur(); mo(m); };
    o.addEventListener("focus", () => { for (const t of ["tuoihop", "vankhan"]) root.TabLazy?.tai(t).then(() => { if (!hop.hidden) ve(); }, () => {}); if (o.value) ve(); });
    o.addEventListener("input", ve);
    o.addEventListener("blur", () => setTimeout(dong, 150));
    o.addEventListener("keydown", (e) => {
      if (e.isComposing) return; // đang gõ dấu tiếng Việt bằng bộ gõ
      if (e.key === "Escape") { o.value = ""; dong(); } else if (hop.hidden) return;
      else if (e.key === "ArrowDown") danhDau(chon + 1); else if (e.key === "ArrowUp") danhDau(chon - 1); else if (e.key === "Enter") di(chon); else return;
      e.preventDefault();
    });
    hop.addEventListener("pointerdown", (e) => e.preventDefault()); // giữ con trỏ trong ô để danh sách chưa đóng trước khi bấm trúng
    hop.addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) di(Number(li.dataset.i)); });
    document.addEventListener("keydown", (e) => {
      const dangGo = e.target.closest?.("input,textarea,select,[contenteditable]");
      if (!((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !dangGo))) return;
      e.preventDefault(); o.focus(); o.scrollIntoView({ block: "nearest" });
    });
  }
  api.mo = mo;
  root.addEventListener("DOMContentLoaded", khoiDong);
})(typeof window !== "undefined" ? window : globalThis);
