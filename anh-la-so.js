/* Lưu lá số thành ảnh PNG: vẽ lại 12 cung và phần giữa bằng canvas ngay trên máy, không gửi đi đâu.
 * Có thể bỏ họ tên và ngày giờ sinh khỏi ảnh trước khi chia sẻ. */
(function (root) {
  "use strict";
  const VERSION = "1.0.1";
  const RONG = 1640, LE = 20, COT = (RONG - 2 * LE) / 4, DEM = 12;
  const O = { 6: [0, 0], 7: [0, 1], 8: [0, 2], 9: [0, 3], 5: [1, 0], 10: [1, 3], 4: [2, 0], 11: [2, 3], 3: [3, 0], 2: [3, 1], 1: [3, 2], 12: [3, 3] };
  const CHU = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const MAU = { nen: "#fffdf7", vien: "#5e5048", ten: "#7a3026", chu: "#2b211d", mo: "#746760", tot: "#166534", xau: "#b91c1c" };
  const nhom = (p, n) => p.stars.filter((s) => s.nature === n);
  const luu = (p, n) => (p.annual_stars || []).filter((s) => s.nature === n);
  const D_CHINH = 34, D_SAO = 26, D_LUU = 24;

  function caoCung(p) {
    const sao = Math.max(nhom(p, "good").length, nhom(p, "bad").length), l = Math.max(luu(p, "good").length, luu(p, "bad").length);
    return 50 + Math.max(1, nhom(p, "main").length) * D_CHINH + 34 + sao * D_SAO + (l ? 34 + l * D_LUU : 0) + (p.has_tuan || p.has_triet ? 38 : 0) + 46;
  }
  // Chiều cao từng hàng theo cung nhiều sao nhất trong hàng; hai hàng giữa còn phải đủ chỗ cho phần thông tin.
  function boCuc(chart, soDong) {
    const hang = [0, 0, 0, 0];
    for (const p of chart.palaces) { const [h] = O[p.branch_id]; hang[h] = Math.max(hang[h], caoCung(p), 280); }
    const thieu = 120 + soDong * 38 - (hang[1] + hang[2]);
    if (thieu > 0) { hang[1] += thieu / 2; hang[2] += thieu / 2; }
    const tren = [LE]; for (const h of hang) tren.push(tren.at(-1) + h);
    return { hang, tren, cao: Math.ceil(tren.at(-1) + 56) };
  }

  function dongGiua(chart, an) {
    const h = chart.heaven, M = root.LaSoMoRong?.moRong?.(chart);
    return [
      an ? null : ["Họ tên", h.name || "—"], an ? null : ["Dương lịch", h.input_time], an ? null : ["Âm lịch", h.lunar_date || h.chart_lunar_date],
      an ? null : ["Tứ trụ", `${h.year_can_chi} · ${h.month_can_chi} · ${h.day_can_chi} · ${h.hour_can_chi}`],
      an ? ["Năm sinh", h.year_can_chi] : null, an ? ["Giới tính", h.gender] : null,
      ["Âm dương", h.am_duong_menh], ["Bản mệnh", M?.napAm?.ten || h.ban_menh], ["Cục", `${h.cuc} — ${h.menh_cuc_relation}`],
      ["Thân cư", h.than_cu || h.than_palace || "—"], ["Chủ Mệnh / Thân", `${h.menh_chu} / ${h.than_chu}`], ["Chiều đại hạn", h.major_limit_direction || "—"],
      ["Lưu niên", `${h.annual_year} — ${h.annual_year_can_chi}`], M?.laiNhan ? ["Lai nhân cung", `${M.laiNhan.cung} (${M.laiNhan.canChi})`] : null, M && !an ? ["Cân lượng", M.canLuong.text] : null,
    ].filter(Boolean);
  }

  function ve(chart, { an = false, canvas = document.createElement("canvas") } = {}) {
    const dong = dongGiua(chart, an), { hang, tren, cao } = boCuc(chart, dong.length), can = root.LaSoMoRong?.canCung?.(chart);
    canvas.width = RONG; canvas.height = cao;
    const c = canvas.getContext("2d");
    const chu = (t, x, y, { co = 20, dam = 700, mau = MAU.chu, canh = "left", toiDa } = {}) => { c.font = `${dam} ${co}px ${CHU}`; c.fillStyle = mau; c.textAlign = canh; c.fillText(String(t), x, y, toiDa); };
    const sao = (s, x, y, co, canh, toiDa) => chu(`${s.saoTen}${s.saoDacTinh ? ` (${s.saoDacTinh})` : ""}`, x, y, { co, mau: s.element_color || MAU.chu, canh, toiDa });
    const nhan = (t, x, y, mau) => { c.font = `800 17px ${CHU}`; const w = c.measureText(t).width + 16; c.fillStyle = mau; c.fillRect(x, y - 20, w, 27); c.fillStyle = "#fff"; c.textAlign = "left"; c.fillText(t, x + 8, y); return w; };
    c.fillStyle = "#eee7dc"; c.fillRect(0, 0, RONG, cao);
    c.textBaseline = "alphabetic"; c.lineWidth = 3; c.strokeStyle = MAU.vien;

    for (const p of chart.palaces) {
      const [h, k] = O[p.branch_id], x = LE + k * COT, y = tren[h], day = y + hang[h], trai = x + DEM, phai = x + COT - DEM, giua = x + COT / 2, nua = COT / 2 - DEM - 6;
      c.fillStyle = MAU.nen; c.fillRect(x, y, COT, hang[h]); c.strokeRect(x, y, COT, hang[h]);
      chu(`${can?.[p.branch_id] ? `${can[p.branch_id]} ` : ""}${p.branch_name}`, trai, y + 32, { co: 19 });
      chu(p.major_limit, phai, y + 32, { co: 19, canh: "right" });
      chu(`${String(p.palace_name).toUpperCase()}${p.is_body ? " · THÂN" : ""}`, giua, y + 32, { co: 21, dam: 900, mau: MAU.ten, canh: "center", toiDa: COT - 190 });
      let d = y + 50;
      c.fillStyle = "#e2d5c4"; c.fillRect(trai, y + 43, COT - 2 * DEM, 1.5);
      const chinh = nhom(p, "main");
      for (const s of chinh) { d += D_CHINH; sao(s, giua, d - 6, 25, "center", COT - 40); }
      if (!chinh.length) d += D_CHINH;
      d += 30;
      const [tot, xau] = [nhom(p, "good"), nhom(p, "bad")];
      tot.forEach((s, i) => sao(s, trai, d + i * D_SAO, 19, "left", nua)); xau.forEach((s, i) => sao(s, phai, d + i * D_SAO, 19, "right", nua));
      d += Math.max(tot.length, xau.length) * D_SAO;
      const [lt, lx] = [luu(p, "good"), luu(p, "bad")];
      if (lt.length || lx.length) {
        c.fillStyle = "#d9c9b3"; c.fillRect(trai, d - 12, COT - 2 * DEM, 1.5);
        chu(`LƯU NIÊN ${chart.annual?.year ?? ""}`, trai, d + 8, { co: 15, dam: 900, mau: "#8b5b2e" }); d += 34;
        lt.forEach((s, i) => sao(s, trai, d + i * D_LUU, 18, "left", nua)); lx.forEach((s, i) => sao(s, phai, d + i * D_LUU, 18, "right", nua));
      }
      let nx = trai; if (p.has_tuan) nx += nhan("TUẦN", nx, day - 50, "#111") + 8; if (p.has_triet) nhan("TRIỆT", nx, day - 50, "#7f1d1d");
      c.fillStyle = "#e2d5c4"; c.fillRect(trai, day - 38, COT - 2 * DEM, 1.5);
      const ts = p.stars.find((s) => s.nature === "trang_sinh");
      chu(`Tiểu hạn ${p.minor_limit}`, trai, day - 14, { co: 17, mau: MAU.mo }); chu(ts?.saoTen || "—", phai, day - 14, { co: 17, canh: "right" });
    }

    const x = LE + COT, y = tren[1], w = COT * 2, h = hang[1] + hang[2];
    c.fillStyle = "#f8efde"; c.fillRect(x, y, w, h); c.strokeRect(x, y, w, h);
    let d = y + Math.max(70, (h - 60 - dong.length * 38) / 2 + 30);
    chu("LÁ SỐ TỬ VI", x + w / 2, d, { co: 34, dam: 900, mau: MAU.ten, canh: "center" }); d += 56;
    for (const [ten, gia] of dong) { chu(ten, x + 50, d, { co: 21, dam: 800 }); chu(gia, x + 250, d, { co: 21, dam: 500, toiDa: w - 290 }); d += 38; }
    chu("Màu chữ theo ngũ hành của sao · M miếu, V vượng, Đ đắc, B bình hòa, H hãm · Chỉ để tham khảo", RONG / 2, cao - 20, { co: 17, dam: 500, mau: MAU.mo, canh: "center" });
    return canvas;
  }

  const api = { VERSION, caoCung, boCuc, dongGiua, ve };
  root.AnhLaSo = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  /* ---------- Hộp xem trước, chia sẻ, tải về ---------- */
  let hop = null, url = "", tep = null, lan = 0;
  const $ = (id) => document.getElementById(id);
  const chia = () => { try { return Boolean(tep && root.navigator.share && root.navigator.canShare?.({ files: [tep] })); } catch (_) { return false; } };
  function taoHop() {
    hop = document.createElement("dialog");
    hop.className = "hop-cung hop-anh"; hop.setAttribute("aria-labelledby", "hopAnhTen");
    hop.innerHTML = `<div class="hop-dau"><h2 id="hopAnhTen">Ảnh lá số</h2><button type="button" class="hop-dong" aria-label="Đóng">×</button></div>
      <div class="hop-than"><label class="lich-check"><input id="anhAn" type="checkbox"> Bỏ họ tên, ngày giờ sinh khỏi ảnh</label><img id="anhXem" alt="Ảnh lá số xem trước"><p class="field-hint" id="anhGoiY"></p></div>
      <div class="hop-nut hop-nut-2"><button type="button" id="anhChia" hidden>Chia sẻ</button><a id="anhTai" role="button">Tải ảnh về</a></div>`;
    document.body.append(hop);
    hop.addEventListener("click", (e) => { if (e.target === hop || e.target.closest(".hop-dong")) hop.close(); });
    $("anhAn").addEventListener("change", tao);
    $("anhChia").addEventListener("click", () => { root.navigator.share({ files: [tep], title: "Lá số Tử Vi" }).catch(() => {}); });
  }
  async function tao() {
    const chart = root.TuviHopHonHost?.chart?.();
    if (!chart) return;
    // Trong lúc vẽ lại, gỡ ảnh cũ khỏi hai nút: vừa tích "Bỏ họ tên" mà bấm ngay thì không được gửi nhầm ảnh còn tên.
    const toi = ++lan; tep = null; $("anhChia").hidden = true; $("anhTai").removeAttribute("href");
    const an = $("anhAn").checked, anh = await new Promise((xong) => ve(chart, { an }).toBlob(xong, "image/png"));
    if (toi !== lan) return; // đã có lần vẽ mới hơn
    if (!anh) { $("anhGoiY").textContent = "Trình duyệt này không tạo được ảnh. Hãy dùng nút In / Lưu PDF."; return; }
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(anh); tep = new File([anh], "la-so-tu-vi.png", { type: "image/png" });
    $("anhXem").src = url;
    Object.assign($("anhTai"), { href: url, download: "la-so-tu-vi.png" });
    $("anhChia").hidden = !chia();
    $("anhGoiY").textContent = an ? "Ảnh vẫn ghi năm sinh theo can chi và vị trí các sao." : "Ảnh có họ tên và ngày giờ sinh. Tích ô phía trên nếu định gửi cho người khác.";
  }
  function mo() { if (!root.TuviHopHonHost?.chart?.()) return; if (!hop) taoHop(); hop.showModal(); tao(); }
  const init = () => $("anhButton")?.addEventListener("click", mo);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(typeof window !== "undefined" ? window : globalThis);
