import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const VK = require("../van-khan.js");
const info = (o = {}) => ({ hoTen: "Đoàn Văn A", diaChi: "Số 1 phố X", lunar: { day: 15, month: 1, year: 2026, leap: false }, canChiNam: "Bính Ngọ", ...o });

test("văn khấn: mỗi bài điền đủ tên, địa chỉ, ngày âm lịch", () => {
  for (const b of VK.BAI) {
    const r = VK.soan(b.ma, info());
    const chu = VK.vanBan(r);
    assert.match(chu, /Đoàn Văn A/, b.ma);
    assert.match(chu, /Số 1 phố X/, b.ma);
    assert.match(chu, /tháng Giêng năm Bính Ngọ/, b.ma);
    assert.ok(!/undefined|NaN|null/.test(chu), b.ma);
    assert.equal(r.xacMinh, "Chưa xác minh: lời khấn do ứng dụng soạn theo lối khấn phổ biến, chưa đối chiếu với sách nghi lễ. Lệ mỗi vùng, mỗi chùa có thể khác.");
    assert.ok(!chu.includes(r.xacMinh), b.ma);
  }
});

test("văn khấn: để trống thì có chỗ tự điền, tên ngày âm đúng", () => {
  const r = VK.soan("mung1-ram", info({ hoTen: "", diaChi: " ", lunar: { day: 1, month: 12, year: 2026 } }));
  assert.match(VK.vanBan(r), /Tín chủ con là …+, ngụ tại …+\./);
  assert.match(VK.vanBan(r), /ngày mùng Một tháng Chạp/);
  assert.equal(r.goiY, "");
  assert.ok(VK.soan("mung1-ram", info({ lunar: { day: 7, month: 3, year: 2026 } })).goiY);
  assert.equal(VK.tenNgay(15), "Rằm");
  assert.equal(VK.tenNgay(10), "mùng Mười");
  assert.equal(VK.tenNgay(23), "23");
  assert.equal(VK.soan("khong-co", info()), null);
});

test("văn khấn: nhớ tên, địa chỉ trên máy và xóa được", () => {
  const m = new Map();
  const kho = { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) };
  assert.equal(VK.docNguoi(kho), null);
  VK.luuNguoi(kho, { hoTen: "A", diaChi: "B", khac: "x" });
  assert.deepEqual(VK.docNguoi(kho), { hoTen: "A", diaChi: "B" });
  VK.xoaNguoi(kho);
  assert.equal(VK.docNguoi(kho), null);
});

test("văn khấn giỗ: lần giỗ, người mất từ gia phả, nhắc khi lệch ngày", () => {
  const m = new Map([["tuvi111.giaPha.v1", JSON.stringify([
    { id: "a", name: "Đoàn Văn C", deceased: true, deathLunar: { day: 9, month: 3, year: 2025 } },
    { id: "b", name: "Còn sống", deceased: false },
    { id: "c", name: "  ", deceased: true },
  ])]]);
  const kho = { getItem: (k) => (m.has(k) ? m.get(k) : null) };
  const ds = VK.nguoiMatGiaPha(kho);
  assert.deepEqual(ds, [{ id: "a", ten: "Đoàn Văn C", ngayAm: { day: 9, month: 3, year: 2025 } }]);
  assert.equal(VK.lanGio(2025, 2026), 1);
  const r = VK.soan("gio", info({ nguoiMat: { ten: "Đoàn Văn C", quanHe: "ông nội", ngayAm: ds[0].ngayAm, lan: 1 }, lunar: { day: 9, month: 3, year: 2026 } }));
  assert.match(VK.vanBan(r), /là giỗ đầu của ông nội Đoàn Văn C\./);
  assert.equal(r.goiY, "");
  assert.match(VK.soan("gio", info({ nguoiMat: { ten: "X", ngayAm: { day: 9, month: 3 }, lan: 5 } })).goiY, /9\/3/);
  assert.match(VK.vanBan(VK.soan("gio", info({ nguoiMat: { ten: "X", lan: 2 } }))), /là giỗ hết của X\./);
  m.set("tuvi111.giaPha.v1", "{hỏng");
  assert.deepEqual(VK.nguoiMatGiaPha(kho), []);
});

