// Tứ Hóa phi tinh và Tứ Hóa đại hạn: so với bảng Tứ Hóa viết theo tên sao (độc lập với bảng mã sao của bộ máy)
// và với can cung theo Ngũ hổ độn.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const CH = require("../engine-js/chart.js"), M = require("../la-so-mo-rong.js");

const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
// Bảng sách (Nam phái Việt), theo tên sao: Lộc, Quyền, Khoa, Kỵ.
const SACH = { Giáp: ["Liêm trinh", "Phá quân", "Vũ khúc", "Thái Dương"], Ất: ["Thiên cơ", "Thiên lương", "Tử vi", "Thái âm"],
  Bính: ["Thiên đồng", "Thiên cơ", "Văn xương", "Liêm trinh"], Đinh: ["Thái âm", "Thiên đồng", "Thiên cơ", "Cự môn"],
  Mậu: ["Tham lang", "Thái âm", "Hữu bật", "Thiên cơ"], Kỷ: ["Vũ khúc", "Tham lang", "Thiên lương", "Văn Khúc"],
  Canh: ["Thái Dương", "Vũ khúc", "Thiên đồng", "Thái âm"], Tân: ["Cự môn", "Thái Dương", "Văn Khúc", "Văn xương"],
  Nhâm: ["Thiên lương", "Tử vi", "Tả phù", "Vũ khúc"], Quý: ["Phá quân", "Cự môn", "Thái âm", "Tham lang"] };
const theoPhai = (can, method) => {
  const t = [...SACH[can]];
  if (can === "Canh" && method === "toan_tap") [t[2], t[3]] = ["Thái âm", "Thiên đồng"];
  if (can === "Nhâm" && method === "toan_thu") t[2] = "Thiên phủ";
  return t;
};
// Ngũ hổ độn: Giáp Kỷ khởi Bính Dần, Ất Canh Mậu Dần, Bính Tân Canh Dần, Đinh Nhâm Nhâm Dần, Mậu Quý Giáp Dần.
const canDan = { Giáp: "Bính", Kỷ: "Bính", Ất: "Mậu", Canh: "Mậu", Bính: "Canh", Tân: "Canh", Đinh: "Nhâm", Nhâm: "Nhâm", Mậu: "Giáp", Quý: "Giáp" };

test("ví dụ tính tay: nam 15/3/1990 10:30, Mệnh Tuất can Bính, đại hạn Sửu can Kỷ năm 2026", () => {
  const c = CH.generateChart({ name: "", gender: 1, calendar_type: "solar", day: 15, month: 3, year: 1990, hour: 10, minute: 30, annual_year: 2026 });
  const f = M.phiHoa(c, 11);
  assert.equal(f.can, "Bính");
  assert.deepEqual(f.ds.map((x) => `${x.hoa}:${x.sao}@${x.cung}`), ["Lộc:Thiên đồng@Phụ mẫu", "Quyền:Thiên cơ@Nô bộc", "Khoa:Văn xương@Tật Ách", "Kỵ:Liêm trinh@Phu thê"]);
  const d = M.tuHoaDaiHan(c, 2026);
  assert.deepEqual([d.can, d.chi, d.tu], ["Kỷ", "Sửu", 35]);
  assert.deepEqual(d.ds.map((x) => `${x.hoa}:${x.sao}@${x.cung}`), ["Lộc:Vũ khúc@Phúc đức", "Quyền:Tham lang@Quan lộc", "Khoa:Thiên lương@Tật Ách", "Kỵ:Văn Khúc@Huynh đệ"]);
});

