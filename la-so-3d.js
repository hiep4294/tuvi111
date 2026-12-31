/* Lá số 3D: 12 cung là 12 hành tinh trên quỹ đạo xoay được, Âm Dương ở giữa.
 * - chỉ tải khi bấm nút "Xem 3D" (tab-lazy.js); bản phẳng vẫn là mặc định và là bản đem in;
 * - hành tinh to và cao theo độ sáng của sao chính: Miếu cao nhất, Hãm thấp nhất;
 * - trên vòng tròn, tam hợp là tam giác đều, xung chiếu là đường kính, nên vẽ thẳng xuống mặt bàn;
 * - mỗi cung là một hành tinh vẽ bằng CSS, không dùng ảnh;
 * - hành tinh và chữ chỉ dời chỗ chứ không xoay theo bàn, nên chữ luôn thẳng và hướng về người xem.
 * Dùng CSS 3D; chỉ tính khung hình khi bàn đang chuyển động và đang hiện trên màn hình. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const RAD = Math.PI / 180, NGHIENG = [24, 52, 6], TU_XOAY = 5; // độ; độ mỗi giây
  const DO_SANG = { M: 4, V: 3, "Đ": 2, B: 1, H: 0 };
  const TEN_SANG = { M: "miếu", V: "vượng", "Đ": "đắc", B: "bình hòa", H: "hãm" };
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------- Phần tính toán ---------- */
  const vong = (b) => ((b - 1) % 12 + 12) % 12 + 1;
  const quanHe = (b) => ({ tamHop: [vong(b + 4), vong(b + 8)], xung: vong(b + 6) });
  const chinhTinh = (p) => (p.stars || []).filter((s) => s.nature === "main");
  /** 0–4 theo sao chính sáng nhất; cung không có sao chính là 0. */
  const mucSang = (p) => Math.max(0, ...chinhTinh(p).map((s) => DO_SANG[s.saoDacTinh] ?? 1));
  /** Góc xoay đưa một cung ra trước mặt, đi đường ngắn nhất từ góc đang đứng. */
  function gocToi(b, xoay) {
    const lech = ((-(b - 1) * 30 - xoay) % 360 + 540) % 360 - 180;
    return xoay + lech;
  }
  /** Chỗ của một điểm cao `cao` trên cung `b`. Tý ở phía trước khi xoay = 0, đi theo chiều như bản phẳng. */
  function toaDo(b, xoay, nghieng, R, cao, dai = 1) {
    const g = ((b - 1) * 30 + xoay) * RAD, n = nghieng * RAD, truoc = R * dai * Math.cos(g);
    return { x: -R * Math.sin(g), y: truoc * Math.cos(n) - cao * Math.sin(n), z: truoc * Math.sin(n) + cao * Math.cos(n) };
  }

  const CSS = `
.ls3d{margin:0 0 12px;color:var(--ink)}
.ls3d-san{position:relative;height:495px;overflow:hidden;border:1px solid var(--line);border-radius:12px 12px 0 0;perspective:900px;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;background:radial-gradient(ellipse at 18% 20%,rgba(122,62,150,.45),transparent 45%),radial-gradient(ellipse at 85% 78%,rgba(30,96,150,.42),transparent 48%),radial-gradient(ellipse at 50% 48%,#2a2450 0,#12112a 55%,#070714 100%)}
.ls3d-san.keo{cursor:grabbing}
.ls3d-sao{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ls3d-canh{position:absolute;left:50%;top:46%;width:0;height:0;transform-style:preserve-3d}
.ls3d-canh>*{position:absolute}
.ls3d-ban{transform-style:preserve-3d}
.ls3d-ban svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ls3d-ban .ad{transform:translateZ(12px);filter:drop-shadow(0 0 14px rgba(255,205,110,.9))}
.ls3d-cot{width:4px;margin-left:-2px;transform-origin:50% 100%;background:linear-gradient(rgba(255,226,150,.9),rgba(255,226,150,.15))}
.ls3d-the{left:0;top:0;width:var(--rong,80px);padding:0;border:0;background:none;color:#fff;text-align:center;line-height:1.22;font:inherit;font-size:11.5px;cursor:pointer}
.quay .ls3d-the,.quay .ls3d-ban,.quay .ls3d-cot{will-change:transform}
.ls3d-ht{position:relative;display:grid;place-items:center;width:var(--co);height:var(--co);margin:0 auto;font-weight:800;font-size:1.08em;text-shadow:0 0 3px #000,0 1px 3px #000,0 0 6px #000}
.ls3d-ht u{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.8) 0,transparent 26%),radial-gradient(circle at 34% 30%,transparent 38%,rgba(0,0,12,.78) 96%),var(--van),var(--mau);box-shadow:0 0 9px 1px var(--mau)}
.ls3d-ht em{position:relative;font-style:normal}
.sang .ls3d-ht u{box-shadow:0 0 0 2px rgba(255,236,180,.55),0 0 24px 8px var(--mau)}
.h0{--mau:#3f86ea;--van:radial-gradient(ellipse 60% 16% at 60% 62%,rgba(255,255,255,.4),transparent),radial-gradient(ellipse 50% 12% at 35% 42%,rgba(190,240,255,.45),transparent)}
.h1{--mau:#2f9e62;--van:repeating-linear-gradient(168deg,rgba(235,255,205,.38) 0 9%,transparent 9% 17%,rgba(8,66,36,.45) 17% 25%,transparent 25% 32%)}
.h2{--mau:#dd4a2c;--van:radial-gradient(circle at 62% 60%,rgba(90,14,4,.6) 0 11%,transparent 13%),radial-gradient(circle at 36% 70%,rgba(90,14,4,.5) 0 7%,transparent 9%),radial-gradient(circle at 70% 32%,rgba(255,190,110,.5) 0 9%,transparent 15%)}
.h3{--mau:#c08a35;--van:repeating-linear-gradient(162deg,rgba(255,240,190,.4) 0 7%,transparent 7% 16%,rgba(96,54,10,.38) 16% 21%,transparent 21% 27%)}
.h4{--mau:#a9b4c6;--van:radial-gradient(circle at 60% 64%,rgba(52,60,80,.55) 0 10%,transparent 12%),radial-gradient(circle at 38% 58%,rgba(52,60,80,.45) 0 6%,transparent 8%),radial-gradient(circle at 68% 36%,rgba(52,60,80,.45) 0 7%,transparent 9%)}
.h3 .ls3d-ht::before,.h3 .ls3d-ht::after{content:"";position:absolute;left:-32%;top:31%;width:164%;height:38%;box-sizing:border-box;border:4px solid #ecca83;border-radius:50%;transform:rotate(-16deg);opacity:.9}
.h3 .ls3d-ht::after{clip-path:inset(52% -5% -5%)}
.ls3d-chu{display:block;position:relative;margin-top:-7px;padding:2px 1px 3px;border:1.5px solid rgba(160,170,220,.4);border-radius:8px;background:rgba(9,9,28,.86)}
.ls3d-the b,.ls3d-chu span,.ls3d-chu small{display:block;white-space:nowrap}
.ls3d-the b{color:#ffe3a8;font-size:1.04em}
.ls3d-chu span{font-weight:700}
.ls3d-the i{font-style:normal;font-size:.86em;margin-left:1px}
.ls3d-chu small{color:#d3d3e6;font-size:.94em}
.hop .ls3d-chu{border-color:#3ddc84;box-shadow:0 0 0 1px #3ddc84}
.xung .ls3d-chu{border-color:#ff6b5e;box-shadow:0 0 0 1px #ff6b5e}
.chon .ls3d-chu{border-color:#ffc24d;background:#33240a;box-shadow:0 0 0 2px #ffc24d,0 0 16px 3px rgba(255,194,77,.6)}
.ls3d-the:focus-visible{outline:3px solid #8ec5ff;outline-offset:2px;border-radius:8px}
.ls3d-duoi{padding:12px 14px;border:1px solid var(--line);border-top:0;border-radius:0 0 12px 12px;background:var(--paper)}
.ls3d-duoi p{margin:0 0 6px;line-height:1.5}
.ls3d-duoi .nho{margin:10px 0 0;color:var(--muted);font-size:14px}
.ls3d-nut{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.ls3d-nut button{min-height:44px;padding:8px 13px;border:1px solid var(--line);border-radius:8px;background:var(--paper-2);color:var(--ink);font-weight:700}
.ls3d-nut button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
.ls3d .mh{color:#15803d}.ls3d .mx{color:#b91c1c}
html.toi .ls3d .mh{color:#4ade80}html.toi .ls3d .mx{color:#fca5a5}
@media (min-width:900px){.ls3d-san{height:640px;perspective:1300px}.ls3d-the{font-size:14.5px}.ls3d-the i{margin-left:4px}.ls3d-chu{padding:4px 3px 5px}}
@media screen{.dang-3d .tuvi-board,.dang-3d .bang-goi-y,.dang-3d #gonButton{display:none!important}}
@media print{.ls3d{display:none!important}}`;

  /* ---------- Trạng thái ---------- */
  const coHt = []; // đường kính từng hành tinh
  let hop = null, san, canh, ban, the = [], cot = [], cung = [], chart = null;
  let xoay = 0, nghieng = 0, dichXoay = null, dichNghieng = NGHIENG[0], gocNhin = 0, da = 0, tuXoay = false;
  let R = 130, bac = 9, trong = 1, le = 1, dai = 1, rongRai = null, chon = 1, hien = false, khung = 0, truoc = 0, henMo = 0;
  const gocMau = () => NGHIENG[gocNhin];
  const itDong = () => Boolean(root.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
  const tim = (q) => hop.querySelector(q);
  const tenCung = (p) => root.LuanCung?.tenCung?.(p.palace_name) || p.palace_name;
  const theoChi = (b) => cung.find((p) => Number(p.branch_id) === b);

  /* ---------- Dựng khung ---------- */
  const AM_DUONG = '<circle r="30" fill="#fffaf0" stroke="#c9973f" stroke-width="2"/><path d="M0-30A30 30 0 0 1 0 30A15 15 0 0 1 0 0A15 15 0 0 0 0-30" fill="#2b1a1a"/><circle cy="-15" r="4.5" fill="#2b1a1a"/><circle cy="15" r="4.5" fill="#fffaf0"/>';
  const diem = (b, r = 100) => { const g = (b - 1) * 30 * RAD; return `${(-r * Math.sin(g)).toFixed(1)},${(r * Math.cos(g)).toFixed(1)}`; };
  function dung() {
    const kieu = document.createElement("style");
    kieu.textContent = CSS;
    document.head.append(kieu);
    hop = document.createElement("section");
    hop.className = "ls3d"; hop.id = "laSo3D"; hop.hidden = true;
    hop.setAttribute("aria-label", "Lá số 3D");
    const vach = Array.from({ length: 12 }, (_, i) => `<path d="M${diem(i + 1.5, 40)}L${diem(i + 1.5, 118)}"/>`).join("");
    hop.innerHTML = `<div class="ls3d-san" role="group" aria-label="Bàn 12 cung. Mũi tên trái, phải để đổi cung; lên, xuống để nghiêng; Enter để xem lời giải."><canvas class="ls3d-sao" aria-hidden="true"></canvas><div class="ls3d-canh">
      <div class="ls3d-ban" aria-hidden="true"><svg viewBox="-120 -120 240 240"><circle r="118" fill="rgba(120,130,220,.08)" stroke="rgba(170,180,255,.28)"/><circle r="100" fill="none" stroke="rgba(255,226,150,.6)" stroke-width="1.2"/><circle r="74" fill="none" stroke="rgba(255,226,150,.45)" stroke-width="1.2"/><circle r="46" fill="rgba(255,200,100,.13)"/><g stroke="rgba(170,180,255,.2)" stroke-width=".8">${vach}</g><g class="net" fill="none" stroke-width="2.4" stroke-linejoin="round"></g></svg>
      <svg class="ad" viewBox="-120 -120 240 240">${AM_DUONG}</svg></div></div></div>
      <div class="ls3d-duoi"><div class="ls3d-tin" aria-live="polite"></div><div class="ls3d-nut"><button type="button" data-v="mo">Xem lời giải</button><button type="button" data-v="trai" aria-label="Cung bên trái">‹</button><button type="button" data-v="phai" aria-label="Cung bên phải">›</button><button type="button" data-v="nghieng">Đổi góc nhìn</button><button type="button" data-v="tu" aria-pressed="false">Tự xoay</button></div>
      <p class="nho">Kéo ngang để xoay, bấm một hành tinh để xem cung. Hành tinh càng to và nổi cao thì sao chính càng sáng; có quầng sáng là miếu (M) hoặc vượng (V). Màu theo ngũ hành của chi: xanh dương Thủy, xanh lá Mộc, đỏ Hỏa, vàng có vành Thổ, bạc Kim.</p></div>`;
    document.getElementById("tuviBoard").before(hop);
    san = tim(".ls3d-san"); canh = tim(".ls3d-canh"); ban = tim(".ls3d-ban");
    san.addEventListener("pointerdown", batDauKeo);
    san.addEventListener("keydown", phim);
    san.addEventListener("click", (e) => {
      const t = e.target.closest(".ls3d-the");
      if (t) xem(Number(t.dataset.chi), true);
    });
    tim(".ls3d-nut").addEventListener("click", (e) => {
      const v = e.target.closest("button")?.dataset.v;
      if (v === "mo") xem(chon, false);
      else if (v === "trai") doi(1);
      else if (v === "phai") doi(-1);
      else if (v === "nghieng") { datTuXoay(tuXoay); gocNhin = (gocNhin + 1) % 3; dichNghieng = gocMau(); chay(); }
      else if (v === "tu") { datTuXoay(!tuXoay); chay(); }
    });
    new ResizeObserver(doKhung).observe(san);
    new IntersectionObserver((ds) => { hien = ds[ds.length - 1].isIntersecting; chay(); }).observe(san);
    document.addEventListener("visibilitychange", chay);
  }

  function doKhung() {
    const w = san.clientWidth, h = san.clientHeight;
    if (!w) return;
    const lon = h > 500, rong = lon ? 112 : 80;
    if (lon !== rongRai) { rongRai = lon; gocNhin = 0; dichNghieng = gocMau(); chay(); } // xoay máy, đổi cỡ cửa sổ: về góc nhìn hợp cỡ mới
    R = Math.min(w / 2 - (lon ? 70 : 40), h * 0.33);
    bac = lon ? 9 : 4;
    dai = lon ? 1 : 1.15; // khung hẹp mà cao: quỹ đạo hơi bầu dục để tận dụng chiều cao
    // Sáu cung cùng âm dương với cung đang chọn đứng vòng ngoài, sáu cung kia vòng trong, để thẻ bớt che nhau. Tam hợp và xung chiếu luôn cùng âm dương nên hình nối vẫn đều.
    trong = 0.74;
    veNet();
    san.style.setProperty("--rong", `${rong}px`);
    the.forEach((t, i) => { const p = theoChi(i + 1), co = (lon ? 56 : 38) + (p ? mucSang(p) : 0) * (lon ? 4 : 2); t.style.setProperty("--co", `${co}px`); coHt[i] = co; });
    Object.assign(ban.style, { width: `${R * 2.4}px`, height: `${R * 2.4}px`, left: `${-R * 1.2}px`, top: `${-R * 1.2}px` });
    cot.forEach((c, i) => { const cao = doCao(i + 1); c.style.height = `${cao}px`; c.style.top = `${-cao}px`; });
    veNenSao(w, h);
    ve();
  }
  // Nền sao vẽ một lần cho mỗi cỡ khung, không vẽ lại theo từng khung hình.
  function veNenSao(w, h) {
    const c = tim("canvas"), but = c.getContext?.("2d");
    if (!but || (c.width === w && c.height === h)) return;
    c.width = w; c.height = h;
    let hat = 7;
    const ngau = () => (hat = (hat * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < w * h / 1900; i++) {
      but.fillStyle = `rgba(${i % 5 ? "226,232,255" : "255,214,130"},${(0.25 + ngau() * 0.7).toFixed(2)})`;
      but.beginPath(); but.arc(ngau() * w, ngau() * h, 0.5 + ngau() * 1.2, 0, 7); but.fill();
    }
  }

  const doCao = (b) => { const p = theoChi(b); return 10 + (p ? mucSang(p) : 0) * bac; };
  // Màu hành tinh theo ngũ hành của chi: 0 Thủy, 1 Mộc, 2 Hỏa, 3 Thổ (có vành như sao Thổ), 4 Kim.
  const HANH_CHI = [0, 3, 1, 1, 3, 2, 2, 3, 4, 4, 3, 0];
  const MAU_SAO = { Kim: "#e8ebf2", "Mộc": "#7fe3a3", "Thủy": "#9accff", "Hỏa": "#ffa79b", "Thổ": "#f6d27a" }; // sáng hơn bản phẳng vì nằm trên nền trời đêm
  const banKinh = (b, l = le) => trong + (1 - trong) * (b % 2 ? l : 1 - l); // l = 1: chi lẻ ở vòng ngoài
  function theHtml(p) {
    const sao = chinhTinh(p), b = Number(p.branch_id), chan = [p.has_tuan && "Tuần", p.has_triet && "Triệt"].filter(Boolean).join(", ");
    const doc = sao.map((s) => s.saoTen + (TEN_SANG[s.saoDacTinh] ? ` ${TEN_SANG[s.saoDacTinh]}` : "")).join(", ") || "không có sao chính";
    return `<button type="button" class="ls3d-the h${HANH_CHI[b - 1]}${mucSang(p) >= 3 ? " sang" : ""}" data-chi="${b}" aria-label="${esc(`Cung ${tenCung(p)}, ${p.branch_name}${p.is_body ? ", cung an Thân" : ""}: ${doc}${chan ? `, ${chan}` : ""}`)}"><span class="ls3d-ht"><u></u><em>${esc(p.branch_name)}</em></span><span class="ls3d-chu"><b>${esc(tenCung(p))}</b>${sao.map((s) => `<span style="color:${MAU_SAO[s.element_name] || "#fff"}">${esc(s.saoTen)}${s.saoDacTinh ? `<i>${esc(s.saoDacTinh)}</i>` : ""}</span>`).join("") || "<small>Vô chính diệu</small>"}</span></button>`;
  }
  /** Nhận lá số mới (hoặc lần mở đầu tiên) rồi dựng lại 12 thẻ. */
  function capNhat(moi) {
    if (!hop || !moi?.palaces) return;
    if (hop.hidden) { chart = null; return; }
    chart = moi; cung = moi.palaces;
    canh.querySelectorAll(".ls3d-the,.ls3d-cot").forEach((x) => x.remove());
    const ds = Array.from({ length: 12 }, (_, i) => i + 1);
    canh.insertAdjacentHTML("beforeend", ds.map(() => '<div class="ls3d-cot"></div>').join("") + ds.map((b) => theHtml(theoChi(b))).join(""));
    cot = [...canh.querySelectorAll(".ls3d-cot")]; the = [...canh.querySelectorAll(".ls3d-the")];
    danhDau(Number(document.querySelector("#tuviBoard .palace.selected")?.dataset.branch) || moi.heaven.menh_branch);
    doKhung();
  }

  /* ---------- Chọn cung ---------- */
  function danhDau(b) {
    chon = b;
    const q = quanHe(b), p = theoChi(b), ten = (x) => `${tenCung(theoChi(x))} (${theoChi(x).branch_name})`;
    the.forEach((t, i) => {
      const x = i + 1;
      t.classList.toggle("chon", x === b);
      t.classList.toggle("hop", q.tamHop.includes(x));
      t.classList.toggle("xung", q.xung === x);
      t.tabIndex = x === b ? 0 : -1;
      if (x === b) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
    });
    veNet();
    const sao = chinhTinh(p).map((s) => esc(s.saoTen) + (s.saoDacTinh ? ` (${esc(s.saoDacTinh)})` : "")).join(", ") || "không có sao chính";
    tim(".ls3d-tin").innerHTML = `<p><strong>Cung ${esc(ten(b))}</strong>: ${sao}${p.has_tuan ? " · Tuần" : ""}${p.has_triet ? " · Triệt" : ""}${p.is_body ? " · Thân cư cung này" : ""}</p><p><b class="mh">Tam hợp</b>: ${esc(q.tamHop.map(ten).join(", "))} · <b class="mx">Xung chiếu</b>: ${esc(ten(q.xung))}</p>`;
  }
  function veNet() {
    const q = quanHe(chon), d = (b) => diem(b, 100 * banKinh(b, chon % 2));
    tim(".net").innerHTML = `<path stroke="#ff6b5e" d="M${d(chon)}L${d(q.xung)}"/><path stroke="#3ddc84" d="M${d(chon)}L${d(q.tamHop[0])}L${d(q.tamHop[1])}Z"/>`;
  }
  /** Đánh dấu một cung và xoay cung đó ra trước. Khung lời giải cũng gọi hàm này khi đổi cung. */
  function chonCung(b) {
    b = Number(b);
    if (!hop || hop.hidden || !theoChi(b)) return;
    datTuXoay(false);
    if (b !== chon) danhDau(b);
    dichXoay = gocToi(b, xoay); da = 0;
    chay();
  }
  function xem(b, cho) {
    chonCung(b);
    root.selectPalace?.(b);
    clearTimeout(henMo);
    // Chờ một nhịp để người xem kịp thấy cung xoay ra trước và các đường nối.
    henMo = setTimeout(() => { if (!hop.hidden) root.LaSoUI?.moCung?.(b); }, cho && !itDong() ? 650 : 0);
  }
  function doi(buoc) {
    const b = vong(chon + buoc);
    chonCung(b);
    root.selectPalace?.(b);
  }
  function datTuXoay(bat) {
    tuXoay = bat;
    if (bat) dichXoay = null;
    tim('[data-v="tu"]').setAttribute("aria-pressed", String(bat));
  }

  /* ---------- Kéo, phím ---------- */
  function batDauKeo(e) {
    if (e.button > 0 || !e.isPrimary) return;
    let x = e.clientX, y = e.clientY, luc = e.timeStamp, keo = false;
    const x0 = x, id = e.pointerId, chuot = e.pointerType === "mouse";
    const di = (m) => {
      if (m.pointerId !== id) return;
      if (!keo) {
        if (Math.hypot(m.clientX - x0, chuot ? m.clientY - y : 0) < 7) return;
        keo = true; datTuXoay(false); dichXoay = null; clearTimeout(henMo);
        san.classList.add("keo");
        try { san.setPointerCapture(id); } catch (_) {}
      }
      const dx = m.clientX - x, dt = Math.max(1, m.timeStamp - luc), goc = -dx / R / RAD * 0.8;
      xoay += goc; da = Math.max(-260, Math.min(260, da * 0.6 + (goc / dt * 1000) * 0.4)); // vuốt mạnh cũng chỉ trôi thêm khoảng một phần tư vòng
      if (chuot) dichNghieng = nghieng = Math.min(66, Math.max(8, nghieng - (m.clientY - y) * 0.25));
      x = m.clientX; y = m.clientY; luc = m.timeStamp;
      chay();
    };
    const thoi = (m) => {
      if (m.pointerId !== id) return;
      root.removeEventListener("pointermove", di); root.removeEventListener("pointerup", thoi); root.removeEventListener("pointercancel", thoi);
      san.classList.remove("keo");
      if (!keo) return;
      if (itDong() || m.timeStamp - luc > 90) da = 0;
      // Kéo xong thì trình duyệt vẫn phát click; bỏ qua để không mở nhầm cung.
      const chan = (c) => { c.stopPropagation(); c.preventDefault(); };
      san.addEventListener("click", chan, { capture: true, once: true });
      setTimeout(() => san.removeEventListener("click", chan, true), 60);
      chay();
    };
    root.addEventListener("pointermove", di); root.addEventListener("pointerup", thoi); root.addEventListener("pointercancel", thoi);
  }
  function phim(e) {
    const ngang = { ArrowLeft: 1, ArrowRight: -1 }[e.key], doc = { ArrowUp: -6, ArrowDown: 6 }[e.key];
    if (!ngang && !doc) return;
    e.preventDefault();
    if (ngang) { doi(ngang); the[chon - 1].focus({ preventScroll: true }); } else { dichNghieng = Math.min(66, Math.max(8, dichNghieng + doc)); chay(); }
  }

  /* ---------- Vẽ ---------- */
  function ve() {
    ban.style.transform = `rotateX(${nghieng.toFixed(2)}deg) scaleY(${dai}) rotateZ(${xoay.toFixed(2)}deg)`;
    for (let b = 1; b <= the.length; b++) {
      const r = R * banKinh(b), d = toaDo(b, xoay, nghieng, r, 0, dai), t = toaDo(b, xoay, nghieng, r, doCao(b), dai);
      t.z += dai > 1 ? 30 : 48; // chữ nằm trước mặt quỹ đạo, không bị đường nối cắt qua
      if (b === chon) t.z += 20; // cung đang chọn luôn nằm trên cùng
      const cho = (o) => `translate3d(${o.x.toFixed(2)}px,${o.y.toFixed(2)}px,${o.z.toFixed(2)}px)`;
      cot[b - 1].style.transform = `${cho(d)} rotateX(${(nghieng - 90).toFixed(2)}deg)`;
      the[b - 1].style.transform = `${cho(t)} translate(-50%,${-coHt[b - 1] / 2}px)`;
    }
  }
  const duocChay = () => hien && !hop.hidden && !document.hidden;
  function chay() {
    if (khung || !duocChay()) return;
    truoc = 0;
    canh.classList.add("quay");
    khung = requestAnimationFrame(buoc);
  }
  function buoc(luc) {
    khung = 0;
    if (!duocChay()) return;
    const dt = truoc ? Math.min(0.2, (luc - truoc) / 1000) : 1 / 60, k = itDong() ? 1 : 1 - Math.exp(-dt * 6);
    truoc = luc;
    let con = false;
    if (dichXoay !== null) {
      xoay += (dichXoay - xoay) * k;
      if (Math.abs(dichXoay - xoay) < 0.05) { xoay = dichXoay; dichXoay = null; } else con = true;
    } else if (Math.abs(da) > 2) { xoay += da * dt; da *= Math.exp(-dt * 3); con = true; } else if (tuXoay) { xoay += TU_XOAY * dt; con = true; }
    if (Math.abs(dichNghieng - nghieng) > 0.05) { nghieng += (dichNghieng - nghieng) * k; con = true; } else nghieng = dichNghieng;
    if (Math.abs(chon % 2 - le) > 0.005) { le += (chon % 2 - le) * k; con = true; } else le = chon % 2;
    ve();
    if (con) khung = requestAnimationFrame(buoc); else canh.classList.remove("quay"); // đứng yên thì chữ được vẽ lại cho nét
  }

  /* ---------- Bật, tắt ---------- */
  function mo(moi) {
    if (!moi?.palaces) return false;
    if (!hop) dung();
    hop.hidden = false;
    document.getElementById("chartContent").classList.add("dang-3d");
    capNhat(moi);
    const yen = itDong();
    gocNhin = 0; dichNghieng = gocMau(); da = 0;
    nghieng = yen ? dichNghieng : 0; // mở ra từ mặt phẳng rồi nghiêng dần
    xoay = gocToi(chon, 0) + (yen ? 0 : 60); le = chon % 2;
    datTuXoay(false);
    dichXoay = gocToi(chon, xoay);
    ve(); chay();
    return true;
  }
  function dong() {
    if (!hop) return;
    clearTimeout(henMo);
    cancelAnimationFrame(khung); khung = 0;
    hop.hidden = true;
    document.getElementById("chartContent").classList.remove("dang-3d");
  }
  const dangMo = () => Boolean(hop && !hop.hidden);

  const api = { VERSION, mo, dong, dangMo, capNhat, chonCung, _tinh: { quanHe, mucSang, gocToi, toaDo, CSS } };
  root.LaSo3D = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);
