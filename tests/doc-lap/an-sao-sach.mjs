// Bộ an sao tham chiếu viết độc lập theo công thức sách (không dùng code của engine), dùng để kiểm thử engine.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const D = require("../../engine-js/dia-ban.js");
const m12 = (x) => ((((x - 1) % 12) + 12) % 12) + 1, m10 = (x) => ((((x - 1) % 10) + 10) % 10) + 1;
const NAP = ["Kim","Hỏa","Mộc","Thổ","Kim","Hỏa","Thủy","Thổ","Kim","Mộc","Thủy","Thổ","Hỏa","Mộc","Thủy","Kim","Hỏa","Mộc","Thổ","Kim","Hỏa","Thủy","Thổ","Kim","Mộc","Thủy","Thổ","Hỏa","Mộc","Thủy"];
const napAm = (can, chi) => { for (let i = 0; i < 60; i++) if (i % 10 === can - 1 && i % 12 === chi - 1) return NAP[Math.floor(i / 2)]; };
const CUC = { Thủy: 2, Mộc: 3, Kim: 4, Thổ: 5, Hỏa: 6 };
const grp = (z) => [[3,7,11],[9,1,5],[6,10,2],[12,4,8]].findIndex((g) => g.includes(z));
const TS = ["Tràng sinh","Mộc dục","Quan đới","Lâm quan","Đế vượng","Suy","Bệnh","Tử","Mộ","Tuyệt","Thai","Dưỡng"];
const TT = ["Thái tuế","Thiếu dương","Tang môn","Thiếu âm","Quan phù","Tử phù","Tuế phá","Long đức","Bạch hổ","Phúc đức","Điếu khách","Trực phù"];
const BS = ["Bác sỹ","Lực sĩ","Thanh long","Tiểu hao","Tướng quân","Tấu thư","Phi liêm","Hỷ thần","Bệnh phù","Đại hao","Phục binh","Quan phủ"];
const HOA = { 1: ["Liêm trinh","Phá quân","Vũ khúc","Thái Dương"], 2: ["Thiên cơ","Thiên lương","Tử vi","Thái âm"], 3: ["Thiên đồng","Thiên cơ","Văn xương","Liêm trinh"],
  4: ["Thái âm","Thiên đồng","Thiên cơ","Cự môn"], 5: ["Tham lang","Thái âm","Hữu bật","Thiên cơ"], 6: ["Vũ khúc","Tham lang","Thiên lương","Văn Khúc"],
  7: ["Thái Dương","Vũ khúc","Thiên đồng","Thái âm"], 8: ["Cự môn","Thái Dương","Văn Khúc","Văn xương"], 9: ["Thiên lương","Tử vi","Tả phù","Vũ khúc"], 10: ["Phá quân","Cự môn","Thái âm","Tham lang"] };

export function refChart(d, m, can, chi, h, g) {
  const S = {}; const put = (n, b) => { (S[n] ??= []).push(m12(b)); };
  const menh = m12(3 + (m - 1) - (h - 1)), than = m12(3 + (m - 1) + (h - 1));
  const canDan = m10(((can - 1) % 5) * 2 + 3), canMenh = m10(canDan + m12(menh - 3 + 1) - 1);
  const hanh = napAm(canMenh, menh), cuc = CUC[hanh];
  const q = Math.ceil(d / cuc), x = q * cuc - d;
  const T = x % 2 ? m12(3 + q - 1 - x) : m12(3 + q - 1 + x), P = m12(6 - T);
  [["Tử vi",0],["Thiên cơ",-1],["Thái Dương",-3],["Vũ khúc",-4],["Thiên đồng",-5],["Liêm trinh",-8]].forEach(([n, o]) => put(n, T + o));
  [["Thiên phủ",0],["Thái âm",1],["Tham lang",2],["Cự môn",3],["Thiên tướng",4],["Thiên lương",5],["Thất sát",6],["Phá quân",10]].forEach(([n, o]) => put(n, P + o));
  const loc = [0,3,4,6,7,6,7,9,10,12,1][can]; put("Lộc tồn", loc); put("Kình dương", loc + 1); put("Đà la", loc - 1);
  put("Tả phù", 5 + m - 1); put("Hữu bật", 11 - (m - 1)); put("Văn xương", 11 - (h - 1)); put("Văn Khúc", 5 + (h - 1));
  const KV = { 1: [2,8], 5: [2,8], 7: [2,8], 2: [1,9], 6: [1,9], 3: [12,10], 4: [12,10], 9: [4,6], 10: [4,6], 8: [7,3] }[can];
  put("Thiên khôi", KV[0]); put("Thiên việt", KV[1]);
  const gi = grp(chi);
  put("Thiên mã", [9,3,12,6][gi]);
  const thuan = (can % 2 === 1 ? 1 : -1) * g === 1; // dương nam, âm nữ
  const [hoa0, linh0] = [[2,4],[3,11],[4,11],[10,11]][gi];
  put("Hỏa tinh", hoa0 + (thuan ? 1 : -1) * (h - 1)); put("Linh tinh", linh0 + (thuan ? -1 : 1) * (h - 1));
  put("Địa kiếp", 12 + (h - 1)); put("Địa không", 12 - (h - 1));
  put("Đào hoa", [4,10,7,1][gi]); put("Hồng loan", 4 - (chi - 1)); put("Thiên hỷ", 10 - (chi - 1));
  put("Thiên khốc", 7 - (chi - 1)); put("Thiên hư", 7 + (chi - 1)); put("Long trì", 5 + (chi - 1)); put("Phượng các", 11 - (chi - 1));
  const cq = [[3,11],[6,2],[9,5],[12,8]][Math.floor((chi % 12) / 3)]; put("Cô thần", cq[0]); put("Quả tú", cq[1]);
  put("Thiên hình", 10 + m - 1); put("Thiên riêu", 2 + m - 1);
  const tsStart = { Thủy: 9, Thổ: 9, Mộc: 12, Kim: 6, Hỏa: 3 }[hanh];
  TS.forEach((n, i) => put(n, tsStart + (thuan ? i : -i)));
  TT.forEach((n, i) => put(n, chi + i));
  BS.forEach((n, i) => put(n, loc + (thuan ? i : -i)));
  const tuan = m12(chi - (can - 1)); const tuanB = [m12(tuan + 10), m12(tuan + 11)];
  const triet = [[9,10],[7,8],[5,6],[3,4],[1,2]][(can - 1) % 5];
  const daiHan = {}; for (let k = 0; k < 12; k++) daiHan[m12(menh + (thuan ? k : -k))] = cuc + 10 * k;
  return { menh, than, cuc, S, tuan: tuanB, triet, daiHan, hoa: HOA[can] };
}

export function engineChart(d, m, y, h, g, method = "nam_phai_viet") {
  const db = D.lapDiaBan(d, m, y, h, g, false, 7, method, "tracuutuvi_reference");
  const S = {}, hoa = {}; const tuan = [], triet = [], daiHan = {};
  for (const c of db.thapNhiCung.slice(1)) {
    for (const s of c.cungSao) { (S[s.saoTen] ??= []).push(c.cungSo); if (/^Hóa (lộc|quyền|khoa|kỵ)$/.test(s.saoTen)) (hoa[s.saoTen] ??= []).push(c); }
    if (c.tuanTrung) tuan.push(c.cungSo); if (c.trietLo) triet.push(c.cungSo); daiHan[c.cungSo] = c.cungDaiHan;
  }
  return { menh: db.cungMenh, than: db.cungThan, S, hoa, tuan, triet, daiHan, db };
}
