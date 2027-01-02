import assert from "node:assert/strict";
import { test } from "node:test";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const require = createRequire(import.meta.url);
const DT = require("../dinh-den-chua.js");

const den = {
  ma: "den-hung", ten: "Đền Hùng", loai: "den", noi: "Phú Thọ", tho: ["Các Vua Hùng"],
  lichSu: "Qua nhiều lần tu bổ", truyenThuyet: "Con Rồng cháu Tiên", leHoi: "Giỗ Tổ",
  khan: "hung-vuong", xacMinh: "Đã đối chiếu hai nguồn.", nguon: [{ ten: "Nguồn & tư liệu", url: "https://example.org/?a=1&b=2" }],
};
const chua = { ma: "chua-mau", ten: "Chùa Mẫu", loai: "chua", noi: "", tho: ["Quán Thế Âm"] };
const than = { ma: "vua-hung", ten: "Vua Hùng", hieu: "", suTich: "Truyền đời", thoO: ["den-hung"], ngayVia: "Mùng 10 tháng Ba" };
const dien = { ma: "trau-cau", ten: "Trầu cau", chuHan: "檳榔", ke: "Chuyện anh em", yNghia: "Nghĩa tình" };
const data = { diTich: [den, chua], than: [than], dienTich: [dien] };
const dienCo = { ma: "truyen-mau", ten: "Truyện mẫu", ke: "Tương truyền có một người giữ đền.", xacMinh: "Đã đối chiếu." };
const tuc = { ma: "le-mau", ten: "Lễ mẫu", nhom: "gia-dinh", ke: "Con cháu sum họp.", luuY: "Tùy từng vùng.", xacMinh: "Đã đối chiếu hai nguồn." };
const tucKhac = { ma: "tet-mau", ten: "Tết mẫu", nhom: "le-tet", ke: "Con cháu về nhà.", xacMinh: "Chưa xác minh." };
const co = { dienTich: [dienCo], tucLe: [tuc, tucKhac] };

test("gộp điển tích cũ và cổ, tìm không dấu và lọc nhóm tục lệ", () => {
  const gop = DT.gopDuLieu(data, co);
  assert.deepEqual(DT.loc(gop, { loaiMuc: "dienTich" }), [dien, dienCo]);
  assert.deepEqual(DT.loc(gop, { loaiMuc: "dienTich", tim: "giu den", nhom: "le-tet" }), [dienCo]);
  assert.deepEqual(DT.loc(gop, { loaiMuc: "tucLe", tim: "con chau" }), [tuc, tucKhac]);
  assert.deepEqual(DT.loc(gop, { loaiMuc: "tucLe", tim: "tuy tung vung", nhom: "gia-dinh", xacMinh: "du" }), [tuc]);
  assert.deepEqual(DT.loc(gop, { loaiMuc: "tucLe", tim: "con chau", nhom: "le-tet" }), [tucKhac]);
  const cu = DT.gopDuLieu(data);
  assert.deepEqual(DT.loc(cu, { loaiMuc: "dienTich" }), [dien]);
  assert.deepEqual(DT.loc(cu, { loaiMuc: "tucLe" }), []);
  assert.deepEqual(data.dienTich, [dien]);
});

test("lọc xác minh trên cả bốn mục, bản ghi thiếu trạng thái tính là chưa xác minh", () => {
  const thanDaDoiChieu = { ...than, xacMinh: "Đã đối chiếu." };
  const gop = DT.gopDuLieu({ ...data, than: [than, thanDaDoiChieu] }, co);
  for (const [loaiMuc, da, chuaXacMinh] of [
    ["diTich", den, chua],
    ["than", thanDaDoiChieu, than],
    ["dienTich", dienCo, dien],
    ["tucLe", tuc, tucKhac],
  ]) {
    assert.deepEqual(DT.loc(gop, { loaiMuc, xacMinh: "du" }), [da]);
    assert.deepEqual(DT.loc(gop, { loaiMuc, xacMinh: "chua" }), [chuaXacMinh]);
  }
});

