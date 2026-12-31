import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { TRANG } from "../dong-goi.mjs";

const require = createRequire(import.meta.url);
const api = require("../engine-js/web-api.js");
const C = require("../cach-cuc.js");
const S = require("../cach-cuc-250.js");
const T = require("../tra-sao.js");
require("../knowledge/y-nghia-sao.js");
const { DANH_SACH: ds } = S;
const dayDu = [...ds, ...S.BO_SUNG];
const moi = C.DANH_SACH.slice(52);

test("250 tên giữ nguyên chính tả, thứ tự và đủ 14 nhóm", () => {
  assert.equal(ds.length, 250);
  assert.equal(Object.keys(S.NHOM).length, 14);
  assert.equal(new Set(ds.map(x => x.nhom)).size, 14);
  // Dấu kiểm của 250 tên gốc nối bằng LF, không phụ thuộc đường dẫn của người biên soạn.
  const dau = createHash("sha256").update(ds.map(x => x.ten).join("\n")).digest("hex");
  assert.equal(dau, "850099d69558c9f0afc3a8c268c27b04b2fe55dd3153775b88b1c159979c5dcb");
  const ma = new Set(C.DANH_SACH.map(x => x.ma));
  for (const [i, x] of ds.entries()) {
    assert.equal(x.stt, i + 1);
    for (const k of ["ten", "han", "nhom", "loai", "dk", "y", "tt", "nguon", "ma"]) assert.equal(typeof x[k], "string", x.ten + " " + k);
    assert.ok(S.NHOM[x.nhom] && x.ten && x.dk && x.y, x.ten);
    assert.ok(["tot", "tuy", "xau"].includes(x.loai));
    assert.match(x.han, /^\p{Script=Han}*$/u);
    if (x.tt === "da-doi-chieu") {
      assert.ok(x.nguon.trim() && x.dk.trim().length > 10, x.ten);
      assert.doesNotMatch(x.dk, /chưa tìm được điều kiện/i);
    } else {
      assert.equal(x.tt, "chua-xac-minh");
      assert.match(x.dk, /chưa tìm được điều kiện/i);
    }
    if (x.stt >= 240) {
      assert.equal(x.nhom, "XIV");
      assert.match(x.dk, /vận hạn.*không kết luận từ lá số gốc/i);
      assert.equal(x.ma, "");
    }
    assert.ok(!x.ma || ma.has(x.ma), x.ten);
    assert.ok(Number.isInteger(x.trung));
    if (x.trung) {
      const goc = ds[x.trung - 1];
      assert.equal(goc?.trung, 0, x.ten);
      for (const k of ["dk", "tt", "ma"]) assert.equal(goc[k], x[k], x.ten);
    }
  }
  assert.equal(ds[0].tt, "chua-xac-minh");
  assert.match(ds[0].dk, /Tam Mệnh Thông Hội.*Bát Tự/);
  assert.equal(ds[0].ma, "");
  assert.ok(moi.length);
  for (const c of moi) {
    const muc = dayDu.filter(x => x.ma === c.ma);
    assert.ok(muc.some(x => x.ten === c.ten), c.ten);
    assert.ok(muc.every(x => x.tt === "da-doi-chieu" && (x.stt < 240 || x.stt > 250) && x.nhom !== "XIV"), c.ten);
  }
});

test("mục bổ sung liên tục, không trùng tên, chỉ dùng nguồn đã đối chiếu", () => {
  assert.equal(C.SO_CACH_GOC, 52);
  assert.ok(S.BO_SUNG.length > 0 && S.BO_SUNG.length <= 60);
  const ten = new Set([...ds, ...C.DANH_SACH.slice(0, 52)].map(x => x.ten.toLowerCase()));
  for (const [i, x] of S.BO_SUNG.entries()) {
    assert.equal(x.stt, 251 + i);
    assert.ok(!ten.has(x.ten.toLowerCase()), x.ten);
    ten.add(x.ten.toLowerCase());
    assert.equal(x.tt, "da-doi-chieu");
    assert.ok(x.nguon && x.dk.length > 10 && x.y && S.NHOM[x.nhom]);
    assert.ok(["tot", "xau", "tuy"].includes(x.loai));
    assert.match(x.han, /^\p{Script=Han}*$/u);
    if (x.nhom === "XIV") {
      assert.equal(x.ma, "");
      assert.match(x.dk, /vận hạn.*không kết luận từ lá số gốc/i);
    }
    if (x.ma) assert.ok(moi.some(c => c.ma === x.ma), x.ten);
  }
});

