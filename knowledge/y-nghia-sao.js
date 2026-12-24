/* Ý nghĩa của mọi sao mà bộ máy an lên lá số, viết bằng lời thường để tra cứu nhanh.
 * Đây là phần tóm tắt cách hiểu phổ biến trong sách Tử Vi Việt Nam, để tham khảo; không phải lời phán chắc chắn.
 * Sao lưu theo năm (tên bắt đầu bằng "L.") dùng nghĩa của sao gốc và chỉ xét trong năm đó.
 * Tệp này chỉ để hiển thị, không tham gia an sao. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";

  const NHOM = {
    chinh: { ten: "Chính tinh", y: "14 sao chính, nói nét lớn của mỗi cung." },
    hoa: { ten: "Tứ Hóa", y: "Bốn sao biến đổi, bám theo một sao khác và làm rõ việc của sao đó." },
    tro: { ten: "Sao trợ giúp", y: "Nói về người giúp đỡ, sự nâng đỡ." },
    hoc: { ten: "Sao học hành, giấy tờ", y: "Nói về chữ nghĩa, thi cử, văn bản." },
    quy: { ten: "Sao danh vị", y: "Nói về vị trí, tiếng tăm, nhà cửa đẹp." },
    tai: { ten: "Sao tiền bạc", y: "Nói về lộc, của để dành, sự đi lại kiếm tiền." },
    phuc: { ten: "Sao phúc, hóa giải", y: "Làm nhẹ bớt điều xấu, chỉ lòng tốt và sự che chở." },
    tinh: { ten: "Sao tình cảm, tin vui", y: "Nói về duyên, cưới hỏi, niềm vui." },
    sat: { ten: "Sao thử thách mạnh", y: "Va chạm, gián đoạn, việc đến nhanh; đắc địa thì thành nghị lực." },
    bai: { ten: "Sao hao, trở ngại", y: "Tốn kém, buồn lo, chậm trễ, thường ở mức nhỏ hơn nhóm thử thách mạnh." },
    ts: { ten: "Vòng Tràng Sinh", y: "12 giai đoạn từ lúc sinh ra, lớn lên tới lúc nghỉ, cho biết sức của cung." },
  };

  // Chính tinh: [tên, biệt danh, hành, nghĩa chính, khi sáng (miếu, vượng, đắc), khi tối (hãm), hợp việc, điểm cần xem]
  const CHINH = [
    ["Tử vi", "Sao vua", "Thổ", "Đứng đầu các sao, chỉ khả năng làm chủ, gánh vác và được người khác nể.", "Có chí lớn, điềm đạm, giữ được vai trò dẫn dắt; gặp khó thường có người đỡ.", "Có chí nhưng thiếu người giúp, dễ cô độc hoặc quá trọng thể diện.", "quản lý, hành chính, tự đứng ra tổ chức công việc", "Cần có Tả phù, Hữu bật, Thiên khôi, Thiên việt đi cùng mới mạnh; thiếu thì như vua không có người giúp việc."],
    ["Thiên cơ", "Sao mưu trí", "Mộc", "Đầu óc tính toán, khéo tay, thích tìm cách mới.", "Nhanh trí, giỏi lập kế hoạch, làm tốt việc kỹ thuật hoặc phân tích.", "Nghĩ nhiều, hay đổi ý, lo xa mà khó làm trọn một việc.", "kỹ thuật, kế hoạch, tư vấn, dạy học, nghề cần khéo tay", "Gặp Hóa kỵ hoặc sao thử thách thì hay lo nghĩ; nên viết kế hoạch ra giấy và chốt thời hạn."],
    ["Thái Dương", "Mặt trời", "Hỏa", "Sự rộng rãi, thẳng thắn, tiếng tăm; cũng chỉ cha, chồng.", "Nhiệt tình, hào phóng, có tiếng, hợp việc trước công chúng.", "Cho đi nhiều mà ít được ghi nhận, dễ mệt mỏi.", "giáo dục, truyền thông, công vụ, y tế, việc phục vụ cộng đồng", "Sáng ở các cung Dần tới Ngọ, yếu dần từ Thân tới Tý. Người sinh ban ngày hợp sao này hơn."],
    ["Vũ khúc", "Sao tiền bạc và hành động", "Kim", "Thực tế, dứt khoát, giỏi tính toán và chịu được áp lực.", "Làm ra và quản được tiền, nói ít làm nhiều, có nghị lực.", "Khô khan, nóng vội trong tiền bạc, khó mềm mỏng với người thân.", "tài chính, kinh doanh, kỹ thuật, cơ khí, quân đội, công an", "Hợp đi cùng Tham lang, Thiên phủ, Thiên tướng; ngại Hỏa tinh và Hóa kỵ."],
    ["Thiên đồng", "Sao phúc, tính trẻ", "Thủy", "Hiền hòa, dễ thích nghi, thích sống nhẹ nhàng.", "Được lòng người, qua được khó khăn khá êm.", "Thiếu kiên trì, hay đổi chỗ ở hoặc công việc, dễ ỷ lại.", "dịch vụ, chăm sóc, giáo dục trẻ nhỏ, ẩm thực, nghệ thuật", "Có thêm Hóa quyền hoặc một sao mạnh thì có động lực cố gắng hơn."],
    ["Liêm trinh", "Sao kỷ luật và cá tính", "Hỏa", "Nguyên tắc, thẳng, nhiều đam mê, có lúc nóng.", "Ngay thẳng, quyết đoán, làm việc có phép tắc, dám chịu trách nhiệm.", "Dễ va chạm, vướng giấy tờ, quy định; tình cảm hay phức tạp.", "luật, quản lý, thanh tra, điện tử, quân đội, thiết kế", "Gặp Hóa kỵ, Thiên hình hoặc Bạch hổ thì càng phải rõ ràng về giấy tờ, hợp đồng."],
    ["Thiên phủ", "Kho của", "Thổ", "Ổn định, biết giữ gìn, quản lý tốt của cải và con người.", "Rộng lượng, cẩn thận, tích lũy được, được tin giao việc.", "Thận trọng quá thành chậm, thích hình thức.", "quản lý, tài chính, kho bãi, hành chính, bất động sản", "Gặp Tuần, Triệt, Địa không, Địa kiếp thì như kho có chỗ hở; nên chia nhỏ khoản để dành."],
    ["Thái âm", "Mặt trăng", "Thủy", "Dịu dàng, kín đáo, giàu cảm xúc; chỉ mẹ, vợ, nhà đất và tiền để dành.", "Tinh tế, khéo vun vén, hợp tích lũy nhà đất.", "Đa cảm, hay lo, tiền vào rồi lại ra.", "bất động sản, kế toán, văn phòng, thẩm mỹ, chăm sóc", "Sáng ở các cung Dậu tới Tý, yếu ở Mão tới Ngọ. Người sinh ban đêm hợp sao này hơn."],
    ["Tham lang", "Sao ham muốn và tài lẻ", "Thủy", "Nhiều sở thích, khéo giao tiếp, thích trải nghiệm.", "Đa tài, biết nắm cơ hội, càng về sau càng khá.", "Cả thèm chóng chán, dễ sa vào ăn chơi hoặc hứa nhiều hơn làm.", "kinh doanh, bán hàng, giải trí, ngoại giao, nghệ thuật", "Đi cùng Hỏa tinh hoặc Linh tinh là cách phát nhanh nhưng cần biết dừng. Gặp Tuần, Triệt, Địa không thì bớt ham, thiên về tinh thần."],
    ["Cự môn", "Cái miệng, sự nghi vấn", "Thủy", "Ăn nói, lý lẽ, thích đào sâu, hay hoài nghi.", "Nói có sức thuyết phục, giỏi phân tích, hợp nghề dùng lời.", "Dễ hiểu lầm, cãi vã vì lời nói; nên nói ít, ghi rõ thành văn bản.", "luật, dạy học, bán hàng, nghiên cứu, y dược, ăn uống", "Gặp Hóa lộc, Hóa quyền hoặc Thái Dương sáng thì lời nói thành lợi thế; gặp Hóa kỵ thì phải giữ lời."],
    ["Thiên tướng", "Người cầm ấn, giúp việc", "Thủy", "Trung thực, nhiệt tình, thích giúp người, trọng công bằng và vẻ ngoài chỉn chu.", "Đáng tin, làm cầu nối tốt, có chức trách rõ ràng.", "Cả nể, dễ bị cuốn theo người khác hoặc bận vì việc của thiên hạ.", "hành chính, nhân sự, ngoại giao, y tế, dịch vụ, trợ lý cấp cao", "Ngại Tuần, Triệt và Thiên hình; khi gặp thì tránh đứng tên, bảo lãnh thay người khác."],
    ["Thiên lương", "Bóng cây che chở", "Mộc", "Hiền, ngay thẳng, thích che chở và khuyên bảo; cũng là sao thọ.", "Có uy tín, gặp khó hay có lối ra, hợp vai trò cố vấn.", "Hay lo chuyện bao đồng, thích tự do, ngại ràng buộc.", "y tế, giáo dục, luật, nghiên cứu, việc thiện", "Đi cùng Thiên đồng, Thiên cơ, Thái âm hợp việc ổn định, chuyên môn."],
    ["Thất sát", "Vị tướng xông trận", "Kim", "Gan dạ, độc lập, quyết nhanh, chịu áp lực cao.", "Có uy, làm được việc khó, thành công sau thử thách.", "Nóng, vội, dễ va chạm hoặc bỏ ngang.", "quân đội, công an, kỹ thuật nặng, phẫu thuật, khởi nghiệp", "Có Tử vi, Hóa quyền hoặc Lộc tồn đi cùng thì sức mạnh có chỗ dùng; thêm Kình dương, Hỏa tinh thì cần giữ bình tĩnh."],
    ["Phá quân", "Người phá cũ lập mới", "Thủy", "Thích thay đổi, dám bỏ cái cũ, sống hết mình.", "Can đảm, mở lối mới, gây dựng lại được sau biến động.", "Hao tốn, hay thay đổi, bướng; cần người giữ nhịp.", "xây dựng, vận tải, cải tiến, sáng tạo, kinh doanh mới", "Có Hóa lộc hoặc Lộc tồn thì thay đổi có lợi; gặp Hóa kỵ, Địa kiếp thì nên có tiền dự phòng trước khi đổi."],
  ];

  // Các sao còn lại: [tên, nhóm, nghĩa, điểm cần xem]
  const PHU = [
    ["Hóa lộc", "hoa", "Thêm lộc, thêm duyên, việc của sao mang nó dễ thông hơn.", "Mạnh khi ở Tài bạch, Quan lộc, Điền trạch, Mệnh hoặc gặp Thiên mã, Lộc tồn."],
    ["Hóa quyền", "hoa", "Thêm quyền, thêm trách nhiệm, muốn tự quyết.", "Tốt cho Quan lộc, Mệnh; ở Phu thê, Nô bộc dễ tranh phần hơn."],
    ["Hóa khoa", "hoa", "Thêm tiếng tốt, học hành, gỡ rối một cách êm.", "Là sao giải nhẹ nhàng nhất trong bốn Hóa; hợp thi cử, chuyên môn."],
    ["Hóa kỵ", "hoa", "Chỗ vướng, hay lo nghĩ, việc phải làm đi làm lại mới xong.", "Không phải lúc nào cũng xấu: báo chỗ cần kiên trì và rõ ràng giấy tờ."],
    ["Lộc tồn", "tai", "Lộc bền, biết tích lũy, tính cẩn thận, hơi cô độc.", "Hai bên luôn có Kình dương và Đà la nên phải biết giữ của. Gặp Địa không, Địa kiếp, Tuần, Triệt thì giảm nhiều."],
    ["Thiên mã", "tai", "Đi lại, thay đổi chỗ, nghị lực, xe cộ.", "Đi với Lộc tồn hoặc Hóa lộc là cách Lộc Mã, làm ăn xa dễ có lợi; gặp Tuần, Triệt thì hay trễ hoặc hụt chuyến."],
    ["Đường phù", "quy", "Nhà cửa, công sở, vẻ đĩnh đạc.", "Hợp mua bán nhà đất và việc ở cơ quan."],
    ["Quốc ấn", "quy", "Con dấu, chức vụ, quyền được giao chính thức.", "Đi với Thiên tướng, Hóa quyền thì lợi công danh."],
    ["Tả phù", "tro", "Người giúp đỡ cùng vai, cộng sự tốt.", "Đi đôi với Hữu bật. Đi với sao tốt thì thêm tốt, đi với sao xấu cũng làm xấu rõ hơn."],
    ["Hữu bật", "tro", "Người giúp việc đắc lực, khéo thu xếp.", "Đi đôi với Tả phù."],
    ["Thiên khôi", "tro", "Quý nhân giúp công khai, được đề bạt, đứng đầu nhóm.", "Đi đôi với Thiên việt; hợp học hành, thi tuyển."],
    ["Thiên việt", "tro", "Quý nhân giúp ngầm, được người lớn thương.", "Đi đôi với Thiên khôi."],
    ["Lực sĩ", "tro", "Sức lực, hăng hái, xông xáo.", "Đi với sao mạnh thì thêm uy; đi với Kình dương dễ làm quá sức."],
    ["Văn xương", "hoc", "Chữ nghĩa, thi cử, trình bày ngay ngắn.", "Đi đôi với Văn khúc. Hãm thì giấy tờ, bằng cấp hay trục trặc."],
    ["Văn Khúc", "hoc", "Ăn nói, năng khiếu, nghệ thuật, khéo tay.", "Sáng thì nói hay, viết giỏi; hãm thì dễ hứa nhiều."],
    ["Văn tinh", "hoc", "Học hành, thi cử, yêu chữ nghĩa.", "Còn gọi là Lưu niên văn tinh; hợp Mệnh, Quan lộc, Phúc đức."],
    ["Bác sỹ", "hoc", "Thông minh, ham học, điềm đạm, gặp thầy tốt.", "Đứng đầu vòng Lộc tồn."],
    ["Tấu thư", "hoc", "Giấy tờ, văn chương, lời nói khéo.", "Hợp việc viết, trình bày, xin phép."],
    ["Thiên trù", "tai", "Ăn uống, bổng lộc, khéo bếp núc.", "Hợp nghề ăn uống khi ở Quan lộc, Tài bạch."],
    ["Long trì", "quy", "Nề nếp, trang nhã, nhà cửa, nước nôi.", "Đi đôi với Phượng các; hợp nhà cửa, cưới hỏi, thi cử."],
    ["Phượng các", "quy", "Vẻ đẹp, thẩm mỹ, tin vui.", "Đi đôi với Long trì."],
    ["Tam thai", "quy", "Từng bước nâng vị trí; nhà cửa, xe cộ.", "Đi đôi với Bát tọa."],
    ["Bát tọa", "quy", "Chỗ ngồi vững, được trọng.", "Đi đôi với Tam thai."],
    ["Thai phụ", "quy", "Danh hiệu, bằng khen, tự tin vào khả năng.", "Đi đôi với Phong cáo; quá đà thì thành khoe khoang."],
    ["Phong cáo", "quy", "Giấy khen, bằng sắc, được công nhận.", "Đi đôi với Thai phụ."],
    ["Hoa cái", "quy", "Dáng vẻ sang, thích nghệ thuật và đời sống tinh thần, hơi cô độc.", "Đi với Thiên không, Địa không dễ thiên về tâm linh."],
    ["Tướng quân", "quy", "Oai vệ, thẳng tính, thích chỉ huy, hơi nóng.", "Đi với sao tốt thì ra người có trách nhiệm."],
    ["Thanh long", "quy", "Tin mừng, việc trôi chảy, vui vẻ.", "Gặp Hóa kỵ có cách gọi rồng gặp mây, đổi trở ngại thành cơ hội."],
    ["Thiên tài", "quy", "Năng khiếu riêng, nhanh trí.", "Là sao phụ, xem theo các sao đi cùng."],
    ["Ân quang", "phuc", "Ơn người trên, sự giúp đỡ bất ngờ, lòng biết ơn.", "Đi đôi với Thiên quý."],
    ["Thiên quý", "phuc", "Nhân hậu, trung thành, được yêu quý.", "Đi đôi với Ân quang."],
    ["Thiên quan", "phuc", "Người tốt giúp về tinh thần, gặp khó có người gỡ.", "Đi đôi với Thiên phúc."],
    ["Thiên phúc", "phuc", "Phúc nhà, người trên thương giúp.", "Đi đôi với Thiên quan."],
    ["Thiên thọ", "phuc", "Điềm đạm, nhân hậu, sức bền.", "Sách coi là sao thọ; vẫn phải giữ nếp sống tốt."],
    ["Thiên y", "phuc", "Thuốc men, chữa bệnh, tính sạch sẽ.", "Ở Tật ách là gặp thầy gặp thuốc; ở Quan lộc hợp nghề y."],
    ["Thiên giải", "phuc", "Gỡ rối nhờ may mắn hoặc người trên.", "Làm nhẹ chứ không xóa hết điều xấu."],
    ["Địa giải", "phuc", "Gỡ rối bằng cách làm thực tế, từng bước.", "Làm nhẹ chứ không xóa hết điều xấu."],
    ["Giải thần", "phuc", "Làm nhẹ tai nạn, tranh chấp, bệnh tật.", "Có sách cho rằng ở Tài bạch, Điền trạch lại làm hao bớt của."],
    ["Thiên đức", "phuc", "Hiền lành, được che chở.", "Gặp Đào hoa thì tình cảm đứng đắn hơn."],
    ["Nguyệt đức", "phuc", "Dịu dàng, thiện chí, dễ hòa giải.", "Gặp Đào hoa thì tình cảm đứng đắn hơn."],
    ["Long đức", "phuc", "Hiền lành, giúp làm nhẹ điều xấu.", "Thuộc vòng Thái tuế."],
    ["Phúc đức", "phuc", "Nhân hậu, có may mắn nhỏ, giữ hòa khí.", "Đây là sao của vòng Thái tuế, khác với cung Phúc đức."],
    ["Thiếu dương", "phuc", "Nhanh nhẹn, lạc quan, thông minh.", "Thuộc vòng Thái tuế; gặp Thái Dương sáng thì đẹp hơn."],
    ["Thiếu âm", "phuc", "Mềm mỏng, tin người, hiền hậu.", "Thuộc vòng Thái tuế; tin người quá dễ chịu thiệt."],
    ["Đào hoa", "tinh", "Duyên dáng, vui vẻ, được người khác giới mến.", "Ở Mệnh, Quan lộc hợp nghề giao tiếp; gặp sao thử thách thì tình cảm dễ rối."],
    ["Hồng loan", "tinh", "Duyên cưới hỏi, dịu dàng, khéo tay.", "Hay được xem khi hỏi về năm cưới."],
    ["Thiên hỷ", "tinh", "Tin vui, cưới hỏi, sinh nở.", "Luôn đối diện Hồng loan."],
    ["Hỷ thần", "tinh", "Niềm vui, tin mừng.", "Thuộc vòng Lộc tồn; đi với Đào hoa, Hồng loan thì lợi cưới hỏi."],
    ["Thiên riêu", "tinh", "Nhiều cảm xúc, lãng mạn, theo sở thích riêng (còn gọi Thiên diêu).", "Đắc địa thì có duyên, khéo; hãm thì nên giữ chừng mực."],
    ["Kình dương", "sat", "Cứng cỏi, tranh đấu, va chạm trực diện.", "Đắc địa ở Thìn, Tuất, Sửu, Mùi thì có uy, làm được việc lớn; hãm thì nóng nảy, dễ xây xát."],
    ["Đà la", "sat", "Chậm trễ, dai dẳng, vướng mắc âm thầm.", "Đắc địa thì bền bỉ, có mưu; hãm thì việc hay kéo dài."],
    ["Hỏa tinh", "sat", "Bùng nhanh, nóng, sáng dạ.", "Đắc địa thì gan dạ, phát nhanh; hãm thì nóng nảy, cẩn thận lửa điện."],
    ["Linh tinh", "sat", "Nóng ngầm, để bụng, hay nghĩ.", "Đắc địa thì lanh lợi; hãm thì dễ căng thẳng, khó ngủ."],
    ["Địa không", "sat", "Đột ngột có, đột ngột mất; suy nghĩ khác người.", "Đắc địa ở Dần, Thân, Tỵ, Hợi thì lên nhanh nhưng khó bền."],
    ["Địa kiếp", "sat", "Mất mát, gián đoạn, phải làm lại.", "Nên có khoản dự phòng, tránh làm ăn mạo hiểm."],
    ["Thiên hình", "sat", "Kỷ luật, thẳng thắn, dao kéo, pháp luật.", "Đắc địa hợp nghề y, kỹ thuật, luật, quân đội; hãm thì cẩn thận va chạm và giấy tờ."],
    ["Kiếp sát", "sat", "Mất mát bất ngờ, việc phải cắt bỏ.", "Đi với sao tốt lại hợp nghề cần dứt khoát."],
    ["Thiên không", "sat", "Khoảng trống; thông minh nhưng dễ trắng tay nếu đi đường tắt.", "Làm việc ngay thẳng thì thành người thanh thản."],
    ["Đại hao", "bai", "Tốn kém lớn, dám bỏ tiền.", "Đắc địa ở Dần, Thân, Mão, Dậu thì tiền ra rồi lại vào."],
    ["Tiểu hao", "bai", "Tốn kém nhỏ, rải rác; thích đi, thích mua sắm.", "Đi đôi với Đại hao, luôn đối diện nhau."],
    ["Phi liêm", "bai", "Nhanh nhẹn, tin đến nhanh; đi với sao xấu thì hay có lời ra tiếng vào.", "Đi với Thiên mã thì việc rất nhanh."],
    ["Bệnh phù", "bai", "Mệt mỏi, sức khỏe thất thường.", "Nhắc giữ nếp ăn ngủ."],
    ["Phục binh", "bai", "Chuyện ngầm, hiểu lầm sau lưng.", "Nên nói thẳng, có người làm chứng khi giao kèo."],
    ["Quan phủ", "bai", "Giấy tờ, tranh cãi, chuyện nhờ cậy không trọn.", "Thuộc vòng Lộc tồn; dễ nhầm với Quan phù của vòng Thái tuế."],
    ["Quan phù", "bai", "Quy định, giấy tờ, lý lẽ; tính hay suy xét.", "Thuộc vòng Thái tuế; hợp nghề luật, thủ tục nếu có sao tốt."],
    ["Thái tuế", "bai", "Tự tin, trọng lẽ phải, hay nói; dễ va chạm vì lời.", "Đóng ở cung trùng chi năm sinh; Mệnh có sao này thường sống có lý tưởng."],
    ["Tang môn", "bai", "Lo buồn, bận lòng vì việc nhà.", "Đắc địa thì chịu khó, đảm đang."],
    ["Bạch hổ", "bai", "Mạnh mẽ, cứng; nhắc cẩn thận xương khớp, va chạm.", "Đắc địa thì gan góc, có tài thuyết phục."],
    ["Điếu khách", "bai", "Hay thăm viếng, hay nói; dễ gặp chuyện buồn của người quen.", "Đi với Thiên mã, Thiên khốc thì hay đi lại vì việc người khác."],
    ["Tuế phá", "bai", "Đi ngược số đông, hay phản biện.", "Dùng đúng chỗ thành người cải tiến."],
    ["Trực phù", "bai", "Thẳng tính, hay chịu thiệt.", "Thuộc vòng Thái tuế, đi cùng Thiếu âm, Long đức."],
    ["Tử phù", "bai", "Trì trệ, buồn man mác, việc nhỏ kéo dài.", "Thuộc vòng Thái tuế."],
    ["Thiên khốc", "bai", "Hay lo, dễ xúc động.", "Đắc địa ở Tý, Ngọ thì tiếng nói có người nghe."],
    ["Thiên hư", "bai", "Hụt hẫng, mệt mỏi, việc chưa như ý.", "Đắc địa ở Tý, Ngọ thì lại có chí khí. Hay đi cùng Thiên khốc."],
    ["Phá toái", "bai", "Vỡ vụn, dở dang, hao nhỏ.", "Nên làm từng việc cho xong."],
    ["Lưu hà", "bai", "Nhắc cẩn thận sông nước, sức khỏe; đi với sao tốt lại chỉ tài ăn nói.", "Mỗi sách an sao này hơi khác nhau."],
    ["Cô thần", "bai", "Thích một mình, khó gần.", "Ở Tài bạch, Điền trạch lại giữ được của."],
    ["Quả tú", "bai", "Khép kín, ít chia sẻ.", "Ở Tài bạch, Điền trạch lại giữ được của."],
    ["Thiên la", "bai", "Như lưới trời: việc phải kiên nhẫn mới gỡ được.", "Luôn nằm ở cung Thìn."],
    ["Địa võng", "bai", "Như lưới đất: gò bó, chậm mà chắc.", "Luôn nằm ở cung Tuất."],
    ["Thiên thương", "bai", "Nhắc hao tổn vì bạn bè, người giúp việc.", "Luôn nằm ở cung Nô bộc; hay xét khi vận đi qua."],
    ["Thiên sứ", "bai", "Nhắc giữ sức khỏe.", "Luôn nằm ở cung Tật ách; hay xét khi vận đi qua."],
    ["Đẩu quân", "bai", "Tính nghiêm, ít nói; mốc để tính tháng trong năm.", "Còn gọi Nguyệt tướng."],
    ["Tràng sinh", "ts", "Mở đầu, sức sống, lâu bền.", "Tốt cho Mệnh, Phúc đức, Tật ách."],
    ["Mộc dục", "ts", "Tắm gội, đổi mới, thích đẹp, dễ phân tâm.", "Ví như em bé mới sinh: cần người dìu."],
    ["Quan đới", "ts", "Trưởng thành, nhận trách nhiệm, có tiếng.", "Hợp Quan lộc."],
    ["Lâm quan", "ts", "Vào việc, siêng năng, tự lập.", "Hợp Quan lộc, Tài bạch."],
    ["Đế vượng", "ts", "Đỉnh cao, đông đúc, mạnh mẽ.", "Đẹp nhất trong vòng; lên cao nhớ để dành."],
    ["Suy", "ts", "Bắt đầu giảm, nên giữ sức.", "Hợp việc củng cố hơn mở rộng."],
    ["Bệnh", "ts", "Yếu, hay lo, cần nghỉ.", "Ở Tật ách nhắc chăm sức khỏe; ở Tài bạch thì nên giảm chi."],
    ["Tử", "ts", "Lắng xuống, nghĩ sâu, ít nói.", "Là tên một giai đoạn, không phải điềm chết chóc."],
    ["Mộ", "ts", "Cất giữ, kín đáo, gom lại.", "Hợp Tài bạch, Điền trạch; nhất là ở Thìn, Tuất, Sửu, Mùi."],
    ["Tuyệt", "ts", "Cắt đứt cái cũ, làm lại từ đầu.", "Thường có khả năng bật dậy khi vận đổi."],
    ["Thai", "ts", "Mầm mới, hay đổi ý, chưa chín.", "Hợp việc đang ấp ủ, học nghề."],
    ["Dưỡng", "ts", "Nuôi lớn, được chăm sóc, cẩn thận.", "Hợp Tử tức, Điền trạch."],
  ];

  const boDau = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase().trim();
  // Khóa tra giữ dấu, vì có tên chỉ khác nhau ở dấu (Quan phủ, Quan phù).
  const khoa = (s) => String(s || "").normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
  const BI_DANH = { "thiên diêu": "thiên riêu", "bác sĩ": "bác sỹ", "trường sinh": "tràng sinh", "lưu niên văn tinh": "văn tinh", "nguyệt tướng": "đẩu quân" };

  const SAO = new Map();
  for (const [ten, biet, hanh, y, sang, toi, hop, xem] of CHINH) SAO.set(khoa(ten), Object.freeze({ ten, nhom: "chinh", biet, hanh, y, sang, toi, hop, xem }));
  for (const [ten, nhom, y, xem] of PHU) SAO.set(khoa(ten), Object.freeze({ ten, nhom, y, xem }));

  // Tra nghĩa: nhận cả tên có chữ "L." hoặc "Lưu" đứng trước. Trả về null nếu không có.
  function tim(ten) {
    let k = khoa(ten);
    const luu = /^(l\.|lưu )\s*/.test(k) && k !== "lưu hà" && k !== "lưu niên văn tinh";
    if (luu) k = k.replace(/^(l\.|lưu )\s*/, "");
    const o = SAO.get(BI_DANH[k] || k);
    if (!o) return null;
    return luu ? { ...o, ten: `Lưu ${o.ten}`, goc: o.ten, luu: true } : o;
  }

  // Tìm gần đúng không cần dấu, dùng cho ô tìm kiếm.
  function goiY(chu) {
    const q = boDau(chu).replace(/^l\.\s*/, "");
    const ds = [...SAO.values()];
    if (!q) return ds;
    const diem = (o) => { const t = boDau(o.ten); if (t === q) return 0; if (t.startsWith(q)) return 1; if (t.includes(q)) return 2; return boDau(`${o.biet || ""} ${o.y}`).includes(q) ? 3 : 9; };
    return ds.map((o) => [diem(o), o]).filter(([d]) => d < 9).sort((a, b) => a[0] - b[0]).map(([, o]) => o);
  }

  // Độ sáng của sao theo cung đứng.
  const DO_SANG = {
    M: { ten: "Miếu", muc: 2, y: "sáng nhất, điểm mạnh thể hiện rõ" },
    V: { ten: "Vượng", muc: 2, y: "rất sáng, làm việc thuận" },
    "Đ": { ten: "Đắc", muc: 1, y: "đủ sáng, dùng được" },
    B: { ten: "Bình", muc: 0, y: "trung bình, tùy sao đi cùng" },
    H: { ten: "Hãm", muc: -1, y: "tối, điểm yếu dễ lộ, cần sao khác đỡ" },
  };

  const api = Object.freeze({ VERSION, NHOM, DO_SANG, tim, goiY, tatCa: () => [...SAO.values()], boDau });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.YNghiaSao = api;
})(typeof window !== "undefined" ? window : globalThis);