test("bỏ dấu tiếng Việt, lọc mục và loại, tìm trong tên, nơi, thần thờ và truyền thuyết", () => {
  assert.equal(DT.boDau("ĐÌNH ĐỀN CHÙA, Quán Thế Âm"), "dinh den chua, quan the am");
  assert.equal(DT.boDau("Đe\u0302\u0300n"), "den");
  assert.deepEqual(DT.loc(data), [den, chua]);
  for (const tim of ["den hung", " phu tho ", "cac vua hung", "con rong chau tien", "hung tho"]) {
    assert.deepEqual(DT.loc(data, { tim }), [den], tim);
  }
  assert.deepEqual(DT.loc(data, { loaiMuc: "diTich", loai: "chua", tim: "QUAN THE AM" }), [chua]);
  assert.deepEqual(DT.loc(data, { loaiMuc: "diTich", loai: "chua", tim: "hong" }), []);
  assert.deepEqual(DT.loc(data, { loaiMuc: "than", loai: "chua", tim: "phu tho" }), [than]);
  assert.deepEqual(DT.loc(data, { loaiMuc: "dienTich", tim: "nghia tinh" }), [dien]);
  assert.deepEqual(DT.loc(data, { loaiMuc: "constructor" }), []);
});

test("di tích có khối đóng sẵn, lịch sử và truyền thuyết riêng, nguồn HTTPS và link bài khấn", () => {
  const html = DT.htmlDiTich(den);
  assert.match(html, /^<details class="card lich-block" data-ma="den-hung">/);
  assert.match(html, /<summary>Đền Hùng<\/summary>/);
  assert.match(html, /<strong>Lịch sử:<\/strong> Qua nhiều lần tu bổ/);
  assert.match(html, /<strong>Truyền thuyết:<\/strong> Con Rồng cháu Tiên/);
  assert.match(html, /class="xac-minh du">Đã đối chiếu hai nguồn\./);
  assert.match(html, /href="#vankhan=hung-vuong">Mở bài khấn/);
  assert.match(html, /href="https:\/\/example\.org\/\?a=1&amp;b=2" target="_blank" rel="noopener noreferrer">Nguồn &amp; tư liệu/);
  assert.doesNotMatch(DT.htmlDiTich(chua), /Địa điểm|Truyền thuyết|Lịch sử|Nguồn|Mở bài khấn|xac-minh/);
});

test("thần có link nơi thờ và nhãn chưa xác minh, điển tích có chữ Hán và ý nghĩa", () => {
  const h = DT.htmlThan({ ...than, xacMinh: "Chưa xác minh: nguồn duy nhất." }, data.diTich);
  assert.match(h, /<a href="#ditich=den-hung">Đền Hùng<\/a>/);
  assert.match(h, /class="xac-minh chua">Chưa xác minh: nguồn duy nhất\./);
  assert.doesNotMatch(h, /Hiệu/);
  const t = DT.htmlDienTich(dien);
  assert.match(t, /Chữ Hán:<\/strong> 檳榔/);
  assert.match(t, /Ý nghĩa:<\/strong> Nghĩa tình/);
  const le = DT.htmlTucLe(tuc);
  assert.match(le, /Nhóm:<\/strong> Gia đình/);
  assert.match(le, /Lưu ý:<\/strong> Tùy từng vùng/);
});

