// Lời nhắc giờ đồng hồ thời trước: mốc khớp dữ liệu múi giờ, trừ giờ qua nửa đêm, nhớ giờ đã trừ, không tự trừ.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url), root = join(dirname(fileURLToPath(import.meta.url)), "..");
const G = require("../gio-cu.js"), doc = (f) => readFileSync(join(root, f), "utf8");

test("mốc đổi giờ khớp dữ liệu múi giờ Asia/Ho_Chi_Minh trong máy, từng ngày 1940–1980", () => {
  const f = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Ho_Chi_Minh", timeZoneName: "longOffset" });
  for (let t = Date.UTC(1940, 0, 1, 5); t < Date.UTC(1980, 0, 1); t += 86400000) { // giữa trưa giờ Việt Nam
    const d = new Date(t), iso = d.toISOString().slice(0, 10), lech = Number(/GMT\+0?(\d+)/.exec(f.formatToParts(d).find((p) => p.type === "timeZoneName").value)[1]) - 7;
    assert.equal(G.tim(iso)?.tru ?? 0, lech, iso);
  }
  for (const x of ["", null, undefined, "abc", "1965-5-6", "19650506"]) assert.equal(G.tim(x), null);
});

test("trừ giờ: qua nửa đêm, qua tháng, qua năm, năm nhuận; trả lại ra đúng giờ cũ", () => {
  assert.deepEqual(G.truGio("1965-05-06", 8, 30, 1), { iso: "1965-05-06", gio: 7, phut: 30 });
  assert.deepEqual(G.truGio("1960-01-01", 0, 30, 1), { iso: "1959-12-31", gio: 23, phut: 30 });
  assert.deepEqual(G.truGio("1964-03-01", 0, 0, 1), { iso: "1964-02-29", gio: 23, phut: 0 });
  assert.deepEqual(G.truGio("1945-05-01", 1, 15, 2), { iso: "1945-04-30", gio: 23, phut: 15 });
  for (let gio = 0; gio < 24; gio++) { const a = G.truGio("1970-01-01", gio, 5, 1); assert.deepEqual(G.truGio(a.iso, a.gio, a.phut, -1), { iso: "1970-01-01", gio, phut: 5 }); }
});

// Trang giả tối thiểu để chạy phần giao diện: ba ô nhập, một khung nhắc.
function trang(iso, gio, phut, kho) {
  const nut = () => { const n = { nghe: {}, hidden: false, textContent: "", value: "", addEventListener(s, f) { (n.nghe[s] ||= []).push(f); }, dispatchEvent(e) { (n.nghe[e.type] || []).forEach((f) => f(e)); }, insertAdjacentElement() {} }; return n; };
  const o = { d: nut(), h: nut(), m: nut(), sau: nut() }, chu = nut(), bam = nut(), khung = { querySelector: (s) => (s === "p" ? chu : bam) };
  Object.assign(o.d, { value: iso }); Object.assign(o.h, { value: gio }); Object.assign(o.m, { value: phut });
  const capNhat = G.gan({ getElementById: (id) => o[id] || null, createElement: () => khung }, { id: "x", ngay: "d", gio: "h", phut: "m", sau: "sau" }, kho);
  return { o, chu, khung, capNhat, bam: () => bam.nghe.click.forEach((f) => f()), nut: bam, dat(i, g, p) { o.d.value = i; o.h.value = g; o.m.value = p; capNhat(); } };
}
const khoGia = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), m }; };
globalThis.Event ??= class { constructor(t) { this.type = t; } };

