import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import vm from "node:vm";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const doc = (f) => readFileSync(join(root, f), "utf8");
const html = doc("index.html");
const the = (id) => html.match(new RegExp(`<(?:input|select)\\b[^>]*\\bid="${id}"[^>]*>`))[0];

// Chạy app.js thật với các ô nhập giả; <select> giả chỉ nhận giá trị có trong danh sách như trình duyệt.
function napApp(luuSan = {}) {
  const o = {};
  const oNhap = (id, value = "") => (o[id] = { value });
  const oChon = (id) => {
    let ds = [], v = "";
    o[id] = {
      set innerHTML(s) { ds = [...s.matchAll(/<option value="([^"]*)">/g)].map((m) => m[1]); v = ds[0] ?? ""; },
      get luaChon() { return ds; },
      get value() { return v; },
      set value(x) { v = ds.includes(String(x)) ? String(x) : ""; },
    };
  };
  oNhap("name"); oNhap("gender", "-1"); oNhap("birthDate"); oNhap("annualYear", "2026"); oNhap("tuHoaMethod", "nam_phai_viet");
  oChon("birthHour"); oChon("birthMinute");
  const ctx = {
    console, setTimeout, clearTimeout,
    document: { getElementById: (id) => o[id] || null, querySelectorAll: () => [], querySelector: () => null },
    localStorage: { getItem: (k) => luuSan[k] ?? null, setItem() {}, removeItem() {} },
    navigator: {}, location: { protocol: "http:", hash: "" }, addEventListener() {},
  };
  ctx.window = ctx;
  vm.runInNewContext(doc("app.js"), ctx, { filename: "app.js" });
  ctx.populateTime24Selects();
  ctx.restoreProfile();
  return { ctx, o };
}
const thuan = (x) => JSON.parse(JSON.stringify(x));

test("trang công khai không điền sẵn dữ liệu cá nhân", () => {
  assert.doesNotMatch(the("name"), /\bvalue=/);
  assert.match(the("name"), /placeholder=/);
  assert.doesNotMatch(the("birthDate"), /\bvalue=/);
  for (const id of ["birthDate", "birthHour", "birthMinute"]) assert.match(the(id), /\brequired\b/, id);
});

test("mở trang lần đầu: giờ, phút để trống; thiếu ô nào thì báo ô đó, không coi là 0 giờ 0 phút", () => {
  const { ctx, o } = napApp();
  assert.equal(o.birthHour.value, "");
  assert.equal(o.birthMinute.value, "");
  assert.equal(o.birthHour.luaChon.length, 25);
  assert.equal(o.birthMinute.luaChon.length, 61);
  assert.throws(() => ctx.parseForm(), /chọn ngày sinh/);
  o.birthDate.value = "1990-01-15";
  assert.throws(() => ctx.parseForm(), /chọn giờ sinh/);
  o.birthHour.value = "0";
  assert.throws(() => ctx.parseForm(), /chọn phút sinh/);
  o.birthMinute.value = "0";
  const f = ctx.parseForm();
  assert.deepEqual([f.year, f.month, f.day, f.hour, f.minute], [1990, 1, 15, 0, 0]);
});

test("người dùng cũ: hồ sơ và lần nhập trước vẫn khôi phục đủ", () => {
  const lanTruoc = { name: "Nguyễn Văn A", gender: 1, day: 15, month: 1, year: 1990, hour: 0, minute: 5, annual_year: 2025, tu_hoa_method: "toan_thu" };
  const a = napApp({ "tuvi-web-last-input": JSON.stringify(lanTruoc) });
  assert.deepEqual(thuan(a.ctx.parseForm()), lanTruoc);
  // Hồ sơ đời cũ chỉ lưu "time", không có hour/minute.
  const b = napApp({ "tuvi-web-profile": JSON.stringify({ name: "B", gender: -1, date: "1988-12-01", time: "23:07" }) });
  const f = b.ctx.parseForm();
  assert.deepEqual([f.year, f.month, f.day, f.hour, f.minute, f.gender], [1988, 12, 1, 23, 7, -1]);
  // Hồ sơ thiếu giờ: để trống cho người dùng chọn.
  const c = napApp({ "tuvi-web-profile": JSON.stringify({ date: "1988-12-01", hour: "", minute: null }) });
  assert.equal(c.o.birthHour.value, "");
  assert.throws(() => c.ctx.parseForm(), /chọn giờ sinh/);
});

test("năm lưu niên mặc định theo giờ Việt Nam", () => {
  const { ctx } = napApp();
  assert.equal(ctx.namHienTaiVN(new Date("2026-12-31T16:59:59Z")), 2026);
  assert.equal(ctx.namHienTaiVN(new Date("2026-12-31T17:00:00Z")), 2027);
  assert.equal(ctx.namHienTaiVN(new Date("2026-12-31T17:30:00Z")), 2027);
  assert.match(doc("app.js"), /\$\("annualYear"\)\.value = String\(namHienTaiVN\(\)\);\s*restoreProfile\(\);/, "dữ liệu đã lưu phải ghi đè năm mặc định");
  assert.match(the("annualYear"), /value="\d{4}"/, "giữ giá trị dự phòng khi JS lỗi");
});

test("chia sẻ link và sổ lá số: ô giờ, phút trống không thành 0", () => {
  const CS = require("../chia-se.js"), S = require("../so-la-so.js");
  const { ctx, o } = napApp();
  o.birthDate.value = "1990-01-15";
  const trong = CS.docForm(ctx.document);
  assert.equal(trong.hour, null);
  assert.equal(trong.minute, null);
  assert.throws(() => S.them([], trong), /chưa hợp lệ/);
  assert.equal(CS.giaiMa(CS.maHoa(trong)), null);
  o.birthHour.value = "0"; o.birthMinute.value = "0";
  const du = CS.docForm(ctx.document);
  assert.deepEqual([du.hour, du.minute], [0, 0]);
  assert.equal(S.them([], du).length, 1);
  // Bản ghi hỏng (giờ rỗng) trong máy bị bỏ qua, bản ghi đủ vẫn đọc được.
  const kho = { getItem: () => JSON.stringify([{ ...du, hour: "" }, { ...du, minute: null }, du]) };
  assert.equal(S.doc(kho).length, 1);
});

test("hợp hôn: ô giờ của người kia để trống thì báo lỗi, không lập lá số 0 giờ", async () => {
  const o = {};
  const so = (v) => ({ value: v, valueAsNumber: v === "" ? NaN : Number(v) });
  Object.assign(o, { hhName: { value: "B" }, hhDate: { value: "1992-02-20" }, hhHour: so(""), hhMinute: so("0"), hhGender: { value: "1" }, hhResult: { innerHTML: "" } });
  let gui; const lap = [], bao = [];
  o.hhForm = { dataset: {}, addEventListener: (_, f) => { gui = f; }, querySelector: () => ({ disabled: false }) };
  const ctx = {
    toast: (m) => bao.push(m), localStorage: { getItem: () => null, setItem() {} },
    TuviHopHonHost: { chart: () => ({ heaven: {} }), lap: async (x) => { lap.push(x); return { heaven: {} }; } },
  };
  ctx.self = ctx;
  vm.runInNewContext(doc("hop-hon.js"), ctx, { filename: "hop-hon.js" });
  ctx.HopHon.ganGiaoDien({ getElementById: (id) => o[id] || null });
  await gui({ preventDefault() {} });
  assert.equal(lap.length, 0);
  assert.match(bao[0], /chưa hợp lệ/);
  o.hhHour = so("0");
  await gui({ preventDefault() {} });
  assert.equal(lap.length, 1);
  assert.equal(lap[0].hour, 0);
});