test("600 lá số, ba bảng Tứ Hóa: can cung theo Ngũ hổ độn, sao hóa đúng tên, đúng cung, tự hóa đúng", () => {
  let s = 7; const r = (n) => { s = (s * 1103515245 + 12345) % 2147483648; return s % n; };
  const PH = ["nam_phai_viet", "toan_thu", "toan_tap"], sai = [];
  for (let i = 0; i < 600; i++) {
    const method = PH[i % 3], y = 1930 + r(100);
    const c = CH.generateChart({ name: "", gender: r(2) ? 1 : -1, calendar_type: "solar", day: 1 + r(28), month: 1 + r(12), year: y, hour: r(24), minute: 0, tu_hoa_method: method, annual_year: 2026 });
    const canNam = CAN[(c.normalized.chart_lunar_year - 4 + 6000) % 10], dan = CAN.indexOf(canDan[canNam]);
    for (const p of c.palaces) {
      const f = M.phiHoa(c, p.branch_id), canMong = CAN[(dan + ((p.branch_id - 3 + 12) % 12)) % 10];
      if (f.can !== canMong) sai.push(`can ${p.branch_name} ${y}`);
      theoPhai(f.can, method).forEach((ten, k) => {
        const o = f.ds[k], noi = c.palaces.find((q) => q.stars.some((x) => x.saoTen === ten));
        if (o.sao !== ten || o.branch_id !== noi.branch_id || o.tuHoa !== (noi.branch_id === p.branch_id)) sai.push(`${f.can} ${o.hoa} ${y} ${method}`);
      });
    }
    const d = M.tuHoaDaiHan(c, 2026), tuoi = 2026 - c.normalized.chart_lunar_year + 1;
    const dh = c.palaces.find((p) => tuoi >= p.major_limit && tuoi <= p.major_limit + 9);
    if ((d?.branch_id ?? null) !== (dh?.branch_id ?? null)) sai.push(`đại hạn ${y}`);
    if (sai.length > 5) break;
  }
  assert.deepEqual(sai.slice(0, 5), []);
});

test("Kỵ xung cung đối, phi hóa vào cung, hướng tâm, bị Kỵ xung: so với cách đếm viết riêng trên 200 lá số", () => {
  let s = 19; const r = (n) => { s = (s * 1103515245 + 12345) % 2147483648; return s % n; };
  const sai = [];
  for (let i = 0; i < 200 && sai.length < 5; i++) {
    const y = 1930 + r(100), c = CH.generateChart({ name: "", gender: r(2) ? 1 : -1, calendar_type: "solar", day: 1 + r(28), month: 1 + r(12), year: y, hour: r(24), minute: 0, annual_year: 2026 });
    const canNam = CAN[(c.normalized.chart_lunar_year - 4 + 6000) % 10], dan = CAN.indexOf(canDan[canNam]);
    const canCua = (b) => CAN[(dan + ((b - 3 + 12) % 12)) % 10], doi = (b) => ((b + 5) % 12) + 1, noi = (ten) => c.palaces.find((q) => q.stars.some((x) => x.saoTen === ten)).branch_id;
    // Tính tay: mọi mũi tên (cung gửi → cung nhận) của 12 cung.
    const mui = c.palaces.flatMap((p) => SACH[canCua(p.branch_id)].map((ten, k) => ({ tu: p.branch_id, hoa: ["Lộc", "Quyền", "Khoa", "Kỵ"][k], den: noi(ten) })));
    for (const p of c.palaces) {
      const b = p.branch_id, ky = M.phiHoa(c, b).ds[3];
      if (c.palaces.find((q) => q.palace_name === ky.xung)?.branch_id !== doi(ky.branch_id)) sai.push(`xung ${y} ${b}`);
      const vao = M.nhapCung(c, b).map((x) => `${x.tuBranch}${x.hoa}${x.huongTam ? "h" : ""}`).sort().join(",");
      const mong = mui.filter((m) => m.den === b).map((m) => `${m.tu}${m.hoa}${m.tu === doi(b) ? "h" : ""}`).sort().join(",");
      if (vao !== mong) sai.push(`vào ${y} ${b}: ${vao} ≠ ${mong}`);
      const xung = M.biKyXung(c, b).map((x) => x.tuBranch).sort().join(","), mongX = mui.filter((m) => m.hoa === "Kỵ" && m.den === doi(b)).map((m) => m.tu).sort().join(",");
      if (xung !== mongX) sai.push(`bị xung ${y} ${b}`);
    }
  }
  assert.deepEqual(sai, []);
});
