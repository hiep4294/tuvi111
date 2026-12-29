import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const V = require("../van-co.js");
const doc = (path) => readFileSync(new URL(path, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const TAP_NGUON = doc("./fixtures/van-co-nguon.txt");
const VAN_TE = "van-te-thap-loai-chung-sinh";
const HUONG_DAN = "trinh-tu-lam-le";

test("năm bài mẫu và Văn tế khớp từng chữ với tệp nguồn đã làm sạch", () => {
  const cacBai = V.BAI.slice(0, 7).filter((b) => b.id !== HUONG_DAN);
  const ghep = cacBai.map((b) => `## ${b.id}\n${V.vanBan(b)}`).join("\n\n") + "\n";
  assert.equal(ghep, TAP_NGUON);
  assert.equal(cacBai.length, 6);
  const tietLe = V.tim("ngay-tiet-le");
  assert.ok(V.vanBan(tietLe).endsWith("\n\nTrộm nghĩ........"));
  assert.match(tietLe.cachDung.join(" "), /kỵ-nhật.*tiết lệ/);
  assert.equal(V.tim("khong-co"), null);
});

test("Văn tế đủ 184 câu, chia 46 khổ bốn câu và giữ chữ nghi in nhầm", () => {
  const bai = V.tim(VAN_TE);
  const kho = V.vanBan(bai).split("\n\n");
  const cau = kho.flatMap((k) => k.split("\n"));
  assert.equal(kho.length, 46);
  assert.ok(kho.every((k) => k.split("\n").length === 4));
  assert.equal(cau.length, 184);
  assert.ok(cau.every((c) => !/^\d/.test(c)));
  assert.match(cau[179], /chúng sình/);
  assert.match(bai.diBan, /chúng sình/);
});

test("mỗi bài có nguồn mã hóa, cách dùng và trạng thái xác minh", () => {
  const xacMinh = "Chưa xác minh: chép từ bản Wikisource, chưa so với bản in.";
  assert.equal(V.BAI.length, 21);
  assert.equal(new Set(V.BAI.map((b) => b.id)).size, 21);
  for (const b of V.BAI) {
    assert.match(b.nguon, /^https:\/\/vi\.wikisource\.org\/wiki\//);
    assert.equal(encodeURI(decodeURI(b.nguon)), b.nguon);
    assert.equal(b.xacMinh, xacMinh);
    assert.ok(b.cachDung.length > 0 && b.cachDung.every((s) => s.trim()), b.id);
    if (b.id !== HUONG_DAN && b.id !== VAN_TE) assert.ok(b.nghia, b.id);
    assert.ok(V.html(b).includes(`href="${b.nguon}"`), b.id);
    assert.ok(V.html(b).includes(`<p class="xac-minh chua">${xacMinh}</p>`), b.id);
  }
});

test("trình tự làm lễ hiển thị danh sách đánh số và chép được số bước", () => {
  const b = V.tim(HUONG_DAN);
  assert.ok(b.buoc.length >= 4);
  assert.deepEqual(V.vanBan(b).split("\n"), b.buoc.map((s, i) => `${i + 1}. ${s}`));
  assert.match(V.html(b), /<ol><li>.*<\/li><\/ol>/);
});

test("html thoát ký tự trong lời, tiêu đề và ghi chú", () => {
  const mau = "<b>&\"'";
  const b = {
    ...V.tim(VAN_TE),
    ten: mau,
    loi: mau,
    cachDung: [mau],
    nghia: mau,
    diBan: mau,
    xacMinh: mau,
  };
  const ketQua = V.html(b);
  assert.ok(!ketQua.includes("<b>"));
  assert.equal(ketQua.split("&lt;b&gt;&amp;&quot;&#39;").length - 1, 6);
});

test("index.html có khối gập Văn cúng cổ cạnh Hát văn trong tab Văn khấn", () => {
  const trang = doc("../index.html");
  const tab = trang.slice(trang.indexOf('id="tab-vankhan"'));
  const khung = tab.match(/id="hvVanBan"[^>]*><\/article>\s*<details[^>]+id="vcKhung"[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(khung);
  assert.match(khung, /<summary>Văn cúng cổ<\/summary>/);
  assert.match(khung, /<select id="vcBai">/);
  assert.match(khung, /<button id="vcChep"/);
  assert.match(khung, /<article id="vcVanBan"/);
});

test("mô-đun tự gắn giao diện, đổi bài và sao chép lời", async () => {
  const suKien = {};
  const cacLuaChon = [];
  const daChep = [];
  const chon = {
    dataset: {},
    appendChild(o) {
      cacLuaChon.push(o);
      this.value ??= o.value;
    },
    addEventListener(loai, f) { suKien[loai] = f; },
  };
  const the = {
    vcBai: chon,
    vcVanBan: {},
    vcChep: { addEventListener(loai, f) { suKien[loai] = f; } },
    vcThongBao: {},
  };
  const ctx = {
    document: { readyState: "complete", getElementById: (id) => the[id], createElement: () => ({}) },
    navigator: { clipboard: { async writeText(s) { daChep.push(s); } } },
  };
  ctx.self = ctx;
  vm.runInNewContext(doc("../van-te-co.js"), ctx);
  vm.runInNewContext(doc("../van-co.js"), ctx);
  assert.equal(cacLuaChon.length, V.BAI.length);
  assert.equal(the.vcVanBan.innerHTML, V.html(V.BAI[0]));
  chon.value = VAN_TE;
  suKien.change();
  const b = V.tim(VAN_TE);
  assert.equal(the.vcVanBan.innerHTML, V.html(b));
  await suKien.click();
  assert.deepEqual(daChep, [`${b.ten}\n\n${V.vanBan(b)}`]);
  assert.equal(the.vcThongBao.textContent, "Đã sao chép.");
});

test("văn tế, kinh và gia lễ: lời sạch dấu mã wiki, có chú thích, giải nghĩa và tên nguồn", () => {
  const them = require("../van-te-co.js");
  assert.equal(them.length, 14);
  for (const b of them) {
    assert.ok(b.loi.length > 200, b.id);
    assert.doesNotMatch(b.loi + (b.chuThich || []).join(""), /<|>|\{\{|\[\[|''|undefined/, b.id);
    assert.ok(b.nghia && b.tenNguon, b.id);
    assert.ok(V.html(V.tim(b.id)).includes(b.tenNguon.replace(/&/g, "&amp;")), b.id);
  }
  assert.match(V.html(V.tim("van-te-can-giuoc")), /Chú thích từ khó \(9\)/);
  assert.match(V.tim("bat-nha-tam-kinh").loi, /^Quan Tự-tại Bồ-tát hành thâm/);
  assert.match(V.tim("van-te-truong-dinh").loi, /Tướng-quân mắc hại/);
});