test("giao diện: chỉ nhắc khi ngày nằm trong các năm lệch, bấm mới trừ, mở lại không nhắc trừ lần nữa, trả lại được", () => {
  const kho = khoGia(), t = trang("1965-05-06", "8", "30", kho);
  assert.equal(t.khung.hidden, false); assert.match(t.chu.textContent, /miền Nam nhanh hơn giờ hiện nay 1 giờ.*canh giờ/); assert.equal(t.nut.textContent, "Trừ 1 giờ, còn 07:30");
  assert.equal(t.o.h.value, "8", "chưa bấm thì giờ giữ nguyên");
  t.bam();
  assert.deepEqual([t.o.d.value, t.o.h.value, t.o.m.value], ["1965-05-06", "7", "30"]); assert.match(t.chu.textContent, /^Đã trừ 1 giờ.*07:30\.$/); assert.equal(t.nut.textContent, "Trả lại 08:30");
  const sau = trang("1965-05-06", "7", "30", kho); // mở trang lần sau, dữ liệu máy còn nguyên
  assert.match(sau.chu.textContent, /^Đã trừ 1 giờ/);
  sau.bam(); assert.equal(sau.o.h.value, "8"); assert.match(sau.nut.textContent, /^Trừ 1 giờ/); assert.deepEqual(G.doc(kho), []);
  for (const [i, an] of [["1959-12-31", true], ["1960-01-01", false], ["1975-06-12", false], ["1975-06-13", true], ["1994-02-09", true], ["", true]]) { t.dat(i, "8", "30"); assert.equal(t.khung.hidden, an, i); }
  t.dat("1965-05-06", "", ""); assert.equal(t.khung.hidden, false); assert.equal(t.nut.hidden, true, "chưa chọn giờ thì chưa có nút trừ");
  t.dat("1960-01-01", "0", "30"); assert.equal(t.nut.textContent, "Trừ 1 giờ, còn 23:30 ngày 31/12/1959"); t.bam();
  assert.equal(t.o.d.value, "1959-12-31"); assert.equal(t.khung.hidden, false, "đã ra khỏi khoảng năm vẫn trả lại được"); t.bam(); assert.equal(t.o.d.value, "1960-01-01"); assert.equal(t.o.h.value, "0");
});

test("dữ liệu nhớ bị hỏng hoặc trình duyệt chặn lưu thì lời nhắc vẫn chạy", () => {
  for (const hong of ["{", "5", '[1,null,"x","1965-05-06T07:30|9"]', '{"a":1}']) { const kho = khoGia(); kho.setItem(G.KHOA, hong); assert.deepEqual(G.doc(kho), []); assert.match(trang("1965-05-06", "7", "30", kho).nut.textContent, /^Trừ 1 giờ/); }
  const chan = { getItem() { throw new Error("chặn"); }, setItem() { throw new Error("chặn"); } }, t = trang("1945-05-06", "8", "0", chan);
  assert.equal(t.nut.textContent, "Trừ 2 giờ, còn 06:00"); t.bam(); assert.equal(t.o.h.value, "6");
});

test("giờ lấy từ bảng So giờ sinh đã là giờ hiện nay: không nhắc trừ, đổi giờ khác thì nhắc lại", () => {
  const cuKho = Object.getOwnPropertyDescriptor(globalThis, "localStorage"), kho = khoGia();
  Object.defineProperty(globalThis, "localStorage", { value: kho, configurable: true, writable: true });
  try {
    G.laGioNay("1965-05-06", 9, 0); G.laGioNay("1994-02-09", 9, 0);
    assert.deepEqual(G.doc(kho), ["1965-05-06T09:00|0"], "ngày thường thì không cần nhớ");
    const t = trang("1965-05-06", "9", "0", kho); assert.equal(t.khung.hidden, true);
    t.dat("1965-05-06", "9", "1"); assert.equal(t.khung.hidden, false); assert.equal(t.nut.textContent, "Trừ 1 giờ, còn 08:01");
    for (let i = 0; i < 60; i++) G.laGioNay("1966-01-01", i % 24, i); assert.equal(G.doc(kho).length, 50, "chỉ giữ 50 giờ gần nhất");
  } finally { if (cuKho) Object.defineProperty(globalThis, "localStorage", cuKho); else delete globalThis.localStorage; }
});

test("nối vào trang: tải ngay khi mở, có trong bộ nhớ ngoại tuyến, trong bản sao lưu; giờ từ bảng So giờ sinh không bị nhắc trừ", () => {
  assert.match(doc("index.html"), /nhap-am-lich\.js\?v=[\d.]+" defer><\/script>\s*<script src="gio-cu\.js\?v=1\.0\.0" defer>/);
  assert.match(doc("service-worker.js"), /"\.\/gio-cu\.js"/); assert.match(doc("service-worker.js"), /\|gio-cu\\\.js\|/);
  assert.ok(require("../sao-luu.js").KHOA.some((x) => x.khoa === G.KHOA && x.kieu === "ds"));
  assert.match(doc("nhap-am-lich.js"), /root\.GioCu\?\.capNhat\?\.\(\)/);
  assert.match(doc("gio-sinh.js"), /root\.GioCu\?\.laGioNay\?\.\(\$\("birthDate"\)\.value, g\.gio, g\.phut\);/);
});
