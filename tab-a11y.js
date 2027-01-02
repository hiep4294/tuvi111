/* Thanh tab dễ dùng bằng bàn phím và trình đọc màn hình (mẫu ARIA tabs):
   role tablist/tab/tabpanel, aria-selected, phím mũi tên, Home, End. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.TabA11y = api;
})(this, function () {
  function dongBo(nut) {
    nut.forEach(b => {
      const on = b.classList.contains("active");
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
  }

  function gan(doc, Obs) {
    const nav = doc.querySelector("nav.tabs");
    if (!nav || nav.getAttribute("role") === "tablist") return null;
    const nut = [...nav.querySelectorAll(".tab-button")];
    nav.setAttribute("role", "tablist");
    nut.forEach(b => {
      const panel = doc.getElementById(`tab-${b.dataset.tab}`);
      b.setAttribute("role", "tab");
      b.id = b.id || `tabbtn-${b.dataset.tab}`;
      b.type = "button";
      if (panel) {
        b.setAttribute("aria-controls", panel.id);
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", b.id);
        if (!panel.hasAttribute("tabindex")) panel.tabIndex = 0;
      }
    });
    dongBo(nut);
    nav.addEventListener("keydown", e => {
      const i = nut.indexOf(doc.activeElement);
      if (i < 0) return;
      const n = nut.length;
      const j = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
      if (j === undefined) return;
      e.preventDefault();
      const dich = nut[(j + n) % n];
      dich.click(); // bấm trước: tab ở nhóm khác phải hiện ra rồi mới nhận được con trỏ
      dich.focus();
    });
    if (Obs) {
      const ob = new Obs(() => dongBo(nut));
      nut.forEach(b => ob.observe(b, { attributes: true, attributeFilter: ["class"] }));
      return ob;
    }
    return null;
  }

  // Bốn nhóm. Máy tính: mỗi nhóm một cụm có nhãn. Điện thoại: 20 tab chiếm gần nửa màn hình nên chỉ hiện tab của nhóm đang chọn (CSS lo phần ẩn).
  // Thứ tự nút trong index.html theo đúng thứ tự ở đây, để phím mũi tên đi đúng như mắt thấy.
  const NHOM = [["Lá số", ["chart", "relations", "combined", "vanhan", "bautroi", "tracuu", "giosinh", "prompt", "json"]], ["Ngày, tuổi", ["ngaytot", "tuoihop", "thanso"]],
    ["Phong thủy", ["huong", "laban", "huyenkhong"]], ["Lễ, quẻ", ["giapha", "kinhdich", "xinxam", "vankhan", "ditich"]]];
  function chiaNhom(doc, Obs) {
    const nav = doc.querySelector("nav.tabs");
    if (!nav || doc.getElementById("tabNhom")) return;
    const nut = [...nav.querySelectorAll(".tab-button")], hang = doc.createElement("div");
    hang.id = "tabNhom"; hang.className = "tab-nhom";
    hang.setAttribute("role", "group"); hang.setAttribute("aria-label", "Nhóm mục");
    hang.innerHTML = NHOM.map(([ten], i) => `<button type="button" data-nhom="${i}">${ten}</button>`).join("");
    nav.before(hang);
    for (const [ten, ds] of NHOM) {
      const cum = doc.createElement("div"), nhan = doc.createElement("span");
      cum.className = "tab-cum"; cum.setAttribute("role", "presentation");
      nhan.className = "tab-nhan"; nhan.setAttribute("aria-hidden", "true"); nhan.textContent = ten;
      cum.append(nhan, ...nut.filter((b) => ds.includes(b.dataset.tab)));
      nav.append(cum);
    }
    const cua = (tab) => Math.max(0, NHOM.findIndex(([, ds]) => ds.includes(tab)));
    const hien = (i) => {
      nut.forEach((b) => b.classList.toggle("trong-nhom", cua(b.dataset.tab) === i));
      [...hang.children].forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    };
    let tabCu = "";
    const theoTab = () => {
      const tab = nut.find((b) => b.classList.contains("active"))?.dataset.tab;
      if (tab && tab !== tabCu) { tabCu = tab; hien(cua(tab)); }
    };
    hang.addEventListener("click", (e) => { const b = e.target.closest("[data-nhom]"); if (b) hien(Number(b.dataset.nhom)); });
    // Đổi nhóm ngay trong lúc bấm, không chờ MutationObserver: phím mũi tên sang nhóm khác thì tab mới kịp hiện để nhận con trỏ.
    nav.addEventListener("click", (e) => { const b = e.target.closest(".tab-button"); if (b) hien(cua(b.dataset.tab)); });
    nav.classList.add("co-nhom");
    theoTab();
    const ob = new Obs(theoTab);
    nut.forEach((b) => ob.observe(b, { attributes: true, attributeFilter: ["class"] }));
  }

  if (typeof window !== "undefined" && typeof document !== "undefined") {
    window.addEventListener("DOMContentLoaded", () => { gan(document, window.MutationObserver); chiaNhom(document, window.MutationObserver); });
  }
  return { gan, dongBo, NHOM };
});
