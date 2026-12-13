import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const L = require("../lich-ngay-tot.js");
globalThis.LichNgayTot = L;
const HK = require("../huyen-khong.js");
const TSH = require("../than-so-hoc.js");
const VH = require("../van-han.js");

let seed = 20261213;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));

test("ngày tốt: mọi ngày 1900–2100 (cách 3 ngày), mọi việc, không lỗi và kết quả hợp lệ", () => {
  const MUC = ["chung", "cuoi_hoi", "dong_tho", "khai_truong", "xuat_hanh", "nhap_trach"];
  const hang = new Set();
  const a = L.jdFromDate(1, 1, 1900), b = L.jdFromDate(31, 12, 2100);
  for (let jd = a, i = 0; jd <= b; jd += 3, i++) {
    const [d, m, y] = L.jdToDate(jd);
    const r = L.analyzeDay(d, m, y, { purpose: MUC[i % MUC.length], birthLunarYears: [ri(1920, 2020), ri(1920, 2020)] });
    assert.ok(Number.isFinite(r.score), `${d}/${m}/${y}`);
    assert.ok(r.ratingText, `${d}/${m}/${y} ${r.rating}`);
    assert.equal(r.gioHoangDao.length, 6);
    hang.add(r.rating);
  }
  assert.ok(hang.size >= 3, [...hang].join(","));
});

test("Huyền không: mọi hướng (0,5°) × 9 vận, có và không thế quái, mỗi bàn là hoán vị 1..9", () => {
  const du = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]).size;
  for (let van = 1; van <= 9; van++) {
    for (let do_ = 0; do_ < 360; do_ += 0.5) {
      for (const theQuai of [false, true]) {
        const b = HK.tinhBan(do_, van, { theQuai });
        assert.equal(b.cungs.length, 9);
        for (const k of ["van", "sonTinh", "huongTinh"]) {
          const s = new Set(b.cungs.map(c => c[k]));
          assert.equal(s.size, du, `${van} ${do_} ${k}`);
          assert.ok([...s].every(x => x >= 1 && x <= 9));
        }
        assert.ok(b.cuc && typeof b.cuc === "object" || typeof b.cuc === "string");
      }
    }
  }
});

test("thần số học: 3000 ngày sinh và tên ngẫu nhiên cho số hợp lệ", () => {
  const HOP_LE = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 22, 33]);
  const chu = "aăâbcdđeêghiklmnoôơpqrstuưvxyAĂÂBCDĐEÊGHIKLMNOÔƠPQRSTUƯVXYáàảãạếềểễệíìỉĩịóòỏõọúùủũụýỳỷỹỵ ";
  for (let i = 0; i < 3000; i++) {
    const y = ri(1900, 2100), m = ri(1, 12), d = ri(1, new Date(Date.UTC(y, m, 0)).getUTCDate());
    const ten = Array.from({ length: ri(0, 30) }, () => chu[ri(0, chu.length - 1)]).join("");
    const r = TSH.phanTich(ten.trim() || null, d, m, y, 2027);
    const cd = typeof r.chuDao === "object" ? r.chuDao.so ?? r.chuDao.value : r.chuDao;
    assert.ok(HOP_LE.has(cd), `${d}/${m}/${y} → ${JSON.stringify(r.chuDao)}`);
  }
});

test("vận hạn và tuổi hợp: mọi năm sinh 1900–2100 không lỗi, điểm trong 0..10", () => {
  for (let ns = 1900; ns <= 2100; ns++) {
    for (const g of [1, -1]) {
      const v = VH.vanHanNam(ns, g, ns + ri(0, 90));
      assert.ok(v.sao && v.han && v.tamTai && v.kimLau !== undefined && v.hoangOc, String(ns));
    }
    const t = VH.xemTuoi({ year: ns, gender: 1 }, { year: ri(1900, 2100), gender: -1 });
    assert.ok(t.thang10 >= 0 && t.thang10 <= 10, `${ns} ${t.thang10}`);
  }
});
