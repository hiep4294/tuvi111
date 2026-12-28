import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const GX = require("../giai-xam.js");
const bo = require("../xam-quan-am.js");

test("bộ Quan Âm đủ 100 thẻ, mỗi thẻ 4 câu thơ, 4 câu âm và lời giải", () => {
  assert.equal(bo.the.length, 100);
  const hang = {};
  for (let n = 1; n <= 100; n++) {
    const t = GX.docThe(bo, n);
    assert.equal(t.so, n, `thẻ ${n} sai số`);
    assert.ok(["Thượng", "Trung", "Hạ"].includes(t.hang), `thẻ ${n} hạng ${t.hang}`);
    assert.equal(t.tho.length, 4, `thẻ ${n} thơ`);
    assert.equal(t.am.length, 4, `thẻ ${n} âm`);
    for (const c of t.tho) assert.ok(/^[㐀-鿿豈-﫿]{7}$/.test(c), `thẻ ${n} câu "${c}" không phải 7 chữ Hán`);
    for (const c of t.am) assert.equal(c.trim().split(/\s+/).length, 7, `thẻ ${n} âm "${c}" không đủ 7 tiếng`);
    assert.ok(t.tich && t.y.length > 10 && t.khuyen.length > 10, `thẻ ${n} thiếu lời giải`);
    hang[t.hang] = (hang[t.hang] || 0) + 1;
  }
  assert.deepEqual(hang, { "Thượng": 31, "Trung": 49, "Hạ": 20 });
});

test("bộ Quan Thánh đủ 100 thẻ, hạng sáu bậc, có lời khuyên theo nhóm", () => {
  const qt = require("../xam-quan-thanh.js");
  assert.equal(qt.the.length, 100);
  const dem = {};
  for (let n = 1; n <= 100; n++) {
    const t = GX.docThe(qt, n);
    assert.equal(t.so, n);
    assert.equal(t.tho.length, 4);
    for (const c of t.tho) assert.ok(/^[\u3400-\u9fff]{7}$/.test(c), `thẻ ${n} "${c}"`);
    for (const c of t.am) assert.equal(c.trim().split(/\s+/).length, 7, `thẻ ${n} âm "${c}"`);
    assert.ok(t.nhanHang, `thẻ ${n} thiếu lời theo hạng (${t.hang})`);
    assert.ok(t.y.length > 10 && t.khuyen.length > 10);
    dem[t.hang] = (dem[t.hang] || 0) + 1;
  }
  assert.equal(GX.docThe(qt, 1).tho[0], "巍巍獨步向雲間");
  assert.equal(dem["Thượng thượng"], 9);
  assert.equal(dem["Hạ hạ"], 19);
  assert.equal(GX.timBo("quan-thanh").soThe, 100);
  assert.ok(!GX.htmlThe(qt, GX.docThe(qt, 1)).includes(" ·  "), "không để trống tích");
});

test("bộ Thiên Hậu đủ 60 thẻ Giáp Tý, không ghi hạng", () => {
  const th = require("../xam-thien-hau.js");
  assert.equal(th.the.length, 60);
  const quẻ = new Set();
  for (let n = 1; n <= 60; n++) {
    const t = GX.docThe(th, n);
    assert.equal(t.so, n);
    assert.equal(t.hang, "");
    assert.equal(t.nhanHang, "");
    assert.match(t.tich, /^Quẻ \S+ \S+ \([\u4e00-\u9fff]{2}\)$/, `thẻ ${n} tích ${t.tich}`);
    quẻ.add(t.tich);
    assert.equal(t.tho.length, 4);
    for (const c of t.tho) assert.ok(/^[\u3400-\u9fff]{7}$/.test(c), `thẻ ${n} "${c}"`);
    for (const c of t.am) assert.equal(c.trim().split(/\s+/).length, 7, `thẻ ${n} âm "${c}"`);
    assert.ok(t.y.length > 10 && t.khuyen.length > 10);
  }
  assert.equal(quẻ.size, 60, "60 quẻ can chi khác nhau");
  assert.equal(GX.docThe(th, 1).tich, "Quẻ Giáp Tý (甲子)");
  assert.equal(GX.docThe(th, 60).tich, "Quẻ Quý Hợi (癸亥)");
  assert.equal(GX.docThe(th, 61), null);
  assert.equal(GX.timBo("thien-hau").soThe, 60);
  const h = GX.htmlThe(th, GX.docThe(th, 1));
  assert.ok(h.includes("<h2>Thẻ số 1 · Quẻ Giáp Tý (甲子)</h2>"), "tiêu đề bỏ hạng trống");
});

test("thẻ ngoài khoảng trả null, thẻ 1 đúng văn bản", () => {
  assert.equal(GX.docThe(bo, 0), null);
  assert.equal(GX.docThe(bo, 101), null);
  assert.equal(GX.docThe(bo, 2.5), null);
  const t = GX.docThe(bo, 1);
  assert.equal(t.tho[0], "開天開地作良縁");
  assert.equal(t.am[0], "Khai thiên khai địa tác lương duyên");
});

