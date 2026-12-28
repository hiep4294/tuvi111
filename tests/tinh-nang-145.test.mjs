// Giữ chỗ cho các lỗi và phần bổ sung của bản 1.45. Ngày sinh trong tệp đều là ngày đặt ra để thử.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";
const require = createRequire(import.meta.url);
const ma = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const AD = require("../engine-js/am-duong.js"), E = require("../engine-js/web-api.js"), CC = require("../engine-js/chart-core.js");
const L = require("../lich-ngay-tot.js"), V = require("../van-han.js"), VK = require("../van-khan.js"), TS = require("../than-so-hoc.js"), M = require("../la-so-mo-rong.js"), S = require("../so-la-so.js"), N = require("../nhac-nho.js");
const lap = (o = {}) => E.generateChart({ name: "", gender: 1, day: 15, month: 5, year: 1990, hour: 8, minute: 30, annual_year: 2026, ...o }).chart;
const khoGia = (m = new Map()) => ({ m, getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) });

const ctx = { console, document: { getElementById: () => null, addEventListener() {} } };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
for (const f of ["knowledge/y-nghia-sao.js", "knowledge/luan-cung.js", "cach-cuc.js", "la-so-mo-rong.js", "bat-tu-mo-rong.js", "offline-summary.js", "tong-hop.js"]) vm.runInContext(ma(f), ctx, { filename: f });

test("sinh khắc đủ 25 cặp hành; Thủy gặp Hỏa lục Cục là Bản Mệnh khắc Cục", () => {
  const id = { Kim: 1, Mộc: 2, Thủy: 3, Hỏa: 4, Thổ: 5 }, vong = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  for (const a of vong) for (const b of vong) {
    const d = (vong.indexOf(b) - vong.indexOf(a) + 5) % 5; // 1: a sinh b, 2: a khắc b, 3: b khắc a, 4: b sinh a
    assert.equal(AD.sinhKhac(id[a], id[b]), [0, 1, -1, "-j", "j"][d], `${a}–${b}`);
  }
  assert.equal(lap({ day: 12, month: 5, year: 1975, hour: 7, minute: 17 }).heaven.menh_cuc_relation, "Bản Mệnh khắc Cục");
});

test("sinh từ 23:00 đêm giao thừa: tuổi ở các tab khớp lá số", () => {
  for (const [d, m, y] of [[9, 2, 2024], [26, 1, 1990]]) for (const hour of [22, 23]) {
    assert.equal(L.amLichLucSinh(d, m, y, String(hour)).year, lap({ day: d, month: m, year: y, hour }).normalized.chart_lunar_year, `${d}/${m}/${y} ${hour}h`);
  }
  assert.equal(L.amLichLucSinh(9, 2, 2024, "").year, 2023, "chưa chọn giờ thì tính theo ngày");
});

test("thần số: Y đứng cuối hoặc đầu chữ là nguyên âm khi không kề nguyên âm khác", () => {
  for (const ten of ["Vy", "Ly", "My", "Thy"]) assert.equal(TS.soTen(ten).linhHon, 7, ten);
  assert.equal(TS.soTen("Thúy").linhHon, 3, "Y kề U thì là phụ âm");
});

test("văn khấn: tháng nhuận, ngày 30 tháng thiếu, bài cúng Mụ", () => {
  const kho = khoGia(new Map([["tuvi111.giaPha.v1", JSON.stringify([{ id: "a", name: "Cụ A", deceased: true, deathLunar: { day: 10, month: 6, year: 2025, leap: true } }])]]));
  assert.equal(VK.nguoiMatGiaPha(kho)[0].ngayAm.leap, true);
  const nguoi = [{ ten: "Cụ B", ngayAm: { day: 30, month: 1 } }];
  assert.equal(L.lunarMonthLength(1, 2021, false), 29);
  assert.equal(VK.gioTrongNgay(nguoi, { day: 29, month: 1, year: 2021, leap: false }).length, 1);
  assert.equal(VK.gioTrongNgay(nguoi, { day: 28, month: 1, year: 2021, leap: false }).length, 0);
  assert.equal(VK.gioTrongNgay([{ ngayAm: { day: 10, month: 6 } }], { day: 10, month: 6, year: 2025, leap: true }).length, 0);
  assert.deepEqual(VK.baiTheoNgay({ day: 5, month: 5, year: 2028, leap: true }), []);
  assert.deepEqual(VK.baiTheoNgay({ day: 15, month: 5, year: 2028, leap: true }), ["mung1-ram"]);
  const dong = VK.soan("cung-mu", { hoTen: "", diaChi: "", lunar: { day: 1, month: 1, year: 2027 }, canChiNam: "Đinh Mùi" }).dong;
  assert.equal(dong.filter((d) => /chín phương Trời/.test(d)).length, 1);
});

