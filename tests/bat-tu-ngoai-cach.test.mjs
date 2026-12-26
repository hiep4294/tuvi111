// Dấu hiệu ngoại cách: ví dụ tính tay và so với điều kiện viết riêng dựa trên tàng can, thập thần do bộ máy tính.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const CH = require("../engine-js/chart.js"), B = require("../bat-tu-mo-rong.js");
const C = (s) => B.CAN.indexOf(s), Z = (s) => B.CHI.indexOf(s);
const tru = (...ds) => ds.map((x) => { const [a, b] = x.split(" "); return { can: C(a), chi: Z(b) }; });

test("ví dụ tính tay", () => {
  // Ất Dậu ngày; Bính Tuất, Mậu Tuất, Đinh Sửu: không chi nào tàng Mộc, can không có Tỷ Kiếp, Ấn; Tài (Thổ) mạnh nhất → Tòng tài.
  assert.equal(B.ngoaiCach(tru("Bính Tuất", "Mậu Tuất", "Ất Dậu", "Đinh Sửu")).ten, "Tòng tài");
  // Canh Tý ngày; Đinh Hợi, Nhâm Tý, Bính Tý: Canh không có gốc Kim; Thủy (Thực Thương) chiếm tháng → Tòng nhi.
  assert.equal(B.ngoaiCach(tru("Đinh Hợi", "Nhâm Tý", "Canh Tý", "Bính Tý")).ten, "Tòng nhi");
  // Mậu Tuất ngày; Mậu Tuất, Đinh Tỵ, Bính Thìn: ba can và bản khí bốn chi đều Thổ hoặc Hỏa → Chuyên vượng.
  assert.equal(B.ngoaiCach(tru("Mậu Tuất", "Đinh Tỵ", "Mậu Tuất", "Bính Thìn")).ten, "Chuyên vượng");
  // Lá số thường: có gốc → không có dấu hiệu.
  assert.equal(B.ngoaiCach(tru("Canh Ngọ", "Kỷ Mão", "Kỷ Mão", "Kỷ Tỵ")), null);
});

test("3.000 lá số: có dấu hiệu tòng hay chuyên vượng đúng theo điều kiện viết riêng từ dữ liệu bộ máy", () => {
  const HANH = { Giáp: 0, Ất: 0, Bính: 1, Đinh: 1, Mậu: 2, Kỷ: 2, Canh: 3, Tân: 3, Nhâm: 4, Quý: 4 };
  const TRO = ["Tỷ Kiên", "Kiếp Tài", "Chính Ấn", "Thiên Ấn"], AN = ["Chính Ấn", "Thiên Ấn"];
  let s = 5; const r = (n) => { s = (s * 1103515245 + 12345) % 2147483648; return s % n; };
  const sai = []; let dem = 0;
  for (let i = 0; i < 3000 && sai.length < 5; i++) {
    const b = CH.generateChart({ name: "", gender: 1, calendar_type: "solar", day: 1 + r(28), month: 1 + r(12), year: 1930 + r(90), hour: r(24), minute: 0, annual_year: 2026 }).bazi;
    const [n, t, d, g] = b.pillars, can3 = [n, t, g].map((p) => p.ten_god), ban = b.pillars.map((p) => p.hidden_stems[0]);
    const goc = b.pillars.some((p) => p.hidden_stems.some((h) => HANH[h.stem] === HANH[d.stem]));
    const tong = !goc && !can3.some((x) => TRO.includes(x)) && !ban.some((h) => AN.includes(h.ten_god));
    const vuong = [...can3, ...ban.map((h) => h.ten_god)].every((x) => TRO.includes(x) || x === "Nhật chủ");
    const ra = B.moRong(b).ngoaiCach, mong = tong ? "tong" : vuong ? "vuong" : null;
    if ((ra?.loai ?? null) !== mong) sai.push(`${b.pillars.map((p) => p.text).join(" ")}: ${ra?.loai} ≠ ${mong}`);
    if (mong) dem++;
  }
  assert.deepEqual(sai, []);
  assert.ok(dem > 5 && dem < 200, `số lá có dấu hiệu: ${dem}`);
});