test("rút ngẫu nhiên luôn trong 1..soThe và đều", () => {
  let x = 0;
  const seq = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
  const dem = new Array(101).fill(0);
  for (let i = 0; i < 20000; i++) dem[GX.rutNgauNhien(100, seq)]++;
  assert.equal(dem[0], 0);
  for (let n = 1; n <= 100; n++) assert.ok(dem[n] > 100, `số ${n} quá ít`);
  for (let i = 0; i < 2000; i++) { const s = GX.rutNgauNhien(100); assert.ok(s >= 1 && s <= 100); }
});

test("HTML thoát ký tự đặc biệt, trang có tab và script", () => {
  const h = GX.htmlThe({ ten: "<b>", thuongDung: "x", nguon: "y" }, { so: 1, hang: "Trung", tich: "<i>", tho: ["a"], am: ["b"], y: "<script>", khuyen: "k", nhanHang: "" });
  assert.ok(!/<script>|<b>|<i>/.test(h));
  const html = readFileSync(join(root, "index.html"), "utf8");
  assert.match(html, /data-tab="xinxam"/);
  assert.match(html, /id="xxForm"/);
  assert.match(readFileSync(join(root, "tab-lazy.js"), "utf8"), /giai-xam\.js\?v=/);
  assert.equal(GX.timBo("quan-am").soThe, 100);
});

test("sao chép lời giải và nhớ bộ xăm đã chọn", () => {
  const t = GX.docThe(bo, 1);
  const chu = GX.vanBanThe(bo, t);
  assert.ok(chu.startsWith(bo.ten + ": Thẻ số 1"));
  assert.ok(chu.includes(t.tho[0]) && chu.includes(t.am[0]) && chu.includes("Lời khuyên: " + t.khuyen));
  assert.ok(!chu.includes("<"), "không có thẻ HTML");
  const kho = new Map();
  const giaLap = { getItem: (k) => kho.get(k) ?? null, setItem: (k, v) => kho.set(k, v) };
  assert.equal(GX.docBoDaChon(giaLap), null);
  GX.luuBoDaChon(giaLap, "thien-hau");
  assert.equal(GX.docBoDaChon(giaLap), "thien-hau");
  GX.luuBoDaChon(giaLap, "khong-co");
  assert.equal(GX.docBoDaChon(giaLap), "thien-hau", "không lưu mã lạ");
  kho.set("tuvi.giaixam.bo", "<script>");
  assert.equal(GX.docBoDaChon(giaLap), null, "bỏ qua giá trị lạ trong bộ nhớ");
  const hong = { getItem: () => { throw new Error("x"); }, setItem: () => { throw new Error("x"); } };
  assert.equal(GX.docBoDaChon(hong), null);
  GX.luuBoDaChon(hong, "quan-am");
});

test("đường link tới thẻ xăm: mã hóa và chỉ nhận giá trị hợp lệ", () => {
  assert.equal(GX.maLink("quan-thanh", 7), "#xam=quan-thanh-7");
  assert.deepEqual(GX.giaiMaLink("#xam=quan-thanh-7"), { ma: "quan-thanh", so: 7 });
  assert.deepEqual(GX.giaiMaLink(GX.maLink("thien-hau", 60)), { ma: "thien-hau", so: 60 });
  for (const h of ["#xam=thien-hau-61", "#xam=quan-am-0", "#xam=khong-co-1", "#xam=quan-am-1x", "#la-so=abc", "", null, "#xam=quan-am-1&x=<b>"]) {
    assert.equal(GX.giaiMaLink(h), null, String(h));
  }
});

