// Tính năng bản 1.35: nhập ngày âm, so các giờ sinh, ảnh lá số, sao lưu, tra cứu. Ngày sinh trong bài đều là dữ liệu giả.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
Object.assign(globalThis, {
  YNghiaSao: require("../knowledge/y-nghia-sao.js"), LuanCung: require("../knowledge/luan-cung.js"), CachCuc: require("../cach-cuc.js"),
  LaSoMoRong: require("../la-so-mo-rong.js"), BatTuMoRong: require("../bat-tu-mo-rong.js"),
});
require("../sao-ngay.js");
const L = require("../lich-ngay-tot.js");
const N = require("../nhap-am-lich.js"), G = require("../gio-sinh.js"), S = require("../sao-luu.js"), A = require("../anh-la-so.js"), T = require("../tra-sao.js");
const api = require("../engine-js/web-api.js");
const lap = (o) => api.generateChart({ name: "", gender: 1, day: 15, month: 5, year: 1990, hour: 8, minute: 30, annual_year: 2026, ...o }).chart;
const TIENG_ANH = /\b(the|and|node|modifier|baseline|score|check|rule|fact|warning|support|pressure|undefined|null)\b|\[object/i;

test("nhập ngày âm: đổi đúng, báo lỗi rõ, có tháng nhuận", () => {
  assert.equal(N.doi(L, { ngay: 21, thang: 4, nam: 1990 }).iso, "1990-05-15");
  assert.equal(N.doi(L, { ngay: 1, thang: 1, nam: 2026 }).iso, "2026-02-17", "mùng 1 Tết Bính Ngọ");
  assert.equal(N.doi(L, { ngay: 21, thang: 5, nam: 1990, nhuan: true }).iso, "1990-07-13");
  assert.match(N.doi(L, { ngay: 1, thang: 5, nam: 1991, nhuan: true }).loi, /không có tháng 5 nhuận/);
  assert.match(N.doi(L, { ngay: 31, thang: 5, nam: 1991 }).loi, /1–30/); assert.match(N.doi(L, { ngay: NaN, thang: 5, nam: 1991 }).loi, /Nhập ngày/);
  assert.equal(N.cacThang(L, 1990).map((x) => x.gia).join(), "1,2,3,4,5,5n,6,7,8,9,10,11,12"); assert.equal(N.cacThang(L, 1991).length, 12);
  assert.equal(N.ngayAm(L, "1990-05-15"), "21/4 năm Canh Ngọ"); assert.equal(N.ngayAm(L, "1990-07-13"), "21/5 nhuận năm Canh Ngọ"); assert.equal(N.ngayAm(L, ""), "");
  // Tháng thiếu không có ngày 30; đổi đi đổi lại phải về đúng ngày cũ.
  let thieu = 0;
  for (let y = 1900; y < 2100; y += 3) for (let m = 1; m <= 12; m++) {
    const dai = L.lunarMonthLength(m, y, false), r = N.doi(L, { ngay: 30, thang: m, nam: y });
    if (dai === 29) { assert.match(r.loi, /chỉ có 29 ngày/); thieu++; } else assert.deepEqual(L.solarToLunar(r.d, r.m, r.y), { day: 30, month: m, year: y, leap: false, jd: L.jdFromDate(r.d, r.m, r.y) }, `${m}/${y}`);
  }
  assert.ok(thieu > 300);
});

test("lịch âm: từ 1800 đến 2200 không có ngày 0, ngày nào cũng nối tiếp ngày trước", () => {
  let truoc = null;
  for (let jd = L.jdFromDate(1, 1, 1800); jd <= L.jdFromDate(31, 12, 2200); jd++) {
    const [d, m, y] = L.jdToDate(jd), a = L.solarToLunar(d, m, y);
    if (a.day < 1 || a.day > 30 || (truoc && a.day !== 1 && a.day !== truoc.day + 1)) assert.fail(`${d}/${m}/${y} ra ${a.day}/${a.month}/${a.year}`);
    truoc = a;
  }
  assert.deepEqual([L.solarToLunar(7, 5, 2054), L.solarToLunar(9, 4, 2062)].map((a) => `${a.day}/${a.month}/${a.year}`), ["30/3/2054", "30/2/2062"]);
});

test("so giờ sinh: 13 lá số, trụ giờ đúng tên giờ, giờ Tý đêm bằng giờ Tý sớm của ngày hôm sau", async () => {
  const goi = []; const ds = await G.soGio(async (dau) => { goi.push(dau); return lap(dau); }, { gender: -1, day: 15, month: 5, year: 1990, annual_year: 2026, tu_hoa_method: "nam_phai_viet" });
  assert.equal(ds.length, 13); assert.ok(goi.every((d) => d.name === ""));
  for (const x of ds) {
    assert.equal(x.truGio.split(" ")[1], x.ten.split(" ")[0]);
    assert.equal(x.loi.length, 6); for (const l of x.loi) { assert.ok(l.y.length > 20, `${x.ten} ${l.cung}`); assert.doesNotMatch(l.y, TIENG_ANH); }
    const [a, b] = x.khung.match(/\d\d:\d\d/g); const phut = x.gio * 60 + x.phut, p = (s) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
    assert.ok(phut >= p(a) && phut <= p(b), `${x.ten}: giờ mẫu nằm trong khung`);
  }
  assert.equal(new Set(ds.slice(0, 12).map((x) => x.menhChi)).size, 12, "12 giờ cho 12 cung Mệnh khác nhau");
  const sau = G.tomTat(lap({ gender: -1, day: 16, hour: 0 }));
  const { nhanRa, ...dem } = ds[12]; // so với giờ kề bên, chỉ có khi lập đủ bảng
  assert.ok(nhanRa.khac.every((k) => k.ten === "Hợi"));
  assert.deepEqual({ ...dem, ten: 0, khung: 0, gio: 0, phut: 0 }, { ...sau, ten: 0, khung: 0, gio: 0, phut: 0 });
});

// Kho giả giống localStorage, có thể giới hạn dung lượng.
function kho(dau = {}, gioiHan = Infinity) {
  const m = new Map(Object.entries(dau));
  return { get length() { return m.size; }, key: (i) => [...m.keys()][i], getItem: (k) => m.get(k) ?? null, removeItem: (k) => m.delete(k),
    setItem(k, v) { let n = k.length + String(v).length; for (const [a, b] of m) if (a !== k) n += a.length + b.length; if (n > gioiHan) throw new Error("QuotaExceededError"); m.set(k, String(v)); }, xem: () => Object.fromEntries(m) };
}
const ng = (id, name) => ({ id, name });

test("sao lưu: không bao giờ chứa khóa bí mật hay khóa lạ; khôi phục đúng nguyên văn", () => {
  const may = { "tuvi-so-la-so": '[{"name":"A"}]', "tuvi111.giaPha.v1": JSON.stringify([ng("p1", "A")]), "tuvi-chatgpt-reply:27245": "Lời luận", "tuvi-xem-gon": "1",
    "tuvi-cloud-key": "MAT-1", "tuvi-bridge-token": "MAT-2", "tuvi-gemini-worker-endpoint": "https://may-rieng.example", "khoa-la": "x", "tuvi-web-last-input": "{hỏng" };
  const tep = JSON.stringify(S.taoTep(kho(may), new Date("2026-12-24T00:00:00Z")));
  assert.doesNotMatch(tep, /MAT-1|MAT-2|may-rieng|khoa-la|hỏng/);
  const doc = S.docTep(tep), moi = kho({ "tuvi-cloud-key": "MAT-3" });
  S.khoiPhuc(moi, doc.duLieu, "thay");
  assert.deepEqual(moi.xem(), { "tuvi-cloud-key": "MAT-3", "tuvi-so-la-so": may["tuvi-so-la-so"], "tuvi111.giaPha.v1": may["tuvi111.giaPha.v1"], "tuvi-chatgpt-reply:27245": "Lời luận", "tuvi-xem-gon": "1" });
  assert.equal(S.keTomTat(doc.duLieu), "Sổ lá số (1), Gia phả (1), Luận giải ChatGPT đã dán (1), Cài đặt");
  // Tệp do người khác sửa: khóa lạ và khóa bí mật bị bỏ qua, tệp sai thì báo lỗi.
  const doi = S.docTep(JSON.stringify({ dinhDang: "tuvi111-sao-luu", duLieu: { "tuvi-cloud-key": "X", "tuvi-bridge-token": "X", "tuvi-xem-gon": "0", "tuvi-so-la-so": "{}", __proto__: "x" } }));
  assert.deepEqual(doi.duLieu, { "tuvi-xem-gon": "0" });
  for (const x of ["", "[]", "{}", '{"dinhDang":"khac","duLieu":{}}', '{"dinhDang":"tuvi111-sao-luu","duLieu":{}}']) assert.throws(() => S.docTep(x), /tệp/i, x);
});

test("sao lưu: gộp giữ mục đang có, thêm mục mới; hết chỗ chứa thì trả lại nguyên trạng", () => {
  const cu = { "tuvi111.giaPha.v1": JSON.stringify([ng("p1", "Tên đã sửa"), ng("p2", "B")]), "tuvi-so-la-so": '[{"name":"A"}]', "tuvi-xem-gon": "1" };
  const tep = { "tuvi111.giaPha.v1": JSON.stringify([ng("p1", "Tên cũ"), ng("p3", "C")]), "tuvi-so-la-so": '[{"name":"B"},{"name":"A"}]', "tuvi-xem-gon": "0", "tuvi.giaixam.bo": "quan-am" };
  const k = kho({ ...cu, "tuvi-cloud-key": "MAT" }); S.khoiPhuc(k, tep, "gop");
  assert.deepEqual(JSON.parse(k.getItem("tuvi111.giaPha.v1")), [ng("p1", "Tên đã sửa"), ng("p2", "B"), ng("p3", "C")]);
  assert.equal(k.getItem("tuvi-so-la-so"), '[{"name":"A"},{"name":"B"}]'); assert.equal(k.getItem("tuvi-xem-gon"), "1"); assert.equal(k.getItem("tuvi.giaixam.bo"), "quan-am"); assert.equal(k.getItem("tuvi-cloud-key"), "MAT");
  const chat = kho({ ...cu, "tuvi-cloud-key": "MAT" }, 260), truoc = chat.xem();
  assert.throws(() => S.khoiPhuc(chat, { ...tep, "tuvi-chatgpt-reply:1": "x".repeat(400) }, "gop"), /hết chỗ/);
  assert.deepEqual(chat.xem(), truoc);
});

test("ảnh lá số: vẽ đủ sao, chữ nằm trong ô của cung; chế độ ẩn không lộ họ tên, ngày giờ sinh", () => {
  const TEN = "Người Thử Ảnh";
  for (const [o, dem] of [[{ name: TEN }, 0], [{ name: TEN, year: 1984, month: 11, day: 3, hour: 23, gender: -1 }, 1], [{ name: TEN, year: 2001, month: 2, day: 9, hour: 14 }, 2]]) {
    const c = lap(o), chu = [], but = { measureText: (t) => ({ width: String(t).length * 11 }), fillRect() {}, strokeRect() {}, fillText(t, x, y) { chu.push([String(t), x, y]); } };
    const cv = A.ve(c, { canvas: { getContext: () => but } }), bo = A.boCuc(c, A.dongGiua(c, false).length);
    assert.equal(cv.width, 1640); assert.equal(cv.height, bo.cao); assert.ok(cv.width * cv.height < 16_000_000, "vừa giới hạn canvas của iPhone");
    const van = chu.map(([t]) => t.replace(/ \([MVĐBH]\)$/, ""));
    for (const p of c.palaces) for (const s of [...p.stars, ...p.annual_stars]) assert.ok(van.includes(s.saoTen), `mẫu ${dem} thiếu ${s.saoTen}`);
    for (const [t, x, y] of chu) assert.ok(x >= 20 && x <= 1620 && y > 20 && y < cv.height, t);
    assert.ok(van.includes(TEN));
    chu.length = 0; A.ve(c, { an: true, canvas: { getContext: () => but } });
    const an = chu.map(([t]) => t).join("\n"), h = c.heaven;
    for (const kin of [TEN, h.input_time, h.lunar_date, h.month_can_chi + " ·", h.day_can_chi + " ·"]) assert.ok(!kin || !an.includes(kin), `còn lộ ${kin}`);
    assert.ok(an.includes(h.year_can_chi));
  }
});

test("tra cứu: đủ sao, cách cục, thuật ngữ; tìm không dấu; ghi đúng chỗ trong lá số", () => {
  const c = lap({}), ds = T.tatCa(c), dem = (n) => ds.filter((x) => x.nhom === n).length;
  assert.equal(ds.length, 317); assert.deepEqual([dem("cach"), dem("cap"), dem("cung"), dem("napam"), dem("thuatngu")], [52, 24, 12, 30, T.THUAT_NGU.length]);
  for (const x of ds) { assert.ok(x.ten && x.y.length, x.ten); for (const [k, y] of x.y) { assert.ok(y.length > 2, `${x.ten} ${k}`); assert.doesNotMatch(y, TIENG_ANH); } }
  assert.equal(T.tim(ds, "thien dieu")[0].ten, "Thiên riêu"); assert.equal(T.tim(ds, "CU MON")[0].ten, "Cự môn"); assert.equal(T.tim(ds, "canh ngo")[0].ten, "Lộ Bàng Thổ"); assert.equal(T.tim(ds, "zzz").length, 0);
  assert.equal(ds.find((x) => x.ten === "Cự môn").noi, "Quan lộc (Tỵ)");
  assert.equal(T.tim(ds, "", "cua-toi").every((x) => x.noi), true); assert.equal(T.tim(ds, "", "sao").length, 109);
  const cuoi = ds.filter((x) => x.nhom === "napam"); assert.equal(cuoi[0].phu, "Giáp Tý, Ất Sửu"); assert.equal(cuoi[29].phu, "Nhâm Tuất, Quý Hợi");
  assert.equal(T.tatCa(null).length, 317, "chưa lập lá số vẫn tra được");
});
