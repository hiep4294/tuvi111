// Giữ chỗ cho các lỗi trình bày đã sửa ở bản 1.36: ô ẩn vẫn hiện, số thập phân dấu chấm, năm sinh để trống, nút trùng.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const doc = (f) => readFileSync(join(root, f), "utf8");
const html = doc("index.html");

test("thuộc tính hidden luôn thắng các kiểu hiển thị khác", () => {
  assert.match(doc("styles.css"), /^\[hidden\] \{ display: none !important; \}/m);
  for (const tep of ["styles.css", "styles-lich.css", "styles-autonomous.css"]) {
    // Khối in được phép ép hiện cả tab đang mở; ngoài ra không quy tắc nào được ép hiện.
    const ngoaiIn = doc(tep).replace(/@media print[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "");
    for (const m of ngoaiIn.matchAll(/([^{}]+)\{[^}]*display:\s*(?!none)([a-z-]+) !important/g)) assert.match(m[1], /\.lich-check/, `${tep}: ${m[1].trim()}`);
  }
});

test("số thập phân hiện ra màn hình dùng dấu phẩy", () => {
  // toFixed ra dấu chấm. Chỗ nào in cho người đọc phải đổi sang dấu phẩy; tọa độ hình vẽ thì được để nguyên.
  const DUOC_PHEP = {
    "la-ban-ui.js": 1, // n1(): tọa độ SVG
  };
  for (const tep of ["app.js", "la-so-ui.js", "lich-ui.js", "van-han-ui.js", "tien-ich-3-ui.js", "gio-sinh.js", "tong-hop.js", "gia-pha.js", "kinh-dich.js", "van-khan.js", "sao-luu.js", "tra-sao.js", "hop-hon.js", "la-ban.js", "la-ban-ui.js"]) {
    const thieu = [...doc(tep).matchAll(/\.toFixed\([^)]*\)(?!\.replace\("\.", ","\))/g)].length;
    assert.equal(thieu, DUOC_PHEP[tep] || 0, `${tep}: còn ${thieu} chỗ toFixed chưa đổi dấu phẩy`);
  }
});

test("Hướng hợp, So giờ sinh, La bàn tự lấy ngày sinh mỗi lần mở tab, trừ khi người dùng đã sửa", () => {
  assert.match(doc("lich-ui.js"), /data-tab="huong"\]'\)\?\.addEventListener\("click", layNamSinh\)/);
  assert.match(doc("lich-ui.js"), /huongTuSua \? null : birthInfo\(\)/);
  assert.match(doc("gio-sinh.js"), /data-tab="giosinh"\]'\)\?\.addEventListener\("click", \(\) => \{ if \(!tuSua\) layTuForm\(\); \}\)/);
  assert.match(doc("la-ban-ui.js"), /tuSua \? null : window\.LichUI\?\.thongTinSinh\?\.\(\)/);
});

test("mỗi tab chỉ có một nút In; nút in riêng mang lớp lich-print để app không thêm nút thứ hai", () => {
  assert.match(html, /<button[^>]*id="vkIn"[^>]*class="[^"]*\blich-print\b|<button[^>]*class="[^"]*\blich-print\b[^"]*"[^>]*id="vkIn"/);
  const tabLaBan = html.slice(html.indexOf('id="tab-laban"'), html.indexOf('id="tab-giapha"'));
  assert.match(html, /id="tab-laban" class="tab-panel" data-khong-in/); assert.equal((tabLaBan.match(/In \/ Lưu PDF/g) || []).length, 1);
});

test("nhãn chỉ có chú thích khi rê chuột thì bấm vào cũng hiện, để dùng được trên điện thoại", () => {
  assert.match(doc("app.js"), /closest\?\.\("\[data-nghia\]"\); if \(n\) toast\(n\.dataset\.nghia\)/);
  for (const tep of ["van-han-ui.js", "tien-ich-3-ui.js"]) assert.match(doc(tep), /data-nghia="/, tep);
});
