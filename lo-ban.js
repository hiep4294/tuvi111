/* Thước Lỗ Ban: tra một kích thước rơi vào cung tốt hay xấu, và gợi ý số đẹp gần nhất.
 * Theo loại thước dây Lỗ Ban ba hàng bán phổ biến ở Việt Nam:
 *   52,2 cm: khoảng thông thủy (lọt lòng cửa, cửa sổ, ô thoáng), 8 cung.
 *   42,9 cm: khối đặc dương trạch (bếp, bệ, bậc, khối xây), 8 cung.
 *   38,8 cm: âm phần, đồ thờ (bàn thờ, tủ thờ, mộ), 10 cung.
 * Đối chiếu tên cung với wiki.batdongsan.com.vn; vài thước ghi Kiếp là Nạn, Bản là Mạng. Có trang chỉ dùng một bộ 8 cung cho cả ba thước;
 * ở đây theo thước in. Đây là tục lệ dân gian, chỉ để tham khảo. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const THUOC = {
    "522": { ten: "52,2 cm", dai: 522, dung: "Khoảng thông thủy: lọt lòng cửa đi, cửa sổ, ô thoáng, giếng trời",
      cung: [["Quý nhân", 1, "Có người giúp, làm ăn thuận"], ["Hiểm họa", 0, "Dễ gặp rủi ro, hao tổn"], ["Thiên tai", 0, "Dễ gặp chuyện bất ngờ, ốm đau"], ["Thiên tài", 1, "Có lộc, may mắn về tiền"],
        ["Nhân lộc", 1, "Gia đạo yên, có của"], ["Cô độc", 0, "Ly tán, ít người lui tới"], ["Thiên tặc", 0, "Dễ mất của, kiện tụng"], ["Tể tướng", 1, "Hanh thông, con cái hiếu thảo"]] },
    "429": { ten: "42,9 cm", dai: 429, dung: "Khối đặc dương trạch: bếp, bệ, bậc, khối xây, giường, tủ",
      cung: [["Tài", 1, "Tiền vào, có của để dành"], ["Bệnh", 0, "Hay đau ốm"], ["Ly", 0, "Chia lìa"], ["Nghĩa", 1, "Nhà hòa thuận, có thêm người"],
        ["Quan", 1, "Thuận đường công danh"], ["Kiếp", 0, "Dễ bị cướp, mất mát (có thước ghi Nạn)"], ["Hại", 0, "Dễ gặp tai họa, thị phi"], ["Bản", 1, "Gốc vững, hưng vượng (có thước ghi Mạng)"]] },
    "388": { ten: "38,8 cm", dai: 388, dung: "Âm phần, đồ thờ: bàn thờ, tủ thờ, mộ phần",
      cung: [["Đinh", 1, "Thêm người, con cháu"], ["Hại", 0, "Tai họa"], ["Vượng", 1, "Hưng vượng"], ["Khổ", 0, "Vất vả"], ["Nghĩa", 1, "Hiếu nghĩa"],
        ["Quan", 1, "Công danh"], ["Tử", 0, "Tang tóc"], ["Hưng", 1, "Phát đạt"], ["Thất", 0, "Mất mát"], ["Tài", 1, "Tiền của"]] },
  };
  /** Tra kích thước `mm` (milimét) trên thước `loai` ("522", "429", "388"). */
  function tra(loai, mm) {
    const t = THUOC[loai], x = Number(mm);
    if (!t || !(x >= 0)) return null;
    const n = t.cung.length, buoc = t.dai / n, viTri = x % t.dai, i = Math.min(n - 1, Math.floor(viTri / buoc));
    const [ten, tot, y] = t.cung[i];
    return { loai, mm: x, cung: ten, tot: Boolean(tot), y, thu: i + 1, tuMm: Math.floor(x / t.dai) * t.dai + i * buoc, denMm: Math.floor(x / t.dai) * t.dai + (i + 1) * buoc, chuKy: Math.floor(x / t.dai) };
  }
  /** Số đẹp gần nhất (lấy giữa cung tốt), một số nhỏ hơn và một số lớn hơn, làm tròn tới mm. */
  function ganNhat(loai, mm) {
    const t = THUOC[loai], x = Number(mm);
    if (!t || !(x >= 0)) return null;
    const buoc = t.dai / t.cung.length, ds = [];
    for (let k = Math.max(0, Math.floor(x / t.dai) - 1); k <= Math.floor(x / t.dai) + 1; k++)
      t.cung.forEach(([, tot], i) => { if (tot) ds.push(Math.round(k * t.dai + (i + 0.5) * buoc)); });
    const nho = ds.filter((v) => v <= x).pop() ?? null, lon = ds.find((v) => v >= x) ?? null;
    return { nho, lon };
  }
  const api = { VERSION, THUOC, tra, ganNhat };
  root.LoBan = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  const $ = (id) => document.getElementById(id);
  const so = (mm) => `${String(Math.round(mm) / 10).replace(".", ",")} cm`;
  function ve() {
    const o = $("lbanKq"), mm = Math.round(Number(String($("lbanSo").value).replace(",", ".")) * 10);
    if (!o) return;
    if (!(mm > 0)) { o.innerHTML = '<p class="lich-note">Nhập kích thước bằng xăng-ti-mét, ví dụ 81 hoặc 127,5.</p>'; return; }
    o.innerHTML = ["522", "429", "388"].map((k) => {
      const r = tra(k, mm), g = ganNhat(k, mm), t = THUOC[k];
      const goi = r.tot ? "" : ` Số đẹp gần nhất: ${[g.nho, g.lon].filter((v) => v != null && v !== mm).map(so).join(" hoặc ")}.`;
      return `<div class="lban-o ${r.tot ? "tot" : "xau"}"><b>Thước ${t.ten}</b> <small>${t.dung}</small><p>${so(mm)} rơi vào cung <strong>${r.cung}</strong> (${r.tot ? "tốt" : "xấu"}): ${r.y}. Cung này từ ${so(r.tuMm)} đến ${so(r.denMm)}.${goi}</p></div>`;
    }).join("");
  }
  function init() {
    const f = $("lbanForm");
    if (!f || f.dataset.daGan) return;
    f.dataset.daGan = "1";
    f.addEventListener("submit", (e) => { e.preventDefault(); ve(); });
    $("lbanSo").addEventListener("input", ve);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(typeof window !== "undefined" ? window : globalThis);
