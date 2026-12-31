/* Lá số 3D: 12 cung đứng quanh một vòng tròn xoay được, Âm Dương ở giữa.
 * - chỉ tải khi bấm nút "Xem 3D" (tab-lazy.js); bản phẳng vẫn là mặc định và là bản đem in;
 * - cột của cung cao theo độ sáng của sao chính: Miếu cao nhất, Hãm thấp nhất;
 * - trên vòng tròn, tam hợp là tam giác đều, xung chiếu là đường kính, nên vẽ thẳng xuống mặt bàn;
 * - thẻ cung chỉ dời chỗ chứ không xoay theo bàn, nên chữ luôn thẳng và hướng về người xem.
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
  function toaDo(b, xoay, nghieng, R, cao) {
    const g = ((b - 1) * 30 + xoay) * RAD, n = nghieng * RAD, truoc = R * Math.cos(g);
    return { x: -R * Math.sin(g), y: truoc * Math.cos(n) - cao * Math.sin(n), z: truoc * Math.sin(n) + cao * Math.cos(n) };
  }

  const CSS = `
.ls3d{--vien:#8a6a4a;--mat:#efe0c6;--mat2:#d9c19a;--net:#a5835c;margin:0 0 12px;color:var(--ink)}
.ls3d-san{position:relative;height:470px;overflow:hidden;border:1px solid var(--line);border-radius:12px 12px 0 0;perspective:900px;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;background:radial-gradient(ellipse at 50% 58%,#fffaf0 0,#f1e4cd 55%,#dcc7a3 100%)}
.ls3d-san.keo{cursor:grabbing}
.ls3d-sao{position:absolute;inset:0;width:100%;height:100%;opacity:.55;pointer-events:none}
.ls3d-canh{position:absolute;left:50%;top:56%;width:0;height:0;transform-style:preserve-3d}
.ls3d-canh>*{position:absolute}
.ls3d-ban{transform-style:preserve-3d}
.ls3d-ban svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ls3d-ban .day{transform:translateZ(-10px)}
.ls3d-ban .ad{transform:translateZ(12px)}
.ls3d-cot{width:10px;margin-left:-5px;transform-origin:50% 100%;border-radius:3px 3px 0 0;background:linear-gradient(90deg,#8a5a2c,#e7b667 45%,#7d4e24)}
.ls3d-the{left:0;top:0;width:var(--rong,70px);padding:4px 2px;border:1.5px solid var(--vien);border-radius:8px;background:#fffdf7;color:#2b211d;text-align:center;line-height:1.2;font:inherit;font-size:11.5px;cursor:pointer;box-shadow:0 5px 12px rgba(40,22,10,.28)}
.quay .ls3d-the,.quay .ls3d-ban,.quay .ls3d-cot{will-change:transform}
.ls3d-the b,.ls3d-the span,.ls3d-the small{display:block;white-space:nowrap}
.ls3d-the b{color:#7a3026;font-size:1.04em}
.ls3d-the span{font-weight:700}
.ls3d-the i{font-style:normal;font-size:.86em;margin-left:1px}
.ls3d-the small{color:#6b5e57;font-size:.92em;line-height:1.2}
.ls3d-the.sang::before{content:"";position:absolute;left:50%;top:-8px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffd45e 45%,#e08a00);box-shadow:0 0 12px 4px rgba(255,190,50,.75)}
.ls3d-the.hop{border-color:#15803d;box-shadow:0 0 0 2px #15803d}
.ls3d-the.xung{border-color:#b91c1c;box-shadow:0 0 0 2px #b91c1c}
.ls3d-the.chon{border-color:#d08b3a;background:#fff0cf;box-shadow:0 0 0 3px #d08b3a,0 0 18px 4px rgba(208,139,58,.6)}
.ls3d-the:focus-visible{outline:3px solid #1d4ed8;outline-offset:3px}
.ls3d-duoi{padding:12px 14px;border:1px solid var(--line);border-top:0;border-radius:0 0 12px 12px;background:var(--paper)}
.ls3d-duoi p{margin:0 0 6px;line-height:1.5}
.ls3d-duoi .nho{margin:10px 0 0;color:var(--muted);font-size:14px}
.ls3d-nut{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.ls3d-nut button{min-height:44px;padding:8px 13px;border:1px solid var(--line);border-radius:8px;background:var(--paper-2);color:var(--ink);font-weight:700}
.ls3d-nut button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
.ls3d .mh{color:#15803d}.ls3d .mx{color:#b91c1c}
html.toi .ls3d .mh{color:#4ade80}html.toi .ls3d .mx{color:#fca5a5}
html.toi .ls3d{--mat:#3a2d3f;--mat2:#231c33;--net:#a98a5f}
html.toi .ls3d-san{background:radial-gradient(ellipse at 50% 58%,#2d2745 0,#171527 60%,#0c0b16 100%)}
html.toi .ls3d-sao{opacity:1}
@media (min-width:900px){.ls3d-san{height:600px;perspective:1300px}.ls3d-the{font-size:14.5px;padding:6px 4px}.ls3d-the i{margin-left:4px}}
@media screen{.dang-3d .tuvi-board,.dang-3d .bang-goi-y,.dang-3d #gonButton{display:none!important}}
@media print{.ls3d{display:none!important}}`;

  /* ---------- Trạng thái ---------- */
  let hop = null, san, canh, ban, the = [], cot = [], cung = [], chart = null;
  let xoay = 0, nghieng = 0, dichXoay = null, dichNghieng = NGHIENG[0], gocNhin = 0, da = 0, tuXoay = false;
  let R = 130, bac = 9, trong = 1, le = 1, chon = 1, hien = false, khung = 0, truoc = 0, henMo = 0;
  // Khung rộng thì đủ chỗ để nghiêng nhiều hơn mà các thẻ không che nhau.
  const gocMau = () => NGHIENG[gocNhin] + (san.clientHeight > 500 && !gocNhin ? 12 : 0);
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
      <div class="ls3d-ban" aria-hidden="true"><svg class="day" viewBox="-120 -120 240 240"><circle r="119" fill="#6e4a2b"/></svg>
      <svg viewBox="-120 -120 240 240"><circle r="118" fill="var(--mat)" stroke="#c9973f" stroke-width="2"/><circle r="82" fill="var(--mat2)" stroke="var(--net)"/><circle r="40" fill="var(--mat)" stroke="var(--net)"/><g stroke="var(--net)" stroke-width=".8">${vach}</g><g class="net" fill="none" stroke-width="2.6" stroke-linejoin="round"></g></svg>
      <svg class="ad" viewBox="-120 -120 240 240">${AM_DUONG}</svg></div></div></div>
      <div class="ls3d-duoi"><div class="ls3d-tin" aria-live="polite"></div><div class="ls3d-nut"><button type="button" data-v="mo">Xem lời giải</button><button type="button" data-v="trai" aria-label="Cung bên trái">‹</button><button type="button" data-v="phai" aria-label="Cung bên phải">›</button><button type="button" data-v="nghieng">Đổi góc nhìn</button><button type="button" data-v="tu" aria-pressed="false">Tự xoay</button></div>
      <p class="nho">Kéo ngang để xoay, bấm một cung để xem. Cột càng cao thì sao chính càng sáng; đốm vàng là cung có sao chính miếu (M) hoặc vượng (V).</p></div>`;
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
    R = Math.min(w / 2 - (lon ? 70 : 35), h * 0.385);
    bac = lon ? 14 : 6;
    // Sáu cung cùng âm dương với cung đang chọn đứng vòng ngoài, sáu cung kia vòng trong, để thẻ bớt che nhau. Tam hợp và xung chiếu luôn cùng âm dương nên hình nối vẫn đều.
    trong = lon ? 0.76 : 0.72;
    veNet();
    san.style.setProperty("--rong", `${rong}px`);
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
    for (let i = 0; i < w * h / 3200; i++) {
      but.fillStyle = `rgba(214,164,65,${(0.25 + ngau() * 0.7).toFixed(2)})`;
      but.beginPath(); but.arc(ngau() * w, ngau() * h, 0.5 + ngau() * 1.2, 0, 7); but.fill();
    }
  }

  const doCao = (b) => { const p = theoChi(b); return 10 + (p ? mucSang(p) : 0) * bac; };
  const banKinh = (b, l = le) => trong + (1 - trong) * (b % 2 ? l : 1 - l); // l = 1: chi lẻ ở vòng ngoài
  function theHtml(p) {
    const sao = chinhTinh(p), b = Number(p.branch_id), chan = [p.has_tuan && "Tuần", p.has_triet && "Triệt"].filter(Boolean).join(", ");
    const doc = sao.map((s) => s.saoTen + (TEN_SANG[s.saoDacTinh] ? ` ${TEN_SANG[s.saoDacTinh]}` : "")).join(", ") || "không có sao chính";
    return `<button type="button" class="ls3d-the${mucSang(p) >= 3 ? " sang" : ""}" data-chi="${b}" aria-label="${esc(`Cung ${tenCung(p)}, ${p.branch_name}: ${doc}${chan ? `, ${chan}` : ""}`)}"><b>${esc(tenCung(p))}</b>${sao.map((s) => `<span style="color:${esc(s.element_color || "#333")}">${esc(s.saoTen)}${s.saoDacTinh ? `<i>${esc(s.saoDacTinh)}</i>` : ""}</span>`).join("") || "<small>Vô chính diệu</small>"}<small>${esc(p.branch_name)}${p.is_body ? " · Thân" : ""}</small></button>`;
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
    tim(".ls3d-tin").innerHTML = `<p><strong>Cung ${esc(ten(b))}</strong>: ${sao}${p.has_tuan ? " · Tuần" : ""}${p.has_triet ? " · Triệt" : ""}</p><p><b class="mh">Tam hợp</b>: ${esc(q.tamHop.map(ten).join(", "))} · <b class="mx">Xung chiếu</b>: ${esc(ten(q.xung))}</p>`;
  }
  function veNet() {
    const q = quanHe(chon), d = (b) => diem(b, 100 * banKinh(b, chon % 2));
    tim(".net").innerHTML = `<path stroke="#d43c2f" d="M${d(chon)}L${d(q.xung)}"/><path stroke="#22a35a" d="M${d(chon)}L${d(q.tamHop[0])}L${d(q.tamHop[1])}Z"/>`;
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
    ban.style.transform = `rotateX(${nghieng.toFixed(2)}deg) rotateZ(${xoay.toFixed(2)}deg)`;
    for (let b = 1; b <= the.length; b++) {
      const r = R * banKinh(b), d = toaDo(b, xoay, nghieng, r, 0), t = toaDo(b, xoay, nghieng, r, doCao(b));
      if (b === chon) t.z += 40; // cung đang chọn luôn nằm trên cùng
      const cho = (o) => `translate3d(${o.x.toFixed(2)}px,${o.y.toFixed(2)}px,${o.z.toFixed(2)}px)`;
      cot[b - 1].style.transform = `${cho(d)} rotateX(${(nghieng - 90).toFixed(2)}deg)`;
      the[b - 1].style.transform = `${cho(t)} translate(-50%,-100%)`;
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