test("văn khấn cúng sao: điền tên vị sao, số đèn, hướng, Thái Tuế", () => {
  const V = require("../van-han.js");
  const sao = V.saoCuuDieu(V.tuoiMu(1984, 2026), 1);
  const r = VK.soan("sao-giai-han", info({ sao: { ten: sao.ten, ...sao.cung, tuoi: 43, canChiSinh: "Giáp Tý" }, thaiTue: V.thaiTue(1984, 2026) }));
  const chu = VK.vanBan(r);
  assert.match(chu, new RegExp(sao.cung.vi));
  assert.match(chu, new RegExp(`thắp ${sao.cung.den} ngọn đèn, quay về hướng ${sao.cung.huong}`));
  assert.match(chu, /Đương niên Thái Tuế năm Bính Ngọ/);
  assert.match(chu, /lại phạm Xung Thái Tuế/);
  assert.ok(!/undefined/.test(chu));
  const trong = VK.vanBan(VK.soan("sao-giai-han", info()));
  assert.ok(!/Thái Tuế/.test(trong));
  assert.match(trong, /gặp sao …+ chiếu mệnh\./);
});

test("văn khấn nhập trạch, khai trương, động thổ: điền nơi làm lễ và nhắc ngày", () => {
  const i = info({ noiMoi: "Số 9 đường Y", tenCoSo: "Tiệm Hoa Mai", congViec: "xây nhà", danhGiaNgay: "Khá" });
  assert.match(VK.vanBan(VK.soan("nhap-trach", i)), /Nay con dọn về ở tại Số 9 đường Y\./);
  assert.match(VK.vanBan(VK.soan("khai-truong", i)), /khai trương Tiệm Hoa Mai tại Số 9 đường Y\./);
  assert.match(VK.vanBan(VK.soan("dong-tho", i)), /khởi công xây nhà tại Số 9 đường Y\./);
  assert.equal(VK.soan("dong-tho", i).goiY, "Theo tab Ngày tốt, ngày này được xếp loại: Khá.");
  assert.match(VK.vanBan(VK.soan("dong-tho", info())), /khởi công xây dựng tại …+\./);
  assert.equal(VK.BAI.length, 64);
});

test("văn khấn Giao thừa: tên năm cũ, năm mới đúng", () => {
  assert.deepEqual(VK.haiNam({ year: 2026, month: 12, day: 30 }), { cu: "Bính Ngọ", moi: "Đinh Mùi" });
  assert.deepEqual(VK.haiNam({ year: 2027, month: 1, day: 1 }), { cu: "Bính Ngọ", moi: "Đinh Mùi" });
  const r = VK.soan("giao-thua-ngoai", info({ lunar: { year: 2026, month: 12, day: 30 } }));
  assert.match(VK.vanBan(r), /Thái Tuế năm Đinh Mùi chí đức Tôn thần, cùng Ngài Cựu niên Hành khiển năm Bính Ngọ\./);
  assert.equal(r.goiY, "");
  assert.ok(VK.soan("giao-thua-trong", info()).goiY);
});

test("văn khấn tất niên và mùng Một Tết: nhắc khi chọn sai dịp", () => {
  assert.equal(VK.soan("tat-nien", info({ lunar: { year: 2026, month: 12, day: 28 } })).goiY, "");
  assert.ok(VK.soan("tat-nien", info()).goiY);
  assert.equal(VK.soan("mung1-tet", info({ lunar: { year: 2027, month: 1, day: 1 } })).goiY, "");
  assert.match(VK.vanBan(VK.soan("mung1-tet", info({ lunar: { year: 2027, month: 1, day: 1 }, canChiNam: "Đinh Mùi" }))), /ngày mùng Một tháng Giêng năm Đinh Mùi \(âm lịch\), ngày đầu Xuân năm mới\./);
});

test("văn khấn vía Thần Tài: ghi đúng dịp mùng 10 tháng Giêng", () => {
  const r = VK.soan("via-than-tai", info({ lunar: { year: 2027, month: 1, day: 10 }, canChiNam: "Đinh Mùi" }));
  assert.equal(r.goiY, "");
  assert.match(VK.vanBan(r), /ngày mùng Mười tháng Giêng năm Đinh Mùi \(âm lịch\), ngày vía Thần Tài\./);
  assert.ok(VK.soan("via-than-tai", info()).goiY);
});

