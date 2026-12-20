/* Các phép toán mang đúng nghĩa của Python để bộ máy JavaScript cho kết quả y hệt:
   round() làm tròn chính xác nửa về số chẵn, % và // của số thực, datetime/timedelta tới micro giây. */
(function (root) {
  "use strict";
  const buf = new DataView(new ArrayBuffer(8));
  // Tách số thực x (hữu hạn, khác 0) thành mant * 2^exp với mant là BigInt.
  function tachSo(x) {
    buf.setFloat64(0, x);
    const hi = buf.getUint32(0), lo = buf.getUint32(4);
    const bieuMu = (hi >>> 20) & 0x7ff;
    let mant = (BigInt(hi & 0xfffff) << 32n) | BigInt(lo);
    let exp;
    if (bieuMu === 0) exp = -1074; else { mant |= 1n << 52n; exp = bieuMu - 1075; }
    return { mant, exp };
  }
  // round(x, n) của Python 3 (n >= 0): làm tròn đúng giá trị nhị phân, hòa thì về chẵn.
  function round(x, n) {
    if (n === undefined || n === null) return roundInt(x);
    if (!Number.isFinite(x) || x === 0) return x;
    const am = x < 0, { mant, exp } = tachSo(Math.abs(x));
    const p10 = 10n ** BigInt(n);
    let q;
    if (exp >= 0) q = (mant << BigInt(exp)) * p10;
    else {
      const tu = mant * p10, mau = 1n << BigInt(-exp);
      q = tu / mau;
      const du = tu - q * mau;
      if (du * 2n > mau || (du * 2n === mau && (q & 1n) === 1n)) q += 1n;
    }
    const kq = Number(`${q}e-${n}`);
    return am ? -kq : kq;
  }
  // round(x) không có số chữ số: ra số nguyên, hòa về chẵn.
  function roundInt(x) {
    const f = Math.floor(x), d = x - f;
    if (d > 0.5) return f + 1;
    if (d < 0.5) return f;
    return f % 2 === 0 ? f : f + 1;
  }
  function fmod(a, b) { let m = a % b; if (m !== 0 && (b < 0) !== (m < 0)) m += b; return m; }
  function floordiv(a, b) {
    let mod = a % b, div = (a - mod) / b;
    if (mod && ((b < 0) !== (mod < 0))) { mod += b; div -= 1; }
    if (div) { let f = Math.floor(div); if (div - f > 0.5) f += 1; return f; }
    return 0;
  }

  /* ---- datetime: số micro giây (BigInt) tính từ 0001-01-01 00:00 ---- */
  const US_NGAY = 86400000000n;
  const NHUAN = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const TRUOC_THANG = [0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  function toOrdinal(y, m, d) {
    const y1 = y - 1;
    return y1 * 365 + Math.floor(y1 / 4) - Math.floor(y1 / 100) + Math.floor(y1 / 400) + TRUOC_THANG[m] + (m > 2 && NHUAN(y) ? 1 : 0) + d;
  }
  function fromOrdinal(n) {
    let n0 = n - 1;
    const n400 = Math.floor(n0 / 146097); n0 %= 146097;
    const n100 = Math.floor(n0 / 36524); n0 %= 36524;
    const n4 = Math.floor(n0 / 1461); n0 %= 1461;
    const n1 = Math.floor(n0 / 365); n0 %= 365;
    let y = n400 * 400 + 1 + n100 * 100 + n4 * 4 + n1;
    if (n1 === 4 || n100 === 4) return [y - 1, 12, 31];
    const nhuan = n1 === 3 && (n4 !== 24 || n100 === 3);
    let m = (n0 + 50) >> 5;
    let truoc = TRUOC_THANG[m] + (m > 2 && nhuan ? 1 : 0);
    if (truoc > n0) { m -= 1; truoc = TRUOC_THANG[m] + (m > 2 && nhuan ? 1 : 0); }
    return [y, m, n0 - truoc + 1];
  }
  function datetime(y, m, d, h = 0, mi = 0, s = 0, us = 0) {
    return (BigInt(toOrdinal(y, m, d)) * US_NGAY) + BigInt(h) * 3600000000n + BigInt(mi) * 60000000n + BigInt(s) * 1000000n + BigInt(us);
  }
  function parts(t) {
    const ngay = t / US_NGAY, du = t - ngay * US_NGAY;
    const [y, m, d] = fromOrdinal(Number(ngay));
    const tong = Number(du);
    return { y, m, d, h: Math.floor(tong / 3600e6), mi: Math.floor(tong / 60e6) % 60, s: Math.floor(tong / 1e6) % 60, us: tong % 1e6 };
  }
  // timedelta / 2: chia micro giây, làm tròn nửa về chẵn.
  function chiaTimedelta(td, k) {
    const bk = BigInt(k); // k > 0
    let q = td / bk, r = td - q * bk;
    if (r < 0n) { q -= 1n; r += bk; } // đưa về chia lấy sàn, 0 <= r < k
    if (r * 2n > bk || (r * 2n === bk && (q & 1n) !== 0n)) q += 1n;
    return q;
  }
  const p2 = (n) => String(n).padStart(2, "0");
  function isoMinutes(t) { const p = parts(t); return `${String(p.y).padStart(4, "0")}-${p2(p.m)}-${p2(p.d)}T${p2(p.h)}:${p2(p.mi)}`; }

  const api = { round, roundInt, fmod, floordiv, toOrdinal, fromOrdinal, datetime, parts, chiaTimedelta, isoMinutes, US_NGAY };
  root.TuViEngineJS = root.TuViEngineJS || {};
  root.TuViEngineJS.Py = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);