test("thoát HTML trong thẻ và thuộc tính, từ chối URL không phải HTTPS", () => {
  const payload = '<img src=x onerror="alert(1)">';
  const muc = {
    ma: payload, ten: payload, loai: payload, noi: payload, tho: [payload], lichSu: payload,
    truyenThuyet: payload, leHoi: payload, khan: payload, xacMinh: payload, hieu: payload,
    suTich: payload, thoO: [payload], ngayVia: payload, chuHan: payload, ke: payload, yNghia: payload,
    nhom: payload, luuY: payload,
    nguon: [
      { ten: payload, url: 'https://example.org/?q=">&' },
      { ten: "JS", url: "javascript:alert(1)" },
      { ten: "HTTP", url: "http://example.org" },
      { ten: "Thiếu máy chủ", url: "https://" },
    ],
  };
  for (const h of [DT.htmlDiTich(muc), DT.htmlThan(muc, [muc]), DT.htmlDienTich(muc), DT.htmlTucLe(muc)]) {
    assert.ok(!h.includes(payload));
    assert.ok(h.includes("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;"));
    assert.match(h, /href="https:\/\/example\.org\/\?q=&quot;&gt;&amp;"/);
    assert.doesNotMatch(h, /javascript:|http:\/\/|href="https:\/\/"|#vankhan=|#ditich=/);
  }
});

test("chỉ giải mã hash di tích hợp lệ", () => {
  assert.equal(DT.giaiMaLink("#ditich=den-2"), "den-2");
  for (const hash of [null, "#ditich=", "#vankhan=gio", "#ditich=<script>", "#ditich=den%22", "#ditich=den&x=y"]) {
    assert.equal(DT.giaiMaLink(hash), null);
  }
});

test("lọc và dựng HTML khi trình duyệt thiếu URL.canParse và Object.hasOwn", () => {
  const canParse = Object.getOwnPropertyDescriptor(URL, "canParse");
  const hasOwn = Object.getOwnPropertyDescriptor(Object, "hasOwn");
  try {
    delete URL.canParse;
    delete Object.hasOwn;
    assert.deepEqual(DT.loc(data, { tim: "đền hùng" }), [den]);
    assert.deepEqual(DT.loc(data, { loaiMuc: "constructor" }), []);
    assert.match(DT.htmlDiTich(den), /<strong>Loại:<\/strong> Đền/);
    assert.match(DT.htmlDiTich(den), /href="https:\/\/example\.org\//);
    assert.doesNotMatch(DT.htmlDiTich({ ...den, nguon: [{ url: "https://" }] }), /<h3>Nguồn<\/h3>/);
    assert.match(DT.htmlThan(than, data.diTich), /Đền Hùng<\/a>/);
    assert.match(DT.htmlDienTich(dien), /Nghĩa tình/);
  } finally {
    if (canParse) Object.defineProperty(URL, "canParse", canParse);
    if (hasOwn) Object.defineProperty(Object, "hasOwn", hasOwn);
  }
});

test("hash mở đúng mục, bỏ bộ lọc, mở và chuyển tiêu điểm đến đúng thẻ", () => {
  let tieuDiem;
  const ds = {
    children: [],
    set innerHTML(html) { assert.equal(html, ""); this.children = []; },
    insertAdjacentHTML(_, html) {
      this.children.push(...Array.from(html.matchAll(/data-ma="([^"]+)"/g), ([, ma]) => ({
        dataset: { ma }, open: false, than: "", scrollIntoView() {},
        insertAdjacentHTML(_v, h) { this.than += h; },
        querySelector: () => ({ focus: () => { tieuDiem = ma; } }),
      })));
    },
  };
  const o = {
    "tab-ditich": { dataset: {} },
    dtMuc: { value: "diTich" }, dtLoai: { value: "chua" }, dtTim: { value: "chùa" },
    dtNhom: { value: "le-tet" }, dtXacMinh: { value: "chua" },
    dtLoaiWrap: {}, dtNhomWrap: {}, dtDem: {}, dtDanhSach: ds, dtXemThem: {},
  };
  const nghe = {};
  for (const k of ["dtMuc", "dtLoai", "dtTim", "dtNhom", "dtXacMinh", "dtDanhSach", "dtXemThem"]) {
    o[k].addEventListener = (event, callback) => { nghe[k + event] = callback; };
  }
  let daMoTab = false;
  const ctx = {
    location: { hash: "#ditich=den-hung" }, URL, DinhDenChuaData: data,
    document: {
      readyState: "complete", getElementById: (id) => o[id],
      querySelector: () => ({ click() { daMoTab = true; } }),
    },
    addEventListener: (event, callback) => { nghe[event] = callback; }, setTimeout, clearTimeout,
  };
  ctx.self = ctx;
  vm.runInNewContext("const DINH_DEN_CHUA_CO = " + JSON.stringify(co), ctx);
  vm.runInNewContext(readFileSync(new URL("../dinh-den-chua.js", import.meta.url), "utf8"), ctx);
  assert.ok(daMoTab);
  assert.equal(o.dtLoai.value, "");
  assert.equal(o.dtTim.value, "");
  assert.equal(o.dtDem.textContent, "2 mục");
  assert.deepEqual(ds.children.map((x) => x.open), [true, false]);

  o.dtMuc.value = "than";
  nghe.dtMucchange();
  assert.ok(o.dtLoaiWrap.hidden);
  assert.equal(ds.children[0].than, "", "chưa mở thẻ thì chưa dựng nội dung");
  ds.children[0].open = true;
  nghe.dtDanhSachtoggle({ target: ds.children[0] });
  assert.match(ds.children[0].than, /href="#ditich=den-hung"/);
  nghe.dtDanhSachtoggle({ target: ds.children[0] });
  assert.equal(ds.children[0].than.split("den-hung").length, 2, "mở lại không dựng hai lần");
  nghe.dtDanhSachclick({
    target: { closest: () => ({ hash: "#ditich=den-hung" }) },
    preventDefault() {},
  });
  assert.equal(o.dtMuc.value, "diTich");
  assert.ok(!o.dtLoaiWrap.hidden);

  for (const [ma, muc] of [[tuc.ma, "tucLe"], [dienCo.ma, "dienTich"], [dien.ma, "dienTich"]]) {
    o.dtNhom.value = "le-tet";
    o.dtXacMinh.value = "du";
    o.dtTim.value = "không khớp";
    ctx.location.hash = "#ditich=" + ma;
    nghe.hashchange();
    assert.equal(o.dtMuc.value, muc);
    assert.equal(o.dtLoaiWrap.hidden, true);
    assert.equal(o.dtNhomWrap.hidden, muc !== "tucLe");
    assert.equal(o.dtNhom.value, "");
    assert.equal(o.dtXacMinh.value, "");
    assert.equal(o.dtTim.value, "");
    assert.deepEqual(ds.children.filter((x) => x.open).map((x) => x.dataset.ma), [ma]);
    assert.equal(tieuDiem, ma);
  }

  o.dtMuc.value = "tucLe";
  nghe.dtMucchange();
  o.dtNhom.value = "le-tet";
  nghe.dtNhomchange();
  assert.equal(o.dtDem.textContent, "1 mục");
  assert.deepEqual(ds.children.map((x) => x.dataset.ma), [tucKhac.ma]);
  o.dtXacMinh.value = "du";
  nghe.dtXacMinhchange();
  assert.equal(o.dtDem.textContent, "0 mục");
});