test("địa chỉ HTTPS nằm trong dòng Nguồn của từng tên đã xác minh thêm", () => {
  const bang = T.tim(T.tatCa(null), "", "cach");
  const moiCoNguon = [2, 8, 11, 19, 20, 31, 37, 42, 43, 44, 45, 50, 52, 53, 54, 55, 56, 57, 58, 64, 65, 71, 85, 100, 110, 119, 121, 127, 132, 136, 149, 170, 172, 192, 193, 195, 196, 198, 199, 202, 203, 210, 211, 213, 216, 217, 220, 227, 228, 229, 230, 238];
  for (const x of dayDu) {
    if (moiCoNguon.includes(x.stt)) assert.ok(x.url, x.ten);
    if (!x.url) continue;
    assert.equal(new URL(x.url).protocol, "https:");
    assert.equal(x.tt, "da-doi-chieu");
    const [muc] = T.tim(bang, x.ten);
    assert.ok(muc.y.some(([k, y]) => k.endsWith("Nguồn") && y.includes(x.url)), x.ten);
  }
});

test("nhãn tra cứu theo bộ dò kể cả khi loại trong danh mục khác", () => {
  const nhan = { tot: "thuận", tuy: "tùy trường hợp", xau: "cần để ý" };
  const bang = T.tim(T.tatCa(null), "", "cach");
  for (const c of C.DANH_SACH) {
    const muc = bang.find(x => x.ten === c.ten);
    assert.equal(muc.phu.split(" · ")[0], nhan[c.loai], c.ten);
  }
  // Giả lập danh mục lệch nhãn để kiểm tra nguồn nhãn độc lập với dữ liệu thật.
  const ctx = vm.createContext({ CachCuc: C, CachCuc250: { NHOM: S.NHOM, DANH_SACH: [{ ...ds[70], loai: "tuy" }] } });
  vm.runInContext(readFileSync(new URL("../tra-sao.js", import.meta.url), "utf8"), ctx);
  const [muc] = ctx.TraSao.tim(ctx.TraSao.tatCa(null), "Tử Phủ Vũ Tướng", "cach");
  assert.match(muc.phu, /^thuận · /);
});

test("năm cách đã tìm được nguồn vẫn nêu riêng điều kiện web đang dò", () => {
  const bang = T.tim(T.tatCa(null), "", "cach");
  for (const [stt, dk] of [
    [31, /không có chính tinh.*Thái Dương.*Thái Âm.*tam phương tứ chính.*miếu.*vượng.*đắc/],
    [58, /Long Trì.*Phượng Các.*Bạch Hổ.*Hoa Cái.*tam phương tứ chính/],
    [71, /Tử Vi.*Thiên Phủ.*Vũ Khúc.*Thiên Tướng.*tam phương tứ chính/],
    [210, /Thiên Tướng thủ.*Cự Môn đồng cung với Hóa Kỵ/],
    [216, /Cự Môn.*Hỏa Tinh.*Kình Dương.*tam phương tứ chính/],
  ]) {
    const x = ds[stt - 1];
    const c = C.DANH_SACH.find(c => c.ma === x.ma);
    assert.equal(x.loai, c.loai, x.ten);
    assert.equal(x.tt, "da-doi-chieu");
    assert.equal(x.nguon, x.url);
    assert.match(x.dk, /^.{10,}\. Web đang dò khi /);
    assert.match(x.dk, /Mệnh hoặc (cung an )?Thân/);
    assert.match(x.dk, dk);
    const [muc] = T.tim(bang, x.ten);
    assert.doesNotMatch(muc.phu, /Chưa xác minh/);
    assert.ok(muc.y.some(([k, y]) => k === "Điều kiện" && y === x.dk));
  }
});

