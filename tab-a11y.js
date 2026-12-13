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
      dich.focus();
      dich.click();
    });
    if (Obs) {
      const ob = new Obs(() => dongBo(nut));
      nut.forEach(b => ob.observe(b, { attributes: true, attributeFilter: ["class"] }));
      return ob;
    }
    return null;
  }

  if (typeof window !== "undefined" && typeof document !== "undefined") {
    window.addEventListener("DOMContentLoaded", () => gan(document, window.MutationObserver));
  }
  return { gan, dongBo };
});
