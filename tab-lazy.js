/* Tải mô-đun của từng tab khi người dùng mở tab đó (hoặc mở đường link #xam=, #vankhan=, #ditich=),
   để trang đầu vào nhanh hơn. Sau khi trang tải xong và máy rảnh, các mô-đun còn lại được nạp nền,
   nên mở tab về sau vẫn tức thì. Khi đổi phiên bản một mô-đun dưới đây, sửa luôn số ?v= ở đây.
   gia-pha.js không nằm ở đây: thẻ "Hôm nay", lịch tháng và ô chọn người trong lich-ui.js dùng nó ngay khi mở trang. */
(function (root) {
  "use strict";
  const VAN_HAN = "van-han.js?v=1.0.133593874";
  const DU_LIEU_CO = "dinh-den-chua-co.js?v=1.0.94963783";
  const VAN_TE_CO = "van-te-co.js?v=1.0.253392592";
  const DU_LIEU_MO_RONG = "dinh-den-chua-mo-rong.js?v=1.0.90580993";
  // Di tích lấy từ các danh sách di tích, tách theo miền để mỗi lần thêm chỉ một tệp phải tải lại.
  const DU_LIEU_DS = ["dinh-den-chua-ds-bac.js?v=1.0.46915434", "dinh-den-chua-ds-trung.js?v=1.0.262584422", "dinh-den-chua-ds-nam.js?v=1.0.135478319"];
  const LA_SO_3D = "la-so-3d.js?v=1.0.111198766"; // không thuộc tab nào: chỉ nạp khi bấm nút "Xem 3D"
  const TIEN_ICH_3 = ["huyen-khong.js?v=1.0.266725316", "than-so-hoc.js?v=1.0.44855350", "tien-ich-3-ui.js?v=1.0.217209310"];
  // Mỗi nhóm nạp lần lượt từ trái sang phải: phần tính toán trước, giao diện sau.
  const NHOM = {
    tracuu: ["cach-cuc-250.js?v=1.0.111967886", "tra-sao.js?v=1.0.75085804"],
    bautroi: ["thien-van.js?v=1.0.266446835", "sao-troi.js?v=1.0.249832549", "bau-troi.js?v=1.0.230998309"],
    giosinh: ["voc-dang.js?v=1.0.19612393", "gio-sinh-chi-tiet.js?v=1.0.103050523", "gio-sinh.js?v=1.0.40036711"],
    json: ["sao-luu.js?v=1.0.180049269"],
    laban: [VAN_HAN, TIEN_ICH_3[0], "thien-van.js?v=1.0.266446835", "la-ban.js?v=1.0.39446734", "la-kinh.js?v=1.0.158646382", "la-ban-mat.js?v=1.0.106680326", "la-ban-ui.js?v=1.0.15509441", "lo-ban.js?v=1.0.218562832"], // nạp âm lấy của van-han.js, sao bay của huyen-khong.js, mặt trời của thien-van.js
    kinhdich: ["luc-nham.js?v=1.0.44383433", "ky-mon.js?v=1.0.117954500", "phuong-phap-khac.js?v=1.0.79710722", "kinh-dich-hao.js?v=1.0.16482237", "kinh-dich-thoan.js?v=1.0.32048938", "kinh-dich-tuong.js?v=1.0.70094602", "kinh-dich.js?v=1.0.173312680"],
    xinxam: ["giai-xam.js?v=1.0.24943650"],
    vankhan: [VAN_HAN, "van-khan.js?v=1.0.128585232", "hat-van.js?v=1.0.32301426", VAN_TE_CO, "van-co.js?v=1.0.214751996"], // bài cúng sao giải hạn cần bảng sao của van-han.js
    ditich: ["dinh-den-chua-data.js?v=1.0.169477749", DU_LIEU_CO, DU_LIEU_MO_RONG, ...DU_LIEU_DS, "dinh-den-chua.js?v=1.0.168651044"],
    vanhan: [VAN_HAN, "van-han-ui.js?v=1.0.168491634"],
    tuoihop: [VAN_HAN, "van-han-ui.js?v=1.0.168491634", "hop-hon.js?v=1.0.126362861", "xem-viec.js?v=1.0.51289907", "xem-viec-ui.js?v=1.0.21310374"],
    huyenkhong: TIEN_ICH_3,
    thanso: TIEN_ICH_3,
  };
  const THEO_HASH = [[/^#xam=/, "xinxam"], [/^#vankhan=/, "vankhan"], [/^#ditich=/, "ditich"], [/^#laban$/, "laban"]];
  // Ít dùng hoặc nặng (di tích gần 3 MB): chỉ nạp khi mở tab. Bộ nhớ ngoại tuyến vẫn lưu sẵn nên mở vẫn nhanh.
  const KHONG_NAP_NEN = ["tracuu", "giosinh", "ditich", "bautroi"];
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
      dangTai[tab] = ds.reduce((p, src) => p.then(() => {
        const nap = napScript(src);
        return src === DU_LIEU_CO || src === DU_LIEU_MO_RONG || DU_LIEU_DS.includes(src) || src === VAN_TE_CO ? nap.catch(() => {}) : nap;
      }), Promise.resolve()).then(() => true, (e) => { delete dangTai[tab]; throw e; });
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
  /** Nạp phần lá số 3D; trả về root.LaSo3D. */
  const nap3D = () => napScript(LA_SO_3D).then(() => root.LaSo3D);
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
    const napNen = () => ranh(() => Object.keys(NHOM).filter(t => !KHONG_NAP_NEN.includes(t)).forEach((t) => tai(t).catch(() => {})));
    if (document.readyState === "complete") napNen();
    else addEventListener("load", napNen, { once: true });
  }

  const api = { NHOM, LA_SO_3D, tai, mo, nap3D, tabTheoHash };
  root.TabLazy = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);
