// Nạp ngay trước kinh-dich.js. Chỉ dùng bộ máy quẻ khi người dùng lập quẻ.
(function (root) {
  "use strict";
  if (typeof module !== "undefined" && module.exports) {
    require("./lich-ngay-tot.js");
    require("./luc-nham.js");
    require("./ky-mon.js");
    require("./kinh-dich.js");
  }
  const K = () => root.KinhDich;
  const L = root.LucNham, M = root.KyMon;
  const el = id => document.getElementById(id);
  const ten = {
    cu: "Mai Hoa và đồng xu", tieu: "Tiểu Lục Nhâm", ba: "Tiểu Lục Nhâm theo ba số",
    dai: "Đại Lục Nhâm", ky: "Kỳ Môn Độn Giáp", co: "Gieo cỏ thi",
    chu: "Mai Hoa theo chữ", vat: "Mai Hoa theo vật và hướng"
  };
  const gioiThieu = {
    cu: "Mai Hoa dùng thời điểm hoặc hai số để lập quẻ. Gieo ba đồng xu sáu lần cũng cho một quẻ. Hợp khi bạn muốn cân nhắc một việc và xem điều gì có thể thay đổi.",
    tieu: "Bấm sáu đốt ngón tay theo tháng, ngày âm và giờ. Thích hợp với việc nhỏ trong ngày như tìm đồ hay hẹn gặp. Tháng nhuận vẫn lấy số tháng ghi trên lịch.",
    ba: "Cũng bấm sáu đốt ngón tay, nhưng dùng ba số bạn nghĩ tới thay cho tháng, ngày và giờ. Có thể dùng khi muốn hỏi riêng về một cuộc hẹn hoặc chuyến đi.",
    dai: "Đối chiếu ngày với giờ để xem một việc từ lúc bắt đầu tới lúc kết thúc. Hợp khi cần sắp xếp công việc hoặc phối hợp với người khác. Theo Lục Nhâm Đại Toàn, đổi nguyệt tướng tại trung khí. Giờ Mão đến hết giờ Thân tính là ngày, từ Dậu đến hết Dần là đêm.",
    ky: "Xem tám hướng quanh mình vào giờ đã chọn, thường dùng khi đi xa hoặc gặp gỡ. Dùng thời gia chuyển bàn, tức xoay các lớp theo giờ. Theo phép chiết bổ, đổi tiết ngay khi giao tiết. Trung cung luôn gửi ở Khôn 2, sao Thiên Cầm đi cùng Thiên Nhuế.",
    co: "Đại diễn trong Hệ từ dùng 50 cọng cỏ thi. Để riêng một cọng, dùng 49 cọng cho mỗi hào. Ba lần biến thành một hào, sáu hào thành quẻ. Hợp khi muốn dành thời gian suy xét một việc.",
    chu: "Dùng một từ hoặc câu ngắn về việc đang cân nhắc. Theo quy ước tiếng Việt của trang, chỉ đếm chữ cái, bỏ khoảng trắng, dấu câu và số. Chữ có dấu tính một lần. Chia đôi, nếu lẻ để phần dài hơn ở dưới. Cộng hai số đếm với số giờ (Tý là 1) để tìm hào động. Câu nhập sẽ được lưu trong lịch sử trên máy.",
    vat: "Lấy vật vừa thấy làm quẻ trên và hướng của vật từ chỗ bạn đứng làm quẻ dưới. Dùng khi một hình ảnh khiến bạn nghĩ đến việc đang hỏi. Cộng hai số quẻ với số giờ để tìm hào động."
  };
  const viec = { tien: "Cầu tài", nguoi: "Tìm người", do: "Tìm đồ", xa: "Đi xa", gap: "Gặp gỡ", viec: "Công việc", tinh: "Tình cảm" };
  const laBan = k => ["tieu","ba","dai","ky"].includes(k);
  const dsViec = k => laBan(k) ? viec : Object.fromEntries(Object.entries(K().HOI).map(([k,v]) => [k,v[0]]));
  const vat = ["","Vật tròn, kim loại","Ao, đầm","Lửa, ánh sáng","Sấm","Gió","Nước chảy","Núi, đá","Đất, vật vuông"];
  const huong = ["","Tây Bắc","Tây","Nam","Đông","Đông Nam","Bắc","Đông Bắc","Tây Nam"];
  const bayGio = (t = Date.now()) => new Date(t + 7*3600000).toISOString().slice(0,16);

  // Đọc giờ dân sự Việt Nam bằng các trường UTC, độc lập múi giờ của máy.
  function thoiDiem(luc) {
    const lich = root.LichNgayTot, d = new Date(luc + ":00Z");
    if (!Number.isFinite(d.getTime()) || d.toISOString().slice(0,16) !== luc) throw new RangeError("Ngày giờ chưa hợp lệ.");
    const h = d.getUTCHours(), jd = lich.jdFromDate(d.getUTCDate(), d.getUTCMonth()+1, d.getUTCFullYear());
    // kinhDoMatTroi(jd) trong lịch ứng với 0 giờ đầu ngày jd + 1 tại Việt Nam.
    const kinhDo = lich.kinhDoMatTroi(jd - 1 + (h * 60 + d.getUTCMinutes()) / 1440);
    const ngay = jd + (h === 23 ? 1 : 0);
    const lunar = lich.solarToLunar(...lich.jdToDate(ngay)), c = lich.canChiDay(ngay);
    return { lunar, kinhDo, yearChi: lich.canChiYear(lunar.year).chi, canNgay: c.can, chiNgay: c.chi,
      hourChi: Math.floor((h+1)%24/2), chiThang: (Math.floor((kinhDo+45)%360/30)+2)%12 };
  }

  function demChu(s) {
    const n = (s.normalize("NFC").match(/\p{L}/gu) || []).length;
    if (n < 2) throw new RangeError("Nhập ít nhất hai chữ cái để chia thành hai phần.");
    return [Math.floor(n/2), Math.ceil(n/2)];
  }
  function maiHoa(k, duLieu, gio) {
    const [a,b] = k === "chu" ? demChu(duLieu) : duLieu;
    return { ...K().maiHoaTheoSo(a,b,gio), cach: ten[k] };
  }

  const du = n => (n - 1) % 4 + 1;
  function bien(n, x) {
    // Bốn lớp số dư đồng khả năng. Trong mỗi lớp chọn một cách chia
    // để sau khi lấy một cọng từ bó phải, cả hai bó đều còn cọng.
    const nhom = Math.floor(x * 4), dau = nhom + 1;
    const soCach = Math.floor((n - 2 - dau) / 4) + 1;
    const trai = dau + 4 * Math.floor((4*x - nhom) * soCach), phai = n - trai;
    const bo = 1 + du(trai) + du(phai - 1);
    return { trai, phai, bo, con: n - bo };
  }
  function coThi(rand = Math.random) {
    const vet = [], tosses = [];
    for (let i = 0; i < 6; i++) {
      let n = 49;
      for (let j = 0; j < 3; j++) {
        const b = bien(n,rand());
        vet.push(b);
        n = b.con;
      }
      tosses.push(n/4);
    }
    return { ...K().gieoDongXu(tosses), cach: ten.co, vet };
  }

  function hopLe(x) {
    if (!Object.hasOwn(ten,x.k) || !Object.hasOwn(dsViec(x.k),x.viec) ||
        !/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(x.luc)) return false;
    try {
      thoiDiem(x.luc);
      if (x.k === "chu") return typeof x.chu === "string" && x.chu.length <= 500 && !!demChu(x.chu);
      if (x.k === "co") return Array.isArray(x.vet) && x.vet.length === 18 &&
        x.vet.every(b => b && [b.trai,b.phai,b.bo,b.con].every(Number.isInteger));
      if (["ba","vat"].includes(x.k)) return Array.isArray(x.so) && x.so.length === (x.k === "ba" ? 3 : 2)
        && x.so.every(n => Number.isInteger(n) && n > 0 && n <= (x.k === "ba" ? 999999 : 8));
      return true;
    } catch { return false; }
  }
  function moTa(x) {
    const [ngay,gio] = x.luc.split("T");
    return `${ngay.split("-").reverse().join("/")} · ${gio} giờ Việt Nam · ${dsViec(x.k)[x.viec]}`;
  }
  function chiTiet(x,esc) {
    if (x.k === "chu") return `<p>“${esc(x.chu)}” có ${demChu(x.chu).reduce((a,b) => a+b)} chữ cái.</p>`;
    if (x.k === "vat") return `<p>${vat[x.so[0]]} ở hướng ${huong[x.so[1]]}.</p>`;
    if (x.k !== "co") return "";
    return `<details><summary>18 lần biến từ hào dưới lên</summary>
      <p>Mỗi lần chia làm hai bó. Rút một cọng bên phải rồi đếm từng bó theo nhóm bốn. Để riêng phần dư của cả hai bó cùng cọng đã rút. Nếu chia hết thì để riêng nhóm bốn cuối. Sau ba lần, chia số còn lại cho bốn.</p>
      <ol>${x.vet.map((b,i) => `<li>Hào ${1+Math.floor(i/3)} · Chia ${b.trai} và ${b.phai}, để riêng ${b.bo}, còn ${b.con}${i%3 === 2 ? " → " + b.con/4 : ""}.</li>`).join("")}</ol></details>`;
  }

  // Gợi ý thực hành của trang, không phải lời trích từ cổ thư.
  const goiY = {
    tien: ["So lại khoản thu chi thường ngày.","Hỏi lại hạn thanh toán.","Kiểm tra ngay tin báo thanh toán.","Xác nhận số tiền bằng văn bản.","Bắt đầu với một khoản nhỏ.","Chưa nên tính khoản chưa nhận vào ngân sách."],
    nguoi: ["Hỏi nơi người ấy thường đến.","Để lại cách liên lạc.","Thử gọi cho người vừa gặp họ.","Hỏi riêng, tránh truyền tin chưa rõ.","Nhờ một người quen chung.","Xác minh lại tin cuối cùng."],
    do: ["Xem chỗ vẫn thường cất.","Rà từng nơi đã dừng chân.","Kiểm tra ngay túi và xe vừa dùng.","Hỏi người ở gần, đừng vội quy lỗi.","Nhờ người khác tìm cùng.","Nhớ lại lần cuối thực sự cầm món đồ."],
    xa: ["Ưu tiên lộ trình quen.","Dành thêm giờ cho chặng nối.","Xác nhận giờ khởi hành sớm.","So lại thông tin trên vé.","Chia đường đi thành chặng ngắn.","Xác nhận điểm đến trước khi đi."],
    gap: ["Chọn nơi cả hai đều quen.","Dự phòng một giờ hẹn khác.","Gửi lời mời ngắn gọn.","Thống nhất trước điều cần trao đổi.","Hẹn một cuộc gặp ngắn.","Chờ người kia xác nhận."],
    viec: ["Giữ nhịp làm việc hiện tại.","Xác định khâu đang phải chờ.","Phản hồi việc vừa có tin.","Ghi rõ ai phụ trách phần nào.","Hoàn thành một đầu việc nhỏ.","Kiểm tra dữ kiện còn thiếu."],
    tinh: ["Dành thời gian cho nhau như thường lệ.","Để người kia có thời gian suy nghĩ.","Chia sẻ một niềm vui nhỏ.","Lắng nghe trước khi trả lời.","Thử một cử chỉ quan tâm vừa sức.","Hỏi thẳng điều còn mơ hồ một cách nhẹ nhàng."]
  };
  function hienTieu(x,p) {
    const so = x.k === "ba" ? x.so : [p.lunar.month,p.lunar.day,p.hourChi+1];
    const buoc = L.tieu(...so), i = buoc[2].den;
    const nhan = x.k === "ba" ? ["Số thứ nhất","Số thứ hai","Số thứ ba"] :
      [p.lunar.leap ? "Tháng âm nhuận" : "Tháng âm","Ngày âm","Giờ " + K().CHI[p.hourChi] + " (Tý là 1)"];
    const nghia = ["giữ ổn định","có sự chờ đợi","tin vui đến nhanh","dễ lời qua tiếng lại","thuận từng việc nhỏ","chưa rõ đầu mối"];
    return `<h3>${L.CUNG[i]} · ${nghia[i]}</h3>
      <p>${goiY[x.viec][i]}</p>
      <p>Dùng ngón cái tay trái bấm từ gốc ngón trỏ lên đầu ngón trỏ, qua đầu ngón giữa và áp út, xuống gốc áp út rồi về gốc ngón giữa.</p>
      <p>${L.CUNG.join(" → ")} → quay lại Đại An.</p>
      <p>Mỗi lượt tính đốt bắt đầu là một. Mỗi vòng đủ sáu đốt.</p>
      <ol>${buoc.map((b,j) => `<li>${nhan[j]} · Từ ${L.CUNG[b.tu]}, đếm ${b.so} lần đến <strong>${L.CUNG[b.den]}</strong>.</li>`).join("")}</ol>`;
  }

  const phep = {
    "Tặc khắc":"Chọn cặp dưới khắc trên trước, nếu không có mới xét trên khắc dưới.",
    "Tỷ dụng":"Có nhiều cặp khắc. Lấy chi trên cùng âm hoặc dương với can ngày.",
    "Thiệp hại":"So số lần gặp khắc trên đường trở về cung gốc, kể cả can gửi ở từng cung. Lấy bên gặp nhiều hơn. Nếu bằng nhau, trang ưu tiên cung gốc Mạnh rồi Trọng. Vài ngày như Giáp Tuất, Mậu Tý, Canh Tý, Nhâm Tuất, sách còn chép cách chọn theo âm dương của can ngày nên ba bước có thể khác.",
    "Dao khắc":"Không có khắc ngay trong cặp. So riêng các chi trên với can ngày.",
    "Mão tinh":"Bốn cặp khác nhau và không có khắc. Lấy mốc Dậu để tìm bước đầu.",
    "Biệt trách":"Chỉ có ba cặp khác nhau. Xét can hợp với can ngày hoặc nhóm ba chi hợp với chi ngày.",
    "Bát chuyên":"Can và chi cùng cung. Đếm ba vị trí, thuận vào ngày dương và ngược vào ngày âm.",
    "Phục ngâm":"Hai bàn trùng nhau. Xét hình, tức cặp chi gây trở ngại cho nhau. Nếu một chi tự hình, bước kế có thể chuyển sang phía còn lại hoặc chi đối diện.",
    "Phản ngâm":"Hai bàn ở thế đối nhau. Nếu không có cặp khắc thì lấy chi dịch mã, tượng trưng cho di chuyển."
  };
  const than = {
    "Huynh đệ":"người cùng vai trò", "Phụ mẫu":"giấy tờ và người hỗ trợ", "Tử tôn":"phần việc đã làm ra",
    "Thê tài":"nguồn lực đang có", "Quan quỷ":"trách nhiệm và trở ngại"
  };
  const luuY = {
    tien:"đối chiếu khoản phải thu với chứng từ", nguoi:"xác minh nơi liên lạc gần nhất", do:"lần lại các nơi đã đi qua",
    xa:"rà từng chặng đường", gap:"thống nhất giờ và địa điểm", viec:"chốt người phụ trách từng bước", tinh:"hỏi xem cả hai đang mong điều gì"
  };
  function hienDai(p,v) {
    const { CAN, CHI } = K(), tuong = L.nguyetTuong(p.kinhDo);
    const r = L.dai(p.canNgay,p.chiNgay,p.hourChi,tuong);
    const cacBuoc = r.tamTruyen.map(i => r.ban.find(o => o.thien === i));
    const rong = r.tamTruyen.some(i => r.tuanKhong.includes(i));
    const ban = [5,6,7,8,4,9,3,10,2,1,0,11].map(i => {
      const o = r.ban[i];
      return `<div${o.thien === r.tamTruyen[0] ? ' class="kd-chon"' : ""}><strong>${CHI[i]} → ${CHI[o.thien]}</strong>${o.tuong}<br>${o.than}</div>`;
    });
    return `<h3>Thiên bàn · vòng xoay theo giờ</h3>
      <p>Đặt nguyệt tướng ${CHI[tuong]} lên giờ ${CHI[p.hourChi]}. Nguyệt tướng là chi ứng với vị trí Mặt Trời, đổi mỗi 30 độ vào mốc gọi là trung khí.</p>
      <p>Đọc mỗi ô theo thứ tự đất → trời, tên thiên tướng rồi lục thân. Viền đậm đánh dấu bước đầu.</p>
      <div class="kd-ban kd-muoi-hai"><div class="kd-tam"><strong>${r.phep}</strong>Quý Nhân ${r.ngay ? "ngày" : "đêm"}<br>${CHI[r.quy]}</div>${ban.join("")}</div>
      <p>Địa bàn là 12 vị trí cố định. Thiên bàn là 12 chi xoay bên trên. Thiên tướng là 12 tên đi theo chi trời, bắt đầu ở Quý Nhân. Lục thân chỉ quan hệ giữa ngũ hành của chi trời và can ngày.</p>
      <details><summary>Cách đặt Quý Nhân và đọc lục thân</summary>
        <p>Theo thứ tự ngày / đêm, can Giáp, Mậu, Canh dùng Sửu / Mùi. Ất, Kỷ dùng Tý / Thân. Bính, Đinh dùng Hợi / Dậu. Tân dùng Ngọ / Dần. Nhâm, Quý dùng Tỵ / Mão.</p>
        <p>Nhìn xuống địa bàn dưới Quý Nhân. Từ Hợi đến Thìn xếp thuận, từ Tỵ đến Tuất xếp ngược.</p>
        <p>Lấy can ngày làm mình. Cùng hành là Huynh đệ. Bên sinh mình là Phụ mẫu, bên mình sinh là Tử tôn. Bên khắc mình là Quan quỷ, bên mình khắc là Thê tài. Sinh là hỗ trợ, khắc là kiềm chế.</p>
      </details>
      <p>Tuần không gồm ${r.tuanKhong.map(i => CHI[i]).join(" và ")}. Hai chi này vắng trong nhóm mười ngày hiện tại.</p>
      <h3>Tứ khóa · bốn cặp dưới và trên</h3>
      <p>Hai cặp đầu từ can ngày ${CAN[p.canNgay]} gửi ở ${CHI[r.khoa[0].duoi]}. Hai cặp sau từ chi ngày ${CHI[p.chiNgay]}. Lấy phần trên của cặp trước làm gốc cho cặp tiếp theo trong mỗi nhóm.</p>
      <ol>${r.khoa.map((o,i) => `<li>${i ? CHI[o.duoi] : CAN[p.canNgay]} → ${CHI[o.tren]}</li>`).join("")}</ol>
      <h3>Tam truyền · ba bước theo phép ${r.phep}</h3>
      <p>${phep[r.phep]} Khắc là quan hệ một hành kiềm chế hành kia.</p>
      <ol>${cacBuoc.map((o,i) => `<li>${["Khởi đầu","Diễn biến","Kết thúc"][i]} · ${CHI[o.thien]} · ${o.tuong} · ${o.than} (${than[o.than]})</li>`).join("")}</ol>
      <p><strong>${viec[v]}.</strong> Bước đầu gợi bạn xem lại ${than[cacBuoc[0].than]}. Có thể bắt đầu bằng cách ${luuY[v]}. ${rong ? "Có bước rơi vào tuần không, nên kiểm tra phần còn thiếu trước khi quyết định." : "Đến cuối, hãy chú ý đến " + than[cacBuoc[2].than] + "."}</p>`;
  }

  function hienKy(p,v) {
    const r = M.thoiGia(p), { CAN, CHI } = K();
    const canChi = (a,b) => CAN[a%10] + " " + CHI[b%12];
    const tim = cua => r.ban.find(o => o.cua === cua).huong;
    const cua = { tien:"Sinh", viec:"Khai", gap:"Hưu", tinh:"Hưu", xa:"Khai" }[v];
    const thuan = (cua ? [cua] : ["Khai","Hưu","Sinh"]).map(c => tim(c) + " (" + c + ")").join(", ");
    const oBan = [4,9,2,3,5,7,8,1,6].map(i => {
      const o = r.ban[i-1];
      if (i === 5) return `<div><strong>Giữa · 5</strong>${CAN[o.dia]}<br>Gửi Khôn 2</div>`;
      return `<div${i === r.su ? ' class="kd-chon"' : ""}><strong>${o.huong} · ${i}</strong>${o.than}<br>${o.sao.join(" + ")}<br><strong>Cửa ${o.cua}</strong>${o.thien.map(j => CAN[j]).join(" + ")} / ${CAN[o.dia]}</div>`;
    });
    return `<h3>${r.tiet} · ${["Thượng","Trung","Hạ"][r.nguyen]} nguyên · ${r.cuc > 0 ? "Dương" : "Âm"} độn ${Math.abs(r.cuc)} cục</h3>
      <p>Ba nhóm ngày thượng, trung, hạ gọi là tam nguyên. Phù đầu ${canChi(p.canNgay-p.canNgay%5,r.phuDau)} là ngày mở nhóm năm ngày đang xét. Cục là ô bắt đầu xếp can, dương đi thuận và âm đi ngược.</p>
      <p>Giờ ${canChi(r.gio,r.gio)}. Trực phù là sao dẫn đầu <strong>${r.trucPhu}</strong> ở ô ${r.phu}. Trực sử là cửa dẫn đầu <strong>${r.trucSu}</strong> ở ô ${r.su} có viền đậm.</p>
      <p>Nam ở trên. Đọc từ trên xuống theo hướng, thần, sao, cửa rồi can trời / can đất.</p>
      <div class="kd-ban">${oBan.join("")}</div>
      <p>Địa bàn là lớp can nền. Thiên bàn là lớp can chuyển theo chín sao. Tám thần là các tên tượng trưng đi theo sao dẫn đầu. Tám cửa ứng với hoạt động ở từng hướng.</p>
      <p>Không vong là hai chi vắng trong nhóm mười giờ đôi này, gồm ${r.khong.map(i => CHI[i]).join(" và ")}. Dịch mã là dấu hiệu di chuyển, ở chi ${CHI[r.ma]}.</p>
      <p><strong>${viec[v]} · Hướng thuận</strong> ${thuan}. <strong>Hướng nên tránh</strong> ${tim("Tử")} (Tử), ${tim("Kinh")} (Kinh) và ${tim("Thương")} (Thương).</p>
      <p>Gợi ý chỉ xét cửa. Khai gợi mở đường, Hưu gợi sự hòa hoãn, Sinh gợi thêm nguồn lực. ${cua ? "" : "Khi tìm kiếm, trang liệt kê cả ba cửa thuận. "}Tử, Kinh và Thương gợi sự bế tắc, xáo trộn và va chạm. Trước hết, hãy ${luuY[v]}.</p>`;
  }
  function hienBan(x) {
    const p = thoiDiem(x.luc), {CAN,CHI} = K();
    return `<section class="card lich-block"><h2>${ten[x.k]}</h2>
      <p>${moTa(x)} · Ngày ${CAN[p.canNgay]} ${CHI[p.chiNgay]}, giờ ${CHI[p.hourChi]}</p>
      ${x.k === "ky" ? hienKy(p,x.viec) : x.k === "dai" ? hienDai(p,x.viec) : hienTieu(x,p)}
      <p class="lich-note">Chỉ để tham khảo.</p></section>`;
  }

  const tuyChon = ds => Object.entries(ds).map(([k,v]) => `<option value="${k}">${v}</option>`).join("");
  function doiCach() {
    const k = el("kdCach").value, hoi = el("kdViec"), truoc = hoi.value;
    const ds = dsViec(k);
    hoi.innerHTML = tuyChon(ds);
    if (Object.hasOwn(ds,truoc)) hoi.value = truoc;
    el("kdCu").hidden = k !== "cu";
    el("kdLap").hidden = k === "cu";
    el("kdLap").textContent = laBan(k) ? "Lập bàn" : k === "co" ? "Gieo cỏ thi" : "Lập quẻ";
    el("kdGioiThieu").textContent = gioiThieu[k];
    const chon = (id,label,ds) => `<label>${label}<select id="${id}">${ds.map((s,i) => i ?
      `<option value="${i}">${s} · ${K().QUAI[i].ten} (${i})</option>` : "").join("")}</select></label>`;
    let html = "";
    if (k === "ba") html = [1,2,3].map(i => `<label>Số thứ ${i}<input id="kdSo${i}" type="number" inputmode="numeric" min="1" max="999999" required></label>`).join("");
    if (k === "vat") html = chon("kdSo1","Vật nhìn thấy",vat) + chon("kdSo2","Hướng của vật",huong);
    if (k === "chu") html = '<label>Chữ hoặc câu (ít nhất hai chữ cái)<input id="kdChu" maxlength="500" required></label>';
    el("kdThem").innerHTML = html;
    el("kdChu")?.addEventListener("input", e => e.target.setCustomValidity(""));
    el("kdResult").innerHTML = "";
  }
  let tuChon = false;
  function khoiPhuc(x) {
    el("kdCach").value = x?.k || "cu";
    doiCach();
    if (!x) {
      tuChon = false;
      el("kdLuc").value = bayGio();
      return;
    }
    tuChon = true;
    el("kdLuc").value = x.luc;
    el("kdViec").value = x.viec;
    if (x.k === "chu") el("kdChu").value = x.chu;
    if (x.k === "ba" || x.k === "vat") x.so.forEach((n,i) => { el("kdSo"+(i+1)).value = n; });
  }
  function init(lapQue) {
    const luc = el("kdLuc"), form = el("kdPhuongPhap");
    function hienTai() { tuChon = false; luc.value = bayGio(); }
    hienTai();
    doiCach();
    luc.addEventListener("input", () => { tuChon = true; });
    el("kdCach").addEventListener("change", doiCach);
    el("kdNay").addEventListener("click", hienTai);
    function lap(taoQue) {
      if (!tuChon) hienTai();
      if (!form.reportValidity()) return;
      const k = el("kdCach").value, x = { k, luc:luc.value, viec:el("kdViec").value };
      const p = thoiDiem(x.luc);
      if (k === "ba" || k === "vat") x.so = (k === "ba" ? [1,2,3] : [1,2]).map(i => Number(el("kdSo"+i).value));
      if (k === "chu") {
        x.chu = el("kdChu").value;
        try { demChu(x.chu); } catch (e) {
          el("kdChu").setCustomValidity(e.message);
          form.reportValidity();
          return;
        }
      }
      let r;
      if (k === "cu") r = taoQue(p);
      else if (k === "co") { r = coThi(); x.vet = r.vet; }
      else if (laBan(k)) r = { ban:true, cach:ten[k] };
      else r = maiHoa(k,x.chu ?? x.so,p.hourChi);
      lapQue({ ...r, lap:x });
    }
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (el("kdCach").value !== "cu") lap();
    });
    return lap;
  }
  const api = { thoiDiem, bayGio, demChu, maiHoa, bien, coThi, init, hopLe, moTa, chiTiet, hienBan, khoiPhuc };
  root.PhuongPhap = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
