import test from "node:test";
import assert from "node:assert/strict";
import M from "../ky-mon.js";
import P from "../phuong-phap-khac.js";

// https://www.88yulu.com/qi-men-dun-jia-pai-pan/ — hai ví dụ ghi ngày dương lịch dưới bàn.
test("Đại tuyết 21/12/2026 giờ Mùi và hai phía Đông chí 22/12", () => {
  const r = M.thoiGia(P.thoiDiem("2026-12-21T13:00"));
  assert.deepEqual([r.tiet,r.cuc,r.gio,r.trucPhu,r.phu,r.trucSu,r.su],
    ["Đại tuyết",-7,7,"Thiên Trụ",4,"Kinh",9]);
  // Ví dụ thứ hai ghi 03:00 và 04:55 tại UTC+8, đổi về UTC+7 để xét tiết.
  assert.equal(M.thoiGia(P.thoiDiem("2026-12-22T02:00")).cuc,-7);
  assert.equal(M.thoiGia(P.thoiDiem("2026-12-22T03:55")).cuc,7);
});

// Khâm định Cổ Kim Đồ Thư Tập Thành, Nghệ thuật điển, bảng theo giờ.
// https://zh.wikisource.org/zh/欽定古今圖書集成/博物彙編/藝術典/第709卷
// https://zh.wikisource.org/zh/欽定古今圖書集成/博物彙編/藝術典/第712卷
// Cục, giờ, cung trực phù / sử, Cửu Thiên, Cửu Địa, Thái Âm, Lục Hợp.
for (const [cuc,gio,phu,su,...than] of [
  [1,0,1,1,6,7,3,4], // Giáp Tý
  [1,1,9,2,4,3,7,6], // Ất Sửu
  [1,2,8,3,1,6,4,9], // Bính Dần
  [1,3,7,4,2,9,1,8], // Đinh Mão
  [1,4,1,2,6,7,3,4], // Mậu Thìn, sử đến 5 ký 2
  [1,41,9,6,4,3,7,6], // Ất Tỵ, tuần Giáp Thìn
  [1,42,8,7,1,6,4,9], // Bính Ngọ
  [-4,0,4,4,9,2,8,1],
  [-4,2,6,2,1,8,2,9],
  [-4,3,7,1,6,1,9,4],
  [-4,5,3,8,4,9,1,6], // Kỷ Tỵ
]) test("Tập Thành, cục " + cuc + " giờ thứ " + (gio+1), () => {
  const r = M.lap(cuc,gio);
  assert.deepEqual([r.trucPhu,r.trucSu], cuc < 0 ? ["Thiên Phụ","Đỗ"] :
    gio >= 40 ? ["Thiên Cầm","Tử"] : ["Thiên Bồng","Hưu"]);
  assert.deepEqual([r.phu,r.su], [phu,su]);
  assert.deepEqual(["Cửu Thiên","Cửu Địa","Thái Âm","Lục Hợp"].map(t => r.ban.find(o => o.than === t).i), than);
});

test("18 cục × 60 giờ, đủ hai bàn, chín sao, tám cửa, tám thần", () => {
  for (let cuc = -9; cuc <= 9; cuc++) if (cuc) for (let i = 0; i < 60; i++) {
    const r = M.lap(cuc,i);
    for (const [k,n] of Object.entries({ dia:9, thien:9, sao:9, cua:8, than:8 })) {
      const a = r.ban.flatMap(o => o[k]).filter(Boolean);
      assert.equal(a.length, n);
      assert.equal(new Set(a).size,n);
    }
    assert.ok(r.ban[r.phu-1].sao.includes(r.trucPhu));
    assert.equal(r.ban[r.phu-1].than,"Trực Phù");
    assert.equal(r.ban[r.su-1].cua,r.trucSu);
    assert.equal(r.ban.find(o => o.sao.includes("Thiên Cầm")).thien[1],r.ban[4].dia);
  }
});

// https://lhttjdr.github.io/calendar/docs/folk/qimen — Độn Giáp Diễn Nghĩa, ví dụ chiết bổ năm Vạn Lịch 24.
test("phù đầu và tam nguyên qua Lập xuân, Vũ thủy", () => {
  for (const [kd,can,chi,cuc] of [[315,2,0,2],[315,5,3,8],[315,0,8,5],[315,5,1,2],[330,7,3,3]])
    assert.equal(M.dinhCuc(kd,can,chi).cuc,cuc);
  assert.equal(M.dinhCuc(89.999,0,0).cuc,6);
  assert.equal(M.dinhCuc(90,0,0).cuc,-9);
});
