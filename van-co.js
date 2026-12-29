/* Văn cúng cổ. Phần lời lấy từ các tệp văn bản Wikisource được cung cấp. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.VanCo = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";

  const NGUON = {
    giaLe: { ten: "Gia lễ giản yếu, Văn tế và văn khấn (Dương Bá Trạc)", url: encodeURI("https://vi.wikisource.org/wiki/Gia_lễ_giản_yếu/Văn_tế_và_văn_khấn") },
    lamLe: { ten: "Gia lễ giản yếu, Làm lễ (Dương Bá Trạc)", url: encodeURI("https://vi.wikisource.org/wiki/Gia_lễ_giản_yếu/Làm_lễ") },
    vanTe: { ten: "Văn tế thập loại chúng sinh (Nguyễn Du), bản Văn tế cổ và kim, Nxb Văn hóa, 1960", url: encodeURI("https://vi.wikisource.org/wiki/Văn_tế_thập_loại_chúng_sinh") },
  };
  const XAC_MINH = "Chưa xác minh: chép từ bản Wikisource, chưa so với bản in.";
  const NHAN_VI_TANG = "Sau «nhân vì», nêu lễ đang làm, như nhập quan, thành phục, an táng, lễ ngu (ba ngày), trăm ngày, giỗ đầu, giỗ hết hoặc trừ phục. Với lễ ngu, nói việc an táng đã xong và nay an vị.";
  const NHAN_VI_TIET = "Sau «nhân vì», nêu tiết đang cúng, như Tết Nguyên đán, Thanh minh hoặc tiết cơm mới.";

  // Các khối lời được trích từ tệp nguồn; khoảng cách giữa các khối là dòng trống.
  const LOI = {
    "tang-ong-ba-cha-me": `Ngày…… tháng…… năm…… tôi tên…… vâng lời…… cùng cả nhà lớn nhỏ cúi xin dâng hương hoa dầu rượu kính cáo trước linh vị…… rằng: nhân vì……

Trộm nghĩ: đức cả sinh thành, công tây hóa-dục, một phút bể dâu trăm năm sương móc. Tưởng nhớ âm dung, ngậm ngùi thương khóc, lễ điện ba tuần, ruột sầu chín khúc.

kính cáo.`,
    "tang-nguoi-than": `Ngày…… tháng…… năm…… tôi tên…… cúi dâng hương hoa dầu rượu kính cáo trước linh vị…… rằng: nhân vì……

Trộm nghĩ: di luân nghĩa trọng, cốt nhục tình thâm; vô thường một phút, cách biệt muôn năm. Kính dâng điện lễ, khôn xiết thương tâm.

Kính cáo`,
    "ngay-gio": `Ngày…… tháng…… năm…… tôi tên…… cùng cả nhà lớn nhỏ cúi dâng hương hoa dầu rượu kính cáo trước thần-vị…… rằng: nhân vì……

Trộm nghĩ: đời nay ăn quả, người trước giồng cây. Công ơn để bụng, kỵ-nhật nhớ ngày. Kính dâng lễ mọn, xin chứng lòng ngay.

Kính cáo`,
    "ngay-tiet-le": `Ngày…… tháng…… năm hậu-tự tên…… cùng cả nhà lớn nhỏ cúi dâng hương hoa dầu rượu kính cáo trước thần vị các đấng cao tằng tổ khảo tỉ rằng: nhân vì……

Trộm nghĩ........`,
    "thanh-than-tho-o-nha": `Ngày…… tháng…… năm…… tín-chủ tên…… cùng cả nhà lớn nhỏ cúi dâng hương hoa dầu rượu kính cáo trước thần vị……

Rằng; nhân vì

Trộm nghĩ: cao dày đức cả, phù hộ ơn thâm; nhớ ngày tiết lệ, dâng cúng thành tâm.

Kính cáo`,
    "van-te-thap-loai-chung-sinh": `Tiết tháng Bảy mưa dầm sùi sụt,
Toát hơi may lạnh buốt xương khô,
Não người thay buổi chiều thu,
Ngàn lau nhuốm bạc, lá ngô rụng vàng.

Đường bạch dương bóng chiều man mác,
Ngọn đường lê lác đác sương sa,
Lòng nào là chẳng thiết tha,
Cõi dương còn thế nữa là cõi âm.

Trong trường dạ tối tăm trời đất,
Có khôn thiêng phảng phất u minh,
Thương thay thập loại chúng sinh,
Hồn đơn phách chiếc lênh đênh quê người.

Hương khói đã không nơi nương tựa,
Hồn mồ côi lần lữa đêm đen,
Còn chi ai quí ai hèn,
Còn chi mà nói ai hiền ai ngu?

Tiết đầu thu lập đàn giải thoát
Nước tĩnh bình rưới hạt dương chi
Muôn nhờ đức Phật từ bi,
Giải oan, cứu khổ, hồn về tây phương.

Cũng có kẻ tính đường kiêu hãnh,
Chí những lăm cướp gánh non sông,
Nói chi những buổi tranh hùng
Tưởng khi thế khuất vận cùng mà đau.

Bỗng phút đâu mưa sa ngói lở
Khôn đem mình làm đứa sất phu,
Lớn sang giàu nặng oán thù,
Máu tươi lai láng, xương khô rã rời.

Đoàn vô tự lạc loài nheo nhóc,
Quỷ không đầu than khóc đêm mưa
Cho hay thành bại là cơ
Mà cô hồn biết bao giờ cho tan!

Cũng có kẻ màn lan trướng huệ,
Những cậy mình cung quế Hằng Nga,
Một phen thay đổi sơn hà,
Mảnh thân chiếc lá biết là về đâu?

Trên lầu cao dưới cầu nước chảy
Phận đã đành trâm gãy bình rơi,
Khi sao đông đúc vui cười,
Mà khi nhắm mắt không người nhặt xương.

Đau đớn nhẽ không hương không khói,
Luống ngẩn ngơ dòng suối rừng sim.
Thương thay chân yếu tay mềm
Càng năm càng héo, một đêm một rầu.

Kìa những kẻ mũ cao áo rộng,
Ngọn bút son thác sống ở tay,
Kinh luân găm một túi đầy,
Đã đêm Quản Cát lại ngày Y Chu.

Thịnh mãn lắm oán thù càng lắm,
Trăm loài ma mồ nấm chung quanh,
Nghìn vàng khôn đổi được mình
Lầu ca, viện hát, tan tành còn đâu?

Kẻ thân thích vắng sau vắng trước
Biết lấy ai bát nước nén nhang?
Cô hồn thất thểu dọc ngang,
Nặng oan khôn nhẽ tìm đường hóa sinh.

Kìa những kẻ bài binh bố trận
Đem mình vào cướp ấn nguyên nhung.
Gió mưa sấm sét đùng đùng,
Dãi thây trăm họ nên công một người.

Khi thất thế tên rơi đạn lạc,
Bãi sa trường thịt nát máu rơi,
Bơ vơ góc bể chân trời,
Nắm xương vô chủ biết vùi nơi nao?

Trời thăm thẳm mưa gào gió thét,
Khí âm huyền mờ mịt trước sau,
Ngàn mây nội cỏ rầu rầu,
Nào đâu điếu tế, nào đâu chưng thường?

Cũng có kẻ tính đường trí phú,
Mình làm mình nhịn ngủ kém ăn,
Ruột rà không kẻ chí thân
Dẫu làm nên để dành phần cho ai?

Khi nằm xuống không người nhắn nhủ,
Của phù du dẫu có như không,
Sống thời tiền chảy bạc ròng,
Thác không đem được một đồng nào đi.

Khóc ma mướn, thương gì hàng xóm
Hòm gỗ đa bó đóm đưa đêm
Ngẩn ngơ trong quảng đồng chiêm,
Nén hương giọt nước, biết tìm vào đâu?

Cũng có kẻ rắp cầu chữ quý
Dấn mình vào thành thị lân la,
Mấy thu lìa cửa lìa nhà,
Văn chương đã chắc đâu mà trí thân?

Dọc hàng quán phải tuần mưa nắng,
Vợ con nào nuôi nấng khem kiêng,
Vội vàng liệm sấp chôn nghiêng,
Anh em thiên hạ láng giềng người dưng.

Bóng phần tử xa chừng hương khúc
Bãi tha ma kẻ dọc người ngang,
Cô hồn nhờ gửi tha phương,
Gió trăng hiu hắt, lửa hương lạnh lùng.

Cũng có kẻ vào sông ra bể,
Cánh buồm mây chạy xế gió đông
Gặp cơn giông tố giữa dòng,
Đem thân vùi rấp vào lòng kình nghê.

Cũng có kẻ đi về buôn bán,
Đòn gánh tre chín dạn hai vai,
Gặp cơn mưa nắng giữa trời,
Hồn đường phách sá lạc loài nơi nao?

Cũng có kẻ mắc vào khóa lính,
Bỏ cửa nhà đi gánh việc quan,
Nước khe cơm ống gian nan,
Dãi dầu nghìn dặm lầm than một đời.

Buổi chiến trận mạng người như rác,
Phận đã đành đạn lạc tên rơi.
Lập lòe ngọn lửa ma trơi,
Tiếng oan văng vẳng tối trời càng thương.

Cũng có kẻ nhỡ nhàng một kiếp,
Liều tuổi xanh buôn nguyệt bán hoa,
Ngẩn ngơ khi trở về già,
Đâu chồng con tá biết là cậy ai?

Sống đã chịu một đời phiền não
Thác lại nhờ hớp cháo lá đa,
Đau đớn thay phận đàn bà,
Kiếp sinh ra thế biết là tại đâu?

Cũng có kẻ nằm cầu gối đất,
Dõi tháng ngày hành khất ngược xuôi,
Thương thay cũng một kiếp người,
Sống nhờ hàng xứ, chết vùi đường quan!

Cũng có kẻ mắc oan tù rạc
Gửi mình vào chiếu rách một manh.
Nắm xương chôn rấp góc thành,
Kiếp nào cởi được oan tình ấy đi?

Kìa những đứa tiểu nhi tấm bé,
Lỗi giờ sinh lìa mẹ lìa cha.
Lấy ai bồng bế vào ra,
U ơ tiếng khóc thiết tha nỗi lòng.

Kìa những kẻ chìm sông lạc suối,
Cũng có người sẩy cối sa cây,
Có người leo giếng đứt dây,
Người trôi nước lũ kẻ lây lửa thành.

Người thì mắc sơn tinh thủy quái
Người thì sa nanh sói ngà voi,
Có người hay đẻ không nuôi,
Có người sa sẩy, có người khốn thương.

Gặp phải lúc đi đường lỡ bước
Cầu Nại Hà kẻ trước người sau
Mỗi người một nghiệp khác nhau
Hồn xiêu phách tán biết đâu bây giờ?

Hoặc là ẩn ngang bờ dọc bụi,
Hoặc là nương ngọn suối chân mây,
Hoặc là bụi cỏ bóng cây,
Hoặc nơi quán nọ cầu này bơ vơ.

Hoặc là nương thần từ, Phật tự
Hoặc là nơi đầu chợ cuối sông
Hoặc là trong quãng đồng không,
Hoặc nơi gò đống, hoặc vùng lau tre.

Sống đã chịu nhiều bề thảm thiết,
Gan héo khô dạ rét căm căm,
Dãi dầu trong mấy mươi năm,
Thở than dưới đất, ăn nằm trên sương.

Nghe gà gáy tìm đường lánh ẩn,
Lặn mặt trời lẩn thẩn tìm ra,
Lôi thôi bồng trẻ dắt già,
Có khôn thiêng nhẽ lại mà nghe kinh.

Nhờ phép Phật siêu sinh tịnh độ,
Phóng hào quang cứu khổ độ u,
Rắp hòa tứ hải quần chu,
Não phiền rũ sạch, oán thù rửa không.

Nhờ đức Phật thần thông quảng đại,
Chuyển pháp luân tam giới thập phương,
Nhơn nhơn Tiêu Diện đại vương,
Linh kỳ một lá dẫn đường chúng sinh.

Nhờ phép Phật uy linh dũng mãnh,
Trong giấc mê khua tỉnh chiêm bao,
Mười loài là những loài nào?
Gái trai già trẻ đều vào nghe kinh.

Kiếp phù sinh như hình bào ảnh,
Có chữ rằng: "Vạn cảnh giai không"
Ai ơi lấy Phật làm lòng,
Tự nhiên siêu thoát khỏi trong luân hồi.

Đàn chẩn tế vâng lời Phật giáo,
Của có chi bát cháo nén nhang,
Gọi là manh áo thoi vàng,
Giúp cho làm của ăn đường thăng thiên.

Ai đến đây dưới trên ngồi lại,
Của làm duyên chớ ngại bao nhiêu.
Phép thiêng biến ít thành nhiều,
Trên nhờ Tôn Giả chia đều chúng sình.

Phật hữu tình từ bi phổ độ
Chớ ngại rằng có có không không.
Nam mô Phật, nam mô Pháp, nam mô Tăng
Độ cho nhất thiết siêu thăng thượng đài.`,
  };

  const BAI = [
    {
      id: "tang-ong-ba-cha-me",
      ten: "Văn tế (hoặc khấn) ông bà cha mẹ khi làm lễ tang",
      cachDung: [
        "Cha đã mất thì cháu đứng chủ tang ông bà và xưng thừa trọng tôn. Tang cha mẹ, xưng cô ai tử nếu cả hai đã mất, ai tử nếu mẹ mất mà cha còn, cô tử nếu cha mất mà mẹ còn.",
        "Tang ông, nếu cha đã mất mà bà và mẹ còn thì nói vâng lời bà và mẹ. Tang mẹ thì vâng lời cha nếu cha còn, tang cha thì vâng lời mẹ nếu mẹ còn. Bỏ phần này nếu trong nhà không còn bậc trên.",
        "Gọi người mất là cố tổ phụ (ông), cố tổ mẫu (bà), cố phụ (cha) hoặc cố mẫu (mẹ), rồi đọc tên, tên tự và hiệu nếu có.",
        NHAN_VI_TANG,
      ],
      nghia: "Con cháu nhớ ơn sinh thành, nuôi dưỡng và thương nhớ dáng vẻ, tiếng nói của người đã khuất. Trong ba tuần dâng lễ, lòng vẫn quặn đau.",
    },
    {
      id: "tang-nguoi-than",
      ten: "Văn tế (hoặc khấn) chú, bác, cô, dì, cậu, anh, em (không có con đến mình phải chủ tang) khi làm lễ táng",
      cachDung: [
        "Dùng khi người mất không có con và mình đứng chủ tang. Xưng điệt với bác hoặc chú, biểu điệt với cô, di tử với dì, sanh với cậu, em với anh và anh với em.",
        "Gọi bác trai, bác gái, chú, thím, cô, dì, cậu lần lượt là cố bá phụ, cố bá mẫu, cố thúc phụ, cố thúc mẫu, cố cô mẫu, cố di mẫu, cố cữu phụ.",
        "Gọi anh, chị dâu, chị ruột, em gái, em trai, em dâu lần lượt là cố huynh, cố tẩu, cố tỉ, cố muội, cố đệ, cố đệ phụ.",
        NHAN_VI_TANG,
      ],
      nghia: "Người nhà vốn nặng tình, vậy mà cái chết đến trong chốc lát, khiến đôi bên xa cách mãi. Người sống dâng lễ với nỗi đau khó kể hết.",
      diBan: "Chú thích trên Wikisource ghi «ố thúc mẫu» ở chỗ gọi người thím. Phần cách dùng ghi «cố thúc mẫu» theo cách gọi của các mục liền kề.",
    },
    {
      id: "ngay-gio",
      ten: "Văn tế (hoặc khấn) ngày dỗ",
      cachDung: [
        "Giỗ ông bà hoặc bậc trên nữa thì xưng tự tôn. Giỗ cha mẹ thì xưng tự tử.",
        "Trước thần vị, gọi cụ ông là hiển tằng tổ, cụ bà là tằng tổ tỉ, ông là hiển tổ, bà là tổ tỉ, cha là hiển khảo, mẹ là hiển tỉ. Với cụ bà, bà và mẹ, sách thêm đích, kế hoặc thứ trước danh xưng tùy vai vế.",
        "Sau «nhân vì», nói ngày mai đến giỗ nếu cúng trước một ngày, hoặc hôm nay là ngày giỗ nếu cúng đúng ngày.",
      ],
      nghia: "Con cháu hôm nay được hưởng thành quả do người trước gây dựng. Đến ngày giỗ, con cháu dâng lễ mọn để nhớ ơn và bày tỏ lòng thành.",
    },
    {
      id: "ngay-tiet-le",
      ten: "Văn tế (hoặc khấn) ngày tiết lệ",
      cachDung: [
        "Xưng hậu tự và kính cáo trước thần vị các bậc tổ tiên.",
        NHAN_VI_TIET,
        "Tại dòng «Trộm nghĩ........», ghép phần từ «Trộm nghĩ» đến hết bài ngày giỗ. Đổi «kỵ-nhật» trong lời bài giỗ thành «tiết lệ».",
      ],
      nghia: "Với đoạn ghép từ bài ngày giỗ, lời khấn nhắc con cháu nhớ công ơn tổ tiên và dâng lễ bằng lòng thành vào dịp tiết lệ.",
    },
    {
      id: "thanh-than-tho-o-nha",
      ten: "Văn tế (hoặc khấn) các vị thánh thần thờ ở nhà mình",
      cachDung: [
        "Xưng tín chủ và đọc danh hiệu của vị thánh thần được cúng.",
        NHAN_VI_TIET,
      ],
      nghia: "Gia đình nhớ ơn che chở của các vị thánh thần và thành tâm dâng lễ vào dịp tiết lệ.",
    },
    {
      id: "trinh-tu-lam-le",
      ten: "Trình tự làm lễ",
      nguon: NGUON.lamLe.url,
      cachDung: ["Dùng để tra trình tự tế hoặc cúng tại nhà vào ngày giỗ, ngày Tết theo Gia lễ giản yếu."],
      buoc: [
        "Nếu thu xếp được, con cháu họp ở nhà người trưởng. Nếu ở xa, mỗi nhà có thể lập chỗ thờ và làm lễ tại nơi mình ở.",
        "Dọn sạch chỗ trang trọng giữa nhà, bày đèn nến, hương, hoa, dầu và rượu. Sách gọi nước lã là «rượu trời». Cỗ bàn tùy điều kiện.",
        "Thắp nến, thắp hương rồi lạy bốn lạy để nghênh thần. Dâng rượu, cúi đầu vái, sau đó quỳ đọc văn tế hoặc khấn.",
        "Đọc xong thì vái, đứng dậy và lạy bốn lạy tạ thần. Với lễ tế, đốt văn tế theo lời xướng rồi kết lễ.",
        "Khi tế, chủ tế đứng trước và người bồi tế đứng theo thứ tự, cùng hành lễ. Cử trước người xướng, người tán lễ và người lo hương nến, dâng rượu, đọc và đốt văn tế.",
        "Khi cúng, chủ lễ tự làm các bước và khấn trước. Những người trong nhà lần lượt vào lạy bốn lạy.",
      ],
    },
    {
      id: "van-te-thap-loai-chung-sinh",
      ten: "Văn tế thập loại chúng sinh",
      nguon: NGUON.vanTe.url,
      cachDung: ["Bài thường được đọc trong lễ cúng cô hồn, nhất là dịp Rằm tháng Bảy."],
      diBan: "Bản Wikisource ghi «quảng đồng chiêm» (câu 79) và «chúng sình» (câu 180). Giữ nguyên cả hai chỗ vì chưa đối chiếu bản in.",
    },
  ].map((b) => ({ nguon: NGUON.giaLe.url, loi: LOI[b.id], ...b, xacMinh: XAC_MINH }));
  // Văn tế, kinh và lời sách gia lễ nằm ở van-te-co.js (nạp trước tệp này).
  const THEM = root.VAN_TE_CO || (typeof require === "function" ? require("./van-te-co.js") : []);
  for (const b of THEM) BAI.push({ ...b, xacMinh: XAC_MINH });

  function tim(id) { return BAI.find((b) => b.id === id) || null; }
  function vanBan(b) { return b.buoc ? b.buoc.map((s, i) => `${i + 1}. ${s}`).join("\n") : b.loi; }

  function esc(s) {
    const kyTu = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(s).replace(/[&<>"']/g, (c) => kyTu[c]);
  }
  function muc(ds) { return ds.map((s) => `<li>${esc(s)}</li>`).join(""); }
  function html(b) {
    const loi = b.buoc ? `<ol>${muc(b.buoc)}</ol>` : b.loi.split("\n\n")
      .map((kho) => `<p class="hv-loi">${kho.split("\n").map(esc).join("<br>")}</p>`).join("");
    const nghia = b.nghia ? `<h4>Giải nghĩa</h4><p>${esc(b.nghia)}</p>` : "";
    const diBan = b.diBan ? `<p class="lich-note">${esc(b.diBan)}</p>` : "";
    const ng = Object.values(NGUON).find((n) => n.url === b.nguon);
    const tenNguon = ng ? ng.ten : b.tenNguon;
    const nguon = tenNguon ? `<p class="lich-note"><a href="${esc(b.nguon)}">${esc(tenNguon)}</a></p>` : "";
    const chuThich = b.chuThich ? `<details class="lich-block"><summary>Chú thích từ khó (${b.chuThich.length})</summary><ul>${muc(b.chuThich)}</ul></details>` : "";
    return `<h3>${esc(b.ten)}</h3>${loi}${chuThich}${nghia}<h4>Cách dùng</h4><ul>${muc(b.cachDung)}</ul>${diBan}${nguon}<p class="xac-minh chua">${esc(b.xacMinh)}</p>`;
  }

  function ganGiaoDien() {
    const chon = document.getElementById("vcBai");
    const box = document.getElementById("vcVanBan");
    const chep = document.getElementById("vcChep");
    const tb = document.getElementById("vcThongBao");
    if (!chon || !box || !chep || !tb || chon.dataset.da) return;
    chon.dataset.da = "1";
    for (const b of BAI) {
      const opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = b.ten;
      chon.appendChild(opt);
    }
    const ve = () => {
      const b = tim(chon.value);
      box.innerHTML = b ? html(b) : "";
      tb.textContent = "";
    };
    chon.addEventListener("change", ve);
    chep.addEventListener("click", async () => {
      const b = tim(chon.value);
      if (!b) return;
      const clipboard = root.navigator?.clipboard;
      const loi = "Hãy chọn lời văn rồi sao chép.";
      if (!clipboard?.writeText) {
        tb.textContent = loi;
        return;
      }
      try {
        await clipboard.writeText(`${b.ten}\n\n${vanBan(b)}`);
        if (chon.value === b.id) tb.textContent = "Đã sao chép.";
      } catch {
        if (chon.value === b.id) tb.textContent = loi;
      }
    });
    ve();
  }
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ganGiaoDien);
    else ganGiaoDien();
  }
  return { BAI, NGUON, tim, vanBan, html };
});