test("vẫn cảnh báo khi có mã dò nhưng thiếu căn cứ đối chiếu", () => {
  const dsCu = [31, 58, 71, 210, 216].map(stt => {
    const x = ds[stt - 1];
    return { ...x, tt: "chua-xac-minh", url: "", nguon: "",
      dk: "Chưa tìm được điều kiện hình thành trong nguồn Tử Vi. " + x.dk.slice(x.dk.indexOf("Web đang dò")) };
  });
  const ctx = vm.createContext({ CachCuc: C, CachCuc250: { NHOM: S.NHOM, DANH_SACH: dsCu } });
  vm.runInContext(readFileSync(new URL("../tra-sao.js", import.meta.url), "utf8"), ctx);
  for (const x of dsCu) {
    const [muc] = ctx.TraSao.tim(ctx.TraSao.tatCa(null), x.ten, "cach");
    assert.match(muc.phu, /Chưa xác minh/);
    assert.ok(muc.y.some(([k, y]) => k === "Điều kiện" && y === x.dk));
  }
});

test("giản thể và phồn thể hiện cùng dòng Chữ Hán và tìm ra cùng mục, kể cả tên khác", () => {
  const bang = T.tim(T.tatCa(null), "", "cach");
  for (const [stt, gian, phon] of [
    [1, "水归大海", "水歸大海"], [107, "羊刃入庙", "羊刃入廟"], [115, "火贵", "火貴"],
    [152, "科权禄主", "科權祿主"], [166, "财荫夹印", "財蔭夾印"], [167, "财印夹禄", "財印夾祿"],
    [168, "荫印拱身", "蔭印拱身"], [169, "对面朝斗", "對面朝斗"], [245, "水上驾星", "水上駕星"],
  ]) {
    const x = ds[stt - 1];
    assert.equal(x.han, gian);
    assert.equal(x.hanKhac, phon);
    const [muc] = T.tim(bang, x.ten);
    const han = muc.y.find(([k]) => k === "Chữ Hán")[1].replace(/\.$/, "").split(", ");
    for (const chu of [gian, phon]) {
      assert.ok(han.includes(chu), chu);
      assert.equal(T.tim(bang, chu)[0], muc, chu);
    }
  }
});

function lap(i) {
  // Ngày, tháng, giờ giả lập, dùng cùng bộ máy với trang web.
  let n = Math.imul(i + 1, 2654435761) >>> 0;
  const lay = m => { const x = n % m; n = Math.floor(n / m); return x; };
  return api.generateChart({ name: "", day: lay(28) + 1, month: lay(12) + 1, year: 1940 + lay(100), hour: lay(12) * 2, gender: lay(2) ? 1 : -1, minute: 30, annual_year: 2026 }).chart;
}

test("dò trên lá số thật, kiểm vị trí, tần suất và nhãn tra cứu của từng cách mới", () => {
  const dem = new Map(moi.map(x => [x.ma, 0]));
  const kiem = (chart) => {
    const sao = new Map(chart.palaces.flatMap(p => p.stars.map(s => [s.saoTen, p.branch_name])));
    const khop = C.timCachCuc(chart);
    assert.equal(new Set(khop.map(x => x.ma)).size, khop.length);
    assert.ok(!khop.some(x => x.ma === "van-que") || !khop.some(x => x.ma === "van-quy"));
    for (const x of khop) {
      if (!dem.has(x.ma)) continue;
      if (!dem.get(x.ma)) {
        const muc = T.tim(T.tatCa(chart), x.ten, "cach")[0];
        assert.equal(muc.ten, x.ten);
        assert.ok(muc.noi.includes(x.vi), x.ten);
      }
      assert.equal(typeof x.vi, "string");
      for (const viTri of x.vi.replace("Tuần, Triệt", "Tuần và Triệt").split(", ")) {
        const [ten, chi] = viTri.split(" ở ");
        assert.ok(sao.has(ten), x.vi);
        assert.equal(chi.split(" gặp ")[0], sao.get(ten), x.vi);
      }
      dem.set(x.ma, dem.get(x.ma) + 1);
    }
  };
  const n = 500;
  for (let i = 0; i < n; i++) kiem(lap(i));
  for (const [ma, so] of dem) assert.ok(so <= n * 0.4, ma + " " + so + "/" + n);
  // Bổ sung các ca hiếm, không dùng chúng để tính tỷ lệ trong mẫu trên.
  for (const i of [646, 882, 1072, 1128, 1281, 1347, 1488, 1752, 2172, 2266, 2317, 2368, 3724, 41678]) kiem(lap(i));
  assert.deepEqual([...dem].filter(([, so]) => !so), []);
});

