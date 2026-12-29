/* Văn tế, kinh và lời sách gia lễ cổ: phần lời chép từ Wikisource tiếng Việt (tác phẩm đã thuộc phạm vi công cộng).
   Cách dùng và giải nghĩa do ứng dụng viết. Nạp trước van-co.js. */
(function (root) {
  "use strict";
  const bai = [
    {
      "id": "bat-nha-tam-kinh",
      "ten": "Bát-nhã tâm kinh (âm và bản dịch Trần Trọng Kim)",
      "nguon": "https://vi.wikisource.org/wiki/B%C3%A1t-nh%C3%A3_ba-la-m%E1%BA%ADt-%C4%91a_t%C3%A2m_kinh",
      "tenNguon": "Bát-nhã ba-la-mật-đa tâm kinh, Trần Trọng Kim dịch",
      "loi": "Quan Tự-tại Bồ-tát hành thâm Bát-nhã Ba-la-mật-đa thời, chiếu kiến ngũ-uẩn giai không, độ nhất thiết khổ ách.\nXá-lị-tử, sắc bất dị không, không bất dị sắc; sắc tức thị không, không tức thị sắc.\nThụ, tưởng, hành, thức diệc phục như thị.\nXá-lị-tử, thị chư pháp không tướng: bất sinh bất diệc, bất cấu bất tĩnh, bất tăng bất giảm.\nThị cố: không trung vô sắc, vô thụ, tưởng, hành, thức; vô nhỡn, nhĩ, tị, thiệt, thân, ý; vô sắc, thanh, hương, vị, xúc, pháp; vô nhỡn-giới, nãi chí vô ý-thức giới; vô vô-minh, diệc vô vô-minh tận, nãi chí vô lão-tử, diệc vô lão-tử tận; vô Khổ, Tập, Diệt, Đạo; vô trí, diệc vô đắc.\nDĩ vô sở đắc cố, Bồ-đề tát-đóa y Bát-nhã Ba la-mật-đa cố, tâm vô khuể-ngại, vô khuể-ngại cố, vô hữu khủng-bố, viễn ly điên-đảo mộng-tưởng, cứu-cánh niết-bàn.\nTam thế chư Phật y Bát-nhã Ba-la-mật-đa cố, đắc a-nậu-đa-la tam-diểu tam-bồ-đề.\nCố tri Bát-nhã Ba-la-mật-đa, thị đại thần chú, thị đại minh chú, thị vô thượng chú, thị vô đẳng đẳng chú, năng trừ nhất thiết khổ, chân thực bất hư.\nCố thuyết Bát-nhã Ba-la-mật-đa chú, tức thuyết chú viết: Yết-đế, yết-đế, ba-la-yết-đế.\nBồ-đề tát-bà-ha!\n\nQuan Tự-tại Bồ-tát, khi thi-hành phép Bát-nhã Ba-la-mật-đa (Trí-tuệ độ) thấy rõ ngũ-uẩn đều không, đem tế-độ hết thảy những khổ ách.\nHỡi Xá-lị-tự, sắc chẳng khác không, không chẳng khác sắc; sắc là không, không là sắc.\nThụ, tưởng, hành, thức cũng thế cả.\nHỡi Xá-lị-tử, ấy là cái không-tướng của chư pháp: không sinh không diệt, không cáu-bẩn, không trong-sạch, không thêm không bớt.\nBởi vậy trong « không » không có sắc, không có thụ, tưởng, hành, thức; không có mắt, tai, mũi, lưỡi, thân, ý; không có sắc, thanh, hương, vị, xúc, pháp; không có nhỡn-giới đến cả không có ý-thức-giới; không có vô-minh mà cũng không có cái hết vô-minh, đến cả không có lão-tử mà cũng không có cái hết lão-tử; không có Khổ, Tập, Diệt, Đạo; không có trí mà cũng không có cái gì là đắc.\nVì không có cái sở-đắc, Bồ-đề tát-đóa (Bồ-tát) theo Bát-nhã Ba-la-mật-đa, lòng không vướng-víu chướng-ngại, vì không vướng-víu chướng-ngại, cho nên không sợ-hãi, xa-lìa những điều điên-đảo mộng-tưởng, cứu-cánh là niết-bàn.\nChư Phật trong tam thế theo Bát-nhã Ba-la-mật-đa mà được vô-thượng chính-đẳng chính-giác.\nCho nên biết rằng Bát-nhã Ba-la-mật-đa là đại thần chú, là đại minh chú, là vô thượng chú, là vô đẳng đẳng chú, có thể trừ được hết thảy cái khổ, chân-thực không lầm.\nCho nên nói Bát-nhã Ba-la-mật-đa chú, thì nói chú rằng: Yết-đế, yết-đế, ba-la-yết-đế, ba-la-tăng yết-đế, Bồ-đề tát-bà-ha",
      "cachDung": [
        "Thường tụng cuối thời kinh, trong lễ cầu an, cầu siêu, ngày giỗ theo nếp nhà Phật.",
        "Khổ đầu là âm Hán Việt, khổ sau là lời dịch. Khi tụng ở chùa nên theo bản của chùa."
      ],
      "nghia": "Quán thấy năm uẩn đều không thì lòng không vướng mắc, không sợ hãi, lìa xa mộng tưởng đảo điên.",
      "diBan": "Bản chép trên Wikisource có chỗ khác bản tụng quen: «bất sinh bất diệc» (thường tụng «bất diệt»), «bất cấu bất tĩnh» («bất tịnh»), và phần âm của câu chú thiếu «ba-la-tăng yết-đế», phần dịch có đủ. Giữ nguyên như nguồn."
    },
    {
      "id": "gia-le-le-tang",
      "ten": "Gia lễ giản yếu: Lễ tang",
      "nguon": "https://vi.wikisource.org/wiki/Gia_l%E1%BB%85_gi%E1%BA%A3n_y%E1%BA%BFu/L%E1%BB%85_tang",
      "tenNguon": "Gia lễ giản yếu, Lễ tang (Dương Bá Trạc)",
      "loi": "Khi rủi trong nhà có tang thì sửa soạn áo quan đồ liệm cẩn thận rồi làm lễ nhập quan, xong sửa soạn đủ đồ tang-phục cho cả người nhà. Theo như phục-chế, con thì mũ sô, áo gai, giây lưng chuối; cháu thì mũ vải to, áo vải to; anh em thì khăn vải trắng, áo vải trắng, mặc vào đâu đấy cả rồi làm lễ thành phục; trước khi đem táng một giờ thì làm lễ đem táng; táng xong đến ngày thứ ba thì làm lễ ngu; (an vi) sau khi mất trăm ngày thì làm lễ tốt khốc; dỗ đầu thì làm lễ tiểu-tường; dỗ hết thì làm lễ đại-tường; sau dỗ hết ba tháng thì cả người nhà đều bỏ đồ để tang rồi làm lễ trừ-phục.\n\nĐem táng nên theo cổ lễ ta, hoặc có trướng đối của các người phúng viếng thì dẫn đi trước, nếu không có thì thôi; thứ đến cái bàn trên để minh tinh (tức là chức tước danh hiệu người chết đề vô tấm lụa hoặc vải dài) phép đề minh tinh là để tỏ cho thiên hạ biết người chết là ai, nên phải đề rõ cả chức tước, họ, tên, tên hiệu người chết, đàn bà thì phải đề rõ cả là vợ lớn hoặc vợ kế hoặc vợ thứ ông mỗ; như không có bàn thì buộc vô một cây tre nhỏ vác đi cũng được; thứ đến cái bàn trên để cái khung ảnh người chết và bàn chè, quả dầu, đài rượu, như không có bàn thì một người bưng cao một cái khung ảnh mang đi cũng được; thứ đến quan tài để trên bộ đòn đại-dư, con cháu anh em cùng người đi đưa đám đều đi theo sau đại dư lặng-lẽ chỉnh tề, tỏ ra vẻ ràu rĩ thương xót, không được nói năng trò chuyện, chạy ngang chạy dọc, mà đến cả khóc lóc om-sòm cũng không nên. Như ở nơi không sẵn đòn đại-dư thì hoặc dùng xe đưa đám, hoặc dùng xong-loan đưa đám cũng được; cốt phải giữ đừng làm những trò lố lăng không hợp lễ mà không có ý nghĩa gì về việc tang như kèn trống, nhạc tây, nhạc tầu, phường tuồng đóng đám v. v. lại đừng làm những sự vô ích mà thêm tiết-đọc như mâm bánh, mâm sôi, mâm thịt quay v. v.\n\nTrong khi có việc tang nhất thiết không nên đãi cỗ đãi bàn khách-khứa gì cả, vì làm như thế mất hẳn ý nghĩa về việc tang, nhà có tang mà chỉ tịu tít lo sự làm cỗ làm bàn, tiếp đãi hầu hạ khách khứa thì còn bụng nào thương tiếc tới người chết, người đến đám tang phúng viếng mà nỡ lòng ngồi ăn uống, say-sưa vui vẻ thì còn gì lương-tâm, không phải lúc đãi khách mà đem đãi khách, khách không phải lúc đáng ngồi ăn mà ngồi ăn, đều vô lý quá, nên bỏ hẳn tục ấy; như ở chỗ hương thôn còn thói xấu nợ miệng thì nên xuất ra một số tiền quá hơn số tiền làm cỗ đưa cho người làng tùy ý họ hoặc chia tay nhau, hoặc đem ăn uống đâu thì ăn uống hoặc để làm việc công ích trong dân, thế cũng là thỏa thiếp.",
      "chuThich": [
        "Thành phục: nghĩa là đã xong các thứ áo chở thì làm lễ để mặc (tục gọi là lễ phát tang).",
        "Lễ ngu: ngu nghĩa là an, làm lễ an thần.",
        "Tốt khốc: nghĩa là từ hôm ấy thì thôi không khóc bất thời như trước. Tục ta thường tính từ khi táng giở đi đủ 3 tháng 10 ngày thì làm lễ này.",
        "Tiểu tường, đại tường: tường nghĩa là lành. Vì tang là hung sự (việc giữ), đến đây đã dần dần biến đi thành lành.",
        "Trừ phục: gọi là đạm tất cũng được. Đạm nghĩa là nhạt bớt nguôi dần"
      ],
      "cachDung": [
        "Dùng để tra thứ tự các lễ khi nhà có tang. Tang phục và số lễ nay tùy vùng, tùy nhà mà giản lược."
      ],
      "nghia": "Các lễ lần lượt là nhập quan, thành phục, đem táng, lễ ngu (ba ngày), tốt khốc (trăm ngày), giỗ đầu, giỗ hết và trừ phục; sách khuyên giữ trang nghiêm, bỏ kèn trống phô trương."
    },
    {
      "id": "gia-le-le-gio",
      "ten": "Gia lễ giản yếu: Lễ giỗ",
      "nguon": "https://vi.wikisource.org/wiki/Gia_l%E1%BB%85_gi%E1%BA%A3n_y%E1%BA%BFu/L%E1%BB%85_d%E1%BB%97",
      "tenNguon": "Gia lễ giản yếu, Lễ dỗ (Dương Bá Trạc)",
      "loi": "Từ cụ tổ năm đời trở lên thì thôi không phải cúng dỗ nữa, chỉ từ cụ tằng-tổ trở xuống phải nhớ ngày dỗ, hôm tiền nhất nhật lễ cáo, hôm chính dỗ làm lễ sớm.\n\nLễ chỉ cốt thành kính hương hoa dầu nước, hợp cả người trong nhà lại trước ban thờ, trước khi làm lễ, người gia trưởng thuật lại những chuyện hồi sinh-thời người chết dỗ hôm ấy và bảo ban người nhà ghi nhớ cái ơn đức người ấy đối với mình bây giờ là thế nào, rồi kính cẩn chỉnh-tề vào làm lễ, lễ xong lại cùng ngồi lẳng-lặng ngẫm-nghĩ trong vài mươi phút.",
      "cachDung": [
        "Dùng để tra nếp giỗ trong nhà theo sách."
      ],
      "nghia": "Lời sách về việc làm giỗ người đã khuất, để con cháu tưởng nhớ."
    },
    {
      "id": "gia-le-le-tet",
      "ten": "Gia lễ giản yếu: Lễ Tết",
      "nguon": "https://vi.wikisource.org/wiki/Gia_l%E1%BB%85_gi%E1%BA%A3n_y%E1%BA%BFu/L%E1%BB%85_t%E1%BA%BFt",
      "tenNguon": "Gia lễ giản yếu, Lễ tết (Dương Bá Trạc)",
      "loi": "Các ngày tiết lệ vô ý nghĩa như Đoan-ngũ, thượng-nguyên, trung-nguyên, trung-thu, nên thôi cả, chỉ những ngày tết nguyên đán, tết Thanh-minh (trong tháng ba ngày nào tạnh ráo đi tảo mộ cũng được), tết cơm mới (trong tháng chín ngày nào tùy tiện cũng được) thì nhớ tiết lệ làm lễ với tổ tiên.\n\nNhư trong nhà vốn không thờ vị thần nào thì thôi; nếu có thờ vị thần nào với thổ công, thổ-thần thì những ngày tiết lệ kể trên cũng nên tế (hoặc cúng) cáo.",
      "cachDung": [
        "Dùng để tra nếp cúng Tết và các tiết trong năm theo sách."
      ],
      "nghia": "Lời sách về việc cúng tổ tiên ngày Tết và các tiết lệ."
    },
    {
      "id": "van-te-ca-sau",
      "ten": "Văn tế cá sấu (tương truyền của Hàn Thuyên)",
      "nguon": "https://vi.wikisource.org/wiki/V%C4%83n_t%E1%BA%BF_c%C3%A1_s%E1%BA%A5u",
      "tenNguon": "Văn tế cá sấu, bản Wikisource",
      "loi": "Ngặc ngư kia hỡi! Mày có hay!\nBiển Đông rộng rãi là nơi này\nPhú Lương đây thuộc về thánh vực\nLạc lối đâu mà lại đến đây\n\nHá chẳng nhớ rằng nước Việt xưa\nDân quen chài lưới chẳng tay vừa\nĐời Hùng vẽ mình vua từng dạy\nXuống nước giao long cũng phải chừa\n\nThánh thần nối dõi bản triều nay\nDấy từ Hải Ấp ngôi trời thay\nVõ công lừng lẫy bốn phương tịnh\nBiển lặng sông trong mới có rày\n\nHùm thiêng xa dấu dân cày cấy\nNhân vật đều yên đâu ở đấy\nTa vâng đế mạng bảo cho mày\nHãy vào biển Đông mà vùng vẫy.",
      "cachDung": [
        "Bài văn học cổ, để đọc và tìm hiểu; không phải bài khấn trong nhà."
      ],
      "nghia": "Tương truyền Nguyễn Thuyên đọc bài này ở sông Phú Lương thời vua Trần Nhân Tông, cá sấu bỏ ra biển, vua cho đổi sang họ Hàn. Bài lấy phép nước và công đức các đời vua để bảo cá sấu đi nơi khác.",
      "diBan": "Việc bài này đúng là lời Hàn Thuyên hay do người sau viết vẫn chưa có chứng cứ chắc."
    },
    {
      "id": "van-te-nguyen-bieu",
      "ten": "Văn tế Nguyễn Biểu (Trùng Quang Đế)",
      "nguon": "https://vi.wikisource.org/wiki/V%C4%83n_t%E1%BA%BF_Nguy%E1%BB%85n_Bi%E1%BB%83u",
      "tenNguon": "Văn tế Nguyễn Biểu, bản Wikisource",
      "loi": "Than rằng:\nSinh sinh hóa hóa, cơ huyền tạo mờ mờ;\nSắc sắc không không, bụi hồng trần phơi phới.\n\nBất cộng thù, thiên địa chứng cho;\nVô cùng hận, quỷ thần thề với.\n\nNhớ thuở tiên sinh, cao dơ mạo trãi, chăm chắm ở ngôi đài gián, dành làm cột đá để ngăn dòng;\nTới khi tiên sinh xa gác vó câu, hăm hăm chỉ cán cờ mao, bỗng trở gió vàng bèn nên nỗi.\n\nThói tinh chiên Hồ tặc chỉn hăm;\nGan thiết thạch Tô công dễ đổi.\n\nQuan Vân Trường gặp Lữ Mông, dễ sa cơ ấy, mảng thấy chữ \"phệ tê hà cập\" dạ những ngùi ngùi;\nLưu Huyền Ðức giận Lục Tốn mong giả thù này, nghĩ đến câu \"thường đảm bất vong\" lòng thêm dội dội.\n\nSầu kia không lấp cạn dòng;\nThảm nọ dễ xây nên núi.\n\nLấy chi báo chưng hậu đức, rượu kim tương một lọ, vơi vơi mượn chúc ba tuần;\nLấy chi ủy thửa phương hồn, văn dụ tế mấy câu, thẳm thẳm ngõ thông chín suối.",
      "chuThich": [
        "Mạo trãi: Mũ ông ngự sử",
        "Đài gián: Quan Ngự sử",
        "Tinh chiên: Con khỉ và con chồn, ý nói hôi tanh",
        "Hăm: tức hăm dọa",
        "Phệ tê hà cập: Ăn năn hối lỗi",
        "Thường đảm: Nếm mật, ý nói khổ tâm mong trả thù",
        "Rượu kim tương: rượu quý",
        "Ủy thửa phương hồn: An ủi hồn thơm của người ấy"
      ],
      "cachDung": [
        "Bài văn học cổ, để đọc và tìm hiểu; không phải bài khấn trong nhà."
      ],
      "nghia": "Vua Trùng Quang nhà Hậu Trần khóc quan Ngự sử Nguyễn Biểu, người đi sứ sang trại quân Minh rồi bị giết. Bài khen lòng ngay thẳng và tỏ ý không quên mối thù."
    },
    {
      "id": "van-te-quang-trung",
      "ten": "Văn tế vua Quang Trung (Lê Ngọc Hân)",
      "nguon": "https://vi.wikisource.org/wiki/V%C4%83n_t%E1%BA%BF_vua_Quang_Trung",
      "tenNguon": "Văn tế vua Quang Trung, bản Wikisource",
      "loi": "Than rằng:\n\nChín từng ngọc sáng bóng trung tinh, ngoài muôn dặm vừa cùng trông vẻ thụy;\nMột phút mây che vầng Thái Bạch, trong sáu cung thoắt đã nhạt hơi hương.\nTơ đứt tấc lòng ly biệt;\nChâu sa giọt lệ cương thường.\nNhớ phen bến Nhị thuận buồm, hội bái việt chín châu lừng lẫy;\nVừa buổi cầu Ngân sẵn nhịp, đoàn ỷ la đôi nước rõ ràng.\nHôn cấu đã nên nghĩa cả;\nQuan san bao quản dặm trường.\nNhờ lượng trên cũng muốn tôn Chu, tình thân hiếu đã ngăn chia đôi nước;\nSong thế cả trót đà về Hán, hội hỗn đồng chi cách trở một phương ?\nLòng dẫu xót thấy cơn cách chính;\nThân lại nhờ gặp hội hưng vương.\nThành Xuân theo ngọn long kỳ, đạo tề trị gần nghe tiếng ngọc;\nCung Hữu rạng mầu địch phất, tình ái ân muôn đội nhà vàng.\nDanh phận ấy cậy vun trồng mọi vẻ;\nNề nếp xưa nhờ che chở trăm đường.\nƠn sâu nhuần gọi cỏ cây, chốn lăng tẩm chẳng phạm chồi du tử;\nLộc nặng thơm tho hương khói, nơi miếu đường nào khuyết lễ chưng thường.\nMọi nỗi, mọi nhờ trọn vẹn;\nMột điều, một được vẻ vang.\nPhép hằng gìn hạc thược, tước thoa, buồng quế rạng khuôn Nội Tắc;\nĐiềm sớm ứng Chung Tư, Lân Chỉ, Phái Lam thêm diễn thiên hoàng.\nMảy chút chưa đền đức cả;\nGót đầu đều trọn ơn sang.\nĐền Vị Ương bóng đuốc bừng bừng, lòng cần mẫn vừa khi dóng dả.\nMiền Cực Lạc xe mây vùn vụt, duyên hảo cầu sao bỗng dở dang ?\n\nÔi!\n\nGió lạnh buồng đào, rơi cầm nẩy sắt;\nSương pha cung đỏ, hoen phấn mờ gương.\nTiệc vầy vui nhớ hãy rành rành, nhịp ca múa bỗng khuây chừng Thần Ngự.\nBuổi chầu chực tưởng còn phảng phất, chuông điểm hồi sao vắng chốn Cảnh Dương.\nVấn vít bấy, bảy năm kết phát;\nĐau đớn thay, trăm nỗi đoạn trường.\nHé nhà sương ngắm quyển cung châm, tiếng chi phất hãy mơ màng trên gối.\nNương hương nguyệt, ngẫm lời đình chỉ, bóng thúy hoa còn phấp phới bên tường.\nHang núi cũng phàn nàn đòi chốn;\nCỏ hoa đều sùi sụt mấy hàng!\nLiều trâm ngọc mong theo chốn châu du, da tóc trăm thân nào có tiếc.\nÔm cưỡng bảo luống ngập ngừng di thể, sữa măng đôi chút lại thêm thương.\n\nTiếc thay!\n\nNgày thoi thắm thoắt;\nBóng khích vội vàng.\nThuyền ngự tọa đã ngang ghềnh Thái Thủy!\nBóng long xa thẳng trỏ lối tiên hương.\nNẻo hoàng tuyền xa cách mấy trùng, ngao ngán thêm ngừng cơn biệt duệ.\nChén hoàng thủy kính dâng một lễ, xét soi xin thấu cõi minh dương.",
      "cachDung": [
        "Bài văn học cổ, để đọc và tìm hiểu; không phải bài khấn trong nhà."
      ],
      "nghia": "Lời công chúa Lê Ngọc Hân khóc vua Quang Trung: nhắc duyên gặp gỡ, ơn che chở nhà Lê, nỗi đau chia lìa sau bảy năm chung sống và phận nuôi con nhỏ."
    },
    {
      "id": "van-te-tran-vong-tuong-si",
      "ten": "Văn tế tướng sĩ trận vong (tương truyền của Nguyễn Văn Thành)",
      "nguon": "https://vi.wikisource.org/wiki/V%C4%83n_t%E1%BA%BF_t%C6%B0%E1%BB%9Bng_s%C4%A9_tr%E1%BA%ADn_vong",
      "tenNguon": "Văn tế tướng sĩ trận vong, bản Wikisource",
      "loi": "Than ôi! Trời Đông Phố vận ra Sóc Cảnh, trải bao phen gian hiểm mới có ngày nay; nước Lô hà chảy xuống Lương giang, nghĩ mấy kẻ điêu linh những từ thuở nọ, cho hay sinh là ký mà tử là quy; mới biết mệnh ấy yểu mà danh ấy thọ.\nXót thay! Tình dưới viên mao, phận trong giới trụ. Ba nghìn họp con em đất Bái, cung tên ngang dọc chí nam nhi; hai trăm vây cờ cõi non Kỳ, cơm áo nặng dầy ơn cựu chủ.\nDấn thân cho nước, son sắt một lòng; nối nghĩa cùng thầy, tuyết sơn mấy độ.\nKẻ thời theo cơ đích chạy sang miền khách địa, hăm hở mài nanh giũa vuốt, chỉ non Tây thề chẳng đội trời chung; kẻ thời đón việt mao trở lại chốn sa cơ, dập dìu vén cánh nương vây, trông cõi Bắc quyết thu về đất cũ.\nNằm gai nếm mật, chung nỗi ân ưu; mở suối bắc cầu, riêng phần lao khổ.\nTrước từng trải Xiêm La, Cao Miên về Gia Định mới dần ra Khánh, Thuận, đã mấy buổi sơn phong hải lễ, trời Cao, Quang soi tỏ tấm kiên trinh, rồi lai từ Đồn Bàn, Nam, Ngãi lấy Phú Xuân mà thẳng tới Thăng Long, biết bao phen vũ pháo vân thê, đất Lũng, Thục lăn vào nơi hiểm cố.\nPhận truy tùy, ngẫm lại cũng cơ duyên; trường tranh đấu biết đâu là mệnh số.\nKẻ thời chen chân ngựa quyết giật cờ trong trận, xót lẽ gan vàng mà mệnh bạc, nắm lông hồng theo đạn lạc tên bay; kẻ thời bắt mũi thuyền toan cướp giáo giữa dòng, thương thay phép trọng để thân khinh, phong da ngựa mặc bèo trôi sóng vỗ.\nHồn tráng sĩ biết đâu miền minh mạc, mịt mù gió lốc, thổi dấu tha hương; mặt chinh phụ khôn vẽ nét gian nan, lập lòe lửa trời, soi chừng cổ độ.\nÔi! Cùng lòng trung nghĩa, khác số đoản tu, nửa cuộc công danh, chia phần kim cổ.\nĐoái là tiếc xương đồng da sắt, thanh bảo kiếm đã trăm rèn mới có, nợ áo cơm phải trả đến hình hài; những là khen dạ đá gan vàng, bóng bạch câu xem nửa phút như không, ơn dầy đội cũng cam trong phế phủ.\nPhận dù không gác khói đài mây; danh đã dậy ngàn cây nội cỏ.\nThiết vì thuở theo cờ trước gió, thân chả quản ngàn sương đệm giá, những chờ xem cao thấp bức cân thường; tiếc cho khi lỡ bước giữa dòng, kiếp đã về cõi suối làng mây, nào kịp thấy ít nhiều ơn Vũ lộ.\nVâng thượng đức hồi loan tháng trước, đoàn ứng nghĩa dẫn Quảng, Thuận, Nghệ, Thanh cũng vậy, giội ân quang gieo khắp xuống đèo Ngang; mà những người từng thượng trận ngày xưa, dắp tấu công tự ngọ, vị, thân, dậu đến giờ, treo tính tự để nằm trong lá số.\nNgọn còi rúc nguyệt, nơi tẻ nơi vui; dịp trống dồn hoa; chốn tươi chốn ủ. Đã biết rằng anh hùng thì chẳng quản, trăm trận một trường oanh liệt, cái sinh không, cái tử cũng là không; nhưng tiếc cho tạo hóa khéo vô tình, ngàn năm một hội tao phùng, phân thủy có phận chung sao không có.\nBản chức nay, vâng việc biên phòng, chạnh lòng niềm viễn thú. Dưới trướng nức mùi chung đỉnh, sực nhớ khi chén rượu rót đầu ghềnh; trong nhà rõ vẻ áo xiêm, chạnh nghĩ buổi tấm cừu vung trước gió. Bâng khuâng kẻ khuất với người còn; tưởng tượng thầy đâu thì tớ đó.\nNền phủ định tới đây còn xốc nỗi, vu lòng một lễ, chén rượu thoi vàng; chữ tương đồng ngẫm lại vốn đinh ninh, khắp mặt ba quân, cờ đào nón đỏ, có cảm thông thì tới đó khuyên mời; dù linh thinh hãy nghe lời dặn dỗ.\nBuổi chinh chiến hoặc oan hay chẳng, cũng chớ nề kẻ trước người sau, hàng trên lớp dưới, khao thưởng rồi sẽ tấu biểu dương cho; hội thăng bình đừng có nghĩ rằng không, dù ai còn cha già, mẹ yếu, vợ góa, con côi, an tập hết, cũng ban tồn tuất đủ.\nHồn phách đâu đều ngày tháng Thuấn, Nghiêu; hài cốt đó cũng nước non Thang, Vũ.\nCơ huyền diệu hoặc thâm trầm chưa rõ, thiêng thời về cố quận, để hương thơm lửa sáng, kiếp tái sinh lại nhận cửa tiền quân; niềm tôn thân dù sinh tử chớ nề, linh thời hộ Hoàng triều cho bể lặng sóng trong, duy vạn kỷ chửa dời ngôi bảo tộ.",
      "chuThich": [
        "vận ra Sóc Cảnh: Đông Phố là tên cũ thành Gia Định; Sóc Cảnh là cõi Bắc; ý nói từ Gia Định ra tới Bắc Hà (Hà Nội).",
        "chảy xuống Lương giang: Lô hà nhất danh là sông Tuyên, chẩy qua Tuyên Quang, rồi đổ xuống sông Nhị hà. Lương giang tức là Phú Lương giang tên cũ sông Nhị hà.",
        "mấy kẻ điêu linh: Điêu linh là tàn rụng, chỉ những người chẳng may chết trận.",
        "Tình dưới viên mao: Viên là viên môn, cửa dinh (doanh) quan đại tướng; mao là cờ tiết mao, hiệu lệnh trong quân.",
        "phận trong giới trụ: Giới trụ là áo giáp, mũ trụ của tướng sĩ.",
        "con em đất Bái: Vua Hán Cao Tổ ở bên Tàu khi khởi binh ở ấp Bái, họp con em ba nghìn người; đây ví những nguời theo đức Gia Long cũng khảng khái như bọn quan sĩ vua Hán Cao Tổ vậy.",
        "cờ cõi non Kỳ: Tên núi ở tỉnh Thiểm Tây bên Tàu, có tiếng là hiểm trở, chỉ hai trăm người địch nổi hai nghìn người; vua Văn Vương nhà Chu sáng nghiệp ở đấy; đây sánh những người theo vua Gia Long cũng hăng hái như bọn quân sĩ vua Chu Văn Vương vậy.",
        "thời theo cơ đích: Cơ đích là hàm thiếc dây cương, ý nói theo vua giữ ngựa. Đây là nói hồi vua Gia Long bị quân Tây Sơn đánh thua phải trốn sang Xiêm La.",
        "thời đón việt mao: Việt mao là cái phủ Việt và cờ tiết mao. Đây là nói hồi vua Gia Long từ Xiêm về thu phục được thành Gia Định.",
        "Nằm gai nếm mật: Điển cũ; vua Câu Tiễn nước Việt khi mất nước thường nằm trên gai, nếm mật đắng để nghĩ kế khôi phục; ý nói chịu nổi khổ sở.",
        "Thuận: Là Thanh Hóa và Bình Thuận.",
        "sơn phong hải lễ: Sơn phong là gió núi; khi đức Gia Long đóng ở đảo Côn Lôn, quân Tây Sơn chợt đến vây nguy cấp lắm, bỗng dưng trời nổi bão tố, thuyền Tây Sơn đắm cả, vua mới thoát vây. Hải lễ là nước ngọt ở bể; khi vua Gia Long đương phải chạy trốn ở ngoài bể, hết cả nước ngọt uống, vua mới khấn trời, chợt thấy ở dưới bể có dòng nước ngọt, múc nước uống mới khỏi khát.",
        "Quang: Đây ví vua Gia Long cũng như vua Hán Cao Tổ và Hán Quang Vũ là hai ông vua sáng nghiệp trung hưng ở bên Tàu.",
        "thẳng tới Thăng Long: Đồn Bàn là kinh đô cũ của người Chiêm Thành, tức là thành Bình Định, Nam, Ngãi là Quảng Nam và Quảng Ngãi, Phú Xuân là Huế, Thăng Long là Hà Nội.",
        "vũ pháo vân thê: Là đạn nhiều như mưa, thang cao giáp mây.",
        "Thục: Đây ví các thành tỉnh ấy cũng hiểm cố như đất Lũng là Lũng Tây (ở tỉnh Thiểm Tây) và đất Thục là Tứ Xuyên ở bên Tàu.",
        "Điển cũ: Lời Tư Mã Thiên nói: \"Người ta ai cũng chết mà cái chết có người nặng như núi Thái, cũng có người nhẹ như nắm lông hồng\"",
        "Điển cũ: Lời Mã Viện nói: \"Đấng tài trai nên chết ở nơi chiến trận lấy da ngựa bọc thây\"; ý nói chết ở chiến trường.",
        "đâu miền minh mạc: Là nói tối tăm mênh mang.",
        "thổi dấu tha hương: Là nơi đất khách quê người.",
        "soi chừng cổ độ: Là chỗ bến đò ngày xưa.",
        "khác số đoản tu: Đoản là ngắn, tu là dài, ý nói kẻ chết non người sống lâu.",
        "chia phần kim cổ: Kim là người đời nay, người còn sống, cổ là người đời xưa, người đã chết.",
        "Bóng bạch câu: Điển cũ: đời người thấm thoát như bóng ngựa trắng chạy qua cửa sổ thoáng mắt đã mất; ý nói số mệnh các tướng sĩ ngắn ngủi.",
        "cam trong phế phủ: Phế phủ là buồng phổi và phủ tạng trong người.",
        "Điển cũ: vua Đường Thái Tôn bên Tàu vẽ hình công thần treo ở Yên các (gác khói), vua Hán Minh Đế vẽ tranh công thần treo ở Vân đài (đài mây); ý nói tuy không được vinh dự như các bực công hầu danh tướng.",
        "thấp bức cân thường: Có công được thêu tên vào cờ cân cờ thường.",
        "nhiều ơn Vũ lộ: Là ơn vua ví như mưa móc thấm nhuần.",
        "thượng đức hồi loan: Nói xe vua trở về; đây nói vua Gia Long khi đã lấy Bắc Hà rồi trở về Phú Xuân.",
        "Thanh: Là bốn tỉnh Quảng (Quảng Bình, Quảng Trị, Quảng Nam, Quảng Ngãi). Thuận Hóa, Nghệ An và Thanh Hóa.",
        "dậu: Từ năm 1798 đến năm 1801.",
        "chung sao không có: Thủy là lúc đầu, chung là lúc cuối. Ý nói lúc hoạn nạn thì còn sống mà đến lúc thái bình thì đã thác rồi.",
        "Nền phủ định: Theo chữ (can qua phủ định) việc đánh dẹp vừa yên.",
        "Nghiêu: Là vua Nghiêu vua Thuấn bên Tàu, hai đời vua thái bình sánh với đời vua Gia Long.",
        "Vũ: Là vua Thang vua Vũ hai đời vua thịnh trị bên Tàu sánh với đời vua Gia Long.",
        "Cơ huyền diệu: Máy trời đất xoay vần bí mật và thần diệu.",
        "Ý nói: Nếu sống lại kiếp sau thì nên đến cửa dinh tiền quân mà nhận.",
        "Ý nói: nếu có khôn thiêng thì nên phù hộ nhà vua được thái bình để ngôi vua (ngôi bảo tộ) truyền mãi đến muôn đời về sau."
      ],
      "cachDung": [
        "Bài văn học cổ, để đọc và tìm hiểu; không phải bài khấn trong nhà."
      ],
      "nghia": "Bài tế tướng sĩ của chúa Nguyễn chết trong cuộc chiến với Tây Sơn, năm 1802. Người còn sống kể công, thương cảnh vợ góa con côi và mong hồn người đã khuất phù hộ cho nước yên.",
      "diBan": "Có ý kiến cho rằng bài do Nguyễn Huy Lượng hoặc Đặng Đức Siêu viết, đều chưa có bằng chứng xác đáng (Hợp tuyển thơ văn Việt Nam tập III, 1978, theo ghi chú của Wikisource)."
    },
    {
      "id": "van-te-chau-van-tiep",
      "ten": "Văn tế Châu Văn Tiếp (Đặng Đức Siêu)",
      "nguon": "https://vi.wikisource.org/wiki/V%C4%83n_t%E1%BA%BF_Ch%C3%A2u_V%C4%83n_Ti%E1%BA%BFp",
      "tenNguon": "Văn tế Châu Văn Tiếp, bản Wikisource",
      "loi": "Vạc Hạ Võ mùi canh còn lạt, lòng những tưởng cậy sức diêm mai;\nTiệc trung hưng cuộc rượu đang gầy, trời nỡ khiến lìa tay khúc nhiệt.\nPhong quan nầy ai chẳng ngậm ngùi;\nCơ hội ấy nghĩ càng thương tiếc.\n\nNhớ tướng quân xưa:\n\nNgọc non Côn cấu khí tinh thành;\nVàng sông Lệ đúc lòng trung liệt.\nTrong thành Mãng mong lòng bội ám, gói theo kiềm sương lạnh trời Tây;\nDưới cờ Lưu quyết chí đầu minh, gương trượng nghĩa bóng ngời nước Việt.\nNghìn dặm trải lá gan Dự Nhượng, nghĩa vì quân đất võ trời gầy;\nTrăm trận phơi đùm mật Tử Long, oai dẹp loạn sương sầu nắng thiết.\nTrong khuôn cứu nắm quyền ngoại tả, chống giềng trời, cầm mối nước, son nhuộm tấm lòng;\nNgoài chiến chinh đeo ấn tướng quân, tru đảng ngụy, diệt loài gian, máu dầm mũi bạc.\nĐường thượng đạo ải non lần lựa, qua sông Lào, lên đất Sóc, một mình triều triệu gánh giang san;\nNẻo chiền cần sông núi gian nan, tìm chúa cũ, mượn binh Xiêm, tám cõi nhơn nhơn oai tích lịch.\nLướt sóng khua chèo Tổ Địch, đàm trung nguyên rửa sạch bợn trần ai;\nXây vai dựa gác Tử Nghi, niệm thiên địa chi dung loài tiếm thiết.\nLừng lẫy quyết lấy đầu tặc tử, danh tôi còn ngõ được vuông tròn;\nRủi ro khôn dẹp máy binh cơ, sao tướng đã bóng đà lờ lệch.\nHội mây rồng nửa phút lỡ làng.\nDuyên tôi chúa trăm năm cách biệt.\nTrời Thuận Hóa chằm nhạn còn xao xác, tưởng cậy người cứu chúng lầm than;\nThành Quy Nhơn tiếng cáo chửa được an, không có người hầu ai đánh dẹp.\nDân đang trông, binh đang mến, trời đất sao phụ kẻ huân lao;\nTrong chưa trị, ngoài chưa an, thời vận khiến hại người hào kiệt.\nĐài hoa tượng đành rành còn để dấu, tưởng hình dung lòng bắt rã rời;\nBố tấu công chồng lớp hãy ghi tên, mến công nghiệp lụy tuông lác đác.\nNgày muôn một tưởng còn điêu bái, thân thì tạm gởi chốn long quang;\nMối ba quân nay đã tóm thâu, quan quách ngõ táng an mã hiệp.\n\nHỡi ơi! Thương Thay!\nPhục duy thượng hưởng.",
      "cachDung": [
        "Bài văn học cổ, để đọc và tìm hiểu; không phải bài khấn trong nhà."
      ],
      "nghia": "Bài tế Châu Văn Tiếp, tướng của Nguyễn Ánh từng sang Xiêm cầu viện. Người viết tiếc một vị tướng mất lúc việc lớn còn dang dở."
    },
    {
      "id": "van-te-truong-quynh-nhu",
      "ten": "Văn tế Trương Quỳnh Như (Phạm Thái)",
      "nguon": "https://vi.wikisource.org/wiki/V%C4%83n_t%E1%BA%BF_Tr%C6%B0%C6%A1ng_Qu%E1%BB%B3nh_Nh%C6%B0",
      "tenNguon": "Văn tế Trương Quỳnh Như, bản Wikisource",
      "loi": "Nương tử ơi! Chướng căn ấy bởi vì đâu? Oan thác ấy bởi vì đâu? Cho đến nỗi xuân tàn hoa nụ, thu lẩn trăng rằm!\nLại có điều đau đớn thế! Nhà huyên ví có năm có bảy, mà riêng mình nàng đeo phận bạc, thì lửa nguội nước vơi còn có lẽ.\nThương hại thay! Hoa có một cành, tuyết có một quãng, nguyệt có một vầng, mây có một đóa.\nThân là thân hiếm hoi chừng ấy, nỡ nào lấy đôi mươi năm, làm một kiếp, mà ngơm ngớm chốn non Bồng nước Nhược, chút gì không đoái đến cõi phù sinh!\nVí dụ mà tiên thù với tục, sao xưa kia vâng mệnh xuống trần chi? Nay đã nguyện một thân cho vẹn kiếp, thì ba vạn sáu ngàn ngày sống cho đủ lệ: nọ xuân huyên, này phu tử, góp với trần gian không chút hận, rồi sẽ rong chơi chín suối, cớ sao riêng bóng vội vàng chi?\nÔi! Chữ mệnh hẹp hòi, chữ duyên suồng sả, những như thân giá ấy, tình cảnh ấy, ngược xuôi kia cũng ngậm ngùi cho. Huống ta cùng nương tử, tuy chẳng thân kia thích nọ nhưng tình duyên ấy, cũng là một chút cương thường: dầu rằng kẻ ấy lạ người đây, song ân ái bấy lâu nay, đã biết bao nhiêu tâm sự!\nTa hăm hở chí trai hồ thỉ, bởi đợi thời nên nấn ná nhân duyên: mình long đong thân gái liễu bồ, vì giận phận hóa ngang tàng tính mạng.\nCho đến nỗi hoa rơi lá rụng, ngọc nát châu chìm; chua xót cũng vì đâu?\nNay qua nấm cỏ xanh, tưởng người phận bạc, sùi sụt hai hàng tình lệ, giãi bày một bức khốc văn, đốt xuống tuyền đài, tỏ cùng nương tử!",
      "cachDung": [
        "Bài văn học cổ, để đọc và tìm hiểu; không phải bài khấn trong nhà."
      ],
      "nghia": "Phạm Thái khóc người yêu mất khi còn trẻ: thương hoa có một cành, trách chữ duyên chữ mệnh hẹp hòi, đốt bài văn gửi xuống suối vàng."
    },
    {
      "id": "van-te-can-giuoc",
      "ten": "Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
      "nguon": "https://vi.wikisource.org/wiki/V%C4%83n_t%E1%BA%BF_ngh%C4%A9a_s%C4%A9_C%E1%BA%A7n_Giu%E1%BB%99c",
      "tenNguon": "Văn tế nghĩa sĩ Cần Giuộc, bản Wikisource (theo Ngữ văn 11 nâng cao, Nxb Giáo dục, 2007)",
      "loi": "Hỡi ơi!\nSúng giặc đất rền;\nLòng dân trời tỏ.\nMười năm công vỡ ruộng, chưa ắt còn danh nổi như phao;\nMột trận nghĩa đánh Tây, tuy là mất tiếng vang như mõ.\n\nNhớ linh xưa\nCui cút làm ăn;\nToan lo nghèo khó,\nChưa quen cung ngựa, đâu tới trường nhung;\nChỉ biết ruộng trâu, ở trong làng bộ.\n\nViệc cuốc, việc cày, việc bừa, việc cấy, tay vốn quen làm;\nTập khiên, tập mác, tập giáo, tập cờ, mắt chưa từng ngó.\n\nTiếng phong hạc phập phồng hơn mười tháng, trông tin quan như trời hạn trông mưa;\nMùi tinh chiênvấy vá đã ba năm, ghét thói mọi như nhà nông ghét cỏ.\n\nBữa thấy bòng bong che trắng lốp, muốn tới ăn gan;\nNgày xem ống khói chạy đen sì, muốn ra cắn cổ.\n\nMột mối xa thư đồ sộ, há để ai chém rắn đuổi hươu;\nHai vầng nhật nguyệt chói lòa, đâu dung lũ treo dê bán chó.\n\nNào đợi ai đòi ai bắt, phen này xin ra sức đoạn kình;\nChẳng thèm trốn ngược trốn xuôi, chuyến này nguyện ra tay bộ hổ.\n\nKhá thương thay!\n\nVốn chẳng phải quân cơ quân vệ, theo dòng ở lính diễn binh;\nChẳng qua là dân ấp dân lân, mến nghĩa làm quân chiêu mộ\n\nMười tám ban võ nghệ, nào đợi tập rèn;\nChín chục trận binh thư, không chờ bày bố.\n\nNgoài cật có một manh áo vải, nào đợi mang bao tấu, bầu ngòi,\nTrong tay cầm một ngọn tầm vông, chỉ nài sắm dao tu, nón gõ.\n\nHỏa mai đánh bằng rơm con cúi, cũng đốt xong nhà dạy đạo kia;\nGươm đeo dùng một ngọn dao phay, cũng chém rớt đầu quan hai nọ.\n\nChi nhọc quan quản gióng trống kỳ trống giục, đạp rào lướt tới, coi giặc cũng như không;\nNào sợ thằng Tây bắn đạn nhỏ, đạn to, xô cửa xông vào, liều mình như chẳng có.\n\nKẻ đâm ngang, người chém ngược, làm cho mã tà, ma ní hồn kinh;\nBọn hè trước, lũ ó sau, trối kệ tàu thiếc, tàu đồng súng nổ.\n\nÔi!\n\nNhững lăm lòng nghĩa lâu dùng, đâu biết xác phàm vội bỏ.\n\nMột giấc sa trường rằng chữ hạnh, nào hay da ngựa bọc thây;\nTrăm năm âm phủ ấy chữ quy, xá đợi gươm hùm treo mộ.\n\nĐoái sông Cần Giuộc, cỏ cây mấy dặm sầu giăng;\nNhìn chợ Trường Bình, già trẻ hai hàng lụy nhỏ.\n\nChẳng phải án cướp, án gian đày tới, mà vì binh đánh giặc cho cam tâm;\nVốn không giữ thành, giữ lũy bỏ đi, mà hiệu lực theo quân cho đáng số.\n\nNhưng nghĩ rằng:\n\nTấc đất ngọn rau ơn chúa, tài bồi cho nước nhà ta;\nBát cơm manh áo ở đời, mắc mớ chi ông cha nó.\n\nVì ai khiến quan quân khó nhọc, ăn tuyết nằm sương;\nVì ai xui hào lũy tan tành, xiêu mưa ngã gió.\n\nSống làm chi theo quân tả đạo, quẳng vùa hương, xô bàn độc, thấy lại thêm buồn;\nSống làm chi ở lính mã tà, chia rượu ngọt, gặm bánh mì, nghe càng thêm hổ.\n\nThà thác mà đặng câu địch khái, về theo tổ phụ cũng vinh;\nCòn hơn mà chịu chữ đầu Tây, ở với man di rất khổ.\n\nÔi thôi thôi!\n\nChùa Tông Thạnh năm canh ưng đóng lạnh, tấm lòng son gửi lại bóng trăng rằm;\nĐồn Lang Sa một khắc đặng trả hờn, tủi phận bạc trôi theo dòng nước đổ.\n\nĐau đớn bấy! Mẹ già ngồi khóc trẻ, ngọn đèn khuya leo lét trong lều;\nNão nùng thay! Vợ yếu chạy tìm chồng, cơn bóng xế dật dờ trước ngõ.\n\nÔi!\n\nMột trận khói tan,\nNghìn năm tiết rỡ.\n\nBinh tướng nó hãy đóng sông Bến Nghé, ai làm nên bốn phía mây đen;\nÔng cha ta còn ở đất Đồng Nai, ai cứu đặng một phường con đỏ.\n\nThác mà trả nước non rồi nợ, danh thơm đồn sáu tỉnh chúng đều khen;\nThác mà ưng đình miếu để thờ, tiếng ngay trải muôn đời ai cũng mộ.\n\nSống đánh giặc, thác cũng đánh giặc, linh hồn theo giúp cơ binh, muôn kiếp nguyện được trả thù kia;\nSống thờ vua, thác cũng thờ vua, lời dụ dạy đã rành rành, một chữ ấm đủ đền công đức đó.\nNước mắt anh hùng lau chẳng ráo, thương vì hai chữ thiên dân;\nCây hương nghĩa sĩ thắp thêm thơm, cám bởi một câu vương thổ.\n\nHỡi ôi, thương thay!\nCó linh xin hưởng.",
      "chuThich": [
        "Cui cút: làm ăn lẻ loi, thầm lặng một cách tội nghiệp.",
        "Toan lo: Có bản chép là riêng lo.",
        "Trường nhung: chỗ đánh nhau.",
        "Làng bộ: làng xóm (có bản chép là làng hộ).",
        "Tiếng phong hạc: lấy ở câu phong thanh hạc lệ, thảo mộc giai binh, nghĩa gốc là nói sự hồi hộp lo lắng, nghe tiếng gió thổi hạc kêu, thấy cây cỏ cũng tưởng là giặc đuổi đánh. Ở đây, \"tiếng phong hạc\" có nghĩa là tin kẻ địch đến.",
        "Tinh chiên: Tanh hôi, chỉ thực dân Pháp",
        "Vấy vá: dây dính bậy bạ",
        "Bữa thấy bòng bong: Giống cây dây leo có nhiều râu (tay leo). Ở đây chỉ những lều và buồm vải có nhiều dây của quân Pháp.",
        "cũng chém rớt: Có bản chép là đặng."
      ],
      "cachDung": [
        "Bài văn học cổ, để đọc và tìm hiểu; không phải bài khấn trong nhà."
      ],
      "nghia": "Bài tế những người nông dân đánh Pháp hi sinh ở Cần Giuộc năm 1861. Họ chỉ quen ruộng trâu, tay cầm gậy tầm vông, dao phay mà dám xông vào đồn giặc."
    },
    {
      "id": "van-te-truong-dinh",
      "ten": "Văn tế Trương Định (Nguyễn Đình Chiểu)",
      "nguon": "https://vi.wikisource.org/wiki/V%C4%83n_t%E1%BA%BF_Tr%C6%B0%C6%A1ng_%C4%90%E1%BB%8Bnh",
      "tenNguon": "Văn tế Trương Định, bản Wikisource",
      "loi": "Hỡi ơi!\nGiặc cỏ bò lan;\nTướng-quân mắc hại.\n\nNgọn khói Tây-bang đóng đó, cõi biên còn trống đánh sơn-lâm;\nBóng sao Võ-khúc về đâu, đêm thu vắng tiếng canh dinh-trại.\n\nNhớ tướng quân xưa:\nGặp thuở bình cư;\nLàm người chí đại.\n\nTừ thuở ở hàng viên lữ, pháp-binh trăm trận đã làu;\nĐến khi ra quản đồn-điền, võ-nghệ mấy ban cũng trải.\n\nLối giặc đánh, tới theo quan tổng, trường thi, mô súng, trọn mấy năm ra sức tranh tiên;\nLúc cuộc tan, về huyện Tân-hòa, đắp lũy đồn binh, giữ một góc bày lòng địch khái.\n\nChợt thấy cánh buồm lai sứ, việc giảng-hòa những tưởng rằng xong;\nĐã đành tấm giấy tựu phong, phận thần-tử há đâu dám cãi.\n\nBởi lòng chúng chẳng nghe thiên-tử chiếu, đón ngăn mấy dặm mã tiền;\nTheo bụng dân phải chịu tướng-quân-phù, gánh-vác một vai khổn ngoại.\n\nGồm ba tỉnh dựng cờ phấn nghĩa, sĩ-phu lắm kẻ xui theo;\nTóm muôn dân gầy sổ mộ binh, luật-lệnh mấy ai dám trái.\n\nVăn thì nhờ tham-biện, thương-biện, giúp các cơ bàn-bạc nhung-công;\nVõ thì dùng tổng-binh, đốc-binh, coi các đạo sửa-sang khí-giái.\n\nKhá thương ôi!\nTiền vàng ơn chúa, trót đã rỡ-ràng;\nAn bạc mưu binh, nào từng trễ-nải.\n\nChí lăm dốc cờ xuê lộ bố, chói sắc giữa trào;\nAi muốn đem gươm báu Can-tương chôn hơi ngoài ải.\n\nHá chẳng thấy:\nSức giặc Lang-sa;\nNhiều phương quỷ-quái.\n\nGiăng dưới nước tàu đồng tàu sắt, súng nổ quá bắp rang;\nKéo trên bờ ma-ní, ma-tà, đạn bắn như mưa vãi.\n\nDầu những đại đồn thuở trước, cũng khó toan đè trứng nghìn cân;\nHuống chi cô lũy ngày nay, đâu dám chắc treo mành một giải.\n\nNhưng vậy mà:\nVì nước tấm thân đã nấy, còn mất cũng cam;\nGiúp đời cái nghĩa đáng làm, nên hư nào nại.\n\nRạch-lá, Gò-công mấy trận, người thấy đã kinh;\nCửa Khâu, Trại Cá khắp nơi, ai nghe chẳng hãi.\n\nNào nhọc sức họ tào biên sổ, lương tiền nhà ruộng, cho một câu háo nghĩa lạc quyên;\nNào nhọc quan võ khố bình cân, thuốc đạn ghe buôn, quyền bốn chữ giao thương đạo tải.\n\nNúi đất nửa năm ngăn giặc, nào thành đồng lũy sắt các nơi;\nGiáo tre ngàn dặm đánh Tây, là ngựa giáp xe nhung mấy cái.\n\nÔi!\nChí dốc đem về non nước cũ, ghe phen hoạn-nạn, cây thương phá lỗ chưa lìa;\nNào hay trở lại cảnh quê xưa, nhắm mắt lâm chung, tấm bảng phong thần vội quải.\n\nChạnh lòng tướng-sĩ, thương quan-tướng, nhắc quan-tướng, chiu-chít như gà;\nBậc trí, nhân dân, giận thằng tà, mắng thằng tà, om sòm như nhái.\n\nÔi!\nSự thế hỡi bên Hồ bên Hán, bao giờ về một mối xa thư?\nPhong cương còn nửa Tống nửa Liêu, đâu nỡ hại một tay tướng-soái.\n\nNào phải kẻ tán sư đầu giặc, mà để nhục miễu-đường;\nNào phải người kiểu chiếu đánh phiên, mà gây thù biên tái.\n\nHoặc là chuộng một lời hòa-nghị, giận Nam-phiên phải bắt Nhạc Phi về;\nHoặc là do trăm họ hoành la, hờn U địa chẳng cho Dương Nghiệp lại.\n\nVì ai khiến dưa chia khăn xé, nhìn giang-san ba tỉnh luống thêm buồn;\nBiết thuở nào cờ phất trống rung, hỡi nhật nguyệt hai vầng sao chẳng đoái.\n\nCòn chi nữa! cõi cô-thế riêng than người khóc tượng, nhắm mắt rồi, may rủi một trường không;\nThôi đã đành! bóng tà-dương gấm-ghé kẻ day đòng, quày gót lại, hơn thua trăm trận bãi.\n\nÔi!\nLàm ra cớ ấy, tạo-hóa ghét nhau chi?\nNhắc tới đoạn nào, anh-hùng rơi lụy mãi.\n\nCuộc trung-nghĩa hai năm làm đại-tướng, nhọc-nhằn vì nước, nào hờn tiếng thị tiếng phi;\nCõi Yên-hà một chức chịu lãnh-binh, lây-lất theo thời, chưa chắc đâu thành đâu bại!.\n\nKhóc là khóc nước nhà cơn bấn-loạn, hôm mai vắng chúa, thua buồn nhiều nỗi khúc-nôi;\nThan là than bờ-cõi lúc qua phân, ngày tháng trông vua, ngơ-ngẩn một phương tớ dại.\n\nTướng-quân còn đó, các nơi đạo-tặc thảy kiêng dè;\nTướng-quân mất rồi, mấy chỗ nghĩa binh thêm bái xái.\n\nNào đã đặng mấy hồi nơi thích-lý, màn hùm che mặt rằng xuê;\nThà chẳng may một giấc chốn trường sa, da ngựa bọc thây mới phải.\n\nÔi!\nTrời Bến-nghé mây mưa sùi-sụt, thương đấng anh-hùng gặp lúc gian-truân;\nĐất Gò-công cây cỏ ủ-ê, cám niềm thần-tử hết lòng trung-ái.\n\nXưa còn làm tướng, dốc rạng giồi hai chữ bình Tây;\nNay thác theo thần, nên dâng hộ một câu phúc thái.",
      "chuThich": [
        "Ngọn khói Tây-bang: Ý nói chiến-hạm của quân Pháp chiếm đóng.",
        "còn trống đánh sơn-lâm: Cõi biên-thùy, nghĩa-quân còn hăm-hở náu mình nơi rừng rú, kháng-chiến.",
        "Bóng sao Võ-khúc: Vì sao bản-mệnh của viên tướng tài.",
        "Gặp thuở bình cư: Lúc ở yên.",
        "Làm người chí đại: Nuôi chí lớn.",
        "ở hàng viên lữ: Chỗ quân-sĩ đóng.",
        "Tranh tiên: Giành xông-xáo trước.",
        "Địch khái: Chống kẻ căm giận đối với dân nước mình.",
        "những tưởng rằng xong: Sứ-bộ Phan Thanh Giản trở về, nhưng việc giảng-hòa chưa kết-quả.",
        "Mã tiền: trước ngựa.",
        "Khổn ngoại: Ngoài cửa buồn. Phần việc ngoài biên của võ-tướng.",
        "Phấn nghĩa: Dấy lòng nghĩa-khí.",
        "Sĩ-phu: Bậc người có giá-trị.",
        "Lộ bố: Tờ không niêm phong để cho mọi người biết (báo thắng trận).",
        "Lỗ: Đứa giặc. Giặc-giã.",
        "Quải: Treo.",
        "Xa thư: Xe và sách. Do câu sách Trung-Dung: \"Kim thiên-hạ, xa đồng quỹ, thư đồng văn\". Nghĩa: Nay ở gầm trời, xe chung đường, sách chung chữ. Ý nói thiên hạ thông đồng.",
        "Tán sư: Giải tán binh-đội.",
        "Kiểu chiếu: Làm tờ chiếu giả.",
        "Biên tái: Cõi biên-thùy.",
        "Hoành la: Mắc lưới. Lâm cảnh khổ.",
        "Do chữ qua phân: Quả dưa bổ ra. Nghĩa bóng là chia-cắt đất-cát.",
        "Thị phi: Phải và trái.",
        "Qua phân: Quả dưa bổ ra. Ý nói đất nước bị chia xẻ.",
        "Do chữ hổ tướng: Chỗ các viên tướng hội họp."
      ],
      "cachDung": [
        "Bài văn học cổ, để đọc và tìm hiểu; không phải bài khấn trong nhà."
      ],
      "nghia": "Bài khóc Trương Định, người ở lại cùng dân giữ đất Tân Hòa dù triều đình đã giảng hòa, mất năm 1864."
    },
    {
      "id": "van-te-luc-tinh",
      "ten": "Văn tế nghĩa sĩ trận vong Lục tỉnh (Nguyễn Đình Chiểu)",
      "nguon": "https://vi.wikisource.org/wiki/V%C4%83n_t%E1%BA%BF_ngh%C4%A9a_s%C4%A9_tr%E1%BA%ADn_vong_L%E1%BB%A5c_t%E1%BB%89nh",
      "tenNguon": "Văn tế nghĩa sĩ trận vong Lục tỉnh, bản Wikisource",
      "loi": "Hỡi ôi!\nTủi phận biên manh;\nCăm loài dương tặc.\n\nNgoài sáu tỉnh hãy ngợi câu án đổ, dân nhờ vua đặng lẽ sống vui;\nTrong một phương sao mắc chữ lục trầm, người vì nước rủ nhau chết ngặt!\n\nNhớ các linh xưa:\nTiếng đồn trung nghĩa đến xa;\nThói giữ cương thường làm chắc.\n\nTừ thủa Tây qua cướp đất, xưng tân trào gây nợ oan cừu;\nChẳng qua dân mắc nạn trời, hoài cựu chúa mang lời phản trắc.\n\nCác bậc sĩ nông công cổ, liền mang tai với núi song tâm;\nMấy nơi tổng lý xã thôn, đều mắc hại cùng cờ tam sắc.\n\nBọn tam giáo quen theo đường cũ, riêng than bất hạnh mang nghèo;\nBầy cửu lưu cứ nối nghề xưa, thầm tủi vô cô chịu cực.\n\nPhạt cho đến người hèn kẻ khó, thâu của quay treo;\ntội chẳng tha con nít đàn bà, đốt nhà bắt vật.\n\nTrải mười mấy năm trầy khốn khó, bị khảo, bị tù, bị đày, bị giết, trẻ già nghe nào xiết đến tên;\nĐem ba tấc hơi mọn bỏ liều, hoặc sông hoặc biển hoặc núi hoặc rừng, quen lạ thảy đều rơi nước mắt.\n\nKhá thương thay!\nDân sa nước lửa chầy ngày;\nGiặc ép mỡ giàu hết sức.\n\nĐành những kẻ cha thù anh oán, nhảy vòng báo ứng đã cam;\nCực cho người vợ góa con côi, gây đoạn thảm sầu khôn dứt.\n\nMan mác trăm chiều tâm sự, sống những lo trả nợ cho đời;\nPhôi pha một mảnh hình hài, thác rồi bỏ làm phân cho đất.\n\nNghĩ nỗi anh hùng nạn nước, bãi khô lâu nào mấy kẻ khóc than;\nTưởng câu danh lợi tuồng đời, trường khối lỗi mặc dầu ai náo nức.\n\nTrời hỡi trời!\nLòng nghĩa dân phải với ngô quân;\nTiếng nghịch đảng lỗi cùng địch vức.\n\nGần Côn Lôn xa đại hải, máu thây trôi nổi ai nhìn;\nHàng cai đội bậc quản cơ, xương thịt rã rời ai cất?\n\nSống thời chịu nắng sương trời một góc, khó đem sừng ngựa hẹn quy kỳ;\nThác rồi theo mưa ngút biển muôn trùng, khôn mượn thư nhàn đưa tin tức.\n\nThấp thoáng hồn hoa phách quế, lòng cố hương gửi lại bóng trăng thu;\nBơ vơ nước quỷ non ma, hơi âm sát về theo luồng gió bấc.\n\nNhư vậy thì:\nSố dẩu theo sáu nẻo luân hồi;\nKhi sau để trăm năm uất ức.\n\nTrời Gia Định ngày chiều ráng bắn, âm hồn theo cơn bóng ác dật dờ;\nĐất Biên Hòa đêm vắng trăng lờ, oan quỷ nhóm ngọn đèn trời hiu hắt.\n\nAn Hà quận đang khi bạch trú, gió cây vụt thổi cát xoáy bay con trốt dậy bên thành;\nLong Tường Giang mỗi lúc hoàng hôn, khói nước sông mù, lửa huỳnh nháng binh ma chèo dưới vực.\n\nNhìn mất chặng cờ lau trống sấm, mỉa mai trận nghĩa gửi binh tình;\nThảm đòi ngàn ngựa gió xe mây, mường tượng vong linh về chiến lật.\n\nThôi!\nNgười lạc phách theo miền giang hải, cung ngao lẩn thẩn, dành một câu thân thế phù trầm;\nKẻ du hồn ở cõi sơn lâm, lũy kiến đồn ong, còn bốn chữ \"âm dung phảng phất\".\n\nÔi!\nSống muốn cho an;\nThác sao rằng bức?\n\nDẫu sớm thấy ngọn cờ điếu phạt, phận thần dân đâu chẳng toan còn;\nChưa kịp nghe tiếng trống an hương, nghĩa quân phụ nào dè chết mất.\n\nHoặc là sợ như đất triêu Tần mộ Sở, cuộc can qua sông cũng ở ghê mình;\nHoặc là e như trời nam Tống bắc Kim, đường binh cách thác đi cho khuất mặt.\n\nTiếc non nước ấy nhân dân dường ấy, gây sự này nào thấy phép tẩy oan;\nBiết cha mẹ đâu tộc loại ở đâu, chạnh tình đó mới ra ơn điếu tuất.\n\nTuy uổng mệnh hãy chờ khi sách mệnh, sẵn vòng quả báo vấn vương;\nSong oan hồn chưa có kẻ chiêu hồn, khiến tấm linh đài bực tức.\n\nNhớ phận áo cơm đất nước, trọn mấy năm ngóng cổ trông quan;\nSo bề mồ mả ông cha, còn hơn đứa đành lòng theo giặc.\n\nĐến nay:\nCám cảnh Nam Trung;\nTrách lòng tạo vật.\n\nVí như sĩ sinh đời Đông Tấn, nay đánh Hồ mai dẹp Yết, thời phơi gan trong đám tinh chiên;\nNào phải dân ở cõi U Yên, sớm đầu Hạ, tối về Liêu, mà trây máu bên đường kinh cức.\n\nPhải trời cho mượn cán quyền phá lỗ, Trương tướng quân còn cuộc nghĩa binh;\nÍt người đặng xem tấm bảng phong thần, Phan học sĩ hết lòng mưu quốc.\n\nMuôn dặm giang sơn triều thánh đố, gian sơn còn hơi chính đều còn;\nNghìn năm hồn phách nạn dân này, hồn phách mất tiếng oan nào mất.\n\nDẫu đặng ơn nhuần khô cốt, cơn trị bình mới thấy đạo vương;\nMuốn cho phép vớt linh hồn, buổi ly loạn khôn cầu kinh Phật.\n\nÔi!\nTrời xuống nàn quỷ trắng mấy năm;\nNgười uống giận suối vào vàng lắm bực.\n\nCảnh Nam thổ phơi màu hoa thảo, đọng tình oan nửa úa nửa tươi;\nCõi Tây thiên treo bức vân hà, kết hơi oán chặng thưa chặng nhặt.\n\nNgày gió thổi lao xao tin dã man, thoắt nhóm thoắt tan thoắt lui thoắt tới, như tuồng bán dạng linh tinh;\nĐêm trăng lời giéo giắt tiếng đề quyên, dường hờn dường mến dường khóc dường than, đòi đoạn tỏ tình oan khuất.\n\nXưa nghe có bến sông Vị Thủy, lấy lễ nhân đầu tế lũ hồn oan;\nNay biết đâu bãi cát Trường Sa, mượn của âm phù độ bè quỷ ức.\n\nĐốt lọn nhang trầm trời đất chứng, chút gọi là làm lễ vãn vong;\nĐọc bài văn tế quỷ thần soi, xin hộ đó theo đường âm chất.\n\nHỡi ôi! Thương thay! Có linh xin hưởng.\n\n1874",
      "cachDung": [
        "Bài văn học cổ, để đọc và tìm hiểu; không phải bài khấn trong nhà."
      ],
      "nghia": "Bài tế chung nghĩa sĩ và dân sáu tỉnh Nam Kỳ chết trong những năm Pháp chiếm đất, viết năm 1874. Lời văn xin trời đất chứng cho và mong hồn oan được siêu thoát."
    },
    {
      "id": "quynh-cung-thanh-hoang",
      "ten": "Trạng Quỳnh cúng Thành Hoàng (truyện cười)",
      "nguon": "https://vi.wikisource.org/wiki/Qu%E1%BB%B3nh_c%C3%BAng_Th%C3%A0nh_Ho%C3%A0ng",
      "tenNguon": "Quỳnh cúng Thành Hoàng, bản Wikisource",
      "loi": "Chú là kẻ cả trong làng,\nTa là người sang trong nước,\nĐôi bên chức tước chả kém gì nhau.\nVì trẻ nó đau, phải ra khấn vái.\nPhiên chợ thì trái, không mua được gì.\nNhà có con ri nó vừa nhảy ổ,\nBắt ra mà mổ, nghĩ cũng thương tình,\nChú có anh linh, xơi hai trứng vậy.",
      "cachDung": [
        "Truyện cười dân gian, đọc cho vui; không dùng để khấn ở đình."
      ],
      "nghia": "Vợ Trạng Quỳnh ốm, Quỳnh hứa lễ Thành Hoàng một con gà. Vợ khỏi, Quỳnh tiếc con gà ri mới nhảy ổ nên mang hai quả trứng luộc ra đình và đọc bài này."
    }
  ];
  root.VAN_TE_CO = bai;
  if (typeof module !== "undefined" && module.exports) module.exports = bai;
})(typeof self !== "undefined" ? self : this);
