// Chạy engine-js-worker.js trong môi trường giả lập worker (importScripts/postMessage) và kiểm tra giao thức giống engine-worker.js.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

test("engine-js-worker: sẵn sàng ngay, lập lá số và tạo lời nhắc qua tin nhắn", () => {
  const msgs = [];
  const ctx = { postMessage: (m) => msgs.push(m), console };
  ctx.self = ctx;
  ctx.importScripts = (...urls) => { for (const u of urls) vm.runInContext(readFileSync(join(root, u.split("?")[0]), "utf8"), ctx, { filename: u }); };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(join(root, "engine-js-worker.js"), "utf8"), ctx);
  assert.equal(msgs[0].type, "ready");
  const send = (id, action, payload) => { ctx.self.onmessage({ data: { id, action, payload } }); return msgs.at(-1); };
  assert.equal(send(1, "prompt", { kind: "full" }).ok, false);
  const r = send(2, "generate", { name: "A", gender: 1, day: 15, month: 3, year: 1990, hour: 10, minute: 30 });
  assert.equal(r.id, 2); assert.equal(r.ok, true); assert.equal(r.chart.palaces.length, 12);
  const x = send(3, "generate_extra", { name: "B", gender: -1, day: 2, month: 9, year: 1992, hour: 4, minute: 0 });
  assert.equal(x.ok, true);
  const p = send(4, "prompt", { kind: "relation", index: r.chart.heaven.menh_branch });
  assert.equal(p.ok, true); assert.match(p.prompt, /Họ tên: A\n/);
  assert.equal(send(5, "health").impl, "javascript");
  assert.equal(send(6, "xyz").ok, false);
});