test("từng mã sau 52 cách gốc có lá số khớp và lá số không khớp cố định", () => {
  // Mỗi dòng ghi mã, chỉ số mẫu dương và chỉ số mẫu âm trong lap().
  const mau = [
    ["chien-ma", 11, 0],
    ["chiet-tien", 30, 0],
    ["chiet-tuc", 12, 0],
    ["chinh-vi", 5, 0],
    ["chung-thuy", 646, 0],
    ["co-cu-dong", 31, 0],
    ["co-ty-hoi", 23, 0],
    ["con-lang", 1752, 0],
    ["cu-co-dau", 1281, 0],
    ["cu-linh", 18, 0],
    ["cu-nhat-dong", 22, 0],
    ["cu-tu-sat", 18, 0],
    ["cuc-cu", 1, 0],
    ["cuc-huong", 300, 0],
    ["cung-do", 24, 0],
    ["dac-tam", 99, 0],
    ["dac-tu", 122, 0],
    ["dan-tri", 25, 0],
    ["dao-pham", 309, 0],
    ["de-hung", 5, 0],
    ["de-la", 8, 0],
    ["doi-dien-dau", 160, 0],
    ["dong-minh", 18, 0],
    ["gia-nghi", 55, 0],
    ["giap-de", 2, 0],
    ["giap-quy", 14, 0],
    ["hinh-tu-linh", 490, 0],
    ["ho-canh", 114, 0],
    ["ho-dan", 47, 0],
    ["ho-kiem", 41678, 0],
    ["ho-sac", 57, 0],
    ["ho-tay", 12, 0],
    ["ho-tay-son", 12, 0],
    ["hoa-am", 6, 0],
    ["hoa-da", 7, 0],
    ["hoa-duong", 7, 0],
    ["hoa-linh-ky", 2266, 0],
    ["hoa-linh-sat", 279, 0],
    ["hoa-linh-tham", 237, 0],
    ["hoa-phan-quy", 26, 0],
    ["hoa-quy", 5, 0],
    ["khoa-danh", 16, 0],
    ["khoa-danh-loc", 50, 0],
    ["khoa-minh", 230, 0],
    ["khoa-pha", 15, 0],
    ["khoa-quyen-giap", 14, 0],
    ["khoi-viet-giap", 8, 0],
    ["khong-kiep-ky", 431, 0],
    ["khong-kiep-sat", 6, 0],
    ["kiem-van-vo", 32, 0],
    ["kinh-da-giap", 5, 0],
    ["kinh-da-sat", 27, 0],
    ["liem-sat-linh", 2172, 0],
    ["liem-thanh", 1128, 0],
    ["liem-van-vo", 278, 0],
    ["lien-chau", 39, 0],
    ["linh-da", 7, 0],
    ["linh-duong", 7, 0],
    ["lo-thuong", 51, 0],
    ["loc-hop", 194, 0],
    ["loc-luong-sat", 215, 0],
    ["loc-ma-an", 50, 0],
    ["loc-uyen", 22, 0],
    ["loc-van", 22, 0],
    ["loc-xung", 5, 0],
    ["long-nhap-uyen", 79, 0],
    ["long-phiem-hai", 35, 0],
    ["long-van", 25, 0],
    ["luong-cung-nguyet", 1347, 0],
    ["luong-dong", 41, 0],
    ["luong-long", 25, 0],
    ["luong-ma", 117, 0],
    ["luong-trung", 275, 0],
    ["ma-dan", 32, 0],
    ["ma-hoi", 6, 0],
    ["ma-than", 84, 0],
    ["ma-ti", 23, 0],
    ["ma-trang-sinh", 6, 0],
    ["menh-phung-khong", 399, 0],
    ["mieu-bien", 1488, 0],
    ["minh-chau", 52, 0],
    ["ngoc-tu", 40, 0],
    ["nguong-dau", 242, 0],
    ["nguyet-dan", 153, 0],
    ["nguyet-dong-sat", 268, 0],
    ["nhat-ho", 452, 0],
    ["nhat-nguyet-bich", 27, 0],
    ["nhat-nguyet-dong", 14, 0],
    ["nhat-nguyet-tai", 5, 0],
    ["nhat-nguyet-tang", 0, 1],
    ["nhat-nguyet-tat", 211, 0],
    ["nhat-tram", 24, 0],
    ["nhi-dieu", 87, 0],
    ["pha-ham", 9, 0],
    ["phong-luu-hinh", 1, 0],
    ["phong-luu-thai", 1072, 0],
    ["phu-bat", 55, 0],
    ["phu-cung-van", 4, 0],
    ["phu-du", 10, 0],
    ["phu-thi", 11, 0],
    ["phu-thi-ma", 242, 0],
    ["quan-xa", 62, 0],
    ["quy-giap", 1, 0],
    ["quyen-loc", 206, 0],
    ["quyen-loc-sinh", 19, 0],
    ["sinh-bat-phung", 9, 0],
    ["song-loc-giap", 15, 0],
    ["song-long", 79, 0],
    ["ta-huu-dong", 63, 0],
    ["ta-huu-giap", 18, 0],
    ["ta-huu-khoa", 159, 0],
    ["ta-huu-trieu", 7, 0],
    ["tai-da", 2317, 0],
    ["tai-loc-ma", 3724, 0],
    ["tai-tu", 32, 0],
    ["tam-ky", 90, 0],
    ["tam-minh", 21, 0],
    ["tam-phuong-sat", 70, 0],
    ["thanh-van", 79, 0],
    ["thiem-cung", 388, 0],
    ["thien-at", 374, 0],
    ["thien-phu-trieu", 59, 0],
    ["thu-hung", 6, 0],
    ["thuy-hoa", 53, 0],
    ["thuy-moc", 153, 0],
    ["tien-ma", 45, 0],
    ["toa-quy", 55, 0],
    ["trieu-thien", 2368, 0],
    ["trieu-thien-tu", 16, 0],
    ["tu-phu-dong", 10, 0],
    ["tu-phu-trieu", 30, 0],
    ["tuan-ma", 3, 0],
    ["tuong-tinh", 7, 0],
    ["van-giap", 94, 0],
    ["van-luong", 98, 0],
    ["van-que", 18, 0],
    ["van-quy", 45, 0],
    ["van-that", 4, 0],
    ["van-tinh-trieu", 0, 2],
    ["van-vu-tai", 68, 0],
    ["vu-khuc-mao", 65, 0],
    ["vu-tham-than", 882, 0],
    ["xuong-khuc-giap", 68, 0],
  ];
  assert.deepEqual(mau.map(([ma]) => ma), moi.map(x => x.ma).sort());
  const daLap = new Map();
  function co(i, ma) {
    if (!daLap.has(i)) daLap.set(i, new Set(C.timCachCuc(lap(i)).map(x => x.ma)));
    return daLap.get(i).has(ma);
  }
  for (const [ma, duong, am] of mau) {
    assert.equal(co(duong, ma), true, ma + " phải khớp mẫu " + duong);
    assert.equal(co(am, ma), false, ma + " không được khớp mẫu " + am);
  }
});

