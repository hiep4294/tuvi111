import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const TL = require("../tab-lazy.js");

test("tải tab khi mở: mô-đun có thật, không còn nạp sẵn trong trang, vẫn được lưu ngoại tuyến", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const sw = readFileSync(join(root, "service-worker.js"), "utf8");
  assert.match(html, /<script src="tab-lazy\.js\?v=[\d.]+" defer><\/script>/);
  for (const [tab, ds] of Object.entries(TL.NHOM)) {
    assert.ok(html.includes(`data-tab="${tab}"`), `thiếu tab ${tab}`);
    for (const src of ds) {
      const file = src.split("?")[0];
      assert.ok(existsSync(join(root, file)), file);
      assert.ok(!html.includes(`<script src="${file}`), `${file} vẫn nạp sẵn`);
      assert.ok(sw.includes(`"./${file}"`), `${file} chưa lưu ngoại tuyến`);
    }
  }
  assert.equal(TL.tabTheoHash("#xam=quan-am-5"), "xinxam");
  assert.equal(TL.tabTheoHash("#vankhan=gio"), "vankhan");
  assert.equal(TL.tabTheoHash("#abc"), null);
});