test("lịch sử thẻ xăm: mới nhất trước, bỏ trùng, tối đa 20, bỏ dữ liệu hỏng", () => {
  const m = new Map();
  const kho = { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
  const G = require("../giai-xam.js");
  G.themLichSu(kho, "quan-am", 5, 1);
  G.themLichSu(kho, "thien-hau", 60, 2);
  G.themLichSu(kho, "quan-am", 5, 3);
  assert.deepEqual(G.docLichSu(kho).map((x) => `${x.ma}-${x.so}`), ["quan-am-5", "thien-hau-60"]);
  for (let i = 1; i <= 30; i++) G.themLichSu(kho, "quan-thanh", i, 10 + i);
  assert.equal(G.docLichSu(kho).length, 20);
  m.set("tuvi.giaixam.lichsu", JSON.stringify([{ ma: "thien-hau", so: 61, t: 1 }, { ma: "x", so: 1, t: 1 }, { ma: "quan-am", so: 1, t: 1 }]));
  assert.deepEqual(G.docLichSu(kho).map((x) => x.so), [1]);
  m.set("tuvi.giaixam.lichsu", "{hỏng");
  assert.deepEqual(G.docLichSu(kho), []);
  G.xoaLichSu(kho);
  assert.deepEqual(G.docLichSu(kho), []);
});

test("bộ Huỳnh Đại Tiên đủ 100 thẻ, hạng năm bậc, có tích và lời giải", () => {
  const hd = require("../xam-huynh-dai-tien.js");
  assert.equal(hd.the.length, 100);
  const dem = {};
  for (let n = 1; n <= 100; n++) {
    const t = GX.docThe(hd, n);
    assert.equal(t.so, n);
    assert.equal(t.tho.length, 4);
    assert.equal(t.am.length, 4);
    for (const c of t.tho) assert.ok(/^[\u3400-\u9fff]{7}$/.test(c), `thẻ ${n} "${c}"`);
    for (const c of t.am) assert.equal(c.trim().split(/\s+/).length, 7, `thẻ ${n} âm "${c}"`);
    assert.ok(t.nhanHang, `thẻ ${n} thiếu lời theo hạng (${t.hang})`);
    assert.match(t.tich, /\([\u3400-\u9fff]+\)$/, `thẻ ${n} tích ${t.tich}`);
    assert.ok(t.y.length > 10 && t.khuyen.length > 10, `thẻ ${n} thiếu lời giải`);
    dem[t.hang] = (dem[t.hang] || 0) + 1;
  }
  assert.equal(GX.docThe(hd, 1).tho[0], "靈籤求得第一枝");
  assert.equal(GX.docThe(hd, 1).hang, "Thượng thượng");
  assert.equal(dem["Thượng thượng"], 3);
  assert.equal(GX.timBo("huynh-dai-tien").soThe, 100);
});

test("bộ Lữ Tổ đủ 60 thẻ, can chi theo vòng Giáp Tý, không ghi hạng", () => {
  const lt = require("../xam-lu-to.js");
  assert.equal(lt.the.length, 60);
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  for (let n = 1; n <= 60; n++) {
    const t = GX.docThe(lt, n);
    assert.equal(t.so, n);
    assert.equal(t.hang, "");
    assert.ok(t.tich.startsWith(`Quẻ ${CAN[(n - 1) % 10]} ${CHI[(n - 1) % 12]} (`), `thẻ ${n} tích ${t.tich}`);
    for (const c of t.tho) assert.ok(/^[\u3400-\u9fff]{7}$/.test(c), `thẻ ${n} "${c}"`);
    for (const c of t.am) assert.equal(c.trim().split(/\s+/).length, 7, `thẻ ${n} âm "${c}"`);
    assert.ok(t.y.length > 10 && t.khuyen.length > 10);
    assert.ok(!/undefined/.test(GX.vanBanThe(lt, t)));
  }
  assert.equal(GX.timBo("lu-to").soThe, 60);
});

test("ô chọn bộ xăm trong trang có đủ mọi bộ trong danh sách", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  for (const b of GX.DANH_SACH) assert.ok(html.includes(`<option value="${b.ma}">`), `thiếu ${b.ma}`);
});

test("nhãn xác minh lấy theo mã bộ và có ở cuối văn bản sao chép", () => {
  const qt = require("../xam-quan-thanh.js");
  const chua = "Chưa xác minh: thơ chữ Hán chép theo bản lưu truyền, mới đối chiếu âm Hán Việt với một nguồn.";
  for (const [data, lop, nhan] of [[bo, "chua", chua], [qt, "du", "Đã đối chiếu hai nguồn."]]) {
    const the = GX.docThe(data, 1);
    assert.ok(GX.htmlThe(data, the).includes('<p class="xac-minh ' + lop + '">' + nhan + '</p>'));
    assert.equal(GX.vanBanThe(data, the).split("\n").at(-1), nhan);
  }
  const moi = GX.timBo("chu-sinh");
  assert.equal(moi.ten, "Chú Sinh Nương Nương (30 thẻ cầu con)");
  assert.equal(moi.xacMinh, "Chưa xác minh: mới có một nguồn (goodfate.tw), chưa so được với bản in ở miếu.");
  assert.ok(GX.DANH_SACH.every((b) => /^(Chưa xác minh|Đã đối chiếu)/.test(b.xacMinh)));
});

test("bộ Nguyệt Lão đủ 100 thẻ, mỗi câu thơ khớp số âm Hán Việt", () => {
  const nl = require("../xam-nguyet-lao.js");
  assert.equal(nl.the.length, 100);
  for (let n = 1; n <= 100; n++) {
    const t = GX.docThe(nl, n);
    assert.equal(t.so, n);
    assert.equal(t.hang, "");
    assert.ok(t.tich.length > 2, `thẻ ${n} thiếu xuất xứ`);
    assert.equal(t.tho.length, t.am.length, `thẻ ${n} số câu`);
    t.tho.forEach((c, i) => assert.equal(c.replace(/[^\u3400-\u9fff]/g, "").length, t.am[i].trim().split(/\s+/).length, `thẻ ${n} câu ${i + 1}`));
    assert.ok(t.y.length > 10 && t.khuyen.length > 10);
    assert.ok(!/undefined/.test(GX.vanBanThe(nl, t)));
  }
  assert.equal(nl.the[0].split("|")[3], "關關雎鳩 / 在河之洲 / 窈窕淑女 / 君子好逑");
  assert.equal(GX.timBo("nguyet-lao").soThe, 100);
});
