/* Hai lời nhắc nhỏ: đã lâu chưa sao lưu dữ liệu chỉ nằm trên máy, và trang vừa có bản mới.
 * Không gửi gì đi đâu; chỉ ghi hai mốc thời gian vào localStorage. */
(function (root) {
  "use strict";
  const KHOA_CHUA = "tuvi-chua-sao-luu", KHOA_LUC = "tuvi-sao-luu-luc", SO_NGAY = 30, NGAY = 86400000;
  const DU_LIEU = ["tuvi111.giaPha.v1", "tuvi-so-la-so"]; // dữ liệu tự tay nhập, mất là không lấy lại được

  const doc = (kho, k) => { try { return kho.getItem(k); } catch (_) { return null; } };
  const ghi = (kho, k, v) => { try { if (v == null) kho.removeItem(k); else kho.setItem(k, String(v)); } catch (_) { /* bỏ qua */ } };
  const coDuLieu = (kho) => DU_LIEU.some((k) => { try { return JSON.parse(kho.getItem(k) || "[]").length > 0; } catch (_) { return false; } });

  /** Ghi mốc của lần thay đổi đầu tiên kể từ lần sao lưu gần nhất. */
  function danhDau(kho, luc = Date.now()) { if (!Number(doc(kho, KHOA_CHUA))) ghi(kho, KHOA_CHUA, luc); }
  function xongSaoLuu(kho, luc = Date.now()) { ghi(kho, KHOA_LUC, luc); ghi(kho, KHOA_CHUA, null); }
  /** Số ngày dữ liệu mới chưa được sao lưu; 0 nếu chưa tới lúc nhắc. */
  function canNhac(kho, luc = Date.now()) {
    if (!coDuLieu(kho)) return 0;
    const tu = Number(doc(kho, KHOA_CHUA));
    if (!tu) { if (!doc(kho, KHOA_LUC)) danhDau(kho, luc); return 0; } // dữ liệu có từ trước bản này: bắt đầu đếm từ hôm nay
    const n = Math.floor((luc - tu) / NGAY);
    return n >= SO_NGAY ? n : 0;
  }

  /** Trang đang mở có cũ hơn bản vừa cài không, xét theo tên bộ nhớ đệm mà service worker mới giữ lại. */
  function laBanCu(ban, tenCache) {
    const co = tenCache.filter((t) => t.startsWith("tuvi-battu-web-"));
    return Boolean(ban && co.length && !co.includes(ban));
  }

  const api = { laBanCu, KHOA_CHUA, KHOA_LUC, SO_NGAY, danhDau, xongSaoLuu, canNhac };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  const kho = () => { try { return root.localStorage; } catch (_) { return null; } };
  let daXin = false;
  root.NhacSaoLuu = Object.freeze({
    ...api,
    // Gọi sau khi lưu gia phả hoặc sổ lá số: xin trình duyệt đừng tự dọn dữ liệu của trang.
    daGhi() {
      const k = kho();
      if (k) danhDau(k);
      if (!daXin) { daXin = true; try { root.navigator.storage?.persist?.()?.catch?.(() => {}); } catch (_) { /* bỏ qua */ } }
    },
    daSaoLuu() { const k = kho(); if (k) xongSaoLuu(k); document.getElementById("nhacSaoLuu")?.remove(); },
  });

  function dong(id, chu, nut) {
    const cho = document.querySelector("nav.tabs");
    if (!cho || document.getElementById(id)) return;
    const p = document.createElement("p");
    p.id = id; p.className = "update-notice card"; p.setAttribute("role", "status");
    const s = document.createElement("span");
    s.textContent = chu;
    p.append(s, ...nut.map(([ten, lam]) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = ten; b.addEventListener("click", () => lam(p));
      return b;
    }));
    cho.before(p);
  }

  function khoiDong() {
    const k = kho(), n = k ? canNhac(k) : 0;
    if (n) dong("nhacSaoLuu", `Gia phả, sổ lá số chỉ nằm trong trình duyệt này và đã ${n} ngày có thay đổi chưa sao lưu.`, [
      ["Sao lưu", () => root.TabLazy?.mo?.("json")],
      ["Để sau", (p) => { ghi(k, KHOA_CHUA, Date.now()); p.remove(); }],
    ]);
    // Trang đang chạy bản cũ mà bản mới vừa cài xong. Lần cài đầu tiên thì không có gì để báo.
    const sw = root.navigator.serviceWorker;
    if (sw?.controller) sw.addEventListener("controllerchange", async () => {
      const ban = document.querySelector("[data-ban]")?.dataset.ban;
      let ten = [];
      try { ten = await root.caches.keys(); } catch (_) { /* bỏ qua */ }
      if (!laBanCu(ban, ten)) return;
      dong("nhacBanMoi", "Trang vừa có bản mới. Tải lại để dùng; thông tin đang gõ dở sẽ mất.", [["Tải lại", () => root.location.reload()], ["Để sau", (p) => p.remove()]]);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", khoiDong); else khoiDong();
})(typeof window !== "undefined" ? window : globalThis);
