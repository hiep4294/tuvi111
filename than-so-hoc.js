/* Thần số học Pythagoras — chạy trên trình duyệt.
 * - Số chủ đạo: cộng mọi chữ số của ngày, tháng, năm sinh; giữ 11, 22, 33, còn lại rút về 1 chữ số.
 * - Tên: bỏ dấu tiếng Việt, Đ thành D; A=1 … I=9, J=1 …; Y là nguyên âm khi không đứng cạnh nguyên âm khác.
 * - Biểu đồ ngày sinh 3×3 (3 6 9 / 2 5 8 / 1 4 7), mũi tên đầy và trống.
 * - 4 đỉnh cao: tuổi đỉnh 1 = 36 − số chủ đạo (11, 22, 33 rút gọn thành 2, 4, 6), cách nhau 9 năm.
 * - Năm cá nhân = ngày + tháng sinh + năm đang xem; tháng cá nhân = năm cá nhân + tháng.
 */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const MASTER = [11, 22, 33];

  const digitsSum = (n) => String(Math.abs(n)).split("").reduce((a, c) => a + Number(c), 0);
  function rutGon(n, giuMaster = true) {
    let x = Math.abs(Math.trunc(n));
    while (x > 9 && !(giuMaster && MASTER.includes(x))) x = digitsSum(x);
    return x;
  }
  const rutDon = (n) => rutGon(n, false);

  function chuDao(d, m, y) { return rutGon(digitsSum(d) + digitsSum(m) + digitsSum(y)); }

  function boDau(s) {
    return String(s || "").replace(/[đĐ]/g, "D").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z ]/g, "");
  }
  const giaTri = (ch) => ((ch.charCodeAt(0) - 65) % 9) + 1;
  const NGUYEN_AM = "AEIOU";
  function laNguyenAm(chu, i) {
    const c = chu[i];
    if (NGUYEN_AM.includes(c)) return true;
    if (c !== "Y") return false;
    // "AEIOU".includes("") là true, nên phải xét riêng khi Y đứng đầu hoặc cuối chữ (My, Vy, Ly, Yên).
    const canh = (x) => Boolean(x) && NGUYEN_AM.includes(x);
    return !canh(chu[i - 1]) && !canh(chu[i + 1]);
  }

  function soTen(hoTen) {
    const ten = boDau(hoTen).trim().replace(/\s+/g, " ");
    let tong = 0, nguyen = 0, phu = 0;
    for (const tu of ten.split(" ").filter(Boolean)) {
      for (let i = 0; i < tu.length; i++) {
        const v = giaTri(tu[i]);
        tong += v;
        if (laNguyenAm(tu, i)) nguyen += v; else phu += v;
      }
    }
    return { ten, suMenh: rutGon(tong), linhHon: rutGon(nguyen), nhanCach: rutGon(phu) };
  }

  const MUI_TEN = [
    { so: [1, 2, 3], day: "Kế hoạch", trong: "Thiếu kế hoạch" },
    { so: [4, 5, 6], day: "Ý chí", trong: "Uất giận" },
    { so: [7, 8, 9], day: "Hoạt động", trong: "Thụ động" },
    { so: [1, 4, 7], day: "Thực tế", trong: "Thiếu trật tự" },
    { so: [2, 5, 8], day: "Cân bằng cảm xúc", trong: "Nhạy cảm" },
    { so: [3, 6, 9], day: "Trí tuệ", trong: "Trí nhớ ngắn hạn" },
    { so: [1, 5, 9], day: "Quyết tâm", trong: "Trì hoãn" },
    { so: [3, 5, 7], day: "Tâm linh", trong: "Hoài nghi" },
  ];

  function bieuDo(d, m, y) {
    const dem = Array(10).fill(0);
    `${d}${m}${y}`.split("").forEach((c) => { dem[Number(c)]++; });
    const day = [], trong = [];
    MUI_TEN.forEach((mt) => {
      if (mt.so.every((n) => dem[n] > 0)) day.push(mt);
      else if (mt.so.every((n) => dem[n] === 0)) trong.push(mt);
    });
    const thieu = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => dem[n] === 0);
    return { dem, day, trong, thieu };
  }

  function dinhCao(d, m, y) {
    const cd = chuDao(d, m, y);
    const goc = 36 - rutDon(cd);
    const yy = rutGon(digitsSum(y));
    const ds = rutDon;
    const p1 = rutGon(ds(d) + ds(m)), p2 = rutGon(ds(d) + ds(yy)), p3 = rutGon(rutDon(p1) + rutDon(p2)), p4 = rutGon(ds(m) + ds(yy));
    const c1 = Math.abs(ds(d) - ds(m)), c2 = Math.abs(ds(d) - ds(yy)), c3 = Math.abs(c1 - c2), c4 = Math.abs(ds(m) - ds(yy));
    return [p1, p2, p3, p4].map((so, i) => ({ so, tuoi: goc + 9 * i, thuThach: [c1, c2, c3, c4][i] }));
  }

  function namCaNhan(d, m, nam) { return rutDon(digitsSum(d) + digitsSum(m) + digitsSum(nam)); }
  function thangCaNhan(d, m, nam, thang) { return rutDon(namCaNhan(d, m, nam) + digitsSum(thang)); }

  const Y_NGHIA = {
    1: "Độc lập, tiên phong, muốn tự quyết. Cần học lắng nghe và hợp tác.",
    2: "Nhạy cảm, khéo hòa giải, giỏi làm việc nhóm. Cần tự tin hơn.",
    3: "Sáng tạo, vui vẻ, giỏi diễn đạt. Cần tập trung, tránh dàn trải.",
    4: "Thực tế, kỷ luật, làm việc có hệ thống. Cần linh hoạt hơn.",
    5: "Thích tự do, trải nghiệm, thích nghi nhanh. Cần kiên trì.",
    6: "Trách nhiệm, chăm lo gia đình, cộng đồng. Cần biết chăm lo bản thân.",
    7: "Thích tìm hiểu, phân tích, học qua trải nghiệm. Cần cởi mở chia sẻ.",
    8: "Tham vọng, giỏi quản lý tiền bạc và tổ chức. Cần cân bằng vật chất và tình cảm.",
    9: "Nhân ái, lý tưởng, có tầm nhìn rộng. Cần biết buông bỏ.",
    11: "Số bậc thầy: trực giác mạnh, truyền cảm hứng. Dễ căng thẳng nếu không cân bằng.",
    22: "Số bậc thầy: biến ý tưởng lớn thành hiện thực. Áp lực lớn, cần kế hoạch rõ.",
    33: "Số bậc thầy: yêu thương, chữa lành, phụng sự. Cần tránh ôm đồm.",
  };
  const NAM_Y_NGHIA = {
    1: "Khởi đầu mới, gieo hạt.", 2: "Kiên nhẫn, hợp tác, chờ kết quả.", 3: "Mở rộng, sáng tạo, giao tiếp.",
    4: "Xây nền, làm việc chăm chỉ.", 5: "Thay đổi, di chuyển.", 6: "Gia đình, trách nhiệm.",
    7: "Nhìn lại, học hỏi, nghỉ ngơi.", 8: "Gặt hái, tài chính, sự nghiệp.", 9: "Kết thúc chu kỳ, dọn dẹp.",
  };

  function phanTich(hoTen, d, m, y, namXem) {
    const ten = hoTen ? soTen(hoTen) : null;
    return {
      chuDao: chuDao(d, m, y),
      ngaySinh: rutGon(d),
      thaiDo: rutGon(digitsSum(d) + digitsSum(m)),
      ten,
      bieuDo: bieuDo(d, m, y),
      dinhCao: dinhCao(d, m, y),
      namCaNhan: namCaNhan(d, m, namXem),
      thangCaNhan: Array.from({ length: 12 }, (_, i) => thangCaNhan(d, m, namXem, i + 1)),
    };
  }

  const api = { VERSION, rutGon, chuDao, boDau, soTen, bieuDo, dinhCao, namCaNhan, thangCaNhan, phanTich, MUI_TEN, Y_NGHIA, NAM_Y_NGHIA };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ThanSoHoc = api;
})(typeof window !== "undefined" ? window : globalThis);
