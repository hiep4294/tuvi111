// App dùng bộ máy JavaScript mặc định, tự chuyển sang Python (Pyodide) khi bản JS lỗi lúc khởi động.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { BO_MAY } from "../dong-goi.mjs";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const app = readFileSync(join(root, "app.js"), "utf8");
const sw = readFileSync(join(root, "service-worker.js"), "utf8");

test("app khởi động bộ máy JS, giữ Python làm dự phòng", () => {
  assert.match(app, /js: "goi-bo-may\.js\?v=/);
  assert.match(app, /python: "engine-worker\.js\?v=/);
  assert.match(app, /if \(chuyenDuPhong\(msg\.error\)\) return;/);
  assert.match(app, /initWorker\("python"\)/);
});

test("service worker lưu đủ file bộ máy JS để chạy offline", () => {
  const workerSrc = readFileSync(join(root, "engine-js-worker.js"), "utf8");
  const files = /\[([^\]]+)\]\.map\(\(f\) => `engine-js\/\$\{f\}\.js/.exec(workerSrc)[1].match(/"([\w-]+)"/g).map((x) => x.slice(1, -1));
  assert.ok(files.length >= 9);
  for (const f of files) {
    assert.ok(BO_MAY.includes(`engine-js/${f}.js`), `thiếu ${f} trong goi-bo-may.js`);
    assert.ok(new RegExp(`engine-js\\\\/\\([^)]*\\b${f}\\b`).test(sw), `thiếu ${f} trong isVersionedCore`);
  }
  assert.equal(BO_MAY.at(-1), "engine-js-worker.js");
  assert.match(sw, /"\.\/goi-bo-may\.js\?v=[\d.]+"/);
});
