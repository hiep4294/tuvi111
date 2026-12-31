/* Xem theo việc. Các mức nhận xét chỉ tóm tắt kết quả của hai bộ tính hiện có. */
(function (root) {
  "use strict";
  const L = root.LichNgayTot || require("./lich-ngay-tot.js");
  const V = root.VanHan || require("./van-han.js");
  const CHUNG = "Không có lệ riêng, chỉ tham khảo tuổi trong năm và ngày tốt";
  const NHOM = ["Năm mới", "Nhà cửa", "Làm ăn", "Gia đình", "Đi lại, mua sắm", "Học hành, thi cử"];
  const LE = "lệ dân gian phổ biến";
  const soTuoi = "Nạp âm, thiên can, địa chi";
  const nha = "Kim lâu, Hoang ốc, Tam tai";
  const namChung = "Tam tai, Thái Tuế của năm";
  const batTrach = "Cung phi Bát trạch theo năm âm và giới tính";
  // Bảng việc, yếu tố và nguồn. Cột purpose chọn đúng bảng Trực và sao trong LichNgayTot.MUC_DICH.
  // chung = không đặt quy tắc chọn tuổi riêng. Không dùng hạn xây nhà để xét mua bán.
  function muc(nhom, ten, yeuTo, nguon, purpose, goiY, them = {}) {
    return { nhom: NHOM[nhom], ten, yeuTo, nguon, purpose, goiY, ...them };
  }
  const VIEC = {
    tong_quan: muc(0, "Tổng quan tuổi trong năm", namChung + ", Cửu diệu, Bát hạn", LE, "", "Chọn một việc cần ưu tiên và dành thời gian dự phòng."),
    xong_dat: muc(0, "Người xông đất", soTuoi + " với chủ nhà và năm mới", LE, "", "Mời người vui vẻ, thân tình và tiện ghé thăm."),
    mo_hang: muc(0, "Mở hàng đầu năm", "Ngày khai trương và tuổi chủ", LE, "khai_truong", "Chọn giờ khách tiện ghé và báo trước giờ mở cửa.", { tet: true }),
    xuat_hanh: muc(0, "Xuất hành đầu năm", "Ngày, giờ hoàng đạo, Hỷ thần và Tài thần theo can ngày", "LichNgayTot.huongXuatHanh", "xuat_hanh", "Chọn hướng hợp với lộ trình và giờ đi thuận tiện.", { tet: true }),

    xay_nha: muc(1, "Xây nhà mới", nha, LE, "dong_tho", "Chốt dự toán và kiểm tra giấy phép trước khi khởi công."),
    sua_nha: muc(1, "Sửa nhà, cơi nới", nha + " khi sửa lớn có động thổ", LE, "sua_nha", "Chỉ xét tuổi làm nhà khi sửa lớn có động thổ. Sửa nhỏ thì xem ngày và lịch của thợ là đủ."),
    nhap_trach: muc(1, "Nhập trạch", "Ngày chuyển nhà và tuổi gia chủ", LE, "nhap_trach", "Chọn lúc cả nhà có thời gian cùng dọn về."),
    mua_nha: muc(1, "Mua nhà đất", namChung + ", ngày giao dịch", LE, "khai_truong", "Kiểm tra giấy tờ và xem kỹ hiện trạng nhà đất trước khi ký.", { chung: true, bang: true }),
    huong_nha: muc(1, "Hướng nhà", batTrach, "LichNgayTot.cungMenh", "", "Xem hướng mặt nhà. Cân nhắc cả nắng, gió và lối vào.", { huong: true }),
    huong_cua: muc(1, "Hướng cửa", batTrach, "LichNgayTot.cungMenh", "", "Xem từ cửa chính nhìn ra. Giữ lối đi thông thoáng.", { huong: true }),
    huong_bep: muc(1, "Hướng bếp", batTrach, "LichNgayTot.cungMenh", "", "Theo lệ tọa hung hướng cát, đặt bếp ở phía kém thuận, nhìn về hướng thuận. Ưu tiên bếp thoáng và dễ dùng.", { huong: true }),
    ban_tho: muc(1, "Hướng bàn thờ", batTrach, "LichNgayTot.cungMenh", "", "Chọn chỗ yên tĩnh, lưng tựa vững, mặt bàn thờ nhìn về hướng thuận.", { huong: true }),

    khai_truong: muc(2, "Khai trương", namChung + ", ngày khai trương", LE, "khai_truong", "Thử vận hành trước và chọn lúc khách dễ đến.", { chung: true, bang: true }),
    hun_von: muc(2, "Hùn vốn", soTuoi + " từng cặp", "VanHan.xemTuoi (làm ăn)", "", "Ghi rõ phần góp, việc mỗi người phụ trách và cách thống nhất khi bất đồng.", { max: 5 }),
    ky_ket: muc(2, "Ký kết việc lớn", namChung + ", ngày giao dịch", LE, "khai_truong", "Cùng đọc lại điều khoản, thời hạn và trách nhiệm của mỗi bên.", { chung: true }),
    tuyen_nguoi: muc(2, "Tuyển người hoặc chọn người làm cùng", namChung + ", ngày nhận việc của một hoặc hai người", LE, "nhap_hoc", "Trao đổi về cách phối hợp. Dựa vào kỹ năng, kinh nghiệm và yêu cầu công việc để chọn người.", { chung: true, cungLam: true }),
    doi_viec: muc(2, "Đổi việc", namChung + ", ngày nhận việc", LE, "nhap_hoc", "Hỏi rõ vai trò mới và thống nhất lịch bàn giao.", { chung: true }),

    cuoi_hoi: muc(3, "Cưới hỏi", "Kim lâu cô dâu, Tam tai tham khảo, ngày cho cả hai", LE, "cuoi_hoi", "Chọn ngày hai bên gia đình đều thu xếp được.", { doi: true }),
    sinh_con: muc(3, "Sinh con", soTuoi + " của con với từng người", "VanHan.namSinhCon", "", "Ưu tiên sức khỏe và sự sẵn sàng của cả nhà.", { doi: true }),
    ca_nha: muc(3, "Cả nhà hợp nhau thế nào", soTuoi + " từng cặp", "VanHan.xemTuoi (ba yếu tố chung)", "", "Lần lượt nói điều mình cần, nghe hết ý nhau rồi cùng chia việc nhà.", { max: 6 }),

    mua_xe: muc(4, "Mua xe", namChung + ", ngày mua sắm, màu theo nạp âm, số Hà đồ", LE, "mua_sam", "Ưu tiên xe vừa túi tiền và phù hợp nhu cầu đi lại.", { chung: true }),
    di_xa: muc(4, "Đi xa", "Ngày xuất hành và tuổi người đi", LE, "xuat_hanh", "Kiểm tra lịch trình và dành thời gian nghỉ dọc đường."),
    thi_cu: muc(5, "Học hành, thi cử", namChung + ", ngày nhập học, thi cử", LE, "nhap_hoc", "Theo lịch của trường. Chia thời gian ôn bài và nghỉ ngơi đều đặn.", { chung: true }),
  };

  const THUAN = "Thuận.";
  const LUU_Y = "Làm được nhưng cần lưu ý.";
  const CAN_NHAC = "Nên cân nhắc năm khác.";
  const CHU_THICH = "Tuổi mụ bằng năm xem trừ năm sinh âm lịch cộng một. Cung phi tính theo năm âm và giới tính, Lục sát theo bảng Bát trạch của trang.";
  const CUOI = "Chỉ để tham khảo, việc lớn còn tùy tiền bạc, sức khỏe, pháp lý.";
  const diem = n => String(n).replace(".", ",") + "/10";
  const pham = x => x.pham ? "phạm" : "không phạm";
  const tamTai = x => "Tam tai " + (x.pham ? "năm thứ " + x.namThu : "không phạm");
  const kimLau = x => `Kim lâu ${pham(x)} vì tuổi mụ chia 9 dư ${x.du}.`;
  const soSanh = ds => ds.map(x => `${x.ten} ${x.chiTiet} (${x.ket.split(" (")[0]}, ${x.diem}/2)`).join(", ");
  const hopLe = n => Number.isInteger(n) && n >= 1600 && n <= 2600;

  function kiemTra(v, sinh, gioi, nam, them) {
    if (!v) throw new Error("Hãy chọn việc cần xem.");
    if (!hopLe(sinh)) throw new Error("Nhập năm sinh âm lịch từ 1600 đến 2600.");
    if (![1, -1].includes(gioi)) throw new Error("Chọn giới tính nam hoặc nữ.");
    if (!hopLe(nam) || nam < sinh) throw new Error("Năm xem phải từ năm sinh trở đi và trong khoảng 1600–2600.");
    if (!Array.isArray(them)) throw new Error("Cần danh sách năm sinh của những người còn lại.");
    if (v.max && (!them.length || them.length >= v.max)) throw new Error(`Nhập đủ từ 2 đến ${v.max} người, tính cả bạn.`);
    if (v.cungLam && them.length > 1) throw new Error("Chỉ nhập thêm một người làm cùng.");
    if (v.doi && them.length !== 1) throw new Error("Nhập năm sinh của người còn lại.");
    for (const y of them) {
      if (!hopLe(y) || y > nam) throw new Error("Năm sinh của người còn lại phải từ 1600 đến 2600 và không sau năm xem.");
    }
  }

  function bangNam(r, ds, lyDo) {
    r.bang = ds.slice(0, 10).map(x => ({ nam: x.year, thuan: x.tot, lyDo: lyDo(x) }));
    const sau = ds.slice(1).find(x => x.tot);
    r.goiY.push(sau ? `Năm thuận kế tiếp là ${sau.year}.` : `Chưa thấy năm thuận tiếp theo đến hết ${ds.at(-1).year}.`);
  }

  function lamNha(r, sinh, nam) {
    const ds = V.namLamNhaTot(sinh, nam, 15), a = ds[0];
    r.lamNha = a;
    r.ketLuan = a.tot ? THUAN : CAN_NHAC;
    r.lyDo.push(`${a.tuoi} tuổi mụ. ${kimLau(a.kimLau)}`, `${a.hoangOc.pham ? "Phạm" : "Không phạm"} Hoang ốc (cung ${a.hoangOc.ten}).`,
      `${tamTai(a.tamTai)}. Tuổi này gặp Tam tai vào các năm ${a.tamTai.cacNam.join(", ")}.`);
    if (a.xungNam) r.lyDo.push("Tuổi xung với năm xem. Đây là lưu ý thêm, không đổi kết quả ba mục trên.");
    bangNam(r, ds, x => [x.kimLau.pham && "Kim lâu", x.hoangOc.pham && "Hoang ốc", x.tamTai.pham && tamTai(x.tamTai)].filter(Boolean).join(", ") || "Đạt cả ba mục");
    if (!a.tot) {
      r.muon = V.muonTuoi(nam);
      if (r.muon.length) r.goiY.push("Nếu cần làm trong năm, có thể mượn tuổi người sinh năm " + r.muon.map(x => x.birthYear).join(", ") + ".");
    }
  }

  function giaDinh(r, viec, bo, me, nam) {
    if (viec === "cuoi_hoi") {
      const ds = V.namCuoi(me, nam, 10), a = ds[0];
      r.cuoi = a;
      r.ketLuan = a.tot ? THUAN : CAN_NHAC;
      r.lyDo.push(`Cô dâu sinh năm ${me}, ${a.tuoi} tuổi mụ. ${kimLau(a.kimLau)}`, `${tamTai(a.tamTai)}. Mục này chỉ để tham khảo.`);
      bangNam(r, ds, x => "Kim lâu " + pham(x.kimLau) + (x.tamTai.pham ? ", " + tamTai(x.tamTai) : ""));
    } else {
      r.sinhCon = V.namSinhCon(bo, me, nam);
      const a = r.sinhCon[0];
      r.ketLuan = a.thang10 >= 6 ? THUAN : LUU_Y;
      r.lyDo.push(`Con tuổi ${a.canChi}, mệnh ${a.menh}. So với cả bố và mẹ được ${diem(a.thang10)}.`, `Với bố (${bo}) · ${soSanh(a.bo)}.`, `Với mẹ (${me}) · ${soSanh(a.me)}.`);
      const sau = r.sinhCon.find(x => x.thang10 > a.thang10);
      if (sau) r.goiY.push(`Năm gần nhất có điểm cao hơn là ${sau.year} (${diem(sau.thang10)}).`);
    }
  }

  function nhomNguoi(r, ds) {
    // Sắp trước khi tạo cặp để cả khi bằng điểm, kết quả không lệ thuộc thứ tự nhập.
    ds.sort((a, b) => a - b);
    const ten = ds.map((y, i) => ds.lastIndexOf(y) === ds.indexOf(y) ? String(y) : `${y} (${i - ds.indexOf(y) + 1})`);
    const cap = [];
    for (let i = 0; i < ds.length; i++) {
      for (let j = i + 1; j < ds.length; j++) {
        const x = V.xemTuoi({ year: ds[i] }, { year: ds[j] }, "lam_an");
        cap.push({ ten: ten[i] + " – " + ten[j], diem: x.thang10, lyDo: soSanh(x.items) });
      }
    }
    r.cap = cap.sort((a, b) => b.diem - a.diem);
    const dau = cap[0].diem, cuoi = cap.at(-1).diem;
    const cungDiem = d => cap.filter(c => c.diem === d).map(c => c.ten).join(", ");
    r.ketLuan = cuoi >= 6 ? THUAN : LUU_Y;
    r.lyDo.push("Mỗi cặp so mệnh, can và chi. Mỗi mục được 0 đến 2 điểm, tổng quy về thang 10. Nhóm được xếp thuận khi mọi cặp đều đạt từ 6 điểm.");
    if (dau !== cuoi) {
      r.lyDo.push(`Cặp thuận nhất là ${cungDiem(dau)} (${diem(dau)}).`, `Cặp cần nhường nhau hơn là ${cungDiem(cuoi)} (${diem(cuoi)}).`);
    } else {
      r.lyDo.push(cap.length === 1 ? `Hai người được ${diem(dau)}.` : `Các cặp cùng được ${diem(dau)}. Mọi người cùng nhường nhau khi có ý kiến khác nhau.`);
    }
  }

  function tuoiNam(r, sinh, gioi, nam, v) {
    function tinh(year) {
      const tt = V.tamTai(sinh, year), tue = V.thaiTue(sinh, year);
      return { year, tt, tue, tot: !tt.pham && !tue.pham };
    }
    const a = tinh(nam);
    r.ketLuan = a.tot ? THUAN : LUU_Y;
    r.lyDo.push(`${tamTai(a.tt)}. Ba chi cần lưu ý là ${a.tt.cacNam.join(", ")}.`,
      `Tuổi ${a.tue.chiTuoi} gặp năm ${a.tue.chiNam} ${a.tue.pham ? "có " + a.tue.loai.join(", ") : "không phạm Thái Tuế"}.`);
    if (v.chung) r.lyDo.push("Năm được ghi là thuận khi không phạm cả Tam tai lẫn Thái Tuế. Ngày được xét riêng.");
    if (v.bang) {
      bangNam(r, Array.from({ length: 10 }, (_, i) => tinh(nam + i)), x =>
        [x.tt.pham && tamTai(x.tt), ...x.tue.loai].filter(Boolean).join(", ") || "Không phạm Tam tai, Thái Tuế");
    }
    if (v === VIEC.tong_quan) {
      const tuoi = V.tuoiMu(sinh, nam), sao = V.saoCuuDieu(tuoi, gioi), han = V.batHan(tuoi, gioi);
      if (sao.cat < 0) r.ketLuan = LUU_Y;
      r.lyDo.push(`${tuoi} tuổi mụ, sao ${sao.ten}. ${sao.cat > 0 ? "Theo lệ là sao thuận." : "Nên dành thêm thời gian xem kỹ việc quan trọng."}`);
      if (han.tinCay) r.lyDo.push(`Bát hạn là ${han.ten}. Đây chỉ là tên trong bảng tra theo tuổi.`);
    }
    if (v === VIEC.mua_xe || v === VIEC.tong_quan) {
      const m = V.napAm(sinh), ms = V.mauSoHop(m.hanh);
      r.lyDo.push(`Mệnh ${m.ten}. Hành ${ms.hanhSinh} sinh ${m.hanh}.`);
      r.goiY.push(`Màu bản mệnh gồm ${ms.mauBanMenh.join(", ")}. Màu tương sinh gồm ${ms.mauTuongSinh.join(", ")}. Số hợp theo Hà đồ gồm ${ms.soHop.join(", ")}.`);
    }
  }

  function huong(r, sinh, gioi) {
    const c = L.cungMenh(sinh, gioi);
    const lietKe = ds => ds.map(h => `${h.huong} (${h.ten})`).join(", ");
    r.lyDo.push(`Bạn thuộc cung ${c.ten}, ${c.nhom}. Hướng hợp tuổi không đổi theo năm xem.`,
      "Hướng thuận gồm " + lietKe(c.huongTot) + ".", "Các hướng kém thuận là " + c.huongXau.map(h => h.huong).join(", ") + ".");
  }

  function xongDat(r, sinh, nam) {
    const x = r.xongDat = V.xongDat(sinh, nam);
    r.lyDo.push("So mệnh, can, chi của khách với chủ nhà và năm mới. Chọn từ 6/10 điểm, bỏ các tuổi có chi xung, hại hoặc hình với một trong hai bên.");
    if (!x.hop.length) {
      r.ketLuan = LUU_Y;
      r.lyDo.push("Không có tuổi nào đạt đủ các điều kiện.");
    }
    r.goiY.push("Theo lệ, nên tránh tuổi " + x.tranh.join(", ") + " vì xung với chủ nhà hoặc năm mới.");
    r.khach = x.hop.slice(0, 12).map(k => ({
      ten: `${k.birthYear} ${k.canChi} · ${diem(k.thang10)}`,
      chu: soSanh(k.chu), nam: soSanh(k.nam)
    }));
  }

  const tet = y => L.jdFromDate(...L.lunarToSolar(1, 1, y, false));
  function iso(jd) {
    const [d, m, y] = L.jdToDate(jd);
    return [y, m, d].map(n => String(n).padStart(2, "0")).join("-");
  }
  function homNayVN() {
    const d = new Date(Date.now() + 7 * 3600000);
    return L.jdFromDate(d.getUTCDate(), d.getUTCMonth() + 1, d.getUTCFullYear());
  }

  function chonNgay(r, v, nam, tuoi, homNay) {
    const dau = tet(nam), den = v.tet ? dau + 9 : tet(nam + 1) - 1;
    const tu = homNay >= dau && homNay <= den ? homNay : dau;
    const opts = { purpose: v.purpose, birthLunarYears: tuoi };
    r.lich = { tu: iso(tu), den: iso(den), ...opts };
    r.ngay = [];
    if (v.tet) r.dauNam = [];
    // Dừng ngay khi đủ năm ngày. Riêng Tết giữ cả mười ngày để tra giờ, hướng kể cả khi không có ngày Tốt.
    for (let jd = v.tet ? dau : tu; jd <= den; jd++) {
      const a = L.analyzeDay(...L.jdToDate(jd), opts);
      const ngay = {
        ngay: iso(jd), am: a.lunar.day, thang: a.lunar.month, nhuan: a.lunar.leap,
        canChi: a.canChi.ngay, muc: a.ratingText, diem: a.score, truc: a.truc.ten,
        gio: a.gioHoangDao.map(g => `${g.ten} (${g.khung}h)`).join(", "),
        ...a.xuatHanh
      };
      if (v.tet) r.dauNam.push(ngay);
      if (jd >= tu && a.rating === "tot" && r.ngay.length < 5) r.ngay.push(ngay);
      if (!v.tet && r.ngay.length === 5) break;
    }
    if (den < homNay) r.lyDo.push("Khoảng ngày này đã qua. Các ngày dưới đây dùng để tra lại.");
    if (v.tet) r.lyDo.push("Xem từ mùng 1 đến mùng 10 tháng Giêng." + (v === VIEC.xuat_hanh ? " Hướng Hỷ thần và Tài thần theo can của từng ngày." : ""));
    if (!v.chung && !r.lamNha && !r.cuoi) {
      r.ketLuan = r.ngay.length ? THUAN : LUU_Y;
      r.lyDo.push(`Đối chiếu tuổi ${tuoi.join(" và ")} với ngày, trực và sao theo mục “${L.MUC_DICH[v.purpose].ten}”.`);
    }
    if (!r.ngay.length) r.lyDo.push("Không có ngày xếp mức Tốt trong khoảng tra cứu.");
  }

  // them chỉ chứa năm sinh những người còn lại. homNay là số ngày Julius tại Việt Nam.
  function xem(input) {
    const { viec, sinh, gioi, nam, them = [], homNay = homNayVN() } = input || {};
    const v = typeof viec === "string" && Object.hasOwn(VIEC, viec) ? VIEC[viec] : null;
    kiemTra(v, sinh, gioi, nam, them);
    const r = { viec, nam, ketLuan: THUAN, lyDo: [], goiY: [v.goiY] };
    if (v.chung) r.ghiChu = CHUNG;
    if (v.max) nhomNguoi(r, [sinh, ...them]);
    else if (v.huong) huong(r, sinh, gioi);
    else if (v.doi) {
      const [bo, me] = gioi === 1 ? [sinh, them[0]] : [them[0], sinh];
      giaDinh(r, viec, bo, me, nam);
    } else if (viec === "xay_nha" || viec === "sua_nha") lamNha(r, sinh, nam);
    else if (viec === "xong_dat") xongDat(r, sinh, nam);
    else if (v.chung || viec === "tong_quan") tuoiNam(r, sinh, gioi, nam, v);
    if (v.cungLam && them.length) r.lyDo.push(`Năm sinh ${them[0]} chỉ dùng để tìm ngày cả hai cùng thuận tiện. Việc tuyển người tùy vào năng lực thực tế.`);
    if (v.purpose) chonNgay(r, v, nam, v.doi || v.cungLam ? [sinh, ...them] : [sinh], homNay);
    return r;
  }

  const api = { xem, VIEC, CHUNG, CHU_THICH, CUOI, diem };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.XemViec = api;
})(typeof window !== "undefined" ? window : globalThis);