test("thiếu một vế bắt buộc thì không nhận cách dù các sao còn lại giữ nguyên", () => {
  const co = (chart, ma) => C.timCachCuc(chart).some(x => x.ma === ma);
  const thienAt = lap(374);
  assert.ok(co(thienAt, "thien-at"));
  const menh = thienAt.palaces.find(p => p.palace_name === "Mệnh");
  for (const sao of menh.stars) if (sao.nature === "main") sao.saoDacTinh = "H";
  assert.ok(!co(thienAt, "thien-at"));

  const tienMa = lap(45);
  assert.ok(co(tienMa, "tien-ma"));
  const tim = ten => tienMa.palaces.flatMap(p => p.stars).find(s => s.saoTen === ten);
  const ma = tim("Thiên mã"), cai = tim("Hoa cái");
  [ma.saoTen, cai.saoTen] = [cai.saoTen, ma.saoTen];
  assert.ok(!co(tienMa, "tien-ma"));
});

test("tần suất của cả bộ dò khi Mệnh và Thân cùng cung trên 300 lá số", () => {
  // Chỉ một cung gốc cho cả 52 cách cũ lẫn các cách mới. Mẫu đủ giờ sinh
  // ở bài trên kiểm riêng giới hạn của cách mới khi dò cả hai cung.
  const dem = new Map(C.DANH_SACH.map(x => [x.ma, 0]));
  for (let i = 0; i < 300; i++) {
    const c = api.generateChart({ name: "", gender: i % 2 ? 1 : -1, year: 1960 + i % 60,
      month: 1 + Math.floor(i / 5) % 12, day: 1 + i * 11 % 28,
      hour: Math.floor(i / 2) % 2 ? 12 : 0, minute: 30, annual_year: 2026 }).chart;
    assert.equal(c.heaven.menh_branch, c.heaven.than_branch);
    for (const x of C.timCachCuc(c)) dem.set(x.ma, dem.get(x.ma) + 1);
  }
  for (const [ma, so] of dem) assert.ok(so <= 120, ma + " " + so + "/300");
});