function napGiaPha(m, bao, hong = () => false) {
  const nghe = {}, o = {};
  const nut = () => ({ value: "", checked: false, disabled: false, hidden: false, innerHTML: "", textContent: "", dataset: {}, options: [], classList: { add() {}, remove() {}, toggle() {} }, addEventListener(l, f) { this[l] = f; }, reset() {}, scrollIntoView() {}, focus() {}, querySelectorAll: () => [], querySelector: () => null });
  const window = { toast: (x) => bao.push(x), confirm: () => true, addEventListener: (l, f) => { nghe[l] = f; } };
  const c = { window, TextEncoder, CustomEvent: class { constructor(t) { this.type = t; } }, Event: class {}, localStorage: { getItem: (k) => m.get(k) ?? null, setItem(k, v) { if (hong()) throw new Error("đầy"); m.set(k, v); } },
    document: { readyState: "complete", addEventListener() {}, dispatchEvent() {}, getElementById: (id) => (o[id] ??= nut()), querySelectorAll: () => [], querySelector: () => null, createElement: nut } };
  window.window = window; window.LichNgayTot = L; vm.createContext(c); vm.runInContext(ma("gia-pha.js"), c);
  return { them(ten) { for (const id of ["gpId", "gpFather", "gpMother", "gpSpouse"]) if (o[id]) o[id].value = ""; c.document.getElementById("gpName").value = ten; c.document.getElementById("gpGender").value = "1"; o.giaPhaForm.submit({ preventDefault() {} }); }, nghe };
}
test("gia phả: hai trang cùng mở không ghi đè nhau; không lưu được thì không báo đã thêm", () => {
  const m = new Map(), bao = [];
  let day = false;
  const a = napGiaPha(m, bao), b = napGiaPha(m, bao, () => day);
  a.them("Ông A"); a.them("Bà B"); b.them("Chú C");
  assert.deepEqual(JSON.parse(m.get("tuvi111.giaPha.v1")).map((p) => p.name), ["Ông A", "Bà B", "Chú C"]);
  assert.equal(typeof a.nghe.storage, "function");
  day = true; bao.length = 0; b.them("Cô D");
  assert.equal(bao.length, 1); assert.match(bao[0], /CHƯA lưu được/);
  day = false; b.them("Em E");
  assert.deepEqual(JSON.parse(m.get("tuvi111.giaPha.v1")).map((p) => p.name), ["Ông A", "Bà B", "Chú C", "Cô D", "Em E"], "người chưa lưu được vẫn còn để ghi lại lần sau");
});

test("bài AI: khác cách an Tứ Hóa hoặc cách nhau 60 năm là bài khác; bài lưu kiểu cũ vẫn đọc được", () => {
  const m = khoGia(), w = { localStorage: m, document: { getElementById: () => null, addEventListener() {} }, addEventListener() {}, console, Date };
  w.window = w; vm.runInNewContext(ma("bai-ai.js"), w);
  const B = w.HiepBaiAI, sinh = { day: 12, month: 3, year: 1961, hour: 8, minute: 5 };
  const x = lap(sinh), khac = lap({ ...sinh, tu_hoa_method: "toan_thu" }), tre = lap({ ...sinh, day: 9, year: 2021 });
  assert.equal(x.chart_id, khac.chart_id); assert.equal(x.chart_id, tre.chart_id);
  m.setItem("tuvi-ai-bai", JSON.stringify([{ id: `${x.chart_id}:2026`, text: "Bài cũ", nhan: "Claude", luc: "", hoi: [] }]));
  assert.equal(B.lay(x).text, "Bài cũ"); assert.equal(B.lay(khac), null);
  B.luu(x, { text: "Bài mới", nhan: "Claude" });
  assert.equal(B.lay(x).text, "Bài mới"); assert.equal(B.lay(khac), null); assert.equal(B.lay(tre), null);
  assert.equal(JSON.parse(m.getItem("tuvi-ai-bai")).length, 1, "bài kiểu cũ được thay, không nằm lại");
});

