import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const P = require("../knowledge/phu-tinh-cung.js");
const L = require("../knowledge/luan-cung.js");
const Y = require("../knowledge/y-nghia-sao.js");
const CH = require("../engine-js/chart.js");

const THAI_TUE = ["Thái tuế", "Thiếu dương", "Thiếu âm", "Quan phù", "Tử phù", "Tuế phá", "Long đức", "Phúc đức", "Điếu khách", "Trực phù"];
const BAC_SY = ["Bác sỹ", "Lực sĩ", "Thanh long", "Tướng quân", "Tấu thư", "Phi liêm", "Hỷ thần", "Bệnh phù", "Phục binh", "Quan phủ"];
const SAO_LE = ["Thiên đức", "Nguyệt đức", "Hoa cái", "Kiếp sát", "Thiên không", "Phá toái", "Lưu hà", "Quốc ấn", "Đường phù", "Thiên tài", "Thiên thọ", "Thiên trù", "Văn tinh", "Thiên y", "Thiên la", "Địa võng", "Đẩu quân"];
const TRANG_SINH = ["Tràng sinh", "Mộc dục", "Quan đới", "Lâm quan", "Đế vượng", "Suy", "Bệnh", "Tử", "Mộ", "Tuyệt", "Thai", "Dưỡng"];
const SAO = [...THAI_TUE, ...BAC_SY, ...SAO_LE, ...TRANG_SINH];
const CO_DINH = { "Thiên thương": "Nô bộc", "Thiên sứ": "Tật ách" };
const CUNG = ["Mệnh", "Phụ mẫu", "Phúc đức", "Điền trạch", "Quan lộc", "Nô bộc", "Thiên di", "Tật ách", "Tài bạch", "Tử tức", "Phu thê", "Huynh đệ"];
const TU_CAM = /(?:^|[^\p{L}])(?:chết|tử vong|ly hôn|ung thư|đi tù)(?!\p{L})/iu;

test("Đủ 49 sao theo 12 cung và hai sao cố định, tất cả lời hợp lệ và không trùng", () => {
  assert.equal(P.VERSION, "1.0.0");
  assert.ok(Object.isFrozen(P));
  assert.equal(globalThis.PhuTinhCung, P);
  assert.deepEqual(P.CUNG, CUNG);
  assert.deepEqual(P.CUNG, L.CUNG);
  assert.equal(Object.keys(P.LOI).length, 49);
  assert.deepEqual(Object.keys(P.LOI).sort(), [...SAO].sort());
  assert.deepEqual(Object.keys(P.CO_DINH).sort(), Object.keys(CO_DINH).sort());

  const daCo = new Set();
  function kiemCau(sao, cung, cau) {
    const nhan = `${sao} ở ${cung}`;
    assert.equal(typeof cau, "string", nhan);
    assert.equal(cau, cau.trim().normalize("NFC"), nhan);
    assert.ok(cau.length >= 35 && cau.length <= 120, `${nhan}: ${cau.length} ký tự`);
    assert.doesNotMatch(cau, /[—–]/u, nhan);
    const noiDung = TRANG_SINH.includes(sao) ? cau.replace(/không chỉ cái chết/giu, " ") : cau;
    assert.doesNotMatch(noiDung, TU_CAM, nhan);
    assert.ok(!daCo.has(cau.toLowerCase()), `${nhan} có câu trùng`);
    daCo.add(cau.toLowerCase());
  }

  for (const sao of SAO) {
    assert.equal(Y.tim(sao)?.ten, sao);
    assert.ok(Array.isArray(P.LOI[sao]), sao);
    assert.equal(P.LOI[sao].length, CUNG.length, sao);
    for (const [i, cung] of CUNG.entries()) {
      const cau = P.LOI[sao][i];
      kiemCau(sao, cung, cau);
      assert.equal(P.loi(sao, cung), cau, `${sao} ở ${cung}`);
    }
  }

  for (const [sao, cung] of Object.entries(CO_DINH)) {
    assert.equal(Y.tim(sao)?.ten, sao);
    const muc = P.CO_DINH[sao];
    assert.equal(muc.length, 2, sao);
    assert.equal(muc[0], cung, sao);
    kiemCau(sao, cung, muc[1]);
    for (const c of CUNG) assert.equal(P.loi(sao, c), c === cung ? muc[1] : "");
  }

  assert.equal(daCo.size, 590);
});

test("Tra tên sao và cung viết hoa, có khoảng trắng hoặc khác dạng mã dấu", () => {
  for (const sao of SAO) {
    assert.equal(P.loi(`  ${sao.toUpperCase().normalize("NFD")}  `, " Tật Ách "), P.LOI[sao][7]);
    assert.equal(P.loi(sao, "Tài Bạch".normalize("NFD")), P.LOI[sao][8]);
  }
  assert.equal(P.loi(" THIÊN SỨ ".normalize("NFD"), "Tật Ách"), P.CO_DINH["Thiên sứ"][1]);
  assert.equal(P.loi(" thiên thương ", " NÔ BỘC ".normalize("NFD")), P.CO_DINH["Thiên thương"][1]);
  assert.equal(P.loi("không có sao", "Mệnh"), "");
  assert.equal(P.loi("Thái tuế", "không có cung"), "");
  assert.equal(P.loi(null, undefined), "");
});

test("Mọi sao trên 204 lá số đều có lời ở cung bộ máy an", { timeout: 9000 }, () => {
  const saoGoc = new Set();
  const saoLuu = new Set();
  const thieu = new Set();
  let soLa = 0;

  for (let year = 1980; year < 1997; year++) {
    for (let hour = 0; hour < 24; hour += 2) {
      const chart = CH.generateChart({
        name: "", gender: (year + hour / 2) % 2 ? 1 : -1, calendar_type: "solar",
        day: 1 + (year * 7 + hour * 3) % 28, month: 1 + (year + hour) % 12,
        year, hour, minute: 30, annual_year: 2020 + hour / 2,
      });
      assert.equal(chart.palaces.length, 12);
      soLa++;

      for (const { palace_name: cung, stars, annual_stars } of chart.palaces) {
        // Sao lưu dùng lời của sao gốc theo quy ước của bảng nghĩa sao.
        const tenGoc = stars.map(({ saoTen }) => {
          saoGoc.add(saoTen);
          return saoTen;
        });
        const tenLuu = annual_stars.map(({ saoTen }) => {
          saoLuu.add(saoTen);
          const nghia = Y.tim(saoTen);
          assert.ok(nghia?.goc, saoTen);
          return nghia.goc;
        });

        const tenSao = [...tenGoc, ...tenLuu];
        const coLoiCap = new Set(L.cap(tenSao, cung).flatMap(({ co }) => co));
        for (const sao of tenSao) {
          if (!L.chinhTinh(sao, cung) && !L.tuHoa(sao, cung) && !coLoiCap.has(sao) && !P.loi(sao, cung)) {
            thieu.add(`${sao} ở ${cung}`);
          }
        }
      }
    }
  }

  assert.equal(soLa, 204);
  assert.deepEqual([...thieu], []);
  assert.deepEqual([...saoGoc].sort(), Y.tatCa().map(({ ten }) => ten).sort());
  assert.equal(saoLuu.size, 13);
});
