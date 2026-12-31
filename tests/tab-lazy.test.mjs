import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import vm from "node:vm";
import { TRANG } from "../dong-goi.mjs";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const TL = require("../tab-lazy.js");
const tepCo = "dinh-den-chua-co.js";

test("tải tab khi mở: mô-đun có thật, không còn nạp sẵn trong trang, vẫn được lưu ngoại tuyến", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const sw = readFileSync(join(root, "service-worker.js"), "utf8");
  assert.ok(TRANG.includes("tab-lazy.js"));
  for (const [tab, ds] of Object.entries(TL.NHOM)) {
    assert.ok(html.includes(`data-tab="${tab}"`), `thiếu tab ${tab}`);
    for (const src of ds) {
      const file = src.split("?")[0];
      if (file !== tepCo) assert.ok(existsSync(join(root, file)), file);
      assert.ok(!html.includes(`<script src="${file}`) && !TRANG.includes(file), `${file} vẫn nạp sẵn`);
      assert.ok(sw.includes(`"./${src}"`), `${src} chưa lưu ngoại tuyến`);
    }
  }
  assert.equal(TL.tabTheoHash("#xam=quan-am-5"), "xinxam");
  assert.equal(TL.tabTheoHash("#vankhan=gio"), "vankhan");
  assert.equal(TL.tabTheoHash("#ditich=den-hung"), "ditich");
  assert.equal(TL.tabTheoHash("#abc"), null);
});

const ten = (tab) => TL.NHOM[tab].map((src) => src.split("?")[0]);

test("nhóm tab: đúng tệp, đúng thứ tự phụ thuộc, gia phả vẫn nạp sẵn", () => {
  assert.deepEqual(ten("vanhan"), ["van-han.js", "van-han-ui.js"]);
  assert.deepEqual(ten("tuoihop"), ["van-han.js", "van-han-ui.js", "hop-hon.js", "xem-viec.js", "xem-viec-ui.js"]);
  for (const tab of ["huyenkhong", "thanso"]) assert.deepEqual(ten(tab), ["huyen-khong.js", "than-so-hoc.js", "tien-ich-3-ui.js"]);
  // Bài cúng sao giải hạn trong van-khan.js đọc bảng sao của van-han.js.
  assert.deepEqual(ten("vankhan"), ["van-han.js", "van-khan.js", "hat-van.js", "van-te-co.js", "van-co.js"]);
  // Cùng một tệp ở nhiều nhóm phải cùng số ?v=, nếu không sẽ bị nạp hai lần.
  const ban = new Map();
  for (const src of Object.values(TL.NHOM).flat()) {
    const [file, v] = src.split("?");
    assert.equal(ban.get(file) ?? v, v, file);
    ban.set(file, v);
  }
  // lich-ui.js dùng GiaPha ngay khi mở trang nên gia-pha.js không được chuyển sang tải trễ.
  assert.ok(TRANG.includes("gia-pha.js"));
  assert.ok(!Object.values(TL.NHOM).flat().some((src) => src.startsWith("gia-pha.js")));
});

// Chạy tab-lazy.js với trang giả: mỗi thẻ <script> gắn vào head được ghi lại rồi báo tải xong (hoặc lỗi).
function trangGia({ hash = "", loi = [] } = {}) {
  const the = [], nghe = {};
  const ctx = {
    location: { hash }, setTimeout: () => 0,
    addEventListener: (loai, f) => { nghe[loai] = f; },
    document: {
      readyState: "interactive",
      addEventListener: (loai, f) => { nghe[loai] = f; },
      createElement: () => ({}),
      head: { appendChild(s) {
        const file = s.src.split("?")[0];
        the.push(file);
        const i = loi.indexOf(file);
        if (i >= 0) loi.splice(i, 1);
        queueMicrotask(() => (i >= 0 ? s.onerror() : s.onload()));
      } },
    },
  };
  ctx.self = ctx;
  vm.runInNewContext(readFileSync(join(root, "tab-lazy.js"), "utf8"), ctx, { filename: "tab-lazy.js" });
  const bam = (tab) => nghe.click({ target: { closest: () => ({ dataset: { tab } }) } });
  return { the, nghe, bam, TL: ctx.TabLazy };
}
const cho = () => new Promise((xong) => setTimeout(xong, 5));