test("service worker: mạng treo hoặc máy chủ lỗi thì mở bản đã lưu; hết chỗ vẫn trả tệp vừa tải", async () => {
  const chay = async ({ fetch, coBan = true, hong = false, url = "https://e.test/tuvi111/", mode = "navigate" }) => {
    const h = new Map(), ban = new Response("bản lưu");
    const c = { URL, Response, Promise, console, clearTimeout, setTimeout: (f) => setTimeout(f, 20), fetch,
      self: { location: { origin: "https://e.test", href: "https://e.test/tuvi111/service-worker.js" }, addEventListener: (t, f) => h.set(t, f), skipWaiting() {}, clients: {} },
      caches: { open: async () => ({ put: async () => { if (hong) throw new Error("đầy"); } }), match: async () => (coBan ? ban : undefined) } };
    vm.runInNewContext(ma("service-worker.js"), c);
    let r; h.get("fetch")({ request: { url, mode, method: "GET" }, respondWith(p) { r = p; }, waitUntil() {} });
    return (await r).text();
  };
  assert.equal(await chay({ fetch: () => new Promise(() => {}) }), "bản lưu");
  assert.equal(await chay({ fetch: async () => new Response("lỗi", { status: 503 }) }), "bản lưu");
  assert.equal(await chay({ fetch: async () => { throw new TypeError("mất mạng"); } }), "bản lưu");
  assert.equal(await chay({ fetch: async () => new Response("mới") }), "mới");
  assert.equal(await chay({ fetch: async () => new Response("lỗi", { status: 503 }), coBan: false }), "lỗi");
  assert.equal(await chay({ fetch: async () => new Response("mã"), coBan: false, hong: true, mode: "cors", url: "https://e.test/tuvi111/app.js?v=9" }), "mã");
});

