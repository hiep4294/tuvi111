import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { Worker, workerData, parentPort } from "node:worker_threads";
const require = createRequire(import.meta.url);
require("../knowledge/luan-cung.js");
require("../cach-cuc.js");
const VD = require("../voc-dang.js");
const G = require("../gio-sinh.js");
const { generateChart } = require("../engine-js/chart.js");
const nam = new Date().getFullYear();
const cam = /undefined|null|\[object|chắc chắn|ắt sẽ|sẽ giàu|nghèo khổ|xấu xí|thô kệch|béo phì|gầy còm|dị tật|yểu mệnh|tuổi thọ|mắc bệnh|chết sớm|đầu tư|mua cổ phiếu|vay vốn|với (nam|nữ),/iu;
const dau = { M: "Miếu", V: "Vượng", "Đ": "Đắc", H: "Hãm", B: "Bình hòa" };
const cung = (c, ten) => c.palaces.find(p => p.palace_name === ten);
const chinh = p => p.stars.filter(s => s.nature === "main");

if (workerData?.kiemGioSinh) {
  parentPort.postMessage(kiemNgay(workerData.batDau, workerData.ketThuc));
} else {
  test("vóc dáng có nguồn cho cả 14 chính tinh và từng phụ tinh, nạp trước giao diện", kiemNguon);
  test("200 ngày giả, đủ 13 giờ, cả hai giới, cung thật, đại hạn, lời cho trẻ và độ phân biệt", async () => {
    // Chia 2.600 lần lập lá số thật thành bốn nhóm ngày độc lập.
    const nhom = await Promise.all([0, 50, 100, 150].map(batDau => new Promise((resolve, reject) => {
      const w = new Worker(new URL(import.meta.url), { workerData: { kiemGioSinh: true, batDau, ketThuc: batDau + 50 } });
      let ketQua;
      w.once("message", data => { ketQua = data; });
      w.once("error", reject);
      w.once("exit", code => {
        if (code === 0 && ketQua) resolve(ketQua);
        else reject(new Error("Nhóm ngày " + batDau + " không hoàn thành, mã " + code));
      });
    })));
    assert.equal(new Set(nhom.flatMap(x => x.ngay)).size, 200);
    assert.deepEqual(new Set(nhom.flatMap(x => x.gap)), new Set(["Tuần", "Triệt", "mượn", "trẻ", "lớn"]));
  });
  test("thẻ hiển thị đủ căn cứ, xếp theo mốc và vẫn lập đúng giờ sau khi xếp", kiemThe);
}

function kiemNguon() {
  const sao = ["Tử vi", "Thiên cơ", "Thái Dương", "Vũ khúc", "Thiên đồng", "Liêm trinh", "Thiên phủ", "Thái âm",
    "Tham lang", "Cự môn", "Thiên tướng", "Thiên lương", "Thất sát", "Phá quân"];
  assert.deepEqual(Object.keys(VD.chinh).sort(), sao.sort());
  for (const d of [...Object.values(VD.chinh), ...Object.values(VD.phu)]) {
    assert.ok(d.net.length && d.nguon.length > 10);
  }
  assert.deepEqual(require("../tab-lazy.js").NHOM.giosinh.map(f => f.split("?")[0]), ["voc-dang.js", "gio-sinh-chi-tiet.js", "gio-sinh.js"]);
}

// Dò ngược từng dòng hiện trên thẻ, kể cả cung cho mượn và sao đồng cung.
function kiemCanCu(c, m) {
  const dong = m.duaVao.split(" · ");
  assert.equal(dong.length, m.duLieu.length);
  assert.ok(dong.length);
  for (const [i, d] of m.duLieu.entries()) {
    const p = cung(c, d.cung);
    assert.equal(d.chi, p.branch_id);
    const [ten, y] = dong[i].split(" — ");
    assert.equal(ten, p.palace_name + " (" + p.branch_name + ")");
    assert.ok(y);
    const chiTiet = y.split(", ");
    assert.equal(chiTiet.length, d.sao.length + d.chan.length + Number(chiTiet.includes("an Thân")) +
      (d.muon ? 2 : 0) + Number(!!d.han), dong[i]);
    for (const t of d.sao) {
      const s = p.stars.find(s => s.saoTen === t);
      assert.ok(s, dong[i]);
      assert.ok(chiTiet.includes(s.nature === "main" && dau[s.saoDacTinh] ? t + " (" + dau[s.saoDacTinh] + ")" : t));
    }
    assert.equal(chiTiet.includes("Tuần"), p.has_tuan);
    assert.equal(chiTiet.includes("Triệt"), p.has_triet);
    if (chiTiet.includes("an Thân")) assert.ok(p.is_body);
    if (d.muon) {
      const q = cung(c, d.muon);
      assert.equal(Math.abs(q.branch_id - p.branch_id), 6);
      assert.equal(chinh(p).length, 0);
      assert.ok(y.includes("mượn cung đối diện " + d.muon));
      const goc = m.duLieu.find(k => k.chi === q.branch_id);
      assert.ok(chinh(q).length && chinh(q).every(s => goc.sao.includes(s.saoTen)));
    }
    if (d.han) {
      assert.equal(d.han, p.major_limit + "–" + (p.major_limit + 9));
      assert.ok(y.includes("hạn " + d.han));
      assert.ok(m.y.includes(d.han + " tuổi"));
    }
  }
}

function kiemNgay(batDau, ketThuc) {
  const gap = new Set(), ngay = new Set();
  for (let i = batDau; i < ketThuc; i++) {
    const year = nam - (i % 81), month = (i * 7) % 12 + 1, day = (i * 11) % 28 + 1;
    const tinh = new Set(), tre = nam - year < 16;
    ngay.add([year, month, day].join("-"));
    for (const g of G.GIO) {
      const c = generateChart({ name: "", gender: i % 2 ? 1 : -1, calendar_type: "solar", year, month, day,
        hour: g.gio, minute: g.phut, annual_year: nam + 10 });
      const x = G.tomTat(c), daCo = new Set(), menh = cung(c, "Mệnh");
      assert.deepEqual(x.muc.map(m => m.ten), ["Vóc dáng", "Tính cách", "Sự nghiệp", "Tiền bạc", "Cha mẹ", "Anh chị em", "Hôn nhân"]);
      assert.ok(x.ngan.includes(x.muc[0].ngan) && x.ngan.includes(x.muc[1].ngan));
      assert.doesNotMatch([x.ngan, x.canCuCach, ...x.cach].join(" "), /undefined|null/);
      tinh.add(x.muc[1].y);
      if (menh.has_tuan) gap.add("Tuần");
      if (menh.has_triet) gap.add("Triệt");
      if (!chinh(menh).length) gap.add("mượn");
      gap.add(tre ? "trẻ" : "lớn");
      if (!menh.is_body) assert.match(x.muc[1].duaVao, /an Thân/);
      for (const s of menh.stars.filter(s => s.saoTen.startsWith("Hóa "))) assert.ok(x.muc[1].duaVao.includes(s.saoTen));
      for (const [j, m] of x.muc.entries()) {
        assert.doesNotMatch(m.y + m.duaVao, cam);
        const cau = m.y.split(/[.!?]+/).map(y => y.trim().toLowerCase()).filter(Boolean);
        assert.ok(cau.length >= 2 && cau.length <= 5, m.y);
        for (const y of cau) {
          assert.ok(!daCo.has(y), y);
          daCo.add(y);
        }
        kiemCanCu(c, m);
        const p = cung(c, ["Mệnh", "Mệnh", "Quan lộc", "Tài Bạch", "Phụ mẫu", "Huynh đệ", "Phu thê"][j]);
        assert.equal(m.duLieu[0].chi, p.branch_id);
        assert.equal(!!m.duLieu[0].muon, !chinh(p).length);
        if (j !== 2 && j !== 3) continue;
        if (j === 3) assert.match(m.duaVao, /Điền trạch/);
        for (const q of c.palaces.filter(q => [0, 4, 6, 8].includes(Math.abs(q.branch_id - p.branch_id)))) {
          const ghi = m.duLieu.find(d => d.chi === q.branch_id);
          assert.ok(ghi);
          assert.equal(!!ghi.muon, !chinh(q).length);
          assert.ok(chinh(q).every(s => ghi.sao.includes(s.saoTen)));
        }
        const han = [...m.y.matchAll(/(\d+)–(\d+) tuổi/g)];
        if (tre) {
          assert.match(m.y, /Cha mẹ.*con/);
          assert.doesNotMatch(m.y, /đại hạn|thu nhập từ|thăng chức|tiền công/i);
          assert.equal(han.length, 0);
        } else {
          assert.ok(han.length > 0);
          for (const [, a, b] of han) {
            const q = c.palaces.find(o => o.major_limit === +a);
            assert.ok(q && +b === q.major_limit + 9);
            assert.ok([0, 4, 6, 8].includes(Math.abs(q.branch_id - p.branch_id)));
            assert.ok(m.duLieu.some(d => d.chi === q.branch_id && d.han === a + "–" + b));
          }
        }
      }
    }
    assert.ok(tinh.size >= 6, "chỉ có " + tinh.size + " lời khác nhau");
  }
  return { ngay: [...ngay], gap: [...gap] };
}

async function kiemThe() {
  const nghe = {};
  const o = { dataset: {}, addEventListener(k, f) { nghe[k] = f; } };
  const form = {
    gioSinhForm: o, gsLay: o, gsKetQua: o, gsNgay: { ...o, value: "" }, gsGioi: { ...o, value: "-1" },
    birthDate: { value: "" }, birthHour: {}, birthMinute: {}, gender: { value: "-1" },
  };
  const moc = { querySelector: k => ({ value: k === "select" ? "cuoi" : String(nam - 2) }) };
  const document = { getElementById: k => form[k], querySelector: () => null, querySelectorAll: () => [moc] };
  const window = { VocDang: VD, GioSinhChiTiet: globalThis.GioSinhChiTiet, LuanCung: globalThis.LuanCung, CachCuc: globalThis.CachCuc,
    LaSoMoRong: require("../la-so-mo-rong.js"),
    TuviHopHonHost: { lap: d => generateChart({ ...d, calendar_type: "solar" }) } };
  runInNewContext(readFileSync(new URL("../gio-sinh.js", import.meta.url), "utf8"), { document, window });
  form.gsNgay.value = (nam - 35) + "-04-14";
  await nghe.submit();
  const the = form.gsKetQua.innerHTML.split(/(?=<details class="card gs-o")/).slice(1);
  assert.equal(the.length, 13);
  let truoc = Infinity;
  for (const html of the) {
    const diem = Number(html.match(/khớp mốc đời (\d+)/)[1]);
    assert.ok(diem <= truoc);
    truoc = diem;
    assert.match(html, /<summary>.*class="gs-ngan">[^<]+ · [^<]+<\/small>.*<\/summary>/);
    const ten = Array.from(html.matchAll(/<dt>([^<]+)<\/dt>/g), m => m[1]);
    assert.deepEqual(ten.slice(0, 7), ["Vóc dáng", "Tính cách", "Sự nghiệp", "Tiền bạc", "Cha mẹ", "Anh chị em", "Hôn nhân"]);
    assert.equal(ten.at(-1), "Mốc đời");
    assert.equal(html.split('<details class="gs-chang">')[0].match(/<small>Dựa vào: [^<]+<\/small>/g).length, ten.length);
    const i = html.match(/data-gio="(\d+)">Lập lá số giờ này/)[1];
    assert.ok(html.includes("<b>Giờ " + G.GIO[i].ten + "</b>"));
    nghe.click({ target: { closest: () => ({ dataset: { gio: i } }) } });
    assert.equal(+form.birthHour.value, G.GIO[i].gio);
    assert.equal(+form.birthMinute.value, G.GIO[i].phut);
  }
}