test("mô-đun dùng chung chỉ nạp một lần dù mở nhiều tab hoặc bấm lại", async () => {
  const t = trangGia();
  assert.deepEqual(t.the, [], "chưa mở tab nào thì chưa tải gì");
  t.bam("vanhan"); t.bam("tuoihop"); t.bam("vankhan"); t.bam("vanhan");
  await cho();
  assert.deepEqual([...t.the].sort(), ["hat-van.js", "hop-hon.js", "van-co.js", "van-han-ui.js", "van-han.js", "van-khan.js", "van-te-co.js", "xem-viec-ui.js", "xem-viec.js"]);
  assert.equal(t.the[0], "van-han.js");
  t.bam("huyenkhong"); await cho();
  t.bam("thanso"); await cho();
  assert.deepEqual(t.the.slice(9), ["huyen-khong.js", "than-so-hoc.js", "tien-ich-3-ui.js"]);
});

test("tải lỗi thì mở lại tab sẽ thử lại, không nạp lại phần đã có", async () => {
  const t = trangGia({ loi: ["van-han-ui.js"] });
  await assert.rejects(t.TL.tai("tuoihop"), /Không tải được van-han-ui\.js/);
  assert.deepEqual(t.the, ["van-han.js", "van-han-ui.js"], "phần sau không chạy khi phần trước lỗi");
  await t.TL.tai("tuoihop");
  assert.deepEqual(t.the, ["van-han.js", "van-han-ui.js", "van-han-ui.js", "hop-hon.js", "xem-viec.js", "xem-viec-ui.js"]);
});

test("mở thẳng bằng link #vankhan= tải đủ cả phần phụ thuộc", async () => {
  const t = trangGia({ hash: "#vankhan=gio" });
  await cho();
  assert.deepEqual(t.the, ["van-han.js", "van-khan.js", "hat-van.js", "van-te-co.js", "van-co.js"]);
});

test("mở thẳng bằng link #ditich= tải dữ liệu trước giao diện", async () => {
  const t = trangGia({ hash: "#ditich=tuc-le-mau" });
  await t.TL.tai("ditich");
  assert.deepEqual(t.the, ["dinh-den-chua-data.js", tepCo, "dinh-den-chua-mo-rong.js", "dinh-den-chua-ds-bac.js", "dinh-den-chua-ds-trung.js", "dinh-den-chua-ds-nam.js", "dinh-den-chua.js"]);
});

test("thiếu dữ liệu cổ vẫn nạp giao diện với dữ liệu cũ", async () => {
  const t = trangGia({ loi: [tepCo] });
  assert.equal(await t.TL.tai("ditich"), true);
  assert.deepEqual(t.the, ["dinh-den-chua-data.js", tepCo, "dinh-den-chua-mo-rong.js", "dinh-den-chua-ds-bac.js", "dinh-den-chua-ds-trung.js", "dinh-den-chua-ds-nam.js", "dinh-den-chua.js"]);
});

test("lưu ngoại tuyến dữ liệu cổ khi có và cài được khi thiếu", async () => {
  const sw = readFileSync(join(root, "service-worker.js"), "utf8");
  const srcCo = "./" + TL.NHOM.ditich.find((src) => src.startsWith(tepCo + "?"));
  for (const loi of ["", "404", "offline"]) {
    const daLuu = new Set(), nghe = {};
    vm.runInNewContext(sw, {
      self: { addEventListener: (event, f) => { nghe[event] = f; }, skipWaiting() {} },
      caches: {
        open: async () => ({ put: async (asset) => daLuu.add(asset) }),
        match: async () => undefined,
      },
      fetch: async (asset) => {
        if (asset === srcCo && loi === "offline") throw new Error("offline");
        const ok = asset !== srcCo || loi !== "404";
        return { ok, status: ok ? 200 : 404 };
      },
    });
    let caiDat;
    nghe.install({ waitUntil: (p) => { caiDat = p; } });
    await caiDat;
    assert.ok(daLuu.has("./" + TL.NHOM.ditich[0]));
    assert.ok(daLuu.has("./" + TL.NHOM.ditich[2]));
    assert.equal(daLuu.has(srcCo), !loi);
  }
});

test("thiếu văn tế cổ hoặc phần đình chùa mở rộng vẫn mở được tab", async () => {
  const v = trangGia({ loi: ["van-te-co.js"] });
  assert.equal(await v.TL.tai("vankhan"), true);
  assert.equal(v.the.at(-1), "van-co.js");
  const d = trangGia({ loi: ["dinh-den-chua-mo-rong.js"] });
  assert.equal(await d.TL.tai("ditich"), true);
  assert.equal(d.the.at(-1), "dinh-den-chua.js");
  const m = trangGia({ loi: ["dinh-den-chua-ds-bac.js", "dinh-den-chua-ds-nam.js"] });
  assert.equal(await m.TL.tai("ditich"), true);
  assert.equal(m.the.at(-1), "dinh-den-chua.js");
});
