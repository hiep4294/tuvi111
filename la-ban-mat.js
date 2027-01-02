/* Các mặt la bàn để chọn ở tab "La bàn". Mỗi mặt gồm: ve(bc) trả về các lớp đĩa xếp từ ngoài vào trong, ket(bc) là câu kết luận,
 * tin(bc) là bảng số liệu. bc: { h, s (LaBan.phanTich), tuoi, chuHan, phanKim, van, nam, noi, ms }.
 * Tâm (0,0), bán kính 500, góc 0 ở trên. la-ban-ui.js đặt các lớp vào trang và xoay cả đĩa. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const coNode = typeof module !== "undefined" && module.exports, lay = (ten, tep) => root[ten] || (coNode ? require(tep) : null);
  const B = lay("LaBan", "./la-ban.js"), K = lay("LaKinh", "./la-kinh.js"), H = lay("HuyenKhong", "./huyen-khong.js"), T = lay("ThienVan", "./thien-van.js");
  const RAD = Math.PI / 180, esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------- Dụng cụ vẽ ---------- */
  const n1 = (x) => Number(x.toFixed(1));
  const diem = (r, goc) => `${n1(r * Math.sin(goc * RAD))} ${n1(-r * Math.cos(goc * RAD))}`;
  const vach = (r0, r1, goc) => `M${diem(r0, goc)}L${diem(r1, goc)}`;
  const quat = (r0, r1, a, b) => `M${diem(r1, a)}A${r1} ${r1} 0 0 1 ${diem(r1, b)}L${diem(r0, b)}A${r0} ${r0} 0 0 0 ${diem(r0, a)}Z`;
  const chu = (r, goc, lop, noiDung, them = "") => `<text class="${lop}" transform="rotate(${n1(goc)})translate(0,${-r})${them}" dy=".35em">${noiDung}</text>`;
  const chuDoc = (r, goc, lop, noiDung) => chu(r, goc, lop, noiDung, "rotate(-90)"); // chữ nằm dọc theo bán kính
  const duong = (d, lop) => `<path class="${lop}" d="${d}"/>`, tron = (r, lop) => `<circle class="${lop}" r="${r}"/>`;
  const vachDeu = (r0, r1, n, lech) => { let d = ""; for (let i = 0; i < n; i++) d += vach(r0, r1, i * 360 / n + lech); return d; };
  const CHINH = { 0: "Bắc", 90: "Đông", 180: "Nam", 270: "Tây" };
  const TRONG = 301; // bán kính trong của vành 24 sơn
  // Kim nam châm hai mặt sáng tối cho có khối.
  const kim = (r, n = 16) => `<path class="lb-bac" d="M0-${r}L${n} 0H-${n}Z"/><path class="lb-nam" d="M0 ${r}L${n} 0H-${n}Z"/><path class="lb-bong" d="M0-${r}L${n} 0L0 ${r}Z"/><circle class="lb-chot" r="${Math.round(n * 0.45)}"/>`;
  const haoQue = (hao, r, goc, rong, buoc, day) => `<path class="lb-que" style="stroke-width:${day}" transform="rotate(${goc})" d="${hao.map((h, i) => { const y = -(r + i * buoc); return h ? `M-${rong} ${y}H${rong}` : `M-${rong} ${y}H-${n1(rong * 0.22)}M${n1(rong * 0.22)} ${y}H${rong}`; }).join("")}"/>`;

  /* ---------- Lớp dùng chung ---------- */
  function vanhDo() {
    let nho = "", lon = "", so = "";
    for (let d = 0; d < 360; d++) {
      if (d % 10 === 0) lon += vach(460, 486, d); else nho += vach(d % 5 ? 474 : 467, 486, d);
      if (d % 30 === 0) so += chu(440, d, CHINH[d] ? "lb-chinh" : "lb-so", CHINH[d] || d);
    }
    return duong(nho, "lb-v1") + duong(lon, "lb-v2") + so;
  }
  const lopDo = () => ({ r: 493, noi: tron(486, "lb-v1") + vanhDo() });
  /** Vành 24 sơn. dau(s): { hop, ky } để chấm dấu hợp, kỵ; nen: các ô tô nền [{ i, lop }]. */
  function lopSon(bc, dau, nen = []) {
    let vachSon = "", vachCung = "", noi = nen.map((o) => duong(quat(TRONG, 418, o.i * 15 - 7.5, o.i * 15 + 7.5), o.lop)).join("");
    for (const s of B.SON) {
      const canh = s.tam + 7.5, han = bc.chuHan;
      if ((canh - 22.5) % 45 === 0) vachCung += vach(TRONG, 418, canh); else vachSon += vach(TRONG, 418, canh);
      noi += chu(han ? 391 : 378, s.tam, "lb-son", s.ten) + (han ? chu(354, s.tam, "lb-han", s.han) : "");
      // Chấm tròn: sơn hợp. Dấu nhân: sơn kỵ.
      const d = dau(s), kieu = [d.hop && "hop", d.ky && "ky"].filter(Boolean);
      kieu.forEach((k, i) => {
        const [x, y] = diem(han ? 320 : 334, s.tam + (kieu.length > 1 ? (i ? 2.2 : -2.2) : 0)).split(" ");
        noi += k === "hop" ? `<circle class="lb-hop" cx="${x}" cy="${y}" r="8"/>` : `<path class="lb-ky" transform="translate(${x},${y})rotate(${s.tam})" d="M-7-7L7 7M7-7L-7 7"/>`;
      });
    }
    return { r: 418, noi: tron(418, "lb-v2") + duong(vachSon, "lb-v1") + duong(vachCung, "lb-v3") + noi };
  }
  const KHONG_DAU = () => ({});
  const dauTuoi = (bc) => (s) => { const d = bc.tuoi ? B.dauCuaSon(s, bc.tuoi.canChi) : []; return { hop: d.some((x) => x.tot), ky: d.some((x) => !x.tot) }; };
  const lopKim = (r = 112, k = 100, n = 16) => ({ r, noi: kim(k, n) });
  const muiBac = '<path class="lb-bac" d="M0-112L13-84H-13Z"/>'; // mặt nào dùng phần tâm để ghi số thì chỉ để mũi tên đỏ chỉ Bắc

  /* ---------- 1. Bát trạch ---------- */
  function veBatTrach(bc) {
    const t = bc.tuoi;
    const cung = B.CUNG.map((c) => {
      const dn = t?.duNien[c.huong];
      return `<g>${duong(quat(118, 294, c.tam - 21.8, c.tam + 21.8), `lb-cung ${dn ? `lb-h${dn.hang}` : "lb-trong"}`)}` +
        (dn ? chu(261, c.tam, "lb-dn", dn.ten) + chu(222, c.tam, "lb-huong", c.huong) : chu(238, c.tam, "lb-huong lb-to", c.huong)) + haoQue(c.hao, 143, c.tam, 27, 15, 6.5) + "</g>";
    }).join("");
    let pk = "";
    if (bc.phanKim) for (const s of B.SON) for (const k of [1, 3]) pk += quat(408, 416, s.tam - 7.1 + 3 * k, s.tam - 4.9 + 3 * k);
    const son = lopSon(bc, dauTuoi(bc));
    son.noi = (pk ? duong(pk, "lb-pk") : "") + son.noi;
    return [lopDo(), son, { r: TRONG, noi: tron(TRONG, "lb-v2") + cung }, lopKim()];
  }

  /* ---------- 2. La kinh cổ ---------- */
  function veLaKinh(bc) {
    const han = bc.chuHan, ten = (s) => (han ? s.han : s.ten), lop = (c) => (han ? `lb-han ${c}` : `lb-chu ${c}`);
    const vongCham = (lech, r, co) => B.SON.map((s) => chu(r, s.tam + lech, lop(co), ten(s))).join("");
    let nho = "", lon = "", so = "";
    for (let d = 0; d < 360; d++) { if (d % 10) nho += vach(d % 5 ? 480 : 475, 488, d); else { lon += vach(471, 488, d); so += chu(457, d, CHINH[d] ? "lb-chu lb-c2 lb-dam" : "lb-chu lb-c1", CHINH[d] || d); } }
    const oLong = (ds, r0, r1, co) => duong(ds.map((o) => vach(r0, r1, o.tu)).join(""), "lb-v1") + duong(ds.filter((o) => o.dung).map((o) => quat(r0 + 1, r1 - 1, o.tu + 0.3, o.tu + o.rong - 0.3)).join(""), "lb-nendung") +
      ds.filter((o) => o.ten).map((o) => chuDoc((r0 + r1) / 2, o.tu + o.rong / 2, `lb-chu ${co}${o.dung ? " lb-dung" : " lb-mo"}`, o.ten)).join("");
    const S = B.SON, long72 = Array.from({ length: 72 }, (_, k) => K.xuyenSon(k)), long60 = Array.from({ length: 60 }, (_, k) => K.thauDia(k));
    return [
      { r: 493, noi: tron(488, "lb-v1") + duong(nho, "lb-v1") + duong(lon, "lb-v2") + so },
      { r: 442, noi: tron(442, "lb-v2") + duong(K.TU_CHI.map((t) => vach(408, 442, t.tu)).join(""), "lb-v1") + K.TU_CHI.map((t) => chu(425, t.tu + t.rong / 2, "lb-chu lb-c3", t.ten)).join("") },
      { r: 408, noi: tron(408, "lb-v3") + duong(vachDeu(350, 408, 24, 7.5), "lb-v1") + duong(vachDeu(350, 408, 8, 22.5), "lb-v2") + S.map((s) => chu(han ? 391 : 379, s.tam, "lb-chu lb-c4 lb-dam", s.ten) + (han ? chu(364, s.tam, "lb-han lb-c3", s.han) : "")).join("") },
      { r: 350, noi: tron(350, "lb-v3") + oLong(long72, 274, 350, "lb-c0") },
      { r: 274, noi: tron(274, "lb-v2") + duong(vachDeu(240, 274, 24, 0), "lb-v1") + vongCham(7.5, 257, "lb-c3") },
      { r: 240, noi: tron(240, "lb-v2") + oLong(long60, 166, 240, "lb-c0") },
      { r: 166, noi: tron(166, "lb-v2") + duong(vachDeu(134, 166, 24, 0), "lb-v1") + vongCham(-7.5, 150, han ? "lb-c2" : "lb-c0") },
      { r: 134, noi: tron(134, "lb-v2") + duong(vachDeu(70, 134, 8, 22.5), "lb-v1") + tron(103, "lb-v1") + B.CUNG.map((c, i) => chu(119, c.tam, "lb-chu lb-c0 lb-dam", `${c.ten} ${K.SO_LAC[i]}`)).join("") + K.TIEN_THIEN.map((c) => haoQue(c.hao, 77, c.tam, 15, 9, 4)).join("") },
      lopKim(69, 64, 10),
    ];
  }

  /* ---------- 3. Huyền không ---------- */
  const khiLop = (sao, van) => { const k = H.khiSao(sao, van); return k.tot === true ? "lb-tot" : k.tot === false ? "lb-xau2" : "lb-vua"; };
  const khongNguyen = (bc) => ({ ban: H.tinhBan(bc.s.sonHuong.tam, bc.van), nien: H.nienTinh(bc.nam) });
  function veHuyenKhong(bc) {
    const { ban, nien } = khongNguyen(bc), to = (so, x, y, lop, goc) => `<text class="lb-tinh ${lop}" transform="rotate(${goc})translate(${x},${-y})" dy=".35em">${so}</text>`;
    const cung = B.CUNG.map((c, i) => {
      const so = K.SO_LAC[i], s = ban.sonBan[so], h = ban.huongBan[so];
      return duong(quat(118, 294, c.tam - 21.8, c.tam + 21.8), `lb-cung lb-trong ${s === bc.van && h === bc.van ? "lb-vien" : ""}`) + to(s, -46, 232, khiLop(s, bc.van), c.tam) + to(h, 46, 232, khiLop(h, bc.van), c.tam) +
        chu(171, c.tam, "lb-vantinh", ban.vanBan[so]) + chu(277, c.tam, "lb-niem", `năm ${nien[so]}`) + chu(137, c.tam, "lb-niem", c.huong);
    }).join("");
    const tam = to(ban.sonBan[5], -36, 22, khiLop(ban.sonBan[5], bc.van), 0) + to(ban.huongBan[5], 36, 22, khiLop(ban.huongBan[5], bc.van), 0) + chu(-36, 0, "lb-vantinh", ban.vanBan[5]);
    return [lopDo(), lopSon(bc, KHONG_DAU, [{ i: bc.s.sonHuong.i, lop: "lb-odang" }, { i: bc.s.sonToa.i, lop: "lb-odang" }]), { r: TRONG, noi: tron(TRONG, "lb-v2") + cung }, { r: 112, noi: muiBac + tam }];
  }

  /* ---------- 4. Sát phương của năm ---------- */
  const LOP_SAT = { "Thái Tuế": "lb-s1", "Tuế phá": "lb-s2", "Kiếp sát": "lb-s3", "Tai sát": "lb-s3", "Tuế sát": "lb-s3" };
  const GON = { "Thái Tuế": "Thái Tuế", "Tuế phá": "Tuế phá", "Kiếp sát": "Kiếp", "Tai sát": "Tai", "Tuế sát": "Tuế" };
  function veSat(bc) {
    const n = K.satNam(bc.nam), cung = n.sao.map((o) => duong(quat(118, 258, o.cung.tam - 21.8, o.cung.tam + 21.8), `lb-cung ${{ xau: "lb-h6", kem: "lb-trong", tot: "lb-h3" }[o.loai]}`) +
      chu(226, o.cung.tam, o.loai === "kem" ? "lb-dn lb-dntoi" : "lb-dn", o.ten) + chu(190, o.cung.tam, o.loai === "kem" ? "lb-huong lb-dntoi" : "lb-huong", o.cung.huong) + chu(150, o.cung.tam, o.loai === "kem" ? "lb-vantinh" : "lb-vantinh lb-trang", o.so)).join("");
    const nhan = {}; for (const s of n.sat) (nhan[s.son.i] ||= []).push(s);
    const vong = Object.entries(nhan).map(([i, ds]) => duong(quat(262, 299, i * 15 - 11, i * 15 + 11), LOP_SAT[ds[0].ten]) + chu(280, i * 15, "lb-nhansat", ds.length > 1 ? "2 sát" : GON[ds[0].ten])).join("");
    return [lopDo(), lopSon(bc, KHONG_DAU, n.sat.map((s) => ({ i: s.son.i, lop: LOP_SAT[s.ten] + " lb-nua" }))), { r: TRONG, noi: tron(TRONG, "lb-v2") + cung + vong }, { r: 112, noi: kim(100, 16) }];
  }

  /* ---------- 5. Mặt trời, mặt trăng ---------- */
  const rCao = (cao) => 424 * (90 - Math.max(-2, cao)) / 90;
  function troiTrang(bc) {
    const D = T.tuThien(bc.noi.vi, bc.noi.kinh, bc.nam), nhin = (v) => { const n = T.nhinTu(v, bc.ms, bc.noi.vi, bc.noi.kinh); return { ...n, tu: B.chuanGoc(n.huong - D) }; };
    return { D, troi: nhin(T.matTroi(bc.ms)), trang: nhin(T.matTrang(bc.ms)) };
  }
  function veMatTroi(bc) {
    const { D, troi, trang } = troiTrang(bc), MAU = { nay: "lb-dnay", ha: "lb-dha", phan: "lb-dphan", dong: "lb-ddong" };
    let o = tron(424, "lb-v2") + tron(rCao(30), "lb-v1 lb-dut") + tron(rCao(60), "lb-v1 lb-dut") + duong(vachDeu(0, 424, 8, 0), "lb-v1 lb-dut") + chu(rCao(30), 45, "lb-niem", "cao 30°") + chu(rCao(60), 45, "lb-niem", "60°");
    for (const n of K.boNgay(bc.ms).reverse()) {
      const ds = K.duongTroi(n.ms, bc.noi, D, 10);
      o += duong("M" + ds.map((d) => diem(rCao(d.cao), d.huong)).join("L"), MAU[n.ma]);
      if (n.ma === "nay") o += ds.filter((d) => d.phut % 60 === 0).map((d, _, gioTron) => { // số giờ đặt bên ngoài đường cong: phía nam nếu trưa mặt trời ở nam, phía bắc nếu ở bắc
        const [x, y] = diem(rCao(d.cao), d.huong).split(" ").map(Number), h = d.phut / 60, trua = gioTron.reduce((a, b) => (b.cao > a.cao ? b : a)), ve = Math.cos(trua.huong * RAD) < 0 ? 30 : -30;
        return `<circle class="lb-gionut" cx="${x}" cy="${y}" r="7"/>` + (h % 2 ? "" : `<text class="lb-gio" transform="translate(${x},${n1(y + ve)})rotate(${n1(d.huong)})" dy=".35em">${h}h</text>`);
      }).join("");
    }
    const vat = (n, lop, r, ten) => (n.cao < -1 ? "" : `<g transform="translate(${diem(rCao(n.cao), n.tu).replace(" ", ",")})"><circle class="${lop}q" r="${r * 1.7}"/><circle class="${lop}" r="${r}"/></g>${chu(Math.max(30, rCao(n.cao) - 46), n.tu, "lb-chu lb-c3 lb-dam", ten)}`);
    const that = B.chuanGoc(-D);
    return [lopDo(), { r: 424, noi: o + vat(trang, "lb-trangtron", 20, "Trăng") + vat(troi, "lb-troitron", 23, "Mặt trời") + duong(vach(396, 424, that), "lb-batthat") }, { r: 60, trong: true, noi: kim(56, 10) }];
  }

  /* ---------- 6. Hoàng tuyền, bát sát ---------- */
  function veHoangTuyen(bc) {
    const k = K.kyNuoc(bc.h), nen = [...k.hoangTuyen.map((s) => ({ i: s.i, lop: "lb-s1 lb-nua" })), { i: k.batSat.i, lop: "lb-s3 lb-nua" }];
    const cung = B.CUNG.map((c) => duong(quat(118, 262, c.tam - 21.8, c.tam + 21.8), `lb-cung lb-trong${c === k.toa.cung ? " lb-vien" : ""}`) + chu(238, c.tam, "lb-huong lb-to", c.ten) + chu(204, c.tam, "lb-niem", "tọa này kỵ") + chu(168, c.tam, "lb-chu lb-c4 lb-dam lb-chuxau", K.BAT_SAT[c.ten])).join("");
    const nhan = [...k.hoangTuyen.map((s) => [s, "lb-s1", "H.tuyền"]), [k.batSat, "lb-s3", "Bát sát"]].map(([s, lop, t]) => duong(quat(264, 299, s.tam - 10, s.tam + 10), lop) + chu(281, s.tam, "lb-nhansat", t)).join("");
    const noi = (a, b, r, lop) => `<path class="${lop}" d="M${diem(r, a)}L${diem(258, b)}"/>`;
    return [lopDo(), lopSon(bc, KHONG_DAU, nen), { r: TRONG, noi: tron(TRONG, "lb-v2") + cung + noi(k.toa.tam, k.batSat.tam, 258, "lb-noisat") + k.hoangTuyen.map((s) => noi(k.huong.tam, s.tam, 258, "lb-noituyen")).join("") + nhan }, lopKim()];
  }

  /* ---------- 7. Hàng hải ---------- */
  function veHangHai() {
    let nho = "", lon = "", so = "", mil = "", milSo = "";
    for (let d = 0; d < 360; d++) { if (d % 10) nho += vach(d % 5 ? 474 : 468, 488, d); else { lon += vach(460, 488, d); so += chu(440, d, "lb-chu lb-c3 lb-dam", d); } }
    for (let m = 0; m < 60; m++) { mil += vach(m % 5 ? 392 : 384, 404, m * 6); if (m % 5 === 0) milSo += chu(369, m * 6, "lb-chu lb-c1", `${String(m).padStart(2, "0")}-00`); }
    const canh = (goc, dai, rong, lop) => `<g transform="rotate(${goc})"><path class="${lop} lb-sang" d="M0-${dai}L-${rong}-${rong}L0 0Z"/><path class="${lop} lb-toi" d="M0-${dai}L${rong}-${rong}L0 0Z"/></g>`;
    let hoa = ""; for (const [buoc, lech, dai, rong, lop] of [[22.5, 11.25, 170, 12, "lb-g3"], [45, 22.5, 205, 20, "lb-g3"], [90, 45, 245, 34, "lb-g2"], [90, 0, 300, 44, "lb-g1"]]) for (let g = lech; g < 360; g += buoc) hoa += canh(g, dai, rong, lop);
    const ten = K.GIO.map((t, i) => (i % 2 ? "" : chu(i % 4 ? 330 : 326, i * 11.25, `lb-chu ${i % 8 === 0 ? "lb-c5 lb-dam" : i % 4 === 0 ? "lb-c4 lb-dam" : "lb-c2"}${i ? "" : " lb-chuxau"}`, t))).join("");
    return [{ r: 493, noi: tron(488, "lb-v1") + duong(nho, "lb-v1") + duong(lon, "lb-v2") + so }, { r: 416, noi: tron(416, "lb-v2") + tron(404, "lb-v1") + duong(mil, "lb-v1") + milSo + ten }, { r: 304, noi: tron(304, "lb-v2") + hoa }, { r: 52, noi: tron(52, "lb-v2") + kim(46, 9) }];
  }

  /* ---------- 8. Tối giản ---------- */
  function veToiGian() {
    let nho = "", lon = "";
    for (let d = 0; d < 360; d += 2) { if (d % 30) nho += vach(d % 10 ? 462 : 448, 484, d); else lon += vach(430, 484, d); }
    const so = [30, 60, 120, 150, 210, 240, 300, 330].map((d) => chu(392, d, "lb-chu lb-c5", d)).join("");
    return [{ r: 493, noi: duong(nho, "lb-v2") + duong(lon, "lb-v3") + so + B.CUNG.map((c) => (c.tam % 90 ? "" : chu(372, c.tam, `lb-chu lb-c8 lb-dam${c.tam ? "" : " lb-chuxau"}`, c.huong))).join("") }, { r: 285, noi: tron(285, "lb-v1") + B.CUNG.filter((c) => c.tam % 90).map((c) => chu(232, c.tam, "lb-chu lb-c5", c.huong)).join("") + kim(190, 26) }];
  }

  /* ---------- Kết luận và bảng số ---------- */
  const hoa = (c) => c[0].toUpperCase() + c.slice(1), bang = (dau, hang) => `<div class="vh-scroll"><table class="vh-table"><thead><tr>${dau.map((d) => `<th scope="col">${d}</th>`).join("")}</tr></thead><tbody>${hang.map((h) => `<tr>${h.map((o) => `<td>${o}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const nhan = (tot, t) => `<span class="lich-badge ${tot ? "lich-tot" : "lich-xau"}">${esc(t)}</span>`, gio = (p) => `${String(Math.floor(p / 60)).padStart(2, "0")}:${String(Math.round(p) % 60).padStart(2, "0")}`;
  const doi = (bc) => [B.chuanGoc(bc.h), B.chuanGoc(bc.h + 180)];

  function tinLaKinh(bc) {
    const [a, b] = doi(bc).map(K.docVong), long = (o) => (o.ten ? `${o.ten}, ${o.napAm} ${o.dung ? nhan(true, "dùng") : nhan(false, "tránh")}` : "Ô trống, tránh"), dong = (ten, x, y, y2) => [`<b>${ten}</b>`, x, y, y2];
    return "<h2>Đọc các vòng tại vạch</h2>" + bang(["Vòng", "Ở hướng", "Ở tọa", "Dùng khi"], [
      dong("Chính châm (địa bàn)", a.son.ten, b.son.ten, "định tọa hướng nhà"), dong("Trung châm (nhân bàn)", a.trung.ten, b.trung.ten, "xem núi, nhà cao quanh nhà"), dong("Phùng châm (thiên bàn)", a.phung.ten, b.phung.ten, "xem nước đến, nước đi"),
      dong("120 phân kim", ...[a, b].map((v) => `${v.phanKim.ten} ${nhan(v.phanKim.vuong, v.phanKim.vuong ? "dùng" : "tránh")}`), "chỉnh tọa từng 3°"), dong("Xuyên sơn 72 long", long(a.xuyen), long(b.xuyen), "xem mạch núi phía sau"), dong("Thấu địa 60 long", long(a.thau), long(b.thau), "xem khí vào tọa"),
      dong("28 tú", `tú ${a.tu.ten}`, `tú ${b.tu.ten}`, "sao chủ phương vị"), dong("Hậu thiên, Lạc thư", `${a.hauThien} ${a.lac}`, `${b.hauThien} ${b.lac}`, "Bát trạch, Huyền không"), dong("Tiên thiên", a.tienThien, b.tienThien, "đối chiếu thể và dụng"),
    ]) + '<p class="lich-note">Thứ tự vòng xếp lại cho dễ đọc, không giống hẳn một la kinh in sẵn nào. Các phái chia 72 long, 60 long và 28 tú hơi khác nhau; ở đây 28 tú chia đều theo 12 chi.</p>';
  }
  function tinHuyenKhong(bc) {
    const { ban, nien } = khongNguyen(bc), kiem = bc.s.tuyen.lech > 3;
    return `<h2>Tinh bàn vận ${bc.van}: ${esc(ban.cuc.ten)}</h2><p>${esc(ban.cuc.y)}</p>` + bang(["Hướng", "Sơn tinh", "Hướng tinh", `Năm ${bc.nam}`], B.CUNG.map((c, i) => {
      const so = K.SO_LAC[i], o = (x) => { const k = H.khiSao(x, bc.van); return `${x} ${H.SAO[x].ten} ${k.tot === null ? "" : nhan(k.tot, k.ten)}`; };
      return [`<b>${c.huong}</b>`, o(ban.sonBan[so]), o(ban.huongBan[so]), `${nien[so]} ${H.SAO[nien[so]].ten}`];
    })) + `<p class="lich-note">Số bên trái mỗi cung là sơn tinh (người), bên phải là hướng tinh (tiền của), số dưới là vận tinh.${kiem ? " Hướng này lệch giữa sơn quá 3°: có phái dùng thế quái, xem ở tab Huyền không." : ""}</p>`;
  }
  function tinSat(bc) {
    const n = K.satNam(bc.nam);
    return `<h2>Các phương kỵ năm ${bc.nam}</h2>` + bang(["Tên", "Sơn", "Hướng", "Ý nghĩa"], [...n.sat.map((s) => [`<b>${s.ten}</b>`, s.son.ten, s.son.cung.huong, hoa(s.y)]), ...n.sao.filter((o) => o.loai === "xau").map((o) => [`<b>${o.ten}</b>`, `cung ${o.cung.ten}`, o.cung.huong, o.so === 5 ? "Kỵ nhất khi động thổ, khoan đục; nên để yên" : "Chủ bệnh tật; giữ sạch, thoáng, ít động"])]) +
      `<h3>Phương tốt của năm</h3><p>${n.sao.filter((o) => o.loai === "tot").map((o) => `${o.cung.huong}: ${o.ten}`).join("; ")}.</p><p class="lich-note">Năm tính từ Lập xuân (khoảng 4/2). Kỵ ở đây là kỵ động thổ, sửa chữa lớn ở phía đó, không phải kỵ ở.</p>`;
  }
  function tinMatTroi(bc) {
    const { D, troi, trang } = troiTrang(bc), t = (n) => (n.cao < 0 ? `đang dưới chân trời ${Math.round(-n.cao)}°` : `cao ${Math.round(n.cao)}°`), ngay = Math.floor((bc.ms + 25200000) / 86400000) * 86400000 - 25200000;
    const ml = (tinh, ng) => { const m = T.mocLan(tinh, ngay, bc.noi.vi, bc.noi.kinh, ng), g = (x) => (x === null ? "không có" : gio((x - ngay) / 60000)); return `${g(m.moc)} – ${g(m.lan)}`; };
    return `<h2>Mặt trời với hướng ${esc(B.doChu(bc.h))}</h2>` + bang(["Ngày", "Giờ nắng chiếu mặt tiền", "Tổng"], K.boNgay(bc.ms).map((n) => { const k = K.nangMatTien(bc.h, n.ms, bc.noi, D), tong = k.reduce((x, [a, b]) => x + b - a, 0); return [`<b>${n.ten}</b>`, k.length ? k.map(([a, b]) => `${gio(a)}–${gio(b)}`).join(", ") : "không có nắng", tong ? `${B.soVN(tong / 60)} giờ` : "0"]; })) +
      `<dl class="lich-facts"><dt>Mặt trời</dt><dd>${B.doChu(troi.tu)} Bắc từ, ${t(troi)}; mọc, lặn ${ml(T.matTroi, T.MOC_LAN.matTroi)}</dd><dt>Mặt trăng</dt><dd>${B.doChu(trang.tu)} Bắc từ, ${t(trang)}; mọc, lặn ${ml(T.matTrang, T.MOC_LAN.matTrang)}</dd><dt>Bắc thật</dt><dd>Ở ${esc(bc.noi.ten)}, kim la bàn lệch ${B.soVN(Math.abs(D))}° về phía ${D < 0 ? "tây" : "đông"} so với Bắc thật. Gạch xanh trên đĩa là Bắc thật.</dd></dl>` +
      `<h3>Kiểm la bàn bằng mặt trời</h3><p>${troi.cao > 5 && troi.cao < 75 ? `Chĩa đỉnh máy thẳng về phía mặt trời (hoặc đặt máy sao cho bóng cây que đổ dọc thân máy). La bàn đúng thì phải chỉ khoảng <b>${B.doChu(troi.tu)}</b>. Lệch quá 5° là có sắt thép gần đó hoặc cảm biến chưa hiệu chuẩn.` : "Làm được khi có nắng và mặt trời không quá cao: tốt nhất là đầu buổi sáng hoặc cuối buổi chiều."}</p>` +
      '<p class="lich-note">Tâm đĩa là đỉnh đầu, mép đĩa là chân trời. Nắng tính theo vị trí mặt trời, chưa trừ bóng nhà, cây và mây. Không nhìn thẳng vào mặt trời.</p>';
  }
  function tinHoangTuyen(bc) {
    const k = K.kyNuoc(bc.h), ds = (x) => x.map((s) => `<b>${s.ten}</b> (${B.doChu(s.tam - 7.5)}–${B.doChu(s.tam + 7.5)}, phía ${s.cung.huong})`).join(" và ");
    return `<h2>Tọa ${k.toa.ten} hướng ${k.huong.ten}</h2><dl class="lich-facts"><dt>Hoàng tuyền</dt><dd>${k.hoangTuyen.length ? `Hướng ${k.huong.ten} kỵ sơn ${ds(k.hoangTuyen)}: tránh nước chảy, cửa, đường đâm vào ở phía đó.` : `Hướng ${k.huong.ten} là địa chi, không nằm trong khẩu quyết bốn lộ hoàng tuyền.`}</dd>` +
      `<dt>Bát sát</dt><dd>Nhà tọa cung ${k.toa.cung.ten} kỵ sơn ${ds([k.batSat])}: tránh cửa, nước và vật nhọn ở phía đó.</dd></dl><h3>Bảng đủ 8 cung</h3><p>${B.CUNG.map((c) => `${c.ten} kỵ ${K.BAT_SAT[c.ten]}`).join(", ")}.</p>` +
      '<p class="lich-note">Theo khẩu quyết truyền miệng của phái Tam hợp. Các phái hiểu “nước đến” và “nước đi” khác nhau, nên chỉ dùng để biết phía cần để ý.</p>';
  }
  function tinHangHai(bc) {
    const D = T.tuThien(bc.noi.vi, bc.noi.kinh, bc.nam), h = K.hangHai(bc.h, D);
    return `<h2>${esc(h.ten)} (${h.gio})</h2><dl class="lich-facts"><dt>Phương vị từ</dt><dd>${B.doChu(bc.h)}</dd><dt>Phương vị thật</dt><dd>${B.doChu(h.that)} ở ${esc(bc.noi.ten)}, dùng khi kẻ trên bản đồ</dd><dt>Phương vị ngược</dt><dd>${B.doChu(h.nguoc)}, để quay về chỗ cũ</dd><dt>Ly giác</dt><dd>${h.lyGiac} (vòng tròn 60-00)</dd></dl>` +
      '<p class="lich-note">Đi theo hướng này mà lệch 1° thì cứ 1 km sẽ trệch khoảng 17 m.</p>';
  }
  const tatCa = (x) => x, ketTot = (tot, ten, y, nho = "") => ({ tot, ten, y, nho });
  /* khoa(bc): đĩa chỉ vẽ lại khi chuỗi này đổi. o: các ô nhập mà mặt này cần. */
  const MAT = [
    { ma: "battrach", ten: "Bát trạch", mota: "Tám hướng tốt xấu theo tuổi và 24 sơn", o: [], ve: veBatTrach, khoa: (bc) => `${bc.tuoi?.nam}|${bc.tuoi?.gioi}|${bc.phanKim}` },
    { ma: "lakinh", ten: "La kinh cổ", mota: "Ba bàn châm, 72 long, 60 long, 28 tú", o: [], ve: veLaKinh, khoa: () => "", tin: tinLaKinh,
      ket: (bc) => { const v = K.docVong(bc.h + 180), ok = [v.phanKim.vuong, v.xuyen.dung, v.thau.dung], n = ok.filter(tatCa).length; return ketTot(n === 3 ? true : n === 0 ? false : null, `${n}/3 vòng long, phân kim dùng được`, `Tọa phân kim ${v.phanKim.ten}, xuyên sơn ${v.xuyen.ten || "ô trống"}, thấu địa ${v.thau.ten}.`); } },
    { ma: "huyenkhong", ten: "Huyền không", mota: "Sao bay của nhà theo hướng đang đo", o: ["van", "nam"], ve: veHuyenKhong, khoa: (bc) => `${bc.s.sonHuong.i}|${bc.van}|${bc.nam}`, tin: tinHuyenKhong,
      ket: (bc) => { const c = khongNguyen(bc).ban.cuc; return ketTot(c.tot, c.ten, c.y, `Nhà vận ${bc.van}, tọa ${bc.s.sonToa.ten} hướng ${bc.s.sonHuong.ten}.`); } },
    { ma: "sat", ten: "Sát năm", mota: "Thái Tuế, Tam sát, Ngũ Hoàng của năm", o: ["nam"], ve: veSat, khoa: (bc) => `${bc.nam}`, tin: tinSat,
      ket: (bc) => { const k = K.satTai(bc.h, bc.nam), ten = [...k.sat.map((s) => s.ten), ...(k.sao.loai === "xau" ? [k.sao.ten] : [])]; return ten.length ? ketTot(false, `Phạm ${ten.join(", ")}`, `Năm ${bc.nam} tránh động thổ, sửa lớn ở phía này.`) : ketTot(k.sao.loai === "tot" ? true : null, k.sao.loai === "tot" ? `${k.sao.ten} đến, không phạm sát` : `Không phạm sát, sao ${k.sao.ten}`, `Năm ${bc.nam}, phía ${k.sao.cung.huong}.`); } },
    { ma: "mattroi", ten: "Mặt trời", mota: "Đường mặt trời, giờ nắng vào nhà, kiểm la bàn", o: ["noi"], ve: veMatTroi, khoa: (bc) => `${Math.floor(bc.ms / 120000)}|${bc.noi.ten}`, tin: tinMatTroi,
      ket: (bc) => { const { D, troi } = troiTrang(bc), k = K.nangMatTien(bc.h, bc.ms, bc.noi, D); return ketTot(null, troi.cao < 0 ? "Mặt trời đã lặn" : `Mặt trời ở ${B.doChu(troi.tu)}`, k.length ? `Hôm nay nắng chiếu mặt tiền ${k.map(([a, b]) => `${gio(a)}–${gio(b)}`).join(", ")}.` : "Hôm nay nắng không chiếu thẳng vào mặt tiền."); } },
    { ma: "hoangtuyen", ten: "Hoàng tuyền", mota: "Phía cần tránh nước và cửa: hoàng tuyền, bát sát", o: [], ve: veHoangTuyen, khoa: (bc) => `${bc.s.sonHuong.i}`, tin: tinHoangTuyen,
      ket: (bc) => { const k = K.kyNuoc(bc.h); return ketTot(null, `Tránh phía ${[...new Set([...k.hoangTuyen, k.batSat].map((s) => s.ten))].join(", ")}`, `${k.hoangTuyen.length ? `Hoàng tuyền ở ${k.hoangTuyen.map((s) => s.ten).join(", ")}. ` : ""}Bát sát ở ${k.batSat.ten}.`); } },
    { ma: "hanghai", ten: "Hàng hải", mota: "32 hướng gió, ly giác, phương vị thật", o: ["noi"], ve: veHangHai, khoa: () => "", tin: tinHangHai,
      ket: (bc) => { const h = K.hangHai(bc.h, T.tuThien(bc.noi.vi, bc.noi.kinh, bc.nam)); return ketTot(null, `${h.ten} (${h.gio})`, `Phương vị thật ${B.doChu(h.that)}, ngược lại ${B.doChu(h.nguoc)}, ly giác ${h.lyGiac}.`); } },
    { ma: "toigian", ten: "Tối giản", mota: "Chữ to, chỉ có hướng và số độ", o: [], ve: veToiGian, khoa: () => "", ket: (bc) => ketTot(null, bc.s.sonHuong.cung.huong, `${B.doChu(bc.h)}, sơn ${bc.s.sonHuong.ten}.`) },
  ];
  const MAU = [["nga", "Giấy ngà"], ["den", "Đen vàng"], ["ngoc", "Ngọc bích"], ["dong", "Đồng cổ"], ["dem", "Đêm đỏ"]];

  /** Mã HTML của đĩa: mỗi lớp một hình; lớp trong đè lên lớp ngoài. Giữa các lớp có vài vành mỏng để khi nghiêng thấy bề dày. */
  function dungDia(mat, bc) {
    const lop = mat.ve(bc), bac = lop.length > 5 ? 4 : 9, z = (x) => `--z:${n1(x)}px`; // nhiều vòng thì mỗi bậc thấp lại, kẻo đĩa thành hình tháp
    return lop.map((l, i) => `${l.trong ? "" : [2, 1].map((k) => `<i class="lb-vach" style="--r:${n1(l.r / 10)}%;${z(i * bac - k * bac / 3)}"></i>`).join("")}<svg class="lb-svg lb-lop" style="${z(i * bac + (l.trong ? 6 : 0))}" viewBox="-500 -500 1000 1000">${l.trong ? "" : tron(l.r, "lb-nen")}${i ? "" : tron(493, "lb-v3")}${l.noi}</svg>`).join("");
  }

  const api = { VERSION, MAT, MAU, dungDia, timMat: (ma) => MAT.find((m) => m.ma === ma) || MAT[0] };
  root.LaBanMat = api;
  if (coNode) module.exports = api;
  if (typeof document === "undefined") return;

  const CSS = `
.lb-chon{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}
.lb-chon button,.lb-cong button{min-height:44px;padding:4px;border:1px solid var(--line);border-radius:8px;background:var(--paper-2);color:var(--ink);font-size:14px;font-weight:700;line-height:1.15}
.lb-chon button[aria-pressed=true],.lb-cong button[aria-pressed=true]{border-color:var(--accent);background:var(--accent);color:#fff}
html.toi :is(.lb-chon,.lb-cong,.bt-nhin) button[aria-pressed=true]{color:#2a1410}
.lb-cong{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}
.lb-cong>button{flex:1 1 84px}
.lb-mausac{display:flex;gap:2px}
.lb-mausac button{width:44px;min-height:44px;padding:0;border-color:transparent;background:none}
.lb-mausac button[aria-pressed=true]{background:none;border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.lb-mausac i{display:block;width:26px;height:26px;margin:auto;border:2px solid #b08a5a;border-radius:50%;background:var(--m)}
.lb-matform{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;text-align:left}
.lb-mat{overflow:clip}
.lb-matform label{flex:1 1 170px;display:grid;gap:4px;font-size:14px;font-weight:700}
.lb-ng{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:14px;font-weight:700}
.lb-ng input{flex:1;min-height:32px;accent-color:var(--accent)}
.lb-dia{--lb-nen:var(--paper);--lb-muc:var(--ink);--lb-net:#8a5a3c;--lb-nhan:var(--accent);--lb-diu:#f1e4cf;--lb-tot:#137a51;--lb-ky:#a93a25;--lb-go:#7a4a26}
html.toi .lb-dia{--lb-diu:#3a302b;--lb-net:#a98563;--lb-tot:#5fd39b;--lb-ky:#ff8a70}
.lb-dia[data-mau=den]{--lb-nen:#14100a;--lb-muc:#f6e2ae;--lb-net:#a67c2e;--lb-nhan:#ffcf5a;--lb-diu:#2a2214;--lb-tot:#6fe0a6;--lb-ky:#ff8a70;--lb-go:#2b1d0c}
.lb-dia[data-mau=ngoc]{--lb-nen:#0e3a32;--lb-muc:#eef8ef;--lb-net:#74b89f;--lb-nhan:#ffe08a;--lb-diu:#19554a;--lb-tot:#8df0bd;--lb-ky:#ffb09c;--lb-go:#123029}
.lb-dia[data-mau=dong]{--lb-nen:#e5c583;--lb-muc:#2f1804;--lb-net:#7a4714;--lb-nhan:#7d1408;--lb-diu:#d3ab60;--lb-tot:#0b5a38;--lb-ky:#8d1c10;--lb-go:#5a3212}
.lb-dia[data-mau=dem]{--lb-nen:#0b0000;--lb-muc:#ff6a58;--lb-net:#9c2a20;--lb-nhan:#ff8f7e;--lb-diu:#250503;--lb-tot:#ff8f7e;--lb-ky:#ff6a58;--lb-go:#1a0402}
.lb-dia[data-mau=dem] :is(.lb-h1,.lb-h2,.lb-h3,.lb-h4){fill:#8e2418}
.lb-dia[data-mau=dem] :is(.lb-h5,.lb-h6,.lb-h7,.lb-h8){fill:#2b0805;stroke:#9c2a20;stroke-width:2}
.lb-dia[data-mau=dem] :is(.lb-bac,.lb-moc){fill:#ff4a36}
.lb-svg .lb-chu{font-weight:500}
.lb-svg .lb-dam{font-weight:800}
.lb-svg .lb-c0{font-size:15.5px}.lb-svg .lb-c1{font-size:19px}.lb-svg .lb-c2{font-size:22px}.lb-svg .lb-c3{font-size:25px}.lb-svg .lb-c4{font-size:28px}.lb-svg .lb-c5{font-size:38px}.lb-svg .lb-c8{font-size:76px}
.lb-svg .lb-mo{opacity:.72}
.lb-svg .lb-dung{fill:var(--lb-nhan);font-weight:700}
.lb-nendung{fill:var(--lb-diu)}
.lb-svg :is(.lb-chuxau){fill:var(--lb-ky)}
.lb-chot{fill:#f2d37c;stroke:#5a3a12;stroke-width:1.5}
.lb-bong{fill:#000;opacity:.24}
.lb-svg .lb-tinh{font-size:58px;font-weight:800}
.lb-svg .lb-vantinh{font-size:36px;font-weight:700}
.lb-svg .lb-trang,.lb-svg .lb-nhansat{fill:#fff}
.lb-svg .lb-niem{font-size:20px;font-weight:600}
.lb-svg .lb-nhansat{font-size:21px;font-weight:800}
.lb-svg .lb-dntoi{fill:var(--lb-muc)}
.lb-svg text.lb-tot{fill:var(--lb-tot)}.lb-svg text.lb-xau2{fill:var(--lb-ky)}
.lb-vien{stroke:var(--lb-nhan);stroke-width:5}
.lb-odang{fill:var(--lb-diu)}
.lb-s1{fill:#a93a25}.lb-s2{fill:#b45f0b}.lb-s3{fill:#6b3fa0}
.lb-nua{opacity:.38}
.lb-noisat,.lb-noituyen{fill:none;stroke:#6b3fa0;stroke-width:5;stroke-dasharray:12 9}
.lb-noituyen{stroke:#a93a25}
.lb-dia:is([data-mau=den],[data-mau=ngoc],[data-mau=dem]) .lb-noisat{stroke:#b996ea}
.lb-dut{stroke-dasharray:5 8;opacity:.6}
.lb-dnay,.lb-dha,.lb-dphan,.lb-ddong{fill:none;stroke:#e08a00;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}
.lb-dha,.lb-dphan,.lb-ddong{stroke-width:4;stroke:#c8402a;stroke-dasharray:14 9}
.lb-dphan{stroke:#2f8f5b}.lb-ddong{stroke:#3b76c4}
.lb-gionut{fill:var(--lb-nen);stroke:#e08a00;stroke-width:4}
.lb-svg .lb-gio{font-size:23px;font-weight:700}
.lb-troitron{fill:#ffb300;stroke:#a35a00;stroke-width:3}.lb-troitronq{fill:#ffcf5a;opacity:.4}
.lb-trangtron{fill:#f4f1e4;stroke:#6a6f86;stroke-width:3}.lb-trangtronq{fill:#c8cfe8;opacity:.35}
.lb-batthat{fill:none;stroke:#1f7ae0;stroke-width:8}
.lb-g1.lb-sang,.lb-g2.lb-sang,.lb-g3.lb-sang{fill:var(--lb-diu);stroke:var(--lb-net);stroke-width:1.5}
.lb-g1.lb-toi{fill:var(--lb-nhan)}.lb-g2.lb-toi{fill:var(--lb-net)}.lb-g3.lb-toi{fill:var(--lb-muc);opacity:.55}
.lb-ban{position:absolute;inset:0}
.lb-xoay{position:absolute;inset:0}
.lb-vach,.lb-de{display:none}
.lb-3d .lb-dia{perspective:1150px;aspect-ratio:1.16}
.lb-3d .lb-ban{inset:auto;left:5%;top:-9%;width:90%;aspect-ratio:1;transform:rotateX(var(--lb-ng,48deg));transform-style:preserve-3d;transition:transform .35s}
.lb-3d .lb-xoay{transform-style:preserve-3d}
.lb-3d .lb-lop{transform:translateZ(var(--z))}
.lb-3d .lb-yen{transform:translateZ(7px)}
.lb-3d .lb-yen :is(.lb-bot,.lb-vongbot){display:none}
.lb-3d .lb-vach{display:block;position:absolute;left:calc(50% - var(--r));top:calc(50% - var(--r));width:calc(var(--r)*2);height:calc(var(--r)*2);border-radius:50%;background:var(--lb-go);transform:translateZ(var(--z))}
.lb-3d .lb-de{display:block;position:absolute;inset:-3%;border-radius:5%;background:linear-gradient(135deg,#9a6334,#5c3516 55%,#3d210b);box-shadow:inset 0 0 0 6px rgba(255,214,140,.28),0 30px 50px rgba(0,0,0,.45);transform:translateZ(-16px)}
.lb-3d .lb-moctoa,.lb-3d .lb-moc{filter:drop-shadow(0 3px 2px rgba(0,0,0,.4))}
.lb-dia.lb-lup{overflow:hidden;border:2px solid var(--line);border-radius:12px;background:var(--paper-2)}
.lb-lup .lb-ban{inset:auto;left:-80%;top:3%;width:260%;height:260%}
.lb-mat.lb-toan{position:fixed;inset:0;z-index:60;margin:0;border-radius:0;overflow:auto;overscroll-behavior:contain;background:var(--paper);padding:max(12px,env(safe-area-inset-top)) 10px max(12px,env(safe-area-inset-bottom))}
.lb-toan .lb-dia{width:min(94vw,calc(100dvh - 290px));min-width:min(94vw,280px)}
.lb-toan .lb-nut button:not(#lbKhoa),.lb-toan :is(#lbMoTa,.lb-mausac,.lb-ng){display:none}
.lb-toan .lb-chon{display:flex;overflow-x:auto;overscroll-behavior:contain;padding-bottom:4px}
.lb-toan .lb-chon button{flex:0 0 auto;padding:4px 12px}
.lb-toan .lb-ket{min-height:0}
body.lb-khoacuon{overflow:hidden}
.lb-dia:focus-visible{outline:3px solid #1d4ed8;outline-offset:3px;border-radius:12px}
@media (prefers-reduced-motion:reduce){.lb-3d .lb-ban{transition:none}}
@media print{.lb-chon,.lb-cong,.lb-matform,.lb-ng,.lb-vach,.lb-de{display:none!important}.lb-ban,.lb-lop,.lb-yen{transform:none!important}.lb-mat .lb-dia{aspect-ratio:1!important;perspective:none!important}.lb-mat .lb-ban{inset:0!important;width:100%!important;height:100%!important}}`;
  const kieu = document.createElement("style"); kieu.textContent = CSS; document.head.append(kieu);
})(typeof window !== "undefined" ? window : globalThis);
