/* Tab "Bầu trời 3D": bầu trời thật ở Việt Nam tại một thời điểm (lúc sinh, bây giờ, hoặc tự chọn).
 * Ba cách nhìn: thiên cầu nhìn từ ngoài, đứng trên mặt đất nhìn lên, hệ Mặt Trời nhìn từ ngoài.
 * Vị trí lấy của thien-van.js, sao lấy của sao-troi.js. Vẽ bằng canvas, không dùng thư viện; chỉ vẽ khi có thay đổi và tab đang hiện.
 * Trục chung của hai cách nhìn đầu: x Đông, y Bắc, z thiên đỉnh. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const coNode = typeof module !== "undefined" && module.exports;
  const T = root.ThienVan || (coNode ? require("./thien-van.js") : null), S = root.SaoTroi || (coNode ? require("./sao-troi.js") : null);
  const RAD = Math.PI / 180, NGAY = 86400000, { sin, cos, sqrt, max, min, abs, round, floor, PI } = Math;
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const so = (x, le = 1) => x.toFixed(le).replace(".", ","), hai = (n) => String(n).padStart(2, "0");
  const HUONG8 = ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"];
  const huong8 = (d) => HUONG8[round(T.v360(d) / 45) % 8];
  const MAU_HANH = { Kim: "#f4f1e4", "Mộc": "#ffc98a", "Thủy": "#9fd0ff", "Hỏa": "#ff7a5c", "Thổ": "#f0d27a" };

  /* ---------- Giờ đồng hồ và giờ UTC ---------- */
  const mien = (noi) => root.GioMatTroi?.mienTinh?.(noi.ten) || "bac";
  const mui = (o, noi) => root.GioMatTroi?.muiGio?.(o, mien(noi)) ?? 7;
  /** Giờ đồng hồ ở Việt Nam (tính cả múi giờ cũ) sang ms UTC. */
  const tuDongHo = (o, noi) => Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute) - mui(o, noi) * 3600000;
  const tach = (ms, m) => { const d = new Date(ms + m * 3600000); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes() }; };
  function dongHo(ms, noi) {
    let m = 7;
    for (let k = 0; k < 2; k++) m = mui(tach(ms, m), noi);
    return { ...tach(ms, m), mui: m };
  }

  /* ---------- Số liệu một thời điểm ---------- */
  /** Vật đang ở tú nào: so xích kinh với sao mốc của 28 tú. */
  function tuCua(ra, tuMs) {
    const P = T.tueSai(T.theKy(tuMs)), moc = S.TU.map((t) => T.gocCua(T.nhan(P, T.vec(t.moc[0] / 100, t.moc[1] / 100))).ra);
    let hay = 0, gan = 400;
    moc.forEach((m, i) => { const d = T.v360(ra - m); if (d < gan) { gan = d; hay = i; } });
    return S.TU[hay].ten;
  }
  function soLieu(ms, noi) {
    const nhin = (v) => T.nhinTu(v, ms, noi.vi, noi.kinh), dh = dongHo(ms, noi), dauNgay = tuDongHo({ ...dh, hour: 0, minute: 0 }, noi);
    const troi = T.matTroi(ms), trang = T.matTrang(ms), pha = T.phaTrang(ms), ht = nhin(troi), hm = nhin(trang);
    const hanh = T.HANH_TINH.map((h) => {
      const v = T.hanhTinh(h.ma, ms), n = nhin(v), cachTroi = Math.acos(max(-1, min(1, v.v[0] * troi.v[0] + v.v[1] * troi.v[1] + v.v[2] * troi.v[2]))) / RAD;
      const thay = n.cao < 0 ? "dưới chân trời" : ht.cao > -6 ? "chìm trong ánh ngày" : cachTroi < 12 || n.cao < 5 ? "quá thấp, khó thấy" : "thấy được bằng mắt thường";
      return { ...h, ...v, ...n, cachTroi, thay, tu: tuCua(v.ra, ms) };
    });
    return {
      ms, noi, dongHo: dh, troi: { ...troi, ...ht, tu: tuCua(troi.ra, ms) }, trang: { ...trang, ...hm, tu: tuCua(trang.ra, ms) }, pha, hanh,
      tiet: T.tiet(troi.kinh), chiThang: T.chiThang(troi.kinh), troiMoc: T.mocLan(T.matTroi, dauNgay, noi.vi, noi.kinh, T.MOC_LAN.matTroi), trangMoc: T.mocLan(T.matTrang, dauNgay, noi.vi, noi.kinh, T.MOC_LAN.matTrang),
      gioThat: T.gioMatTroiThat(ms, noi.kinh), phuongTrinh: T.phuongTrinhTG(ms),
    };
  }

  const api = { VERSION, soLieu, tuCua, tuDongHo, dongHo, huong8 };
  root.BauTroi = api;
  if (coNode) module.exports = api;
  if (typeof document === "undefined" || !document.getElementById("tab-bautroi")) return;

  /* ---------- Trang ---------- */
  const el = (id) => document.getElementById(id), tab = el("tab-bautroi"), khung = el("btKhung"), ve2 = el("btCanvas"), g = ve2.getContext("2d");
  const CSS = `
.bt-khung{position:relative;height:min(64vh,600px);min-height:340px;border-radius:12px;overflow:hidden;background:#060914;touch-action:none;cursor:grab}
.bt-khung.keo{cursor:grabbing}
.bt-khung canvas{position:absolute;inset:0;width:100%;height:100%;outline-offset:-3px}
.bt-khung canvas:focus-visible{outline:3px solid #8ec5ff}
.bt-phong{position:absolute;right:8px;bottom:8px;display:grid;gap:6px}
.bt-phong button{width:44px;height:44px;border:1px solid rgba(255,255,255,.35);border-radius:10px;background:rgba(10,14,34,.72);color:#fff;font-size:20px;font-weight:700}
.bt-tin{position:absolute;left:8px;top:8px;max-width:calc(100% - 16px);margin:0;padding:6px 10px;border-radius:8px;background:rgba(6,9,20,.74);color:#fff;font-size:14px;line-height:1.35;pointer-events:none}
.bt-tin:empty{display:none}
.bt-nhin{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px}
.bt-nhin button,.bt-chay button{min-height:44px;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--paper-2);color:var(--ink);font-weight:700}
.bt-nhin button[aria-pressed=true]{border-color:var(--accent);background:var(--accent);color:#fff}
.bt-chay{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}
.bt-chay select{width:auto;min-height:44px}
.bt-chay .bt-gio{flex:1 1 220px;display:flex;align-items:center;gap:8px;margin:0;font-weight:700}
.bt-gio input{flex:1;min-width:0;min-height:36px;accent-color:var(--accent)}
.bt-gio output{min-width:3.2em;font-variant-numeric:tabular-nums}
.bt-hien{display:flex;flex-wrap:wrap;gap:4px 16px;margin-top:8px}
.bt-so{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:12px;margin-bottom:12px}
.bt-so>section{margin:0}
.bt-bang td:first-child i{display:inline-block;width:11px;height:11px;margin-right:6px;border:1px solid #8a7a66;border-radius:50%;vertical-align:-1px}
@media (max-width:680px){.bt-nhin button{padding:6px 4px;font-size:14px}}
.bt-in{display:none}@media print{.bt-in{display:block}.bt-phong,.bt-tin,.bt-nhin,.bt-chay,.bt-hien,#btGoiY{display:none!important}}`;
  const kieu = document.createElement("style"); kieu.textContent = CSS; document.head.append(kieu);

  let ms = Date.now(), noi = T.noi("Hà Nội"), nhin = "cau", hien = { tu: true, ten: true, hoang: true }, chonVat = "";
  let rong = 0, caoK = 0, canVe = false, chayDo = 0, truoc = 0, duTich = 0, lanSo = 0, du = null;
  const mat = { cau: { yaw: 25, pitch: 20, zoom: 1 }, dat: { yaw: 180, pitch: 32, zoom: 1 }, he: { yaw: 0, pitch: 38, zoom: 1 } };
  const NHIN = { cau: "Thiên cầu", dat: "Nhìn từ mặt đất", he: "Hệ Mặt Trời" };
  const itDong = () => Boolean(root.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
  const dangMo = () => tab.classList.contains("active") && !document.hidden;

  /* ---------- Chuẩn bị số liệu vẽ ---------- */
  let saoNgay = null, saoT = 99; // vectơ sao theo xích đạo của ngày, chỉ tính lại khi cách quá nửa năm
  const phang = (d) => { const o = []; for (let i = 0; i < d.length; i += 2) o.push([d[i] / 100, d[i + 1] / 100]); return o; };
  function layBoSao(t) {
    if (saoNgay && abs(t - saoT) < 0.005) return saoNgay;
    const P = T.tueSai(t), dua = ([a, b]) => T.nhan(P, T.vec(a, b)), A = S.SAO, sao = [];
    for (let i = 0; i < A.length; i += 4) { const bv = A[i + 3] / 10; sao.push({ v: dua([A[i] / 100, A[i + 1] / 100]), to: max(0.55, 2.7 - A[i + 2] / 10 * 0.48), mau: bv < 0.1 ? "#cfe0ff" : bv < 0.7 ? "#ffffff" : bv < 1.2 ? "#ffe9c4" : "#ffc79b", mo: min(1, 1.25 - A[i + 2] / 10 * 0.17) }); }
    saoT = t;
    saoNgay = { sao, ten: S.TEN.map(([a, b, c]) => ({ v: dua([a / 100, b / 100]), ten: c })), tu: S.TU.map((x) => ({ ten: x.ten, net: x.net.map((n) => phang(n).map(dua)) })), dau: S.BAC_DAU.map((n) => phang(n).map(dua)) };
    return saoNgay;
  }

  /* ---------- Dụng cụ vẽ ---------- */
  let oChu = [], vatVe = [];
  function chu(t, x, y, { mau = "#dfe6ff", co = 12, dam = false, batBuoc = false, giua = false, vien = true, cach = 9 } = {}) {
    if (!(x > -60 && x < rong + 60 && y > -20 && y < caoK + 20)) return;
    g.font = `${dam ? 700 : 500} ${co}px system-ui, sans-serif`;
    const w = g.measureText(t).width, h = co * 1.15, thu = giua ? [[-w / 2, 0], [-w / 2, h], [-w / 2, -h]] : [[cach, 0], [-w - cach, 0], [-w / 2, -cach - 5], [-w / 2, cach + 6]];
    const trong = ([dx, dy]) => { const a = x + dx - 2, b = y + dy - h / 2; return a > 0 && a + w + 4 < rong && !oChu.some((o) => a < o[2] && a + w + 4 > o[0] && b < o[3] && b + h > o[1]); };
    let cho = thu.find(trong), xa = false;
    if (!cho) {
      if (!batBuoc) return;
      // Các vật chụm vào nhau: đẩy tên ra xa dần tới chỗ trống rồi kẻ một nét nối về vật.
      for (let r = cach + 14; r < cach + 90 && !cho; r += 12) for (let i = 0; i < 12 && !cho; i++) { const cx = cos(i * 30 * RAD) * r, o = [cx < -1 ? cx - w : cx > 1 ? cx : -w / 2, sin(i * 30 * RAD) * r]; if (trong(o)) { cho = o; xa = true; } }
      cho = cho || thu[0];
      if (xa) { g.strokeStyle = mau; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + min(max(0, cho[0]), cho[0] + w), y + cho[1]); g.stroke(); }
    }
    const a = x + cho[0], b = y + cho[1];
    oChu.push([a - 2, b - h / 2, a + w + 2, b + h / 2]);
    g.textBaseline = "middle"; g.textAlign = "left";
    if (vien) { g.lineWidth = 3; g.strokeStyle = "rgba(4,7,18,.8)"; g.lineJoin = "round"; g.strokeText(t, a, b); }
    g.fillStyle = mau; g.fillText(t, a, b);
  }
  function duong(diem, mau, day, gach) {
    g.strokeStyle = mau; g.lineWidth = day; g.setLineDash(gach || []);
    g.beginPath();
    let but = false;
    for (const p of diem) { if (!p) { but = false; continue; } if (but) g.lineTo(p.x, p.y); else g.moveTo(p.x, p.y); but = true; }
    g.stroke(); g.setLineDash([]);
  }
  function quang(x, y, r, mau, r2 = r * 3.2) {
    const q = g.createRadialGradient(x, y, r * 0.3, x, y, r2);
    q.addColorStop(0, mau); q.addColorStop(1, mau[0] === "#" ? `${mau}00` : mau.replace(/[\d.]+\)$/, "0)")); // phai về đúng màu đó; phai về "transparent" thì viền bị xám
    g.fillStyle = q; g.beginPath(); g.arc(x, y, r2, 0, 2 * PI); g.fill();
  }
  function cau(x, y, r, mau, sangTu) { // quả cầu có mặt sáng quay về phía `sangTu`
    const [dx, dy] = sangTu || [-0.5, -0.5], q = g.createRadialGradient(x + dx * r * 0.55, y + dy * r * 0.55, r * 0.1, x, y, r * 1.05);
    q.addColorStop(0, "#fff"); q.addColorStop(0.25, mau); q.addColorStop(1, "#0a0c18");
    g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fill();
  }
  /** Mặt trăng đúng pha; `ve` là góc trên màn hình chỉ về phía mặt trời. */
  function trangDia(x, y, r, goc, veTroi) {
    const k = cos(goc * RAD); // 1 sóc, −1 vọng
    g.save(); g.translate(x, y); g.rotate(veTroi);
    g.fillStyle = "#3a4058"; g.beginPath(); g.arc(0, 0, r, 0, 2 * PI); g.fill();
    g.fillStyle = "#fdf6dc"; g.beginPath(); g.arc(0, 0, r, -PI / 2, PI / 2); g.ellipse(0, 0, abs(k) * r, r, 0, PI / 2, -PI / 2, k > 0); g.fill();
    g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 0.8; g.beginPath(); g.arc(0, 0, r, 0, 2 * PI); g.stroke();
    g.restore();
  }
  const ghiVat = (ma, x, y, mo) => vatVe.push({ ma, x, y, mo });
  function vongChon(x, y, r) { g.strokeStyle = "#ffd35c"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 5, 0, 2 * PI); g.stroke(); }

  /* ---------- Hai cách nhìn bầu trời ---------- */
  // Màn hình hẹp chừa chỗ hai bên cho chữ chỉ hướng.
  const coCau = () => min(rong * (rong < 560 ? 0.355 : 0.43), caoK * 0.465) * mat.cau.zoom;
  function phepChieu() {
    const m = mat[nhin], a = m.yaw * RAD, p = m.pitch * RAD;
    if (nhin === "cau") { // nhìn quả cầu bán kính 1 từ bên ngoài, mắt ở phía đối diện hướng yaw
      const R = coCau(), D = 3.4, ca = cos(a), sa = sin(a), cp = cos(p), sp = sin(p);
      return ([x, y, z]) => { const x1 = x * ca - y * sa, y1 = x * sa + y * ca, sau = y1 * cp - z * sp, len = z * cp + y1 * sp, k = D / (D + sau); return { x: rong / 2 + x1 * R * k, y: caoK / 2 - len * R * k, sau, k, tren: z >= 0 }; };
    }
    // đứng ở tâm, nhìn theo phương vị yaw và độ cao pitch; phép chiếu nổi giữ đúng hình chòm sao
    const fov = 100 / m.zoom, f = min(rong, caoK * 1.5) / 2 / (2 * Math.tan(fov / 4 * RAD)), sa = sin(a), ca = cos(a), cp = cos(p), sp = sin(p);
    return ([x, y, z]) => { const toi = x * sa + y * ca, phai = x * ca - y * sa, cz = toi * cp + z * sp, cy = z * cp - toi * sp; if (cz < -0.55) return null; const k = 2 / (1 + cz) * f; return { x: rong / 2 + phai * k, y: caoK / 2 - cy * k, sau: -cz, k: 1, tren: z >= 0, f }; };
  }
  const MAU_TROI = [[-18, "#04060f", "#0a1026"], [-10, "#070c22", "#1b2450"], [-5, "#101a44", "#7a4a63"], [0, "#22407c", "#e08a4e"], [8, "#2a62a8", "#a8c4dc"], [90, "#1f5fae", "#8fbbe2"]];
  const tron = (a, b, t) => "#" + [1, 3, 5].map((i) => hai(round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16))).join("");
  function mauTroi(cao) {
    for (let i = 1; i < MAU_TROI.length; i++) if (cao <= MAU_TROI[i][0]) { const [a, b] = [MAU_TROI[i - 1], MAU_TROI[i]], t = max(0, (cao - a[0]) / (b[0] - a[0])); return [tron(a[1], b[1], t), tron(a[2], b[2], t)]; }
    return MAU_TROI[5].slice(1);
  }
  function veTroi() {
    const t = T.theKy(ms), M = T.maTranChanTroi(ms, noi.vi, noi.kinh), e = T.nghieng(t), ch = phepChieu(), bo = layBoSao(t), ngoai = nhin === "cau";
    const dua = (v) => T.nhan(M, v), troi = T.matTroi(ms), trang = T.matTrang(ms), vTroi = dua(troi.v), caoTroi = T.huongCao(vTroi).cao;
    const nen = g.createLinearGradient(0, 0, 0, caoK);
    if (ngoai) { nen.addColorStop(0, "#0a1030"); nen.addColorStop(1, "#04060f"); } else { const [a, b] = mauTroi(caoTroi); nen.addColorStop(0, a); nen.addColorStop(1, b); }
    g.fillStyle = nen; g.fillRect(0, 0, rong, caoK);
    if (ngoai) { const tam = ch([0, 0, 0]), R = coCau() * 1.045, q = g.createRadialGradient(tam.x - R * 0.3, tam.y - R * 0.4, R * 0.1, tam.x, tam.y, R); q.addColorStop(0, "rgba(120,150,255,.17)"); q.addColorStop(0.85, "rgba(70,96,200,.08)"); q.addColorStop(1, "rgba(150,175,255,.24)"); g.fillStyle = q; g.beginPath(); g.arc(tam.x, tam.y, R, 0, 2 * PI); g.fill(); }
    const dim = ngoai ? 1 : caoTroi > 0 ? 0.45 : caoTroi > -12 ? 0.45 - caoTroi / 12 * 0.55 : 1;

    const vong = (f, n = 120) => Array.from({ length: n + 1 }, (_, i) => dua(f(i / n * 360)));
    const hoangDao = vong((k) => T.tuHoangDao(k, 0, e)), xichDao = vong((k) => T.vec(k, 0)), duongTroi = vong((k) => T.vec(k, troi.dec));
    const vat = [{ ma: "troi", ten: "Mặt trời", v: vTroi }, { ma: "trang", ten: "Mặt trăng", v: dua(trang.v) }, ...T.HANH_TINH.map((h) => ({ ma: h.ma, ten: h.ten, hanh: h.hanh, v: dua(T.hanhTinh(h.ma, ms).v) }))];
    /** Vẽ nửa trên hoặc nửa dưới chân trời. */
    const nua = (tren) => {
      const mo = tren ? 1 : ngoai ? 0.42 : 0, hop = (v) => { const p = ch(v); return p && p.tren === tren ? p : null; };
      if (!mo) return;
      for (const s of bo.sao) { const p = hop(dua(s.v)); if (!p || p.x < 0 || p.x > rong || p.y < 0 || p.y > caoK) continue; g.globalAlpha = mo * dim * s.mo * (ngoai && p.sau > 0 ? 0.55 : 1); g.fillStyle = s.mau; g.beginPath(); g.arc(p.x, p.y, s.to * (ngoai ? 0.8 : 1) * p.k, 0, 2 * PI); g.fill(); }
      g.globalAlpha = mo * dim;
      const net = (ds, mau, day, gach) => duong(ds.map((v) => hop(dua(v))), mau, day, gach);
      if (hien.tu) for (const x of bo.tu) for (const n of x.net) net(n, ngoai ? "rgba(140,190,255,.34)" : "rgba(150,200,255,.5)", 1);
      for (const n of bo.dau) net(n, "#6fe3ff", 2);
      g.globalAlpha = mo;
      if (ngoai) duong(xichDao.map(hop), "rgba(120,170,255,.5)", 1, [2, 5]);
      duong(duongTroi.map(hop), "rgba(255,170,80,.6)", 1.3, [6, 5]);
      if (hien.hoang) {
        duong(hoangDao.map(hop), "#f2c14e", 1.8);
        for (let k = 0; k < 24; k++) { const p = hop(dua(T.tuHoangDao(k * 15, 0, e))); if (p) { g.fillStyle = k % 3 === 0 ? "#ffe08a" : "#f2c14e"; g.beginPath(); g.arc(p.x, p.y, k % 3 === 0 ? 3.2 : 2, 0, 2 * PI); g.fill(); } }
      }
      g.globalAlpha = 1;
    };
    nua(false);
    if (ngoai) { // mặt đất là một cái đĩa chắn ngang quả cầu
      const dia = Array.from({ length: 73 }, (_, i) => ch([sin(i * 5 * RAD), cos(i * 5 * RAD), 0]));
      g.beginPath(); dia.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath();
      const q = g.createLinearGradient(0, caoK * 0.3, 0, caoK * 0.75); q.addColorStop(0, "rgba(34,72,58,.82)"); q.addColorStop(1, "rgba(58,104,74,.86)"); g.fillStyle = q; g.fill(); g.strokeStyle = "rgba(190,240,200,.75)"; g.lineWidth = 1.5; g.stroke();
      for (let i = 0; i < 4; i++) duong([ch([0, 0, 0]), ch([sin(i * 90 * RAD), cos(i * 90 * RAD), 0])], "rgba(220,255,225,.3)", 1);
      const cuc = dua([0, 0, 1]); duong([ch(cuc.map((x) => -x)), ch(cuc)], "rgba(190,205,255,.35)", 1, [3, 4]);
      const nha = ch([0, 0, 0]); g.fillStyle = "#ffe9b8"; g.beginPath(); g.moveTo(nha.x - 7, nha.y); g.lineTo(nha.x - 7, nha.y - 7); g.lineTo(nha.x, nha.y - 13); g.lineTo(nha.x + 7, nha.y - 7); g.lineTo(nha.x + 7, nha.y); g.fill();
    } else {
      // Đường chân trời trong phép chiếu nổi là một hình tròn; đất là phần nằm ngoài hình tròn đó.
      const p = mat.dat.pitch * RAD, f = ch([sin(mat.dat.yaw * RAD) * cos(p), cos(mat.dat.yaw * RAD) * cos(p), sin(p)]).f, ny = cos(p), nz = sin(p), ty = caoK / 2 - 2 * ny / nz * f, tr = 2 / nz * f;
      g.beginPath(); g.rect(0, 0, rong, caoK); g.arc(rong / 2, ty, tr, 0, 2 * PI, true);
      const q = g.createLinearGradient(0, caoK * 0.4, 0, caoK); q.addColorStop(0, "#1b2a22"); q.addColorStop(1, "#0b120e"); g.fillStyle = q; g.fill("evenodd");
      g.strokeStyle = "rgba(200,235,205,.6)"; g.lineWidth = 1.4; g.beginPath(); g.arc(rong / 2, ty, tr, 0, 2 * PI); g.stroke();
    }
    nua(true);

    HUONG8.forEach((h, i) => { if (ngoai && i % 2) return; const r = ngoai ? 1.1 : 1, p = ch([sin(i * 45 * RAD) * r, cos(i * 45 * RAD) * r, ngoai ? 0 : -0.035]); if (p) chu(h, p.x, p.y, { mau: i ? "#cdeed4" : "#ffb4a4", co: i % 2 ? 12 : 15, dam: true, batBuoc: true, giua: true }); });
    // Vật thể lớn: xa trước, gần sau.
    const choTroi = ch(vTroi), nhanVat = [];
    vat.map((o) => ({ ...o, p: ch(o.v) })).filter((o) => o.p && (ngoai || o.v[2] > -0.02)).sort((a, b) => b.p.sau - a.p.sau).forEach((o) => {
      const { x, y } = o.p, an = o.v[2] < 0, k = o.p.k; let r = 5;
      if (x < -30 || x > rong + 30 || y < -30 || y > caoK + 30) return;
      g.globalAlpha = an ? 0.5 : 1;
      if (o.ma === "troi") { r = (ngoai ? 11 : 15) * k; quang(x, y, r, "rgba(255,205,90,.85)", r * 3.4); g.fillStyle = "#fff3c4"; g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fill(); }
      else if (o.ma === "trang") { r = (ngoai ? 9.5 : 14) * k; quang(x, y, r, "rgba(220,226,255,.35)", r * 2.3); trangDia(x, y, r, T.phaTrang(ms).goc, choTroi ? Math.atan2(choTroi.y - y, choTroi.x - x) : 0); }
      else { r = (ngoai ? 5 : 6) * k; quang(x, y, r, MAU_HANH[o.hanh], r * 2.6); cau(x, y, r, MAU_HANH[o.hanh]); if (o.ma === "tho") { g.strokeStyle = "#f4dc9a"; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y, r * 2, r * 0.6, -0.35, 0, 2 * PI); g.stroke(); } }
      if (chonVat === o.ma) vongChon(x, y, r);
      g.globalAlpha = 1;
      ghiVat(o.ma, x, y, `${o.ten}${o.hanh ? `, hành ${o.hanh}` : ""}`);
      oChu.push([x - r, y - r, x + r, y + r]);
      nhanVat.push([o.ten, x, y, { mau: an ? "#a9b2cf" : o.ma === "troi" ? "#ffe08a" : "#fff", co: ngoai ? 12.5 : 14, dam: true, batBuoc: true, cach: r + 4 }]);
    });
    for (const n of nhanVat.reverse()) chu(...n); // vật gần trước, xa sau
    if (hien.hoang) for (let k = 0; k < 24; k += rong > 620 ? 1 : 3) { const v = dua(T.tuHoangDao(k * 15, 0, e)), p = (ngoai ? true : v[2] > 0) && ch(v); if (p && !(ngoai && p.sau > 0.25)) chu(T.TIET[k], p.x, p.y, { mau: v[2] < 0 ? "#a08c55" : "#f5d98c", co: 11 }); }
    if (hien.ten) {
      const dau = bo.dau[0][3], p = (ngoai || dua(dau)[2] > 0) && ch(dua(dau)); if (p && !(ngoai && p.sau > 0.3)) chu("Bắc Đẩu", p.x, p.y, { mau: "#8feaff", co: 13, dam: true });
      for (const s of bo.ten) { const v = dua(s.v), q = v[2] > 0 && ch(v); if (!q || (ngoai && q.sau > -0.1)) continue; ghiVat(s.ten, q.x, q.y, `Sao ${s.ten}`); chu(ngoai ? s.ten.split(" (")[0] : s.ten, q.x, q.y, { mau: "#b9c7ee", co: 11 }); if (chonVat === s.ten) vongChon(q.x, q.y, 3); }
    }
    if (hien.tu) for (const x of bo.tu) { const d = x.net.flat(), v = dua(d.reduce((a, b) => a.map((c, i) => c + b[i]), [0, 0, 0]).map((c) => c / d.length)), p = v[2] > 0 && ch(v); if (p && !(ngoai && p.sau > 0)) chu(`tú ${x.ten}`, p.x, p.y, { mau: "#86aee8", co: 10.5, giua: true }); }
  }

  /* ---------- Hệ Mặt Trời ---------- */
  const CO = { thuy: 4.5, kim: 7, dat: 7.5, hoa: 5.5, moc: 13, tho: 11 }, TEN_HE = { dat: "Trái Đất" }, MAU_HE = { dat: "#5aa7ff" };
  function veHe() {
    const t = T.theKy(ms), m = mat.he, a = m.yaw * RAD, p = m.pitch * RAD, ca = cos(a), sa = sin(a), cp = cos(p), sp = sin(p), R = min(rong / 2, caoK * 0.62) / 3.75 * m.zoom, D = 11;
    const nen = g.createRadialGradient(rong / 2, caoK / 2, 10, rong / 2, caoK / 2, max(rong, caoK) * 0.7); nen.addColorStop(0, "#1a1733"); nen.addColorStop(0.5, "#0a0d20"); nen.addColorStop(1, "#04050c");
    g.fillStyle = nen; g.fillRect(0, 0, rong, caoK);
    let h = 11; const ng = () => (h = (h * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 170; i++) { g.globalAlpha = 0.2 + ng() * 0.6; g.fillStyle = "#dfe6ff"; g.fillRect(ng() * rong, ng() * caoK, 1.3, 1.3); } g.globalAlpha = 1;
    // Khoảng cách thu theo căn bậc hai, để từ sao Thủy tới sao Thổ nằm vừa một hình.
    const ch = ([x, y, z]) => { const r = Math.hypot(x, y, z) || 1, k = sqrt(r) / r, X = x * k, Y = y * k, Z = z * k, x1 = X * ca - Y * sa, y1 = X * sa + Y * ca, sau = y1 * cp - Z * sp, len = Z * cp + y1 * sp, q = D / (D + sau); return { x: rong / 2 + x1 * R * q, y: caoK / 2 - len * R * q, sau, k: q }; };
    // Vành tiết khí: Trái Đất đứng ở phía nào thì đang là tiết đó (mặt trời nhìn từ Trái Đất nằm ở hướng ngược lại).
    const VANH = 11.6, vanh = (k, r = VANH) => ch([r * cos(k * RAD), r * sin(k * RAD), 0]);
    duong(Array.from({ length: 73 }, (_, i) => vanh(i * 5)), "rgba(242,193,78,.5)", 1.3);
    for (let k = 0; k < 24; k++) { const q = vanh(k * 15 + 180); g.fillStyle = k % 6 ? "#b8923c" : "#ffe08a"; g.beginPath(); g.arc(q.x, q.y, k % 6 ? 1.8 : 3.4, 0, 2 * PI); g.fill(); }
    const ten = ["thuy", "kim", "dat", "hoa", "moc", "tho"], cho = Object.fromEntries(ten.map((x) => [x, T.quanhMatTroi(x, t)]));
    for (const x of ten) duong(T.duongQuyDao(x, t).map(ch), x === "dat" ? "rgba(110,175,255,.75)" : "rgba(190,200,240,.3)", x === "dat" ? 1.6 : 1);
    const kinhDat = Math.atan2(cho.dat[1], cho.dat[0]) / RAD, tam = ch([0, 0, 0]);
    duong([tam, vanh(kinhDat)], "rgba(255,214,120,.55)", 1.2, [5, 5]);
    const ve1 = [{ ma: "troi", p: tam }, ...ten.map((x) => ({ ma: x, p: ch(cho[x]) }))].sort((x, y) => y.p.sau - x.p.sau);
    const nhanVat = [];
    for (const { ma, p: q } of ve1) {
      if (ma === "troi") { const r = 15 * q.k * sqrt(m.zoom); quang(q.x, q.y, r, "rgba(255,196,84,.9)", r * 3.6); g.fillStyle = "#fff2c0"; g.beginPath(); g.arc(q.x, q.y, r, 0, 2 * PI); g.fill(); ghiVat("troi", q.x, q.y, "Mặt trời"); oChu.push([q.x - r, q.y - r, q.x + r, q.y + r]); if (rong > 560) chu("Mặt trời", q.x, q.y + r + 8, { mau: "#ffe08a", dam: true, giua: true }); continue; }
      const hanh = T.HANH_TINH.find((x) => x.ma === ma), mau = MAU_HE[ma] || MAU_HANH[hanh.hanh], r = CO[ma] * q.k * sqrt(m.zoom), dx = tam.x - q.x, dy = tam.y - q.y, l = Math.hypot(dx, dy) || 1;
      if (ma === "tho") { g.strokeStyle = "#e9cf8d"; g.lineWidth = 3; g.beginPath(); g.ellipse(q.x, q.y, r * 1.9, r * 1.9 * abs(sp) * 0.8 + 1, -0.25, PI, 2 * PI); g.stroke(); }
      cau(q.x, q.y, r, mau, [dx / l, dy / l]);
      if (ma === "tho") { g.beginPath(); g.ellipse(q.x, q.y, r * 1.9, r * 1.9 * abs(sp) * 0.8 + 1, -0.25, 0, PI); g.stroke(); }
      if (ma === "dat") { // mặt trăng: hướng đúng, khoảng cách phóng to cho dễ thấy
        const k = T.matTrang(ms).kinh, X = cos(k * RAD), Y = sin(k * RAD), x1 = X * ca - Y * sa, y1 = X * sa + Y * ca, xa = r * 2.6, tx = q.x + x1 * xa, ty = q.y - y1 * sp * xa;
        g.strokeStyle = "rgba(220,226,255,.4)"; g.lineWidth = 0.8; g.beginPath(); g.ellipse(q.x, q.y, xa, xa * abs(sp), 0, 0, 2 * PI); g.stroke(); cau(tx, ty, 3.2, "#e9e6d6", [dx / l, dy / l]);
      }
      if (chonVat === ma) vongChon(q.x, q.y, r);
      const nhan = TEN_HE[ma] || hanh.ten; ghiVat(ma, q.x, q.y, nhan); oChu.push([q.x - r, q.y - r, q.x + r, q.y + r]);
      nhanVat.push([nhan, q.x, q.y, { mau: ma === "dat" ? "#a8d2ff" : "#fff", dam: true, co: 12.5, batBuoc: true, cach: (ma === "tho" ? r * 1.9 : r) + 4 }]);
    }
    for (const n of nhanVat.reverse()) chu(...n);
    const nay = floor(T.v360(kinhDat - 180) / 15);
    for (let k = 0; k < 24; k++) { const q = vanh(k * 15 + 180, 12.9), chinh = k === nay; if (chinh || rong > 620 || k % 3 === 0) chu(T.TIET[k], q.x, q.y, { mau: chinh ? "#fff" : "#e0c377", co: chinh ? 14 : 11, dam: chinh, batBuoc: chinh, giua: true }); }
  }

  /* ---------- Vòng vẽ ---------- */
  function doCo() {
    const r = khung.getBoundingClientRect(), d = min(2, root.devicePixelRatio || 1);
    if (!r.width) return;
    rong = r.width; caoK = r.height; ve2.width = round(rong * d); ve2.height = round(caoK * d); g.setTransform(d, 0, 0, d, 0, 0);
    xinVe();
  }
  function ve() {
    if (!rong) return;
    oChu = []; vatVe = [];
    g.globalAlpha = 1;
    if (nhin === "he") veHe(); else veTroi();
  }
  function xinVe() { if (!canVe && dangMo()) { canVe = true; requestAnimationFrame(khungHinh); } }
  const TOC = { gio: 3600000, ngay: NGAY, tuan: 10 * NGAY };
  function khungHinh(luc) {
    canVe = false;
    if (!dangMo()) return;
    if (chayDo) {
      const dt = truoc ? min(0.1, (luc - truoc) / 1000) : 0; truoc = luc;
      const toc = TOC[el("btToc").value];
      // Chạy theo ngày ở hai cách nhìn bầu trời thì nhảy trọn ngày, giữ nguyên giờ, để trời không quay tít.
      if (nhin === "he" || toc < NGAY) ms += toc * dt; else { duTich += toc / NGAY * dt; const n = floor(duTich); duTich -= n; ms += n * NGAY; }
      const [dau, cuoi] = [Date.UTC(1600, 0, 2), Date.UTC(2600, 11, 30)];
      if (ms < dau || ms > cuoi) { ms = max(dau, min(cuoi, ms)); chay(false); }
      if (luc - lanSo > 300) { lanSo = luc; veSo(true); }
      ve(); xinVe();
      return;
    }
    ve();
  }
  function chay(bat) {
    chayDo = bat ? 1 : 0; truoc = 0; duTich = 0;
    el("btChay").textContent = bat ? "❚❚ Dừng" : "▶ Cho chạy"; el("btChay").setAttribute("aria-pressed", String(bat));
    if (!bat) veSo();
    xinVe();
  }

  /* ---------- Phần chữ ---------- */
  const gioPhut = (t) => { if (t === null) return "không có"; const d = dongHo(t, noi); return `${hai(d.hour)}:${hai(d.minute)}`; };
  const doCao = (c) => (c < 0 ? `thấp hơn chân trời ${Math.round(-c)}°` : `cao ${Math.round(c)}°`);
  const phutChu = (p) => { const x = round(p) % 1440; return `${hai(floor(x / 60))}:${hai(x % 60)}`; };
  function ngayAm(d) { const a = root.LichNgayTot?.solarToLunar?.(d.day, d.month, d.year); return a ? `${a.day}/${a.month}${a.leap || a.isLeap ? " nhuận" : ""} âm lịch` : ""; }
  function veSo(nhanh = false) {
    du = soLieu(ms, noi);
    const d = du.dongHo, o = el("btLuc"), gio = d.hour * 60 + d.minute;
    if (document.activeElement !== o) o.value = `${String(d.year).padStart(4, "0")}-${hai(d.month)}-${hai(d.day)}T${hai(d.hour)}:${hai(d.minute)}`;
    el("btGio").value = String(gio); el("btGioChu").textContent = `${hai(d.hour)}:${hai(d.minute)}`;
    tinVat();
    if (nhanh) return;
    const { troi, trang, pha } = du, lech = du.gioThat - gio, lechThat = lech > 720 ? lech - 1440 : lech < -720 ? lech + 1440 : lech;
    el("btInTen").textContent = `Bầu trời ở ${noi.ten}, ${hai(d.hour)}:${hai(d.minute)} ngày ${d.day}/${d.month}/${d.year}`;
    ve2.setAttribute("aria-label", `${NHIN[nhin]} lúc ${hai(d.hour)}:${hai(d.minute)} ngày ${d.day}/${d.month}/${d.year} ở ${noi.ten}. Mặt trời hướng ${huong8(troi.huong)}, ${doCao(troi.cao)}. Mặt trăng hướng ${huong8(trang.huong)}, ${doCao(trang.cao)}.`);
    el("btSo").innerHTML = `
      <section class="card lich-block"><h2>Mặt trời</h2><dl class="lich-facts">
        <dt>Vị trí</dt><dd>Hướng ${huong8(troi.huong)} (${Math.round(troi.huong) % 360}°), ${doCao(troi.cao)}</dd>
        <dt>Mọc, lặn</dt><dd>${gioPhut(du.troiMoc.moc)} – ${gioPhut(du.troiMoc.lan)}, cao nhất ${Math.round(du.troiMoc.caoNhat)}°</dd>
        <dt>Tiết khí</dt><dd><b>${esc(du.tiet)}</b>: mặt trời ở ${so(troi.kinh)}° trên hoàng đạo, tháng ${esc(du.chiThang)} của Bát Tự</dd>
        <dt>Giờ mặt trời thật</dt><dd>${phutChu(du.gioThat)}, ${abs(lechThat) < 0.5 ? "bằng giờ đồng hồ" : `${lechThat > 0 ? "sớm" : "chậm"} hơn đồng hồ ${Math.round(abs(lechThat))} phút`}${d.mui === 7 ? "" : ` (đồng hồ khi đó theo UTC+${d.mui})`}</dd>
      </dl></section>
      <section class="card lich-block"><h2>Mặt trăng</h2><dl class="lich-facts">
        <dt>Hình dạng</dt><dd><b>${esc(pha.ten)}</b>, sáng ${Math.round(pha.sang * 100)}% mặt đĩa; ${esc(ngayAm(d))}</dd>
        <dt>Vị trí</dt><dd>Hướng ${huong8(trang.huong)} (${Math.round(trang.huong) % 360}°), ${doCao(trang.cao)}, ở tú ${esc(trang.tu)}</dd>
        <dt>Mọc, lặn</dt><dd>${gioPhut(du.trangMoc.moc)} – ${gioPhut(du.trangMoc.lan)}</dd>
        <dt>Khoảng cách</dt><dd>${Math.round(trang.cuLy / 100) * 100 >= 1000 ? (Math.round(trang.cuLy / 100) * 100).toLocaleString("vi-VN") : ""} km</dd>
      </dl></section>`;
    el("btBang").innerHTML = du.hanh.map((h) => `<tr><td><i style="background:${MAU_HANH[h.hanh]}"></i><b>${h.ten}</b></td><td>${h.hanh}</td><td>${h.tenCo}</td><td>${huong8(h.huong)}, ${doCao(h.cao)}</td><td>${h.tu}</td><td>${h.thay[0].toUpperCase() + h.thay.slice(1)}</td></tr>`).join("");
  }
  function tinVat() {
    const o = el("btTin"); let c = "";
    const vat = du && ({ troi: { ten: "Mặt trời", ...du.troi }, trang: { ten: "Mặt trăng", ...du.trang } }[chonVat] || du.hanh.find((h) => h.ma === chonVat));
    if (chonVat === "dat") c = "Trái Đất: một vòng quanh mặt trời là 24 tiết khí, mỗi tiết 15°";
    else if (vat) c = `${vat.ten}${vat.hanh ? ` (${vat.tenCo}, hành ${vat.hanh})` : ""}: hướng ${huong8(vat.huong)}, ${doCao(vat.cao)}${vat.chuKy ? `; một vòng quanh mặt trời ${so(vat.chuKy, 2)} năm` : ""}`;
    else if (chonVat) c = `Sao ${chonVat}`;
    if (o.textContent !== c) o.textContent = c;
  }

  /* ---------- Thao tác ---------- */
  function datLuc(t) { ms = t; chay(false); }
  function layLucSinh() {
    const v = el("birthDate")?.value;
    if (!v) return false;
    const [y, m, d] = v.split("-").map(Number), tinh = el("gioThatTinh")?.value;
    if (tinh) { noi = T.noi(tinh); el("btNoi").value = noi.ten; }
    datLuc(tuDongHo({ year: y, month: m, day: d, hour: Number(el("birthHour")?.value) || 0, minute: Number(el("birthMinute")?.value) || 0 }, noi));
    return true;
  }
  el("btNoi").innerHTML = T.NOI.map((x) => `<option>${esc(x.ten)}</option>`).join(""); el("btNoi").value = noi.ten;
  el("btNoi").addEventListener("change", () => { const d = dongHo(ms, noi); noi = T.noi(el("btNoi").value); datLuc(tuDongHo(d, noi)); });
  el("btSinh").addEventListener("click", () => { if (!layLucSinh()) root.toast?.("Chưa có ngày sinh ở phần Thông tin sinh."); });
  el("btNay").addEventListener("click", () => datLuc(Date.now()));
  el("btForm").addEventListener("submit", (e) => e.preventDefault());
  el("btLuc").addEventListener("change", () => {
    const m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(el("btLuc").value);
    if (!m || m[1] < 1600 || m[1] > 2600) { root.toast?.("Chọn thời điểm từ năm 1600 đến 2600."); veSo(); return; }
    const [year, month, day, hour, minute] = m.slice(1).map(Number);
    el("btLuc").blur(); datLuc(tuDongHo({ year, month, day, hour, minute }, noi));
  });
  el("btGio").addEventListener("input", () => { const p = Number(el("btGio").value); datLuc(tuDongHo({ ...dongHo(ms, noi), hour: floor(p / 60), minute: p % 60 }, noi)); });
  el("btChay").addEventListener("click", () => chay(!chayDo));
  tab.addEventListener("click", (e) => {
    const b = e.target.closest("[data-nhin],[data-buoc-ngay],[data-phong]");
    if (!b) return;
    if (b.dataset.nhin) {
      nhin = b.dataset.nhin; chonVat = "";
      if (nhin === "dat") quayToi();
      tab.querySelectorAll("[data-nhin]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      el("btToc").value = nhin === "he" ? "tuan" : "gio";
      tab.querySelectorAll(".bt-hien,.bt-gio").forEach((x) => { x.hidden = nhin === "he"; });
      el("btGoiY").textContent = GOI_Y[nhin];
      veSo();
    } else if (b.dataset.buocNgay) { ms += Number(b.dataset.buocNgay) * NGAY; veSo(); } else phong(Number(b.dataset.phong));
    xinVe();
  });
  /** Mới đứng xuống đất thì quay mặt về vật sáng nhất đang ở trên trời, khỏi phải tìm. */
  function quayToi() {
    const v = soLieu(ms, noi), hay = [v.troi, v.trang, ...["kim", "moc", "hoa", "tho", "thuy"].map((m) => v.hanh.find((h) => h.ma === m))].find((o) => o.cao > 3);
    mat.dat.yaw = hay ? hay.huong : 180; mat.dat.pitch = hay ? max(18, min(70, hay.cao)) : 32;
  }
  const GOI_Y = {
    cau: "Nơi bạn đứng là ngôi nhà giữa đĩa xanh. Vòng vàng là đường mặt trời đi trong năm, chia 24 tiết khí. Đường cam nét đứt là đường mặt trời đi trong ngày đang xem. Kéo để xoay.",
    dat: "Cảnh thấy được khi đứng ngoài trời, quay mặt về một hướng. Kéo để nhìn quanh, kéo xuống để ngẩng lên. Sao vẫn hiện mờ vào ban ngày để bạn biết chúng ở đâu.",
    he: "Trái Đất đi một vòng là một năm; vành vàng ngoài cùng ghi tiết khí ứng với chỗ Trái Đất đang đứng. Khoảng cách và kích thước đã thu lại cho vừa hình.",
  };
  for (const [id, k] of [["btTu", "tu"], ["btTen", "ten"], ["btHoang", "hoang"]]) el(id).addEventListener("change", () => { hien[k] = el(id).checked; xinVe(); });
  function phong(k) { const m = mat[nhin]; m.zoom = max(0.7, min(nhin === "dat" ? 4 : 3, m.zoom * k)); xinVe(); }
  function xoay(dx, dy) {
    const m = mat[nhin], k = nhin === "dat" ? 0.22 / m.zoom : 0.35;
    m.yaw = T.v360(m.yaw + (nhin === "dat" ? -dx : dx) * k); m.pitch = max(nhin === "dat" ? 3 : 4, min(88, m.pitch + dy * k));
    xinVe();
  }
  const ngon = new Map(); let diX = 0, xaCu = 0;
  khung.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; khung.setPointerCapture(e.pointerId); ngon.set(e.pointerId, [e.clientX, e.clientY]); diX = ngon.size > 1 ? 99 : 0; xaCu = 0; khung.classList.add("keo"); });
  khung.addEventListener("pointermove", (e) => {
    const c = ngon.get(e.pointerId);
    if (!c) return;
    const dx = e.clientX - c[0], dy = e.clientY - c[1];
    ngon.set(e.pointerId, [e.clientX, e.clientY]); diX += abs(dx) + abs(dy);
    if (ngon.size === 2) { const [a, b] = [...ngon.values()], xa = Math.hypot(a[0] - b[0], a[1] - b[1]); if (xaCu) phong(xa / xaCu); xaCu = xa; } else if (diX > 4) xoay(dx, dy);
  });
  const thoi = (e) => {
    if (!ngon.delete(e.pointerId)) return;
    xaCu = 0;
    if (ngon.size) return;
    khung.classList.remove("keo");
    if (e.type !== "pointerup" || diX > 6) return;
    const r = khung.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, gan = vatVe.map((v) => [Math.hypot(v.x - x, v.y - y), v]).sort((a, b) => a[0] - b[0])[0];
    chonVat = gan && gan[0] < 30 ? gan[1].ma : ""; tinVat(); xinVe();
  };
  khung.addEventListener("pointerup", thoi); khung.addEventListener("pointercancel", thoi);
  khung.addEventListener("wheel", (e) => { if (!e.ctrlKey) return; e.preventDefault(); phong(e.deltaY < 0 ? 1.1 : 0.9); }, { passive: false });
  ve2.addEventListener("keydown", (e) => {
    const k = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, -14], ArrowDown: [0, 14] }[e.key];
    if (k) xoay(...k); else if (e.key === "+" || e.key === "=") phong(1.15); else if (e.key === "-") phong(0.87); else return;
    e.preventDefault();
  });

  let daMo = false;
  function capNhat() {
    if (!dangMo()) { if (chayDo) chay(false); return; }
    if (!daMo) { daMo = true; el("btGoiY").textContent = GOI_Y[nhin]; if (!layLucSinh()) datLuc(Date.now()); } else veSo();
    doCo();
  }
  new ResizeObserver(() => { if (dangMo()) doCo(); }).observe(khung);
  new MutationObserver(capNhat).observe(tab, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", capNhat);
  Object.assign(api, { layLucSinh, xem: (t) => datLuc(t), _trangThai: () => ({ ms, noi: noi.ten, nhin, chay: chayDo, vat: vatVe.map((v) => v.ma) }), itDong });
  capNhat();
})(typeof window !== "undefined" ? window : globalThis);
