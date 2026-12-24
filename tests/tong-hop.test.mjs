// Tab Tổng hợp: 7 chủ đề có lời, số liệu khớp lá số, câu so sánh đúng thế của hai bên, không lẫn tiếng Anh.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
const root = dirname(dirname(fileURLToPath(import.meta.url))), require = createRequire(import.meta.url);
const ctx = { console, document: { getElementById: () => null, addEventListener() {} } };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
for (const f of ["knowledge/y-nghia-sao.js", "knowledge/luan-cung.js", "cach-cuc.js", "la-so-mo-rong.js", "bat-tu-mo-rong.js", "offline-summary.js", "tong-hop.js"]) vm.runInContext(readFileSync(join(root, f), "utf8"), ctx, { filename: f });
const { TongHop, BatTuMoRong } = ctx, E = require("../engine-js/web-api.js");
const lap = (o = {}) => E.generateChart({ name: "", gender: 1, day: 15, month: 5, year: 1990, hour: 8, minute: 30, annual_year: 2026, ...o }).chart;
let seed = 20261224;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648), ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const ngau = () => lap({ gender: rnd() < 0.5 ? 1 : -1, day: ri(1, 28), month: ri(1, 12), year: ri(1930, 2025), hour: ri(0, 23), annual_year: ri(2024, 2040) });
const chu = (h) => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

test("đủ 7 chủ đề theo đúng thứ tự của bộ máy", () => {
  const ten = lap().combined_analysis.topics.map((t) => t.topic);
  assert.equal(ten.length, TongHop.CHU_DE.length);
  const mau = { "ban-than": /Bản thân/, "su-nghiep": /Sự nghiệp/, "tai-chinh": /Tài chính/, "hon-nhan": /Hôn nhân/, "gia-dinh": /Gia đình/, "suc-khoe": /Sức khỏe/, "xa-hoi": /xã hội/ };
  TongHop.CHU_DE.forEach((c, i) => assert.match(ten[i], mau[c.ma]));
});