test("mục Lễ hội: tìm theo nơi và thời gian, in đủ dòng, gộp cả phần mở rộng", () => {
  const hoi = { ma: "hoi-mau", ten: "Hội mẫu", noi: "Bắc Ninh", thoiGian: "Rằm tháng Giêng", ke: "Dân làng rước kiệu.", xacMinh: "Chưa xác minh." };
  const denMoi = { ma: "den-moi", ten: "Đền mới", loai: "den", noi: "Nam Định", tho: [] };
  const gop = DT.gopDuLieu(data, co, { leHoi: [hoi], diTich: [denMoi] });
  assert.deepEqual(DT.loc(gop, { loaiMuc: "leHoi", tim: "ram thang gieng bac ninh" }), [hoi]);
  assert.deepEqual(DT.loc(gop, { loaiMuc: "diTich", tim: "nam dinh" }), [denMoi]);
  assert.equal(gop.dienTich.length, 2);
  const h = DT.htmlLeHoi(hoi);
  assert.match(h, /Địa điểm:<\/strong> Bắc Ninh/);
  assert.match(h, /Thời gian:<\/strong> Rằm tháng Giêng/);
  assert.match(h, /Dân làng rước kiệu/);
  assert.match(h, /xac-minh chua/);
});

test("danh sách dài in 60 mục mỗi lần, bấm Xem thêm và link trực tiếp đều tới đúng thẻ, kể cả mục ở tệp theo miền", () => {
  const nhieu = Array.from({ length: 150 }, (_, i) => ({ ...chua, ma: "chua-" + i, ten: "Chùa " + i }));
  const nghe = {}, o = { "tab-ditich": { dataset: {} } };
  for (const k of ["dtMuc", "dtLoai", "dtTim", "dtNhom", "dtXacMinh", "dtLoaiWrap", "dtNhomWrap", "dtDem", "dtDanhSach", "dtXemThem"]) {
    o[k] = { value: k === "dtMuc" ? "diTich" : "", addEventListener: (e, f) => { nghe[k + e] = f; } };
  }
  const ds = Object.assign(o.dtDanhSach, {
    children: [],
    insertAdjacentHTML(_, html) {
      for (const [, ma] of html.matchAll(/data-ma="([^"]+)"/g)) this.children.push({ dataset: { ma }, insertAdjacentHTML() {}, scrollIntoView() {}, querySelector: () => null });
    },
  });
  Object.defineProperty(ds, "innerHTML", { set() { ds.children = []; } });
  const ctx = {
    location: { hash: "" }, URL, DinhDenChuaData: { diTich: [den], than: [], dienTich: [] }, DINH_DEN_CHUA_MO_RONG: { diTich: nhieu.slice(0, 100) },
    DINH_DEN_CHUA_DS: nhieu.slice(100),
    document: { readyState: "complete", getElementById: (id) => o[id], querySelector: () => null },
    addEventListener: (e, f) => { nghe[e] = f; }, setTimeout, clearTimeout,
  };
  ctx.self = ctx;
  vm.runInNewContext(readFileSync(new URL("../dinh-den-chua.js", import.meta.url), "utf8"), ctx);
  assert.equal(o.dtDem.textContent, "151 mục");
  assert.equal(ds.children.length, 60);
  nghe.dtXemThemclick();
  assert.equal(ds.children.length, 120);
  assert.equal(o.dtXemThem.hidden, false);
  nghe.dtXemThemclick();
  assert.equal(ds.children.length, 151);
  assert.equal(o.dtXemThem.hidden, true);
  ctx.location.hash = "#ditich=chua-130";
  nghe.hashchange();
  assert.ok(ds.children.find((x) => x.dataset.ma === "chua-130").open);
});

