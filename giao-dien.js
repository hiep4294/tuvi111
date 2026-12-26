/* Nền sáng, nền tối. Mặc định theo cài đặt của máy (đã đo độ tương phản nền tối trên mọi tab ngày 26/12); người dùng chọn hẳn Sáng hoặc Tối, lựa chọn lưu trên máy.
 * Chạy sớm trong <head> (không defer) để trang không nháy nền sáng trước khi tối. */
(function (root) {
  "use strict";
  const VERSION = "1.1.0", KHOA = "tuvi-giao-dien", CHE_DO = ["may", "sang", "toi"], TEN = { may: "Theo máy", sang: "Sáng", toi: "Tối" };
  const doc = () => { try { return root.localStorage.getItem(KHOA); } catch (_) { return null; } };
  const mq = root.matchMedia ? root.matchMedia("(prefers-color-scheme: dark)") : null;
  const cheDo = () => (CHE_DO.includes(doc()) ? doc() : "may");
  const laToi = (c = cheDo()) => c === "toi" || (c === "may" && Boolean(mq?.matches));
  function ap() {
    const toi = laToi(), html = root.document?.documentElement;
    if (!html) return;
    html.classList.toggle("toi", toi);
    root.document.querySelector('meta[name="theme-color"]')?.setAttribute("content", toi ? "#1f1b19" : "#6b2f24");
    const nut = root.document.getElementById("nutGiaoDien");
    if (nut) { nut.textContent = `Nền: ${TEN[cheDo()]}`; nut.setAttribute("aria-label", `Đổi nền, đang ${TEN[cheDo()].toLowerCase()}`); }
  }
  function doi() {
    const tiep = CHE_DO[(CHE_DO.indexOf(cheDo()) + 1) % CHE_DO.length];
    try { root.localStorage.setItem(KHOA, tiep); } catch (_) {}
    ap();
  }
  ap();
  mq?.addEventListener?.("change", ap);
  root.document?.addEventListener("DOMContentLoaded", () => { root.document.getElementById("nutGiaoDien")?.addEventListener("click", doi); ap(); });
  root.GiaoDien = { VERSION, cheDo, laToi, doi, ap };
})(typeof window !== "undefined" ? window : globalThis);
