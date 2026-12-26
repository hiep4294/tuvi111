/* Sao lưu và khôi phục mọi dữ liệu trang lưu trên máy: sổ lá số, gia phả, lịch sử, luận giải đã dán, cài đặt hiển thị.
 * Chỉ đọc và ghi các khóa có trong danh sách dưới đây. Khóa API, mã AI và địa chỉ máy chủ không bao giờ nằm trong tệp. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0", DINH_DANG = "tuvi111-sao-luu", TIEN_TO_LUAN = "tuvi-chatgpt-reply:", TRUOC = "tuvi-truoc-khoi-phuc";
  const TOI_DA_TEP = 8 * 1024 * 1024;
  // kieu: "ds" là danh sách (gộp được), "json" là một bản ghi, "chu" là chữ thường.
  const KHOA = [
    { khoa: "tuvi-so-la-so", nhom: "Sổ lá số", kieu: "ds" },
    { khoa: "tuvi111.giaPha.v1", nhom: "Gia phả", kieu: "ds" },
    { khoa: "tuvi.kinhdich.lichsu", nhom: "Quẻ đã lập", kieu: "ds" },
    { khoa: "tuvi.giaixam.lichsu", nhom: "Thẻ xăm đã xem", kieu: "ds" },
    { khoa: "tuvi-chatgpt-recent", nhom: "", kieu: "ds" },
    { khoa: "tuvi-ai-bai", nhom: "Bài AI đã lưu", kieu: "ds" },
    { khoa: "tuvi-web-profile", nhom: "Hồ sơ đang dùng", kieu: "json" },
    { khoa: "tuvi-web-last-input", nhom: "Hồ sơ đang dùng", kieu: "json" },
    { khoa: "tuvi-hop-hon-nguoi-kia", nhom: "Người thứ hai khi xem tuổi hợp", kieu: "json" },
    { khoa: "tuvi.vankhan.nguoi", nhom: "Tên, địa chỉ trong văn khấn", kieu: "json" },
    { khoa: "tuvi.giaixam.bo", nhom: "Cài đặt", kieu: "chu" },
    { khoa: "tuvi-xem-gon", nhom: "Cài đặt", kieu: "chu" },
    { khoa: "tuvi.laban", nhom: "Cài đặt", kieu: "json" },
    { khoa: "tuvi.giocu", nhom: "", kieu: "ds" },
  ];
  const CHO_PHEP = new Map(KHOA.map((x) => [x.khoa, x]));
  const NHOM_LUAN = "Luận giải ChatGPT đã dán";
  const loaiKhoa = (k) => CHO_PHEP.get(k) || (k.startsWith(TIEN_TO_LUAN) && k.length > TIEN_TO_LUAN.length ? { khoa: k, nhom: NHOM_LUAN, kieu: "chu" } : null);
  const docJson = (s) => { try { return JSON.parse(s); } catch (_) { return undefined; } };

  function hopLe(k, v) {
    const l = loaiKhoa(k);
    if (!l || typeof v !== "string") return false;
    if (l.kieu === "chu") return true;
    const o = docJson(v);
    return l.kieu === "ds" ? Array.isArray(o) : Boolean(o) && typeof o === "object" && !Array.isArray(o);
  }
  function thuThap(kho) {
    const duLieu = {};
    for (let i = 0; i < kho.length; i++) { const k = kho.key(i), v = kho.getItem(k); if (hopLe(k, v)) duLieu[k] = v; }
    return duLieu;
  }
  const taoTep = (kho, luc = new Date()) => ({ dinhDang: DINH_DANG, phienBan: 1, taoLuc: luc.toISOString(), duLieu: thuThap(kho) });

  // Đếm theo nhóm để người dùng biết trong tệp có gì.
  function tomTat(duLieu) {
    const dem = new Map();
    for (const [k, v] of Object.entries(duLieu)) {
      const l = loaiKhoa(k);
      if (!l?.nhom) continue;
      const n = l.kieu === "ds" ? docJson(v).length : 1;
      if (n) dem.set(l.nhom, l.nhom === "Hồ sơ đang dùng" || l.nhom === "Cài đặt" ? 1 : (dem.get(l.nhom) || 0) + n);
    }
    return [...dem].map(([ten, so]) => ({ ten, so, coDem: ![ "Hồ sơ đang dùng", "Cài đặt", "Người thứ hai khi xem tuổi hợp", "Tên, địa chỉ trong văn khấn"].includes(ten) }));
  }
  const keTomTat = (duLieu) => tomTat(duLieu).map((x) => (x.coDem ? `${x.ten} (${x.so})` : x.ten)).join(", ");

  function docTep(chu) {
    const o = docJson(chu);
    if (!o || o.dinhDang !== DINH_DANG || !o.duLieu || typeof o.duLieu !== "object") throw new Error("Đây không phải tệp sao lưu của trang này.");
    const duLieu = Object.fromEntries(Object.entries(o.duLieu).filter(([k, v]) => hopLe(k, v)));
    if (!Object.keys(duLieu).length) throw new Error("Tệp không có dữ liệu nào dùng được.");
    return { taoLuc: typeof o.taoLuc === "string" ? o.taoLuc : "", duLieu };
  }

  // Gộp hai danh sách: giữ mục đang có, thêm mục chưa có. Mục có id thì so theo id; sổ lá số so theo tên,
  // ngày giờ sinh, giới tính (như khi bấm Lưu vào sổ); còn lại so cả nội dung.
  function gopDs(cu, moi, khoa) {
    const nguoi = (x) => JSON.stringify([String(x.name || "").trim().toLowerCase(), x.birthDate, Number(x.hour), Number(x.minute), Number(x.gender)]);
    const dau = (x) => (x && typeof x === "object" && x.id ? `id:${x.id}` : khoa === "tuvi-so-la-so" && x && typeof x === "object" ? nguoi(x) : JSON.stringify(x));
    const co = new Set(cu.map(dau));
    return [...cu, ...moi.filter((x) => { const d = dau(x); if (co.has(d)) return false; co.add(d); return true; })];
  }
  function gop(dangCo, tep) {
    const kq = { ...dangCo };
    for (const [k, v] of Object.entries(tep)) {
      if (!(k in kq)) kq[k] = v;
      else if (loaiKhoa(k).kieu === "ds") kq[k] = JSON.stringify(gopDs(docJson(kq[k]), docJson(v), k));
    }
    return kq;
  }

  // Ghi trọn bộ; hết chỗ chứa giữa chừng thì trả lại đúng như cũ rồi mới báo lỗi.
  function ghiTron(kho, moi) {
    const cu = thuThap(kho);
    const dat = (bo) => { for (const k of Object.keys(thuThap(kho))) if (!(k in bo)) kho.removeItem(k); for (const [k, v] of Object.entries(bo)) kho.setItem(k, v); };
    try { dat(moi); } catch (_) { for (const k of Object.keys(moi)) kho.removeItem(k); dat(cu); throw new Error("Trình duyệt hết chỗ chứa. Dữ liệu cũ vẫn giữ nguyên."); }
  }
  const khoiPhuc = (kho, duLieu, cach) => ghiTron(kho, cach === "thay" ? duLieu : gop(thuThap(kho), duLieu));

  const api = { VERSION, KHOA, thuThap, taoTep, docTep, tomTat, keTomTat, gop, khoiPhuc, ghiTron };
  root.SaoLuu = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  /* ---------- Giao diện (đầu tab Dữ liệu) ---------- */
  const $ = (id) => document.getElementById(id);
  const p2 = (n) => String(n).padStart(2, "0");
  const ngayGio = (d) => `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
  let choKhoiPhuc = null;
  const bao = (chu) => { $("slThongBao").textContent = chu; };
  function veDangCo() {
    const ke = keTomTat(thuThap(root.localStorage));
    $("slDangCo").textContent = ke ? `Trên máy này đang có: ${ke}.` : "Trên máy này chưa có dữ liệu nào để sao lưu.";
    $("slTai").disabled = !ke;
  }
  function tai() {
    const d = new Date(), url = URL.createObjectURL(new Blob([JSON.stringify(taoTep(root.localStorage, d))], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `tuvi-sao-luu-${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}.json` });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    root.NhacSaoLuu?.daSaoLuu?.();
    bao("Đã tạo tệp sao lưu. Tệp có họ tên, ngày sinh, gia phả nên hãy cất ở nơi riêng tư.");
  }
  async function chonTep(e) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      if (f.size > TOI_DA_TEP) throw new Error("Tệp quá lớn.");
      choKhoiPhuc = docTep(await f.text());
      const luc = new Date(choKhoiPhuc.taoLuc);
      $("slTrongTep").textContent = `Tệp${Number.isNaN(luc.getTime()) ? "" : ` tạo lúc ${ngayGio(luc)}`} có: ${keTomTat(choKhoiPhuc.duLieu)}.`;
      $("slChon").hidden = false; bao("");
    } catch (err) { choKhoiPhuc = null; $("slChon").hidden = true; bao(`Không đọc được tệp: ${err.message}`); }
  }
  function lam(cach) {
    if (!choKhoiPhuc) return;
    if (cach === "thay" && !root.confirm("Bỏ dữ liệu đang có trên máy này rồi thay bằng dữ liệu trong tệp?")) return;
    let giu = true;
    try { root.sessionStorage.setItem(TRUOC, JSON.stringify(thuThap(root.localStorage))); } catch (_) { giu = false; }
    if (!giu && !root.confirm("Máy không đủ chỗ giữ bản cũ cho nút Hoàn tác. Vẫn khôi phục?")) return;
    try {
      khoiPhuc(root.localStorage, choKhoiPhuc.duLieu, cach);
      root.location.reload(); // để mọi tab đọc lại dữ liệu mới
    } catch (err) { root.sessionStorage.removeItem(TRUOC); bao(err.message); }
  }
  function hoanTac() {
    const cu = docJson(root.sessionStorage.getItem(TRUOC) || "");
    if (!cu) return;
    try { ghiTron(root.localStorage, cu); root.sessionStorage.removeItem(TRUOC); root.location.reload(); } catch (err) { bao(err.message); }
  }
  function init() {
    if (!$("saoLuu") || $("saoLuu").dataset.daGan) return;
    $("saoLuu").dataset.daGan = "1";
    $("slTai").addEventListener("click", tai);
    $("slTep").addEventListener("change", chonTep);
    $("slGop").addEventListener("click", () => lam("gop"));
    $("slThay").addEventListener("click", () => lam("thay"));
    $("slHuy").addEventListener("click", () => { choKhoiPhuc = null; $("slChon").hidden = true; });
    $("slHoanTac").addEventListener("click", hoanTac);
    document.querySelector('.tab-button[data-tab="json"]')?.addEventListener("click", veDangCo);
    let coTruoc = false;
    try { coTruoc = Boolean(root.sessionStorage.getItem(TRUOC)); } catch (_) {}
    $("slHoanTac").hidden = !coTruoc;
    if (coTruoc) bao("Đã khôi phục xong. Bấm Hoàn tác nếu muốn trở lại dữ liệu trước đó.");
    veDangCo();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(typeof window !== "undefined" ? window : globalThis);
