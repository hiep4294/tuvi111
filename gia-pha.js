/* Gia phả và ngày giỗ — dữ liệu chỉ lưu trong localStorage của trình duyệt. */
(function () {
  "use strict";
  const L = window.LichNgayTot;
  if (!L) return;
  const KEY = "tuvi111.giaPha.v1";
  const el = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const notify = (msg) => (typeof window.toast === "function" ? window.toast(msg) : null);
  const THU = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const int = (v, lo, hi) => { const n = Number(v); return Number.isInteger(n) && n >= lo && n <= hi ? n : null; };
  const isoOk = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";

  /* ---------- Dữ liệu ---------- */
  function clean(p) {
    if (!p || typeof p !== "object") return null;
    const dl = p.deathLunar && typeof p.deathLunar === "object" ? {
      day: int(p.deathLunar.day, 1, 30), month: int(p.deathLunar.month, 1, 12),
      year: int(p.deathLunar.year, 1600, 2600), leap: Boolean(p.deathLunar.leap),
    } : null;
    const name = String(p.name || "").trim().slice(0, 120);
    if (!name) return null;
    return {
      id: String(p.id || "").slice(0, 40) || newId(),
      name,
      gender: Number(p.gender) === -1 ? -1 : 1,
      gen: int(p.gen, 1, 99),
      birthDate: isoOk(p.birthDate),
      birthYear: int(p.birthYear, 1600, 2600),
      fatherId: String(p.fatherId || ""),
      motherId: String(p.motherId || ""),
      spouseId: String(p.spouseId || ""),
      deceased: Boolean(p.deceased),
      deathSolar: isoOk(p.deathSolar),
      deathLunar: dl && dl.day && dl.month ? dl : null,
      note: String(p.note || "").slice(0, 1000),
    };
  }
  const newId = () => "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function load() {
    try {
      const arr = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(arr) ? arr.map(clean).filter(Boolean) : [];
    } catch (_) { return []; }
  }
  let people = load();
  let chuaLuu = false; // lần ghi gần nhất thất bại: bản trong bộ nhớ mới hơn bản đã lưu
  // Trang có thể đang mở ở hai nơi (thẻ khác, ứng dụng đã cài): đọc lại trước khi sửa để không ghi đè người vừa thêm ở nơi kia.
  function docLai() { if (!chuaLuu) people = load(); }
  /** Trả về true nếu đã ghi được xuống máy. */
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(people)); chuaLuu = false; }
    catch (_) { chuaLuu = true; }
    render();
    document.dispatchEvent(new CustomEvent("giapha:changed"));
    if (chuaLuu) notify("Máy hết chỗ nên CHƯA lưu được gia phả. Hãy bấm Xuất JSON ngay để giữ dữ liệu.");
    else window.NhacSaoLuu?.daGhi?.();
    return !chuaLuu;
  }
  window.addEventListener?.("storage", (e) => {
    if ((e.key !== KEY && e.key !== null) || chuaLuu) return;
    people = load();
    render();
    document.dispatchEvent(new CustomEvent("giapha:changed"));
  });
  const byId = (id) => people.find((p) => p.id === id);

  function lunarBirthYear(p) {
    if (p.birthDate) {
      const [y, m, d] = p.birthDate.split("-").map(Number);
      return L.solarToLunar(d, m, y).year;
    }
    return p.birthYear || null;
  }
  const view = (p) => ({ ...p, lunarBirthYear: lunarBirthYear(p) });

  /* ---------- Ngày giỗ ---------- */
  function gioInYear(dl, lunarYear) {
    const len = L.lunarMonthLength(dl.month, lunarYear, false);
    const day = Math.min(dl.day, len || 29);
    const s = L.lunarToSolar(day, dl.month, lunarYear, false);
    return s ? { d: s[0], m: s[1], y: s[2], jd: L.jdFromDate(s[0], s[1], s[2]), lunarYear, lunarDay: day } : null;
  }

  function lanGio(n) {
    if (!n || n < 1) return "";
    if (n === 1) return "Giỗ đầu (tiểu tường)";
    if (n === 2) return "Giỗ hết (đại tường)";
    return `Giỗ lần thứ ${n}`;
  }

  function upcomingGio(fromDate = new Date(), days = 366) {
    const start = L.jdFromDate(fromDate.getDate(), fromDate.getMonth() + 1, fromDate.getFullYear());
    const curLunarYear = L.solarToLunar(fromDate.getDate(), fromDate.getMonth() + 1, fromDate.getFullYear()).year;
    const out = [];
    for (const p of people) {
      if (!p.deceased || !p.deathLunar) continue;
      for (let ly = curLunarYear - 1; ly <= curLunarYear + 1; ly++) {
        if (p.deathLunar.year && ly <= p.deathLunar.year) continue;
        const g = gioInYear(p.deathLunar, ly);
        if (g && g.jd >= start && g.jd - start <= days) {
          out.push({ person: p, ...g, inDays: g.jd - start, lan: p.deathLunar.year ? ly - p.deathLunar.year : null });
          break;
        }
      }
    }
    return out.sort((a, b) => a.jd - b.jd);
  }

  /* ---------- Tuần thất, 49 ngày, 100 ngày (phat-giao.js) ---------- */
  function deathSolar(p) {
    if (!p.deceased) return null;
    if (p.deathSolar) { const [y, m, d] = p.deathSolar.split("-").map(Number); return { d, m, y }; }
    const dl = p.deathLunar;
    if (!dl || !dl.year) return null;
    const s = L.lunarToSolar(dl.day, dl.month, dl.year, dl.leap);
    return s && s[2] ? { d: s[0], m: s[1], y: s[2] } : null;
  }
  const homNay = () => { const n = new Date(); return { d: n.getDate(), m: n.getMonth() + 1, y: n.getFullYear() }; };
  const thatDong = (p, x) => `${esc(x.ten)}: ${THU[x.thu]}, ${pad(x.d)}/${pad(x.m)}/${x.y} · ${x.am.day}/${x.am.month}${x.am.leap ? " nhuận" : ""} âm lịch` +
    (x.conNgay === 0 ? " · hôm nay" : x.conNgay > 0 ? ` · còn ${x.conNgay} ngày` : " · đã qua");

  function renderThat(p) {
    const box = el("giaPhaThat");
    const death = p && deathSolar(p);
    if (!box || !window.PhatGiao || !death) return;
    const list = window.PhatGiao.tuanThat(death, homNay());
    box.hidden = false;
    box.innerHTML = `<h3>Tuần thất của ${esc(p.name)}</h3>
      <ul class="gp-gio">${list.map((x) => `<li>${thatDong(p, x)}</li>`).join("")}</ul>
      <p class="lich-note">Tính cả ngày mất là ngày thứ nhất, theo lệ phổ biến. Có nơi tính khác một ngày, nên hỏi thêm nhà chùa.</p>`;
  }

  function thatSapToi() {
    if (!window.PhatGiao) return [];
    const out = [];
    for (const p of people) {
      const death = deathSolar(p);
      if (!death) continue;
      for (const x of window.PhatGiao.tuanThat(death, homNay())) if (x.conNgay >= 0 && x.conNgay <= 30) out.push({ p, x });
    }
    return out.sort((a, b) => a.x.jd - b.x.jd);
  }

  /* ---------- Hiển thị ---------- */
  function deathText(p) {
    if (!p.deceased) return "";
    const dl = p.deathLunar;
    const parts = [];
    if (p.deathSolar) { const [y, m, d] = p.deathSolar.split("-"); parts.push(`${d}/${m}/${y}`); }
    if (dl) parts.push(`âm lịch ${dl.day}/${dl.month}${dl.leap ? " nhuận" : ""}${dl.year ? "/" + dl.year : ""}`);
    return parts.length ? `Mất ${parts.join(", ")}` : "Đã mất";
  }

  function personCard(p) {
    const ly = lunarBirthYear(p);
    const born = p.birthDate ? p.birthDate.split("-").reverse().join("/") : (p.birthYear || "");
    const meta = [
      p.gen ? `Đời ${p.gen}` : "",
      born ? `Sinh ${born}${ly ? ` (${L.canChiName(L.canChiYear(ly))})` : ""}` : "",
      deathText(p),
    ].filter(Boolean).join(" · ");
    return `<div class="gp-person ${p.gender === 1 ? "gp-nam" : "gp-nu"}${p.deceased ? " gp-mat" : ""}">
      <strong>${esc(p.name)}</strong>
      ${meta ? `<small>${esc(meta)}</small>` : ""}
      ${p.note ? `<small class="gp-note">${esc(p.note)}</small>` : ""}
      <span class="gp-actions">
        <button type="button" data-gp="edit" data-id="${esc(p.id)}">Sửa</button>
        <button type="button" data-gp="child" data-id="${esc(p.id)}">Thêm con</button>
        ${p.birthDate ? `<button type="button" data-gp="chart" data-id="${esc(p.id)}">Lá số</button>` : ""}
        ${deathSolar(p) && window.PhatGiao ? `<button type="button" data-gp="that" data-id="${esc(p.id)}">Tuần thất</button>` : ""}
        ${ly ? `<button type="button" data-gp="huong" data-id="${esc(p.id)}">Hướng</button>` : ""}
        <button type="button" data-gp="delete" data-id="${esc(p.id)}">Xóa</button>
      </span>
    </div>`;
  }

  function renderTree() {
    const box = el("giaPhaTree");
    if (!people.length) {
      box.innerHTML = `<p class="lich-note">Chưa có thành viên. Bấm “Thêm thành viên” để bắt đầu từ cụ tổ hoặc từ bản thân.</p>`;
      return;
    }
    const childrenOf = (ids) => people.filter((c) => ids.includes(c.fatherId) || ids.includes(c.motherId));
    const hasParent = (p) => byId(p.fatherId) || byId(p.motherId);
    const shown = new Set();
    function node(p) {
      if (shown.has(p.id)) return "";
      shown.add(p.id);
      const spouse = byId(p.spouseId) || people.find((s) => s.spouseId === p.id);
      let couple = personCard(p);
      const ids = [p.id];
      if (spouse && !shown.has(spouse.id)) {
        shown.add(spouse.id);
        couple += `<span class="gp-link">vợ chồng</span>` + personCard(spouse);
        ids.push(spouse.id);
      }
      const kids = childrenOf(ids).filter((c) => !shown.has(c.id))
        .sort((a, b) => (lunarBirthYear(a) || 9999) - (lunarBirthYear(b) || 9999));
      return `<li><div class="gp-couple">${couple}</div>${kids.length ? `<ul>${kids.map(node).join("")}</ul>` : ""}</li>`;
    }
    const roots = people.filter((p) => !hasParent(p) && !(byId(p.spouseId) && hasParent(byId(p.spouseId))))
      .sort((a, b) => (a.gen || 99) - (b.gen || 99) || (lunarBirthYear(a) || 9999) - (lunarBirthYear(b) || 9999));
    let html = roots.map(node).join("");
    const rest = people.filter((p) => !shown.has(p.id));
    html += rest.map(node).join("");
    box.innerHTML = `<ul class="gp-tree">${html}</ul>`;
  }

  function renderGio() {
    const list = upcomingGio();
    const missing = people.filter((p) => p.deceased && !p.deathLunar);
    let html = list.length ? `<ul class="gp-gio">${list.map((g) => {
      const a = L.analyzeDay(g.d, g.m, g.y, {});
      const when = g.inDays === 0 ? "hôm nay" : `còn ${g.inDays} ngày`;
      return `<li>
        <strong>${esc(g.person.name)}</strong>
        <span>${THU[(g.jd + 1) % 7]}, ${pad(g.d)}/${pad(g.m)}/${g.y} · ${g.lunarDay}/${g.person.deathLunar.month} âm lịch năm ${esc(L.canChiName(L.canChiYear(g.lunarYear)))} · ngày ${esc(a.canChi.ngay)}</span>
        <small>${esc([lanGio(g.lan), when].filter(Boolean).join(" · "))}${g.person.deathLunar.leap ? " · mất tháng nhuận, cúng tháng thường" : ""}</small>
      </li>`;
    }).join("")}</ul>` : `<p class="lich-note">Chưa có ngày giỗ nào trong 12 tháng tới. Thêm người đã mất kèm ngày mất để app tính ngày giỗ.</p>`;
    const that = thatSapToi();
    if (that.length) html = `<p class="lich-note"><b>Tuần thất trong 30 ngày tới:</b></p><ul class="gp-gio">${that.map(({ p, x }) =>
      `<li><strong>${esc(p.name)}</strong><span>${thatDong(p, x)}</span></li>`).join("")}</ul>` + html;
    if (missing.length) html += `<p class="lich-note">Chưa có ngày mất của: ${esc(missing.map((p) => p.name).join(", "))}.</p>`;
    el("giaPhaGio").innerHTML = html;
  }

  function render() { renderGio(); renderTree(); }

  /* ---------- Biểu mẫu ---------- */
  function fillSelect(id, value, filter) {
    const opts = people.filter(filter).map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
    el(id).innerHTML = `<option value="">— Không —</option>${opts}`;
    el(id).value = byId(value) ? value : "";
  }

  function openForm(p = {}, preset = {}) {
    const editing = Boolean(p.id);
    const data = { ...preset, ...p };
    el("gpId").value = data.id || "";
    el("gpName").value = data.name || "";
    el("gpGender").value = String(data.gender === -1 ? -1 : 1);
    el("gpGen").value = data.gen || "";
    el("gpBirthDate").value = data.birthDate || "";
    el("gpBirthYear").value = data.birthYear || "";
    const notSelf = (x) => x.id !== data.id;
    fillSelect("gpFather", data.fatherId, (x) => notSelf(x) && x.gender === 1);
    fillSelect("gpMother", data.motherId, (x) => notSelf(x) && x.gender === -1);
    fillSelect("gpSpouse", data.spouseId, notSelf);
    el("gpDeceased").checked = Boolean(data.deceased);
    el("gpDeathFields").disabled = !data.deceased;
    el("gpDeathSolar").value = data.deathSolar || "";
    el("gpDeathLunarDay").value = data.deathLunar?.day || "";
    el("gpDeathLunarMonth").value = data.deathLunar?.month || "";
    el("gpDeathLunarYear").value = data.deathLunar?.year || "";
    el("gpDeathLunarLeap").checked = Boolean(data.deathLunar?.leap);
    el("gpNote").value = data.note || "";
    el("giaPhaForm").hidden = false;
    el("giaPhaForm").querySelector("button[type=submit]").textContent = editing ? "Lưu thay đổi" : "Lưu thành viên";
    el("gpName").focus();
  }

  function closeForm() { el("giaPhaForm").hidden = true; el("giaPhaForm").reset(); }

  function submitForm(event) {
    event.preventDefault();
    docLai();
    const id = el("gpId").value || newId();
    const deceased = el("gpDeceased").checked;
    let deathLunar = null;
    const deathSolar = deceased ? el("gpDeathSolar").value : "";
    if (deceased && deathSolar) {
      const [y, m, d] = deathSolar.split("-").map(Number);
      const lu = L.solarToLunar(d, m, y);
      deathLunar = { day: lu.day, month: lu.month, year: lu.year, leap: lu.leap };
    } else if (deceased) {
      const day = int(el("gpDeathLunarDay").value, 1, 30);
      const month = int(el("gpDeathLunarMonth").value, 1, 12);
      if (day && month) deathLunar = { day, month, year: int(el("gpDeathLunarYear").value, 1600, 2600), leap: el("gpDeathLunarLeap").checked };
      else if (el("gpDeathLunarDay").value || el("gpDeathLunarMonth").value) return notify("Ngày âm từ 1–30, tháng âm từ 1–12.");
    }
    if (deathLunar?.leap && deathLunar.year && !L.lunarToSolar(deathLunar.day, deathLunar.month, deathLunar.year, true)) {
      return notify(`Năm âm lịch ${deathLunar.year} không có tháng ${deathLunar.month} nhuận.`);
    }
    const fatherId = el("gpFather").value;
    const motherId = el("gpMother").value;
    let gen = int(el("gpGen").value, 1, 99);
    if (!gen) { const parentGen = byId(fatherId)?.gen || byId(motherId)?.gen; if (parentGen) gen = parentGen + 1; }
    const p = clean({
      id, name: el("gpName").value, gender: el("gpGender").value, gen,
      birthDate: el("gpBirthDate").value, birthYear: el("gpBirthYear").value,
      fatherId, motherId, spouseId: el("gpSpouse").value,
      deceased, deathSolar, deathLunar, note: el("gpNote").value,
    });
    if (!p) return notify("Cần nhập họ tên.");
    const old = byId(id);
    if (old?.spouseId && old.spouseId !== p.spouseId && byId(old.spouseId)?.spouseId === id) byId(old.spouseId).spouseId = "";
    if (p.spouseId) {
      const sp = byId(p.spouseId);
      if (sp && !sp.spouseId) sp.spouseId = id;
    }
    people = old ? people.map((x) => (x.id === id ? p : x)) : [...people, p];
    closeForm();
    if (save()) notify(old ? "Đã lưu thay đổi." : "Đã thêm vào gia phả.");
  }

  function removePerson(id) {
    const p = byId(id);
    if (!p || !window.confirm(`Xóa ${p.name} khỏi gia phả?`)) return;
    docLai();
    people = people.filter((x) => x.id !== id).map((x) => ({
      ...x,
      fatherId: x.fatherId === id ? "" : x.fatherId,
      motherId: x.motherId === id ? "" : x.motherId,
      spouseId: x.spouseId === id ? "" : x.spouseId,
    }));
    save();
  }

  function toChart(p) {
    if (el("name")) el("name").value = p.name;
    if (el("gender")) el("gender").value = String(p.gender);
    if (el("birthDate") && p.birthDate) el("birthDate").value = p.birthDate;
    el("birthDate")?.dispatchEvent(new Event("change"));
    if (typeof window.activateTab === "function") window.activateTab("chart");
    notify(`Đã điền thông tin ${p.name}. Chọn giờ sinh rồi bấm “Lập lá số”.`);
  }

  function onTreeClick(event) {
    const btn = event.target.closest("button[data-gp]");
    if (!btn) return;
    const p = byId(btn.dataset.id);
    if (!p) return;
    const act = btn.dataset.gp;
    if (act === "edit") openForm(p);
    else if (act === "delete") removePerson(p.id);
    else if (act === "chart") toChart(p);
    else if (act === "that") renderThat(p);
    else if (act === "huong") window.LichUI?.showHuongFor(view(p));
    else if (act === "child") {
      const father = p.gender === 1 ? p : byId(p.spouseId);
      const mother = p.gender === -1 ? p : byId(p.spouseId);
      openForm({}, { fatherId: father?.id || "", motherId: mother?.id || "", gen: p.gen ? p.gen + 1 : null });
    }
  }

  /* ---------- Xuất / nhập ---------- */
  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportJson() {
    download("gia-pha.json", JSON.stringify({ format: "tuvi111-giapha", version: 1, people }, null, 2), "application/json");
  }

  function importJson(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    file.text().then((text) => {
      const data = JSON.parse(text);
      const arr = Array.isArray(data) ? data : data?.people;
      if (!Array.isArray(arr)) throw new Error("Tệp không đúng định dạng gia phả.");
      const list = arr.map(clean).filter(Boolean);
      if (!window.confirm(`Thay gia phả hiện tại bằng ${list.length} thành viên trong tệp?`)) return;
      people = list;
      if (save()) notify(`Đã nhập ${list.length} thành viên.`);
    }).catch((err) => notify(`Không nhập được: ${err.message}`)).finally(() => { event.target.value = ""; });
  }

  /* Gập dòng ICS theo RFC 5545: tối đa 75 byte UTF-8 mỗi dòng, không cắt giữa ký tự. */
  function foldIcs(line) {
    const enc = new TextEncoder();
    const out = [];
    let cur = "", size = 0, limit = 75;
    for (const ch of line) {
      const n = enc.encode(ch).length;
      if (size + n > limit) { out.push(cur); cur = " "; size = 1; limit = 75; }
      cur += ch; size += n;
    }
    out.push(cur);
    return out.join("\r\n");
  }

  function taoIcs(list, curLunar, stamp, soNam = 10) {
    const escIcs = (s) => String(s).replace(/[\\;,]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//tuvi111//gia-pha//VI", "CALSCALE:GREGORIAN"];
    let count = 0;
    for (const p of list) {
      if (!p.deceased || !p.deathLunar) continue;
      for (let ly = curLunar; ly < curLunar + soNam; ly++) {
        if (p.deathLunar.year && ly <= p.deathLunar.year) continue;
        const g = gioInYear(p.deathLunar, ly);
        if (!g) continue;
        const next = L.jdToDate(g.jd + 1);
        const lan = p.deathLunar.year ? lanGio(ly - p.deathLunar.year) : "";
        lines.push("BEGIN:VEVENT", `UID:${p.id}-${ly}@tuvi111`, `DTSTAMP:${stamp}`,
          `DTSTART;VALUE=DATE:${g.y}${pad(g.m)}${pad(g.d)}`, `DTEND;VALUE=DATE:${next[2]}${pad(next[1])}${pad(next[0])}`,
          `SUMMARY:${escIcs(`Giỗ ${p.name} (${g.lunarDay}/${p.deathLunar.month} âm lịch)`)}`,
          `DESCRIPTION:${escIcs((lan ? lan + ". " : "") + "Hôm trước là ngày tiên thường.")}`,
          "TRANSP:TRANSPARENT",
          // Nhắc 3 ngày trước lúc 9 giờ sáng để chuẩn bị, và 9 giờ sáng ngày tiên thường.
          "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${escIcs(`3 ngày nữa giỗ ${p.name}`)}`, "TRIGGER:-P2DT15H", "END:VALARM",
          "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${escIcs(`Mai giỗ ${p.name}, hôm nay tiên thường`)}`, "TRIGGER:-PT15H", "END:VALARM",
          "END:VEVENT");
        count++;
      }
    }
    lines.push("END:VCALENDAR");
    return { text: lines.map(foldIcs).join("\r\n") + "\r\n", count };
  }

  function exportIcs() {
    const now = new Date();
    const curLunar = L.solarToLunar(now.getDate(), now.getMonth() + 1, now.getFullYear()).year;
    const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const { text, count } = taoIcs(people, curLunar, stamp);
    if (!count) return notify("Chưa có ngày giỗ để xuất.");
    download("lich-gio.ics", text, "text/calendar");
    notify(`Đã tạo ${count} ngày giỗ cho 10 năm tới, có nhắc trước 3 ngày và ngày tiên thường.`);
  }

  window.GiaPha = { list: () => people.map(view), upcomingGio, gioInYear, taoIcs, foldIcs };

  function init() {
    el("giaPhaAddButton").addEventListener("click", () => openForm());
    el("gpCancel").addEventListener("click", closeForm);
    el("giaPhaForm").addEventListener("submit", submitForm);
    el("gpDeceased").addEventListener("change", (e) => { el("gpDeathFields").disabled = !e.target.checked; });
    el("giaPhaTree").addEventListener("click", onTreeClick);
    el("giaPhaExportButton").addEventListener("click", exportJson);
    el("giaPhaImportInput").addEventListener("change", importJson);
    el("giaPhaIcsButton").addEventListener("click", exportIcs);
    el("giaPhaClearButton").addEventListener("click", () => {
      if (!people.length || !window.confirm("Xóa toàn bộ gia phả trên máy này? Nên xuất JSON trước.")) return;
      people = [];
      save();
    });
    render();
    document.dispatchEvent(new CustomEvent("giapha:changed"));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