test("văn khấn dòng họ: giỗ Tổ, tảo mộ Thanh minh, báo cáo Tổ tiên", () => {
  const VK2 = require("../van-khan.js");
  const lunar = { day: 10, month: 3, year: 2026, leap: false };
  const g = VK2.soan("gio-to", { hoTen: "Đoàn Văn A", diaChi: "Hà Nội", lunar, canChiNam: "Bính Ngọ", dongHo: "Đoàn", thuyTo: "Đoàn Quý Công", nhaTho: "thôn Đông" });
  const gt = g.dong.join("\n");
  assert.match(gt, /cụ Thủy tổ Đoàn Quý Công dòng họ Đoàn/);
  assert.match(gt, /nhà thờ họ ở thôn Đông/);
  assert.match(gt, /ngày giỗ Tổ của dòng họ Đoàn/);
  const t = VK2.soan("thanh-minh", { hoTen: "Lê B", diaChi: "", lunar, canChiNam: "Bính Ngọ", nguoiMat: { ten: "Lê C", quanHe: "ông nội" } });
  assert.match(t.dong.join("\n"), /phần mộ của ông nội Lê C/);
  assert.match(t.dong.join("\n"), /dòng họ Lê/, "bỏ trống dòng họ thì lấy họ người khấn");
  assert.ok(t.goiY.includes("Thanh minh"));
  const b = VK2.soan("bao-to", { hoTen: "", diaChi: "", lunar, canChiNam: "Bính Ngọ", viecBao: "sinh" });
  assert.match(b.dong.join("\n"), /mới có thêm cháu/);
  const k = VK2.soan("bao-to", { hoTen: "", diaChi: "", lunar, canChiNam: "Bính Ngọ", viecBao: "con trai đi nghĩa vụ" });
  assert.match(k.dong.join("\n"), /kính cáo cùng Tổ tiên: con trai đi nghĩa vụ\./);
  for (const x of [g, t, b, k]) assert.ok(!/undefined/.test(VK2.vanBan(x)));
});

test("văn khấn 49 ngày và 100 ngày ghi đúng tên lễ và người mất", () => {
  const VK3 = require("../van-khan.js");
  const lunar = { day: 20, month: 5, year: 2026, leap: false };
  const a = VK3.soan("chung-that", { hoTen: "Trần D", diaChi: "", lunar, canChiNam: "Bính Ngọ", tuan: "49", nguoiMat: { ten: "Trần E", quanHe: "bà nội" } });
  assert.match(a.dong.join("\n"), /lễ Chung thất \(bốn mươi chín ngày\) của bà nội Trần E\./);
  const b = VK3.soan("chung-that", { hoTen: "", diaChi: "", lunar, canChiNam: "Bính Ngọ", tuan: "100", nguoiMat: {} });
  assert.match(b.dong.join("\n"), /lễ Tốt khốc \(một trăm ngày\)/);
  assert.ok(!/undefined/.test(VK3.vanBan(b)));
});

test("gợi ý ngày lễ 49 ngày theo ngày mất, báo khi ngày chọn trùng", () => {
  const VK4 = require("../van-khan.js");
  const lunar = { day: 20, month: 2, year: 2026, leap: false };
  const base = { hoTen: "", diaChi: "", lunar, canChiNam: "Bính Ngọ", tuan: "49", nguoiMat: { ten: "A" }, ngayLe: { d: 6, m: 4, y: 2026 } };
  assert.match(VK4.soan("chung-that", { ...base, ngayChon: { d: 6, m: 4, y: 2026 } }).goiY, /6\/4\/2026 dương lịch, đúng ngày đang chọn/);
  assert.match(VK4.soan("chung-that", { ...base, ngayChon: { d: 5, m: 4, y: 2026 } }).goiY, /chưa trùng/);
  assert.equal(VK4.soan("chung-that", { ...base, ngayLe: null }).goiY, "");
});

