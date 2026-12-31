// Phần thêm của So giờ sinh: độ dài gọn, căn cứ có thật trong lá số, chặng đời đúng tuổi và năm, giờ kề khác thật.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
require("../knowledge/luan-cung.js");
require("../cach-cuc.js");
const G = require("../gio-sinh.js"), C = require("../gio-sinh-chi-tiet.js");
const { generateChart } = require("../engine-js/chart.js");
const nam = new Date().getFullYear();
const cam = /undefined|null|\[object|chắc chắn|ắt sẽ|sẽ giàu|nghèo khổ|xấu xí|dị tật|yểu mệnh|tuổi thọ|chết|đầu tư|cổ phiếu|vay vốn|với (nam|nữ),|sao (sáng|tối) thì|đắc địa/iu;
const chu = (s) => s.split(/\s+/).filter(Boolean).length;

for (const nhom of [0, 1, 2]) test("lời thêm gọn, đúng sao đúng cung, nhóm " + nhom, async () => {
  for (let i = nhom; i < 36; i += 3) {
    const year = nam - (i * 7) % 81, tre = nam - year < 16, bo = [];
    const lap = (d) => { const c = generateChart({ ...d, calendar_type: "solar" }); bo.push(c); return c; };
    const ds = await G.soGio(lap, { gender: i % 2 ? 1 : -1, year, month: i % 12 + 1, day: (i * 5) % 28 + 1, annual_year: nam });
    assert.equal(ds.length, 13);
    ds.forEach((x, g) => {
      const c = bo[g], cung = (t) => c.palaces.find((p) => p.palace_name === t);
      const ten = x.mucThem.map((m) => m.ten);
      assert.deepEqual(ten, tre ? ["Sức khỏe", "Ra ngoài, đi xa", "Bạn bè", "Góc ở nhà", "Đời sống tinh thần"]
        : ["Con cái", "Sức khỏe", "Ra ngoài, đi xa", "Bạn bè, đồng nghiệp", "Nhà cửa", "Đời sống tinh thần"]);
      const loi = [...x.muc, ...x.mucThem].flatMap((m) => [m.y, ...m.them.map((t) => t.nhan + " " + t.y)]);
      loi.push(...x.nhanRa.khac.flatMap((k) => k.y), ...x.nhanRa.hoi, ...x.chang.map((o) => o.y));
      const dai = chu(loi.join(" "));
      assert.ok(dai >= 250 && dai <= 850, year + " giờ " + x.ten + ": " + dai + " từ");
      for (const y of loi) assert.doesNotMatch(y, cam);
      assert.ok(!loi.join().includes("NaN"));
      const cau = [...x.muc, ...x.mucThem].flatMap((m) => [m.y, ...m.them.map((t) => t.y)]).join(" ").split(".").map((y) => y.trim().toLowerCase()).filter(Boolean);
      assert.equal(new Set(cau).size, cau.length, "lặp câu: " + cau.find((y, k) => cau.indexOf(y) !== k));
      for (const m of x.mucThem) {
        assert.ok(chu(m.y) <= 45, m.y);
        assert.ok(m.them.length <= 1);
        for (const d of m.duLieu) for (const s of d.sao) assert.ok(cung(d.cung).stars.some((o) => o.saoTen === s), m.duaVao);
        if (m.duLieu[0].muon) assert.equal(cung(m.duLieu[0].cung).stars.filter((s) => s.nature === "main").length, 0);
      }
      for (const m of x.muc) assert.ok(m.them.length <= 2);
      // Chặng đời.
      const sinh = c.normalized.chart_lunar_year, tuoi = nam - sinh + 1;
      for (const o of x.chang) {
        assert.equal(cung(o.cung).major_limit, o.tu);
        assert.equal(o.namTu, sinh + o.tu - 1);
        assert.equal(o.namDen - o.namTu, 9);
        assert.equal(o.luc, tuoi > o.den ? "qua" : tuoi >= o.tu ? "nay" : "toi");
      }
      assert.ok(x.chang.filter((o) => o.luc === "nay").length <= 1);
      // Giờ kề.
      const ke = [ds[g - 1], ds[g + 1]].filter(Boolean);
      assert.ok(x.nhanRa.khac.length && x.nhanRa.hoi.length <= 3);
      for (const k of x.nhanRa.khac) {
        const o = ke.find((y) => y.ten === k.ten);
        assert.ok(o && k.y.length <= 2);
        for (const y of k.y) { const [a, b] = y.replace("Thân ở đây cư", "ở đây").replace("bên kia cư", "bên kia").split(", bên kia "); assert.notEqual(a.replace("ở đây ", ""), b); }
      }
    });
  }
});

test("lời hai mặt chọn đúng theo độ sáng", () => {
  const cung = (dac) => ({ normalized: {}, palaces: ["Tử tức", "Tật ách", "Thiên di", "Nô bộc", "Điền trạch", "Phúc đức"].map((palace_name, i) => ({ palace_name, branch_id: i + 1, branch_name: "x",
    stars: [{ saoTen: palace_name === "Nô bộc" ? "Thái âm" : "Thái Dương", nature: "main", saoDacTinh: dac }] })) });
  const y = (dac, ten) => C.mucThem(cung(dac), false).find((m) => m.ten === ten).y;
  assert.match(y("M", "Nhà cửa"), /khá dần/);
  assert.match(y("H", "Nhà cửa"), /tự gây dựng/);
  assert.match(y("H", "Bạn bè, đồng nghiệp"), /giữ chuyện riêng/);
  assert.match(y("M", "Bạn bè, đồng nghiệp"), /tâm sự/);
});