test("báo cáo của trẻ không dặn chuyện vay tiền, bạn đời, sinh nở; người lớn vẫn như cũ", () => {
  const CAM = /mất thu nhập 6 tháng|bạn đời bằng lá số|chuyện sinh nở hay|dự phòng đủ sống/;
  for (let nam = 2012; nam <= 2025; nam++) for (const gender of [1, -1]) {
    const c = lap({ year: nam, month: 1 + (nam % 12), hour: nam % 24, gender });
    const chu = ctx.OfflineReading.buildOfflineReading(c).markdown;
    assert.doesNotMatch(chu, CAM, String(nam));
    assert.equal((chu.match(/^## [IVX]+\. CUNG /gm) || []).length, 12, "cầu nối AI cần đủ 12 cung");
  }
  assert.match(ctx.OfflineReading.buildOfflineReading(lap()).markdown, CAM);
});

test("Tổng hợp: từ 70 tuổi không giục chọn nghề, thi cử, tìm duyên", () => {
  for (let nam = 1932; nam <= 1956; nam += 2) for (const gender of [1, -1]) {
    const c = lap({ year: nam, gender, hour: nam % 24 });
    const chu = Array.from({ length: 7 }, (_, i) => ctx.TongHop.html(c, i)).join(" ");
    assert.doesNotMatch(chu, /đừng tự khóa vào một nghề|Năm có sao duyên|hợp học, thi|chủ động gặp gỡ/, String(nam));
  }
  assert.match(ctx.TongHop.html(lap(), 1), /đừng tự khóa vào một nghề/);
});

test("lời từng tháng và Tứ Hóa đại hạn khớp bộ máy", () => {
  for (let y = 1950; y < 2020; y += 7) {
    const c = lap({ year: y, month: 1 + (y % 12), hour: y % 24 }), n = c.normalized;
    for (const nam of [2026, 2027, 2031]) {
      const dq = V.dauQuan(((nam + 8) % 12) + 1, n.chart_lunar_month, n.hour_branch).thang.map((t) => t.branch);
      assert.deepEqual(M.thangTheoThaiTue(c, nam).map((t) => t.branch_id), dq, `${y}/${nam}`);
      const can = L.canChiName(L.canChiMonth ? L.canChiMonth(1, nam) : { can: 0, chi: 0 });
      if (can) assert.equal(M.thangTheoThaiTue(c, nam)[0].canChi, can);
    }
    const ds = ctx.OfflineReading.tungThang(c, 2026);
    assert.equal(ds.length, 12); assert.equal(new Set(ds.map((t) => t.branch_id)).size, 12);
    for (const p of c.palaces) assert.equal(M.phiHoa(c, p.branch_id).ds.filter((q) => q.sao).length, 4);
  }
  for (let can = 1; can <= 10; can++) for (const cach of ["nam_phai_viet", "toan_thu", "toan_tap"]) assert.deepEqual(M.saoHoa(can - 1, cach), CC.tuHoaTargets(can, cach), `${can} ${cach}`);
});

test("xông đất: không chọn tuổi xung với chủ nhà hoặc năm mới; năm sinh con đủ 10 năm", () => {
  const r = V.xongDat(1980, 2027);
  assert.equal(r.canChi, "Đinh Mùi"); assert.deepEqual(r.tranh, ["Dần", "Sửu"]);
  assert.ok(r.hop.length > 3);
  for (const x of r.hop) { assert.ok(!r.tranh.includes(x.canChi.split(" ")[1])); assert.ok(x.tuoi >= 18 && x.tuoi <= 75 && x.thang10 >= 6 && x.thang10 <= 10); }
  const con = V.namSinhCon(1995, 1997, 2027);
  assert.equal(con.length, 10); assert.equal(con[0].year, 2027);
  assert.ok(con.every((x) => x.thang10 >= 0 && x.thang10 <= 10 && x.bo.length === 3 && x.me.length === 3));
});

test("nhắc sao lưu sau 30 ngày; sao lưu xong thì thôi", () => {
  const NGAY = 86400000, k = khoGia(new Map([["tuvi-so-la-so", "[{}]"]]));
  assert.equal(N.canNhac(khoGia(), 1000), 0, "chưa có dữ liệu thì không nhắc");
  assert.equal(N.canNhac(k, NGAY), 0); assert.equal(N.canNhac(k, 30 * NGAY), 0); assert.equal(N.canNhac(k, 32 * NGAY), 31);
  N.xongSaoLuu(k, 32 * NGAY); assert.equal(N.canNhac(k, 200 * NGAY), 0);
  N.danhDau(k, 200 * NGAY); assert.equal(N.canNhac(k, 231 * NGAY), 31);
});

test("sổ lá số: sang năm mới mở ra xem năm mới, năm tự chọn thì giữ; tìm không cần dấu", () => {
  assert.equal(S.namKhiMo({ annualYear: 2026 }, 2027), 2027);
  assert.equal(S.namKhiMo({ annualYear: 2030, namLuu: 2026 }, 2027), 2030);
  assert.equal(S.namKhiMo({ annualYear: 2027, namLuu: 2027 }, 2028), 2028);
  const h = { gender: 1, birthDate: "1990-01-02", hour: 1, minute: 2 };
  assert.deepEqual(S.loc([{ ...h, name: "Đặng Thử" }, { ...h, name: "Lê Mẫu" }], "dang").map((x) => x.i), [0]);
});

test("lời từng tháng theo tuổi của năm đang xem; trẻ không bị nhắc chuyện vợ chồng, con cái", () => {
  const c = lap({ year: 2012 }), O = ctx.OfflineReading, noi = (nam) => O.tungThang(c, nam).map((x) => x.loi).join("\n");
  assert.doesNotMatch(noi(2045), /trẻ/); assert.match(noi(2026), /việc học/);
  assert.equal(O.tungThang(c, 2026).filter((x) => /để sau này/.test(x.loi)).length, 2);
  assert.doesNotMatch(noi(2026), /để ý chuyện (vợ chồng|con cái)/);
  assert.match(O.tungThang(lap(), 2000).map((x) => x.loi).join("\n"), /việc học/, "người lớn xem lại năm còn nhỏ");
});

test("từ 70 tuổi: kết luận không giục làm thêm, tìm duyên", () => {
  let dem = 0;
  for (let year = 1940; year <= 1955; year++) for (const gender of [1, -1]) for (const hour of [2, 8, 14, 20]) {
    const c = lap({ year, gender, hour });
    for (let i = 0; i < 7; i++) { const d = ctx.TongHop.doc(c, i); if (!["su-nghiep", "hon-nhan", "tai-chinh", "xa-hoi"].includes(d?.ma)) continue; dem++; assert.doesNotMatch(d.ket.y, /đáng dồn sức|đừng chờ|tìm hiểu kỹ|tự bù/); }
  }
  assert.equal(dem, 512);
});

test("gộp sao lưu cũ không nhân đôi người trong sổ lá số", () => {
  const SL = require("../sao-luu.js"), h = { name: "Thử A", gender: 1, birthDate: "1990-01-02", hour: 3, minute: 4, annualYear: 2026 }, K = "tuvi-so-la-so";
  const gop = (a, b) => JSON.parse(SL.gop({ [K]: JSON.stringify(a) }, { [K]: JSON.stringify(b) })[K]);
  assert.deepEqual(gop([{ ...h, namLuu: 2026 }], [h]), [{ ...h, namLuu: 2026 }]);
  assert.equal(gop([h], [{ ...h, hour: 5 }]).length, 2);
});

test("báo bản mới chỉ khi trang đang mở là bản cũ", () => {
  assert.equal(N.laBanCu("tuvi-battu-web-v1.37-a48", ["tuvi-battu-web-v1.37-a48", "tuvi-vendor-pyodide-0.27.7"]), false);
  assert.equal(N.laBanCu("tuvi-battu-web-v1.37-a48", ["tuvi-battu-web-v1.37-a49"]), true);
  assert.equal(N.laBanCu("tuvi-battu-web-v1.37-a48", ["tuvi-vendor-pyodide-0.27.7"]), false);
  assert.equal(/data-ban="([^"]+)"/.exec(ma("index.html"))[1], /const CACHE = "([^"]+)"/.exec(ma("service-worker.js"))[1], "đổi CACHE thì đổi data-ban trong index.html");
});

test("tệp đã đổi thì số phiên bản trong trang cũng đổi, bản cũ trong bộ nhớ đệm không bị dùng lại", () => {
  // Số ?v= nay tính theo nội dung tệp; tests/dong-goi.test.mjs kiểm việc này.
  const s = ma("ai-lite-router.js");
  assert.ok(s.indexOf("storage.setItem(key, text)") < s.indexOf("storage.removeItem(CHATGPT_REPLY_PREFIX + legacy)"));
});

test("báo cáo của trẻ: sao Hóa của năm ở Phu thê, Tử tức không nói chuyện bạn đời, con cái", () => {
  let gap = 0;
  for (let year = 2012; year <= 2023; year++) for (const hour of [2, 8, 14, 20]) {
    const c = lap({ year, hour }), bai = ctx.OfflineReading.buildOfflineReading(c).markdown, xv = bai.slice(bai.indexOf("## XV."));
    if (/L\.Hóa \S+ ở (Phu thê|Tử tức)/.test(xv)) gap++;
    assert.doesNotMatch(xv, /Bạn đời|Con có chủ kiến/);
    for (const p of c.palaces) assert.doesNotMatch(ctx.OfflineReading.luanCung(c, p.branch_id).luu, /Bạn đời|Con có chủ kiến/);
  }
  assert.ok(gap > 0);
});
