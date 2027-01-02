// Giữ chỗ cho các lỗi trình bày đã sửa ở bản 1.36: ô ẩn vẫn hiện, số thập phân dấu chấm, năm sinh để trống, nút trùng.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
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
    "la-ban-mat.js": 1, // n1(): tọa độ SVG
  };
  for (const tep of ["app.js", "la-so-ui.js", "lich-ui.js", "van-han-ui.js", "tien-ich-3-ui.js", "gio-sinh.js", "tong-hop.js", "gia-pha.js", "kinh-dich.js", "van-khan.js", "sao-luu.js", "tra-sao.js", "hop-hon.js", "la-ban.js", "la-ban-ui.js", "la-ban-mat.js", "la-kinh.js", "bau-troi.js"]) {
    const thieu = [...doc(tep).matchAll(/\.toFixed\([^)]*\)(?!\.replace\("\.", ","\))/g)].length;
    assert.equal(thieu, DUOC_PHEP[tep] || 0, `${tep}: còn ${thieu} chỗ toFixed chưa đổi dấu phẩy`);
  }
});

test("Hướng hợp, So giờ sinh, La bàn tự lấy ngày sinh mỗi lần mở tab, trừ khi người dùng đã sửa", () => {
  assert.match(doc("lich-ui.js"), /data-tab="huong"\]'\)\?\.addEventListener\("click", \(\) => \{ layNamSinh\(\); renderHuong\(\); \}\)/, "lấy năm sinh xong phải tính luôn, kẻo ô có năm mà khung kết quả vẫn báo thiếu");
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

test("tiết khí rơi sát nửa đêm: ngày bắt đầu đúng theo giờ Việt Nam, trực đổi theo", () => {
  const L = require("../lich-ngay-tot.js"), B = require("../engine-js/bazi.js"), P = require("../engine-js/py.js");
  // Giờ Việt Nam của từng tiết lấy từ thư viện lunar-javascript (bớt một giờ so với Bắc Kinh).
  const MOC = [["Lập thu", 8, 8, 1969, "00:14"], ["Mang chủng", 6, 6, 1989, "00:05"], ["Lập hạ", 6, 5, 1998, "00:03"], ["Bạch lộ", 8, 9, 2014, "00:01"], ["Thanh minh", 5, 4, 2034, "00:06"]];
  for (const [ten, d, m, y, gio] of MOC) {
    const jd = L.jdFromDate(d, m, y);
    assert.equal(L.tietKhi(jd).toLowerCase(), ten.toLowerCase(), `${ten} ${d}/${m}/${y} lúc ${gio}`);
    assert.notEqual(L.tietKhi(jd - 1).toLowerCase(), ten.toLowerCase(), `hôm trước ${ten} ${y}`);
    const [d0, m0, y0] = L.jdToDate(jd - 1);
    assert.equal(L.analyzeDay(d, m, y).truc.ten, L.analyzeDay(d0, m0, y0).truc.ten, `ngày vào tiết lặp lại trực hôm trước, ${ten} ${y}`);
  }
  // Bảng số chép đúng từ phần Bát Tự (các số hạng từ 200 trở lên).
  const bang = (tep, re) => JSON.parse(re.exec(doc(tep))[1].replace(/,\s*\]/g, "]"));
  assert.deepEqual(bang("lich-ngay-tot.js", /VSOP_L0 = (\[[\s\S]*?\n {2}\]);/), bang("engine-js/bazi.js", /const VL = (\[\[\[[\s\S]*?\]\]\]);/)[0].filter((x) => x[0] >= 200));
  // Cùng một mặt trời với phần Bát Tự: lệch dưới 3 phút (0,002°).
  for (let y = 1900; y <= 2100; y += 10) for (let k = 0; k < 365; k += 23) {
    const jd = L.jdFromDate(1, 1, y) + k, [d, m, yy] = L.jdToDate(jd + 1), lech = Math.abs(((L.kinhDoMatTroi(jd) - B.solarLongitudeDeg(P.datetime(yy, m, d, 0, 0)) + 540) % 360) - 180);
    assert.ok(lech < 0.0021, `${d}/${m}/${yy} lệch ${lech}`);
  }
});

test("ảnh lá số: vừa tích Bỏ họ tên thì ảnh cũ còn tên bị gỡ khỏi nút Tải, Chia sẻ; lần vẽ cũ xong muộn bị bỏ", () => {
  const js = doc("anh-la-so.js"), tao = js.slice(js.indexOf("async function tao()"), js.indexOf("function mo()"));
  assert.match(js, /id="anhChia" hidden/);
  assert.ok(tao.indexOf('removeAttribute("href")') > 0 && tao.indexOf('removeAttribute("href")') < tao.indexOf("await new Promise"));
  assert.match(tao, /await new Promise[^\n]*\n\s*if \(toi !== lan\) return;/);
});
