// Ô tìm nhanh: gõ việc đời thường phải ra đúng mục; mọi mục trỏ tới tab, ô nhập, lựa chọn có thật.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), ".."), require = createRequire(import.meta.url), doc = (f) => readFileSync(join(root, f), "utf8");
globalThis.LichNgayTot = require("../lich-ngay-tot.js"); globalThis.XemViec = require("../xem-viec.js"); globalThis.VanKhan = require("../van-khan.js");
const T = require("../tim-nhanh.js"), M = require("../la-ban-mat.js"), html = doc("index.html");

test("việc thường hỏi ra đúng mục đầu tiên, có dấu hay không dấu", () => {
  const dau = (q) => T.tim(q)[0]?.ten;
  for (const [q, ten] of [["cưới", "Xem tuổi: Cưới hỏi"], ["giỗ", "Ngày giỗ sắp tới, nhắc giỗ"], ["hướng bếp", "Hướng bếp"], ["huong bep", "Hướng bếp"], ["làm nhà", "Tuổi làm nhà"], ["lo ban", "Thước Lỗ Ban"], ["la bàn", "La bàn phong thủy 24 sơn"],
    ["đổi ngày âm", "Đổi ngày âm sang dương, dương sang âm"], ["thai tue", "Thái Tuế, Tam sát, Ngũ Hoàng của năm"], ["xông đất", "Tuổi xông đất"], ["tử vi", "Lập lá số Tử Vi, Bát Tự"], ["rằm tháng bảy", "Văn khấn: Vu Lan, Rằm tháng Bảy (gia tiên)"], ["khai trương ngày tốt", "Ngày tốt: Khai trương, ký kết, giao dịch"]]) assert.equal(dau(q), ten, q);
  assert.deepEqual([...T.tim("")], []); assert.deepEqual([...T.tim("   ")], []); assert.deepEqual([...T.tim("zzz qqq")], []);
  assert.ok(!T.tim("cưới").some((m) => /cuối/.test(m.ten)), "gõ có dấu thì không lẫn từ khác dấu"); assert.ok(T.tim("giỗ").every((m) => !/\bgiờ/i.test(m.ten)));
  assert.ok(T.tim("cư").some((m) => /Cưới/.test(m.ten)), "gõ dở vẫn ra"); assert.ok(T.tim("huớng bếp").length, "bỏ dấu sai chỗ vẫn tìm được");
  assert.equal(T.tim("cưới").du, true); assert.equal(T.tim("tham lang").du, false, "không có mục chứa đủ hai từ thì ưu tiên tra từ điển sao");
});

test("mọi mục mở được: tab, ô nhập, biểu mẫu, mặt la bàn đều có trong trang", () => {
  const co = (id) => (html.match(new RegExp(`id="${id}"`, "g")) || []).length === 1, tab = new Set([...html.matchAll(/data-tab="([^"]+)"/g)].map((m) => m[1]));
  for (const m of T.MUC) {
    assert.ok(tab.has(m.tab), `${m.ten}: tab ${m.tab}`);
    for (const id of [m.lam.o, m.lam.gui, ...Object.keys(m.lam.gia || {})].filter(Boolean)) assert.ok(co(id), `${m.ten}: ${id}`);
    if (m.lam.mat) assert.ok(M.MAT.some((x) => x.ma === m.lam.mat), m.ten);
    if (m.lam.nhin) assert.ok(html.includes(`data-nhin="${m.lam.nhin}"`), m.ten);
    for (const [id, v] of Object.entries(m.lam.gia || {})) assert.match(html.slice(html.indexOf(`id="${id}"`)).split("</select>")[0], new RegExp(`value="${v}"`), `${m.ten}: ${v}`);
  }
  assert.deepEqual([...tab].filter((t) => !T.MUC.some((m) => m.tab === t)), [], "tab nào cũng tìm ra được");
  for (const id of ["timNhanh", "timNhanhDs", "ngayTotPurpose", "ngayTotForm", "xvViec", "xvForm", "vkLoai", "tcTim", "dtTim"]) assert.ok(co(id), id);
});

test("lối tắt khi chưa có lá số và nút mở tab đều trỏ tới tab có thật; nút tab xếp đúng thứ tự nhóm", () => {
  const thuTu = [...html.matchAll(/class="tab-button[^"]*" data-tab="([^"]+)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/data-mo-tab="([^"]+)"/g)) assert.ok(thuTu.includes(m[1]), m[1]);
  assert.deepEqual(thuTu, require("../tab-a11y.js").NHOM.flatMap(([, ds]) => ds), "phím mũi tên đi theo thứ tự nút trong trang, nên phải trùng thứ tự nhóm");
});