test("văn khấn cúng Mụ (đầy tháng, thôi nôi) và cúng chúng sinh", () => {
  const VK5 = require("../van-khan.js");
  const lunar = { day: 2, month: 7, year: 2026, leap: false };
  const a = VK5.soan("cung-mu", { hoTen: "", diaChi: "", lunar, canChiNam: "Bính Ngọ", tenBe: "Đoàn Gia An", leBe: "thoi-noi" });
  assert.match(a.dong.join("\n"), /lễ thôi nôi tròn một năm của cháu Đoàn Gia An/);
  assert.match(VK5.soan("cung-mu", { hoTen: "", diaChi: "", lunar, canChiNam: "Bính Ngọ" }).dong.join("\n"), /lễ đầy tháng của cháu ……/);
  const b = VK5.soan("co-hon", { hoTen: "", diaChi: "", lunar, canChiNam: "Bính Ngọ" });
  assert.match(b.dong.join("\n"), /cô hồn/);
  assert.ok(b.goiY.includes("Rằm tháng Bảy"));
  for (const x of [a, b]) assert.ok(!/undefined/.test(VK5.vanBan(x)));
});

test("văn khấn Tết Hàn thực, Đoan Ngọ, Trung thu: gợi ý ngày, đúng ngày thì ghi tên tết", () => {
  const VK7 = require("../van-khan.js");
  for (const [ma, m, d, ten] of [["han-thuc", 3, 3, "Tết Hàn thực"], ["doan-ngo", 5, 5, "Tết Đoan Ngọ"], ["trung-thu", 8, 15, "Tết Trung thu"]]) {
    const dung = VK7.soan(ma, { hoTen: "", diaChi: "", lunar: { day: d, month: m, year: 2027, leap: false }, canChiNam: "Đinh Mùi" });
    assert.ok(VK7.vanBan(dung).includes(ten)); assert.ok(!dung.goiY);
    const lech = VK7.soan(ma, { hoTen: "", diaChi: "", lunar: { day: 1, month: 1, year: 2027, leap: false }, canChiNam: "Đinh Mùi" });
    assert.ok(!VK7.vanBan(lech).includes(ten)); assert.ok(lech.goiY.length > 10);
    assert.ok(!/undefined/.test(VK7.vanBan(dung)));
  }
});

test("văn khấn: mỗi bài nằm đúng một nhóm, không có nhóm Khác", () => {
  const VK8 = require("../van-khan.js");
  const g = VK8.nhomBai();
  const tat = g.flatMap((x) => x.bai.map((b) => b.ma));
  assert.equal(tat.length, VK8.BAI.length);
  assert.equal(new Set(tat).size, VK8.BAI.length);
  assert.ok(!g.some((x) => x.ten === "Khác"));
});

test("văn khấn: gợi ý bài theo ngày lễ âm lịch", () => {
  const VK9 = require("../van-khan.js");
  const L = (day, month) => ({ day, month, year: 2027, leap: false });
  assert.deepEqual(VK9.baiTheoNgay(L(15, 8)), ["trung-thu"]);
  assert.deepEqual(VK9.baiTheoNgay(L(15, 7)), ["vu-lan", "co-hon"]);
  assert.deepEqual(VK9.baiTheoNgay(L(23, 12)), ["tien-tao"]);
  assert.deepEqual(VK9.baiTheoNgay(L(1, 4)), ["mung1-ram"]);
  assert.deepEqual(VK9.baiTheoNgay(L(9, 4)), []);
  for (const [d, m, ma] of [[9, 1, "ngoc-hoang"], [10, 3, "hung-vuong"], [15, 4, "ram-thang-tu"], [15, 10, "ha-nguyen"], [3, 1, "hoa-vang"]]) {
    assert.deepEqual(VK9.baiTheoNgay(L(d, m)), [ma]);
    assert.ok(!VK9.baiTheoNgay({ ...L(d, m), leap: true }).includes(ma));
  }
  for (const ds of Object.values({ a: VK9.baiTheoNgay(L(1, 1)), b: VK9.baiTheoNgay(L(10, 1)), c: VK9.baiTheoNgay(L(3, 3)), d: VK9.baiTheoNgay(L(5, 5)) }))
    for (const ma of ds) assert.ok(VK9.timBai(ma), ma);
});

