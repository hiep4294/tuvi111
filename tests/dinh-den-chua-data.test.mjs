import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { runInNewContext } from "node:vm";

const require = createRequire(import.meta.url);
const data = require("../dinh-den-chua-data.js");
const loai = new Set(["chua", "den", "dinh", "phu", "mieu", "khac"]);
const publishers = new Map([
  ["Wikipedia tiếng Việt", "vi.wikipedia.org"],
  ["Wikisource tiếng Việt", "vi.wikisource.org"],
  ["Wikisource chữ Hán", "zh.wikisource.org"]
]);
const khan = new Set([
  "", "le-phat", "thanh-hoang", "thanh-mau", "thanh-tran", "quan-thanh",
  "thien-hau", "ba-chua-xu", "ba-chua-kho", "mieu-tho-dia", "quan-am",
  "dia-tang", "ngoc-hoang", "ca-ong", "hai-ba-trung", "hung-vuong",
  "via-than-tai", "tien-tao", "thi-cu", "cung-mu"
]);
const schemas = {
  diTich: {
    strings: ["loai", "noi", "lichSu", "truyenThuyet", "leHoi", "khan"],
    list: "tho", story: "lichSu", minimum: 50
  },
  than: {
    strings: ["hieu", "suTich", "ngayVia", "khan"],
    list: "thoO", story: "suTich", minimum: 35
  },
  dienTich: {
    strings: ["chuHan", "ke", "yNghia"],
    story: "ke", minimum: 18
  }
};

function assertSentenceCount(value, min, max, label) {
  const count = (value.match(/[.!?](?=\s|$)/g) || []).length;
  assert.ok(count >= min && count <= max, label + " có " + count + " câu");
}

test("IIFE xuất cùng bộ dữ liệu trong Node và trình duyệt", () => {
  const source = readFileSync(new URL("../dinh-den-chua-data.js", import.meta.url), "utf8");
  const browser = {};
  runInNewContext(source, browser);
  assert.equal(JSON.stringify(browser.DinhDenChuaData), JSON.stringify(data));
  assert.equal(globalThis.DinhDenChuaData, data);
});

test("đủ số lượng, đúng trường và có nguồn cho từng mục", () => {
  assert.deepEqual(Object.keys(data).sort(), Object.keys(schemas).sort());
  const allIds = new Set();
  for (const [group, schema] of Object.entries(schemas)) {
    assert.ok(Array.isArray(data[group]), group);
    assert.ok(data[group].length >= schema.minimum, group);

    for (const entry of data[group]) {
      const label = group + " / " + entry.ma;
      const strings = ["ma", "ten", "xacMinh", ...schema.strings];
      const keys = [...strings, "nguon"];
      if (schema.list) keys.push(schema.list);
      assert.deepEqual(Object.keys(entry).sort(), keys.sort(), label);
      for (const field of strings) {
        assert.equal(typeof entry[field], "string", label + " / " + field);
      }
      assert.match(entry.ma, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, label);
      assert.ok(!allIds.has(entry.ma), "Trùng mã " + entry.ma);
      allIds.add(entry.ma);
      assert.ok(entry.ten.trim(), label);
      assert.ok(entry[schema.story].trim(), label);
      // Truyện kể đủ đầu đuôi dài hơn, tối đa 6 câu.
      assertSentenceCount(entry[schema.story], 2, 6, label);
      if (entry.truyenThuyet) {
        assert.match(entry.truyenThuyet, /^Tương truyền\b/u, label);
        assertSentenceCount(entry.truyenThuyet, 1, 4, label);
      }
      if (group === "dienTich") assertSentenceCount(entry.yNghia, 1, 1, label);
      assert.match(entry.xacMinh, /^(?:Chưa xác minh|Đã đối chiếu hai nguồn): \S/, label);
      if (schema.list) {
        const list = entry[schema.list];
        assert.ok(Array.isArray(list), label);
        for (const item of list) {
          assert.equal(typeof item, "string", label);
          assert.ok(item.trim(), label);
        }
      }
      assert.ok(Array.isArray(entry.nguon) && entry.nguon.length > 0, label);
      const hosts = new Set();
      const urls = new Set();
      for (const source of entry.nguon) {
        assert.deepEqual(Object.keys(source).sort(), ["ten", "url"], label);
        assert.equal(typeof source.ten, "string", label);
        assert.equal(typeof source.url, "string", label);
        const parts = /^([^:]+): (\S.*)$/.exec(source.ten);
        assert.ok(parts && publishers.has(parts[1]), label);
        const host = publishers.get(parts[1]);
        assert.equal(source.url, "https://" + host + "/wiki/" + encodeURI(parts[2].replace(/ /g, "_")), label);
        assert.ok(!urls.has(source.url), label + " / nguồn trùng");
        hosts.add(host);
        urls.add(source.url);
      }
      if (entry.xacMinh.startsWith("Đã đối chiếu hai nguồn")) {
        assert.ok(hosts.has("vi.wikipedia.org"), label + " / thiếu Wikipedia");
        assert.ok(hosts.has("vi.wikisource.org") || hosts.has("zh.wikisource.org"), label + " / thiếu Wikisource");
      }
    }
  }
});

test("loại di tích, mã khấn và liên kết nơi thờ hợp lệ", () => {
  // Vài nơi thờ nằm ở tệp mở rộng (bản đầy đủ hơn), trang gộp hai tệp trước khi dùng.
  const siteIds = new Set([...data.diTich, ...require("../dinh-den-chua-mo-rong.js").diTich].map(({ ma }) => ma));
  for (const site of data.diTich) {
    assert.ok(loai.has(site.loai), site.ma);
    assert.ok(khan.has(site.khan), site.ma);
  }
  for (const deity of data.than) {
    assert.ok(khan.has(deity.khan), deity.ma);
    assert.equal(new Set(deity.thoO).size, deity.thoO.length, deity.ma);
    for (const id of deity.thoO) {
      assert.ok(siteIds.has(id), deity.ma + " → " + id);
    }
  }
});

test("các trường ngoài xác minh không nhắc bài viết một cách mơ hồ", () => {
  const nhacBai = /(?<![\p{L}\p{M}\p{N}_])(?:bài\s+(?:ghi|nêu|kể|mô\s+tả|dẫn)|được\s+bài)(?![\p{L}\p{M}\p{N}_])/iu;

  function check(value, label) {
    if (typeof value === "string") {
      assert.doesNotMatch(value.normalize("NFC"), nhacBai, label);
    } else if (value && typeof value === "object") {
      for (const [key, child] of Object.entries(value)) {
        check(child, label + " / " + key);
      }
    }
  }

  for (const [group, entries] of Object.entries(data)) {
    for (const { xacMinh, ...entry } of entries) {
      check(entry, group + " / " + entry.ma);
    }
  }
});
