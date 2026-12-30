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
    const muc = ds.filter(x => x.ma === c.ma);
    assert.ok(muc.some(x => x.ten === c.ten), c.ten);
    assert.ok(muc.every(x => x.tt === "da-doi-chieu" && x.stt < 240), c.ten);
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

test("năm cách chưa xác minh giữ cảnh báo và nêu riêng điều kiện web đang dò", () => {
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
    assert.equal(x.tt, "chua-xac-minh");
    assert.equal(x.nguon, "");
    assert.match(x.dk, /^Chưa tìm được điều kiện hình thành trong nguồn Tử Vi\. Web đang dò khi /);
    assert.match(x.dk, /Mệnh hoặc (cung an )?Thân/);
    assert.match(x.dk, dk);
    const [muc] = T.tim(bang, x.ten);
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
  for (const i of [646, 882, 1072, 1281, 1347, 2266, 3724]) kiem(lap(i));
  assert.deepEqual([...dem].filter(([, so]) => !so), []);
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
  for (const x of ds) {
    const goc = x.ma ? C.DANH_SACH.find(c => c.ma === x.ma) : ds[(x.trung || x.stt) - 1];
    const muc = T.tim(bang, x.ten)[0];
    assert.equal(muc.ten, goc.ten, x.ten);
    // Phụ Thi Mã và Phù Thi Mã cùng cho chuỗi "phu thi ma".
    assert.ok(T.tim(bang, boDau(x.ten)).includes(muc), x.ten);
    if (x.han) assert.equal(T.tim(bang, x.han)[0], muc, x.ten);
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
