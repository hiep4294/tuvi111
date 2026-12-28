/* Tải mô-đun của từng tab khi người dùng mở tab đó (hoặc mở đường link #xam=, #vankhan=),
   để trang đầu vào nhanh hơn. Sau khi trang tải xong và máy rảnh, các mô-đun còn lại được nạp nền,
   nên mở tab về sau vẫn tức thì. Khi đổi phiên bản một mô-đun dưới đây, sửa luôn số ?v= ở đây.
   gia-pha.js không nằm ở đây: thẻ "Hôm nay", lịch tháng và ô chọn người trong lich-ui.js dùng nó ngay khi mở trang. */
(function (root) {
  "use strict";
  const VAN_HAN = "van-han.js?v=1.45.0";
  const TIEN_ICH_3 = ["huyen-khong.js?v=1.2.0", "than-so-hoc.js?v=1.45.0", "tien-ich-3-ui.js?v=1.36.0"];
  // Mỗi nhóm nạp lần lượt từ trái sang phải: phần tính toán trước, giao diện sau.
  const NHOM = {
    tracuu: ["tra-sao.js?v=1.0.0"],
    giosinh: ["gio-sinh.js?v=1.2.0"],
    json: ["sao-luu.js?v=1.45.0"],
    laban: [VAN_HAN, "la-ban.js?v=1.0.0", "la-ban-ui.js?v=1.0.0", "lo-ban.js?v=1.0.0"], // nạp âm, ngũ hành lấy của van-han.js
    kinhdich: ["kinh-dich-hao.js?v=1.0.0", "kinh-dich-thoan.js?v=1.0.0", "kinh-dich-tuong.js?v=1.5.0", "kinh-dich.js?v=1.10.0"],
    xinxam: ["giai-xam.js?v=1.16.0"],
    vankhan: [VAN_HAN, "van-khan.js?v=1.45.0", "hat-van.js?v=1.0.0"], // bài cúng sao giải hạn cần bảng sao của van-han.js
    vanhan: [VAN_HAN, "van-han-ui.js?v=1.45.0"],
    tuoihop: [VAN_HAN, "van-han-ui.js?v=1.45.0", "hop-hon.js?v=1.36.0"],
    huyenkhong: TIEN_ICH_3,
    thanso: TIEN_ICH_3,
  };
  const THEO_HASH = [[/^#xam=/, "xinxam"], [/^#vankhan=/, "vankhan"], [/^#laban$/, "laban"]];
  const dangTai = {}, daNap = {};

  // Mô-đun dùng chung nhiều tab chỉ gắn thẻ <script> một lần; tải lỗi thì lần mở sau được thử lại.
  function napScript(src) {
    if (!daNap[src]) {
      daNap[src] = new Promise((xong, loi) => {
        const s = document.createElement("script");
        s.src = src;
        s.onload = () => xong();
        s.onerror = () => { delete daNap[src]; loi(new Error("Không tải được " + src)); };
        document.head.appendChild(s);
      });
    }
    return daNap[src];
  }
  function tai(tab) {
    const ds = NHOM[tab];
    if (!ds) return Promise.resolve(false);
    if (!dangTai[tab]) {
      dangTai[tab] = ds.reduce((p, src) => p.then(() => napScript(src)), Promise.resolve()).then(() => true, (e) => { delete dangTai[tab]; throw e; });
    }
    return dangTai[tab];
  }
  /** Chuyển sang một tab từ nút ở tab khác; xong khi mô-đun của tab đó đã nạp. */
  function mo(tab) {
    const nut = document.querySelector(`.tab-button[data-tab="${tab}"]`), khung = document.getElementById("tab-" + tab);
    if (nut) nut.click();
    if (khung) khung.scrollIntoView({ block: "start" });
    return tai(tab);
  }
  function tabTheoHash(hash) {
    for (const [re, tab] of THEO_HASH) if (re.test(String(hash || ""))) return tab;
    return null;
  }

  if (typeof document !== "undefined") {
    document.addEventListener("click", (e) => {
      const nut = e.target && e.target.closest ? e.target.closest(".tab-button[data-tab]") : null;
      if (nut) tai(nut.dataset.tab).catch(() => {});
    }, true);
    const moHash = () => { const t = tabTheoHash(location.hash); if (t) tai(t).catch(() => {}); };
    moHash();
    addEventListener("hashchange", moHash);
    const ranh = root.requestIdleCallback || ((f) => setTimeout(f, 2500));
    const napNen = () => ranh(() => Object.keys(NHOM).forEach((t) => tai(t).catch(() => {})));
    if (document.readyState === "complete") napNen();
    else addEventListener("load", napNen, { once: true });
  }

  const api = { NHOM, tai, mo, tabTheoHash };
  root.TabLazy = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);
