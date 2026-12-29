// Sao trong ngày, Bành Tổ bách kỵ, giờ xuất hành Lý Thuần Phong và cách sao ngày ảnh hưởng điểm ngày tốt.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const S = require("../sao-ngay.js");
const L = require("../lich-ngay-tot.js");

// Mẫu chép từ lịch vạn niên công khai (quantrimang.com, 12/2026), mỗi tháng âm 3 ngày. Không so Thiên xá vì trang đó dùng thêm một kiểu khác.
const MAU = {
  "2026-02-21": "man-duc-tinh nguyet-an nguyet-duc tho-phu vang-vong yeu-yen",
  "2026-02-25": "dai-hao nguyet-tai tam-hop",
  "2026-03-03": "ich-hau nguyet-an nguyet-duc sinh-khi thien-hoa",
  "2026-03-23": "giai-than kiep-sat thien-duc yeu-yen",
  "2026-03-27": "bang-tieu sat-chu thien-cuong",
  "2026-04-02": "ha-khoi ich-hau tieu-hao",
  "2026-04-21": "bang-tieu ha-khoi hong-sa ich-hau",
  "2026-04-25": "kiep-sat ngu-phu nguyet-tai",
  "2026-05-01": "cat-khanh tho-cam thu-tu",
  "2026-05-21": "ich-hau nguyet-duc-hop nguyet-tai nguyet-yem qua-tu thien-phu thien-tac tho-on",
  "2026-05-26": "nguyet-duc",
  "2026-05-31": "hong-sa nguyet-duc-hop tho-phu thu-tu",
  "2026-06-19": "giai-than thien-hoa thien-tac thu-tu",
  "2026-06-25": "man-duc-tinh nguyet-yem tho-phu",
  "2026-06-29": "dai-hao pho-ho tam-hop",
  "2026-07-18": "dich-ma nguyet-yem phuc-sinh sinh-khi thien-tac",
  "2026-07-23": "bang-tieu ha-khoi sat-chu tieu-hao yeu-yen",
  "2026-07-28": "co-than tam-hop thien-hoa thien-hy",
  "2026-08-18": "dai-hao phuc-sinh tam-hop",
  "2026-08-23": "ha-khoi hong-sa kiep-sat luc-hop ngu-phu tho-cam yeu-yen",
  "2026-08-27": "thien-duc vang-vong",
  "2026-09-16": "co-than nguyet-an nguyet-tai pho-ho tam-hop thien-hy tho-cam",
  "2026-09-19": "cat-khanh ngu-phu thanh-tam",
  "2026-09-24": "dai-hao man-duc-tinh tam-hop",
  "2026-10-15": "man-duc-tinh tho-phu",
  "2026-10-19": "dai-hao nguyet-duc nguyet-yem tam-hop thien-duc thu-tu",
  "2026-10-24": "bang-tieu ha-khoi nguyet-duc-hop thien-duc-hop",
  "2026-11-13": "dai-hao man-duc-tinh tam-hop thien-hoa",
  "2026-11-17": "co-than nguyet-an nguyet-tai phuc-sinh tam-hop thien-duc thien-hy vang-vong",
  "2026-11-22": "thien-duc-hop yeu-yen",
  "2026-12-13": "bang-tieu ha-khoi hong-sa nguyet-tai",
  "2026-12-17": "luc-hop pho-ho",
  "2026-12-23": "cat-khanh yeu-yen",
  "2027-01-12": "nguyet-an qua-tu thien-phu tho-on",
  "2027-01-17": "ngu-phu phuc-sinh tho-cam",
  "2027-01-22": "hong-sa nguyet-an tho-phu vang-vong yeu-yen"
};
const cua = (iso) => { const [y, m, d] = iso.split("-").map(Number); const jd = L.jdFromDate(d, m, y); return { m: L.solarToLunar(d, m, y).month, can: (jd + 9) % 10, chi: (jd + 1) % 12 }; };