test("văn khấn: ngày cuối năm âm (29 hoặc 30) nhắc tất niên, giao thừa", () => {
  const VK10 = require("../van-khan.js");
  const LN = require("../lich-ngay-tot.js");
  for (const nam of [2026, 2027, 2028]) {
    const [d, m, y] = LN.lunarToSolar(1, 1, nam + 1, 0);
    const jd = LN.jdFromDate(d, m, y) - 1;
    const [d0, m0, y0] = LN.jdToDate(jd);
    const am = LN.solarToLunar(d0, m0, y0);
    assert.equal(am.month, 12);
    assert.deepEqual(VK10.baiTheoNgay(am, LN.solarToLunar(d, m, y)), ["tat-nien", "giao-thua-ngoai", "giao-thua-trong", "ruoc-ong-ba", "don-tao"]);
  }
  assert.deepEqual(VK10.baiTheoNgay({ day: 28, month: 12, year: 2026, leap: false }, { day: 29, month: 12, year: 2026, leap: false }), []);
});

test("văn khấn: nhắc ngày giỗ trong gia phả trùng ngày đang chọn", () => {
  const VK11 = require("../van-khan.js");
  const ds = [{ id: "a", ten: "Ông nội", ngayAm: { day: 12, month: 3, year: 1990 } }, { id: "b", ten: "Bà nội", ngayAm: null }, { id: "c", ten: "Cụ", ngayAm: { day: 12, month: 4, year: 1970 } }];
  assert.deepEqual(VK11.gioTrongNgay(ds, { day: 12, month: 3, year: 2027, leap: false }).map((p) => p.ten), ["Ông nội"]);
  assert.deepEqual(VK11.gioTrongNgay(ds, { day: 13, month: 3, year: 2027, leap: false }), []);
  assert.deepEqual(VK11.gioTrongNgay(null, { day: 12, month: 3 }), []);
});

test("văn khấn: đường link mở thẳng một bài", () => {
  const VK12 = require("../van-khan.js");
  assert.equal(VK12.maLink("trung-thu"), "#vankhan=trung-thu");
  assert.equal(VK12.giaiMaLink("#vankhan=trung-thu"), "trung-thu");
  assert.equal(VK12.giaiMaLink("#vankhan=khong-co"), null);
  assert.equal(VK12.giaiMaLink("#vankhan=<script>"), null);
  assert.equal(VK12.giaiMaLink("#xam=quan-am-5"), null);
  for (const b of VK12.BAI) assert.equal(VK12.giaiMaLink(VK12.maLink(b.ma)), b.ma);
});

test("văn khấn đi lễ đình, đền, chùa: điền nơi lễ, điều cầu xin", () => {
  const VK13 = require("../van-khan.js");
  const lunar = { day: 15, month: 1, year: 2027, leap: false };
  const ds = ["le-phat", "duc-ong", "thanh-hoang", "thanh-mau", "thanh-tran", "quan-thanh", "thien-hau", "ba-chua-xu", "ba-chua-kho", "mieu-tho-dia"];
  const g = VK13.nhomBai().find((x) => x.ten === "Đi lễ đình, đền, chùa");
  assert.deepEqual(g.bai.map((b) => b.ma), [...ds, "thi-cu", "cau-con", "cau-an", "cau-sieu", "le-ta", "phong-sinh", "dia-tang", "quan-am", "ca-ong", "hai-ba-trung"]);
  for (const ma of ds) {
    const r = VK13.soan(ma, { hoTen: "Đoàn Văn Hiệp", diaChi: "Hà Nội", lunar, canChiNam: "Đinh Mùi", noiLe: "chùa Trấn Quốc", cau: "con thi đỗ đại học" });
    const t = VK13.vanBan(r);
    assert.match(t, /chùa Trấn Quốc/, ma); assert.match(t, /con thi đỗ đại học/, ma); assert.ok(r.goiY, ma);
    const k = VK13.vanBan(VK13.soan(ma, { hoTen: "", diaChi: "", lunar, canChiNam: "Đinh Mùi" }));
    assert.match(k, /nơi đây/, ma); assert.ok(!/undefined|cầu: \./.test(k), ma);
  }
});

