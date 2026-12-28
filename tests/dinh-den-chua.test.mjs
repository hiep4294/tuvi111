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
});

test("thoát HTML trong thẻ và thuộc tính, từ chối URL không phải HTTPS", () => {
  const payload = '<img src=x onerror="alert(1)">';
  const muc = {
    ma: payload, ten: payload, loai: payload, noi: payload, tho: [payload], lichSu: payload,
    truyenThuyet: payload, leHoi: payload, khan: payload, xacMinh: payload, hieu: payload,
    suTich: payload, thoO: [payload], ngayVia: payload, chuHan: payload, ke: payload, yNghia: payload,
    nguon: [
      { ten: payload, url: 'https://example.org/?q=">&' },
      { ten: "JS", url: "javascript:alert(1)" },
      { ten: "HTTP", url: "http://example.org" },
      { ten: "Thiếu máy chủ", url: "https://" },
    ],
  };
  for (const h of [DT.htmlDiTich(muc), DT.htmlThan(muc, [muc]), DT.htmlDienTich(muc)]) {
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

test("hash di tích xóa bộ lọc, mở đúng thẻ và giữ các thẻ còn lại đóng", () => {
  const the = [den, chua].map(({ ma }) => ({ dataset: { ma }, open: false, scrollIntoView() {} }));
  const o = {
    "tab-ditich": { dataset: {} },
    dtMuc: { value: "diTich" }, dtLoai: { value: "chua" }, dtTim: { value: "chùa" },
    dtLoaiWrap: {}, dtDem: {}, dtDanhSach: { children: the },
  };
  const nghe = {};
  for (const k of ["dtMuc", "dtLoai", "dtTim", "dtDanhSach"]) {
    o[k].addEventListener = (event, callback) => { nghe[k + event] = callback; };
  }
  let daMoTab = false;
  const ctx = {
    location: { hash: "#ditich=den-hung" }, URL, DinhDenChuaData: data,
    document: {
      readyState: "complete", getElementById: (id) => o[id],
      querySelector: () => ({ click() { daMoTab = true; } }),
    },
    addEventListener: (event, callback) => { nghe[event] = callback; },
  };
  ctx.self = ctx;
  vm.runInNewContext(readFileSync(new URL("../dinh-den-chua.js", import.meta.url), "utf8"), ctx);
  assert.ok(daMoTab);
  assert.equal(o.dtLoai.value, "");
  assert.equal(o.dtTim.value, "");
  assert.equal(o.dtDem.textContent, "2 mục");
  assert.deepEqual(the.map((x) => x.open), [true, false]);

  o.dtMuc.value = "than";
  nghe.dtMucchange();
  assert.ok(o.dtLoaiWrap.hidden);
  assert.match(o.dtDanhSach.innerHTML, /href="#ditich=den-hung"/);
  nghe.dtDanhSachclick({
    target: { closest: () => ({ hash: "#ditich=den-hung" }) },
    preventDefault() {},
  });
  assert.equal(o.dtMuc.value, "diTich");
  assert.ok(!o.dtLoaiWrap.hidden);
});
