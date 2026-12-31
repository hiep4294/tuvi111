// Lục Nhâm Đại Toàn, quyển 1 (nhập thủ), quyển 7 (khóa kinh).
// Can bắt đầu ở Giáp, chi ở Tý. Ngũ hành theo vòng sinh, bắt đầu ở Mộc.
(function (root) {
  "use strict";
  const mod = n => (n % 12 + 12) % 12;
  const ky = [2,4,5,7,5,7,8,10,11,1];
  const hanh = [4,2,0,0,2,1,1,2,3,3,2,4];
  const hinh = [3,10,5,0,4,8,6,1,2,9,7,11];
  const khac = (a,b) => (a + 2) % 5 === b;
  const TUONG = ["Quý Nhân","Đằng Xà","Chu Tước","Lục Hợp","Câu Trần","Thanh Long",
    "Thiên Không","Bạch Hổ","Thái Thường","Huyền Vũ","Thái Âm","Thiên Hậu"];
  const CUNG = ["Đại An","Lưu Niên","Tốc Hỷ","Xích Khẩu","Tiểu Cát","Không Vong"];

  function tieu(thang, ngay, gio) {
    let den = 0;
    return [thang, ngay, gio].map(so => {
      if (!Number.isSafeInteger(so) || so < 1) throw new RangeError("Cần ba số nguyên dương.");
      const tu = den;
      den = (tu + (so - 1) % 6) % 6;
      return { tu, so, den };
    });
  }

  // Từ sau cung đang đứng đến trước bản cung, kể cả can ký trên đường.
  function doHai(tren, duoi, tac) {
    const gap = h => tac ? khac(h, hanh[tren]) : khac(hanh[tren], h);
    let n = 0;
    for (let i = mod(duoi + 1); i !== tren; i = mod(i + 1)) {
      if (gap(hanh[i])) n++;
      ky.forEach((chi, can) => { if (chi === i && gap(can >> 1)) n++; });
    }
    return n;
  }

  function truyen(can, chi, lech, khoa) {
    const duong = can % 2 === 0, ngay = can >> 1;
    const tren = i => mod(i + lech), duoi = i => mod(i - lech);
    const [a,,c,d] = khoa.map(k => k.tren);
    const chon = (phep, dau, giua = tren(dau), cuoi = tren(giua)) => ({ phep, tamTruyen: [dau, giua, cuoi] });
    const loc = fn => [...new Set(khoa.filter(fn).map(k => k.tren))];
    const cungTinh = i => i % 2 === can % 2;
    let ds = loc(k => khac(k.hanhDuoi, hanh[k.tren]));
    const tac = ds.length > 0;
    if (!tac) ds = loc(k => khac(hanh[k.tren], k.hanhDuoi));

    if (!lech) {
      const dau = ds[0] ?? (duong ? a : c);
      const giua = hinh[dau] === dau ? (dau === a ? c : a) : hinh[dau];
      const cuoi = hinh[giua];
      return chon("Phục ngâm", dau, giua, cuoi === giua || cuoi === dau ? mod(giua + 6) : cuoi);
    }
    if (ds.length) {
      let phep = "Tặc khắc";
      if (ds.length > 1) {
        const ty = ds.filter(cungTinh);
        if (ty.length) ds = ty;
        phep = ds.length === 1 ? "Tỷ dụng" : "Thiệp hại";
        // Đồng độ sâu thì ưu tiên Mạnh, Trọng, Quý. Còn bằng thì xét phía can/chi.
        if (ds.length > 1) {
          const diem = i => doHai(i, duoi(i), tac) * 3 - (duoi(i) + 1) % 3;
          const max = Math.max(...ds.map(diem));
          ds = ds.filter(i => diem(i) === max);
        }
      }
      const uuTien = duong ? a : c;
      return chon(lech === 6 ? "Phản ngâm" : phep, ds.includes(uuTien) ? uuTien : ds[0]);
    }
    if (lech === 6) return chon("Phản ngâm", chi === 1 ? 11 : 5, c, a);
    if (ky[can] === chi) return chon("Bát chuyên", mod(duong ? a + 2 : d - 2), a, a);
    let dao = loc(k => khac(hanh[k.tren], ngay));
    if (!dao.length) dao = loc(k => khac(ngay, hanh[k.tren]));
    if (dao.length) return chon("Dao khắc", dao.find(cungTinh) ?? dao[0]);
    if (loc(() => true).length === 3)
      return chon("Biệt trách", duong ? tren(ky[(can + 5) % 10]) : mod(chi + 4), a, a);
    return duong ? chon("Mão tinh", tren(9), c, a) : chon("Mão tinh", duoi(9), a, c);
  }

  const nguyetTuong = kinhDo => mod(10 - Math.floor(kinhDo / 30));
  function dai(can, chi, gio, tuong) {
    const lech = mod(tuong - gio), tren = i => mod(i + lech);
    const khoa = [ky[can], tren(ky[can]), chi, tren(chi)].map((duoi, i) =>
      ({ duoi, tren: tren(duoi), hanhDuoi: i ? hanh[duoi] : can >> 1 }));
    const ngay = gio >= 3 && gio <= 8;
    const quy = (ngay ? [1,0,11,11,1,0,1,6,5,5] : [7,8,9,9,7,8,7,2,3,3])[can];
    const viTri = mod(quy - lech), chieu = viTri >= 5 && viTri <= 10 ? -1 : 1;
    const ban = hanh.map((_, dia) => {
      const thien = tren(dia);
      const than = ["Huynh đệ","Tử tôn","Thê tài","Quan quỷ","Phụ mẫu"][(hanh[thien] - (can >> 1) + 5) % 5];
      return { dia, thien, than, tuong: TUONG[mod((dia - viTri) * chieu)] };
    });
    return { ban, khoa, ngay, quy, tuanKhong: [mod(chi-can-2), mod(chi-can-1)], ...truyen(can, chi, lech, khoa) };
  }
  const api = { dai, tieu, nguyetTuong, TUONG, CUNG };
  root.LucNham = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