test("300 lá số: mọi chủ đề có lời hai bên, không ô trống, không chữ lỗi, không tiếng Anh", () => {
  for (let k = 0; k < 300; k++) {
    const c = ngau();
    for (let i = 0; i < 7; i++) {
      const d = TongHop.doc(c, i), t = chu(TongHop.html(c, i));
      assert.doesNotMatch(t, /undefined|null|NaN|\[object|\.\.|,,|;\.| \.(?=\s|$)|\(\s*\)/, t.slice(0, 300));
      assert.doesNotMatch(t, /\b(element|support|preliminary|strength|balancing|warning|stem|branch|items|total|pillar)\b/i);
      if (d.boQua) { assert.equal(d.ma, "hon-nhan"); continue; }
      assert.ok(d.cung.length && d.cung.every((x) => x.chinh.every((s) => s.ten && s.y.length > 10)), d.ma);
      assert.ok(d.batTu.length >= 1 && d.batTu.every((x) => x.ten && x.y.length > 5), `${d.ma}: ${JSON.stringify(d.batTu)}`);
      assert.ok(d.ket.y.length > 20 && d.nenLam.length, d.ma);
    }
  }
});

test("tỉ trọng năm nhóm cộng lại 100% và hành của nhóm đúng vòng sinh khắc", () => {
  const c = lap(), n = TongHop.nhomSao(c.bazi);
  assert.ok(Math.abs(Object.values(n).reduce((a, g) => a + g.phan, 0) - 100) < 0.01);
  // Nhật chủ Canh Kim: Kim sinh Thủy, Kim khắc Mộc, Hỏa khắc Kim, Thổ sinh Kim.
  assert.deepEqual(Object.values(n).map((g) => `${g.ma} ${g.hanh}`), ["ty Kim", "thuc Thủy", "tai Mộc", "quan Hỏa", "an Thổ"]);
  assert.equal(n.tai.muc, "it"); assert.equal(n.ty.muc, "nhieu"); assert.equal(n.quan.the, "du");
});

test("câu so sánh: cùng thuận, cùng nhắc giữ, khác nhau", () => {
  assert.equal(TongHop.doiChieu("dua", "du")[0], "khop"); assert.equal(TongHop.doiChieu("giu", "thieu")[0], "giu");
  assert.equal(TongHop.doiChieu("dua", "thua")[0], "khac"); assert.equal(TongHop.doiChieu("giu", "du")[0], "khac");
  for (const c of [{}, ...TongHop.CHU_DE]) for (const a of ["dua", "giu", "ca", "trong"]) for (const b of ["du", "thieu", "thua", "xung", "binh"]) {
    const y = TongHop.doiChieu(a, b, c.loi)[1];
    assert.match(y, /[^.]\.$/); assert.doesNotMatch(y, /undefined|phải phải|nên nên|cần cần/i, `${c.ma} ${a} ${b}: ${y}`);
  }
  // Sức khỏe không dùng câu của việc làm ăn.
  assert.doesNotMatch(TongHop.doiChieu("dua", "du", TongHop.CHU_DE[5].loi)[1], /dồn sức/);
});

test("năm và chặng tuổi lấy đúng từ lá số", () => {
  const c = lap(), sn = TongHop.doc(c, 1), hn = TongHop.doc(c, 3), muoi = BatTuMoRong.moRong(c.bazi, 2026).muoiNam;
  const dong = (d, re) => d.thoiDiem.find((x) => re.test(x.ten))?.y;
  assert.equal(dong(sn, /cung Quan lộc/), "46–55 tuổi (2035–2044).");
  assert.equal(dong(sn, /Quan Sát/), muoi.filter((x) => ["Chính Quan", "Thất Sát"].includes(x.thapThan)).map((x) => `${x.nam} (${x.thapThan})`).join(", ") + ".");
  assert.equal(dong(hn, /^Năm xung chi ngày/), "2030."); // ngày Thìn, năm Canh Tuất
  assert.equal(dong(hn, /^Năm hợp với chi ngày/), "2029."); // ngày Thìn, năm Kỷ Dậu
});

test("nam xem Tài tinh, nữ xem Quan Sát; câu dành riêng cho nữ không hiện ở lá số nam", () => {
  assert.match(TongHop.doc(lap(), 3).batTu[0].ten, /^Tài tinh .*của nam/); assert.match(TongHop.doc(lap({ gender: -1 }), 3).batTu[0].ten, /^Quan Sát .*của nữ/);
  let gapNam = 0, gapNu = 0;
  for (let k = 0; k < 400; k++) {
    const c = ngau(), bai = ctx.OfflineReading.buildOfflineReading(c).markdown + chu(TongHop.html(c, 3)), nam = c.heaven.gender === "Nam";
    assert.doesNotMatch(bai, nam ? /Với nữ, / : /Với nam, /);
    if (nam && /Với nam, /.test(bai)) gapNam++; if (!nam && /Với nữ, /.test(bai)) gapNu++;
  }
  assert.ok(gapNam && gapNu, `${gapNam} ${gapNu}`);
});

test("trẻ dưới 16 tuổi: không đọc mục hôn nhân, nghề và tiền ghi rõ là thiên hướng, việc nên làm viết riêng cho trẻ", () => {
  const c = lap({ year: 2018 }), lon = lap();
  assert.match(TongHop.doc(c, 3).boQua, /mới 9 tuổi âm/);
  for (const i of [1, 2, 6]) assert.match(TongHop.doc(c, i).ghiChu, /thiên hướng/);
  for (const i of [0, 1, 2, 4, 5, 6]) { assert.match(TongHop.doc(c, i).nenLam.join(" "), /trẻ|tiêm/); assert.equal(TongHop.doc(lon, i).ghiChu, ""); assert.doesNotMatch(TongHop.doc(lon, i).nenLam.join(" "), /\btrẻ\b/); }
});