test("bài mới có lời riêng, gợi ý và dùng đúng các trường nhập của tab Văn khấn", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const cacBai = [
    ["ram-thang-tu","Lễ Phật Đản (Rằm tháng Tư)","le"],
    ["ha-nguyen","Rằm tháng Mười (Hạ nguyên, cơm mới)","nha"],
    ["ruoc-ong-ba","Rước ông bà (30 Tết)","nha"],
    ["hoa-vang","Hóa vàng, tiễn ông bà (mùng 3 Tết)","nha"],
    ["don-tao","Đón ông Táo về (đêm 30 Tết)","linh"],
    ["khai-xuan","Khai xuân, mở hàng đầu năm","cho"],
    ["cung-xe","Cúng xe (mới mua hoặc đầu tháng)","xe"],
    ["ta-dat","Tạ đất (cuối năm)","cho"],
    ["do-mai","Cất nóc, đổ mái","cho"],
    ["sua-nha","Sửa nhà, sửa bếp","cho"],
    ["chuyen-ban-tho","Chuyển hoặc lập bàn thờ gia tiên","tho"],
    ["boc-bat-huong","Bốc bát hương mới","tho"],
    ["tra-nha","Trả nhà, dời khỏi chỗ ở cũ","cho"],
    ["an-tang","An táng (khấn thổ thần tại mộ)","mo"],
    ["cai-tang","Sang cát, cải táng","mo"],
    ["man-tang","Mãn tang (hết tang)","mat"],
    ["cung-com","Cúng cơm hằng ngày người mới mất","mat"],
    ["thi-cu","Cầu thi cử (Văn Miếu, đền thờ Văn Xương)","le"],
    ["cau-con","Cầu con","le"],
    ["cau-an","Cầu an đầu năm ở chùa","le"],
    ["cau-sieu","Cầu siêu cho người đã mất","mo"],
    ["le-ta","Lễ tạ cuối năm ở đền, chùa","le"],
    ["phong-sinh","Phóng sinh","le"],
    ["dia-tang","Lễ Đức Địa Tạng","le"],
    ["quan-am","Lễ Quán Thế Âm Bồ Tát","le"],
    ["ngoc-hoang","Vía Ngọc Hoàng (mùng 9 tháng Giêng)","le"],
    ["ca-ong","Lễ Nghinh Ông (lăng Ông Nam Hải)","le"],
    ["hai-ba-trung","Lễ đền Hai Bà Trưng","le"],
    ["hung-vuong","Lễ Giỗ Tổ Hùng Vương (mùng 10 tháng Ba)","le"],
  ];
  const duLieu = info({ noiMoi: "Số 9 đường Y", noiLe: "chùa Trấn Quốc", cau: "gia đình hòa thuận",
    nguoiMat: { ten: "Đoàn Văn C", quanHe: "ông nội" }, bienSo: "29A-123.45" });
  const loi = new Set();
  const truong = (id) => html.match(new RegExp('data-bai="([^"]+)"[^>]*>[^<]*<(?:input|select) id="' + id + '"'))?.[1].split(" ") || [];
  for (const [ma, ten, nhom] of cacBai) {
    assert.equal(VK.timBai(ma).ten, ten);
    const bai = VK.soan(ma, duLieu);
    const chu = bai.dong.join("\n");
    assert.ok(bai.goiY && !chu.includes("—"), ma);
    loi.add(chu);
    if (["cho", "tho"].includes(nhom)) {
      assert.match(chu, /Số 9 đường Y/, ma);
      assert.ok(truong("vkNoiMoi").includes(ma), ma);
    }
    if (["mat", "mo"].includes(nhom)) {
      assert.match(chu, /ông nội Đoàn Văn C/, ma);
      for (const id of ["vkNguoiMat", "vkTenMat", "vkQuanHe"]) assert.ok(truong(id).includes(ma), id + " " + ma);
    }
    if (["le", "mo"].includes(nhom)) {
      assert.match(chu, /chùa Trấn Quốc/, ma);
      assert.match(chu, /gia đình hòa thuận/, ma);
      for (const id of ["vkNoiLe", "vkCau"]) assert.ok(truong(id).includes(ma), id + " " + ma);
    }
  }
  assert.equal(loi.size, cacBai.length);
  assert.deepEqual(truong("vkBienSo"), ["cung-xe"]);
  assert.match(VK.vanBan(VK.soan("cung-xe", duLieu)), /biển số 29A-123\.45/);
  assert.doesNotMatch(VK.vanBan(VK.soan("cung-xe", info())), /biển số/);
  assert.match(html, /id="vkXacMinh" class="xac-minh chua vk-no-print"/);
});