test("sao ngày: khớp lịch vạn niên công khai ở 36 ngày rải đều 12 tháng âm", () => {
  for (const [iso, ds] of Object.entries(MAU)) {
    const s = S.saoNgay(cua(iso));
    // thiên ân, ngũ hợp, ngũ ly, nguyệt không: lịch mẫu không ghi, đối chiếu riêng ở thien-an, ngu-hop, nguyet-khong.test.mjs
    assert.equal([...s.tot, ...s.xau].map((x) => x.ma).filter((x) => !["thien-xa", "thien-an", "ngu-hop", "ngu-ly", "nguyet-khong", "bat-chuyen", "xuc-thuy-long"].includes(x)).sort().join(" "), ds, iso);
  }
});

test("bảng sao: mã không trùng, mỗi sao có tên và nghĩa, sao theo chi xuất hiện đúng một lần mỗi 12 ngày", () => {
  const all = [...S.TOT, ...S.XAU];
  assert.equal(new Set(all.map((x) => x[0])).size, all.length);
  for (const [ma, ten, y] of all) { assert.ok(ten && y.length > 5, ma); assert.doesNotMatch(y, /\b(the|and|for)\b/); }
  for (let m = 1; m <= 12; m++) {
    let n = 0;
    for (let i = 0; i < 60; i++) n += S.saoNgay({ m, can: i % 10, chi: i % 12 }).xau.filter((x) => x.ma === "thu-tu").length;
    assert.equal(n, 5, `tháng ${m}`);
  }
});

test("Lý Thuần Phong: khớp hai ví dụ trong sách và hai ngày trên lịch đăng báo", () => {
  const gio = (d, m, chi) => S.gioLyThuanPhong(d, m).find((g) => g.chi === chi).ten;
  assert.equal(gio(22, 3, "Thìn"), "Xích Khẩu"); // 22/3 âm, 8 giờ
  assert.equal(gio(10, 3, "Tỵ"), "Tiểu Cát"); // 10/3 âm, 10 giờ
  const d1 = L.solarToLunar(22, 12, 2025), d2 = L.solarToLunar(18, 5, 2026);
  assert.deepEqual(S.gioLyThuanPhong(d1.day, d1.month).slice(0, 6).map((g) => g.ten), ["Đại An", "Tốc Hỷ", "Lưu Niên", "Xích Khẩu", "Tiểu Cát", "Tuyệt Lộ"]);
  assert.deepEqual(S.gioLyThuanPhong(d2.day, d2.month).slice(0, 6).map((g) => g.ten), ["Tiểu Cát", "Tuyệt Lộ", "Đại An", "Tốc Hỷ", "Lưu Niên", "Xích Khẩu"]);
  for (const g of S.gioLyThuanPhong(1, 1)) assert.ok(g.gio && g.y);
});

test("Bành Tổ: đủ 10 can 12 chi", () => {
  assert.equal(S.banhTo(0, 0)[0].kieng, "không mở kho, xuất tiền của");
  assert.equal(S.banhTo(9, 11)[1].kieng, "không cưới gả");
  for (let i = 0; i < 60; i++) for (const b of S.banhTo(i % 10, i % 12)) assert.ok(b.theo.startsWith("Ngày ") && b.kieng && b.vi);
});

test("ngày tốt: ngày có Sát chủ hoặc Thụ tử không bao giờ xếp Tốt, với mọi việc", () => {
  assert.equal(Object.keys(L.MUC_DICH).length, 12);
  let gap = 0;
  for (const purpose of Object.keys(L.MUC_DICH)) {
    for (const a of L.scanRange("2026-01-01", "2026-12-31", { purpose })) {
      const xau = a.saoNgay.xau.filter((x) => x.manh);
      if (!xau.length) continue;
      gap++;
      assert.notEqual(a.rating, "tot", `${purpose} ${a.lunarText}`);
      assert.ok(a.reasons.some((r) => r.includes(xau[0].ten)), "phải nêu lý do trừ điểm");
    }
  }
  assert.ok(gap > 500);
});

test("mục đích: mọi mã sao riêng đều có thật, điểm trực đủ 12 trực", () => {
  const ma = new Set([...S.TOT, ...S.XAU].map((x) => x[0]));
  for (const [k, v] of Object.entries(L.MUC_DICH)) {
    assert.deepEqual(Object.keys(v.truc), L.TRUC, k);
    for (const x of [...(v.saoTot || []), ...(v.saoXau || [])]) assert.ok(ma.has(x), `${k}: ${x}`);
  }
});
