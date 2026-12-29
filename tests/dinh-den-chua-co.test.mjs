import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { runInNewContext } from "node:vm";

const require = createRequire(import.meta.url);
const data = require("../dinh-den-chua-co.js");
const existing = require("../dinh-den-chua-data.js");
const script = readFileSync(new URL("../dinh-den-chua-co.js", import.meta.url), "utf8");
const nhomTucLe = new Set(["gia-dinh", "le-tet", "dinh-chua", "tin-nguong"]);
const schemas = {
  dienTich: { min: 45, max: 60, fields: ["chuHan", "yNghia"] },
  tucLe: { min: 40, max: 55, fields: ["nhom", "luuY"] }
};
const tacPham = {
  "Nam Hải dị nhân liệt truyện": { host: "vi.wikisource.org", page: "Nam Hải dị nhân liệt truyện", chapter: /^\d+$/ },
  "Lĩnh Nam chích quái": { host: "zh.wikisource.org", page: "嶺南摭怪", chapter: /^\S+傳$/u },
  "Việt Nam phong tục": { host: "vi.wikisource.org", page: "Việt Nam phong tục", chapter: /^(?:I|II|III)\.\d+$/ }
};
const nhanTucLe = "Chưa xác minh: mới dựa vào Việt Nam phong tục, Phan Kế Bính.";

function assertSoCau(value, min, max, label) {
  const count = (value.match(/[.!?](?=\s|$)/g) || []).length;
  assert.ok(count >= min && count <= max, label + " có " + count + " câu");
}

test("xuất DINH_DEN_CHUA_CO trong Node và trình duyệt", () => {
  const browser = {};
  runInNewContext(script, browser);
  assert.equal(JSON.stringify(browser.DINH_DEN_CHUA_CO), JSON.stringify(data));
  assert.equal(globalThis.DINH_DEN_CHUA_CO, data);
  const fallback = { globalThis: undefined };
  runInNewContext(script, fallback);
  assert.equal(JSON.stringify(fallback.DINH_DEN_CHUA_CO), JSON.stringify(data));
});

test("đúng số lượng, trường và nhóm, không trùng mã với dữ liệu hiện có", () => {
  const ids = new Set(Object.values(existing).flatMap((entries) => entries.map(({ ma }) => ma)));
  assert.deepEqual(Object.keys(data).sort(), Object.keys(schemas).sort());
  for (const [group, schema] of Object.entries(schemas)) {
    const entries = data[group];
    assert.ok(Array.isArray(entries), group);
    assert.ok(entries.length >= schema.min && entries.length <= schema.max, group);
    for (const entry of entries) {
      const fields = ["ma", "ten", "ke", "xacMinh", ...schema.fields];
      assert.deepEqual(Object.keys(entry).sort(), [...fields, "nguon"].sort(), entry.ma);
      for (const field of fields) {
        assert.equal(typeof entry[field], "string", entry.ma + " / " + field);
        if (field !== "chuHan" && field !== "luuY") assert.ok(entry[field].trim(), entry.ma + " / " + field);
      }
      assert.match(entry.ma, /^co-[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.ok(!ids.has(entry.ma), "Trùng mã " + entry.ma);
      ids.add(entry.ma);
      assertSoCau(entry.ke, 3, 6, entry.ma);
      assert.doesNotMatch(entry.ke, /bài ghi|sách ghi rằng/iu, entry.ma);
      if (group === "dienTich") {
        assertSoCau(entry.yNghia, 1, 1, entry.ma);
      } else {
        assert.ok(nhomTucLe.has(entry.nhom), entry.ma);
        assert.match(entry.ke, /đầu thế kỷ 20/iu, entry.ma);
        if (entry.luuY) assertSoCau(entry.luuY, 1, 1, entry.ma);
      }
    }
  }
  assert.deepEqual(new Set(data.tucLe.map(({ nhom }) => nhom)), nhomTucLe);
});

test("nguồn trỏ đến chương Wikisource và phù hợp với nhãn xác minh", () => {
  for (const entry of [...data.dienTich, ...data.tucLe]) {
    assert.ok(Array.isArray(entry.nguon) && entry.nguon.length, entry.ma);
    const works = new Set();
    for (const source of entry.nguon) {
      assert.deepEqual(Object.keys(source).sort(), ["ten", "url"], entry.ma);
      const [work, chapter] = source.ten.split(": ");
      const edition = tacPham[work];
      assert.ok(edition, source.ten);
      assert.match(chapter, edition.chapter, source.ten);
      assert.ok(!works.has(work), entry.ma + " lặp tác phẩm " + work);
      works.add(work);
      const url = new URL(source.url);
      assert.equal(url.protocol, "https:");
      assert.equal(url.host, edition.host);
      const page = encodeURIComponent(edition.page.replace(/ /g, "_"));
      assert.equal(source.url, "https://" + edition.host + "/wiki/" + page + "/" + encodeURIComponent(chapter));
    }

    if (entry.nhom) {
      assert.equal(entry.xacMinh, nhanTucLe);
      assert.deepEqual([...works], ["Việt Nam phong tục"], entry.ma);
    } else if (entry.xacMinh.startsWith("Đã đối chiếu")) {
      assert.ok(works.size >= 2, entry.ma);
      assert.deepEqual(works, new Set(["Nam Hải dị nhân liệt truyện", "Lĩnh Nam chích quái"]), entry.ma);
      assert.equal(entry.xacMinh, "Đã đối chiếu hai nguồn: Nam Hải dị nhân liệt truyện và Lĩnh Nam chích quái.");
    } else {
      assert.equal(works.size, 1, entry.ma);
      const [work] = works;
      assert.ok(work === "Lĩnh Nam chích quái" || work === "Nam Hải dị nhân liệt truyện", entry.ma);
      if (work === "Lĩnh Nam chích quái") {
        assert.equal(entry.xacMinh, "Chưa xác minh: mới dựa vào Lĩnh Nam chích quái.");
      } else {
        assert.match(entry.xacMinh, /^Chưa xác minh: mới dựa vào Nam Hải dị nhân liệt truyện, (Phan Kế Bính|Lê Văn Phúc)\.$/u, entry.ma);
      }
    }
  }
});

test("không dùng API bị cấm hoặc dấu gạch ngang dài", () => {
  assert.doesNotMatch(script, /Object\s*\.\s*hasOwn|\bcanParse\b|\.\s*at\s*\(|\bstructuredClone\b/);
  assert.doesNotMatch(script, /[\u2013\u2014\u2015]/u);
  assert.doesNotMatch(JSON.stringify(data), /[\u2013\u2014\u2015]/u);
});
