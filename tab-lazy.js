/* Tải mô-đun của từng tab khi người dùng mở tab đó (hoặc mở đường link #xam=, #vankhan=),
   để trang đầu vào nhanh hơn. Sau khi trang tải xong và máy rảnh, các mô-đun còn lại được nạp nền,
   nên mở tab về sau vẫn tức thì. Khi đổi phiên bản một mô-đun dưới đây, sửa luôn số ?v= ở đây. */
(function (root) {
  "use strict";
  const NHOM = {
    kinhdich: ["kinh-dich.js?v=1.1.0"],
    xinxam: ["giai-xam.js?v=1.7.0"],
    vankhan: ["van-khan.js?v=1.11.0"],
  };
  const THEO_HASH = [[/^#xam=/, "xinxam"], [/^#vankhan=/, "vankhan"]];
  const dangTai = {};

  function napScript(src) {
    return new Promise((xong, loi) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => xong();
      s.onerror = () => loi(new Error("Không tải được " + src));
      document.head.appendChild(s);
    });
  }
  function tai(tab) {
    const ds = NHOM[tab];
    if (!ds) return Promise.resolve(false);
    if (!dangTai[tab]) {
      dangTai[tab] = ds.reduce((p, src) => p.then(() => napScript(src)), Promise.resolve()).then(() => true, (e) => { delete dangTai[tab]; throw e; });
    }
    return dangTai[tab];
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

  const api = { NHOM, tai, tabTheoHash };
  root.TabLazy = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);
