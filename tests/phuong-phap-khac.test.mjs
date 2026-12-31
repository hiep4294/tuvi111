import test from "node:test";
import assert from "node:assert/strict";
import "../lich-ngay-tot.js";
import L from "../luc-nham.js";
import M from "../ky-mon.js";
import P from "../phuong-phap-khac.js";
import K from "../kinh-dich.js";

test("cỏ thi: vét hết 4 × 4 × 4 lớp số dư cho mỗi hào", () => {
  const dem = [0,0,0,0];
  for (let i=0; i<64; i++) {
    let n = i;
    const r = P.coThi(() => { const x = (n%4 + 0.5)/4; n >>= 2; return x; });
    dem[r.tosses[0]-6]++;
    assert.equal(r.vet.length,18);
    r.vet.forEach(({trai,phai,bo,con}, j) => {
      assert.equal(trai + phai,j%3 ? r.vet[j-1].con : 49);
      assert.ok(trai > 0 && phai > 1);
      assert.ok((j%3 ? [4,8] : [5,9]).includes(bo));
      assert.equal(con, trai + phai - bo);
      assert.equal(con%4,0);
      if (j%3 === 2) assert.equal(con/4,r.tosses[Math.floor(j/3)]);
    });
    assert.deepEqual(r.chu.lines,r.tosses.map(x => x%2));
    assert.equal(K.napGiap(r,P.thoiDiem("2026-10-01T08:00")).hao.length,6);
  }
  assert.deepEqual(dem,[4,20,28,12]); // 1, 5, 7, 3 phần 16
});

test("Mai Hoa theo chữ tiếng Việt và theo vật, hướng", () => {
  assert.deepEqual(P.demChu("Đến, 123 đi!"),[2,3]);
  assert.throws(() => P.demChu("! A"));
  const r = P.maiHoa("chu","Đến đi",1);
  assert.deepEqual([r.chu.tren,r.chu.duoi,r.dong[0]],[2,3,1]);
  const v = P.maiHoa("vat",[8,1],2);
  assert.deepEqual([v.chu.tren,v.chu.duoi,v.dong[0]],[8,1,6]);
});

test("giờ Việt Nam: đổi ngày lúc 23 giờ, giao tiết theo phút thực", () => {
  assert.equal(P.bayGio(Date.parse("2026-02-16T16:00:00Z")),"2026-02-16T23:00");
  const a = P.thoiDiem("2026-02-16T22:59"), b = P.thoiDiem("2026-02-16T23:00"), c = P.thoiDiem("2026-02-17T00:00");
  assert.equal(b.lunar.day,1);
  assert.equal(a.lunar.jd+1,b.lunar.jd);
  for (const k of ["canNgay","chiNgay","hourChi","lunar"]) assert.deepEqual(b[k],c[k]);
  assert.equal(M.thoiGia(b).gio,M.thoiGia(c).gio);
  assert.equal(b.hourChi,0);
  assert.ok(b.kinhDo < c.kinhDo);
  const truoc = P.thoiDiem("2026-02-04T03:01"), sau = P.thoiDiem("2026-02-04T03:02");
  assert.equal(M.thoiGia(truoc).tiet,"Đại hàn");
  assert.equal(M.thoiGia(sau).tiet,"Lập xuân");
  assert.equal(L.nguyetTuong(truoc.kinhDo),L.nguyetTuong(sau.kinhDo));
  // Vũ thủy 2026, HKO 23:52 UTC+8 (xem tests/tiet-khi.test.mjs).
  assert.equal(L.nguyetTuong(P.thoiDiem("2026-02-18T22:51").kinhDo),0);
  assert.equal(L.nguyetTuong(P.thoiDiem("2026-02-18T22:52").kinhDo),11);
  assert.equal(L.nguyetTuong(329.999),0);
  assert.equal(L.nguyetTuong(330),11);
  assert.equal(L.nguyetTuong(0),10);
});

test("lịch sử hỗn hợp: quẻ cũ, cỏ thi, các loại bàn, giữ giờ hỏi", () => {
  let data = JSON.stringify([{ t:1,cach:"Gieo 3 đồng xu",lines:"010101",dong:[1,6],tosses:[6,7,8,7,8,9] }]);
  const kho = { getItem: () => data, setItem: (_,s) => { data = s; } };
  const luc = "2026-02-16T23:12";
  const r = P.coThi();
  K.themLichSu(kho,{...r,lap:{ k:"co", viec:"minh", luc, vet:r.vet }});
  for (const k of ["dai","ky","tieu","ba"]) {
    const lap = { k, luc, viec:"gap", so:[3,4,2] };
    K.themLichSu(kho,{ban:true, cach:k, lap});
    const x = K.moLaiLichSu(K.docLichSu(kho)[0]);
    assert.deepEqual(x.lap,lap);
    const html = P.hienBan(x.lap);
    assert.match(html,/Gặp gỡ/);
    assert.match(html,/Chỉ để tham khảo/);
    assert.doesNotMatch(html,/undefined|NaN|null/);
  }
  const ds = K.docLichSu(kho);
  assert.equal(ds.length,6);
  const co = K.moLaiLichSu(ds[4]);
  assert.deepEqual(co.tosses,r.tosses);
  assert.deepEqual(co.lap.vet,r.vet);
  assert.deepEqual(K.moLaiLichSu(ds[5]).dong,[1,6]);
});
