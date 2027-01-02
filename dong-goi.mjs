/* Gộp tệp nguồn thành ba tệp trang tải, để mở trang chỉ cần vài lượt tải thay vì hơn 50:
     goi-trang.js   mọi script của trang đầu, đúng thứ tự TRANG
     goi-trang.css  bốn stylesheet
     goi-bo-may.js  bộ máy lập lá số chạy trong worker
   Số ?v= của mọi tệp tải theo trang tính từ nội dung tệp. Nội dung không đổi thì số không đổi,
   nên bản mới chỉ tải lại phần đã sửa.
   Sửa tệp nguồn xong thì chạy:  node dong-goi.mjs        (npm run goi)
   Kiểm đã gộp đủ chưa:          node dong-goi.mjs --kiem (tests/dong-goi.test.mjs cũng kiểm việc này) */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

export const TRANG = [
  "knowledge/stars.js", "knowledge/minor-stars.js", "knowledge/all-stars.js", "knowledge/palaces.js", "knowledge/combinations.js",
  "knowledge/structures.js", "knowledge/bazi.js", "knowledge/schools.js", "hiep-tuvi-knowledge.js", "knowledge/y-nghia-sao.js", "knowledge/luan-cung.js", "knowledge/phu-tinh-cung.js",
  "cach-cuc.js", "la-so-mo-rong.js", "bat-tu-mo-rong.js", "gio-mat-troi.js", "app.js", "tong-hop.js", "la-so-ui.js", "anh-la-so.js",
  "sao-ngay.js", "dong-cong.js", "lich-ngay-tot.js", "nhap-am-lich.js", "gio-cu.js", "phat-giao.js", "lich-ui.js", "gia-pha.js", "chia-se.js",
  "so-la-so.js", "nhac-nho.js", "tab-a11y.js", "tab-lazy.js", "tim-nhanh.js", "hiep-tuvi-ai.js", "autonomous.js", "webgpu-failure-guard.js", "offline-summary.js",
  "cloud-ai.js", "analysis-choice.js", "bai-ai.js", "ai-lite-router.js",
];
export const KIEU = ["styles.css", "styles-autonomous.css", "styles-lich.css", "styles-dark.css"];
export const BO_MAY = ["lich-hnd", "am-duong", "dia-ban", "py", "chart-core", "bazi", "chart", "prompts", "web-api"].map((f) => `engine-js/${f}.js`).concat("engine-js-worker.js");
// app.js khai báo biến dùng chung cho cả trang nên phải nằm ở ngoài cùng, không bọc hàm.
const NGOAI_CUNG = new Set(["app.js"]);

/** Tính lại mọi tệp sinh ra. Trả về Map tên tệp -> nội dung đúng. */
export function tinh() {
  const moi = new Map();
  const doc = (f) => moi.get(f) ?? readFileSync(join(root, f), "utf8").replace(/\r\n/g, "\n");
  const so = (f) => `1.0.${parseInt(createHash("sha256").update(doc(f)).digest("hex").slice(0, 7), 16)}`;
  // Thay số ?v= của các tệp mà `chon` nhận, theo nội dung hiện tại của từng tệp.
  const dongDau = (tep, chon) => moi.set(tep, doc(tep).replace(/([\w./-]+\.(?:js|css))\?v=[\d.]+/g, (ca, f) => (chon.test(f) ? `${f}?v=${so(f)}` : ca)));

  // Một tệp lỗi lúc khởi động không được kéo các tệp sau dừng theo, như khi mỗi tệp là một thẻ <script>.
  const boc = (f) => (NGOAI_CUNG.has(f) ? `\n/* ${f} */\n${doc(f)}\n`
    : `\n/* ${f} */\ntry { (function () {\n${doc(f)}\n}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }\n`);
  const dau = "/* Tệp do dong-goi.mjs sinh ra. Đừng sửa ở đây: sửa tệp nguồn rồi chạy node dong-goi.mjs */\n";

  moi.set("goi-bo-may.js", dau + BO_MAY.map((f) => `\n/* ${f} */\n${doc(f)}\n`).join(""));
  moi.set("goi-trang.css", dau + KIEU.map((f) => `\n/* ${f} */\n${doc(f)}\n`).join(""));
  dongDau("giai-xam.js", /^xam-/);
  // Dữ liệu cổ có thể chưa được đưa vào cùng bản phát hành.
  const coDuLieuCo = existsSync(join(root, "dinh-den-chua-co.js"));
  dongDau("tab-lazy.js", coDuLieuCo ? /./ : /^(?!dinh-den-chua-co\.js$)/);
  dongDau("app.js", /^(goi-bo-may|engine-worker)\.js$/);
  moi.set("goi-trang.js", `${dau}"use strict";\n${TRANG.map(boc).join("")}`);
  dongDau("index.html", /./);

  // Danh sách lưu ngoại tuyến: tệp nào trang gọi kèm ?v= thì lưu đúng địa chỉ đó, khỏi tải hai lần.
  const coSo = new Map();
  for (const tep of ["index.html", "tab-lazy.js", "giai-xam.js", "app.js"]) for (const m of doc(tep).matchAll(/([\w./-]+\.(?:js|css))\?v=[\d.]+/g)) if (m[1] !== "service-worker.js") coSo.set(m[1], m[0]);
  const sw = doc("service-worker.js"), a = sw.indexOf("const CORE_ASSETS");
  const b = sw.indexOf("];", sw.indexOf("const OPTIONAL_ASSETS", a));
  moi.set("service-worker.js", sw.slice(0, a) + sw.slice(a, b).replace(/"\.\/([^"?]+)(?:\?[^"]*)?"/g, (_, f) => `"./${coSo.get(f) || f}"`) + sw.slice(b));
  return moi;
}

/** Các tệp sinh ra đang khác với bản đúng. */
export function lech() {
  return [...tinh()].filter(([f, chu]) => !existsSync(join(root, f)) || readFileSync(join(root, f), "utf8").replace(/\r\n/g, "\n") !== chu);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const ds = lech();
  if (process.argv.includes("--kiem")) {
    if (ds.length) { console.error(`Chưa gộp lại: ${ds.map(([f]) => f).join(", ")}. Chạy: node dong-goi.mjs`); process.exit(1); }
    console.log("Các tệp gộp đều khớp nguồn.");
  } else {
    for (const [f, chu] of ds) writeFileSync(join(root, f), chu);
    console.log(ds.length ? `Đã ghi: ${ds.map(([f]) => f).join(", ")}` : "Không có gì đổi.");
  }
}