test("tìm theo cả 250 tên không dấu, chữ Hán, tên khác và giữ một kết quả cho mỗi mã", () => {
  const bang = T.tim(T.tatCa(null), "", "cach");
  assert.equal(new Set(bang.map(x => x.ten.toLowerCase())).size, bang.length);
  const boDau = globalThis.YNghiaSao.boDau;
  for (const x of dayDu) {
    const goc = x.ma ? C.DANH_SACH.find(c => c.ma === x.ma) : dayDu[(x.trung || x.stt) - 1];
    const muc = T.tim(bang, x.ten)[0];
    assert.equal(muc.ten, goc.ten, x.ten);
    // Phụ Thi Mã và Phù Thi Mã cùng cho chuỗi "phu thi ma".
    assert.ok(T.tim(bang, boDau(x.ten)).includes(muc), x.ten);
    for (const chu of [x.han, x.hanKhac].filter(Boolean)) assert.equal(T.tim(bang, chu)[0], muc, x.ten);
    if (x.tt === "chua-xac-minh") assert.match(muc.phu, /Chưa xác minh/);
    for (const t of [x.dk, x.y, x.nguon].filter(Boolean)) assert.ok(muc.y.some(([, y]) => y.includes(t)), x.ten);
  }
  assert.equal(T.tim(bang, "dai thuy trieu dong")[0].ten, "Chúng Thủy Triều Đông");
  assert.equal(T.tim(bang, "紫府同宮")[0].ten, "Tử Phủ Đồng Cung");
});

test("Cách cục nổi bật có tên và lý do ngay cả trước khi mở Tra cứu", () => {
  const ctx = vm.createContext({ document: { getElementById: () => null, querySelector: () => null, addEventListener() {} } });
  ctx.window = ctx;
  for (const f of TRANG.filter(t => /^(knowledge\/|cach-cuc|la-so-mo-rong|bat-tu-mo-rong|offline-summary)/.test(t))) {
    vm.runInContext(readFileSync(new URL("../" + f, import.meta.url), "utf8"), ctx, { filename: f });
  }
  assert.equal(ctx.CachCuc250, undefined);
  const chart = lap(646);
  const doc = ctx.OfflineReading.buildOfflineReading(chart).markdown;
  const cach = C.timCachCuc(chart).find(c => c.ma === "chung-thuy");
  assert.ok(doc.includes("**Chúng Thủy Triều Đông**") && doc.includes(cach.vi));
  assert.ok(!doc.includes("**Đại Thủy Triều Đông**"));
});

test("danh mục chỉ nạp trong tab Tra cứu và được lưu ngoại tuyến đúng phiên bản", () => {
  const { NHOM } = require("../tab-lazy.js");
  assert.ok(!TRANG.includes("cach-cuc-250.js"));
  assert.deepEqual(NHOM.tracuu.map(src => src.split("?")[0]), ["cach-cuc-250.js", "tra-sao.js"]);
  assert.equal(Object.values(NHOM).flat().filter(src => src.startsWith("cach-cuc-250.js")).length, 1);
  const sw = readFileSync(new URL("../service-worker.js", import.meta.url), "utf8");
  for (const src of NHOM.tracuu) assert.ok(sw.includes('"./' + src + '"'), src);
});