test("lọc lễ hội theo tháng âm lịch đọc từ phần thời gian", () => {
  const th = (s) => [...DT.thangCua(s)].sort((a, b) => a - b);
  assert.deepEqual(th("Lễ Kỳ yên 18–19 tháng 3 âm lịch; lễ Cầu bông 9–10 tháng 11 âm lịch"), [3, 11]);
  assert.deepEqual(th("Mồng 8 tháng Giêng âm lịch"), [1]);
  assert.deepEqual(th("Rằm tháng Chín; tháng Chạp"), [9, 12]);
  assert.deepEqual(th("tháng Mười một"), [11]);
  assert.deepEqual(th("Tháng 4 dương lịch hằng năm (năm 2026 là ngày 4/4)."), []);
  assert.deepEqual(th("Dolta 29/8 đến 1/9 âm lịch"), [8, 9]);
  assert.deepEqual(th("Dịp Quốc khánh 2/9."), []);
  assert.deepEqual(th("Mùng 3 Tết."), [1]);
  assert.deepEqual(th(""), []);
  const a = { ma: "le-a", ten: "Lễ A", noi: "Huế", thoiGian: "Rằm tháng Giêng âm lịch" };
  const b = { ma: "le-b", ten: "Lễ B", noi: "Huế", thoiGian: "Tháng 1 dương lịch" };
  const c = { ma: "le-c", ten: "Lễ C", noi: "Hà Nội", thoiGian: "" };
  const d = DT.gopDuLieu({ diTich: [], leHoi: [a, b, c] });
  assert.deepEqual(DT.loc(d, { loaiMuc: "leHoi", thang: "1" }), [a]);
  assert.deepEqual(DT.loc(d, { loaiMuc: "leHoi", thang: "1", tinh: "Hà Nội" }), []);
  assert.deepEqual(DT.loc(d, { loaiMuc: "leHoi", thang: "12,1" }), [a]);
  assert.deepEqual(DT.loc(d, { loaiMuc: "leHoi", thang: "2,3" }), []);
  // Tháng sắp tới tính theo giờ Việt Nam: 17:30 UTC ngày 31/12 đã là 1/1 ở Việt Nam.
  const goi = [];
  const L = { solarToLunar: (dd, mm, yy) => { goi.push([dd, mm, yy]); return { month: 12 }; } };
  assert.equal(DT.thangSapToi(new Date(Date.UTC(2026, 11, 31, 17, 30)), L), "12,1");
  assert.deepEqual(goi[0], [1, 1, 2027]);
  assert.equal(DT.thangSapToi(new Date(), null), "");
  assert.equal(DT.thangSapToi(new Date(), { solarToLunar: () => ({ month: 0 }) }), "");
  assert.deepEqual(DT.loc(d, { loaiMuc: "leHoi" }), [a, b, c]);
  assert.deepEqual(DT.loc(d, { loaiMuc: "diTich", thang: "1" }), []);
});
