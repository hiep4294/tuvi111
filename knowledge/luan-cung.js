/* Lời luận theo cung, viết bằng lời thường: 14 chính tinh × 12 cung, cung không có chính tinh, Thân cư,
 * Tứ Hóa × 12 cung, các cặp sao (Kình Đà, Hỏa Linh, Không Kiếp, Tả Hữu, Khôi Việt, Xương Khúc, Đào Hồng Hỷ, Lộc Mã, và 12 bộ phụ tinh bổ sung: Hình, Riêu, Song hao, Tang Hổ, Khốc Hư, Cô Quả, Long Phượng, Thai Tọa, Quang Quý, Thai Cáo, Quan Phúc, ba sao Giải) × 12 cung,
 * và 24 cặp chính tinh đứng chung.
 * Tóm tắt cách hiểu phổ biến trong sách Tử Vi Việt Nam, để tham khảo; không thay lời khuyên của bác sĩ, luật sư, chuyên gia tài chính. */
(function (root) {
  "use strict";
  const VERSION = "1.1.0";
  // Thứ tự cột của mọi bảng bên dưới.
  const CUNG = ["Mệnh", "Phụ mẫu", "Phúc đức", "Điền trạch", "Quan lộc", "Nô bộc", "Thiên di", "Tật ách", "Tài bạch", "Tử tức", "Phu thê", "Huynh đệ"];
  const CUNG_Y = {
    "Mệnh": "Tính cách, dáng vẻ, hướng đi chung; ảnh hưởng mạnh nhất lúc trẻ.",
    "Phụ mẫu": "Cha mẹ, người nuôi dạy, cấp trên; cả giấy tờ, học hành ban đầu.",
    "Phúc đức": "Phúc nhà, đời sống tinh thần, sức bền lâu dài.",
    "Điền trạch": "Nhà đất, nơi ở, tài sản để lại.",
    "Quan lộc": "Nghề nghiệp, cách làm việc, chức vụ.",
    "Nô bộc": "Bạn bè, đồng nghiệp, người giúp việc, khách hàng.",
    "Thiên di": "Khi ra ngoài, đi xa, cách người lạ nhìn mình.",
    "Tật ách": "Sức khỏe, chỗ yếu cần phòng.",
    "Tài bạch": "Cách kiếm, giữ và tiêu tiền.",
    "Tử tức": "Con cái, học trò, người mình dìu dắt.",
    "Phu thê": "Bạn đời, cách sống chung.",
    "Huynh đệ": "Anh chị em, bạn thân.",
  };

  const CHINH_TINH = {
    "Tử vi": [
      "Có chí lớn, điềm đạm, thích tự quyết và được nể. Hợp vai trò dẫn dắt; cần bạn tốt nói thẳng để khỏi chủ quan.",
      "Cha mẹ có uy, nề nếp, kỳ vọng nhiều ở con. Được nhờ khi còn nhỏ; lớn lên nên chủ động chia sẻ để khỏi xa cách.",
      "Dòng họ có người thành đạt, gặp khó thường có người đỡ. Thích sống có phẩm cách, hơi khó chiều.",
      "Dễ có nhà cửa khang trang hoặc được thừa hưởng. Hợp nơi cao ráo, gần khu hành chính; nên mua để giữ lâu.",
      "Hợp quản lý, điều hành, làm ở nơi có tổ chức. Đi lên bằng uy tín; tránh ôm hết việc vào mình.",
      "Bạn bè, cấp dưới có người giỏi hơn mình. Được nhờ nếu biết tôn trọng, khó sai bảo theo ý riêng.",
      "Ra ngoài được nể, hay gặp người có vị thế. Đi xa dễ có cơ hội tốt hơn ở nhà.",
      "Ít bệnh nặng, có bệnh dễ gặp thầy tốt. Sách nhắc giữ tiêu hóa và huyết áp, nhất là khi làm quá sức.",
      "Kiếm tiền đàng hoàng, có kế hoạch, hợp quản lý quỹ chung. Hay chi cho thể diện nên cần đặt hạn mức.",
      "Con thông minh, có chủ kiến, muốn được tôn trọng. Nên hướng dẫn thay vì ra lệnh.",
      "Bạn đời có năng lực, thích được tôn trọng. Hợp người chững chạc; hai người nên chia rõ việc nhà.",
      "Anh chị em có người đứng mũi chịu sào, giúp được nhau. Giữ hòa khí khi bàn chuyện tiền bạc.",
    ],
    "Thiên cơ": [
      "Nhanh trí, khéo tay, thích tìm cách làm mới. Nghĩ nhiều hơn làm, nên chọn một việc theo tới cùng.",
      "Cha mẹ lo tính, khéo xoay xở, có thể hay đổi chỗ ở hoặc công việc. Dễ nói chuyện nếu có lý lẽ.",
      "Đầu óc ít khi nghỉ, hay lo xa. Yên lòng nhờ học hỏi và làm việc thiện; nên có giờ nghỉ cố định.",
      "Hay thay đổi, sửa sang nơi ở. Nhà gần cây xanh, trường học hoặc xưởng kỹ thuật thì hợp.",
      "Hợp kỹ thuật, kế hoạch, tư vấn, dạy học. Dễ đổi việc; mỗi lần đổi nên hơn về tay nghề, không chỉ hơn về lương.",
      "Bạn bè thay đổi theo từng giai đoạn. Có người bày mưu giỏi, nhưng nên kiểm chứng trước khi làm theo.",
      "Hay đi, hợp việc phải di chuyển và ứng biến. Ra ngoài học được nhiều, ngồi yên dễ bồn chồn.",
      "Sách hay nhắc gan, thần kinh, tay chân. Ngủ đủ và vận động đều quan trọng hơn thuốc bổ.",
      "Kiếm tiền bằng đầu óc và tay nghề, nguồn thu hay thay đổi. Nên có một khoản thu cố định hằng tháng.",
      "Con lanh lợi, tò mò, thích hỏi. Hợp học kỹ thuật, trò chơi trí tuệ; dạy bằng giải thích.",
      "Bạn đời khéo léo, nhanh nhẹn, có thể chênh tuổi. Hay đổi ý chuyện nhỏ; việc lớn nên bàn kỹ rồi mới quyết.",
      "Anh chị em mỗi người một hướng, nhưng có người bày kế giúp. Giữ liên lạc đều thì được nhờ.",
    ],
    "Thái Dương": [
      "Thẳng thắn, rộng rãi, thích giúp người và được ghi nhận. Khi mệt hay nóng; nên giữ sức và học cách từ chối.",
      "Cha có ảnh hưởng lớn. Sao sáng thì cha có tiếng, được nhờ; sao tối thì cha vất vả hoặc cha con khó gần.",
      "Sống quang minh, thích việc chung. Bận mới thấy vui, nhưng cần thời gian cho riêng mình.",
      "Hợp nhà cao, thoáng, nhiều ánh sáng. Sao sáng thì nhà đất khá; sao tối thì phải tự gây dựng từ đầu.",
      "Hợp việc trước công chúng: dạy học, truyền thông, công vụ, y tế. Càng được giao trách nhiệm càng tiến.",
      "Hay giúp bạn bè hơn là được giúp. Nên chọn vài người đáng tin, đừng ôm việc của tất cả.",
      "Ra ngoài dễ được biết tới, hợp giao tiếp rộng. Làm việc công khai, minh bạch thì thuận.",
      "Sách nhắc mắt, tim mạch, đau đầu. Nên khám mắt, đo huyết áp định kỳ và tránh thức khuya.",
      "Tiền đến từ tiếng tăm và công sức, cho đi cũng nhiều. Sao tối thì vất vả hơn, nên ghi chép thu chi.",
      "Con năng động, thẳng tính. Khen đúng lúc để con tự tin, đừng so sánh với người khác.",
      "Bạn đời rộng rãi, thẳng tính, hay lo việc bên ngoài. Với nữ, sao này còn chỉ chồng: sáng thì chồng có tiếng. Tránh tranh hơn thua khi nóng.",
      "Anh chị em có người thành đạt, thẳng tính. Sao sáng thì đỡ đần nhau; sao tối thì ít gần, nên chủ động hỏi han.",
    ],
    "Vũ khúc": [
      "Thực tế, quyết đoán, nói ít làm nhiều, chịu được áp lực. Nên mềm giọng với người thân.",
      "Cha mẹ nghiêm, tháo vát, thương con bằng việc làm hơn lời nói. Dễ xa cách nếu thiếu trò chuyện.",
      "Tự lập sớm, vui khi làm được việc. Nên tập nghỉ ngơi và có bạn ngoài công việc.",
      "Tự mua sắm được nhà cửa nhờ làm ăn. Hợp nơi gần chợ, khu buôn bán, xưởng; trẻ khó, về sau khá.",
      "Hợp tài chính, kinh doanh, kỹ thuật, cơ khí, quân đội, công an. Có chỉ tiêu rõ ràng thì làm rất tốt.",
      "Bạn bè ít mà thực, có người giúp về tiền bạc. Cho vay, góp vốn phải có giấy tờ.",
      "Ra ngoài kiếm được tiền, hợp đi làm xa. Nói thẳng quá dễ mất lòng, nên mở đầu bằng lời nhẹ.",
      "Sách nhắc phổi, đường thở, răng, xương. Chú ý khi dùng máy móc, vật sắc.",
      "Chỗ mạnh của sao này: giỏi kiếm và quản tiền. Gặp Hóa lộc, Lộc tồn thì tích lũy tốt; gặp Hóa kỵ thì tránh vay mượn.",
      "Con cứng cỏi, tự lập, ít nói ra cảm xúc. Dành thời gian chơi cùng tốt hơn là chỉ mua quà.",
      "Bạn đời tháo vát, thẳng tính, coi trọng việc. Cưới muộn một chút thường hợp hơn; bớt so bì chuyện tiền.",
      "Anh chị em mỗi người tự lo, quý nhau mà khô khan. Chuyện tiền nên rõ ràng từ đầu.",
    ],
    "Thiên đồng": [
      "Hiền, dễ gần, thích nghi tốt, thích sống nhẹ nhàng. Dễ bỏ dở; nên đặt mục tiêu nhỏ và làm tới cùng.",
      "Cha mẹ hiền, thương con, ít gò ép. Được chăm sóc nhiều nên cần tập tự lập sớm.",
      "Phúc dày, biết vui với điều nhỏ, về già an nhàn. Đừng để tính lười làm lỡ việc.",
      "Nhà cửa thay đổi vài lần rồi mới yên. Hợp nơi gần sông hồ, quán xá, khu vui chơi.",
      "Hợp dịch vụ, chăm sóc, giáo dục, ẩm thực, nghệ thuật. Môi trường thân thiện thì làm tốt, áp lực cao dễ nản.",
      "Bạn bè vui vẻ, nhiều người tốt bụng. Nhờ nhau được, nhưng việc quan trọng phải tự theo sát.",
      "Ra ngoài gặp người tốt, hay được giúp. Hợp nơi đông vui, gần sông nước.",
      "Sách nhắc bàng quang, thận, tai và tiêu hóa. Bệnh thường nhẹ, chữa sớm mau khỏi.",
      "Tiền đến từ từ, càng về sau càng khá, tay trắng vẫn làm nên. Tránh tiêu theo hứng.",
      "Con ngoan, tình cảm, thích được vỗ về. Nên tập cho con tính kiên trì.",
      "Bạn đời hiền, trẻ tính, biết chiều. Nên cùng nhau có kế hoạch tiền bạc và giữ lời hẹn.",
      "Anh chị em hòa thuận, vui vẻ. Thân nhau nhưng ít làm ăn chung thì bền hơn.",
    ],
    "Liêm trinh": [
      "Thẳng, kỷ luật, cá tính mạnh, có sức hút. Yêu ghét rõ ràng; khi giận nên để hôm sau hãy quyết.",
      "Cha mẹ nghiêm, có nguyên tắc riêng. Dễ va chạm lúc trẻ, hiểu nhau hơn khi con đã đi làm.",
      "Trong lòng nhiều mâu thuẫn, thích tự do nhưng đòi hỏi cao. Có thú vui lành mạnh thì yên.",
      "Nhà đất phải tự gây dựng, có lúc vướng giấy tờ. Mua bán nên kiểm tra pháp lý kỹ.",
      "Hợp luật, quản lý, thanh tra, điện tử, quân đội, thiết kế. Có cạnh tranh thì càng bật lên.",
      "Bạn bè có người giỏi nhưng khó tính. Không nên mang chuyện bên này kể bên kia.",
      "Ra ngoài năng động, được chú ý. Giữ đúng luật lệ, nhất là giao thông và giấy tờ đi lại.",
      "Sách nhắc máu huyết, nội tiết, da. Tránh thức khuya, rượu bia; đi khám khi có dấu hiệu kéo dài.",
      "Kiếm tiền trong cạnh tranh, khi nhiều khi ít. Làm ăn đúng luật thì bền, đường tắt dễ mất.",
      "Con cá tính, có chính kiến sớm. Đặt quy tắc rõ và giữ lời, tránh mắng trước người khác.",
      "Tình cảm mạnh, dễ ghen hoặc tranh thắng. Hiểu kỹ tính nhau rồi mới cưới thì bền.",
      "Anh chị em mỗi người một cá tính, có người đáng nể. Tránh tranh cãi vì tài sản.",
    ],
    "Thiên phủ": [
      "Chững chạc, rộng lượng, biết giữ gìn và lo xa. Được tin giao việc; đôi lúc an phận, nên thử thêm cái mới.",
      "Cha mẹ vững vàng, che chở cho con. Gia đình nề nếp, được nhờ lâu dài.",
      "Sống ung dung, biết đủ, phúc bền. Thích ăn ngon mặc đẹp; giữ điều độ thì khỏe lâu.",
      "Chỗ tốt của sao này: giữ được nhà đất, có thể được thừa kế. Mua để dành hợp hơn mua đi bán lại.",
      "Hợp quản lý, tài chính, kho bãi, hành chính, nơi ổn định. Thăng tiến chậm mà chắc.",
      "Bạn bè, cộng sự đáng tin, có người khá giả. Đối xử rộng rãi nên được giúp lại.",
      "Ra ngoài được tiếp đãi tử tế, dễ gặp người có của. Hợp làm ăn với đối tác lâu năm.",
      "Sức khỏe khá, ít bệnh nặng. Sách nhắc dạ dày, lá lách; tránh ăn uống quá độ.",
      "Giữ tiền giỏi, có của để dành. Gặp Địa không, Địa kiếp, Tuần hoặc Triệt thì kho có chỗ hở, nên chia nhỏ khoản để dành.",
      "Con ngoan, biết nghe lời, sau có chỗ đứng. Đừng chiều quá về vật chất.",
      "Bạn đời đảm đang, biết vun vén, coi trọng gia đình. Để người khéo giữ tiền cầm sổ chi tiêu thì hợp.",
      "Anh chị em hòa thuận, có người khá giả đỡ đần. Nên đáp lại bằng sự quan tâm đều đặn.",
    ],
    "Thái âm": [
      "Dịu dàng, tinh tế, giàu cảm xúc, khéo vun vén. Hay nghĩ ngợi một mình; nên nói ra điều mình cần.",
      "Mẹ có ảnh hưởng lớn. Sao sáng thì mẹ đảm, được nhờ; sao tối thì mẹ vất vả hoặc mẹ con ít gần.",
      "Nội tâm phong phú, thích yên tĩnh, nghệ thuật. Hợp gần gũi bên ngoại; tránh ôm chuyện buồn.",
      "Rất hợp cung này: lợi nhà đất, tích lũy theo năm. Hợp nơi yên tĩnh, gần sông hồ.",
      "Hợp kế toán, văn phòng, bất động sản, thẩm mỹ, giáo dục. Làm đều, cẩn thận, ít phô trương.",
      "Bạn bè tinh tế, nhiều bạn nữ giúp đỡ. Sao tối thì nên giữ chuyện riêng cho mình.",
      "Ra ngoài được quý mến, hợp giao tiếp nhẹ nhàng. Đi xa hay nhớ nhà; hợp nơi yên tĩnh.",
      "Sách nhắc thận, mắt, nội tiết. Giữ ấm, ngủ sớm, khám định kỳ.",
      "Tiền tích lũy từ từ, hợp để dành bằng nhà đất. Sao tối thì tiền vào rồi lại ra, nên tự động trích tiết kiệm.",
      "Con tình cảm, khéo, nhạy. Lắng nghe hơn là ép.",
      "Bạn đời tinh tế, khéo vun vén, giàu cảm xúc. Với nam, sao này còn chỉ vợ: sáng thì vợ hiền, đảm. Nên nói rõ mong muốn thay vì để nhau đoán.",
      "Anh chị em tình cảm, chị em gái giúp nhiều. Sao tối thì mỗi người một nơi, nên giữ liên lạc.",
    ],
    "Tham lang": [
      "Đa tài, khéo giao tiếp, thích trải nghiệm. Muốn nhiều thứ cùng lúc; chọn một nghề chính thì càng về sau càng khá.",
      "Cha mẹ quảng giao, nhiều sở thích, ít gò con. Gần nhau theo kiểu bạn bè, nên chủ động chia sẻ.",
      "Thích vui, khó ngồi yên. Có đam mê lành mạnh như thể thao, nghệ thuật thì yên lòng.",
      "Nhà đất lúc đầu hay thay đổi, thường khá từ trung niên. Đừng bán tài sản vì một cuộc vui hay một vụ may rủi.",
      "Hợp kinh doanh, bán hàng, giải trí, ngoại giao, tổ chức sự kiện. Cần người nhắc tiến độ.",
      "Bạn bè rất nhiều, đủ kiểu. Chơi với số đông nhưng làm việc với vài người đã thử thách.",
      "Ra ngoài duyên dáng, nhiều mối quan hệ và cơ hội. Cẩn thận chỗ ăn chơi, rượu bia.",
      "Sách nhắc gan, thận, bệnh do ăn uống và sinh hoạt. Điều độ là thuốc tốt nhất.",
      "Kiếm tiền khéo, có lúc phát nhanh, nhất là khi gặp Hỏa tinh, Linh tinh. Có tiền nên cất bớt ngay.",
      "Con lanh lợi, hoạt bát, thích chơi hơn học. Cho con theo một môn năng khiếu để giữ hứng.",
      "Tình cảm nồng, bạn đời khéo và có duyên. Cần tin nhau và giữ giới hạn với người ngoài.",
      "Anh chị em mỗi người một sở thích, vui khi gặp. Không nên chung vốn làm ăn.",
    ],
    "Cự môn": [
      "Nói năng có lý, thích tìm tới cùng, không dễ tin. Lời thẳng dễ mất lòng; nói chậm một nhịp thì được việc.",
      "Cha mẹ hay nói, hay lo, đôi lúc khó đồng ý với con. Nên nghe hết rồi hãy trình bày.",
      "Hay suy nghĩ, bận tâm chuyện nhỏ. Viết ra giấy hoặc tâm sự với người tin cậy sẽ nhẹ lòng.",
      "Nhà đất dễ có tranh cãi hoặc giấy tờ phải chỉnh. Kiểm tra sổ sách, ranh giới trước khi mua.",
      "Hợp nghề dùng lời và lý lẽ: luật, dạy học, bán hàng, nghiên cứu, y dược.",
      "Bạn bè hay góp ý thẳng, cũng dễ có lời qua tiếng lại. Không bàn chuyện người vắng mặt.",
      "Ra ngoài nhờ tài ăn nói mà nên việc, nhưng dễ bị hiểu lầm. Thỏa thuận gì cũng nên ghi lại.",
      "Sách nhắc miệng, họng, dạ dày. Ăn đúng giờ, khám răng miệng định kỳ.",
      "Kiếm tiền bằng lời nói, kiến thức, ăn uống, buôn bán. Hay cạnh tranh; tiền bạc phải rõ trên giấy.",
      "Con hay hỏi, thích cãi lý. Trả lời nghiêm túc thì con tin; quát nạt thì con giấu.",
      "Hay tranh luận, lời nói dễ làm đau nhau. Nên thống nhất: không cãi lúc nóng, không nhắc chuyện cũ.",
      "Anh chị em dễ giận nhau vì câu nói. Chuyện chung nên nói trực tiếp, tránh nhắn qua người khác.",
    ],
    "Thiên tướng": [
      "Trung thực, nhiệt tình, thích giúp người, trọng công bằng và vẻ ngoài chỉn chu. Đừng cả nể quá mà ôm việc.",
      "Cha mẹ hiền, đáng tin, hay giúp con. Quan hệ hòa thuận, được nhờ khi có việc lớn.",
      "Sống tử tế nên được nhiều người thương. Thích ăn mặc đẹp, sống đàng hoàng; phúc bền.",
      "Nhà cửa gọn đẹp, đủ dùng. Mua bán nên nhờ người am hiểu, giấy tờ đứng tên rõ ràng.",
      "Hợp hành chính, nhân sự, ngoại giao, y tế, dịch vụ, trợ lý cấp cao. Làm phó giỏi; làm trưởng cần quyết hơn.",
      "Bạn bè tốt, sẵn lòng giúp. Không nên bảo lãnh hay ký thay người khác.",
      "Ra ngoài được tin cậy, có người đỡ đầu. Lời nói, trang phục chỉn chu là lợi thế.",
      "Sách nhắc da, bàng quang, đầu mặt. Bệnh thường nhẹ, chú ý dị ứng.",
      "Tiền đến từ công việc đều đặn và uy tín. Không giàu nhanh nhưng đủ; tránh đứng tên vay hộ.",
      "Con ngoan, biết giúp đỡ, thích được khen. Khen việc làm cụ thể sẽ tốt hơn khen chung chung.",
      "Bạn đời đàng hoàng, biết lo, có thể quen qua bạn bè hoặc người thân. Việc lớn nên cùng quyết.",
      "Anh chị em hòa thuận, hay giúp nhau. Có người làm cầu nối giữ nhà êm.",
    ],
    "Thiên lương": [
      "Ngay thẳng, nhân hậu, thích che chở và khuyên bảo. Gặp khó hay có lối ra; bớt lo chuyện bao đồng.",
      "Cha mẹ hiền, hay dạy điều phải, che chở nhiều. Nên nghe kinh nghiệm nhưng vẫn tự quyết.",
      "Phúc dày, tâm hướng thiện, hay gặp người tốt. Làm việc nghĩa thì càng yên.",
      "Có thể có nhà đất ông bà hoặc nhà cũ sửa lại. Hợp nơi yên, gần trường học, chùa, bệnh viện.",
      "Hợp y tế, giáo dục, luật, nghiên cứu, việc cần uy tín. Đi lên nhờ kinh nghiệm, không nhờ tranh giành.",
      "Có bạn lớn tuổi, hiểu biết, cho lời khuyên tốt. Mình cũng hay phải lo cho bạn.",
      "Ra ngoài gặp người tốt, hay qua được rủi ro. Hợp đi học, công tác, làm việc thiện.",
      "Là sao giải bệnh: có bệnh thường gặp thuốc. Sách nhắc dạ dày, tim; khám sớm thì nhẹ.",
      "Tiền đến đều, sạch, hay dùng vào việc giúp người. Không hợp làm giàu bằng mạo hiểm.",
      "Con hiền, sống có trước có sau. Làm gương tốt hơn dạy dỗ dài dòng.",
      "Bạn đời chững chạc, có thể chênh tuổi, biết lo cho nhau. Đừng cư xử như thầy với trò.",
      "Anh chị em thương nhau, có người như cha mẹ thứ hai. Nghe góp ý nhưng vẫn tự quyết.",
    ],
    "Thất sát": [
      "Gan dạ, độc lập, quyết nhanh, không ngại khó. Thành công sau thử thách; giữ bình tĩnh trước quyết định lớn.",
      "Cha mẹ nghiêm hoặc ở xa, con tự lập sớm. Nói thẳng được nhưng nên nhẹ lời.",
      "Trong lòng ít khi yên, thích tự mình làm. Vận động, thể thao giúp xả áp lực.",
      "Nhà đất tự tay gây dựng, lúc đầu khó. Tránh mua vội; hợp nơi rộng, thoáng.",
      "Hợp quân đội, công an, kỹ thuật, phẫu thuật, khởi nghiệp. Có vị trí thật khi đã qua việc khó.",
      "Bạn bè mạnh mẽ, trung thành nhưng khó bảo. Giao việc phải rõ quyền hạn.",
      "Ra ngoài có uy, gặp nhiều thử thách. Đi lại cẩn thận, tránh tranh chấp nơi đông người.",
      "Sách nhắc phổi, xương, vết thương do va chạm. Dùng máy móc, xe cộ nên đủ đồ bảo hộ.",
      "Kiếm tiền nhanh, tiêu cũng nhanh, có lúc được lớn. Đặt sẵn mức lỗ tối đa trước khi bỏ vốn.",
      "Con cứng cỏi, tự lập, hiếu động. Dạy bằng nguyên tắc nhất quán.",
      "Bạn đời mạnh mẽ, hai người cùng cá tính. Cho nhau khoảng riêng thì bền.",
      "Anh chị em mỗi người tự lập. Khi cần vẫn giúp nhau, nhưng đừng ép nhau theo ý mình.",
    ],
    "Phá quân": [
      "Thích đổi mới, dám bỏ cái cũ, sống hết mình. Đời nhiều bước ngoặt; mỗi lần thay đổi nên có sẵn tiền dự phòng.",
      "Xa cha mẹ sớm hoặc khác ý nhau. Tôn trọng khác biệt thì tình cảm tốt dần.",
      "Hay đổi thú vui, khó yên một chỗ. Việc tay chân, sáng tạo giúp tinh thần ổn.",
      "Nhà cửa bán đi mua lại, sửa sang nhiều. Tài sản tự mua về sau thường bền hơn.",
      "Hợp khởi nghiệp, xây dựng, vận tải, cải tiến, sáng tạo. Không hợp việc lặp lại mãi.",
      "Bạn bè đến rồi đi, có người làm mình tốn kém. Hợp tác nên theo từng việc, có thời hạn.",
      "Ra ngoài nhiều biến động và cơ hội mới. Hợp đi xa lập nghiệp; giữ kỹ giấy tờ và tiền dự phòng.",
      "Sách nhắc thận, tiết niệu, vết thương cũ. Sức khỏe lên xuống theo sinh hoạt, nên giữ nhịp.",
      "Tiền vào ra đều lớn, dám đầu tư. Trích phần để dành trước khi tiêu, không làm ngược lại.",
      "Con nghịch, sáng tạo, không thích khuôn phép. Cho con thử và sai trong giới hạn an toàn.",
      "Tình cảm mạnh nhưng dễ hợp tan. Hiểu nhau lâu rồi mới cưới thì tốt; đừng quyết chia tay lúc giận.",
      "Anh chị em ít ở gần, tính khác nhau. Chuyện tài sản chung nên nói rõ sớm.",
    ],
  };

  // Cung không có chính tinh: mượn chính tinh ở cung đối diện để xem.
  const VO_CHINH_DIEU = [
    "Dễ thích nghi, chịu ảnh hưởng nhiều từ môi trường và bạn bè; lúc trẻ hay đổi hướng, về sau ổn dần. Chọn đúng nơi học, nơi làm là quan trọng nhất.",
    "Duyên với cha mẹ tùy từng giai đoạn; có thể sống xa hoặc được người khác chăm sóc thêm.",
    "Phúc phải tự vun, tâm dễ đổi theo hoàn cảnh; nên có nếp sinh hoạt cố định.",
    "Nhà đất không cố định từ đầu; thuê hoặc đổi chỗ vài lần rồi mới yên.",
    "Nghề nghiệp dễ đổi hướng, hợp việc linh hoạt; nên có một kỹ năng gốc để bám.",
    "Bạn bè thay đổi theo môi trường; chọn nơi sinh hoạt tốt sẽ có bạn tốt.",
    "Ra ngoài tùy hoàn cảnh mà ứng xử; nên tìm hiểu kỹ nơi sắp đến.",
    "Sách thường coi là nhẹ về bệnh nặng; sức khỏe theo nếp sống.",
    "Nguồn tiền không cố định, lúc nhiều lúc ít; nên giữ quỹ dự phòng 3–6 tháng chi tiêu.",
    "Duyên con cái tùy giai đoạn; gần con bằng thời gian ở bên nhau.",
    "Duyên dễ đến bất ngờ, hình mẫu bạn đời chưa rõ; nên tìm hiểu đủ lâu.",
    "Anh chị em ít gần; bạn thân có khi thân như anh em.",
  ];

  // Cung có Tuần hoặc Triệt.
  const TUAN_TRIET = [
    "Tuổi trẻ hay phải làm lại từ đầu, sớm tự lập; sau 30 tuổi nhẹ dần.",
    "Có lúc xa cha mẹ hoặc việc học bị gián đoạn.",
    "Họ hàng ít gần; tự vun phúc bằng việc tốt.",
    "Nhà đất đến muộn hoặc phải đổi chỗ; giấy tờ cần kỹ.",
    "Công việc lúc đầu trắc trở, hay đổi; vững dần sau 30 tuổi.",
    "Bạn bè thay đổi, ít người giúp lâu dài.",
    "Ra ngoài hay gặp trở ngại lúc đầu; đi xa nên chuẩn bị kỹ.",
    "Sách thường coi là tốt ở cung này: bệnh nặng bớt đi.",
    "Tiền đến chậm hoặc hay đứt quãng; nên có quỹ dự phòng.",
    "Con cái đến muộn hoặc phải lo nhiều lúc nhỏ.",
    "Duyên đầu hay lỡ; cưới muộn thường ổn hơn.",
    "Anh chị em ít gần, mỗi người một nơi.",
  ];

  // Đại hạn (10 năm) đi qua cung nào thì việc của cung đó nổi lên.
  const DAI_HAN = [
    "Giai đoạn đầu đời: tính cách hình thành, học cách tự đứng.",
    "Việc cha mẹ, học hành, giấy tờ, cấp trên nổi bật.",
    "Chú ý tinh thần, họ hàng, nghỉ ngơi; phúc nhà đỡ lúc khó.",
    "Nhà cửa, đất đai, chuyển chỗ ở là việc chính.",
    "Công việc, chức vụ là trọng tâm; nên đầu tư tay nghề.",
    "Bạn bè, đồng nghiệp, khách hàng ảnh hưởng nhiều; chọn người để tin.",
    "Đi lại, đổi môi trường, mở rộng quan hệ.",
    "Giữ sức khỏe, giảm việc quá sức, sửa thói quen.",
    "Tiền bạc là việc chính: kiếm, giữ, đầu tư.",
    "Con cái, học trò, việc sáng tạo và đầu tư lâu dài.",
    "Hôn nhân, hợp tác, sống chung là việc chính.",
    "Anh em, bạn thân, việc làm chung; học cách chia sẻ.",
  ];

  // Thân đóng ở cung nào thì nửa đời sau (khoảng sau 30 tuổi) nghiêng về việc của cung đó.
  const THAN_CU = {
    "Mệnh": "Mệnh và Thân cùng chỗ: tính cách và cách hành động là một, kiên định, tự làm tự chịu. Tốt xấu của cung Mệnh đều rõ hơn người khác.",
    "Phúc đức": "Nửa đời sau dựa nhiều vào phúc nhà và lối sống; coi trọng tinh thần, họ hàng, việc thờ cúng.",
    "Quan lộc": "Nửa đời sau lấy công việc làm trọng tâm; thành bại gắn với nghề và cách làm việc.",
    "Thiên di": "Nửa đời sau hay đi, chịu ảnh hưởng của môi trường bên ngoài; ra ngoài nhiều thì trưởng thành nhanh.",
    "Tài bạch": "Nửa đời sau quan tâm nhiều tới tiền bạc, giỏi xoay xở; cách kiếm và giữ tiền quyết định sự yên ổn.",
    "Phu thê": "Bạn đời và gia đình nhỏ ảnh hưởng lớn tới nửa đời sau; chọn người đồng hành là việc quan trọng nhất.",
  };

  const TU_HOA = {
    "Hóa lộc": ["Có duyên, dễ gặp may, biết kiếm và biết hưởng.", "Được cha mẹ, người trên giúp về vật chất.", "Tinh thần thoải mái, có lộc ăn, được nhờ họ hàng.", "Lợi mua nhà, tích lũy tài sản, nhà vui vẻ.", "Công việc có cơ hội, dễ được trả công tốt.", "Bạn bè mang lại lợi lộc; mình cũng hay chi cho bạn.", "Ra ngoài gặp lộc, hợp làm ăn xa.", "Ăn ngon ngủ tốt; chú ý cân nặng.", "Chỗ rất hợp: tiền vào thuận, có nhiều nguồn.", "Con cái đem lại niềm vui; đầu tư cho con có kết quả.", "Bạn đời có lộc, giúp nhau làm ăn.", "Anh chị em giúp về tiền bạc; làm chung có lợi nếu rõ ràng."],
    "Hóa quyền": ["Thích tự quyết, có năng lực điều hành; tránh áp đặt.", "Cha mẹ hay quyết thay; cần thỏa thuận ranh giới.", "Ý chí mạnh, khó nghỉ ngơi; nên giảm đòi hỏi bản thân.", "Có quyền quyết về nhà đất, dám mua lớn.", "Chỗ rất hợp: dễ lên chức, được giao việc lớn.", "Bạn bè, cấp dưới mạnh mẽ, dễ tranh phần quyết; nên phân vai rõ.", "Ra ngoài có uy, nói có người nghe.", "Làm quá sức dễ mệt; cần lịch nghỉ.", "Nắm quyền chi tiêu, kiếm tiền bằng năng lực quản lý.", "Con có chủ kiến mạnh; nên hướng dẫn hơn là ra lệnh.", "Bạn đời muốn làm chủ; chia việc rõ ràng thì êm.", "Có người đứng đầu, hay quyết thay cả nhà."],
    "Hóa khoa": ["Nhã nhặn, ham học, được tiếng tốt; gặp khó có người gỡ.", "Cha mẹ coi trọng học hành, nhà có tiếng tốt.", "Tâm sáng, thích học hỏi; phúc giúp qua khó.", "Nhà cửa ngăn nắp, giấy tờ rõ ràng.", "Được công nhận nhờ chuyên môn, bằng cấp.", "Có bạn hiểu biết, giúp bằng lời khuyên.", "Ra ngoài được quý, hợp học tập, thi cử xa nhà.", "Dễ gặp thầy gặp thuốc, phát hiện bệnh sớm.", "Tiền đến từ nghề nghiệp, tiếng tốt; tiêu có kế hoạch.", "Con chăm học, được khen.", "Bạn đời cư xử nhã nhặn; mâu thuẫn dễ hòa giải.", "Anh chị em hòa nhã, giúp nhau học hành."],
    "Hóa kỵ": ["Hay lo nghĩ, tự làm khó mình; bù lại kiên trì với điều đã chọn.", "Dễ hiểu lầm với cha mẹ hoặc phải lo cho cha mẹ nhiều.", "Khó yên trong lòng; nên hạn chế ôm việc và thức khuya.", "Nhà đất dễ vướng giấy tờ, sửa chữa; kiểm tra kỹ trước khi mua.", "Công việc áp lực, hay phải làm lại; cẩn thận giấy tờ và lời nói nơi làm.", "Dễ phiền lòng vì bạn bè, cấp dưới; không nên bảo lãnh, cho vay lớn.", "Ra ngoài hay gặp trục trặc; chuẩn bị kỹ trước khi đi.", "Có bệnh dễ kéo dài nếu chủ quan; nên khám sớm.", "Tiền dễ kẹt hoặc hao; tránh vay nóng, ghi rõ từng khoản.", "Lo lắng nhiều cho con; bớt kỳ vọng, tăng thời gian trò chuyện.", "Dễ hiểu lầm, giận lâu; nên nói chuyện trong ngày.", "Dễ mắc mớ vì tiền hoặc lời nói; nên tách bạch từ đầu."],
  };

  // Các cặp sao hay đi cùng; chỉ cần có một sao trong cặp là áp dụng, đủ cặp thì rõ hơn.
  const CAP = {
    "Kình dương, Đà la": { sao: ["Kình dương", "Đà la"], tot: false, cung: ["Cứng cỏi, dễ va chạm hoặc chậm mà dai; cần rèn tính nhẫn.", "Dễ khác ý với cha mẹ; nên nhường lời.", "Lòng ít yên, hay tự gây áp lực.", "Nhà đất dễ tranh chấp, sửa chữa; xem kỹ ranh giới.", "Nghề phải cạnh tranh hoặc dùng máy móc, dao kéo; gặp cản trở rồi mới lên.", "Dễ bị bạn bè, cấp dưới gây khó; chọn người kỹ.", "Đi lại cẩn thận, tránh cãi vã ngoài đường.", "Phòng va chạm, trầy xước.", "Kiếm tiền phải giành giật, thu nợ chậm.", "Con bướng, hiếu động; cần kiên nhẫn.", "Hay cãi hoặc cưới chậm; học cách nhường.", "Anh em ít hợp; tránh chung tiền."] },
    "Hỏa tinh, Linh tinh": { sao: ["Hỏa tinh", "Linh tinh"], tot: false, cung: ["Nóng nhanh hoặc nóng ngầm, làm việc nhanh; chú ý ngủ đủ.", "Không khí trong nhà dễ nóng; tránh trả lời khi giận.", "Dễ bồn chồn, khó ngủ; nên tập thở, vận động.", "Chú ý điện, lửa, bếp trong nhà.", "Việc đến dồn dập; hợp môi trường nhanh, kỹ thuật, điện lửa.", "Bạn bè thân nhanh, giận nhanh.", "Đi lại dễ gặp chuyện đột ngột; tránh phóng nhanh.", "Phòng bỏng, sốt, bệnh đến nhanh; xử lý sớm.", "Tiền đến đột ngột, đi cũng đột ngột.", "Con nóng tính, hiếu động; chú ý an toàn trong nhà.", "Yêu nhanh, giận nhanh; để nguội rồi hãy nói.", "Anh em nóng tính, nói xong lại thôi."] },
    "Địa không, Địa kiếp": { sao: ["Địa không", "Địa kiếp"], tot: false, cung: ["Có lúc lên nhanh xuống nhanh; suy nghĩ khác người, hợp sáng tạo.", "Duyên với cha mẹ có lúc gián đoạn; ở xa vẫn nên giữ liên lạc.", "Hay thấy trống trải; việc thiện, đời sống tinh thần giúp cân bằng.", "Nhà đất khó giữ lâu; tránh vay lớn để mua.", "Nghề dễ gián đoạn; nên có kỹ năng dự phòng.", "Dễ mất tiền vì bạn; không bảo lãnh.", "Ra ngoài dễ mất đồ, lỡ việc; giữ đồ cẩn thận.", "Phòng rủi ro bất ngờ; nên có bảo hiểm.", "Tiền dễ thủng túi; tránh đánh cược, để riêng quỹ dự phòng.", "Con đến muộn hoặc phải lo nhiều; cần kiên nhẫn.", "Tình cảm có lúc hụt hẫng; đừng đòi hỏi hoàn hảo.", "Anh em ít nhờ được lúc ngặt; đừng đặt hết hy vọng."] },
    "Tả phù, Hữu bật": { sao: ["Tả phù", "Hữu bật"], tot: true, cung: ["Có người giúp, giỏi phối hợp.", "Được nhiều người lớn đỡ đần.", "Họ hàng đông, giúp nhau.", "Có người giúp mua, giữ nhà.", "Có cộng sự tốt, làm nhóm hiệu quả.", "Bạn bè, người giúp việc đắc lực.", "Ra ngoài có người giúp.", "Khi ốm có người chăm.", "Có người mách mối, góp sức làm ăn.", "Con biết giúp đỡ cha mẹ.", "Hay có người thứ ba góp ý chuyện hai người; nên tự quyết với nhau.", "Anh chị em giúp nhau nhiều."] },
    "Thiên khôi, Thiên việt": { sao: ["Thiên khôi", "Thiên việt"], tot: true, cung: ["Dễ được đề bạt, có quý nhân.", "Cha mẹ có uy tín, nâng đỡ con.", "Hay gặp may lúc cần.", "Nhờ người giỏi mà mua bán êm.", "Được cấp trên chú ý, thi tuyển thuận.", "Có bạn giỏi, có vị thế.", "Ra ngoài gặp người nâng đỡ.", "Gặp được thầy thuốc giỏi.", "Được giao nguồn tiền, quỹ quan trọng.", "Con học khá, có tiếng.", "Bạn đời có học, có vị trí.", "Có anh chị em thành đạt."] },
    "Văn xương, Văn khúc": { sao: ["Văn xương", "Văn Khúc"], tot: true, cung: ["Ham học, khéo nói, có năng khiếu.", "Cha mẹ có học, coi trọng chữ nghĩa.", "Thích sách vở, nghệ thuật; tâm hồn phong phú.", "Nhà gọn đẹp, nhiều sách vở.", "Hợp nghề viết, nói, nghệ thuật, giấy tờ.", "Có bạn hiểu biết, tài hoa.", "Ra ngoài khéo ăn nói, được mến.", "Nhạy cảm, hay nghĩ; tránh thức khuya.", "Kiếm tiền bằng chữ nghĩa, tay nghề.", "Con sáng dạ, có năng khiếu.", "Bạn đời khéo nói, lãng mạn.", "Anh chị em có người học giỏi."] },
    "Đào hoa, Hồng loan, Thiên hỷ": { sao: ["Đào hoa", "Hồng loan", "Thiên hỷ"], tot: true, cung: ["Vui vẻ, có duyên, dễ gây thiện cảm.", "Nhà nhiều tin vui, cha mẹ quảng giao.", "Tinh thần tươi trẻ, thích cái đẹp.", "Nhà vui, hay có khách.", "Hợp nghề tiếp khách, làm đẹp, nghệ thuật.", "Bạn bè khác giới nhiều; giữ giới hạn rõ.", "Ra ngoài được mến, dễ quen bạn đời.", "Chú ý sức khỏe sinh sản, khám định kỳ.", "Chi nhiều cho làm đẹp, giao tế.", "Con xinh xắn, vui vẻ.", "Duyên đến sớm, vợ chồng tình cảm.", "Anh chị em vui vẻ, có tin cưới hỏi."] },
    "Lộc tồn, Thiên mã": { sao: ["Lộc tồn", "Thiên mã"], tot: true, cung: ["Chăm làm, biết tích lũy hoặc hay đi mà có lộc.", "Cha mẹ biết lo xa hoặc hay đi làm xa.", "Phúc bền, thích đi đây đó.", "Nhà đất giữ được, hoặc có nhà ở nhiều nơi.", "Công việc ổn định, hoặc phải đi lại nhiều.", "Bạn bè giúp mối làm ăn.", "Đi xa có lợi, hợp buôn bán, vận tải.", "Sức bền khá; chú ý tay chân khi đi lại.", "Chỗ rất hợp: tiền đều, càng đi càng có.", "Con tự lập, có thể học hoặc làm xa.", "Bạn đời chịu khó, có thể quê xa.", "Anh chị em mỗi người một nơi, vẫn giúp được."] },
    // Bổ sung (v1.38): các bộ phụ tinh hay gặp, mỗi bộ một câu cho từng cung. Viết theo nghĩa phổ biến trong sách Tử Vi Việt Nam.
    "Thiên hình": { sao: ["Thiên hình"], tot: false, cung: ["Nghiêm, thẳng, ghét sai trái; đắc địa thì hợp ngành luật, y, quân đội, công an.", "Cha mẹ nghiêm khắc, kỷ luật trong nhà cao.", "Hay tự xét mình gắt gao; nên bớt khắt khe với bản thân.", "Nhà đất dễ dính giấy tờ, kiện cáo; làm thủ tục cho đủ.", "Hợp việc có quy định chặt, kỹ thuật, pháp lý; cẩn thận sai phạm.", "Bạn bè, cấp dưới dễ va chạm; nói rõ quy tắc từ đầu.", "Đi xa nên giữ an toàn, tránh tranh cãi nơi lạ.", "Dễ phải chữa trị bằng dao kéo, va quệt; nên khám định kỳ.", "Tiền bạc dễ dính phạt, tranh chấp; giữ chứng từ.", "Dạy con nghiêm; nên mềm hơn để con dễ nói.", "Vợ chồng dễ nặng lời; nên hạ giọng khi bất đồng.", "Anh em thẳng tính, dễ va nhau; nhường một bước thì yên."] },
    "Thiên riêu": { sao: ["Thiên riêu"], tot: false, cung: ["Đa tình, thích vui; giữ chừng mực thì có duyên mà không lụy.", "Cha mẹ quảng giao, có lúc vì tình cảm mà lo.", "Tâm hay xao động vì cảm xúc; nên có thú vui lành mạnh.", "Nhà hay có người lui tới; giữ nề nếp trong nhà.", "Công việc gặp lời ra tiếng vào; tách bạch việc chung, việc riêng.", "Bạn bè rủ rê vui chơi nhiều; chọn bạn mà chơi.", "Ra ngoài dễ có duyên, dễ vướng chuyện tình cảm.", "Chú ý giấc ngủ, ăn uống điều độ.", "Tiền dễ tiêu vào vui chơi, quà cáp; nên đặt giới hạn.", "Con cái có duyên, nghệ sĩ; để ý bạn bè của con.", "Duyên đến nhiều; giữ lòng chung thủy thì êm.", "Anh em thích vui; tránh chuyện tiền bạc vì cả nể."] },
    "Đại hao, Tiểu hao": { sao: ["Đại hao", "Tiểu hao"], tot: false, cung: ["Tiêu rộng tay, ít giữ; đắc địa thì dám chi cho việc lớn.", "Cha mẹ có lúc hao của; con nên đỡ đần.", "Phúc dễ hao; làm việc thiện thì giữ được.", "Nhà đất hay sửa chữa, đổi chỗ; tính trước chi phí.", "Công việc tốn kém, hay đổi; có kế hoạch tài chính thì đỡ.", "Hay giúp bạn rồi mất của; cho vay ít thôi.", "Đi xa tốn kém, dễ mất đồ; giữ hành lý cẩn thận.", "Sức khỏe hao vì làm quá; nên nghỉ đủ.", "Tiền vào ra nhanh, khó tích; nên để dành tự động mỗi tháng.", "Lo cho con tốn kém, đáng đồng tiền.", "Hai người cùng tiêu nhiều; thống nhất chuyện chi tiêu.", "Anh em hay nhờ tiền; giúp trong sức mình."] },
    "Tang môn, Bạch hổ": { sao: ["Tang môn", "Bạch hổ"], tot: false, cung: ["Cứng cỏi, dám làm, có lúc buồn lặng; đắc địa thì có uy.", "Nên quan tâm sức khỏe cha mẹ nhiều hơn.", "Lòng hay mang nỗi buồn cũ; nên nói ra với người tin cậy.", "Nhà đất cần xem kỹ giấy tờ; chú ý an toàn điện, nước.", "Việc nặng, áp lực, có quyền; tránh nóng vội.", "Bạn bè, cấp dưới có lúc làm phiền lòng.", "Đi xa nên cẩn thận đường sá.", "Dễ đau nhức, va chạm; đi lại cẩn thận.", "Kiếm tiền vất vả; tránh đầu tư liều.", "Lo cho con nhiều; để ý sức khỏe con nhỏ.", "Vợ chồng có lúc lạnh nhạt; nên dành thời gian cho nhau.", "Anh em xa cách hoặc có người phải lo nhiều."] },
    "Thiên khốc, Thiên hư": { sao: ["Thiên khốc", "Thiên hư"], tot: false, cung: ["Đa sầu, nhạy cảm, ăn nói có sức nặng; đắc địa thì hợp nghề dùng lời.", "Ít gần cha mẹ hoặc hay lo cho cha mẹ.", "Hay buồn vô cớ; nên có lịch sinh hoạt đều và vận động.", "Nhà cửa dễ xuống cấp; sửa sớm đỡ tốn.", "Công việc có lúc hụt hẫng; kiên trì thì qua.", "Bạn bè hứa nhiều làm ít; tự lo phần mình.", "Xa nhà dễ nhớ nhà, cô đơn.", "Chú ý hô hấp, giữ ấm khi trời lạnh.", "Tiền dễ hụt so với tính toán; nên dự phòng.", "Lo nghĩ về con nhiều; nói chuyện với con thường xuyên.", "Dễ buồn trong tình cảm; nói thật lòng với nhau.", "Anh em ít nhờ được; giữ hòa khí."] },
    "Cô thần, Quả tú": { sao: ["Cô thần", "Quả tú"], tot: false, cung: ["Thích tự lập, kín đáo, hay một mình; nên mở lòng hơn.", "Ít gần gũi cha mẹ hoặc sống xa nhà sớm.", "Thích yên tĩnh, hợp tu tập, đọc sách.", "Có nhà riêng nhưng ít người qua lại.", "Làm việc độc lập tốt hơn làm nhóm.", "Ít bạn thân; quý chất hơn lượng.", "Đi xa hay đi một mình, tự lo tốt.", "Chú ý tinh thần, tránh sống khép kín quá.", "Tự kiếm tự giữ, ít chung vốn với ai.", "Ít con hoặc con sống xa; giữ liên lạc.", "Duyên đến muộn hoặc vợ chồng mỗi người một việc; cần thời gian cho nhau.", "Anh em ít, mỗi người một nơi."] },
    "Long trì, Phượng các": { sao: ["Long trì", "Phượng các"], tot: true, cung: ["Ngoại hình ưa nhìn, có khiếu thẩm mỹ, được nể.", "Cha mẹ có danh, nhà có nền nếp.", "Phúc tốt, dòng họ có người hiển đạt.", "Nhà cửa đẹp, hay sửa sang, trang trí.", "Hợp nghề thiết kế, nghệ thuật, được khen thưởng.", "Bạn bè lịch sự, có địa vị.", "Ra ngoài có tiếng tốt, được mời mọc.", "Ít bệnh vặt, hồi phục nhanh.", "Kiếm tiền nhờ tay nghề, sự tinh tế.", "Con cái sáng sủa, có năng khiếu.", "Vợ chồng xứng đôi, cưới hỏi có lễ.", "Anh em hòa thuận, có người khá."] },
    "Tam thai, Bát tọa": { sao: ["Tam thai", "Bát tọa"], tot: true, cung: ["Đường hoàng, có địa vị, được trọng.", "Cha mẹ có chỗ đứng trong xã hội.", "Phúc dày, được che chở.", "Nhà cửa khang trang, rộng rãi.", "Công danh lên đều, có chức vị.", "Có người dưới quyền tin cậy.", "Đi đâu cũng được tiếp đón tử tế.", "Sức khỏe ổn, có người chăm.", "Tiền bạc vững nhờ địa vị.", "Con cái có chí, thành đạt.", "Hôn nhân được hai họ trọng.", "Anh em có người làm nên."] },
    "Ân quang, Thiên quý": { sao: ["Ân quang", "Thiên quý"], tot: true, cung: ["Biết ơn, sống tình nghĩa nên hay được giúp.", "Được cha mẹ thương, hưởng ơn cha mẹ.", "Phúc từ ông bà để lại, gặp khó có người gỡ.", "Được cho, tặng hoặc hưởng nhà đất.", "Được cấp trên nâng đỡ, khen thưởng.", "Có bạn bè trọng nghĩa.", "Ra ngoài gặp người tốt giúp.", "Gặp thầy giỏi khi ốm.", "Có lộc được cho, được thưởng.", "Con cái hiếu thảo.", "Vợ chồng biết ơn nhau, bền chặt.", "Anh em đùm bọc."] },
    "Thai phụ, Phong cáo": { sao: ["Thai phụ", "Phong cáo"], tot: true, cung: ["Có danh tiếng, giấy tờ, bằng cấp thuận.", "Cha mẹ có bằng cấp, được khen thưởng.", "Dòng họ có người được vinh danh.", "Giấy tờ nhà đất rõ ràng.", "Thăng chức, nhận bằng khen, chứng chỉ.", "Được bạn bè giới thiệu việc tốt.", "Ra ngoài được biết tên, có uy tín.", "Thủ tục khám chữa thuận.", "Tiền đến từ danh tiếng, giấy phép.", "Con cái học hành có bằng cấp.", "Cưới hỏi đủ lễ, giấy tờ suôn sẻ.", "Anh em có người có danh."] },
    "Thiên quan, Thiên phúc": { sao: ["Thiên quan", "Thiên phúc"], tot: true, cung: ["Hiền, có tâm linh, gặp nạn hóa lành.", "Cha mẹ hiền đức.", "Phúc đức tốt, hợp việc thiện, tâm linh.", "Nhà yên ổn, có bàn thờ chu đáo.", "Công việc có quý nhân, ít tai tiếng.", "Bạn bè tốt bụng.", "Đi xa bình an.", "Bệnh gặp thuốc, chóng khỏi.", "Tiền bạc đến chính đáng, bền.", "Con cái ngoan, có phúc.", "Vợ chồng hiền hòa.", "Anh em thương nhau."] },
    "Thiên giải, Địa giải, Giải thần": { sao: ["Thiên giải", "Địa giải", "Giải thần"], tot: true, cung: ["Gặp khó thường có lối ra; biết hòa giải.", "Chuyện với cha mẹ dễ gỡ.", "Phúc giúp tai qua nạn khỏi.", "Rắc rối nhà đất có cách giải quyết.", "Việc vướng thì có người gỡ.", "Bất hòa với bạn dễ làm lành.", "Đi xa gặp trở ngại cũng qua.", "Bệnh nhẹ đi, dễ chữa.", "Nợ nần, tranh chấp tiền dễ dàn xếp.", "Lo về con rồi cũng yên.", "Vợ chồng giận nhau mau làm lành.", "Anh em hiểu lầm dễ giải."] },
  };

  // 24 cặp chính tinh có thể đứng chung một cung.
  const DONG_CUNG = [
    [["Tử vi", "Thiên phủ"], "Tử Phủ", "Vua và kho cùng chỗ: chững chạc, biết tổ chức, giữ của; dễ cô độc nếu thiếu người giúp."],
    [["Tử vi", "Tham lang"], "Tử Tham", "Có duyên, đa tài, thích hưởng thụ; hợp nghệ thuật, đời sống tinh thần; cần kỷ luật."],
    [["Tử vi", "Thiên tướng"], "Tử Tướng", "Có chí, có người phò tá nhưng đầu đời hay gặp rào cản; tự vượt rồi mới lên."],
    [["Tử vi", "Phá quân"], "Tử Phá", "Dám bỏ cũ làm mới, có uy; khó chịu khi bị gò bó."],
    [["Tử vi", "Thất sát"], "Tử Sát", "Uy mạnh, quyết đoán; hợp vai trò tự chịu trách nhiệm."],
    [["Thiên cơ", "Thiên lương"], "Cơ Lương", "Vừa mưu trí vừa nhân hậu; hợp tư vấn, giáo dục, y tế."],
    [["Thiên cơ", "Cự môn"], "Cơ Cự", "Thông minh, giỏi lý lẽ, chuyên môn sâu; tránh tự mãn và đổi việc liên tục."],
    [["Thiên cơ", "Thái âm"], "Cơ Nguyệt", "Nhạy, khéo, đa cảm; hợp dịch vụ, du lịch, sáng tạo; lòng hay đổi."],
    [["Thiên đồng", "Thái âm"], "Đồng Nguyệt", "Hiền, tinh tế, có duyên; ở Tý đẹp hơn ở Ngọ."],
    [["Thiên đồng", "Cự môn"], "Đồng Cự", "Trong lòng hay mâu thuẫn, nói ra khó hòa; nên bám một việc tới cùng."],
    [["Thiên đồng", "Thiên lương"], "Đồng Lương", "Nhân hậu, thong thả, được che chở; hợp giáo dục, y tế, việc xã hội."],
    [["Thái Dương", "Thái âm"], "Nhật Nguyệt", "Mặt trời, mặt trăng cùng chỗ: lúc sôi nổi lúc trầm, nhiều tài; nên chọn một hướng."],
    [["Thái Dương", "Cự môn"], "Cự Nhật", "Ăn nói, tiếng tăm; ở Dần sáng hơn ở Thân; hợp truyền thông, dạy học, ngoại giao."],
    [["Thái Dương", "Thiên lương"], "Dương Lương", "Ngay thẳng, học khá, có tiếng; ở Mão sáng hơn ở Dậu."],
    [["Vũ khúc", "Thiên phủ"], "Vũ Phủ", "Giỏi kiếm và giữ tiền, chắc chắn; hợp tài chính, quản trị."],
    [["Vũ khúc", "Thiên tướng"], "Vũ Tướng", "Vừa quyết vừa biết phối hợp; hợp quản lý, kinh doanh ổn định."],
    [["Vũ khúc", "Thất sát"], "Vũ Sát", "Gan, mạnh, dễ va chạm vì tiền; hợp kỹ thuật, quân đội, công an."],
    [["Vũ khúc", "Tham lang"], "Vũ Tham", "Lúc trẻ vất vả, sau 30 tuổi khá dần; hợp kinh doanh."],
    [["Vũ khúc", "Phá quân"], "Vũ Phá", "Dám bỏ vốn, tiền vào ra nhiều; nên có tay nghề hoặc kỹ thuật làm gốc."],
    [["Liêm trinh", "Thiên phủ"], "Liêm Phủ", "Vừa nguyên tắc vừa biết giữ gìn; hợp quản lý, tài chính, luật."],
    [["Liêm trinh", "Thiên tướng"], "Liêm Tướng", "Có trách nhiệm, làm theo quy củ; hợp hành chính, pháp lý."],
    [["Liêm trinh", "Thất sát"], "Liêm Sát", "Chịu khó, lập nghiệp bằng sức mình; cẩn thận đi lại và giấy tờ."],
    [["Liêm trinh", "Tham lang"], "Liêm Tham", "Cá tính, nhiều ham muốn, hai sao đều yếu ở đây; cần kỷ luật và bạn tốt."],
    [["Liêm trinh", "Phá quân"], "Liêm Phá", "Dám làm, đổi mới mạnh, đời nhiều biến động; tránh đường tắt."],
  ];

  const khoa = (s) => String(s || "").normalize("NFC").toLowerCase().trim();
  const viTri = new Map(CUNG.map((c, i) => [khoa(c), i]));
  const idx = (cung) => viTri.get(khoa(cung)) ?? -1;
  const chinhMap = new Map(Object.entries(CHINH_TINH).map(([k, v]) => [khoa(k), v]));
  const hoaMap = new Map(Object.entries(TU_HOA).map(([k, v]) => [khoa(k), v]));

  const api = Object.freeze({
    VERSION, CUNG, CUNG_Y, THAN_CU, CAP, DONG_CUNG,
    tenCung: (cung) => CUNG[idx(cung)] || String(cung || ""),
    yCung: (cung) => CUNG_Y[CUNG[idx(cung)]] || "",
    chinhTinh: (sao, cung) => chinhMap.get(khoa(sao))?.[idx(cung)] || "",
    voChinhDieu: (cung) => VO_CHINH_DIEU[idx(cung)] || "",
    tuanTriet: (cung) => TUAN_TRIET[idx(cung)] || "",
    daiHan: (cung) => DAI_HAN[idx(cung)] || "",
    thanCu: (cung) => THAN_CU[CUNG[idx(cung)]] || "",
    tuHoa: (hoa, cung) => hoaMap.get(khoa(hoa))?.[idx(cung)] || "",
    // Các cặp sao có mặt trong cung (tenSao: danh sách tên sao của cung).
    cap: (tenSao, cung) => {
      const co = new Set(tenSao.map(khoa));
      return Object.entries(CAP).map(([ten, c]) => ({ ten, tot: c.tot, y: c.cung[idx(cung)], co: c.sao.filter((s) => co.has(khoa(s))), du: c.sao.every((s) => co.has(khoa(s))) })).filter((c) => c.co.length && c.y);
    },
    dongCung: (tenSao) => {
      const co = new Set(tenSao.map(khoa));
      const o = DONG_CUNG.find(([hai]) => hai.every((s) => co.has(khoa(s))));
      return o ? { ten: o[1], y: o[2] } : null;
    },
  });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LuanCung = api;
})(typeof window !== "undefined" ? window : globalThis);
