/* Sinh sao-troi.js từ danh mục sao của gói d3-celestial (Olaf Frohn, giấy phép BSD-3; số liệu gốc Hipparcos/XHIP).
   Chạy:  npm pack d3-celestial && tar xzf d3-celestial-*.tgz && node tools/sao-troi.mjs ./package/data */
import { readFileSync, writeFileSync } from "node:fs";
const thuMuc = process.argv[2], doc = (f) => JSON.parse(readFileSync(`${thuMuc}/${f}`, "utf8"));
const sao = doc("stars.6.json").features, ten = doc("starnames.json"), hinh = new Map(doc("constellations.lines.cn.json").features.map((f) => [f.id, f.geometry.coordinates]));
const so = (x) => Math.round(((x % 360) + 360) % 360 * 100), vi = (x) => Math.round(x * 100);
const theoTen = new Map(sao.map((s) => [`${ten[s.id]?.desig}|${ten[s.id]?.c}`, s])), tim = (d, c) => { const s = theoTen.get(`${d}|${c}`); if (!s) throw new Error(`Không thấy ${d} ${c}`); return s; };
// Tên Việt của sao sáng; sao chưa có tên quen thuộc thì bỏ.
const TEN = [["α", "CMa", "Thiên Lang (Sirius)"], ["α", "Car", "Lão Nhân (Canopus)"], ["α1", "Cen", "Nam Môn (Alpha Centauri)"], ["α", "Boo", "Đại Giác (Arcturus)"], ["α", "Lyr", "Chức Nữ (Vega)"], ["α", "Aur", "Ngũ Xa (Capella)"],
  ["β", "Ori", "Sâm Thất (Rigel)"], ["α", "CMi", "Nam Hà (Procyon)"], ["α", "Ori", "Sâm Tứ (Betelgeuse)"], ["α", "Eri", "Thủy Ủy (Achernar)"], ["α", "Aql", "Ngưu Lang (Altair)"], ["α", "Tau", "Tất Ngũ (Aldebaran)"], ["α", "Sco", "Tâm Nhị (Antares)"],
  ["α", "Vir", "Giác Nhất (Spica)"], ["β", "Gem", "Bắc Hà (Pollux)"], ["α", "PsA", "Bắc Lạc Sư Môn (Fomalhaut)"], ["α", "Cyg", "Thiên Tân (Deneb)"], ["α", "Leo", "Hiên Viên (Regulus)"], ["α", "UMi", "Sao Bắc Cực (Polaris)"],
  ["α", "UMa", "Tham Lang (Dubhe)"], ["β", "UMa", "Cự Môn (Merak)"], ["γ", "UMa", "Lộc Tồn (Phecda)"], ["δ", "UMa", "Văn Khúc (Megrez)"], ["ε", "UMa", "Liêm Trinh (Alioth)"], ["ζ", "UMa", "Vũ Khúc (Mizar)"], ["η", "UMa", "Phá Quân (Alkaid)"]];
// 28 tú: tên, số hiệu hình trong constellations.lines.cn.json, sao mốc đầu tú (cự tinh, lấy theo thứ tự thời Thanh: Chủy trước Sâm).
const TU = [["Giác", 9, "α", "Vir"], ["Cang", 11, "κ", "Vir"], ["Đê", 4, "α2", "Lib"], ["Phòng", 6, "π", "Sco"], ["Tâm", 26, "σ", "Sco"], ["Vĩ", 24, "μ1", "Sco"], ["Cơ", 8, "γ2", "Sgr"],
  ["Đẩu", 5, "φ", "Sgr"], ["Ngưu", 16, "β", "Cap"], ["Nữ", 17, "ε", "Aqr"], ["Hư", 28, "β", "Aqr"], ["Nguy", 23, "α", "Aqr"], ["Thất", 18, "α", "Peg"], ["Bích", 2, "γ", "Peg"],
  ["Khuê", 12, "η", "And"], ["Lâu", 14, "β", "Ari"], ["Vị", 25, "35", "Ari"], ["Mão", 15, "17", "Tau"], ["Tất", 1, "ε", "Tau"], ["Chủy", 34, "λ", "Ori"], ["Sâm", 3, "ζ", "Ori"],
  ["Tỉnh", 10, "μ", "Gem"], ["Quỷ", 7, "θ", "Cnc"], ["Liễu", 13, "δ", "Hya"], ["Tinh", 27, "α", "Hya"], ["Trương", 30, "υ1", "Hya"], ["Dực", 29, "α", "Crt"], ["Chẩn", 31, "γ", "Crv"]];
const net = (id) => hinh.get(String(id)).map((d) => d.flatMap(([a, b]) => [so(a), vi(b)]));
const chon = sao.filter((s) => s.properties.mag <= 4.6).sort((a, b) => a.properties.mag - b.properties.mag);
const phang = chon.flatMap((s) => [so(s.geometry.coordinates[0]), vi(s.geometry.coordinates[1]), Math.round(s.properties.mag * 10), Math.round(Math.max(-3, Math.min(20, (Number(s.properties.bv) || 0.5) * 10)))]);
const diem = (d, c) => { const s = tim(d, c); return [so(s.geometry.coordinates[0]), vi(s.geometry.coordinates[1])]; };
writeFileSync(new URL("../sao-troi.js", import.meta.url), `/* Tệp do tools/sao-troi.mjs sinh ra, đừng sửa tay. Sao sáng đến cấp 4,6, hình 28 tú, Bắc Đẩu, Nam Đẩu; tọa độ J2000, đơn vị 0,01 độ.
 * Nguồn: d3-celestial (c) 2015 Olaf Frohn, giấy phép BSD-3-Clause; số liệu gốc từ danh mục Hipparcos (ESA). */
(function (root) {
  "use strict";
  const api = {
    SAO: ${JSON.stringify(phang)}, // xích kinh, xích vĩ, cấp sao × 10, chỉ số màu B−V × 10
    TEN: ${JSON.stringify(TEN.map(([d, c, t]) => [...diem(d, c), t]))},
    TU: ${JSON.stringify(TU.map(([t, id, d, c]) => ({ ten: t, moc: diem(d, c), net: net(id) })))},
    BAC_DAU: ${JSON.stringify(net(39))},
    BAC_CUC: ${JSON.stringify(net(41))},
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SaoTroi = api;
})(typeof window !== "undefined" ? window : globalThis);
`);
console.log(`${chon.length} sao`);
