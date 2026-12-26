// Lời Thoán và Đại Tượng 64 quẻ: đủ, đúng thứ tự Văn Vương, Đại Tượng nêu đúng hai quẻ đơn của quẻ.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const T = require("../kinh-dich-thoan.js"), K = require("../kinh-dich.js");

test("đủ 64 quẻ, mỗi quẻ 4 phần không trống", () => {
  assert.equal(T.THOAN.length, 64);
  for (let so = 1; so <= 64; so++) {
    const l = T.loiQue(so);
    for (const k of ["thoan", "tuong", "yThoan", "yTuong"]) assert.ok(l[k] && l[k].length > 3, `quẻ ${so} thiếu ${k}`);
    assert.ok(!T.THOAN[so - 1].includes("||"));
  }
  assert.equal(T.loiQue(65), null);
});

// Đại Tượng mở đầu bằng hình của hai quẻ đơn (trên, dưới). Mỗi quẻ đơn có vài chữ chỉ hình của nó.
const HINH = { 1: ["thiên"], 2: ["trạch"], 3: ["hỏa", "minh", "điện"], 4: ["lôi"], 5: ["phong", "mộc"], 6: ["thủy", "vân", "vũ", "tuyền"], 7: ["sơn"], 8: ["địa"] };
test("Đại Tượng nêu đúng hình quẻ trên và quẻ dưới (đối chiếu bảng quẻ của tab Kinh Dịch)", () => {
  const sai = [], gap = new Set();
  for (let tren = 1; tren <= 8; tren++) for (let duoi = 1; duoi <= 8; duoi++) {
    const h = K.fromTrigrams(tren, duoi); gap.add(h.so);
    const t = T.loiQue(h.so).tuong.toLowerCase().split(/[;,]/)[0];
    const co = (q) => HINH[q].some((w) => new RegExp(`(^|\\s)${w}(\\s|$)`).test(t));
    // Quẻ thuần (cùng quẻ đơn trên dưới) chỉ cần có hình đó.
    if (!co(tren) || !co(duoi)) sai.push(`${h.so} ${t}`);
  }
  assert.equal(gap.size, 64);
  assert.deepEqual(sai, []);
});

test("vài câu đối chiếu với bản Chu Dịch (Wikisource)", () => {
  assert.equal(T.loiQue(1).tuong, "Thiên hành kiện, quân tử dĩ tự cường bất tức.");
  assert.equal(T.loiQue(2).tuong, "Địa thế khôn, quân tử dĩ hậu đức tải vật.");
  assert.match(T.loiQue(48).thoan, /^Cải ấp bất cải tỉnh/);
  assert.equal(T.loiQue(52).thoan, "Cấn kỳ bối, bất hoạch kỳ thân; hành kỳ đình, bất kiến kỳ nhân, vô cữu.");
  assert.equal(T.loiQue(63).tuong, "Thủy tại hỏa thượng, ký tế; quân tử dĩ tư hoạn nhi dự phòng chi.");
});

test("tab Kinh Dịch tải tệp lời quẻ và hiện ra ở kết quả lẫn danh sách", () => {
  assert.match(readFileSync(new URL("../tab-lazy.js", import.meta.url), "utf8"), /kinh-dich-thoan\.js\?v=1\.0\.0", ("kinh-dich-tuong\.js\?v=[\d.]+", )?"kinh-dich\.js/);
  const kd = readFileSync(new URL("../kinh-dich.js", import.meta.url), "utf8");
  assert.match(kd, /thoanHtml\(r\.chu, "Quẻ chủ"\)/);
  assert.match(kd, /thoanHtml\(h, "Lời quẻ"\)/);
});
