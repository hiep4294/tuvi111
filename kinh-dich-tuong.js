/* Kinh Dịch: lời Tiểu Tượng (Tượng truyện giải từng hào) của 64 quẻ, theo thứ tự Văn Vương.
 * Chữ Hán theo bản Chu Dịch trên Wikisource tiếng Trung (trang 周易/<tên quẻ>), đã so từng câu với trang 周易/小象 cùng nơi
 * ngày 26/12/2026: 343/374 câu khớp, chỗ lệch là do trang 小象 chép thiếu hoặc lệch dòng (quẻ Gia Nhân, Dự, Bí; thiếu Độn, Minh Di).
 * Vài chữ giản thể hoặc chữ chú dị bản trong bản gốc đã đổi về cách chép phổ biến (xem tests/tieu-tuong.test.mjs).
 * Âm Hán Việt và lời giải nghĩa do ứng dụng viết, ngắn gọn, chỉ để tham khảo.
 * Thoán truyện (彖傳) 64 quẻ lấy cùng trang, đã so với trang 周易/彖: 36 quẻ y hệt, số còn lại lệch 1–5 chữ dị thể.
 * Văn Ngôn (文言) của Càn, Khôn lấy từ trang 周易/乾, 周易/坤, đã so với trang 周易/文言: Càn lệch 9 chữ, Khôn 1 chữ (chữ dị thể).
 * Tự quái truyện (序卦) và Tạp quái truyện (雜卦) lấy từ trang 易傳/序卦, 易傳/雜卦 (Wikisource tiếng Trung) ngày 28/12/2026, chép đúng từng chữ;
 * Tạp quái có ghi các chỗ bản hiệu đính (校詁版) trên cùng trang chép khác. Tự quái: mỗi quẻ một câu (Càn, Khôn chung câu mở đầu).
 * Thuyết quái truyện (說卦, 11 chương) lấy từ trang 易傳/說卦 cùng nơi ngày 28/12/2026, khớp từng dòng; mỗi đoạn "chương|chữ Hán|âm Hán Việt|nghĩa".
 * Hệ từ thượng truyện (繫辭上, 12 chương) và hạ truyện (繫辭下, 9 chương) lấy từ trang 易傳/繫辭上, 易傳/繫辭下 cùng nơi ngày 28/12/2026 (bỏ liên kết wiki trong chữ), khớp từng dòng; mỗi đoạn "thiên|chương|chữ Hán|âm Hán Việt|nghĩa".
 * Tạp quái: mỗi câu "các quẻ|chữ Hán|âm Hán Việt|nghĩa|ghi chú dị bản".
 * Mỗi hào, mỗi lời Thoán truyện và mỗi đoạn Văn Ngôn: "chữ Hán|âm Hán Việt|nghĩa". Thứ tự từ hào 1 lên hào 6; Càn và Khôn có thêm mục thứ 7 (Dụng cửu, Dụng lục). */
(function (root) {
  "use strict";
  const VERSION = "1.6.0";

  const TUONG = [
    // 1 乾
    ["潛龍勿用，陽在下也。|Tiềm long vật dụng, dương tại hạ dã.|Hào dương còn ở dưới cùng, sức chưa đủ nên chưa dùng.",
      "見龍在田，德施普也。|Hiện long tại điền, đức thi phổ dã.|Đã ra mặt, đức độ bắt đầu lan tới mọi người.",
      "終日乾乾，反復道也。|Chung nhật càn càn, phản phục đạo dã.|Chăm chỉ suốt ngày là đi đi lại lại đúng đường, không lạc hướng.",
      "或躍在淵，進无咎也。|Hoặc dược tại uyên, tiến vô cữu dã.|Cân nhắc rồi mới tiến thì không lỗi.",
      "飛龍在天，大人造也。|Phi long tại thiên, đại nhân tạo dã.|Người có tài đức làm nên việc lớn.",
      "亢龍有悔，盈不可久也。|Kháng long hữu hối, doanh bất khả cửu dã.|Lên quá cao sẽ ân hận, vì đầy thì không giữ lâu được.",
      "用九，天德不可為首也。|Dụng cửu, thiên đức bất khả vi thủ dã.|Đức của trời không tranh đứng đầu: mạnh mà biết nhường."],
    // 2 坤
    ["履霜堅冰，陰始凝也。馴致其道，至堅冰也。|Lý sương kiên băng, âm thủy ngưng dã. Tuần trí kỳ đạo, chí kiên băng dã.|Khí âm mới bắt đầu đọng; cứ thuận đà ấy sẽ thành băng cứng. Việc nhỏ để lâu thành lớn.",
      "六二之動，直以方也。不習无不利，地道光也。|Lục nhị chi động, trực dĩ phương dã. Bất tập vô bất lợi, địa đạo quang dã.|Hành động ngay thẳng, vuông vức; theo lẽ tự nhiên của đất nên không cần tập mà vẫn lợi.",
      "含章可貞，以時發也。或從王事，知光大也。|Hàm chương khả trinh, dĩ thời phát dã. Hoặc tòng vương sự, tri quang đại dã.|Giữ tài trong lòng, đợi đúng lúc mới bày ra; theo việc chung là biết nhìn xa.",
      "括囊无咎，慎不害也。|Quát nang vô cữu, thận bất hại dã.|Thắt miệng túi, giữ kín lời thì không bị hại.",
      "黃裳元吉，文在中也。|Hoàng thường nguyên cát, văn tại trung dã.|Đẹp ở bên trong, giữ đúng mực nên rất tốt.",
      "龍戰于野，其道窮也。|Long chiến vu dã, kỳ đạo cùng dã.|Âm lên đến cùng thì xung đột: con đường đã hết.",
      "用六永貞，以大終也。|Dụng lục vĩnh trinh, dĩ đại chung dã.|Bền giữ chính đạo thì kết thúc lớn lao."],
    // 3 屯
    ["雖磐桓，志行正也。以貴下賤，大得民也。|Tuy bàn hoàn, chí hành chính dã. Dĩ quý hạ tiện, đại đắc dân dã.|Dù còn chần chừ, ý vẫn ngay. Người trên chịu hạ mình nên được lòng nhiều người.",
      "六二之難，乘剛也。十年乃字，反常也。|Lục nhị chi nan, thừa cương dã. Thập niên nãi tự, phản thường dã.|Khó vì ở trên hào dương cứng. Mười năm mới gả: phải chờ mọi việc trở lại bình thường.",
      "即鹿无虞，以從禽也。君子舍之，往吝窮也。|Tức lộc vô ngu, dĩ tòng cầm dã. Quân tử xả chi, vãng lận cùng dã.|Đuổi hươu không người dẫn là chạy theo con mồi. Người khôn bỏ đi, vì cứ đi sẽ khốn.",
      "求而往，明也。|Cầu nhi vãng, minh dã.|Được mời rồi mới đến là sáng suốt.",
      "屯其膏，施未光也。|Truân kỳ cao, thi vị quang dã.|Ân huệ bị nghẽn, chưa ban rộng được.",
      "泣血漣如，何可長也。|Khấp huyết liên như, hà khả trường dã.|Khóc ra máu, tình cảnh ấy không kéo dài được."],
    // 4 蒙
    ["利用刑人，以正法也。|Lợi dụng hình nhân, dĩ chính pháp dã.|Dùng phép răn là để giữ khuôn phép ngay từ đầu.",
      "子克家，剛柔接也。|Tử khắc gia, cương nhu tiếp dã.|Con gánh được việc nhà vì cứng mềm hòa hợp.",
      "勿用取女，行不順也。|Vật dụng thủ nữ, hành bất thuận dã.|Đừng cưới người ấy vì cách cư xử không thuận.",
      "困蒙之吝，獨遠實也。|Khốn mông chi lận, độc viễn thực dã.|Mê muội mà khốn vì đứng xa người có thực tài.",
      "童蒙之吉，順以巽也。|Đồng mông chi cát, thuận dĩ tốn dã.|Ngây thơ mà tốt vì biết nghe theo, khiêm nhường.",
      "利禦寇，上下順也。|Lợi ngự khấu, thượng hạ thuận dã.|Chống giặc thì trên dưới cùng thuận."],
    // 5 需
    ["需于郊，不犯難行也。利用恆，无咎，未失常也。|Nhu vu giao, bất phạm nan hành dã. Lợi dụng hằng, vô cữu, vị thất thường dã.|Đợi ở ngoài xa, không xông vào chỗ khó. Giữ nếp đều đặn nên không lỗi.",
      "需于沙，衍在中也。雖小有言，以吉終也。|Nhu vu sa, diễn tại trung dã. Tuy tiểu hữu ngôn, dĩ cát chung dã.|Đợi ở bãi cát, lòng rộng rãi giữ mức. Có chút lời ra tiếng vào nhưng cuối cùng tốt.",
      "需于泥，災在外也。自我致寇，敬慎不敗也。|Nhu vu nê, tai tại ngoại dã. Tự ngã trí khấu, kính thận bất bại dã.|Đợi trong bùn, họa ở ngay bên ngoài. Tự mình rước giặc, nhưng thận trọng thì không hỏng.",
      "需于血，順以聽也。|Nhu vu huyết, thuận dĩ thính dã.|Ở chỗ hiểm, biết thuận theo và lắng nghe nên thoát.",
      "酒食，貞吉，以中正也。|Tửu thực trinh cát, dĩ trung chính dã.|Ăn uống chờ thời mà tốt vì ở ngôi giữa, ngay chính.",
      "不速之客來，敬之終吉。雖不當位，未大失也。|Bất tốc chi khách lai, kính chi chung cát. Tuy bất đương vị, vị đại thất dã.|Khách không mời mà đến, kính trọng họ thì cuối cùng tốt. Dù ngôi không hợp, chưa mất nhiều."],
    // 6 訟
    ["不永所事，訟不可長也。雖小有言，其辯明也。|Bất vĩnh sở sự, tụng bất khả trường dã. Tuy tiểu hữu ngôn, kỳ biện minh dã.|Không theo đuổi việc kiện mãi, vì kiện không nên kéo dài. Có lời qua lại nhưng lẽ phải rõ.",
      "不克訟，歸逋竄也。自下訟上，患至掇也。|Bất khắc tụng, quy bô thoán dã. Tự hạ tụng thượng, hoạn chí xuyết dã.|Kiện không thắng thì rút về ẩn. Dưới kiện trên thì họa đến như tự nhặt lấy.",
      "食舊德，從上吉也。|Thực cựu đức, tòng thượng cát dã.|Hưởng phần cũ, theo người trên thì tốt.",
      "復即命渝，安貞，不失也。|Phục tức mệnh du, an trinh, bất thất dã.|Quay về nghe lẽ phải, đổi ý, yên giữ chính thì không mất.",
      "訟，元吉，以中正也。|Tụng nguyên cát, dĩ trung chính dã.|Xử kiện rất tốt vì công bằng, ngay chính.",
      "以訟受服，亦不足敬也。|Dĩ tụng thụ phục, diệc bất túc kính dã.|Nhờ kiện mà được ban thưởng cũng chẳng đáng trọng."],
    // 7 師
    ["師出以律；失律，凶也。|Sư xuất dĩ luật, thất luật hung dã.|Ra quân phải có kỷ luật; mất kỷ luật là xấu.",
      "在師中吉，承天寵也。王三錫命，懷萬邦也。|Tại sư trung cát, thừa thiên sủng dã. Vương tam tích mệnh, hoài vạn bang dã.|Ở giữa quân mà tốt vì được bề trên tin dùng. Vua ban lệnh ba lần vì lo yên muôn nước.",
      "師或輿尸，大无功也。|Sư hoặc dư thi, đại vô công dã.|Quân chở xác về: hoàn toàn không có công.",
      "左次无咎，未失常也。|Tả thứ vô cữu, vị thất thường dã.|Lui quân đóng lại không lỗi, chưa trái lẽ thường.",
      "長子帥師，以中行也。弟子輿尸，使不當也。|Trưởng tử suất sư, dĩ trung hành dã. Đệ tử dư thi, sử bất đáng dã.|Người lớn cầm quân vì đi đúng mực. Kẻ nhỏ cầm quân thì chở xác về: giao việc không đúng người.",
      "大君有命，以正功也。小人勿用，必亂邦也。|Đại quân hữu mệnh, dĩ chính công dã. Tiểu nhân vật dụng, tất loạn bang dã.|Vua ban lệnh là để xét công cho đúng. Đừng dùng kẻ tiểu nhân, dùng thì loạn nước."],
    // 8 比
    ["比之初六，有它吉也。|Tỷ chi sơ lục, hữu tha cát dã.|Thân nhau từ đầu bằng lòng thành thì có điều tốt bất ngờ.",
      "比之自內，不自失也。|Tỷ chi tự nội, bất tự thất dã.|Thân từ trong lòng, không tự đánh mất mình.",
      "比之匪人，不亦傷乎！|Tỷ chi phỉ nhân, bất diệc thương hồ!|Thân với người không đáng, há chẳng đau lòng.",
      "外比於賢，以從上也。|Ngoại tỷ ư hiền, dĩ tòng thượng dã.|Thân với người hiền bên ngoài là theo người trên.",
      "顯比之吉，位正中也。舍逆取順，失前禽也。邑人不誡，上使中也。|Hiển tỷ chi cát, vị chính trung dã. Xả nghịch thủ thuận, thất tiền cầm dã. Ấp nhân bất giới, thượng sử trung dã.|Thân nhau công khai mà tốt vì ở ngôi chính giữa. Bỏ kẻ chống, nhận kẻ theo, để con thú phía trước chạy. Người trong ấp không phải răn vì bề trên giữ mực.",
      "比之无首，无所終也。|Tỷ chi vô thủ, vô sở chung dã.|Thân mà không có người đứng đầu thì không có kết cục."],
    // 9 小畜
    ["復自道，其義吉也。|Phục tự đạo, kỳ nghĩa cát dã.|Trở về đường của mình, lẽ ấy là tốt.",
      "牽復在中，亦不自失也。|Khiên phục tại trung, diệc bất tự thất dã.|Dắt nhau trở về, ở giữa nên không đánh mất mình.",
      "夫妻反目，不能正室也。|Phu thê phản mục, bất năng chính thất dã.|Vợ chồng trở mặt vì không giữ được nề nếp nhà.",
      "有孚。惕出。上合志也。|Hữu phu, dịch xuất, thượng hợp chí dã.|Có lòng tin thì thoát lo sợ, vì hợp ý người trên.",
      "有孚攣如，不獨富也。|Hữu phu luyến như, bất độc phú dã.|Lòng tin gắn bó, không giàu một mình.",
      "既雨既處，德積載也。君子征凶，有所疑也。|Ký vũ ký xử, đức tích tải dã. Quân tử chinh hung, hữu sở nghi dã.|Mưa đã xuống, đã yên, đức tích đầy. Người khôn đi tiếp là xấu vì còn điều nghi ngại."],
    // 10 履
    ["素履之往，獨行願也。|Tố lý chi vãng, độc hành nguyện dã.|Đi theo lối giản dị, một mình làm điều mình muốn.",
      "幽人貞吉，中不自亂也。|U nhân trinh cát, trung bất tự loạn dã.|Người ẩn dật giữ chính được tốt vì lòng không rối.",
      "眇能視，不足以有明也。跛能履，不足以與行也。咥人之凶，位不當也。武人為于大君，志剛也。|Miểu năng thị, bất túc dĩ hữu minh dã. Bả năng lý, bất túc dĩ dữ hành dã. Điệt nhân chi hung, vị bất đáng dã. Vũ nhân vi vu đại quân, chí cương dã.|Mắt chột mà nhìn thì không thấy rõ; chân què mà đi thì không theo kịp. Bị cắn vì ở ngôi không hợp. Kẻ võ biền làm vua vì chí quá cứng.",
      "愬愬終吉，志行也。|Sách sách chung cát, chí hành dã.|Run sợ cẩn trọng mà cuối tốt vì ý chí được thực hiện.",
      "夬履貞厲，位正當也。|Quải lý trinh lệ, vị chính đáng dã.|Quyết đoán mà nguy vì đang ở ngôi đúng, dễ tự tin quá.",
      "元吉在上，大有慶也。|Nguyên cát tại thượng, đại hữu khánh dã.|Rất tốt ở cuối, có nhiều điều mừng."],
    // 11 泰
    ["拔茅征吉，志在外也。|Bạt mao chinh cát, chí tại ngoại dã.|Nhổ cỏ tranh kéo cả chùm; tiến lên tốt vì chí hướng ra ngoài.",
      "包荒，得尚于中行，以光大也。|Bao hoang, đắc thượng vu trung hành, dĩ quang đại dã.|Bao dung kẻ kém mà hợp đạo trung, vì lòng rộng sáng.",
      "无往不復，天地際也。|Vô vãng bất phục, thiên địa tế dã.|Đi rồi ắt quay về; đây là chỗ giao của trời đất.",
      "翩翩不富，皆失實也。不戒以孚，中心願也。|Phiên phiên bất phú, giai thất thực dã. Bất giới dĩ phu, trung tâm nguyện dã.|Cùng nhau bay xuống, không cậy giàu, vì đều đã hết phần thực. Không cần răn mà vẫn tin vì đúng lòng mong.",
      "以祉，元吉。中以行願也。|Dĩ chỉ nguyên cát, trung dĩ hành nguyện dã.|Được phúc, rất tốt, vì giữ mực mà làm được điều mong.",
      "城復于隍，其命亂也。|Thành phục vu hoàng, kỳ mệnh loạn dã.|Thành đổ xuống hào, mệnh lệnh đã rối."],
    // 12 否
    ["拔茅貞吉，志在君也。|Bạt mao trinh cát, chí tại quân dã.|Nhổ cỏ tranh, giữ chính thì tốt vì lòng vẫn hướng về vua.",
      "大人否，亨。不亂羣也。|Đại nhân bĩ, hanh, bất loạn quần dã.|Người lớn chịu bế tắc mà vẫn thông vì không lẫn vào bọn đông.",
      "包羞，位不當也。|Bao tu, vị bất đáng dã.|Ôm nỗi hổ thẹn vì ngôi không hợp.",
      "有命无咎，志行也。|Hữu mệnh vô cữu, chí hành dã.|Có mệnh trên, không lỗi, vì ý chí thực hiện được.",
      "大人之吉，位正當也。|Đại nhân chi cát, vị chính đáng dã.|Người lớn tốt vì ở ngôi đúng.",
      "否終則傾，何可長也。|Bĩ chung tắc khuynh, hà khả trường dã.|Bế tắc đến cùng thì đổ, không thể kéo dài."],
    // 13 同人
    ["出門同人，又誰咎也。|Xuất môn đồng nhân, hựu thùy cữu dã.|Ra khỏi cửa hòa đồng với người, ai trách được.",
      "同人于宗，吝道也。|Đồng nhân vu tông, lận đạo dã.|Chỉ hòa với người cùng họ là hẹp hòi.",
      "伏戎于莽，敵剛也。三歲不興，安行也。|Phục nhung vu mãng, địch cương dã. Tam tuế bất hưng, an hành dã.|Giấu quân trong bụi vì địch cứng. Ba năm không dấy lên được thì làm sao đi.",
      "乘其墉，義弗克也，其吉，則困而反則也。|Thừa kỳ dung, nghĩa phất khắc dã. Kỳ cát, tắc khốn nhi phản tắc dã.|Leo lên tường mà xét lẽ thì không đánh được. Tốt là vì gặp khó rồi quay về phép tắc.",
      "同人之先，以中直也。大師相遇，言相克也。|Đồng nhân chi tiên, dĩ trung trực dã. Đại sư tương ngộ, ngôn tương khắc dã.|Lúc đầu khóc vì lòng ngay thẳng. Quân lớn gặp nhau, nói là đã thắng.",
      "同人于郊，志未得也。|Đồng nhân vu giao, chí vị đắc dã.|Hòa đồng ở ngoài đồng, chí chưa đạt."],
    // 14 大有
    ["大有初九，无交害也。|Đại hữu sơ cửu, vô giao hại dã.|Lúc đầu của thời giàu có, chưa dính vào điều hại.",
      "大車以載，積中不敗也。|Đại xa dĩ tải, tích trung bất bại dã.|Xe lớn chở hàng, chất ở giữa nên không đổ.",
      "公用亨于天子，小人害也。|Công dụng hưởng vu thiên tử, tiểu nhân hại dã.|Bậc công dâng lên vua; tiểu nhân làm thế thì hại.",
      "匪其彭，无咎；明辨晰也。|Phỉ kỳ bành, vô cữu, minh biện triết dã.|Không phô trương thì không lỗi, vì biết phân biệt rõ.",
      "厥孚交如，信以發志也。威如之吉，易而无備也。|Quyết phu giao như, tín dĩ phát chí dã. Uy như chi cát, dị nhi vô bị dã.|Lấy lòng tin giao kết, tin mà khơi chí người. Có uy mà tốt vì dễ gần, người không đề phòng.",
      "大有上吉，自天佑也。|Đại hữu thượng cát, tự thiên hựu dã.|Giàu có đến cuối mà tốt, vì được trời giúp."],
    // 15 謙
    ["謙謙君子，卑以自牧也。|Khiêm khiêm quân tử, ti dĩ tự mục dã.|Người khôn khiêm nhường, tự hạ mình để tu dưỡng.",
      "鳴謙貞吉，中心得也。|Minh khiêm trinh cát, trung tâm đắc dã.|Khiêm mà có tiếng tốt vì tự đáy lòng.",
      "勞謙君子，萬民服也。|Lao khiêm quân tử, vạn dân phục dã.|Có công mà vẫn khiêm, muôn người phục.",
      "无不利撝謙；不違則也。|Vô bất lợi huy khiêm, bất vi tắc dã.|Phát huy đức khiêm thì mọi việc lợi, không trái phép.",
      "利用侵伐，征不服也。|Lợi dụng xâm phạt, chinh bất phục dã.|Đánh dẹp là để trị kẻ không phục.",
      "鳴謙，志未得也。可用行師，征邑國也。|Minh khiêm, chí vị đắc dã. Khả dụng hành sư, chinh ấp quốc dã.|Khiêm có tiếng mà chí chưa đạt; có thể dùng quân để chỉnh đốn ấp, nước của mình."],
    // 16 豫
    ["初六鳴豫，志窮凶也。|Sơ lục minh dự, chí cùng hung dã.|Mới đầu đã khoe vui, chí cạn nên xấu.",
      "不終日，貞吉；以中正也。|Bất chung nhật, trinh cát, dĩ trung chính dã.|Không đợi hết ngày đã biết dừng, tốt vì giữ đúng mực.",
      "盱豫有悔，位不當也。|Hu dự hữu hối, vị bất đáng dã.|Ngửa trông người trên mà vui, sẽ hối vì ngôi không hợp.",
      "由豫，大有得；志大行也。|Do dự, đại hữu đắc, chí đại hành dã.|Niềm vui của mọi người nhờ mình mà có, chí được thực hiện lớn.",
      "六五貞疾，乘剛也。恆不死，中未亡也。|Lục ngũ trinh tật, thừa cương dã. Hằng bất tử, trung vị vong dã.|Bệnh kéo dài vì cưỡi trên hào cứng. Lâu mà không chết vì còn giữ ngôi giữa.",
      "冥豫在上，何可長也。|Minh dự tại thượng, hà khả trường dã.|Mê vui ở trên cùng, sao giữ lâu được."],
    // 17 隨
    ["官有渝，從正吉也。出門交有功，不失也。|Quan hữu du, tòng chính cát dã. Xuất môn giao hữu công, bất thất dã.|Chủ ý thay đổi mà theo lẽ phải thì tốt. Ra ngoài giao thiệp có công, không mất gì.",
      "係小子，弗兼與也。|Hệ tiểu tử, phất kiêm dữ dã.|Bám kẻ nhỏ thì mất người lớn: không theo được cả hai.",
      "係丈夫，志舍下也。|Hệ trượng phu, chí xả hạ dã.|Theo người lớn là đã quyết bỏ kẻ ở dưới.",
      "隨有獲，其義凶也。有孚在道，明功也。|Tùy hữu hoạch, kỳ nghĩa hung dã. Hữu phu tại đạo, minh công dã.|Người theo mà thu về cho mình thì xét lẽ là xấu. Giữ lòng tin, đi đúng đường thì công rõ ràng.",
      "孚于嘉，吉；位正中也。|Phu vu gia, cát, vị chính trung dã.|Tin vào điều tốt đẹp nên tốt, vì ở ngôi chính giữa.",
      "拘係之，上窮也。|Câu hệ chi, thượng cùng dã.|Bị trói buộc giữ lại, vì đã lên đến cùng."],
    // 18 蠱
    ["幹父之蠱，意承考也。|Cán phụ chi cổ, ý thừa khảo dã.|Sửa lỗi của cha là có ý nối chí cha.",
      "幹母之蠱，得中道也。|Cán mẫu chi cổ, đắc trung đạo dã.|Sửa lỗi của mẹ thì nên mềm mỏng, giữ mực vừa phải.",
      "幹父之蠱，終无咎也。|Cán phụ chi cổ, chung vô cữu dã.|Sửa lỗi của cha hơi gắt nhưng cuối cùng không lỗi.",
      "裕父之蠱，往未得也。|Dụ phụ chi cổ, vãng vị đắc dã.|Dung túng lỗi của cha thì đi tiếp chẳng được gì.",
      "幹父用譽，承以德也。|Cán phụ dụng dự, thừa dĩ đức dã.|Sửa lỗi cha mà được khen vì lấy đức nối nghiệp.",
      "不事王侯，志可則也。|Bất sự vương hầu, chí khả tắc dã.|Không thờ vua chúa, chí ấy đáng làm gương."],
    // 19 臨
    ["咸臨貞吉，志行正也。|Hàm lâm trinh cát, chí hành chính dã.|Cảm hóa mà đến với người, giữ chính thì tốt vì ý chí ngay.",
      "咸臨，吉无不利；未順命也。|Hàm lâm, cát vô bất lợi, vị thuận mệnh dã.|Cảm hóa mà đến, tốt, mọi việc lợi, không phải chỉ vì vâng lệnh.",
      "甘臨，位不當也。既憂之，咎不長也。|Cam lâm, vị bất đáng dã. Ký ưu chi, cữu bất trường dã.|Dùng lời ngọt để cai quản vì ngôi không hợp. Biết lo sửa thì lỗi không kéo dài.",
      "至臨无咎，位當也。|Chí lâm vô cữu, vị đáng dã.|Tận tình đến với người dưới, không lỗi vì ngôi hợp.",
      "大君之宜，行中之謂也。|Đại quân chi nghi, hành trung chi vị dã.|Việc nên làm của bậc vua là đi theo đường giữa.",
      "敦臨之吉，志在內也。|Đôn lâm chi cát, chí tại nội dã.|Hậu đãi người dưới mà tốt vì lòng hướng vào trong."],
    // 20 觀
    ["初六童觀，小人道也。|Sơ lục đồng quan, tiểu nhân đạo dã.|Nhìn như trẻ con là cách thấy của người tầm thường.",
      "窺觀女貞，亦可醜也。|Khuy quan nữ trinh, diệc khả xú dã.|Nhìn trộm qua khe là lối của đàn bà; đàn ông làm thế thì đáng hổ.",
      "觀我生，進退；未失道也。|Quan ngã sinh, tiến thoái, vị thất đạo dã.|Xét việc mình làm để tiến lui, chưa mất đường.",
      "觀國之光，尚賓也。|Quan quốc chi quang, thượng tân dã.|Thấy vẻ sáng của nước thì muốn được làm khách của vua.",
      "觀我生，觀民也。|Quan ngã sinh, quan dân dã.|Xét mình bằng cách nhìn vào dân.",
      "觀其生，志未平也。|Quan kỳ sinh, chí vị bình dã.|Còn phải xét mình, lòng chưa yên."],
    // 21 噬嗑
    ["屨校滅趾，不行也。|Lý giảo diệt chỉ, bất hành dã.|Bị cùm chân để không đi tiếp vào điều sai.",
      "噬膚滅鼻，乘剛也。|Phệ phu diệt tỵ, thừa cương dã.|Cắn sâu đến mất mũi vì cưỡi lên hào cứng, phải mạnh tay.",
      "遇毒，位不當也。|Ngộ độc, vị bất đáng dã.|Gặp thứ độc vì ngôi không hợp.",
      "利艱貞吉，未光也。|Lợi gian trinh cát, vị quang dã.|Chịu khó giữ chính thì tốt, nhưng chưa rạng rỡ.",
      "貞厲无咎，得當也。|Trinh lệ vô cữu, đắc đáng dã.|Giữ chính, biết nguy mà không lỗi vì xử đúng.",
      "何校滅耳，聰不明也。|Hạ giảo diệt nhĩ, thông bất minh dã.|Gông che mất tai vì nghe không rõ, không chịu nghe."],
    // 22 賁
    ["舍車而徒，義弗乘也。|Xả xa nhi đồ, nghĩa phất thừa dã.|Bỏ xe đi bộ vì xét lẽ không nên ngồi xe.",
      "賁其須，與上興也。|Bí kỳ tu, dữ thượng hưng dã.|Chải chuốt râu là đi theo người trên mà dấy lên.",
      "永貞之吉，終莫之陵也。|Vĩnh trinh chi cát, chung mạc chi lăng dã.|Bền giữ chính thì tốt, cuối cùng không ai lấn được.",
      "六四，當位疑也。匪寇婚媾，終无尤也。|Lục tứ, đương vị nghi dã. Phỉ khấu hôn cấu, chung vô vưu dã.|Ngôi này dễ khiến người nghi. Người đến không phải giặc mà để kết thân, cuối cùng không lỗi.",
      "六五之吉，有喜也。|Lục ngũ chi cát, hữu hỉ dã.|Tốt vì có việc vui.",
      "白賁无咎，上得志也。|Bạch bí vô cữu, thượng đắc chí dã.|Trang sức mộc mạc mà không lỗi, ở trên cùng đạt chí."],
    // 23 剝
    ["剝牀以足，以滅下也。|Bác sàng dĩ túc, dĩ diệt hạ dã.|Giường hỏng từ chân là phá từ bên dưới.",
      "剝牀以辨，未有與也。|Bác sàng dĩ biện, vị hữu dữ dã.|Giường hỏng đến khung vì chưa có ai giúp.",
      "剝之无咎，失上下也。|Bác chi vô cữu, thất thượng hạ dã.|Ở thời suy mà không lỗi vì tách khỏi bọn trên dưới.",
      "剝牀以膚，切近災也。|Bác sàng dĩ phu, thiết cận tai dã.|Hỏng đến da người nằm, họa đã sát bên.",
      "以宮人寵，終无尤也。|Dĩ cung nhân sủng, chung vô vưu dã.|Dẫn cả đoàn đến nhận ân sủng, cuối cùng không lỗi.",
      "君子得輿，民所載也。小人剝廬，終不可用也。|Quân tử đắc dư, dân sở tải dã. Tiểu nhân bác lư, chung bất khả dụng dã.|Người khôn được xe vì dân nâng đỡ. Kẻ tiểu nhân phá nhà mình, rốt cuộc không dùng được."],
    // 24 復
    ["不遠之復，以修身也。|Bất viễn chi phục, dĩ tu thân dã.|Lạc chưa xa đã quay lại, nhờ biết sửa mình.",
      "休復之吉，以下仁也。|Hưu phục chi cát, dĩ hạ nhân dã.|Quay về một cách êm đẹp vì biết hạ mình theo người nhân.",
      "頻復之厲，義无咎也。|Tần phục chi lệ, nghĩa vô cữu dã.|Lỗi rồi sửa nhiều lần thì nguy, nhưng xét lẽ vẫn không lỗi.",
      "中行獨復，以從道也。|Trung hành độc phục, dĩ tòng đạo dã.|Đi giữa đám đông mà một mình quay về, vì theo đạo.",
      "敦復无悔，中以自考也。|Đôn phục vô hối, trung dĩ tự khảo dã.|Thật lòng quay về không hối, vì giữ mực mà tự xét mình.",
      "迷復之凶，反君道也。|Mê phục chi hung, phản quân đạo dã.|Lạc mà không biết quay về là xấu, trái đạo người cầm đầu."],
    // 25 无妄
    ["无妄之往，得志也。|Vô vọng chi vãng, đắc chí dã.|Đi với lòng không gian dối thì đạt chí.",
      "不耕穫，未富也。|Bất canh hoạch, vị phú dã.|Không cày mà gặt: không phải vì ham giàu.",
      "行人得牛，邑人災也。|Hành nhân đắc ngưu, ấp nhân tai dã.|Người qua đường được bò thì người trong ấp gặp họa.",
      "可貞无咎，固有之也。|Khả trinh vô cữu, cố hữu chi dã.|Giữ chính thì không lỗi, vì đức ấy vốn có sẵn.",
      "无妄之藥，不可試也。|Vô vọng chi dược, bất khả thí dã.|Bệnh không do mình gây thì đừng thử thuốc lung tung.",
      "无妄之行，窮之災也。|Vô vọng chi hành, cùng chi tai dã.|Đến lúc cùng mà vẫn cố làm thì gặp họa."],
    // 26 大畜
    ["有厲利已，不犯災也。|Hữu lệ lợi dĩ, bất phạm tai dã.|Có nguy thì nên dừng, để không chạm vào họa.",
      "輿說輹，中无尤也。|Dư thoát phúc, trung vô vưu dã.|Tháo trục xe không đi vì giữ mực, không lỗi.",
      "利有攸往，上合志也。|Lợi hữu du vãng, thượng hợp chí dã.|Nên đi tới, vì hợp ý người trên.",
      "六四元吉，有喜也。|Lục tứ nguyên cát, hữu hỉ dã.|Ngăn từ lúc còn non nên rất tốt, có việc vui.",
      "六五之吉，有慶也。|Lục ngũ chi cát, hữu khánh dã.|Tốt vì có phúc lớn.",
      "何天之衢，道大行也。|Hà thiên chi cù, đạo đại hành dã.|Đường trời thênh thang, đạo được thực hiện rộng."],
    // 27 頤
    ["觀我朵頤，亦不足貴也。|Quan ngã đóa di, diệc bất túc quý dã.|Nhìn người ăn mà thèm thì chẳng đáng quý.",
      "六二征凶，行失類也。|Lục nhị chinh hung, hành thất loại dã.|Đi tới là xấu vì bỏ người cùng loại.",
      "十年勿用，道大悖也。|Thập niên vật dụng, đạo đại bội dã.|Mười năm không dùng được vì trái đạo nặng.",
      "顛頤之吉，上施光也。|Điên di chi cát, thượng thi quang dã.|Nhờ người dưới nuôi mà tốt vì người trên ban ơn rộng.",
      "居貞之吉，順以從上也。|Cư trinh chi cát, thuận dĩ tòng thượng dã.|Ở yên giữ chính thì tốt, vì thuận theo người trên.",
      "由頤厲吉，大有慶也。|Do di lệ cát, đại hữu khánh dã.|Mọi người nhờ mình mà được nuôi; biết nguy thì tốt, có phúc lớn."],
    // 28 大過
    ["藉用白茅，柔在下也。|Tạ dụng bạch mao, nhu tại hạ dã.|Lót cỏ tranh trắng, mềm ở dưới: rất cẩn thận.",
      "老夫女妻，過以相與也。|Lão phu nữ thê, quá dĩ tương dữ dã.|Chồng già vợ trẻ, chênh lệch mà vẫn giúp nhau.",
      "棟橈之凶，不可以有輔也。|Đống nạo chi hung, bất khả dĩ hữu phụ dã.|Xà nhà cong là xấu vì không ai đỡ được.",
      "棟隆之吉，不橈乎下也。|Đống long chi cát, bất nạo hồ hạ dã.|Xà nhà vồng lên là tốt vì không oằn xuống dưới.",
      "枯楊生華，何可久也。老婦士夫，亦可醜也。|Khô dương sinh hoa, hà khả cửu dã. Lão phụ sĩ phu, diệc khả xú dã.|Cây dương khô ra hoa sao bền được. Vợ già chồng trẻ cũng đáng ngượng.",
      "過涉之凶，不可咎也。|Quá thiệp chi hung, bất khả cữu dã.|Lội qua sông sâu mà gặp nạn, không thể trách."],
    // 29 坎
    ["習坎入坎，失道凶也。|Tập khảm nhập khảm, thất đạo hung dã.|Rơi sâu vào hố hiểm vì lạc đường, xấu.",
      "求小得，未出中也。|Cầu tiểu đắc, vị xuất trung dã.|Cầu nhỏ thì được, nhưng chưa ra khỏi chỗ hiểm.",
      "來之坎坎，終无功也。|Lai chi khảm khảm, chung vô công dã.|Tới lui đều hiểm, rốt cuộc không có công.",
      "樽酒簋貳，剛柔際也。|Tôn tửu quỹ nhị, cương nhu tế dã.|Chén rượu, bát cơm đạm bạc: lúc cứng mềm giao nhau.",
      "坎不盈，中未大也。|Khảm bất doanh, trung vị đại dã.|Hố chưa đầy, vì đức ở giữa chưa lớn.",
      "上六失道，凶三歲也。|Thượng lục thất đạo, hung tam tuế dã.|Mất đường ở trên cùng, xấu kéo ba năm."],
    // 30 離
    ["履錯之敬，以辟咎也。|Lý thác chi kính, dĩ tị cữu dã.|Bước đầu lộn xộn mà biết kính cẩn thì tránh được lỗi.",
      "黃離元吉，得中道也。|Hoàng ly nguyên cát, đắc trung đạo dã.|Ánh sáng vàng rất tốt vì giữ đường giữa.",
      "日昃之離，何可久也。|Nhật trắc chi ly, hà khả cửu dã.|Mặt trời xế bóng, sao sáng lâu được.",
      "突如其來如，无所容也。|Đột như kỳ lai như, vô sở dung dã.|Đến đột ngột hung hăng thì không nơi dung thân.",
      "六五之吉，離王公也。|Lục ngũ chi cát, ly vương công dã.|Tốt vì nương vào ngôi vua chúa.",
      "王用出征，以正邦也。|Vương dụng xuất chinh, dĩ chính bang dã.|Vua ra quân là để sửa yên đất nước."],
    // 31 咸
    ["咸其拇，志在外也。|Hàm kỳ mẫu, chí tại ngoại dã.|Cảm ở ngón chân cái, ý đã hướng ra ngoài.",
      "雖凶，居吉，順不害也。|Tuy hung, cư cát, thuận bất hại dã.|Dù xấu mà ở yên thì tốt, thuận theo thì không hại.",
      "咸其股，亦不處也。志在隨人，所執下也。|Hàm kỳ cổ, diệc bất xử dã. Chí tại tùy nhân, sở chấp hạ dã.|Cảm ở đùi, không chịu ngồi yên. Chỉ muốn chạy theo người, điều nắm giữ thấp kém.",
      "貞吉悔亡，未感害也。憧憧往來，未光大也。|Trinh cát hối vong, vị cảm hại dã. Đồng đồng vãng lai, vị quang đại dã.|Giữ chính thì tốt, hết hối, chưa bị cảm điều hại. Bồn chồn qua lại thì lòng chưa rộng sáng.",
      "咸其脢，志末也。|Hàm kỳ mai, chí mạt dã.|Cảm ở lưng, ý chí còn nông.",
      "咸其輔，頰，舌，滕口說也。|Hàm kỳ phụ giáp thiệt, đằng khẩu thuyết dã.|Cảm ở mép, má, lưỡi: chỉ là nói suông."],
    // 32 恒
    ["浚恆之凶，始求深也。|Tuấn hằng chi hung, thủy cầu thâm dã.|Mới đầu đã đòi sâu nên xấu.",
      "九二悔亡，能久中也。|Cửu nhị hối vong, năng cửu trung dã.|Hết hối vì giữ được mực giữa lâu dài.",
      "不恆其德，无所容也。|Bất hằng kỳ đức, vô sở dung dã.|Đức không bền thì không nơi dung thân.",
      "久非其位，安得禽也。|Cửu phi kỳ vị, an đắc cầm dã.|Ở lâu chỗ không phải của mình thì làm sao săn được thú.",
      "婦人貞吉，從一而終也。夫子制義，從婦凶也。|Phụ nhân trinh cát, tòng nhất nhi chung dã. Phu tử chế nghĩa, tòng phụ hung dã.|Đàn bà giữ chính là tốt vì theo một người đến cuối. Đàn ông phải tự định lẽ phải, cứ theo vợ thì xấu.",
      "振恆在上，大无功也。|Chấn hằng tại thượng, đại vô công dã.|Ở trên cùng mà cứ xao động thì không làm nên công."],
    // 33 遯
    ["遯尾之厲，不往何災也。|Độn vĩ chi lệ, bất vãng hà tai dã.|Lui sau cùng thì nguy; nếu không đi tiếp thì có họa gì.",
      "執用黃牛，固志也。|Chấp dụng hoàng ngưu, cố chí dã.|Buộc chặt bằng da bò vàng: giữ vững ý chí.",
      "係遯之厲，有疾憊也。畜臣妾吉，不可大事也。|Hệ độn chi lệ, hữu tật bại dã. Súc thần thiếp cát, bất khả đại sự dã.|Muốn lui mà còn vướng bận thì nguy, mệt mỏi như bệnh. Nuôi người hầu thì tốt, việc lớn thì không làm được.",
      "君子好遯，小人否也。|Quân tử hiếu độn, tiểu nhân bĩ dã.|Người khôn biết lui đúng lúc, kẻ tiểu nhân thì không làm được.",
      "嘉遯貞吉，以正志也。|Gia độn trinh cát, dĩ chính chí dã.|Lui một cách đẹp đẽ, giữ chính thì tốt, vì chí ngay.",
      "肥遯，无不利；无所疑也。|Phì độn, vô bất lợi, vô sở nghi dã.|Lui thong dong, mọi việc lợi, không còn điều gì vướng."],
    // 34 大壯
    ["壯于趾，其孚窮也。|Tráng vu chỉ, kỳ phu cùng dã.|Mạnh ở ngón chân mà xông lên thì ắt khốn.",
      "九二貞吉，以中也。|Cửu nhị trinh cát, dĩ trung dã.|Giữ chính thì tốt vì ở ngôi giữa.",
      "小人用壯，君子罔也。|Tiểu nhân dụng tráng, quân tử võng dã.|Tiểu nhân thì dùng sức, người khôn thì không làm thế.",
      "藩決不羸，尚往也。|Phiên quyết bất luy, thượng vãng dã.|Rào đã mở, sừng không mắc, nên cứ tiến lên.",
      "喪羊于易，位不當也。|Táng dương vu dịch, vị bất đáng dã.|Mất dê ở chỗ dễ dàng vì ngôi không hợp.",
      "不能退，不能遂，不詳也。艱則吉，咎不長也。|Bất năng thoái, bất năng toại, bất tường dã. Gian tắc cát, cữu bất trường dã.|Không lui được, không tiến được vì không xét kỹ. Chịu khó thì tốt, lỗi không kéo dài."],
    // 35 晉
    ["晉如，摧如；獨行正也。裕无咎；未受命也。|Tấn như, tồi như, độc hành chính dã. Dụ vô cữu, vị thụ mệnh dã.|Muốn tiến mà bị cản, một mình vẫn đi ngay. Thong thả thì không lỗi, vì chưa nhận chức.",
      "受茲介福，以中正也。|Thụ tư giới phúc, dĩ trung chính dã.|Nhận phúc lớn vì ở ngôi giữa, ngay chính.",
      "眾允之志，上行也。|Chúng doãn chi chí, thượng hành dã.|Được mọi người tin theo vì chí hướng lên trên.",
      "鼫鼠貞厲，位不當也。|Thạch thử trinh lệ, vị bất đáng dã.|Như con chuột đồng tham lam, dù giữ cũng nguy, vì ngôi không hợp.",
      "失得勿恤，往有慶也。|Thất đắc vật tuất, vãng hữu khánh dã.|Đừng lo được mất, đi tới có điều mừng.",
      "維用伐邑，道未光也。|Duy dụng phạt ấp, đạo vị quang dã.|Chỉ dùng sức để dẹp ấp mình, đạo chưa sáng."],
    // 36 明夷
    ["君子于行，義不食也。|Quân tử vu hành, nghĩa bất thực dã.|Người khôn ra đi, xét lẽ nên dù đói cũng không ăn.",
      "六二之吉，順以則也。|Lục nhị chi cát, thuận dĩ tắc dã.|Tốt vì thuận theo phép tắc.",
      "南狩之志，乃大得也。|Nam thú chi chí, nãi đại đắc dã.|Chí đi săn phương nam, được thành công lớn.",
      "入于左腹，獲心意也。|Nhập vu tả phúc, hoạch tâm ý dã.|Vào sâu bên trong, hiểu được ý của người.",
      "箕子之貞，明不可息也。|Cơ Tử chi trinh, minh bất khả tức dã.|Cơ Tử giữ chính: ánh sáng bên trong không thể tắt.",
      "初登于天，照四國也。後入于地，失則也。|Sơ đăng vu thiên, chiếu tứ quốc dã. Hậu nhập vu địa, thất tắc dã.|Lúc đầu lên trời, soi khắp bốn phương. Sau rơi xuống đất vì mất phép tắc."],
    // 37 家人
    ["閑有家，志未變也。|Nhàn hữu gia, chí vị biến dã.|Đặt nề nếp nhà từ đầu, khi lòng người chưa đổi.",
      "六二之吉，順以巽也。|Lục nhị chi cát, thuận dĩ tốn dã.|Tốt vì thuận theo và mềm mỏng.",
      "家人嗃嗃，未失也；婦子嘻嘻，失家節也。|Gia nhân hạc hạc, vị thất dã. Phụ tử hi hi, thất gia tiết dã.|Nhà nghiêm khắc thì chưa mất gì. Vợ con cười cợt suốt thì mất nề nếp.",
      "富家大吉，順在位也。|Phú gia đại cát, thuận tại vị dã.|Làm giàu cho nhà rất tốt, vì thuận mà ở đúng ngôi.",
      "王假有家，交相愛也。|Vương cách hữu gia, giao tương ái dã.|Chủ nhà cảm hóa cả nhà, mọi người thương nhau.",
      "威如之吉，反身之謂也。|Uy như chi cát, phản thân chi vị dã.|Có uy mà tốt là nhờ tự xét lại mình trước."],
    // 38 睽
    ["見惡人，以辟咎也。|Kiến ác nhân, dĩ tị cữu dã.|Gặp kẻ xấu để tránh lỗi, không gây thù.",
      "遇主于巷，未失道也。|Ngộ chủ vu hạng, vị thất đạo dã.|Gặp chủ ở ngõ hẹp, vẫn chưa mất đường.",
      "見輿曳，位不當也。无初有終，遇剛也。|Kiến dư duệ, vị bất đáng dã. Vô sơ hữu chung, ngộ cương dã.|Xe bị kéo lại vì ngôi không hợp. Đầu không tốt mà cuối tốt, vì gặp được người cứng rắn.",
      "交孚无咎，志行也。|Giao phu vô cữu, chí hành dã.|Tin nhau nên không lỗi, ý chí được thực hiện.",
      "厥宗噬膚，往有慶也。|Quyết tông phệ phu, vãng hữu khánh dã.|Người cùng phe gắn bó như cắn vào da, đi tới có mừng.",
      "遇雨之吉，群疑亡也。|Ngộ vũ chi cát, quần nghi vong dã.|Gặp mưa mà tốt vì mọi ngờ vực tan hết."],
    // 39 蹇
    ["往蹇來譽，宜待也。|Vãng kiển lai dự, nghi đãi dã.|Đi thì gặp khó, ở lại thì được khen: nên chờ.",
      "王臣蹇蹇，終无尤也。|Vương thần kiển kiển, chung vô vưu dã.|Bề tôi gặp khó chồng chất vì việc chung, cuối cùng không lỗi.",
      "往蹇來反，內喜之也。|Vãng kiển lai phản, nội hỉ chi dã.|Đi thì khó, quay lại thì người trong nhà mừng.",
      "往蹇來連，當位實也。|Vãng kiển lai liên, đương vị thực dã.|Đi thì khó, quay lại để liên kết, vì ngôi đúng và thật.",
      "大蹇朋來，以中節也。|Đại kiển bằng lai, dĩ trung tiết dã.|Khó lớn mà bạn đến, vì giữ mực giữa.",
      "往蹇來碩，志在內也。利見大人，以從貴也。|Vãng kiển lai thạc, chí tại nội dã. Lợi kiến đại nhân, dĩ tòng quý dã.|Đi thì khó, quay lại thì được lớn, vì lòng hướng vào trong. Nên gặp người lớn để theo người tài."],
    // 40 解
    ["剛柔之際，義无咎也。|Cương nhu chi tế, nghĩa vô cữu dã.|Cứng mềm gặp nhau, xét lẽ không lỗi.",
      "九二貞吉，得中道也。|Cửu nhị trinh cát, đắc trung đạo dã.|Giữ chính thì tốt vì đi đường giữa.",
      "負且乘，亦可醜也，自我致戎，又誰咎也。|Phụ thả thừa, diệc khả xú dã. Tự ngã trí nhung, hựu thùy cữu dã.|Vừa gánh vừa ngồi xe thật đáng ngượng. Tự mình gọi giặc đến thì còn trách ai.",
      "解而拇，未當位也。|Giải nhi mẫu, vị đương vị dã.|Gỡ ngón chân cái ra vì ngôi chưa hợp.",
      "君子有解，小人退也。|Quân tử hữu giải, tiểu nhân thoái dã.|Người khôn gỡ được thì kẻ tiểu nhân lui.",
      "公用射隼，以解悖也。|Công dụng xạ chuẩn, dĩ giải bội dã.|Bậc công bắn chim cắt là để gỡ kẻ ngang ngược."],
    // 41 損
    ["已事遄往，尚合志也。|Dĩ sự thuyên vãng, thượng hợp chí dã.|Xong việc mình thì đi giúp ngay, vì hợp ý người trên.",
      "九二利貞，中以為志也。|Cửu nhị lợi trinh, trung dĩ vi chí dã.|Nên giữ chính vì lấy mực giữa làm chí.",
      "一人行，三則疑也。|Nhất nhân hành, tam tắc nghi dã.|Một người đi thì được bạn; ba người thì sinh ngờ.",
      "損其疾，亦可喜也。|Tổn kỳ tật, diệc khả hỉ dã.|Bớt được tật xấu cũng là điều đáng mừng.",
      "六五元吉，自上佑也。|Lục ngũ nguyên cát, tự thượng hựu dã.|Rất tốt vì được trời trên giúp.",
      "弗損益之，大得志也。|Phất tổn ích chi, đại đắc chí dã.|Không bớt của ai mà vẫn làm lợi cho người, đạt chí lớn."],
    // 42 益
    ["元吉无咎，下不厚事也。|Nguyên cát vô cữu, hạ bất hậu sự dã.|Phải làm rất tốt mới không lỗi, vì người dưới vốn không gánh việc lớn.",
      "或益之，自外來也。|Hoặc ích chi, tự ngoại lai dã.|Có người giúp thêm, từ bên ngoài đến.",
      "益用凶事，固有之也。|Ích dụng hung sự, cố hữu chi dã.|Dùng việc khó để làm lợi, vì vốn nên như thế.",
      "告公從，以益志也。|Cáo công tòng, dĩ ích chí dã.|Bày tỏ với bề trên mà được nghe theo, vì ý làm lợi cho người.",
      "有孚惠心，勿問之矣。惠我德，大得志也。|Hữu phu huệ tâm, vật vấn chi hĩ. Huệ ngã đức, đại đắc chí dã.|Có lòng tin và tâm làm ơn thì khỏi phải hỏi. Người đáp lại đức mình, đạt chí lớn.",
      "莫益之，偏辭也。或擊之，自外來也。|Mạc ích chi, thiên từ dã. Hoặc kích chi, tự ngoại lai dã.|Không ai giúp vì chỉ nói cho lợi mình. Có kẻ đánh, từ ngoài tới."],
    // 43 夬
    ["不勝而往，咎也。|Bất thắng nhi vãng, cữu dã.|Không thắng nổi mà cứ đi là lỗi.",
      "莫夜有戎，得中道也。|Mộ dạ hữu nhung, đắc trung đạo dã.|Đêm có giặc mà không lo vì giữ đường giữa.",
      "君子夬夬，終无咎也。|Quân tử quải quải, chung vô cữu dã.|Người khôn quyết dứt khoát, cuối cùng không lỗi.",
      "其行次且，位不當也。聞言不信，聰不明也。|Kỳ hành tư thư, vị bất đáng dã. Văn ngôn bất tín, thông bất minh dã.|Đi lẩy bẩy vì ngôi không hợp. Nghe lời mà không tin vì nghe không thấu.",
      "中行无咎，中未光也。|Trung hành vô cữu, trung vị quang dã.|Đi đường giữa thì không lỗi, nhưng đức chưa sáng rõ.",
      "无號之凶，終不可長也。|Vô hào chi hung, chung bất khả trường dã.|Kêu không ai nghe là xấu, rốt cuộc không giữ lâu."],
    // 44 姤
    ["繫于金柅，柔道牽也。|Hệ vu kim nỉ, nhu đạo khiên dã.|Buộc vào cái chặn bằng kim loại vì cái mềm đang kéo theo.",
      "包有魚，義不及賓也。|Bao hữu ngư, nghĩa bất cập tân dã.|Bếp có cá, xét lẽ không để tới khách.",
      "其行次且，行未牽也。|Kỳ hành tư thư, hành vị khiên dã.|Đi lẩy bẩy nhưng chưa bị lôi kéo.",
      "无魚之凶，遠民也。|Vô ngư chi hung, viễn dân dã.|Bếp không cá là xấu vì xa dân.",
      "九五含章，中正也。有隕自天，志不舍命也。|Cửu ngũ hàm chương, trung chính dã. Hữu vẫn tự thiên, chí bất xả mệnh dã.|Giữ vẻ đẹp bên trong vì ngay chính. Có điều từ trời rơi xuống vì chí không bỏ mệnh trời.",
      "姤其角，上窮吝也。|Cấu kỳ giác, thượng cùng lận dã.|Gặp nhau ở sừng, lên đến cùng nên khó."],
    // 45 萃
    ["乃亂乃萃，其志亂也。|Nãi loạn nãi tụy, kỳ chí loạn dã.|Lúc rối lúc tụ vì lòng còn rối.",
      "引吉无咎，中未變也。|Dẫn cát vô cữu, trung vị biến dã.|Được dẫn vào thì tốt, không lỗi, vì giữ mực không đổi.",
      "往无咎，上巽也。|Vãng vô cữu, thượng tốn dã.|Đi tới không lỗi, vì người trên mềm mỏng.",
      "大吉无咎，位不當也。|Đại cát vô cữu, vị bất đáng dã.|Phải rất tốt mới không lỗi, vì ngôi không hợp.",
      "萃有位，志未光也。|Tụy hữu vị, chí vị quang dã.|Tụ người có ngôi nhưng chí chưa sáng.",
      "齎咨涕洟，未安上也。|Tê tư thế di, vị an thượng dã.|Than thở nước mắt nước mũi vì ở trên cùng chưa yên."],
    // 46 升
    ["允升大吉，上合志也。|Doãn thăng đại cát, thượng hợp chí dã.|Được tin mà lên, rất tốt, vì hợp ý người trên.",
      "九二之孚，有喜也。|Cửu nhị chi phu, hữu hỉ dã.|Có lòng thành nên có việc vui.",
      "升虛邑，无所疑也。|Thăng hư ấp, vô sở nghi dã.|Lên như vào ấp không người, không gì ngăn trở.",
      "王用亨于岐山，順事也。|Vương dụng hưởng vu Kỳ sơn, thuận sự dã.|Vua tế ở núi Kỳ, thuận việc mà làm.",
      "貞吉升階，大得志也。|Trinh cát thăng giai, đại đắc chí dã.|Giữ chính thì tốt, lên từng bậc, đạt chí lớn.",
      "冥升在上，消不富也。|Minh thăng tại thượng, tiêu bất phú dã.|Lên mãi không biết dừng thì hao mòn, không giàu thêm."],
    // 47 困
    ["入于幽谷，幽不明也。|Nhập vu u cốc, u bất minh dã.|Vào hang tối vì không thấy rõ đường.",
      "困于酒食，中有慶也。|Khốn vu tửu thực, trung hữu khánh dã.|Khốn vì rượu thịt nhưng giữ mực nên có phúc.",
      "據于蒺藜，乘剛也。入于其宮，不見其妻，不祥也。|Cứ vu tật lê, thừa cương dã. Nhập vu kỳ cung, bất kiến kỳ thê, bất tường dã.|Ngồi trên gai vì cưỡi lên hào cứng. Về nhà không thấy vợ là điềm chẳng lành.",
      "來徐徐，志在下也。雖不當位，有與也。|Lai từ từ, chí tại hạ dã. Tuy bất đương vị, hữu dữ dã.|Đến chậm chạp vì lòng hướng về người dưới. Dù ngôi không hợp, vẫn có người giúp.",
      "劓刖，志未得也。乃徐有說，以中直也。利用祭祀，受福也。|Nghị nguyệt, chí vị đắc dã. Nãi từ hữu duyệt, dĩ trung trực dã. Lợi dụng tế tự, thụ phúc dã.|Bị cắt mũi chặt chân, chí chưa đạt. Từ từ sẽ vui vì ngay thẳng. Nên thành tâm cúng tế để nhận phúc.",
      "困于葛藟，未當也。動悔，有悔，吉行也。|Khốn vu cát lũy, vị đáng dã. Động hối hữu hối, cát hành dã.|Vướng dây leo vì chưa xử đúng. Biết hối mà sửa thì đi là tốt."],
    // 48 井
    ["井泥不食，下也。舊井无禽，時舍也。|Tỉnh nê bất thực, hạ dã. Cựu tỉnh vô cầm, thời xả dã.|Giếng bùn không ai múc vì ở chỗ thấp. Giếng cũ chim không đến, bị thời bỏ rơi.",
      "井谷射鮒，无與也。|Tỉnh cốc xạ phụ, vô dữ dã.|Nước giếng chỉ đủ cho cá nhỏ vì không ai giúp.",
      "井渫不食，行惻也。求王明，受福也。|Tỉnh tiết bất thực, hành trắc dã. Cầu vương minh, thụ phúc dã.|Giếng đã sạch mà không ai múc, người qua thấy xót. Cầu có vua sáng để cùng nhận phúc.",
      "井甃无咎，修井也。|Tỉnh trứu vô cữu, tu tỉnh dã.|Xây lại thành giếng, không lỗi, vì đang sửa giếng.",
      "寒泉之食，中正也。|Hàn tuyền chi thực, trung chính dã.|Uống được nước suối mát vì ngay chính.",
      "元吉在上，大成也。|Nguyên cát tại thượng, đại thành dã.|Rất tốt ở trên cùng: việc thành lớn."],
    // 49 革
    ["鞏用黃牛，不可以有為也。|Củng dụng hoàng ngưu, bất khả dĩ hữu vi dã.|Buộc chặt bằng da bò vàng: lúc này chưa nên làm gì.",
      "已日革之，行有嘉也。|Dĩ nhật cách chi, hành hữu gia dã.|Đến ngày đã chín mới đổi, làm thì có điều tốt.",
      "革言三就，又何之矣。|Cách ngôn tam tựu, hựu hà chi hĩ.|Bàn việc đổi đến ba lần đã thành, còn đi đâu nữa.",
      "改命之吉，信志也。|Cải mệnh chi cát, tín chí dã.|Đổi mệnh mà tốt vì mọi người tin ý mình.",
      "大人虎變，其文炳也。|Đại nhân hổ biến, kỳ văn bỉnh dã.|Người lớn đổi như vằn hổ, rực rỡ rõ ràng.",
      "君子豹變，其文蔚也。小人革面，順以從君也。|Quân tử báo biến, kỳ văn úy dã. Tiểu nhân cách diện, thuận dĩ tòng quân dã.|Người khôn đổi như vằn báo, đẹp đẽ. Kẻ tiểu nhân đổi bề mặt, thuận theo người trên."],
    // 50 鼎
    ["鼎顛趾，未悖也。利出否，以從貴也。|Đỉnh điên chỉ, vị bội dã. Lợi xuất bĩ, dĩ tòng quý dã.|Vạc lật chân chưa phải trái lẽ. Đổ được cặn bẩn ra để theo cái tốt.",
      "鼎有實，慎所之也。我仇有疾，終无尤也。|Đỉnh hữu thực, thận sở chi dã. Ngã cừu hữu tật, chung vô vưu dã.|Vạc có đồ ăn, phải cẩn thận nơi đến. Kẻ ghét mình đang bận, cuối cùng không lỗi.",
      "鼎耳革，失其義也。|Đỉnh nhĩ cách, thất kỳ nghĩa dã.|Quai vạc thay đổi, mất chỗ để cầm.",
      "覆公餗，信如何也。|Phúc công tốc, tín như hà dã.|Đổ cháo của bậc công, còn ai tin nữa.",
      "鼎黃耳，中以為實也。|Đỉnh hoàng nhĩ, trung dĩ vi thực dã.|Vạc có quai vàng vì lấy đức giữa làm gốc.",
      "玉鉉在上，剛柔節也。|Ngọc huyễn tại thượng, cương nhu tiết dã.|Đòn khiêng bằng ngọc ở trên, cứng mềm điều hòa."],
    // 51 震
    ["震來虩虩，恐致福也。笑言啞啞，後有則也。|Chấn lai hích hích, khủng trí phúc dã. Tiếu ngôn ách ách, hậu hữu tắc dã.|Sấm đến mà run sợ, nhờ sợ mà được phúc. Rồi cười nói vui vẻ vì sau đó biết giữ phép.",
      "震來厲，乘剛也。|Chấn lai lệ, thừa cương dã.|Sấm đến nguy vì cưỡi trên hào cứng.",
      "震蘇蘇，位不當也。|Chấn tô tô, vị bất đáng dã.|Sấm làm hoảng hốt vì ngôi không hợp.",
      "震遂泥，未光也。|Chấn toại nê, vị quang dã.|Sấm sa vào bùn, chưa sáng rõ.",
      "震往來厲，危行也。其事在中，大无喪也。|Chấn vãng lai lệ, nguy hành dã. Kỳ sự tại trung, đại vô táng dã.|Sấm đi lại đều nguy, đi trong hiểm. Giữ việc ở mực giữa thì không mất mát lớn.",
      "震索索，中未得也。雖凶无咎，畏鄰戒也。|Chấn tác tác, trung vị đắc dã. Tuy hung vô cữu, úy lân giới dã.|Sấm làm rụng rời vì chưa giữ được mực. Dù xấu mà không lỗi vì thấy hàng xóm gặp nạn đã biết đề phòng."],
    // 52 艮
    ["艮其趾，未失正也。|Cấn kỳ chỉ, vị thất chính dã.|Dừng ở ngón chân, chưa mất đường ngay.",
      "不拯其隨，未退聽也。|Bất chửng kỳ tùy, vị thoái thính dã.|Không cứu được người mình theo, vì người ấy không chịu lui lại nghe.",
      "艮其限，危薰心也。|Cấn kỳ hạn, nguy huân tâm dã.|Dừng ngang lưng, nỗi nguy hun nóng trong lòng.",
      "艮其身，止諸躬也。|Cấn kỳ thân, chỉ chư cung dã.|Dừng thân mình: biết tự kiềm chế.",
      "艮其輔，以中正也。|Cấn kỳ phụ, dĩ trung chính dã.|Giữ miệng, nói có chừng mực vì ngay chính.",
      "敦艮之吉，以厚終也。|Đôn cấn chi cát, dĩ hậu chung dã.|Dừng một cách đôn hậu nên tốt, kết thúc tử tế."],
    // 53 漸
    ["小子之厲，義无咎也。|Tiểu tử chi lệ, nghĩa vô cữu dã.|Người trẻ gặp nguy nhưng xét lẽ không lỗi.",
      "飲食衎衎，不素飽也。|Ẩm thực khản khản, bất tố bão dã.|Ăn uống vui vẻ nhưng không ăn không ngồi rồi.",
      "夫征不復，離群醜也。婦孕不育，失其道也。利用禦寇，順相保也。|Phu chinh bất phục, ly quần xú dã. Phụ dựng bất dục, thất kỳ đạo dã. Lợi dụng ngự khấu, thuận tương bảo dã.|Chồng đi không về, rời bỏ bạn bè. Vợ có thai mà không nuôi được vì mất đạo. Nên cùng nhau chống giặc, thuận nhau mà giữ.",
      "或得其桷，順以巽也。|Hoặc đắc kỳ giác, thuận dĩ tốn dã.|Tìm được cành ngang để đậu vì thuận và mềm mỏng.",
      "終莫之勝，吉；得所願也。|Chung mạc chi thắng, cát, đắc sở nguyện dã.|Cuối cùng không ai thắng được, tốt, được điều mong.",
      "其羽可用為儀，吉；不可亂也。|Kỳ vũ khả dụng vi nghi, cát, bất khả loạn dã.|Lông có thể làm đồ nghi lễ, tốt, vì không thể rối."],
    // 54 歸妹
    ["歸妹以娣，以恆也。跛能履吉，相承也。|Quy muội dĩ đệ, dĩ hằng dã. Bả năng lý cát, tương thừa dã.|Gả em theo làm thiếp là lẽ thường. Chân què mà đi được là tốt, vì nâng đỡ nhau.",
      "利幽人之貞，未變常也。|Lợi u nhân chi trinh, vị biến thường dã.|Nên giữ chính như người ẩn dật, chưa đổi nếp thường.",
      "歸妹以須，未當也。|Quy muội dĩ tu, vị đáng dã.|Gả em mà phải chờ vì chưa xứng.",
      "愆期之志，有待而行也。|Khiên kỳ chi chí, hữu đãi nhi hành dã.|Lỡ thì là có ý chờ đúng lúc mới đi.",
      "帝乙歸妹，不如其娣之袂良也。其位在中，以貴行也。|Đế Ất quy muội, bất như kỳ đệ chi duệ lương dã. Kỳ vị tại trung, dĩ quý hành dã.|Vua Đế Ất gả em gái, áo còn kém áo người theo. Vì ở ngôi giữa, lấy cái quý ở đức mà đi.",
      "上六无實，承虛筐也。|Thượng lục vô thực, thừa hư khuông dã.|Ở trên cùng không có thực, như bưng giỏ rỗng."],
    // 55 豐
    ["雖旬无咎，過旬災也。|Tuy tuần vô cữu, quá tuần tai dã.|Ngang nhau thì không lỗi, quá mức thì gặp họa.",
      "有孚發若，信以發志也。|Hữu phu phát nhược, tín dĩ phát chí dã.|Có lòng thành thì khơi được, lấy tin mà mở ý chí người.",
      "豐其沛，不可大事也。折其右肱，終不可用也。|Phong kỳ bái, bất khả đại sự dã. Chiết kỳ hữu quăng, chung bất khả dụng dã.|Bị che kín thì không làm được việc lớn. Gãy tay phải, rốt cuộc không dùng được.",
      "豐其蔀，位不當也。日中見斗，幽不明也。遇其夷主，吉；行也。|Phong kỳ bộ, vị bất đáng dã. Nhật trung kiến đẩu, u bất minh dã. Ngộ kỳ di chủ, cát hành dã.|Bị che kín vì ngôi không hợp. Giữa trưa thấy sao vì tối tăm. Gặp người chủ ngang mình thì đi là tốt.",
      "六五之吉，有慶也。|Lục ngũ chi cát, hữu khánh dã.|Tốt vì có phúc.",
      "豐其屋，天際翔也。窺其戶，闃其无人，自藏也。|Phong kỳ ốc, thiên tế tường dã. Khuy kỳ hộ, khuých kỳ vô nhân, tự tàng dã.|Nhà cao như bay giữa trời. Nhìn vào cửa vắng tanh không người, vì tự giấu mình."],
    // 56 旅
    ["旅瑣瑣，志窮災也。|Lữ tỏa tỏa, chí cùng tai dã.|Đi xa mà để ý chuyện vụn vặt, chí hẹp nên gặp họa.",
      "得童僕貞，終无尤也。|Đắc đồng bộc trinh, chung vô vưu dã.|Được người hầu trung thành, cuối cùng không lỗi.",
      "旅焚其次，亦以傷矣。以旅與下，其義喪也。|Lữ phần kỳ thứ, diệc dĩ thương hĩ. Dĩ lữ dữ hạ, kỳ nghĩa táng dã.|Quán trọ bị cháy, cũng đau lòng. Đi xa mà đối xử với người dưới như thế thì mất lòng họ.",
      "旅于處，未得位也。得其資斧，心未快也。|Lữ vu xử, vị đắc vị dã. Đắc kỳ tư phủ, tâm vị khoái dã.|Tạm có chỗ ở nhưng chưa đúng chỗ. Có tiền của mà lòng chưa vui.",
      "終以譽命，上逮也。|Chung dĩ dự mệnh, thượng đãi dã.|Cuối cùng được tiếng tốt và chức, vì được bề trên biết đến.",
      "以旅在上，其義焚也。喪牛于易，終莫之聞也。|Dĩ lữ tại thượng, kỳ nghĩa phần dã. Táng ngưu vu dịch, chung mạc chi văn dã.|Đi xa mà ở trên cao, lẽ là sẽ bị cháy. Mất bò chỗ dễ dàng mà rốt cuộc không ai nghe tới."],
    // 57 巽
    ["進退，志疑也。利武人之貞，志治也。|Tiến thoái, chí nghi dã. Lợi vũ nhân chi trinh, chí trị dã.|Tiến lui không quyết vì lòng nghi. Nên giữ chính như người võ để ý chí vững.",
      "紛若之吉，得中也。|Phân nhược chi cát, đắc trung dã.|Nhờ nhiều người giúp mà tốt, vì giữ mực giữa.",
      "頻巽之吝，志窮也。|Tần tốn chi lận, chí cùng dã.|Nhún nhường quá nhiều lần thì khốn, vì chí đã cạn.",
      "田獲三品，有功也。|Điền hoạch tam phẩm, hữu công dã.|Đi săn được ba loại, có công.",
      "九五之吉，位正中也。|Cửu ngũ chi cát, vị chính trung dã.|Tốt vì ở ngôi chính giữa.",
      "巽在牀下，上窮也。喪其資斧，正乎凶也。|Tốn tại sàng hạ, thượng cùng dã. Táng kỳ tư phủ, chính hồ hung dã.|Cúi rạp dưới giường vì đã lên đến cùng. Mất cả tiền của, thật là xấu."],
    // 58 兌
    ["和兌之吉，行未疑也。|Hòa đoài chi cát, hành vị nghi dã.|Vui hòa mà tốt vì việc làm chưa có gì đáng ngờ.",
      "孚兌之吉，信志也。|Phu đoài chi cát, tín chí dã.|Vui với lòng thành mà tốt vì chí đáng tin.",
      "來兌之凶，位不當也。|Lai đoài chi hung, vị bất đáng dã.|Đi tìm niềm vui là xấu vì ngôi không hợp.",
      "九四之喜，有慶也。|Cửu tứ chi hỉ, hữu khánh dã.|Cân nhắc rồi bỏ điều xấu nên có mừng.",
      "孚于剝，位正當也。|Phu vu bác, vị chính đáng dã.|Tin kẻ làm hại mình vì ỷ ngôi đúng.",
      "上六引兌，未光也。|Thượng lục dẫn đoài, vị quang dã.|Kéo người vào cuộc vui, chưa sáng sủa."],
    // 59 渙
    ["初六之吉，順也。|Sơ lục chi cát, thuận dã.|Tốt vì biết thuận theo.",
      "渙奔其机，得願也。|Hoán bôn kỳ kỷ, đắc nguyện dã.|Lúc tan tác chạy về chỗ dựa, được điều mong.",
      "渙其躬，志在外也。|Hoán kỳ cung, chí tại ngoại dã.|Bỏ cái riêng của mình vì chí hướng ra ngoài.",
      "渙其群，元吉；光大也。|Hoán kỳ quần, nguyên cát, quang đại dã.|Giải tán bè phái nhỏ, rất tốt, lòng rộng sáng.",
      "王居无咎，正位也。|Vương cư vô cữu, chính vị dã.|Vua ở yên không lỗi vì đúng ngôi.",
      "渙其血，遠害也。|Hoán kỳ huyết, viễn hại dã.|Xa chỗ máu đổ là tránh được hại."],
    // 60 節
    ["不出戶庭，知通塞也。|Bất xuất hộ đình, tri thông tắc dã.|Không ra khỏi sân trong vì biết lúc thông lúc tắc.",
      "不出門庭，失時極也。|Bất xuất môn đình, thất thời cực dã.|Không ra khỏi cổng là lỡ thời cơ.",
      "不節之嗟，又誰咎也。|Bất tiết chi ta, hựu thùy cữu dã.|Không biết tiết chế rồi than thở thì trách ai.",
      "安節之亨，承上道也。|An tiết chi hanh, thừa thượng đạo dã.|Tiết chế một cách tự nhiên nên thông, vì theo đường người trên.",
      "甘節之吉，居位中也。|Cam tiết chi cát, cư vị trung dã.|Tiết chế dễ chịu mà tốt vì ở ngôi giữa.",
      "苦節貞凶，其道窮也。|Khổ tiết trinh hung, kỳ đạo cùng dã.|Tiết chế khắc khổ thì dù giữ cũng xấu, con đường đã hết."],
    // 61 中孚
    ["初九虞吉，志未變也。|Sơ cửu ngu cát, chí vị biến dã.|Cân nhắc trước thì tốt, vì ý chưa đổi.",
      "其子和之，中心願也。|Kỳ tử họa chi, trung tâm nguyện dã.|Chim con họa theo tiếng mẹ, vì đúng điều mong trong lòng.",
      "可鼓或罷，位不當也。|Khả cổ hoặc bãi, vị bất đáng dã.|Lúc đánh trống lúc dừng vì ngôi không hợp.",
      "馬匹亡，絕類上也。|Mã thất vong, tuyệt loại thượng dã.|Ngựa mất bạn đôi, dứt khỏi bọn mình để theo người trên.",
      "有孚攣如，位正當也。|Hữu phu luyến như, vị chính đáng dã.|Lòng tin gắn kết mọi người vì ở ngôi đúng.",
      "翰音登于天，何可長也。|Hàn âm đăng vu thiên, hà khả trường dã.|Tiếng gà bay lên trời, sao giữ lâu được."],
    // 62 小過
    ["飛鳥以凶，不可如何也。|Phi điểu dĩ hung, bất khả như hà dã.|Chim bay cao mà gặp họa, không cứu được.",
      "不及其君，臣不可過也。|Bất cập kỳ quân, thần bất khả quá dã.|Không vượt tới vua, vì bề tôi không được vượt quá.",
      "從或戕之，凶如何也。|Tòng hoặc tường chi, hung như hà dã.|Không đề phòng thì có kẻ hại, xấu biết bao.",
      "弗過遇之，位不當也。往厲必戒，終不可長也。|Phất quá ngộ chi, vị bất đáng dã. Vãng lệ tất giới, chung bất khả trường dã.|Không vượt mà gặp, vì ngôi không hợp. Đi tới thì nguy, phải răn, không thể kéo dài.",
      "密雲不雨，已上也。|Mật vân bất vũ, dĩ thượng dã.|Mây dày mà không mưa vì đã lên quá cao.",
      "弗遇過之，已亢也。|Phất ngộ quá chi, dĩ kháng dã.|Không gặp mà vượt qua, vì đã lên quá mức."],
    // 63 既濟
    ["曳其輪，義无咎也。|Duệ kỳ luân, nghĩa vô cữu dã.|Kéo bánh xe lại, xét lẽ không lỗi.",
      "七日得，以中道也。|Thất nhật đắc, dĩ trung đạo dã.|Bảy ngày lại được vì đi đường giữa.",
      "三年克之，憊也。|Tam niên khắc chi, bại dã.|Ba năm mới thắng, thật mệt mỏi.",
      "終日戒，有所疑也。|Chung nhật giới, hữu sở nghi dã.|Cả ngày đề phòng vì còn điều ngờ.",
      "東鄰殺牛，不如西鄰之時也；實受其福，吉大來也。|Đông lân sát ngưu, bất như tây lân chi thời dã. Thực thụ kỳ phúc, cát đại lai dã.|Nhà phía đông giết bò cúng lớn không bằng nhà phía tây cúng đúng lúc. Được phúc thật, điều tốt lớn sẽ đến.",
      "濡其首厲，何可久也。|Nhu kỳ thủ lệ, hà khả cửu dã.|Ướt cả đầu là nguy, sao giữ lâu được."],
    // 64 未濟
    ["濡其尾，亦不知極也。|Nhu kỳ vĩ, diệc bất tri cực dã.|Ướt đuôi vì không biết lượng sức mình.",
      "九二貞吉，中以行正也。|Cửu nhị trinh cát, trung dĩ hành chính dã.|Giữ chính thì tốt, vì giữ mực mà làm điều ngay.",
      "未濟征凶，位不當也。|Vị tế chinh hung, vị bất đáng dã.|Chưa qua sông mà tiến là xấu, vì ngôi không hợp.",
      "貞吉悔亡，志行也。|Trinh cát hối vong, chí hành dã.|Giữ chính thì tốt, hết hối, chí được thực hiện.",
      "君子之光，其暉吉也。|Quân tử chi quang, kỳ huy cát dã.|Ánh sáng của người khôn tỏa ra, tốt.",
      "飲酒濡首，亦不知節也。|Ẩm tửu nhu thủ, diệc bất tri tiết dã.|Uống rượu đến ướt đầu là không biết tiết chế."]
  ];

  const THOAN_TRUYEN = [
    // 1 乾
    "大哉乾元，萬物資始，乃統天。雲行雨施，品物流形，大明終始，六位時成。時乘六龍以御天，乾道變化，各正性命，保合大和，乃利貞。首出庶物，萬國咸寧。|Đại tai Càn nguyên, vạn vật tư thủy, nãi thống thiên. Vân hành vũ thi, phẩm vật lưu hình, đại minh chung thủy, lục vị thời thành. Thời thừa lục long dĩ ngự thiên, Càn đạo biến hóa, các chính tính mệnh, bảo hợp đại hòa, nãi lợi trinh. Thủ xuất thứ vật, vạn quốc hàm ninh.|Sức khởi đầu của trời rất lớn, muôn vật nhờ đó mà sinh. Mây đi mưa rải, vật thành hình; sáu hào thành theo thời như cưỡi sáu rồng. Mỗi vật giữ đúng bản tính, giữ được hòa khí thì lợi và bền; người đứng đầu xuất hiện thì muôn nước yên.",
    // 2 坤
    "至哉坤元，萬物資生，乃順承天。坤厚載物，德合无疆；含弘光大，品物咸亨。牝馬地類，行地无疆，柔順利貞。君子攸行，先迷失道，後順得常。西南得朋，乃與類行，東北喪朋，乃終有慶。安貞之吉，應地无疆。|Chí tai Khôn nguyên, vạn vật tư sinh, nãi thuận thừa thiên. Khôn hậu tải vật, đức hợp vô cương; hàm hoằng quang đại, phẩm vật hàm hanh. Tẫn mã địa loại, hành địa vô cương, nhu thuận lợi trinh. Quân tử du hành, tiên mê thất đạo, hậu thuận đắc thường. Tây nam đắc bằng, nãi dữ loại hành; đông bắc táng bằng, nãi chung hữu khánh. An trinh chi cát, ứng địa vô cương.|Đất đón nhận sức trời mà nuôi muôn vật, dày rộng chở hết thảy. Mềm thuận như ngựa cái đi mãi không mỏi. Đi trước thì lạc, theo sau thì được nếp thường. Ở phía tây nam có bạn cùng loại, rời bạn ở đông bắc rồi cuối cùng cũng có mừng. Yên giữ chính thì tốt, hợp với đất.",
    // 3 屯
    "屯，剛柔始交而難生，動乎險中，大亨貞。雷雨之動滿盈，天造草昧，宜建侯而不寧。|Truân, cương nhu thủy giao nhi nan sinh, động hồ hiểm trung, đại hanh trinh. Lôi vũ chi động mãn doanh, thiên tạo thảo muội, nghi kiến hầu nhi bất ninh.|Cứng mềm mới gặp nhau nên sinh khó khăn, hành động giữa chỗ hiểm nhưng giữ chính thì thông lớn. Như sấm mưa đầy trời lúc trời đất mới mở mịt mờ: nên lập người giúp việc, đừng ngồi yên.",
    // 4 蒙
    "蒙，山下有險，險而止，蒙。蒙亨，以亨行，時中也。匪我求童蒙，童蒙求我，志應也。初筮告，以剛中也。再三瀆，瀆則不告，瀆蒙也。蒙以養正，聖功也。|Mông, sơn hạ hữu hiểm, hiểm nhi chỉ, mông. Mông hanh, dĩ hanh hành, thời trung dã. Phỉ ngã cầu đồng mông, đồng mông cầu ngã, chí ứng dã. Sơ phệ cáo, dĩ cương trung dã. Tái tam độc, độc tắc bất cáo, độc mông dã. Mông dĩ dưỡng chính, thánh công dã.|Dưới núi có hiểm, gặp hiểm mà dừng là lúc còn mờ tối. Dạy đúng lúc thì thông. Thầy không đi tìm trò, trò phải tìm thầy, hai bên hợp ý. Hỏi lần đầu thì đáp; hỏi đi hỏi lại là nhờn, không đáp nữa. Nuôi điều ngay từ lúc còn non là việc lớn.",
    // 5 需
    "需，須也，險在前也；剛健而不陷，其義不困窮矣。需，有孚，光亨，貞吉，位乎天位，以正中也。利涉大川，往有功也。|Nhu, tu dã, hiểm tại tiền dã; cương kiện nhi bất hãm, kỳ nghĩa bất khốn cùng hĩ. Nhu, hữu phu, quang hanh, trinh cát, vị hồ thiên vị, dĩ chính trung dã. Lợi thiệp đại xuyên, vãng hữu công dã.|Nhu là chờ, vì hiểm ở phía trước; mạnh mà không sa vào nên không bị khốn. Chờ với lòng tin thì sáng sủa, giữ chính thì tốt, vì ở ngôi giữa ngay chính. Vượt sông lớn được, đi thì có công.",
    // 6 訟
    "訟，上剛下險，險而健，訟。訟，有孚，窒，惕，中吉，剛來而得中也。終凶，訟不可成也。利見大人，尚中正也。不利涉大川，入于淵也。|Tụng, thượng cương hạ hiểm, hiểm nhi kiện, tụng. Tụng, hữu phu, trất, dịch, trung cát, cương lai nhi đắc trung dã. Chung hung, tụng bất khả thành dã. Lợi kiến đại nhân, thượng trung chính dã. Bất lợi thiệp đại xuyên, nhập vu uyên dã.|Trên cứng dưới hiểm, vừa hiểm vừa mạnh thì sinh kiện tụng. Có lý mà bị chặn, biết sợ, dừng giữa chừng thì tốt. Theo đến cùng thì xấu, vì kiện không nên làm cho xong. Nên gặp người công bằng. Đừng liều vượt sông lớn, sẽ rơi xuống vực.",
    // 7 師
    "師，眾也。貞，正也。能以眾正，可以王矣。剛中而應，行險而順，以此毒天下，而民從之，吉又何咎矣。|Sư, chúng dã. Trinh, chính dã. Năng dĩ chúng chính, khả dĩ vương hĩ. Cương trung nhi ứng, hành hiểm nhi thuận, dĩ thử độc thiên hạ, nhi dân tòng chi, cát hựu hà cữu hĩ.|Sư là đông người, trinh là ngay. Dẫn đông người đi đúng đường thì làm vua được. Cứng mà giữ mực, có người trên ứng; đi vào hiểm mà thuận lòng người. Dù dùng binh làm khổ thiên hạ, dân vẫn theo, nên tốt, chẳng có lỗi gì.",
    // 8 比
    "比，吉也。比，輔也，下順從也。原筮，元永貞，无咎，以剛中也。不寧方來，上下應也。後夫凶，其道窮也。|Tỷ, cát dã. Tỷ, phụ dã, hạ thuận tòng dã. Nguyên phệ, nguyên vĩnh trinh, vô cữu, dĩ cương trung dã. Bất ninh phương lai, thượng hạ ứng dã. Hậu phu hung, kỳ đạo cùng dã.|Thân nhau là tốt; thân là giúp đỡ, người dưới thuận theo. Xét kỹ thấy người đứng đầu tốt, bền, chính thì không lỗi, vì cứng mà giữ mực. Kẻ chưa yên cũng kéo đến vì trên dưới đều ứng. Người đến sau cùng thì xấu, đường đã hết.",
    // 9 小畜
    "小畜，柔得位而上下應之，曰小畜。健而巽，剛中而志行，乃亨。密雲不雨，尚往也。自我西郊，施未行也。|Tiểu súc, nhu đắc vị nhi thượng hạ ứng chi, viết tiểu súc. Kiện nhi tốn, cương trung nhi chí hành, nãi hanh. Mật vân bất vũ, thượng vãng dã. Tự ngã tây giao, thi vị hành dã.|Một hào mềm ở đúng ngôi mà trên dưới đều theo, gọi là ngăn nhỏ. Mạnh mà mềm mỏng, cứng giữ mực, ý chí thực hiện được nên thông. Mây dày mà chưa mưa vì khí còn đi lên; mây từ cõi tây, ơn chưa ban xuống.",
    // 10 履
    "履，柔履剛也。說而應乎乾，是以履虎尾，不咥人，亨，利貞。剛中正，履帝位而不疚，光明也。|Lý, nhu lý cương dã. Duyệt nhi ứng hồ Càn, thị dĩ lý hổ vĩ, bất điệt nhân, hanh, lợi trinh. Cương trung chính, lý đế vị nhi bất cứu, quang minh dã.|Lý là mềm giẫm lên cứng. Vui vẻ mà ứng với Càn, nên giẫm đuôi hổ mà hổ không cắn, thông. Cứng, giữ mực và ngay chính, ở ngôi cao mà không lỗi, sáng sủa.",
    // 11 泰
    "泰，小往大來，吉亨。則是天地交而萬物通也，上下交而其志同也。內陽而外陰，內健而外順，內君子而外小人，君子道長，小人道消也。|Thái, tiểu vãng đại lai, cát hanh. Tắc thị thiên địa giao nhi vạn vật thông dã, thượng hạ giao nhi kỳ chí đồng dã. Nội dương nhi ngoại âm, nội kiện nhi ngoại thuận, nội quân tử nhi ngoại tiểu nhân; quân tử đạo trưởng, tiểu nhân đạo tiêu dã.|Cái nhỏ đi, cái lớn đến, tốt và thông. Trời đất giao nhau nên muôn vật thông, trên dưới giao nhau nên cùng chí. Trong mạnh ngoài thuận, người tốt ở trong, kẻ xấu ở ngoài; đạo người tốt lớn dần, đạo kẻ xấu mòn dần.",
    // 12 否
    "否之匪人，不利君子貞，大往小來。則是天地不交而萬物不通也，上下不交而天下无邦也。內陰而外陽，內柔而外剛，內小人而外君子，小人道長，君子道消也。|Bĩ chi phỉ nhân, bất lợi quân tử trinh, đại vãng tiểu lai. Tắc thị thiên địa bất giao nhi vạn vật bất thông dã, thượng hạ bất giao nhi thiên hạ vô bang dã. Nội âm nhi ngoại dương, nội nhu nhi ngoại cương, nội tiểu nhân nhi ngoại quân tử; tiểu nhân đạo trưởng, quân tử đạo tiêu dã.|Thời bế tắc không phải lẽ người, người tốt giữ chính cũng chẳng lợi; cái lớn đi, cái nhỏ đến. Trời đất không giao nên vật không thông, trên dưới không giao nên như không còn nước. Trong yếu ngoài cứng, kẻ xấu ở trong; đạo kẻ xấu lớn dần, đạo người tốt mòn dần.",
    // 13 同人
    "同人，柔得位得中，而應乎乾，曰同人。同人曰，同人于野，亨。利涉大川，乾行也。文明以健，中正而應，君子正也。唯君子為能通天下之志。|Đồng nhân, nhu đắc vị đắc trung, nhi ứng hồ Càn, viết đồng nhân. Đồng nhân viết: đồng nhân vu dã, hanh, lợi thiệp đại xuyên, Càn hành dã. Văn minh dĩ kiện, trung chính nhi ứng, quân tử chính dã. Duy quân tử vi năng thông thiên hạ chi chí.|Hào mềm ở đúng ngôi giữa mà ứng với Càn, gọi là hòa đồng với người. Hòa đồng nơi đồng rộng thì thông, vượt sông lớn được, vì làm theo sức mạnh của trời. Sáng suốt mà mạnh, ngay chính mà có ứng, là chính đạo của người khôn. Chỉ người khôn mới thông được ý chí cả thiên hạ.",
    // 14 大有
    "大有，柔得尊位，大中而上下應之，曰大有。其德剛健而文明，應乎天而時行，是以元亨。|Đại hữu, nhu đắc tôn vị, đại trung nhi thượng hạ ứng chi, viết đại hữu. Kỳ đức cương kiện nhi văn minh, ứng hồ thiên nhi thời hành, thị dĩ nguyên hanh.|Hào mềm được ngôi tôn, ở giữa mà trên dưới đều theo, gọi là có lớn. Đức vừa cứng mạnh vừa sáng suốt, thuận trời mà làm đúng thời, nên rất thông.",
    // 15 謙
    "謙，亨，天道下濟而光明，地道卑而上行。天道虧盈而益謙，地道變盈而流謙，鬼神害盈而福謙，人道惡盈而好謙。謙尊而光，卑而不可逾，君子之終也。|Khiêm, hanh, thiên đạo hạ tế nhi quang minh, địa đạo ti nhi thượng hành. Thiên đạo khuy doanh nhi ích khiêm, địa đạo biến doanh nhi lưu khiêm, quỷ thần hại doanh nhi phúc khiêm, nhân đạo ố doanh nhi hiếu khiêm. Khiêm tôn nhi quang, ti nhi bất khả du, quân tử chi chung dã.|Khiêm thì thông: trời hạ xuống giúp vật mà sáng, đất ở thấp mà khí đi lên. Trời bớt chỗ đầy bù chỗ khiêm, đất xói chỗ đầy dồn về chỗ thấp, quỷ thần hại kẻ đầy phúc cho người khiêm, người đời ghét kẻ tự mãn thích người khiêm. Khiêm ở ngôi cao càng sáng, ở thấp không ai vượt được; người khôn giữ được đến cuối.",
    // 16 豫
    "豫，剛應而志行，順以動，豫。豫，順以動，故天地如之，而況建侯行師乎？天地以順動，故日月不過，而四時不忒；聖人以順動，則刑罰清而民服。豫之時義大矣哉！|Dự, cương ứng nhi chí hành, thuận dĩ động, dự. Dự, thuận dĩ động, cố thiên địa như chi, nhi huống kiến hầu hành sư hồ? Thiên địa dĩ thuận động, cố nhật nguyệt bất quá, nhi tứ thời bất thắc; thánh nhân dĩ thuận động, tắc hình phạt thanh nhi dân phục. Dự chi thời nghĩa đại hĩ tai!|Hào cứng có người ứng, ý chí thực hiện được, thuận mà động nên vui. Trời đất còn thuận mà động, huống gì lập người giúp việc hay ra quân. Trời đất thuận mà động nên mặt trời mặt trăng không sai, bốn mùa không lệch; thánh nhân thuận mà động thì hình phạt ít mà dân phục. Thời và nghĩa của sự vui lớn thay.",
    // 17 隨
    "隨，剛來而下柔，動而說，隨。大亨貞，无咎，而天下隨時，隨時之義大矣哉！|Tùy, cương lai nhi hạ nhu, động nhi duyệt, tùy. Đại hanh trinh, vô cữu, nhi thiên hạ tùy thời; tùy thời chi nghĩa đại hĩ tai!|Cứng đến mà chịu ở dưới mềm, động mà vui nên người theo. Rất thông, giữ chính thì không lỗi, cả thiên hạ theo thời. Ý nghĩa của việc theo thời lớn thay.",
    // 18 蠱
    "蠱，剛上而柔下，巽而止，蠱。蠱，元亨，而天下治也。利涉大川，往有事也。先甲三日，後甲三日，終則有始，天行也。|Cổ, cương thượng nhi nhu hạ, tốn nhi chỉ, cổ. Cổ, nguyên hanh, nhi thiên hạ trị dã. Lợi thiệp đại xuyên, vãng hữu sự dã. Tiên giáp tam nhật, hậu giáp tam nhật, chung tắc hữu thủy, thiên hành dã.|Trên cứng dưới mềm, nhún mà đứng yên nên sinh hư hỏng. Sửa được chỗ hỏng thì rất thông, thiên hạ yên trị. Nên vượt sông lớn, đi là có việc để làm. Tính trước ba ngày, lo sau ba ngày: hết thì lại bắt đầu, như vận trời.",
    // 19 臨
    "臨，剛浸而長。說而順，剛中而應，大亨以正，天之道也。至于八月有凶，消不久也。|Lâm, cương tẩm nhi trưởng. Duyệt nhi thuận, cương trung nhi ứng, đại hanh dĩ chính, thiên chi đạo dã. Chí vu bát nguyệt hữu hung, tiêu bất cửu dã.|Hào cứng lớn dần. Vui mà thuận, cứng giữ mực mà có ứng, thông lớn vì ngay, đúng đạo trời. Đến tháng tám thì xấu, vì thịnh không lâu, sẽ suy.",
    // 20 觀
    "大觀在上，順而巽，中正以觀天下。觀，盥而不薦，有孚顒若，下觀而化也。觀天之神道，而四時不忒，聖人以神道設教，而天下服矣。|Đại quan tại thượng, thuận nhi tốn, trung chính dĩ quan thiên hạ. Quan, quán nhi bất tiến, hữu phu ngung nhược, hạ quan nhi hóa dã. Quan thiên chi thần đạo, nhi tứ thời bất thắc; thánh nhân dĩ thần đạo thiết giáo, nhi thiên hạ phục hĩ.|Người được chiêm ngưỡng ở trên, thuận và khiêm, ngay chính để nhìn thiên hạ. Như lúc rửa tay sắp tế mà chưa dâng lễ, lòng thành nghiêm trang, người dưới nhìn vào mà cảm hóa. Nhìn đạo huyền diệu của trời thấy bốn mùa không sai; thánh nhân theo đó mà dạy, thiên hạ phục.",
    // 21 噬嗑
    "頤中有物，曰噬嗑，噬嗑而亨。剛柔分，動而明，雷電合而章。柔得中而上行，雖不當位，利用獄也。|Di trung hữu vật, viết phệ hạp; phệ hạp nhi hanh. Cương nhu phân, động nhi minh, lôi điện hợp nhi chương. Nhu đắc trung nhi thượng hành, tuy bất đương vị, lợi dụng ngục dã.|Trong miệng có vật nên phải cắn; cắn đứt được thì thông. Cứng mềm chia rõ, động mà sáng, sấm chớp hợp lại rực rỡ. Hào mềm ở giữa đi lên, dù ngôi không hợp vẫn nên dùng hình ngục để xử.",
    // 22 賁
    "賁，亨；柔來而文剛，故亨。分剛上而文柔，故小利有攸往。剛柔交錯，天文也；文明以止，人文也。觀乎天文，以察時變；觀乎人文，以化成天下。|Bí, hanh; nhu lai nhi văn cương, cố hanh. Phân cương thượng nhi văn nhu, cố tiểu lợi hữu du vãng. Cương nhu giao thác, thiên văn dã; văn minh dĩ chỉ, nhân văn dã. Quan hồ thiên văn, dĩ sát thời biến; quan hồ nhân văn, dĩ hóa thành thiên hạ.|Mềm đến tô điểm cho cứng nên thông. Cứng lên trên tô điểm cho mềm nên việc nhỏ đi tới được. Cứng mềm đan xen là vẻ đẹp của trời; sáng đẹp mà có chừng mực là vẻ đẹp của người. Xem trời để biết thời đổi, xem người để giáo hóa thiên hạ.",
    // 23 剝
    "剝，剝也，柔變剛也。不利有攸往，小人長也。順而止之，觀象也。君子尚消息盈虛，天行也。|Bác, bác dã, nhu biến cương dã. Bất lợi hữu du vãng, tiểu nhân trưởng dã. Thuận nhi chỉ chi, quan tượng dã. Quân tử thượng tiêu tức doanh hư, thiên hành dã.|Bác là bóc mòn: mềm lấn dần cứng. Đừng đi tới vì kẻ xấu đang lớn. Thuận mà dừng là biết nhìn hình thế. Người khôn coi trọng lẽ tiêu tan, sinh lớn, đầy vơi, như vận trời.",
    // 24 復
    "復亨；剛反，動而以順行，是以出入无疾，朋來无咎。反復其道，七日來復，天行也。利有攸往，剛長也。復其見天地之心乎？|Phục hanh; cương phản, động nhi dĩ thuận hành, thị dĩ xuất nhập vô tật, bằng lai vô cữu. Phản phục kỳ đạo, thất nhật lai phục, thiên hành dã. Lợi hữu du vãng, cương trưởng dã. Phục kỳ kiến thiên địa chi tâm hồ?|Dương trở lại thì thông; động mà thuận nên ra vào không bệnh, bạn đến không lỗi. Đi rồi quay lại, bảy ngày trở về, theo vận trời. Nên đi tới vì cứng đang lớn. Ở sự trở lại có thể thấy lòng của trời đất.",
    // 25 无妄
    "无妄，剛自外來，而為主於內。動而健，剛中而應，大亨以正，天之命也。其匪正有眚，不利有攸往。无妄之往，何之矣？天命不佑，行矣哉？|Vô vọng, cương tự ngoại lai, nhi vi chủ ư nội. Động nhi kiện, cương trung nhi ứng, đại hanh dĩ chính, thiên chi mệnh dã. Kỳ phỉ chính hữu sảnh, bất lợi hữu du vãng. Vô vọng chi vãng, hà chi hĩ? Thiên mệnh bất hựu, hành hĩ tai?|Hào cứng từ ngoài vào làm chủ bên trong. Động mà mạnh, cứng giữ mực có ứng, thông lớn vì ngay, đó là mệnh trời. Không ngay thì gặp tai, đi tới chẳng lợi. Lòng không thật mà đi thì đi đâu? Trời không giúp thì đi sao được.",
    // 26 大畜
    "大畜，剛健篤實輝光，日新其德，剛上而尚賢。能止健，大正也。不家食吉，養賢也。利涉大川，應乎天也。|Đại súc, cương kiện đốc thực huy quang, nhật tân kỳ đức, cương thượng nhi thượng hiền. Năng chỉ kiện, đại chính dã. Bất gia thực cát, dưỡng hiền dã. Lợi thiệp đại xuyên, ứng hồ thiên dã.|Cứng mạnh, chắc thực, sáng rỡ, mỗi ngày đổi mới đức; cứng ở trên mà trọng người hiền. Ngăn được sức mạnh là rất chính. Không ăn ở nhà mà tốt, vì được nuôi như người hiền. Vượt sông lớn được, vì hợp với trời.",
    // 27 頤
    "頤貞吉，養正則吉也。觀頤，觀其所養也；自求口實，觀其自養也。天地養萬物，聖人養賢，以及萬民；頤之時大矣哉！|Di trinh cát, dưỡng chính tắc cát dã. Quan di, quan kỳ sở dưỡng dã; tự cầu khẩu thực, quan kỳ tự dưỡng dã. Thiên địa dưỡng vạn vật, thánh nhân dưỡng hiền, dĩ cập vạn dân; di chi thời đại hĩ tai!|Nuôi đúng lẽ thì tốt. Xem người nuôi ai, xem họ tự nuôi mình bằng gì. Trời đất nuôi muôn vật, thánh nhân nuôi người hiền rồi lan đến muôn dân. Thời của sự nuôi dưỡng lớn thay.",
    // 28 大過
    "大過，大者過也。棟橈，本末弱也。剛過而中，巽而說行，利有攸往，乃亨。大過之時大矣哉！|Đại quá, đại giả quá dã. Đống nạo, bản mạt nhược dã. Cương quá nhi trung, tốn nhi duyệt hành, lợi hữu du vãng, nãi hanh. Đại quá chi thời đại hĩ tai!|Cái lớn vượt quá mức. Xà nhà cong vì hai đầu yếu. Cứng nhiều mà vẫn giữ giữa, mềm mỏng mà vui vẻ làm, nên đi tới thì thông. Thời vượt mức lớn thay.",
    // 29 坎
    "習坎，重險也。水流而不盈，行險而不失其信。維心亨，乃以剛中也。行有尚，往有功也。天險不可升也，地險山川丘陵也，王公設險以守其國，坎之時用大矣哉！|Tập khảm, trùng hiểm dã. Thủy lưu nhi bất doanh, hành hiểm nhi bất thất kỳ tín. Duy tâm hanh, nãi dĩ cương trung dã. Hành hữu thượng, vãng hữu công dã. Thiên hiểm bất khả thăng dã, địa hiểm sơn xuyên khâu lăng dã, vương công thiết hiểm dĩ thủ kỳ quốc; khảm chi thời dụng đại hĩ tai!|Hiểm chồng lên hiểm. Nước chảy không ngừng mà không tràn, đi qua hiểm mà không mất lòng tin. Lòng thông suốt vì cứng mà giữ mực. Đi thì được khen, có công. Trời hiểm không lên được, đất hiểm là núi sông gò đồi; vua chúa đặt hiểm để giữ nước. Biết dùng hiểm đúng lúc là việc lớn.",
    // 30 離
    "離，麗也；日月麗乎天，百穀草木麗乎土，重明以麗乎正，乃化成天下。柔麗乎中正，故亨；是以畜牝牛吉也。|Ly, lệ dã; nhật nguyệt lệ hồ thiên, bách cốc thảo mộc lệ hồ thổ, trùng minh dĩ lệ hồ chính, nãi hóa thành thiên hạ. Nhu lệ hồ trung chính, cố hanh; thị dĩ súc tẫn ngưu cát dã.|Ly là nương dựa: mặt trời mặt trăng nương trời, cây cỏ nương đất. Sáng nối sáng mà nương vào lẽ chính thì giáo hóa được thiên hạ. Mềm nương vào chỗ ngay giữa nên thông; nuôi bò cái, tức giữ tính thuận, thì tốt.",
    // 31 咸
    "咸，感也。柔上而剛下，二氣感應以相與，止而說，男下女，是以亨利貞，取女吉也。天地感而萬物化生，聖人感人心而天下和平；觀其所感，而天地萬物之情可見矣！|Hàm, cảm dã. Nhu thượng nhi cương hạ, nhị khí cảm ứng dĩ tương dữ, chỉ nhi duyệt, nam hạ nữ, thị dĩ hanh lợi trinh, thủ nữ cát dã. Thiên địa cảm nhi vạn vật hóa sinh, thánh nhân cảm nhân tâm nhi thiên hạ hòa bình; quan kỳ sở cảm, nhi thiên địa vạn vật chi tình khả kiến hĩ!|Hàm là cảm. Mềm trên cứng dưới, hai khí cảm nhau mà gắn bó; yên mà vui, trai chịu hạ mình trước gái, nên thông và lợi, cưới vợ tốt. Trời đất cảm nhau mà vạn vật sinh, thánh nhân cảm lòng người mà thiên hạ yên. Xem cái gì cảm nhau thì thấy được tình của muôn vật.",
    // 32 恒
    "恆，久也。剛上而柔下，雷風相與，巽而動，剛柔皆應，恆。恆亨无咎，利貞；久于其道也，天地之道，恆久而不已也。利有攸往，終則有始也。日月得天，而能久照，四時變化，而能久成，聖人久于其道，而天下化成；觀其所恆，而天地萬物之情可見矣！|Hằng, cửu dã. Cương thượng nhi nhu hạ, lôi phong tương dữ, tốn nhi động, cương nhu giai ứng, hằng. Hằng hanh vô cữu, lợi trinh, cửu vu kỳ đạo dã; thiên địa chi đạo, hằng cửu nhi bất dĩ dã. Lợi hữu du vãng, chung tắc hữu thủy dã. Nhật nguyệt đắc thiên nhi năng cửu chiếu, tứ thời biến hóa nhi năng cửu thành, thánh nhân cửu vu kỳ đạo nhi thiên hạ hóa thành; quan kỳ sở hằng, nhi thiên địa vạn vật chi tình khả kiến hĩ!|Hằng là lâu dài. Cứng trên mềm dưới, sấm gió đi cùng, mềm mỏng mà động, cứng mềm đều ứng nhau. Bền thì thông, không lỗi, vì lâu dài trong đạo của mình; đạo trời đất bền mãi không dừng. Hết lại bắt đầu nên đi tới được. Mặt trời mặt trăng soi mãi, bốn mùa nối nhau, thánh nhân bền đạo mà thiên hạ thành. Xem cái gì bền thì thấy tình của muôn vật.",
    // 33 遯
    "遯亨，遯而亨也。剛當位而應，與時行也。小利貞，浸而長也。遯之時義大矣哉！|Độn hanh, độn nhi hanh dã. Cương đương vị nhi ứng, dữ thời hành dã. Tiểu lợi trinh, tẩm nhi trưởng dã. Độn chi thời nghĩa đại hĩ tai!|Lui mà thông, vì biết lui. Hào cứng đúng ngôi có ứng, làm theo thời. Việc nhỏ giữ chính thì lợi, vì cái mềm đang lớn dần. Thời và nghĩa của sự lui lớn thay.",
    // 34 大壯
    "大壯，大者壯也。剛以動，故壯。大壯利貞；大者正也。正大而天地之情可見矣！|Đại tráng, đại giả tráng dã. Cương dĩ động, cố tráng. Đại tráng lợi trinh, đại giả chính dã. Chính đại nhi thiên địa chi tình khả kiến hĩ!|Cái lớn đang mạnh. Cứng mà động nên mạnh. Mạnh thì nên giữ chính, vì cái lớn phải ngay. Ngay và lớn thì thấy được tình của trời đất.",
    // 35 晉
    "晉，進也。明出地上，順而麗乎大明，柔進而上行。是以康侯用錫馬蕃庶，晝日三接也。|Tấn, tiến dã. Minh xuất địa thượng, thuận nhi lệ hồ đại minh, nhu tiến nhi thượng hành. Thị dĩ Khang hầu dụng tích mã phồn thứ, trú nhật tam tiếp dã.|Tấn là tiến lên. Mặt trời mọc trên đất, thuận mà nương vào ánh sáng lớn, cái mềm tiến lên trên. Nên bậc hầu yên dân được ban nhiều ngựa, một ngày được vua tiếp ba lần.",
    // 36 明夷
    "明入地中，明夷。內文明而外柔順，以蒙大難，文王以之。利艱貞，晦其明也，內難而能正其志，箕子以之。|Minh nhập địa trung, minh di. Nội văn minh nhi ngoại nhu thuận, dĩ mông đại nạn, Văn Vương dĩ chi. Lợi gian trinh, hối kỳ minh dã; nội nạn nhi năng chính kỳ chí, Cơ Tử dĩ chi.|Ánh sáng vào trong đất là lúc sáng bị che. Trong sáng suốt, ngoài mềm thuận để chịu nạn lớn, như Văn Vương. Chịu khó giữ chính, giấu cái sáng đi; nạn từ trong nhà mà vẫn giữ được chí, như Cơ Tử.",
    // 37 家人
    "家人，女正位乎內，男正位乎外，男女正，天地之大義也。家人有嚴君焉，父母之謂也。父父，子子，兄兄，弟弟，夫夫，婦婦，而家道正；正家而天下定矣。|Gia nhân, nữ chính vị hồ nội, nam chính vị hồ ngoại; nam nữ chính, thiên địa chi đại nghĩa dã. Gia nhân hữu nghiêm quân yên, phụ mẫu chi vị dã. Phụ phụ, tử tử, huynh huynh, đệ đệ, phu phu, phụ phụ, nhi gia đạo chính; chính gia nhi thiên hạ định hĩ.|Gái giữ đúng chỗ ở trong, trai giữ đúng chỗ ở ngoài; trai gái đúng chỗ là lẽ lớn của trời đất. Nhà có người chủ nghiêm, tức cha mẹ. Cha ra cha, con ra con, anh ra anh, em ra em, chồng ra chồng, vợ ra vợ thì nếp nhà ngay; nhà ngay thì thiên hạ yên.",
    // 38 睽
    "睽，火動而上，澤動而下；二女同居，其志不同行；說而麗乎明，柔進而上行，得中而應乎剛；是以小事吉。天地睽，而其事同也；男女睽，而其志通也；萬物睽，而其事類也；睽之時用大矣哉！|Khuê, hỏa động nhi thượng, trạch động nhi hạ; nhị nữ đồng cư, kỳ chí bất đồng hành. Duyệt nhi lệ hồ minh, nhu tiến nhi thượng hành, đắc trung nhi ứng hồ cương, thị dĩ tiểu sự cát. Thiên địa khuê nhi kỳ sự đồng dã, nam nữ khuê nhi kỳ chí thông dã, vạn vật khuê nhi kỳ sự loại dã; khuê chi thời dụng đại hĩ tai!|Lửa bốc lên, đầm chảy xuống; hai cô gái ở chung mà chí không cùng đường. Vui mà nương vào cái sáng, mềm tiến lên, ở giữa có cứng ứng, nên việc nhỏ tốt. Trời đất khác nhau mà cùng làm việc chung, trai gái khác nhau mà chí thông, muôn vật khác nhau mà cùng loại việc. Biết dùng sự khác nhau là việc lớn.",
    // 39 蹇
    "蹇，難也，險在前也。見險而能止，知矣哉！蹇利西南，往得中也；不利東北，其道窮也。利見大人，往有功也。當位貞吉，以正邦也。蹇之時用大矣哉！|Kiển, nan dã, hiểm tại tiền dã. Kiến hiểm nhi năng chỉ, trí hĩ tai! Kiển lợi tây nam, vãng đắc trung dã; bất lợi đông bắc, kỳ đạo cùng dã. Lợi kiến đại nhân, vãng hữu công dã. Đương vị trinh cát, dĩ chính bang dã. Kiển chi thời dụng đại hĩ tai!|Kiển là khó, vì hiểm ở phía trước. Thấy hiểm mà biết dừng là khôn. Đi về tây nam thì được chỗ giữa, về đông bắc thì cùng đường. Nên gặp người lớn, đi thì có công. Đúng ngôi, giữ chính thì tốt, để sửa yên đất nước. Biết dùng lúc khó là việc lớn.",
    // 40 解
    "解，險以動，動而免乎險，解。解利西南，往得眾也。其來復吉，乃得中也。有攸往夙吉，往有功也。天地解，而雷雨作，雷雨作，而百果草木皆甲坼，解之時義大矣哉！|Giải, hiểm dĩ động, động nhi miễn hồ hiểm, giải. Giải lợi tây nam, vãng đắc chúng dã. Kỳ lai phục cát, nãi đắc trung dã. Hữu du vãng túc cát, vãng hữu công dã. Thiên địa giải nhi lôi vũ tác, lôi vũ tác nhi bách quả thảo mộc giai giáp sách; giải chi thời nghĩa đại hĩ tai!|Gặp hiểm mà động, động thì thoát hiểm, gọi là gỡ. Đi về tây nam được lòng người. Quay về thì tốt vì được chỗ giữa. Có việc thì làm sớm, đi là có công. Trời đất cởi mở thì sấm mưa nổi lên, cây cỏ nứt vỏ đâm chồi. Thời và nghĩa của sự gỡ lớn thay.",
    // 41 損
    "損，損下益上，其道上行。損而有孚，元吉，无咎，可貞，利有攸往。曷之用？二簋可用享；二簋應有時。損剛益柔有時，損益盈虛，與時偕行。|Tổn, tổn hạ ích thượng, kỳ đạo thượng hành. Tổn nhi hữu phu, nguyên cát, vô cữu, khả trinh, lợi hữu du vãng. Hạt chi dụng? Nhị quỹ khả dụng hưởng; nhị quỹ ứng hữu thời. Tổn cương ích nhu hữu thời, tổn ích doanh hư, dữ thời giai hành.|Bớt dưới thêm trên, đường đi lên. Bớt mà có lòng thành thì rất tốt, không lỗi, giữ được, đi tới được. Dùng gì để cúng? Hai bát cơm cũng đủ, nhưng phải đúng lúc. Bớt cứng thêm mềm có lúc; bớt thêm, đầy vơi đều đi cùng thời.",
    // 42 益
    "益，損上益下，民說无疆，自上下下，其道大光。利有攸往，中正有慶。利涉大川，木道乃行。益動而巽，日進无疆。天施地生，其益无方。凡益之道，與時偕行。|Ích, tổn thượng ích hạ, dân duyệt vô cương; tự thượng hạ hạ, kỳ đạo đại quang. Lợi hữu du vãng, trung chính hữu khánh. Lợi thiệp đại xuyên, mộc đạo nãi hành. Ích động nhi tốn, nhật tiến vô cương. Thiên thi địa sinh, kỳ ích vô phương. Phàm ích chi đạo, dữ thời giai hành.|Bớt trên thêm dưới, dân vui không cùng; người trên chịu hạ xuống dưới, đạo ấy sáng lớn. Đi tới được vì ngay chính có mừng. Vượt sông lớn được, như thuyền gỗ đi trên nước. Động mà mềm mỏng, mỗi ngày tiến không cùng. Trời ban đất sinh, lợi ích không giới hạn. Đạo làm lợi phải đi cùng thời.",
    // 43 夬
    "夬，決也，剛決柔也。健而說，決而和，揚于王庭，柔乘五剛也。孚號有厲，其危乃光也。告自邑，不利即戎，所尚乃窮也。利有攸往，剛長乃終也。|Quải, quyết dã, cương quyết nhu dã. Kiện nhi duyệt, quyết nhi hòa. Dương vu vương đình, nhu thừa ngũ cương dã. Phu hào hữu lệ, kỳ nguy nãi quang dã. Cáo tự ấp, bất lợi tức nhung, sở thượng nãi cùng dã. Lợi hữu du vãng, cương trưởng nãi chung dã.|Quải là quyết dứt: cứng dứt bỏ mềm. Mạnh mà vui, quyết mà hòa. Nêu tội ở sân vua vì một hào mềm cưỡi trên năm hào cứng. Thành thật kêu gọi, biết nguy thì sáng suốt. Báo cho người nhà, đừng vội dùng binh, cậy sức là cùng đường. Đi tới được, cứng lớn đến cùng thì xong việc.",
    // 44 姤
    "姤，遇也，柔遇剛也。勿用取女，不可與長也。天地相遇，品物咸章也。剛遇中正，天下大行也。姤之時義大矣哉！|Cấu, ngộ dã, nhu ngộ cương dã. Vật dụng thủ nữ, bất khả dữ trưởng dã. Thiên địa tương ngộ, phẩm vật hàm chương dã. Cương ngộ trung chính, thiên hạ đại hành dã. Cấu chi thời nghĩa đại hĩ tai!|Cấu là gặp: mềm gặp cứng. Đừng cưới người ấy, vì không thể sống lâu với nhau. Trời đất gặp nhau thì muôn vật rực rỡ. Cứng gặp được ngôi ngay giữa thì đạo lan khắp thiên hạ. Thời và nghĩa của sự gặp lớn thay.",
    // 45 萃
    "萃，聚也；順以說，剛中而應，故聚也。王假有廟，致孝享也。利見大人亨，聚以正也。用大牲吉，利有攸往，順天命也。觀其所聚，而天地萬物之情可見矣。|Tụy, tụ dã; thuận dĩ duyệt, cương trung nhi ứng, cố tụ dã. Vương cách hữu miếu, trí hiếu hưởng dã. Lợi kiến đại nhân hanh, tụ dĩ chính dã. Dụng đại sinh cát, lợi hữu du vãng, thuận thiên mệnh dã. Quan kỳ sở tụ, nhi thiên địa vạn vật chi tình khả kiến hĩ.|Tụy là tụ họp; thuận mà vui, cứng giữ mực có ứng nên tụ được. Vua đến miếu để dâng lòng hiếu. Gặp người lớn thì thông, vì tụ theo lẽ ngay. Dùng lễ lớn thì tốt, đi tới được, vì thuận mệnh trời. Xem cái gì tụ lại thì thấy tình của muôn vật.",
    // 46 升
    "柔以時升，巽而順，剛中而應，是以大亨。用見大人，勿恤；有慶也。南征吉，志行也。|Nhu dĩ thời thăng, tốn nhi thuận, cương trung nhi ứng, thị dĩ đại hanh. Dụng kiến đại nhân, vật tuất, hữu khánh dã. Nam chinh cát, chí hành dã.|Cái mềm lên theo thời, mềm mỏng mà thuận, cứng giữ mực có ứng, nên rất thông. Gặp người lớn, đừng lo, sẽ có mừng. Đi về phía nam tốt, ý chí thực hiện được.",
    // 47 困
    "困，剛掩也。險以說，困而不失其所，亨；其唯君子乎？貞大人吉，以剛中也。有言不信，尚口乃窮也。|Khốn, cương yểm dã. Hiểm dĩ duyệt, khốn nhi bất thất kỳ sở, hanh; kỳ duy quân tử hồ? Trinh đại nhân cát, dĩ cương trung dã. Hữu ngôn bất tín, thượng khẩu nãi cùng dã.|Khốn là cái cứng bị che lấp. Gặp hiểm mà vẫn vui, khốn mà không mất chỗ đứng thì thông; chỉ người khôn làm được. Người lớn giữ chính thì tốt vì cứng mà giữ mực. Nói không ai tin; chỉ cậy lời nói thì cùng đường.",
    // 48 井
    "巽乎水而上水，井；井養而不窮也。改邑不改井，乃以剛中也。汔至亦未繘井，未有功也。羸其瓶，是以凶也。|Tốn hồ thủy nhi thượng thủy, tỉnh; tỉnh dưỡng nhi bất cùng dã. Cải ấp bất cải tỉnh, nãi dĩ cương trung dã. Ngật chí diệc vị duật tỉnh, vị hữu công dã. Luy kỳ bình, thị dĩ hung dã.|Gàu vào nước rồi kéo nước lên, đó là giếng; giếng nuôi người không cạn. Đổi làng chứ không đổi giếng, vì cứng mà giữ mực. Gàu gần tới miệng mà chưa kéo lên thì chưa có công. Làm vỡ bình thì xấu.",
    // 49 革
    "革，水火相息，二女同居，其志不相得，曰革。已日乃孚；革而信也。文明以說，大亨以正，革而當，其悔乃亡。天地革而四時成，湯武革命，順乎天而應乎人，革之時義大矣哉！|Cách, thủy hỏa tương tức, nhị nữ đồng cư, kỳ chí bất tương đắc, viết cách. Dĩ nhật nãi phu, cách nhi tín dã. Văn minh dĩ duyệt, đại hanh dĩ chính, cách nhi đáng, kỳ hối nãi vong. Thiên địa cách nhi tứ thời thành, Thang Vũ cách mệnh, thuận hồ thiên nhi ứng hồ nhân; cách chi thời nghĩa đại hĩ tai!|Nước lửa diệt nhau, hai cô gái ở chung mà ý không hợp, nên phải đổi. Đến ngày chín muồi người mới tin, đổi mà được tin. Sáng suốt mà vui, thông lớn vì ngay; đổi đúng thì hết hối. Trời đất đổi mà thành bốn mùa; vua Thang, vua Vũ đổi mệnh, thuận trời hợp lòng người. Thời và nghĩa của sự đổi mới lớn thay.",
    // 50 鼎
    "鼎，象也。以木巽火，亨飪也。聖人亨以享上帝，而大亨以養聖賢。巽而耳目聰明，柔進而上行，得中而應乎剛，是以元亨。|Đỉnh, tượng dã. Dĩ mộc tốn hỏa, phanh nhẫm dã. Thánh nhân phanh dĩ hưởng thượng đế, nhi đại phanh dĩ dưỡng thánh hiền. Tốn nhi nhĩ mục thông minh, nhu tiến nhi thượng hành, đắc trung nhi ứng hồ cương, thị dĩ nguyên hanh.|Quẻ có hình cái vạc. Cho củi vào lửa để nấu chín. Thánh nhân nấu để cúng trời và nấu nhiều để nuôi người hiền. Mềm mỏng nên tai mắt sáng; cái mềm tiến lên, ở giữa có cứng ứng, nên rất thông.",
    // 51 震
    "震，亨。震來虩虩，恐致福也。笑言啞啞，後有則也。震驚百里，驚遠而懼邇也。出可以守宗廟社稷，以為祭主也。|Chấn, hanh. Chấn lai hích hích, khủng trí phúc dã. Tiếu ngôn ách ách, hậu hữu tắc dã. Chấn kinh bách lý, kinh viễn nhi cụ nhĩ dã. Xuất khả dĩ thủ tông miếu xã tắc, dĩ vi tế chủ dã.|Sấm động thì thông. Sấm đến mà run sợ, nhờ biết sợ mà được phúc; rồi cười nói vì đã có phép tắc. Sấm vang trăm dặm, xa thì kinh, gần thì sợ. Người như thế ra giữ được tông miếu, làm chủ việc tế.",
    // 52 艮
    "艮，止也。時止則止，時行則行，動靜不失其時，其道光明。艮其止，止其所也。上下敵應，不相與也。是以不獲其身，行其庭不見其人，无咎也。|Cấn, chỉ dã. Thời chỉ tắc chỉ, thời hành tắc hành, động tĩnh bất thất kỳ thời, kỳ đạo quang minh. Cấn kỳ chỉ, chỉ kỳ sở dã. Thượng hạ địch ứng, bất tương dữ dã. Thị dĩ bất hoạch kỳ thân, hành kỳ đình bất kiến kỳ nhân, vô cữu dã.|Cấn là dừng. Lúc nên dừng thì dừng, lúc nên đi thì đi, động tĩnh đúng thời thì đạo sáng. Dừng đúng chỗ của nó. Trên dưới ngang nhau mà không ứng, không với tới nhau. Nên không thấy thân mình, đi trong sân không thấy người, không lỗi.",
    // 53 漸
    "漸之進也，女歸吉也。進得位，往有功也。進以正，可以正邦也。其位剛，得中也。止而巽，動不窮也。|Tiệm chi tiến dã, nữ quy cát dã. Tiến đắc vị, vãng hữu công dã. Tiến dĩ chính, khả dĩ chính bang dã. Kỳ vị cương, đắc trung dã. Chỉ nhi tốn, động bất cùng dã.|Tiến từ từ như con gái về nhà chồng theo đủ lễ thì tốt. Tiến được ngôi, đi thì có công. Tiến bằng lẽ ngay thì sửa được nước. Ngôi cứng mà ở giữa. Yên mà mềm mỏng nên động không cùng đường.",
    // 54 歸妹
    "歸妹，天地之大義也。天地不交，而萬物不興，歸妹人之終始也。說以動，所歸妹也。征凶，位不當也。无攸利，柔乘剛也。|Quy muội, thiên địa chi đại nghĩa dã. Thiên địa bất giao nhi vạn vật bất hưng; quy muội, nhân chi chung thủy dã. Duyệt dĩ động, sở quy muội dã. Chinh hung, vị bất đáng dã. Vô du lợi, nhu thừa cương dã.|Gả em gái là lẽ lớn của trời đất; trời đất không giao thì vật không sinh, cưới gả là đầu cuối của đời người. Vui mà động, như cô gái đi lấy chồng. Đi tới xấu vì ngôi không hợp. Không lợi gì vì mềm cưỡi trên cứng.",
    // 55 豐
    "豐，大也。明以動，故豐。王假之，尚大也。勿憂宜日中，宜照天下也。日中則昃，月盈則食，天地盈虛，與時消息，而況于人乎？況于鬼神乎？|Phong, đại dã. Minh dĩ động, cố phong. Vương cách chi, thượng đại dã. Vật ưu nghi nhật trung, nghi chiếu thiên hạ dã. Nhật trung tắc trắc, nguyệt doanh tắc thực, thiên địa doanh hư, dữ thời tiêu tức, nhi huống vu nhân hồ? Huống vu quỷ thần hồ?|Phong là lớn thịnh. Sáng mà động nên thịnh. Vua đạt đến thịnh vì chuộng cái lớn. Đừng lo, nên như mặt trời giữa trưa soi khắp thiên hạ. Nhưng trưa rồi thì xế, trăng tròn rồi thì khuyết; trời đất đầy vơi theo thời, huống gì người, huống gì quỷ thần.",
    // 56 旅
    "旅，小亨，柔得中乎外，而順乎剛，止而麗乎明，是以小亨，旅貞吉也。旅之時義大矣哉！|Lữ, tiểu hanh, nhu đắc trung hồ ngoại nhi thuận hồ cương, chỉ nhi lệ hồ minh, thị dĩ tiểu hanh, lữ trinh cát dã. Lữ chi thời nghĩa đại hĩ tai!|Đi xa thì thông nhỏ: mềm ở giữa phía ngoài mà thuận theo cứng, yên mà nương vào cái sáng. Nên thông việc nhỏ, đi xa giữ chính thì tốt. Thời và nghĩa của sự đi xa lớn thay.",
    // 57 巽
    "重巽以申命，剛巽乎中正而志行。柔皆順乎剛，是以小亨，利有攸往，利見大人。|Trùng tốn dĩ thân mệnh, cương tốn hồ trung chính nhi chí hành. Nhu giai thuận hồ cương, thị dĩ tiểu hanh, lợi hữu du vãng, lợi kiến đại nhân.|Hai lần mềm mỏng để nhắc lệnh cho rõ; cứng mà nhún vào chỗ ngay giữa nên ý chí thực hiện được. Cái mềm đều thuận theo cứng, nên thông việc nhỏ, đi tới được, nên gặp người lớn.",
    // 58 兌
    "兌，說也。剛中而柔外，說以利貞，是以順乎天，而應乎人。說以先民，民忘其勞；說以犯難，民忘其死；說之大，民勸矣哉！|Đoài, duyệt dã. Cương trung nhi nhu ngoại, duyệt dĩ lợi trinh, thị dĩ thuận hồ thiên nhi ứng hồ nhân. Duyệt dĩ tiên dân, dân vong kỳ lao; duyệt dĩ phạm nan, dân vong kỳ tử; duyệt chi đại, dân khuyến hĩ tai!|Đoài là vui. Trong cứng ngoài mềm, vui mà giữ chính, nên thuận trời hợp người. Lấy niềm vui dẫn dân thì dân quên nhọc; lấy niềm vui đưa dân vượt khó thì dân quên chết. Niềm vui lớn khiến dân tự cố gắng.",
    // 59 渙
    "渙，亨。剛來而不窮，柔得位乎外而上同。王假有廟，王乃在中也。利涉大川，乘木有功也。|Hoán, hanh. Cương lai nhi bất cùng, nhu đắc vị hồ ngoại nhi thượng đồng. Vương cách hữu miếu, vương nãi tại trung dã. Lợi thiệp đại xuyên, thừa mộc hữu công dã.|Tan rã mà vẫn thông. Cứng đến mà không bị cùng, mềm được ngôi ở ngoài mà cùng lòng với trên. Vua đến miếu, giữ lòng người ở giữa. Vượt sông lớn được, như cưỡi thuyền gỗ mà có công.",
    // 60 節
    "節，亨，剛柔分，而剛得中。苦節不可貞，其道窮也。說以行險，當位以節，中正以通。天地節而四時成，節以制度，不傷財，不害民。|Tiết, hanh, cương nhu phân nhi cương đắc trung. Khổ tiết bất khả trinh, kỳ đạo cùng dã. Duyệt dĩ hành hiểm, đương vị dĩ tiết, trung chính dĩ thông. Thiên địa tiết nhi tứ thời thành; tiết dĩ chế độ, bất thương tài, bất hại dân.|Tiết chế thì thông, cứng mềm chia đều mà cứng ở giữa. Tiết chế khắc khổ thì không giữ được, đường sẽ cùng. Vui mà đi qua hiểm, đúng ngôi mà biết chừng, ngay giữa nên thông. Trời đất có chừng mà thành bốn mùa; đặt phép có chừng thì không phí của, không hại dân.",
    // 61 中孚
    "中孚，柔在內而剛得中。說而巽，孚，乃化邦也。豚魚吉，信及豚魚也。利涉大川，乘木舟虛也。中孚以利貞，乃應乎天也。|Trung phu, nhu tại nội nhi cương đắc trung. Duyệt nhi tốn, phu, nãi hóa bang dã. Đồn ngư cát, tín cập đồn ngư dã. Lợi thiệp đại xuyên, thừa mộc chu hư dã. Trung phu dĩ lợi trinh, nãi ứng hồ thiên dã.|Mềm ở bên trong, cứng ở giữa. Vui mà mềm mỏng, lòng thành cảm hóa cả nước. Lòng tin đến cả lợn cá cũng cảm được thì tốt. Vượt sông lớn được, như cưỡi thuyền rỗng. Thành thật mà giữ chính là hợp với trời.",
    // 62 小過
    "小過，小者過而亨也。過以利貞，與時行也。柔得中，是以小事吉也。剛失位而不中，是以不可大事也。有飛鳥之象焉，有飛鳥遺之音，不宜上宜下，大吉；上逆而下順也。|Tiểu quá, tiểu giả quá nhi hanh dã. Quá dĩ lợi trinh, dữ thời hành dã. Nhu đắc trung, thị dĩ tiểu sự cát dã. Cương thất vị nhi bất trung, thị dĩ bất khả đại sự dã. Hữu phi điểu chi tượng yên, hữu phi điểu di chi âm, bất nghi thượng nghi hạ, đại cát, thượng nghịch nhi hạ thuận dã.|Cái nhỏ vượt quá mà thông. Vượt mà giữ chính là đi theo thời. Mềm ở giữa nên việc nhỏ tốt; cứng mất ngôi, không ở giữa, nên không làm việc lớn. Có hình con chim bay để lại tiếng: không nên lên cao, nên xuống thấp thì rất tốt, vì lên là trái, xuống là thuận.",
    // 63 既濟
    "既濟，亨，小者亨也。利貞，剛柔正而位當也。初吉，柔得中也。終止則亂，其道窮也。|Ký tế, hanh, tiểu giả hanh dã. Lợi trinh, cương nhu chính nhi vị đáng dã. Sơ cát, nhu đắc trung dã. Chung chỉ tắc loạn, kỳ đạo cùng dã.|Đã xong, việc nhỏ thông. Nên giữ chính, vì cứng mềm đều đúng ngôi. Lúc đầu tốt vì mềm ở giữa. Đến cuối mà dừng thì loạn, đường đã cùng.",
    // 64 未濟
    "未濟，亨；柔得中也。小狐汔濟，未出中也。濡其尾，无攸利；不續終也。雖不當位，剛柔應也。|Vị tế, hanh, nhu đắc trung dã. Tiểu hồ ngật tế, vị xuất trung dã. Nhu kỳ vĩ, vô du lợi, bất tục chung dã. Tuy bất đương vị, cương nhu ứng dã.|Chưa xong mà thông, vì mềm ở giữa. Cáo nhỏ gần qua sông mà chưa ra khỏi chỗ hiểm. Ướt đuôi, không lợi gì, vì không đi tiếp đến cuối. Dù ngôi không hợp, cứng mềm vẫn ứng nhau."
  ];

  /** Thoán truyện của quẻ số `so` (thứ tự Văn Vương). */
  function thoanTruyen(so) {
    const s = THOAN_TRUYEN[so - 1];
    if (!s) return null;
    const [han, am, y] = s.split("|");
    return { han, am, y };
  }

  // Văn Ngôn: chỉ quẻ Càn (1) và Khôn (2), mỗi phần tử là một đoạn.
  const VAN_NGON = [
    [
      "元者，善之長也。亨者，嘉之會也。利者，義之和也。貞者，事之幹也。君子體仁足以長人，嘉會足以合禮，利物足以和義，貞固足以幹事。君子行此四德者，故曰：「乾，元、亨、利、貞。」|Nguyên giả, thiện chi trưởng dã. Hanh giả, gia chi hội dã. Lợi giả, nghĩa chi hòa dã. Trinh giả, sự chi cán dã. Quân tử thể nhân túc dĩ trưởng nhân, gia hội túc dĩ hợp lễ, lợi vật túc dĩ hòa nghĩa, trinh cố túc dĩ cán sự. Quân tử hành thử tứ đức giả, cố viết: \"Càn, nguyên, hanh, lợi, trinh.\"|Nguyên là đầu của điều thiện, hanh là chỗ hội của cái đẹp, lợi là sự hòa của lẽ phải, trinh là cốt của mọi việc. Người khôn lấy nhân làm gốc thì đủ để dẫn người, hội cái đẹp thì hợp lễ, làm lợi cho vật thì hòa với nghĩa, giữ chính bền thì làm nên việc. Làm được bốn đức ấy nên gọi là Càn: nguyên, hanh, lợi, trinh.",
      "初九曰：「潛龍，勿用。」何謂也？子曰：「龍德而隱者也。不易乎世，不成乎名，遯世无悶，不見是而无悶，樂則行之，憂則違之，確乎其不可拔，潛龍也。」|Sơ cửu viết: \"Tiềm long, vật dụng.\" Hà vị dã? Tử viết: \"Long đức nhi ẩn giả dã. Bất dịch hồ thế, bất thành hồ danh, độn thế vô muộn, bất kiến thị nhi vô muộn, lạc tắc hành chi, ưu tắc vi chi, xác hồ kỳ bất khả bạt, tiềm long dã.\"|Hào 1 nói \"rồng ẩn, chưa dùng\" là sao? Khổng Tử đáp: người có đức như rồng mà ẩn mình. Không đổi theo đời, không cầu danh, lánh đời không buồn, không ai biết đến cũng không buồn; vui thì làm, lo thì tránh; vững không lay được. Đó là rồng ẩn.",
      "九二曰：「見龍在田，利見大人。」何謂也？子曰：「龍德而正中者也。庸言之信，庸行之謹；閑邪存其誠，善世而不伐，德博而化。易曰：『見龍在田，利見大人。』君德也。」|Cửu nhị viết: \"Hiện long tại điền, lợi kiến đại nhân.\" Hà vị dã? Tử viết: \"Long đức nhi chính trung giả dã. Dung ngôn chi tín, dung hành chi cẩn, nhàn tà tồn kỳ thành, thiện thế nhi bất phạt, đức bác nhi hóa. Dịch viết: 'Hiện long tại điền, lợi kiến đại nhân.' Quân đức dã.\"|Hào 2 nói \"rồng hiện trên ruộng\" là sao? Người có đức mà ngay giữa. Lời thường cũng giữ chữ tín, việc thường cũng cẩn thận; ngăn điều tà để giữ lòng thành; làm tốt cho đời mà không khoe; đức rộng nên cảm hóa được người. Đó là đức của bậc làm vua.",
      "九三曰：「君子終日乾乾，夕惕若，厲，无咎。」何謂也？子曰：「君子進德脩業。忠信，所以進德也；脩辭立其誠，所以居業也。知至至之，可與言幾也。知終終之，可與存義也。是故居上位而不驕，在下位而不憂，故乾乾因其時而惕，雖危无咎矣。」|Cửu tam viết: \"Quân tử chung nhật càn càn, tịch dịch nhược, lệ, vô cữu.\" Hà vị dã? Tử viết: \"Quân tử tiến đức tu nghiệp. Trung tín, sở dĩ tiến đức dã; tu từ lập kỳ thành, sở dĩ cư nghiệp dã. Tri chí chí chi, khả dữ ngôn cơ dã. Tri chung chung chi, khả dữ tồn nghĩa dã. Thị cố cư thượng vị nhi bất kiêu, tại hạ vị nhi bất ưu, cố càn càn nhân kỳ thời nhi dịch, tuy nguy vô cữu hĩ.\"|Hào 3 nói \"suốt ngày chăm chỉ, tối vẫn lo\" là sao? Người khôn trau đức, sửa nghiệp. Trung thực, giữ tín là để tiến đức; lời nói đúng với lòng thành là để giữ nghiệp. Biết chỗ cần đến mà đến thì bàn được việc sắp xảy ra; biết lúc phải dừng mà dừng thì giữ được nghĩa. Nên ở trên không kiêu, ở dưới không lo; chăm chỉ và cẩn thận đúng lúc thì dù nguy cũng không lỗi.",
      "九四曰：「或躍在淵，无咎。」何謂也？子曰：「上下无常，非為邪也。進退无恒，非離羣也。君子進德脩業，欲及時也。故无咎。」|Cửu tứ viết: \"Hoặc dược tại uyên, vô cữu.\" Hà vị dã? Tử viết: \"Thượng hạ vô thường, phi vi tà dã. Tiến thoái vô hằng, phi ly quần dã. Quân tử tiến đức tu nghiệp, dục cập thời dã. Cố vô cữu.\"|Hào 4 nói \"có lúc nhảy ở vực\" là sao? Lên xuống không cố định nhưng không phải làm điều tà; tiến lui không nhất định nhưng không phải bỏ bạn. Người khôn trau đức, sửa nghiệp để kịp thời, nên không lỗi.",
      "九五曰：「飛龍在天，利見大人。」何謂也？子曰：「同聲相應，同氣相求；水流濕，火就燥，雲從龍，風從虎；聖人作而萬物覩；本乎天者親上，本乎地者親下，則各從其類也。」|Cửu ngũ viết: \"Phi long tại thiên, lợi kiến đại nhân.\" Hà vị dã? Tử viết: \"Đồng thanh tương ứng, đồng khí tương cầu; thủy lưu thấp, hỏa tựu táo, vân tòng long, phong tòng hổ; thánh nhân tác nhi vạn vật đổ; bản hồ thiên giả thân thượng, bản hồ địa giả thân hạ, tắc các tòng kỳ loại dã.\"|Hào 5 nói \"rồng bay trên trời\" là sao? Cùng tiếng thì ứng nhau, cùng khí thì tìm nhau: nước chảy chỗ ướt, lửa bén chỗ khô, mây theo rồng, gió theo hổ. Thánh nhân xuất hiện thì muôn vật đều trông thấy. Gốc ở trời thì gần trên, gốc ở đất thì gần dưới, mỗi thứ theo loài của nó.",
      "上九曰：「亢龍，有悔。」何謂也？子曰：「貴而无位，高而无民，賢人在下位而无輔，是以動而有悔也。」|Thượng cửu viết: \"Kháng long, hữu hối.\" Hà vị dã? Tử viết: \"Quý nhi vô vị, cao nhi vô dân, hiền nhân tại hạ vị nhi vô phụ, thị dĩ động nhi hữu hối dã.\"|Hào 6 nói \"rồng lên quá cao thì ân hận\" là sao? Sang mà không có ngôi, cao mà không có dân, người hiền ở dưới không ai giúp, nên động là ân hận.",
      "「潛龍勿用」，下也。|\"Tiềm long vật dụng\", hạ dã.|\"Rồng ẩn chưa dùng\" vì còn ở dưới.",
      "「見龍在田」，時舍也。|\"Hiện long tại điền\", thời xả dã.|\"Rồng hiện trên ruộng\" là tạm dừng chờ thời.",
      "「終日乾乾」，行事也。|\"Chung nhật càn càn\", hành sự dã.|\"Suốt ngày chăm chỉ\" là đang làm việc.",
      "「或躍在淵」，自試也。|\"Hoặc dược tại uyên\", tự thí dã.|\"Có lúc nhảy ở vực\" là tự thử sức.",
      "「飛龍在天」，上治也。|\"Phi long tại thiên\", thượng trị dã.|\"Rồng bay trên trời\" là ở trên mà cai trị.",
      "「亢龍有悔」，窮之災也。|\"Kháng long hữu hối\", cùng chi tai dã.|\"Rồng lên quá cao thì ân hận\" là cái họa của lúc cùng.",
      "「乾元用九」，天下治也。|\"Càn nguyên dụng cửu\", thiên hạ trị dã.|Dùng đức của Càn mà không tranh đầu thì thiên hạ yên.",
      "「潛龍勿用」，陽氣潛藏。|\"Tiềm long vật dụng\", dương khí tiềm tàng.|\"Rồng ẩn\" là khí dương còn nằm sâu.",
      "「見龍在田」，天下文明。|\"Hiện long tại điền\", thiên hạ văn minh.|\"Rồng hiện\" là thiên hạ bắt đầu sáng sủa.",
      "「終日乾乾」，與時偕行。|\"Chung nhật càn càn\", dữ thời giai hành.|\"Suốt ngày chăm chỉ\" là đi cùng thời.",
      "「或躍在淵」，乾道乃革。|\"Hoặc dược tại uyên\", Càn đạo nãi cách.|\"Nhảy ở vực\" là lúc đạo trời bắt đầu đổi.",
      "「飛龍在天」，乃位乎天德。|\"Phi long tại thiên\", nãi vị hồ thiên đức.|\"Rồng bay\" là ở đúng ngôi đức của trời.",
      "「亢龍有悔」，與時偕極。|\"Kháng long hữu hối\", dữ thời giai cực.|\"Lên quá cao\" là cùng thời đến chỗ tận.",
      "「乾元用九」，乃見天則。|\"Càn nguyên dụng cửu\", nãi kiến thiên tắc.|Dùng đức Càn mà không tranh đầu thì thấy phép tắc của trời.",
      "乾元者，始而亨者也。利貞者，性情也。乾始能以美利利天下，不言所利，大矣哉！大哉乾元，剛健中正，純粹精也。六爻發揮，旁通情也。時乘六龍，以御天也。雲行雨施，天下平也。|Càn nguyên giả, thủy nhi hanh giả dã. Lợi trinh giả, tính tình dã. Càn thủy năng dĩ mỹ lợi lợi thiên hạ, bất ngôn sở lợi, đại hĩ tai! Đại tai Càn nguyên, cương kiện trung chính, thuần túy tinh dã. Lục hào phát huy, bàng thông tình dã. Thời thừa lục long, dĩ ngự thiên dã. Vân hành vũ thi, thiên hạ bình dã.|Nguyên của Càn là khởi đầu mà thông suốt; lợi và trinh là tính tình của nó. Càn làm lợi đẹp cho thiên hạ mà không nói mình làm lợi gì, thật lớn. Cứng mạnh, ngay giữa, thuần khiết tinh túy. Sáu hào bày ra để thông hết mọi tình. Theo thời như cưỡi sáu rồng mà đi khắp trời; mây đi mưa rải, thiên hạ yên.",
      "君子以成德為行，日可見之行也。潛之為言也，隱而未見，行而未成，是以君子弗用也。|Quân tử dĩ thành đức vi hành, nhật khả kiến chi hành dã. Tiềm chi vi ngôn dã, ẩn nhi vị hiện, hành nhi vị thành, thị dĩ quân tử phất dụng dã.|Người khôn lấy đức đã thành làm việc làm, ngày nào cũng thấy được. \"Ẩn\" là còn giấu chưa hiện, làm chưa thành, nên chưa dùng.",
      "君子學以聚之，問以辯之，寬以居之，仁以行之，易曰：「見龍在田，利見大人。」君德也。|Quân tử học dĩ tụ chi, vấn dĩ biện chi, khoan dĩ cư chi, nhân dĩ hành chi. Dịch viết: \"Hiện long tại điền, lợi kiến đại nhân.\" Quân đức dã.|Người khôn học để gom góp, hỏi để phân biệt, rộng lượng để sống, lấy nhân mà làm. Đó là đức của bậc làm vua mà hào 2 nói đến.",
      "九三，重剛而不中，上不在天，下不在田；故乾乾因其時而惕，雖危，无咎矣。|Cửu tam, trùng cương nhi bất trung, thượng bất tại thiên, hạ bất tại điền; cố càn càn nhân kỳ thời nhi dịch, tuy nguy vô cữu hĩ.|Hào 3 cứng chồng cứng mà không ở giữa, trên chưa tới trời, dưới không còn ở ruộng, nên phải chăm chỉ và cẩn thận theo thời; dù nguy cũng không lỗi.",
      "九四，重剛而不中，上不在天，下不在田，中不在人，故或之。或之者，疑之也，故无咎。|Cửu tứ, trùng cương nhi bất trung, thượng bất tại thiên, hạ bất tại điền, trung bất tại nhân, cố hoặc chi. Hoặc chi giả, nghi chi dã, cố vô cữu.|Hào 4 cũng cứng chồng cứng, không ở giữa, trên chưa tới trời, dưới không ở ruộng, giữa không ở chỗ người, nên còn phân vân. Phân vân là biết cân nhắc, nên không lỗi.",
      "夫大人者，與天地合其德，與日月合其明，與四時合其序，與鬼神合其吉凶；先天而天弗違，後天而奉天時，天且弗違，而況於人乎？況於鬼神乎？|Phù đại nhân giả, dữ thiên địa hợp kỳ đức, dữ nhật nguyệt hợp kỳ minh, dữ tứ thời hợp kỳ tự, dữ quỷ thần hợp kỳ cát hung; tiên thiên nhi thiên phất vi, hậu thiên nhi phụng thiên thời. Thiên thả phất vi, nhi huống ư nhân hồ? Huống ư quỷ thần hồ?|Người lớn hợp đức với trời đất, hợp sáng với mặt trời mặt trăng, hợp thứ tự với bốn mùa, hợp lành dữ với quỷ thần. Làm trước trời mà trời không trái, làm sau trời thì theo thời của trời. Trời còn không trái, huống gì người và quỷ thần.",
      "亢之為言也，知進而不知退，知存而不知亡，知得而不知喪；其唯聖人乎？知進退存亡而不失其正者，其唯聖人乎！|Kháng chi vi ngôn dã, tri tiến nhi bất tri thoái, tri tồn nhi bất tri vong, tri đắc nhi bất tri táng; kỳ duy thánh nhân hồ? Tri tiến thoái tồn vong nhi bất thất kỳ chính giả, kỳ duy thánh nhân hồ!|\"Lên quá cao\" là chỉ biết tiến mà không biết lui, biết còn mà không biết mất, biết được mà không biết mất. Biết cả tiến lui, còn mất mà không lạc lẽ ngay, chỉ có thánh nhân."],
    [
      "坤至柔而動也剛，至靜而德方。後得主而有常，含萬物而化光。坤道其順乎！承天而時行。|Khôn chí nhu nhi động dã cương, chí tĩnh nhi đức phương. Hậu đắc chủ nhi hữu thường, hàm vạn vật nhi hóa quang. Khôn đạo kỳ thuận hồ! Thừa thiên nhi thời hành.|Khôn rất mềm mà động thì cứng, rất tĩnh mà đức vuông vức. Đi sau thì có chủ, giữ được nếp thường; chứa muôn vật mà sinh hóa rực rỡ. Đạo Khôn là thuận: theo trời mà làm đúng thời.",
      "積善之家，必有餘慶；積不善之家，必有餘殃。臣弒其君，子弒其父，非一朝一夕之故，其所由來者漸矣。由辨之不早辨也。易曰：「履霜，堅冰至。」蓋言順也。|Tích thiện chi gia, tất hữu dư khánh; tích bất thiện chi gia, tất hữu dư ương. Thần thí kỳ quân, tử thí kỳ phụ, phi nhất triêu nhất tịch chi cố, kỳ sở do lai giả tiệm hĩ, do biện chi bất tảo biện dã. Dịch viết: \"Lý sương, kiên băng chí.\" Cái ngôn thuận dã.|Nhà làm điều thiện ắt có phúc dư; nhà làm điều ác ắt có họa dư. Tôi giết vua, con giết cha không phải chuyện một sớm một chiều, mà tích dần từ lâu, vì không biết phân biệt sớm. \"Đạp sương thì băng cứng sắp đến\" là nói về cái thế cứ thuận đà mà lớn.",
      "直其正也，方其義也。君子敬以直內，義以方外，敬義立而德不孤。「直方大，不習无不利。」則不疑其所行也。|Trực kỳ chính dã, phương kỳ nghĩa dã. Quân tử kính dĩ trực nội, nghĩa dĩ phương ngoại, kính nghĩa lập nhi đức bất cô. \"Trực phương đại, bất tập vô bất lợi\", tắc bất nghi kỳ sở hành dã.|Thẳng là ngay, vuông là đúng nghĩa. Người khôn lấy kính giữ lòng ngay, lấy nghĩa giữ việc ngoài cho vuông; kính và nghĩa đứng vững thì đức không lẻ loi. Thẳng, vuông, lớn, không cần tập mà vẫn lợi, vì không nghi ngờ việc mình làm.",
      "陰雖有美，含之。以從王事，弗敢成也。地道也，妻道也，臣道也。地道无成，而代有終也。|Âm tuy hữu mỹ, hàm chi. Dĩ tòng vương sự, phất cảm thành dã. Địa đạo dã, thê đạo dã, thần đạo dã. Địa đạo vô thành, nhi đại hữu chung dã.|Âm dù có cái đẹp cũng giữ kín. Theo việc của vua mà không dám nhận công thành. Đó là đạo của đất, của vợ, của bề tôi: không nhận phần thành công mà làm thay cho đến cuối.",
      "天地變化，草木蕃；天地閉，賢人隱。易曰：「括囊，无咎，无譽。」蓋言謹也。|Thiên địa biến hóa, thảo mộc phồn; thiên địa bế, hiền nhân ẩn. Dịch viết: \"Quát nang, vô cữu, vô dự.\" Cái ngôn cẩn dã.|Trời đất giao hóa thì cây cỏ tốt tươi; trời đất bế tắc thì người hiền ẩn đi. \"Thắt miệng túi, không lỗi, không khen\" là nói về sự cẩn trọng.",
      "君子黃中通理，正位居體，美在其中，而暢於四支，發於事業，美之至也。|Quân tử hoàng trung thông lý, chính vị cư thể, mỹ tại kỳ trung, nhi sướng ư tứ chi, phát ư sự nghiệp, mỹ chi chí dã.|Người khôn giữ mực giữa mà thông lẽ, ở đúng chỗ của mình; cái đẹp ở bên trong lan ra tay chân, hiện ra ở việc làm, đó là đẹp nhất.",
      "陰疑於陽必戰，為其嫌於无陽也，故稱龍焉。猶未離其類也，故稱血焉。夫玄黃者，天地之雜也。天玄而地黃。|Âm nghi ư dương tất chiến, vi kỳ hiềm ư vô dương dã, cố xưng long yên. Do vị ly kỳ loại dã, cố xưng huyết yên. Phù huyền hoàng giả, thiên địa chi tạp dã. Thiên huyền nhi địa hoàng.|Âm lớn ngang dương thì ắt đánh nhau; sợ người ta tưởng không còn dương nên gọi là rồng. Vẫn chưa rời loài mình nên nói là máu. Đen vàng là màu trời đất lẫn nhau: trời đen, đất vàng."]
  ];
  /** Các đoạn Văn Ngôn của quẻ số `so` (chỉ có ở Càn, Khôn). */
  function vanNgon(so) {
    const ds = VAN_NGON[so - 1];
    return ds ? ds.map((s) => { const [han, am, y] = s.split("|"); return { han, am, y }; }) : null;
  }

  // Tự quái truyện: vì sao quẻ này đứng sau quẻ trước, mỗi quẻ một câu "chữ Hán|âm Hán Việt|nghĩa".
  const TU_QUAI = [
    "有天地，然後萬物生焉。|Hữu thiên địa, nhiên hậu vạn vật sinh yên.|Có trời đất rồi muôn vật mới sinh ra. Vì thế Kinh Dịch mở đầu bằng Càn (trời) và Khôn (đất).",
    "有天地，然後萬物生焉。|Hữu thiên địa, nhiên hậu vạn vật sinh yên.|Có trời đất rồi muôn vật mới sinh ra. Vì thế Kinh Dịch mở đầu bằng Càn (trời) và Khôn (đất).",
    "盈天地之間者，唯萬物，故受之以屯；屯者盈也，屯者物之始生也。|Doanh thiên địa chi gian giả, duy vạn vật, cố thụ chi dĩ Truân; Truân giả doanh dã, Truân giả vật chi thủy sinh dã.|Đầy khắp trời đất là muôn vật, nên tiếp theo là Truân; Truân là đầy, là lúc vật mới sinh.",
    "物生必蒙，故受之以蒙；蒙者蒙也，物之穉也。|Vật sinh tất mông, cố thụ chi dĩ Mông; Mông giả mông dã, vật chi trĩ dã.|Vật mới sinh thì còn mờ tối, nên tiếp là Mông; Mông là non dại.",
    "物穉不可不養也，故受之以需；需者飲食之道也。|Vật trĩ bất khả bất dưỡng dã, cố thụ chi dĩ Nhu; Nhu giả ẩm thực chi đạo dã.|Vật non phải được nuôi, nên tiếp là Nhu; Nhu là đạo ăn uống.",
    "飲食必有訟，故受之以訟。|Ẩm thực tất hữu tụng, cố thụ chi dĩ Tụng.|Có ăn uống ắt có tranh chấp, nên tiếp là Tụng.",
    "訟必有眾起，故受之以師；師者眾也。|Tụng tất hữu chúng khởi, cố thụ chi dĩ Sư; Sư giả chúng dã.|Tranh chấp ắt có đám đông nổi lên, nên tiếp là Sư; Sư là đông người.",
    "眾必有所比，故受之以比；比者比也。|Chúng tất hữu sở tỷ, cố thụ chi dĩ Tỷ; Tỷ giả tỷ dã.|Đông người ắt phải gần gũi nương nhau, nên tiếp là Tỷ; Tỷ là gần nhau.",
    "比必有所畜也，故受之以小畜。|Tỷ tất hữu sở súc dã, cố thụ chi dĩ Tiểu Súc.|Gần nhau ắt có chỗ chứa nuôi, nên tiếp là Tiểu Súc.",
    "物畜然後有禮，故受之以履。|Vật súc nhiên hậu hữu lễ, cố thụ chi dĩ Lý.|Có của chứa rồi mới có lễ, nên tiếp là Lý.",
    "履而泰，然後安，故受之以泰；泰者通也。|Lý nhi thái, nhiên hậu an, cố thụ chi dĩ Thái; Thái giả thông dã.|Theo lễ mà thông suốt rồi mới yên, nên tiếp là Thái; Thái là thông.",
    "物不可以終通，故受之以否。|Vật bất khả dĩ chung thông, cố thụ chi dĩ Bĩ.|Không thể thông mãi, nên tiếp là Bĩ.",
    "物不可以終否，故受之以同人。|Vật bất khả dĩ chung bĩ, cố thụ chi dĩ Đồng Nhân.|Không thể bế tắc mãi, nên tiếp là Đồng Nhân.",
    "與人同者，物必歸焉，故受之以大有。|Dữ nhân đồng giả, vật tất quy yên, cố thụ chi dĩ Đại Hữu.|Đồng lòng với người thì vật ắt quy về, nên tiếp là Đại Hữu.",
    "有大者不可以盈，故受之以謙。|Hữu đại giả bất khả dĩ doanh, cố thụ chi dĩ Khiêm.|Có nhiều thì không nên tự mãn, nên tiếp là Khiêm.",
    "有大而能謙，必豫，故受之以豫。|Hữu đại nhi năng khiêm, tất dự, cố thụ chi dĩ Dự.|Có nhiều mà biết khiêm thì ắt vui, nên tiếp là Dự.",
    "豫必有隨，故受之以隨。|Dự tất hữu tùy, cố thụ chi dĩ Tùy.|Vui thì ắt có người theo, nên tiếp là Tùy.",
    "以喜隨人者，必有事，故受之以蠱；蠱者事也。|Dĩ hỉ tùy nhân giả, tất hữu sự, cố thụ chi dĩ Cổ; Cổ giả sự dã.|Vui mà theo người ắt sinh việc, nên tiếp là Cổ; Cổ là việc.",
    "有事而后可大，故受之以臨；臨者大也。|Hữu sự nhi hậu khả đại, cố thụ chi dĩ Lâm; Lâm giả đại dã.|Có việc rồi mới lớn được, nên tiếp là Lâm; Lâm là lớn.",
    "物大然後可觀，故受之以觀。|Vật đại nhiên hậu khả quan, cố thụ chi dĩ Quan.|Lớn rồi mới đáng nhìn, nên tiếp là Quan.",
    "可觀而后有所合，故受之以噬嗑；嗑者合也。|Khả quan nhi hậu hữu sở hợp, cố thụ chi dĩ Phệ Hạp; Hạp giả hợp dã.|Đáng nhìn rồi mới có chỗ hợp, nên tiếp là Phệ Hạp; Hạp là hợp.",
    "物不可以苟合而已，故受之以賁；賁者飾也。|Vật bất khả dĩ cẩu hợp nhi dĩ, cố thụ chi dĩ Bí; Bí giả sức dã.|Không thể hợp cẩu thả là xong, nên tiếp là Bí; Bí là trang sức.",
    "致飾然後亨，則盡矣，故受之以剝；剝者剝也。|Trí sức nhiên hậu hanh, tắc tận hĩ, cố thụ chi dĩ Bác; Bác giả bác dã.|Trang sức đến cùng mà thông thì cũng hết, nên tiếp là Bác; Bác là bóc rụng.",
    "物不可以終盡，剝窮上反下，故受之以復。|Vật bất khả dĩ chung tận, Bác cùng thượng phản hạ, cố thụ chi dĩ Phục.|Không thể hết mãi, bóc tận trên thì quay về dưới, nên tiếp là Phục.",
    "復則不妄矣，故受之以无妄。|Phục tắc bất vọng hĩ, cố thụ chi dĩ Vô Vọng.|Trở về thì không càn bậy, nên tiếp là Vô Vọng.",
    "有无妄然後可畜，故受之以大畜。|Hữu Vô Vọng nhiên hậu khả súc, cố thụ chi dĩ Đại Súc.|Có Vô Vọng rồi mới chứa được, nên tiếp là Đại Súc.",
    "物畜然後可養，故受之以頤；頤者養也。|Vật súc nhiên hậu khả dưỡng, cố thụ chi dĩ Di; Di giả dưỡng dã.|Chứa rồi mới nuôi được, nên tiếp là Di; Di là nuôi.",
    "不養則不可動，故受之以大過。|Bất dưỡng tắc bất khả động, cố thụ chi dĩ Đại Quá.|Không nuôi thì không động được, nên tiếp là Đại Quá.",
    "物不可以終過，故受之以坎；坎者陷也。|Vật bất khả dĩ chung quá, cố thụ chi dĩ Khảm; Khảm giả hãm dã.|Không thể quá mãi, nên tiếp là Khảm; Khảm là sa hãm.",
    "陷必有所麗，故受之以離；離者麗也。|Hãm tất hữu sở lệ, cố thụ chi dĩ Ly; Ly giả lệ dã.|Sa hãm ắt có chỗ bám, nên tiếp là Ly; Ly là bám vào. Hết phần Thượng kinh.",
    "有天地然後有萬物，有萬物然後有男女，有男女然後有夫婦，有夫婦然後有父子，有父子然後有君臣，有君臣然後有上下，有上下然後禮儀有所錯。|Hữu thiên địa nhiên hậu hữu vạn vật, hữu vạn vật nhiên hậu hữu nam nữ, hữu nam nữ nhiên hậu hữu phu phụ, hữu phu phụ nhiên hậu hữu phụ tử, hữu phụ tử nhiên hậu hữu quân thần, hữu quân thần nhiên hậu hữu thượng hạ, hữu thượng hạ nhiên hậu lễ nghi hữu sở thố.|Có trời đất mới có muôn vật, rồi có nam nữ, vợ chồng, cha con, vua tôi, trên dưới, sau đó lễ nghĩa mới có chỗ đặt. Hạ kinh vì thế mở đầu bằng Hàm, quẻ cảm ứng giữa nam và nữ.",
    "夫婦之道，不可以不久也，故受之以恆；恆者久也。|Phu phụ chi đạo, bất khả dĩ bất cửu dã, cố thụ chi dĩ Hằng; Hằng giả cửu dã.|Đạo vợ chồng phải lâu bền, nên tiếp là Hằng; Hằng là lâu.",
    "物不可以久居其所，故受之以遯；遯者退也。|Vật bất khả dĩ cửu cư kỳ sở, cố thụ chi dĩ Độn; Độn giả thoái dã.|Không thể ở mãi một chỗ, nên tiếp là Độn; Độn là lui.",
    "物不可終遯，故受之以大壯。|Vật bất khả chung độn, cố thụ chi dĩ Đại Tráng.|Không thể lui mãi, nên tiếp là Đại Tráng.",
    "物不可以終壯，故受之以晉；晉者進也。|Vật bất khả dĩ chung tráng, cố thụ chi dĩ Tấn; Tấn giả tiến dã.|Không thể mạnh mãi, nên tiếp là Tấn; Tấn là tiến.",
    "進必有所傷，故受之以明夷；夷者傷也。|Tiến tất hữu sở thương, cố thụ chi dĩ Minh Di; Di giả thương dã.|Tiến ắt có chỗ tổn thương, nên tiếp là Minh Di; Di là thương tổn.",
    "傷於外者，必反其家，故受之以家人。|Thương ư ngoại giả, tất phản kỳ gia, cố thụ chi dĩ Gia Nhân.|Bị thương ở ngoài ắt quay về nhà, nên tiếp là Gia Nhân.",
    "家道窮必乖，故受之以睽；睽者乖也。|Gia đạo cùng tất quai, cố thụ chi dĩ Khuê; Khuê giả quai dã.|Đạo nhà đến cùng ắt trái nhau, nên tiếp là Khuê; Khuê là trái lìa.",
    "乖必有難，故受之以蹇；蹇者難也。|Quai tất hữu nạn, cố thụ chi dĩ Kiển; Kiển giả nạn dã.|Trái nhau ắt có nạn, nên tiếp là Kiển; Kiển là gian nan.",
    "物不可終難，故受之以解；解者緩也。|Vật bất khả chung nạn, cố thụ chi dĩ Giải; Giải giả hoãn dã.|Không thể gặp nạn mãi, nên tiếp là Giải; Giải là thư ra.",
    "緩必有所失，故受之以損。|Hoãn tất hữu sở thất, cố thụ chi dĩ Tổn.|Thư thả ắt có chỗ mất, nên tiếp là Tổn.",
    "損而不已，必益，故受之以益。|Tổn nhi bất dĩ, tất ích, cố thụ chi dĩ Ích.|Bớt mãi không thôi ắt được thêm, nên tiếp là Ích.",
    "益而不已，必決，故受之以夬；夬者決也。|Ích nhi bất dĩ, tất quyết, cố thụ chi dĩ Quải; Quải giả quyết dã.|Thêm mãi không thôi ắt vỡ bờ, nên tiếp là Quải; Quải là quyết đoán, vỡ ra.",
    "決必有所遇，故受之以姤；姤者遇也。|Quyết tất hữu sở ngộ, cố thụ chi dĩ Cấu; Cấu giả ngộ dã.|Vỡ ra ắt có chỗ gặp, nên tiếp là Cấu; Cấu là gặp.",
    "物相遇而后聚，故受之以萃；萃者聚也。|Vật tương ngộ nhi hậu tụ, cố thụ chi dĩ Tụy; Tụy giả tụ dã.|Gặp nhau rồi tụ lại, nên tiếp là Tụy; Tụy là tụ.",
    "聚而上者，謂之升，故受之以升。|Tụ nhi thượng giả, vị chi thăng, cố thụ chi dĩ Thăng.|Tụ lại mà đi lên gọi là thăng, nên tiếp là Thăng.",
    "升而不已，必困，故受之以困。|Thăng nhi bất dĩ, tất khốn, cố thụ chi dĩ Khốn.|Lên mãi không thôi ắt khốn, nên tiếp là Khốn.",
    "困乎上者，必反下，故受之以井。|Khốn hồ thượng giả, tất phản hạ, cố thụ chi dĩ Tỉnh.|Khốn ở trên ắt quay xuống dưới, nên tiếp là Tỉnh (giếng).",
    "井道不可不革，故受之以革。|Tỉnh đạo bất khả bất cách, cố thụ chi dĩ Cách.|Giếng phải được thay sửa, nên tiếp là Cách.",
    "革物者莫若鼎，故受之以鼎。|Cách vật giả mạc nhược đỉnh, cố thụ chi dĩ Đỉnh.|Đổi được vật không gì bằng cái vạc, nên tiếp là Đỉnh.",
    "主器者莫若長子，故受之以震；震者動也。|Chủ khí giả mạc nhược trưởng tử, cố thụ chi dĩ Chấn; Chấn giả động dã.|Giữ đồ thờ không ai bằng con trưởng, nên tiếp là Chấn; Chấn là động.",
    "物不可以終動，止之，故受之以艮；艮者止也。|Vật bất khả dĩ chung động, chỉ chi, cố thụ chi dĩ Cấn; Cấn giả chỉ dã.|Không thể động mãi, phải dừng lại, nên tiếp là Cấn; Cấn là dừng.",
    "物不可以終止，故受之以漸；漸者進也。|Vật bất khả dĩ chung chỉ, cố thụ chi dĩ Tiệm; Tiệm giả tiến dã.|Không thể dừng mãi, nên tiếp là Tiệm; Tiệm là tiến dần.",
    "進必有所歸，故受之以歸妹。|Tiến tất hữu sở quy, cố thụ chi dĩ Quy Muội.|Tiến ắt có chỗ về, nên tiếp là Quy Muội.",
    "得其所歸者必大，故受之以豐；豐者大也。|Đắc kỳ sở quy giả tất đại, cố thụ chi dĩ Phong; Phong giả đại dã.|Được chỗ về ắt lớn, nên tiếp là Phong; Phong là lớn.",
    "窮大者必失其居，故受之以旅。|Cùng đại giả tất thất kỳ cư, cố thụ chi dĩ Lữ.|Lớn đến cùng ắt mất chỗ ở, nên tiếp là Lữ.",
    "旅而無所容，故受之以巽；巽者入也。|Lữ nhi vô sở dung, cố thụ chi dĩ Tốn; Tốn giả nhập dã.|Đi trọ không chỗ dung thân, nên tiếp là Tốn; Tốn là vào.",
    "入而后說之，故受之以兌；兌者說也。|Nhập nhi hậu duyệt chi, cố thụ chi dĩ Đoài; Đoài giả duyệt dã.|Vào được rồi mới vui, nên tiếp là Đoài; Đoài là vui.",
    "說而后散之，故受之以渙；渙者離也。|Duyệt nhi hậu tán chi, cố thụ chi dĩ Hoán; Hoán giả ly dã.|Vui rồi thì tản ra, nên tiếp là Hoán; Hoán là lìa tan.",
    "物不可以終離，故受之以節。|Vật bất khả dĩ chung ly, cố thụ chi dĩ Tiết.|Không thể lìa mãi, nên tiếp là Tiết.",
    "節而信之，故受之以中孚。|Tiết nhi tín chi, cố thụ chi dĩ Trung Phu.|Có tiết độ thì được tin, nên tiếp là Trung Phu.",
    "有其信者，必行之，故受之以小過。|Hữu kỳ tín giả, tất hành chi, cố thụ chi dĩ Tiểu Quá.|Có lòng tin ắt đem ra làm, nên tiếp là Tiểu Quá.",
    "有過物者，必濟，故受之既濟。|Hữu quá vật giả, tất tế, cố thụ chi Ký Tế.|Vượt hơn người ắt làm xong việc, nên tiếp là Ký Tế.",
    "物不可窮也，故受之以未濟；終焉。|Vật bất khả cùng dã, cố thụ chi dĩ Vị Tế; chung yên.|Vật không thể cùng tận, nên tiếp là Vị Tế; Kinh Dịch kết thúc ở đây.",
  ];
  /** Câu Tự quái của quẻ số `so`. */
  function tuQuai(so) {
    const s = TU_QUAI[so - 1];
    if (!s) return null;
    const [han, am, y] = s.split("|");
    return { han, am, y };
  }

  // Tạp quái truyện: mỗi câu tóm ý của hai ba quẻ đi cặp.
  const TAP_QUAI = [
    "1,2,8,7|乾剛坤柔，比樂師憂。|Càn cương Khôn nhu, Tỷ lạc Sư ưu.|Càn cứng, Khôn mềm; Tỷ (gần gũi) thì vui, Sư (việc binh) thì lo.|",
    "19,20|臨、觀之義，或與或求。|Lâm, Quan chi nghĩa, hoặc dữ hoặc cầu.|Nghĩa của Lâm và Quan: một bên ban cho, một bên cầu xin.|",
    "3,4|屯見而不失其居，蒙雜而著。|Truân hiện nhi bất thất kỳ cư, Mông tạp nhi trứ.|Truân là mầm vừa nhú mà không rời chỗ; Mông là còn lẫn lộn rồi dần sáng rõ.|Bản hiệu đính trên cùng trang chép 蒙稚而著: Mông là non trẻ rồi dần rõ.",
    "51,52|震起也，艮止也。|Chấn khởi dã, Cấn chỉ dã.|Chấn là dấy lên, Cấn là dừng lại.|",
    "41,42|損、益，盛衰之始也。|Tổn, Ích, thịnh suy chi thủy dã.|Tổn và Ích là đầu mối của thịnh và suy.|",
    "26,25|大畜時也，无妄災也。|Đại Súc thời dã, Vô Vọng tai dã.|Đại Súc là chứa đúng thời, Vô Vọng là tai họa bất ngờ.|",
    "45,46|萃聚，而升不來也。|Tụy tụ, nhi Thăng bất lai dã.|Tụy là tụ lại, Thăng là đi lên mà không quay về.|",
    "15,16|謙輕，而豫怠也。|Khiêm khinh, nhi Dự đãi dã.|Khiêm là tự coi nhẹ mình, Dự là vui mà dễ lười.|",
    "21,22|噬嗑食也，賁无色也。|Phệ Hạp thực dã, Bí vô sắc dã.|Phệ Hạp là cắn mà ăn, Bí là trang sức mà vốn không màu.|",
    "58,57|兌見，而巽伏也。|Đoài hiện, nhi Tốn phục dã.|Đoài là lộ ra ngoài, Tốn là nép vào trong.|",
    "17,18|隨无故也，蠱則飭也。|Tùy vô cố dã, Cổ tắc sức dã.|Tùy là theo mà bỏ chuyện cũ, Cổ là sửa sang lại.|Bản hiệu đính chép 隨無事: Tùy là không có việc.",
    "23,24|剝爛也，復反也。|Bác lạn dã, Phục phản dã.|Bác là rã mục, Phục là trở lại.|",
    "35,36|晉晝也，明夷誅也。|Tấn trú dã, Minh Di tru dã.|Tấn là ban ngày sáng sủa, Minh Di là ánh sáng bị tổn hại.|",
    "48,47|井通，而困相遇也。|Tỉnh thông, nhi Khốn tương ngộ dã.|Tỉnh là thông suốt, Khốn là gặp chỗ bế tắc.|",
    "31,32|咸速也，恒久也。|Hàm tốc dã, Hằng cửu dã.|Hàm là cảm ứng nhanh, Hằng là lâu bền.|",
    "59,60|渙離也，節止也。|Hoán ly dã, Tiết chỉ dã.|Hoán là tan rời, Tiết là dừng có mức.|",
    "40,39|解緩也，蹇難也。|Giải hoãn dã, Kiển nạn dã.|Giải là thư thả, Kiển là gian nan.|",
    "38,37|睽外也，家人內也。|Khuê ngoại dã, Gia Nhân nội dã.|Khuê là xa cách ra ngoài, Gia Nhân là việc trong nhà.|",
    "12,11|否、泰，反其類也。|Bĩ, Thái, phản kỳ loại dã.|Bĩ và Thái là hai loại ngược nhau.|",
    "34,33|大壯則止，遯則退也。|Đại Tráng tắc chỉ, Độn tắc thoái dã.|Đại Tráng thì nên dừng, Độn thì lui.|",
    "14,13|大有眾也，同人親也。|Đại Hữu chúng dã, Đồng Nhân thân dã.|Đại Hữu là có nhiều, Đồng Nhân là thân với người.|",
    "49,50|革去故也，鼎取新也。|Cách khứ cố dã, Đỉnh thủ tân dã.|Cách là bỏ cũ, Đỉnh là lấy mới.|",
    "62,61|小過過也，中孚信也。|Tiểu Quá quá dã, Trung Phu tín dã.|Tiểu Quá là hơi quá, Trung Phu là lòng tin.|",
    "55,56|豐多故也，親寡旅也。|Phong đa cố dã, thân quả Lữ dã.|Phong là nhiều việc, ít người thân là Lữ.|Bản hiệu đính chép 旅寡親: Lữ là ít người thân.",
    "30,29|離上，而坎下也。|Ly thượng, nhi Khảm hạ dã.|Ly (lửa) bốc lên, Khảm (nước) chảy xuống.|",
    "9,10|小畜寡也，履不處也。|Tiểu Súc quả dã, Lý bất xử dã.|Tiểu Súc là chứa được ít, Lý là đi không dừng một chỗ.|",
    "5,6|需不進也，訟不親也。|Nhu bất tiến dã, Tụng bất thân dã.|Nhu là chờ chưa tiến, Tụng là không thân nhau.|",
    "28,44|大過顛也，姤遇也，柔遇剛也。|Đại Quá điên dã, Cấu ngộ dã, nhu ngộ cương dã.|Đại Quá là nghiêng đổ; Cấu là gặp gỡ, mềm gặp cứng.|",
    "53,27,63|漸女歸待男行也，頤養正也，既濟定也。|Tiệm nữ quy đãi nam hành dã, Di dưỡng chính dã, Ký Tế định dã.|Tiệm là con gái về nhà chồng phải chờ nhà trai đến rước; Di là nuôi theo lẽ chính; Ký Tế là đã yên định.|",
    "54,64|歸妹女之終也，未濟男之窮也。|Quy Muội nữ chi chung dã, Vị Tế nam chi cùng dã.|Quy Muội là chỗ kết thúc của người con gái khi về nhà chồng, Vị Tế là lúc cùng đường của người con trai.|",
    "43|夬決也，剛決柔也。君子道長，小人道消也。|Quải quyết dã, cương quyết nhu dã. Quân tử đạo trưởng, tiểu nhân đạo tiêu dã.|Quải là quyết đoán, cái cứng quyết bỏ cái mềm; đạo quân tử lớn lên, đạo tiểu nhân tiêu đi.|Bản hiệu đính chép 小人道憂.",
  ];
  /** Câu Tạp quái có nói tới quẻ số `so`. */
  function tapQuai(so) {
    const s = TAP_QUAI.find((x) => x.split("|")[0].split(",").map(Number).includes(so));
    if (!s) return null;
    const [que, han, am, y, diBan] = s.split("|");
    return { que: que.split(",").map(Number), han, am, y, diBan };
  }

  // Thuyết quái truyện: bàn về tám quẻ đơn (tính, phương hướng, vật tượng), 11 chương.
  const THUYET_QUAI = [
    "1|昔者，聖人之作《易》也，幽贊於神明而生蓍。參天兩地而倚數，觀變於陰陽而立卦；發揮於剛柔而生爻；和順於道德而理於義；窮理盡性以至於命。|Tích giả, thánh nhân chi tác Dịch dã, u tán ư thần minh nhi sinh thi. Tham thiên lưỡng địa nhi ỷ số, quan biến ư âm dương nhi lập quái; phát huy ư cương nhu nhi sinh hào; hòa thuận ư đạo đức nhi lý ư nghĩa; cùng lý tận tính dĩ chí ư mệnh.|Xưa thánh nhân làm Kinh Dịch, được thần minh ngầm giúp mà dùng cỏ thi để bói. Lấy trời là số lẻ, đất là số chẵn làm gốc của số; xem âm dương biến đổi mà lập quẻ, phát huy cứng mềm mà sinh hào; thuận theo đạo đức, hợp với lẽ phải; xét cùng lẽ, hiểu hết tính mà đạt đến mệnh.",
    "2|昔者，聖人之作《易》也，將以順性命之理。是以立天之道，曰陰與陽；立地之道，曰柔與剛；立人之道，曰仁與義。兼三才而兩之，故易六畫而成卦。分陰分陽，迭用柔剛，故易六位而成章。|Tích giả, thánh nhân chi tác Dịch dã, tương dĩ thuận tính mệnh chi lý. Thị dĩ lập thiên chi đạo, viết âm dữ dương; lập địa chi đạo, viết nhu dữ cương; lập nhân chi đạo, viết nhân dữ nghĩa. Kiêm tam tài nhi lưỡng chi, cố Dịch lục hoạch nhi thành quái. Phân âm phân dương, điệt dụng nhu cương, cố Dịch lục vị nhi thành chương.|Thánh nhân làm Kinh Dịch để thuận theo lẽ tính mệnh. Đạo trời là âm và dương, đạo đất là mềm và cứng, đạo người là nhân và nghĩa. Gộp ba ngôi trời, đất, người, mỗi ngôi gấp đôi, nên quẻ có sáu vạch; chia âm chia dương, dùng xen cứng mềm, nên sáu vị trí thành văn vẻ.",
    "3|天地定位，山澤通氣，雷風相薄，水火不相射。八卦相錯，數往者順，知來者逆。是故易逆數也。|Thiên địa định vị, sơn trạch thông khí, lôi phong tương bạc, thủy hỏa bất tương dịch. Bát quái tương thác, số vãng giả thuận, tri lai giả nghịch. Thị cố Dịch nghịch số dã.|Trời đất định ngôi, núi chằm thông khí, sấm gió xô nhau, nước lửa không chán bỏ nhau: tám quẻ đan xen từng cặp đối nhau (thứ tự Tiên thiên). Đếm việc đã qua là xuôi, biết việc sắp tới là ngược, nên Dịch là phép đếm ngược để biết trước.",
    "4|雷以動之，風以散之，雨以潤之，日以烜之，艮以止之，兌以說之，乾以君之，坤以藏之。|Lôi dĩ động chi, phong dĩ tán chi, vũ dĩ nhuận chi, nhật dĩ huyên chi, Cấn dĩ chỉ chi, Đoài dĩ duyệt chi, Càn dĩ quân chi, Khôn dĩ tàng chi.|Sấm để làm động, gió để làm tan, mưa để làm thấm, mặt trời để làm khô ấm, Cấn để dừng, Đoài để vui, Càn để làm chủ, Khôn để chứa giữ.",
    "5|帝出乎震，齊乎巽，相見乎離，致役乎坤，說言乎兌，戰乎乾，勞乎坎，成言乎艮。|Đế xuất hồ Chấn, tề hồ Tốn, tương kiến hồ Ly, trí dịch hồ Khôn, duyệt ngôn hồ Đoài, chiến hồ Càn, lao hồ Khảm, thành ngôn hồ Cấn.|Chủ tể muôn vật ra ở Chấn, ngay ngắn ở Tốn, gặp nhau ở Ly, nhận việc nuôi dưỡng ở Khôn, vui ở Đoài, giao tranh ở Càn, nghỉ nhọc ở Khảm, thành tựu ở Cấn. Đây là thứ tự Hậu thiên (Văn Vương) của tám quẻ theo phương hướng và bốn mùa.",
    "5|萬物出乎震，震，東方也。|Vạn vật xuất hồ Chấn, Chấn, đông phương dã.|Muôn vật ra ở Chấn; Chấn là phương đông.",
    "5|齊乎巽，巽，東南也，齊也者，言萬物之潔齊也。|Tề hồ Tốn, Tốn, đông nam dã, tề dã giả, ngôn vạn vật chi khiết tề dã.|Ngay ngắn ở Tốn; Tốn là đông nam; ngay ngắn là nói muôn vật sạch sẽ, chỉnh tề.",
    "5|離也者，明也，萬物皆相見，南方之卦也。聖人南面而聽天下，嚮明而治，蓋取諸此也。|Ly dã giả, minh dã, vạn vật giai tương kiến, nam phương chi quái dã. Thánh nhân nam diện nhi thính thiên hạ, hướng minh nhi trị, cái thủ chư thử dã.|Ly là sáng, muôn vật đều thấy nhau, là quẻ phương nam. Thánh nhân quay mặt về nam mà nghe việc thiên hạ, hướng về chỗ sáng mà trị, là lấy ý ở quẻ này.",
    "5|坤也者，地也，萬物皆致養焉，故曰致役乎坤。|Khôn dã giả, địa dã, vạn vật giai trí dưỡng yên, cố viết trí dịch hồ Khôn.|Khôn là đất, muôn vật đều được nuôi ở đó, nên nói nhận việc ở Khôn.",
    "5|兌，正秋也。萬物之所說也。故曰說；言乎兌。|Đoài, chính thu dã. Vạn vật chi sở duyệt dã. Cố viết duyệt; ngôn hồ Đoài.|Đoài là giữa mùa thu, lúc muôn vật vui (được mùa), nên nói vui ở Đoài.",
    "5|戰乎乾，乾，西北之卦也。言陰陽相薄也。|Chiến hồ Càn, Càn, tây bắc chi quái dã. Ngôn âm dương tương bạc dã.|Giao tranh ở Càn; Càn là quẻ tây bắc, nói âm dương xô xát nhau.",
    "5|坎者，水也，正北方之卦也，勞卦也，萬物之所歸也，故曰勞乎坎。|Khảm giả, thủy dã, chính bắc phương chi quái dã, lao quái dã, vạn vật chi sở quy dã, cố viết lao hồ Khảm.|Khảm là nước, quẻ chính bắc, là quẻ nhọc mệt, chỗ muôn vật trở về nghỉ, nên nói nhọc ở Khảm.",
    "5|艮，東北之卦也，萬物之所成，終而所成始也，故曰成言乎艮。|Cấn, đông bắc chi quái dã, vạn vật chi sở thành, chung nhi sở thành thủy dã, cố viết thành ngôn hồ Cấn.|Cấn là quẻ đông bắc, nơi muôn vật làm xong việc cũ và bắt đầu việc mới, nên nói thành tựu ở Cấn.",
    "6|神也者。妙萬物而為言者也。|Thần dã giả. Diệu vạn vật nhi vi ngôn giả dã.|Thần là nói cái diệu dụng làm nên muôn vật.",
    "6|動萬物者，莫疾乎雷。|Động vạn vật giả, mạc tật hồ lôi.|Làm động muôn vật không gì nhanh bằng sấm.",
    "6|橈萬物者，莫疾乎風。|Nạo vạn vật giả, mạc tật hồ phong.|Lay muôn vật không gì nhanh bằng gió.",
    "6|燥萬物者，莫熯乎火。|Táo vạn vật giả, mạc hán hồ hỏa.|Làm khô muôn vật không gì hơn lửa.",
    "6|說萬物者，莫說乎澤。|Duyệt vạn vật giả, mạc duyệt hồ trạch.|Làm muôn vật vui không gì bằng chằm nước.",
    "6|潤萬物者，莫潤乎水。|Nhuận vạn vật giả, mạc nhuận hồ thủy.|Làm muôn vật thấm không gì bằng nước.",
    "6|終萬物、始萬物者，莫盛乎艮。|Chung vạn vật, thủy vạn vật giả, mạc thịnh hồ Cấn.|Kết thúc và khởi đầu muôn vật không gì thịnh bằng Cấn.",
    "6|故水火相逮，雷風不相悖，山澤通氣，然後能變化，既成萬物也。|Cố thủy hỏa tương đãi, lôi phong bất tương bội, sơn trạch thông khí, nhiên hậu năng biến hóa, ký thành vạn vật dã.|Cho nên nước lửa cùng tới nhau, sấm gió không trái nhau, núi chằm thông khí, rồi mới biến hóa và làm nên muôn vật.",
    "7|乾，健也。坤，順也。震，動也。巽，入也。坎，陷也。離，麗也。艮，止也。兌，說也。|Càn, kiện dã. Khôn, thuận dã. Chấn, động dã. Tốn, nhập dã. Khảm, hãm dã. Ly, lệ dã. Cấn, chỉ dã. Đoài, duyệt dã.|Tính của tám quẻ: Càn mạnh, Khôn thuận, Chấn động, Tốn vào, Khảm hãm, Ly bám, Cấn dừng, Đoài vui.",
    "8|乾為馬，坤為牛，震為龍，巽為雞，坎為豕，離為雉，艮為狗，兌為羊。|Càn vi mã, Khôn vi ngưu, Chấn vi long, Tốn vi kê, Khảm vi thỉ, Ly vi trĩ, Cấn vi cẩu, Đoài vi dương.|Tám quẻ ứng với vật: Càn ngựa, Khôn trâu bò, Chấn rồng, Tốn gà, Khảm lợn, Ly chim trĩ, Cấn chó, Đoài dê.",
    "9|乾為首，坤為腹，震為足，巽為股，坎為耳，離為目，艮為手，兌為口。|Càn vi thủ, Khôn vi phúc, Chấn vi túc, Tốn vi cổ, Khảm vi nhĩ, Ly vi mục, Cấn vi thủ, Đoài vi khẩu.|Tám quẻ ứng với thân người: Càn đầu, Khôn bụng, Chấn chân, Tốn đùi, Khảm tai, Ly mắt, Cấn tay, Đoài miệng.",
    "10|乾，天也，故稱乎父；坤，地也，故稱乎母；|Càn, thiên dã, cố xưng hồ phụ; Khôn, địa dã, cố xưng hồ mẫu;|Càn là trời nên gọi là cha; Khôn là đất nên gọi là mẹ.",
    "10|震一索而得男，故謂之長男；巽一索而得女，故謂之長女；|Chấn nhất sách nhi đắc nam, cố vị chi trưởng nam; Tốn nhất sách nhi đắc nữ, cố vị chi trưởng nữ;|Lần cầu thứ nhất được con trai là Chấn, gọi là trai trưởng; được con gái là Tốn, gọi là gái trưởng (hào khác loại ở dưới cùng).",
    "10|坎再索而得男，故謂之中男；離再索而得女，故謂之中女；|Khảm tái sách nhi đắc nam, cố vị chi trung nam; Ly tái sách nhi đắc nữ, cố vị chi trung nữ;|Lần cầu thứ hai được trai là Khảm, gọi là trai giữa; được gái là Ly, gọi là gái giữa (hào khác loại ở giữa).",
    "10|艮三索而得男，故謂之少男；兌三索而得女，故謂之少女。|Cấn tam sách nhi đắc nam, cố vị chi thiếu nam; Đoài tam sách nhi đắc nữ, cố vị chi thiếu nữ.|Lần cầu thứ ba được trai là Cấn, gọi là trai út; được gái là Đoài, gọi là gái út (hào khác loại ở trên cùng).",
    "11|乾為天、為圜、為君、為父、為玉、為金、為寒、為冰、為大赤、為良馬、為老馬、為瘠馬、為駁馬、為木果。|Càn vi thiên, vi viên, vi quân, vi phụ, vi ngọc, vi kim, vi hàn, vi băng, vi đại xích, vi lương mã, vi lão mã, vi tích mã, vi bác mã, vi mộc quả.|Càn là trời, hình tròn, vua, cha, ngọc, kim loại, lạnh, băng, màu đỏ thẫm, ngựa tốt, ngựa già, ngựa gầy, ngựa lang, quả cây.",
    "11|坤為地、為母、為布、為釜、為吝嗇、為均、為子母牛、為大輿、為文、為眾、為柄。|Khôn vi địa, vi mẫu, vi bố, vi phủ, vi lận sắc, vi quân, vi tử mẫu ngưu, vi đại dư, vi văn, vi chúng, vi bính.|Khôn là đất, mẹ, vải, nồi, keo kiệt, đều đặn, bò mẹ bò con, xe lớn, văn vẻ, đông người, cán cầm.",
    "11|其於地也為黑。|Kỳ ư địa dã vi hắc.|Về đất thì là đất đen.",
    "11|震為雷、為龍、為玄黃、為敷、為大涂、為長子、為決躁、為蒼筤竹、為萑葦。|Chấn vi lôi, vi long, vi huyền hoàng, vi phu, vi đại đồ, vi trưởng tử, vi quyết táo, vi thương lang trúc, vi hoàn vĩ.|Chấn là sấm, rồng, sắc đen vàng, bung nở, đường lớn, con trưởng, quả quyết nóng nảy, tre xanh, lau sậy.",
    "11|其於馬也，為善鳴、為馵足，為的顙。|Kỳ ư mã dã, vi thiện minh, vi chú túc, vi đích tảng.|Về ngựa là ngựa hay hí, ngựa chân sau trắng, ngựa có đốm trắng trên trán.",
    "11|其於稼也，為反生。|Kỳ ư giá dã, vi phản sinh.|Về lúa má là cây mọc ngược (mầm đội vỏ lên).",
    "11|其究為健，為蕃鮮。|Kỳ cứu vi kiện, vi phồn tiên.|Đến cùng thì thành mạnh mẽ, tươi tốt.",
    "11|巽為木、為風、為長女、為繩直、為工、為白、為長、為高、為進退、為不果、為臭。|Tốn vi mộc, vi phong, vi trưởng nữ, vi thằng trực, vi công, vi bạch, vi trường, vi cao, vi tiến thoái, vi bất quả, vi xú.|Tốn là cây, gió, gái trưởng, dây mực thẳng, thợ, màu trắng, dài, cao, tiến lui, không quả quyết, mùi.",
    "11|其於人也，為寡髮、為廣顙、為多白眼、為近利市三倍。|Kỳ ư nhân dã, vi quả phát, vi quảng tảng, vi đa bạch nhãn, vi cận lợi thị tam bội.|Về người là người tóc thưa, trán rộng, mắt nhiều lòng trắng, người buôn bán được lời gấp ba.",
    "11|其究為躁卦。|Kỳ cứu vi táo quái.|Đến cùng thì thành quẻ nóng nảy (Chấn).",
    "11|坎為水、為溝瀆、為隱伏、為矯輮、為弓輪。|Khảm vi thủy, vi câu độc, vi ẩn phục, vi kiểu nhu, vi cung luân.|Khảm là nước, ngòi rãnh, ẩn nấp, uốn nắn, cung và bánh xe.",
    "11|其於人也，為加憂、為心病、為耳痛、為血卦、為赤。|Kỳ ư nhân dã, vi gia ưu, vi tâm bệnh, vi nhĩ thống, vi huyết quái, vi xích.|Về người là thêm lo, bệnh ở tim, đau tai, quẻ máu, màu đỏ.",
    "11|其於馬也，為美脊、為亟心、為下首、為薄蹄、為曳。|Kỳ ư mã dã, vi mỹ tích, vi cức tâm, vi hạ thủ, vi bạc đề, vi duệ.|Về ngựa là ngựa sống lưng đẹp, tính gấp, cúi đầu, móng mỏng, kéo lê chân.",
    "11|其於輿也，為多眚、為通、為月、為盜。|Kỳ ư dư dã, vi đa sảnh, vi thông, vi nguyệt, vi đạo.|Về xe là xe hay hỏng; lại là thông suốt, mặt trăng, kẻ trộm.",
    "11|其於木也，為堅多心。|Kỳ ư mộc dã, vi kiên đa tâm.|Về cây là cây cứng, nhiều lõi.",
    "11|離為火、為日、為電、為中女、為甲冑、為戈兵。|Ly vi hỏa, vi nhật, vi điện, vi trung nữ, vi giáp trụ, vi qua binh.|Ly là lửa, mặt trời, chớp, gái giữa, áo giáp mũ trụ, giáo mác.",
    "11|其於人也，為大腹、為乾卦、為鱉、為蟹、為蠃、為蚌、為龜。|Kỳ ư nhân dã, vi đại phúc, vi can quái, vi miết, vi giải, vi lỏa, vi bạng, vi quy.|Về người là bụng to; là quẻ khô; là ba ba, cua, ốc, trai, rùa (vật cứng ngoài mềm trong).",
    "11|其於木也，為科上槁。|Kỳ ư mộc dã, vi khoa thượng cảo.|Về cây là cây rỗng ruột, ngọn khô.",
    "11|艮為山、為徑路、為小石、為門闕、為果蓏、為閽寺、為指、為狗、為鼠、為黔喙之屬。|Cấn vi sơn, vi kính lộ, vi tiểu thạch, vi môn khuyết, vi quả lỏa, vi hôn tự, vi chỉ, vi cẩu, vi thử, vi kiềm uế chi thuộc.|Cấn là núi, đường tắt, đá nhỏ, cổng, quả cây và quả dây, người giữ cửa, ngón tay, chó, chuột, loài chim mỏ đen.",
    "11|其於木也，為堅多節。|Kỳ ư mộc dã, vi kiên đa tiết.|Về cây là cây cứng nhiều mắt.",
    "11|兌為澤、為少女、為巫、為口舌、為毀折、為附決。|Đoài vi trạch, vi thiếu nữ, vi vu, vi khẩu thiệt, vi hủy chiết, vi phụ quyết.|Đoài là chằm, gái út, đồng cốt, miệng lưỡi, gãy đổ, rụng rời.",
    "11|其於地也，為剛鹵，為妾、為羊。|Kỳ ư địa dã, vi cương lỗ, vi thiếp, vi dương.|Về đất là đất cứng mặn; lại là vợ lẽ, con dê.",
  ];
  /** Thuyết quái theo chương: [{ chuong, doan: [{ han, am, y }] }]. */
  function thuyetQuai() {
    const ds = [];
    for (const s of THUYET_QUAI) {
      const [c, han, am, y] = s.split("|");
      const n = Number(c);
      if (!ds[n - 1]) ds[n - 1] = { chuong: n, doan: [] };
      ds[n - 1].doan.push({ han, am, y });
    }
    return ds;
  }

  // Hệ từ truyện (đại truyện bàn chung về Kinh Dịch): thiên thượng rồi thiên hạ, theo chương.
  const HE_TU = [
    "thuong|1|天尊地卑，乾坤定矣。卑高以陳，貴賤位矣。動靜有常，剛柔斷矣。方以類聚，物以羣分，吉凶生矣。在天成象，在地成形，變化見矣。是故剛柔相摩，八卦相荡，鼓之以雷霆，潤之以風雨，日月運行，一寒一暑。乾道成男，坤道成女；乾知大始，坤作成物；乾以易知，坤以簡能；易則易知，簡則易從；易知則有親，易從則有功；有親則可久，有功則可大；可久則賢人之德，可大則賢人之業。易簡，而天下之理得矣。天下之理得，而成位乎其中矣。|Thiên tôn địa ti, Càn Khôn định hĩ. Ti cao dĩ trần, quý tiện vị hĩ. Động tĩnh hữu thường, cương nhu đoán hĩ. Phương dĩ loại tụ, vật dĩ quần phân, cát hung sinh hĩ. Tại thiên thành tượng, tại địa thành hình, biến hóa hiện hĩ. Thị cố cương nhu tương ma, bát quái tương đãng, cổ chi dĩ lôi đình, nhuận chi dĩ phong vũ, nhật nguyệt vận hành, nhất hàn nhất thử. Càn đạo thành nam, Khôn đạo thành nữ; Càn tri đại thủy, Khôn tác thành vật; Càn dĩ dị tri, Khôn dĩ giản năng; dị tắc dị tri, giản tắc dị tòng; dị tri tắc hữu thân, dị tòng tắc hữu công; hữu thân tắc khả cửu, hữu công tắc khả đại; khả cửu tắc hiền nhân chi đức, khả đại tắc hiền nhân chi nghiệp. Dị giản, nhi thiên hạ chi lý đắc hĩ. Thiên hạ chi lý đắc, nhi thành vị hồ kỳ trung hĩ.|Trời cao đất thấp, Càn Khôn định ngôi; cao thấp bày ra thì sang hèn có chỗ; động tĩnh có thường thì cứng mềm rõ ràng; muôn loài tụ theo loại, chia theo bầy mà sinh lành dữ; trên trời thành tượng, dưới đất thành hình, biến hóa hiện ra. Cứng mềm cọ xát, tám quẻ xô đẩy, sấm sét làm động, gió mưa làm thấm, mặt trời mặt trăng đi lại, một lạnh một nóng. Đạo Càn thành nam, đạo Khôn thành nữ; Càn biết lúc khởi đầu lớn, Khôn làm nên vật. Càn dễ nên dễ biết, Khôn giản nên dễ theo; dễ biết thì có người thân, dễ theo thì có công; có thân thì lâu, có công thì lớn: lâu là đức, lớn là nghiệp của người hiền. Dễ và giản mà được lẽ của thiên hạ, rồi đứng được ở giữa.",
    "thuong|2|聖人設卦觀象，繫辭焉而明吉凶；剛柔相推而生變化。是故吉凶者，失得之象也。悔吝者，憂虞之象也。變化者，進退之象也。剛柔者，晝夜之象也。六爻之動，三極之道也。是故君子所居而安者，易之序也。所樂而玩者，爻之辭也。是故君子居則觀其象而玩其辭，動則觀其變而玩其占；是以自天祐之，吉无不利。|Thánh nhân thiết quái quan tượng, hệ từ yên nhi minh cát hung; cương nhu tương thôi nhi sinh biến hóa. Thị cố cát hung giả, thất đắc chi tượng dã. Hối lận giả, ưu ngu chi tượng dã. Biến hóa giả, tiến thoái chi tượng dã. Cương nhu giả, trú dạ chi tượng dã. Lục hào chi động, tam cực chi đạo dã. Thị cố quân tử sở cư nhi an giả, Dịch chi tự dã. Sở lạc nhi ngoạn giả, hào chi từ dã. Thị cố quân tử cư tắc quan kỳ tượng nhi ngoạn kỳ từ, động tắc quan kỳ biến nhi ngoạn kỳ chiêm; thị dĩ tự thiên hựu chi, cát vô bất lợi.|Thánh nhân đặt quẻ, xem tượng, buộc lời vào để rõ lành dữ; cứng mềm đẩy nhau mà sinh biến hóa. Lành dữ là tượng của mất được; hối lận là tượng của lo nghĩ; biến hóa là tượng của tiến lui; cứng mềm là tượng của ngày đêm; sáu hào động là đạo của ba ngôi trời, đất, người. Người quân tử ở yên theo thứ tự của Dịch, vui ngẫm lời hào; khi ở thì xem tượng ngẫm lời, khi động thì xem biến ngẫm lời bói, nên được trời giúp, lành mà không gì không lợi.",
    "thuong|3|彖者，言乎象者也。爻者，言乎變者也。吉凶者，言乎其失得也。悔吝者，言乎其小疵也。无咎者，善補過也。是故列貴賤者存乎位，齊小大者存乎卦，辯吉凶者存乎辭，憂悔吝者存乎介，震无咎者存乎悔。是故卦有小大，辭有險易，辭也者，各指其所之。|Thoán giả, ngôn hồ tượng giả dã. Hào giả, ngôn hồ biến giả dã. Cát hung giả, ngôn hồ kỳ thất đắc dã. Hối lận giả, ngôn hồ kỳ tiểu tỳ dã. Vô cữu giả, thiện bổ quá dã. Thị cố liệt quý tiện giả tồn hồ vị, tề tiểu đại giả tồn hồ quái, biện cát hung giả tồn hồ từ, ưu hối lận giả tồn hồ giới, chấn vô cữu giả tồn hồ hối. Thị cố quái hữu tiểu đại, từ hữu hiểm dị, từ dã giả, các chỉ kỳ sở chi.|Lời Thoán nói về tượng cả quẻ, lời hào nói về chỗ biến; lành dữ nói về mất được, hối lận nói về lỗi nhỏ, không lỗi là khéo sửa lỗi. Sang hèn xem ở vị trí, lớn nhỏ xem ở quẻ, lành dữ xem ở lời, lo hối lận ở chỗ chớm, muốn không lỗi ở chỗ biết hối. Quẻ có lớn nhỏ, lời có hiểm dễ, mỗi lời chỉ chỗ nên đi.",
    "thuong|4|易與天地準，故能彌綸天地之道。仰以觀於天文，俯以察於地理，是故知幽明之故。原始反終，故知死生之說。精氣為物，遊魂為變，是故知鬼神之情狀。與天地相似，故不違；知周乎萬物，而道濟天下，故不過；旁行而不流，樂天知命，故不憂；安土敦乎仁，故能愛；範圍天地之化而不過，曲成萬物而不遺，通乎晝夜之道而知，故神无方而易无體。|Dịch dữ thiên địa chuẩn, cố năng di luân thiên địa chi đạo. Ngưỡng dĩ quan ư thiên văn, phủ dĩ sát ư địa lý, thị cố tri u minh chi cố. Nguyên thủy phản chung, cố tri tử sinh chi thuyết. Tinh khí vi vật, du hồn vi biến, thị cố tri quỷ thần chi tình trạng. Dữ thiên địa tương tự, cố bất vi; tri chu hồ vạn vật, nhi đạo tế thiên hạ, cố bất quá; bàng hành nhi bất lưu, lạc thiên tri mệnh, cố bất ưu; an thổ đôn hồ nhân, cố năng ái; phạm vi thiên địa chi hóa nhi bất quá, khúc thành vạn vật nhi bất di, thông hồ trú dạ chi đạo nhi tri, cố thần vô phương nhi Dịch vô thể.|Dịch lấy trời đất làm chuẩn nên bao trùm được đạo trời đất: ngửa xem văn trời, cúi xét lý đất mà biết lẽ tối sáng; xét đầu cuối mà hiểu lẽ sống chết; khí tinh thành vật, hồn đi thành biến mà biết tình trạng quỷ thần. Giống trời đất nên không trái; biết khắp muôn vật, đạo giúp thiên hạ nên không lỗi; đi khắp mà không trôi dạt, vui đạo trời biết mệnh nên không lo; yên đất mình, dày lòng nhân nên biết thương. Bao quát biến hóa trời đất không sai, làm nên muôn vật không sót, thông đạo ngày đêm mà biết, nên thần không phương nào bó, Dịch không hình nào giữ.",
    "thuong|5|一陰一陽之謂道：繼之者善也，成之者性也；仁者見之謂之仁，知者見之謂之知；百姓日用而不知，故君子之道鮮矣。顯諸仁，藏諸用，鼓萬物而不與聖人同憂，盛德大業至矣哉！富有之謂大業，日新之謂盛德，生生之謂易，成象之謂乾，效法之謂坤，極數知來之謂占，通變之謂事，陰陽不測之謂神。|Nhất âm nhất dương chi vị đạo: kế chi giả thiện dã, thành chi giả tính dã; nhân giả kiến chi vị chi nhân, trí giả kiến chi vị chi trí; bách tính nhật dụng nhi bất tri, cố quân tử chi đạo tiển hĩ. Hiển chư nhân, tàng chư dụng, cổ vạn vật nhi bất dữ thánh nhân đồng ưu, thịnh đức đại nghiệp chí hĩ tai! Phú hữu chi vị đại nghiệp, nhật tân chi vị thịnh đức, sinh sinh chi vị Dịch, thành tượng chi vị Càn, hiệu pháp chi vị Khôn, cực số tri lai chi vị chiêm, thông biến chi vị sự, âm dương bất trắc chi vị thần.|Một âm một dương gọi là đạo; nối theo nó là thiện, làm nên nó là tính. Người nhân thấy gọi là nhân, người trí thấy gọi là trí, dân dùng hằng ngày mà không biết, nên người hiểu được đạo quân tử thì ít. Đạo hiện ra ở lòng nhân, ẩn trong chỗ dùng, làm động muôn vật mà không lo như thánh nhân: đức thịnh nghiệp lớn đến cùng. Giàu có là nghiệp lớn, mỗi ngày mới là đức thịnh, sinh mãi là Dịch, thành tượng là Càn, noi theo là Khôn, xét cùng số để biết tương lai là bói, thông chỗ biến là việc, âm dương không lường được là thần.",
    "thuong|6|夫易，廣矣！大矣！以言乎遠則不禦，以言乎邇則靜而正，以言乎天地之間則備矣！夫乾，其靜也專，其動也直，是以大生焉。夫坤，其靜也翕，其動也闢，是以廣生焉。廣大配天地，變通配四時，陰陽之義配日月，易簡之善配至德。|Phù Dịch, quảng hĩ! Đại hĩ! Dĩ ngôn hồ viễn tắc bất ngự, dĩ ngôn hồ nhĩ tắc tĩnh nhi chính, dĩ ngôn hồ thiên địa chi gian tắc bị hĩ! Phù Càn, kỳ tĩnh dã chuyên, kỳ động dã trực, thị dĩ đại sinh yên. Phù Khôn, kỳ tĩnh dã hấp, kỳ động dã tịch, thị dĩ quảng sinh yên. Quảng đại phối thiên địa, biến thông phối tứ thời, âm dương chi nghĩa phối nhật nguyệt, dị giản chi thiện phối chí đức.|Dịch rộng lớn: nói xa thì không gì ngăn, nói gần thì yên mà đúng, nói khoảng trời đất thì đủ cả. Càn tĩnh thì chuyên nhất, động thì thẳng nên sinh cái lớn; Khôn tĩnh thì khép, động thì mở nên sinh cái rộng. Rộng lớn sánh trời đất, biến thông sánh bốn mùa, nghĩa âm dương sánh mặt trời mặt trăng, cái hay của dễ và giản sánh đức cao nhất.",
    "thuong|7|子曰：「易其至矣乎！夫易，聖人所以崇德而廣業也，知崇禮卑，崇效天，卑法地。天地設位，而易行乎其中矣。成性存存，道義之門。」|Tử viết: \"Dịch kỳ chí hĩ hồ! Phù Dịch, thánh nhân sở dĩ sùng đức nhi quảng nghiệp dã, trí sùng lễ ti, sùng hiệu thiên, ti pháp địa. Thiên địa thiết vị, nhi Dịch hành hồ kỳ trung hĩ. Thành tính tồn tồn, đạo nghĩa chi môn.\"|Khổng Tử nói: Dịch là tột bậc. Thánh nhân dùng Dịch để nâng đức, mở rộng nghiệp; trí thì cao như trời, lễ thì khiêm như đất. Trời đất đặt ngôi, Dịch vận hành ở giữa; giữ gìn cái tính đã thành là cửa của đạo nghĩa.",
    "thuong|8|聖人有以見天下之賾，而擬諸其形容，象其物宜，是故謂之象。聖人有以見天下之動，而觀其會通，以行其典禮，繫辭焉以斷其吉凶，是故謂之爻。言天下之至賾而不可惡也，言天下之至動而不可亂也。擬之而後言，議之而後動，擬議以成其變化。|Thánh nhân hữu dĩ kiến thiên hạ chi trách, nhi nghĩ chư kỳ hình dung, tượng kỳ vật nghi, thị cố vị chi tượng. Thánh nhân hữu dĩ kiến thiên hạ chi động, nhi quan kỳ hội thông, dĩ hành kỳ điển lễ, hệ từ yên dĩ đoán kỳ cát hung, thị cố vị chi hào. Ngôn thiên hạ chi chí trách nhi bất khả ố dã, ngôn thiên hạ chi chí động nhi bất khả loạn dã. Nghĩ chi nhi hậu ngôn, nghị chi nhi hậu động, nghĩ nghị dĩ thành kỳ biến hóa.|Thánh nhân thấy chỗ sâu kín của thiên hạ, phỏng theo hình dáng, làm tượng cho hợp vật nên gọi là tượng; thấy chỗ động của thiên hạ, xem chỗ gặp gỡ thông suốt để làm theo phép tắc, buộc lời để đoán lành dữ nên gọi là hào. Nói chỗ sâu kín nhất mà không đáng chán, nói chỗ động nhất mà không rối. Phỏng rồi mới nói, bàn rồi mới làm, nhờ vậy thành biến hóa.",
    "thuong|8|「鳴鶴在陰，其子和之。我有好爵，吾與爾靡之。」子曰：「君子居其室，出其言善，則千里之外應之，況其邇者乎！居其室，出其言不善，則千里之外違之，況其邇者乎！言出乎身加乎民；行發乎邇見乎遠。言行，君子之樞機；樞機之發，榮辱之主也。言行，君子之所以動天地也，可不慎乎！」「同人，先號咷而後笑。」子曰：「君子之道，或出或處，或默或語。二人同心，其利斷金。同心之言，其臭如蘭。」|\"Minh hạc tại âm, kỳ tử họa chi. Ngã hữu hảo tước, ngô dữ nhĩ mi chi.\" Tử viết: \"Quân tử cư kỳ thất, xuất kỳ ngôn thiện, tắc thiên lý chi ngoại ứng chi, huống kỳ nhĩ giả hồ! Cư kỳ thất, xuất kỳ ngôn bất thiện, tắc thiên lý chi ngoại vi chi, huống kỳ nhĩ giả hồ! Ngôn xuất hồ thân gia hồ dân; hành phát hồ nhĩ hiện hồ viễn. Ngôn hành, quân tử chi xu cơ; xu cơ chi phát, vinh nhục chi chủ dã. Ngôn hành, quân tử chi sở dĩ động thiên địa dã, khả bất thận hồ!\" \"Đồng Nhân, tiên hào đào nhi hậu tiếu.\" Tử viết: \"Quân tử chi đạo, hoặc xuất hoặc xử, hoặc mặc hoặc ngữ. Nhị nhân đồng tâm, kỳ lợi đoạn kim. Đồng tâm chi ngôn, kỳ xú như lan.\"|Bàn hào 2 quẻ Trung Phu (hạc kêu trong bóng râm, con họa theo): người quân tử ở trong nhà nói lời hay thì nghìn dặm hưởng ứng, nói lời dở thì nghìn dặm trái lại, huống gần. Lời nói việc làm là then chốt của người quân tử, quyết định vinh nhục, làm động trời đất, nên phải thận trọng. Bàn hào 5 quẻ Đồng Nhân (trước kêu khóc sau cười): đạo quân tử khi ra làm, khi ở ẩn, khi lặng, khi nói; hai người đồng lòng sắc như cắt vàng, lời đồng lòng thơm như hoa lan.",
    "thuong|8|「初六，藉用白茅，无咎。」子曰：「苟錯諸地而可矣。藉之用茅，何咎之有！慎之至也。夫茅之為物薄而用可重也，慎斯術也以往，其无所失矣。」|\"Sơ lục, tạ dụng bạch mao, vô cữu.\" Tử viết: \"Cẩu thố chư địa nhi khả hĩ. Tạ chi dụng mao, hà cữu chi hữu! Thận chi chí dã. Phù mao chi vi vật bạc nhi dụng khả trọng dã, thận tư thuật dã dĩ vãng, kỳ vô sở thất hĩ.\"|Bàn hào đầu quẻ Đại Quá (lót cỏ tranh trắng): đặt đồ xuống đất cũng được, lại lót cỏ tranh thì lỗi gì; đó là cẩn thận đến cùng. Cỏ tranh là vật mọn mà dùng thì quý; giữ cách cẩn thận ấy mà đi thì không mất gì.",
    "thuong|8|「勞謙，君子有終，吉。」子曰：「勞而不伐，有功而不德，厚之至也；語以其功下人者也。德言盛，禮言恭；謙也者，致恭以存其位者也。」|\"Lao khiêm, quân tử hữu chung, cát.\" Tử viết: \"Lao nhi bất phạt, hữu công nhi bất đức, hậu chi chí dã; ngữ dĩ kỳ công hạ nhân giả dã. Đức ngôn thịnh, lễ ngôn cung; khiêm dã giả, trí cung dĩ tồn kỳ vị giả dã.\"|Bàn hào 3 quẻ Khiêm (khó nhọc mà khiêm): nhọc mà không khoe, có công mà không kể ơn là rất dày dặn, tức có công mà vẫn chịu dưới người. Đức nói ở chỗ thịnh, lễ nói ở chỗ cung kính; khiêm là hết mực cung kính để giữ được ngôi vị.",
    "thuong|8|「亢龍有悔。」子曰：「貴而无位，高而无民，賢人在下位而无輔，是以動而有悔也。」|\"Kháng long hữu hối.\" Tử viết: \"Quý nhi vô vị, cao nhi vô dân, hiền nhân tại hạ vị nhi vô phụ, thị dĩ động nhi hữu hối dã.\"|Bàn hào trên cùng quẻ Càn (rồng lên quá cao có hối): sang mà không có ngôi, cao mà không có dân, người hiền ở dưới không giúp, nên động thì hối.",
    "thuong|8|「不出戶庭，无咎。」子曰：「亂之所生也，則言語以為階。君不密則失臣，臣不密則失身，幾事不密則害成；是以君子慎密而不出也。」|\"Bất xuất hộ đình, vô cữu.\" Tử viết: \"Loạn chi sở sinh dã, tắc ngôn ngữ dĩ vi giai. Quân bất mật tắc thất thần, thần bất mật tắc thất thân, cơ sự bất mật tắc hại thành; thị dĩ quân tử thận mật nhi bất xuất dã.\"|Bàn hào đầu quẻ Tiết (không ra khỏi sân nhà): loạn sinh ra từ lời nói. Vua không kín thì mất bề tôi, bề tôi không kín thì mất thân, việc cơ mật không kín thì hỏng việc; nên quân tử giữ kín, không nói ra.",
    "thuong|8|子曰：「作易者，其知盜乎！易曰：『負且乘，致寇至。』負也者，小人之事也。乘也者，君子之器也。小人而乘君子之器，盜思奪之矣。上慢下暴，盜思伐之矣。慢藏誨盜，冶容誨淫。易曰：『負且乘，致寇至。』盜之招也。」|Tử viết: \"Tác Dịch giả, kỳ tri đạo hồ! Dịch viết: 'Phụ thả thừa, trí khấu chí.' Phụ dã giả, tiểu nhân chi sự dã. Thừa dã giả, quân tử chi khí dã. Tiểu nhân nhi thừa quân tử chi khí, đạo tư đoạt chi hĩ. Thượng mạn hạ bạo, đạo tư phạt chi hĩ. Mạn tàng hối đạo, dã dung hối dâm. Dịch viết: 'Phụ thả thừa, trí khấu chí.' Đạo chi chiêu dã.\"|Bàn hào 3 quẻ Giải (vừa gánh vừa ngồi xe, rước giặc tới): gánh vác là việc của kẻ tiểu nhân, xe là đồ của người quân tử; kẻ tiểu nhân ngồi xe của quân tử thì trộm muốn cướp. Trên kiêu dưới bạo thì giặc muốn đánh; cất của cẩu thả là dạy trộm, trang điểm lẳng lơ là dạy dâm; tự mình rước giặc.",
    "thuong|9|天一地二，天三地四，天五地六，天七地八，天九地十。天數五，地數五，五位相得而各有合。天數二十有五，地數三十，凡天地之數，五十有五，此所以成變化，而行鬼神也。大衍之數五十，其用四十有九，分而為二以象兩，掛一以象三，揲之以四以象四時，歸奇於扐以象閏，五歲再閏，故再扐而後掛。|Thiên nhất địa nhị, thiên tam địa tứ, thiên ngũ địa lục, thiên thất địa bát, thiên cửu địa thập. Thiên số ngũ, địa số ngũ, ngũ vị tương đắc nhi các hữu hợp. Thiên số nhị thập hữu ngũ, địa số tam thập, phàm thiên địa chi số, ngũ thập hữu ngũ, thử sở dĩ thành biến hóa, nhi hành quỷ thần dã. Đại diễn chi số ngũ thập, kỳ dụng tứ thập hữu cửu, phân nhi vi nhị dĩ tượng lưỡng, quải nhất dĩ tượng tam, thiệt chi dĩ tứ dĩ tượng tứ thời, quy cơ ư lặc dĩ tượng nhuận, ngũ tuế tái nhuận, cố tái lặc nhi hậu quải.|Số trời là số lẻ 1, 3, 5, 7, 9 (cộng 25), số đất là số chẵn 2, 4, 6, 8, 10 (cộng 30), tổng 55, từ đó thành biến hóa. Phép bói cỏ thi: số Đại diễn 50, dùng 49 cọng; chia hai tượng trời đất, gác một cọng tượng ba ngôi, đếm từng bốn tượng bốn mùa, số lẻ kẹp vào ngón tay tượng tháng nhuận; năm năm hai lần nhuận nên kẹp hai lần rồi mới gác lại.",
    "thuong|9|乾之策，二百一十有六，坤之策，百四十有四，凡三百有六十，當期之日。二篇之策，萬有一千五百二十，當萬物之數也。是故四營而成易，十有八變而成卦，八卦而小成；引而伸之，觸類而長之，天下之能事畢矣。顯道神德行，是故可與酬酢，可與祐神矣。子曰：「知變化之道者，其知神之所為乎！」|Càn chi sách, nhị bách nhất thập hữu lục, Khôn chi sách, bách tứ thập hữu tứ, phàm tam bách hữu lục thập, đương cơ chi nhật. Nhị thiên chi sách, vạn hữu nhất thiên ngũ bách nhị thập, đương vạn vật chi số dã. Thị cố tứ doanh nhi thành Dịch, thập hữu bát biến nhi thành quái, bát quái nhi tiểu thành; dẫn nhi thân chi, xúc loại nhi trưởng chi, thiên hạ chi năng sự tất hĩ. Hiển đạo thần đức hạnh, thị cố khả dữ thù tạc, khả dữ hựu thần hĩ. Tử viết: \"Tri biến hóa chi đạo giả, kỳ tri thần chi sở vi hồ!\"|Số cọng của quẻ Càn 216, quẻ Khôn 144, cộng 360, bằng số ngày một năm; hai thiên kinh có 11.520 cọng, ứng với số muôn vật. Bốn bước làm thành một lần biến, mười tám lần biến thành một quẻ; tám quẻ đơn là thành nhỏ, kéo dài ra, chạm loại mà lớn lên thì việc thiên hạ đủ cả. Làm rõ đạo, làm thiêng đức hạnh nên có thể ứng đáp và giúp thần. Khổng Tử nói: biết đạo biến hóa thì biết việc của thần.",
    "thuong|10|易有聖人之道四焉：以言者尚其辭，以動者尚其變，以制器者尚其象，以卜筮者尚其占。是以君子將有為也，將有行也，問焉而以言，其受命也如響，无有遠近幽深，遂知來物。非天下之至精，其孰能與於此！|Dịch hữu thánh nhân chi đạo tứ yên: dĩ ngôn giả thượng kỳ từ, dĩ động giả thượng kỳ biến, dĩ chế khí giả thượng kỳ tượng, dĩ bốc phệ giả thượng kỳ chiêm. Thị dĩ quân tử tương hữu vi dã, tương hữu hành dã, vấn yên nhi dĩ ngôn, kỳ thụ mệnh dã như hưởng, vô hữu viễn cận u thâm, toại tri lai vật. Phi thiên hạ chi chí tinh, kỳ thục năng dự ư thử!|Dịch có bốn đạo của thánh nhân: muốn nói thì chuộng lời, muốn làm thì chuộng chỗ biến, muốn chế đồ dùng thì chuộng tượng, muốn bói thì chuộng lời đoán. Người quân tử sắp làm gì thì hỏi Dịch, Dịch đáp nhanh như tiếng vang, không kể xa gần sâu kín đều biết việc sắp tới; không phải tinh vi bậc nhất thì sao làm được.",
    "thuong|10|參伍以變，錯綜其數，通其變，遂成天下之文，極其數，遂定天下之象；非天下之至變，其孰能與於此！|Tham ngũ dĩ biến, thác tống kỳ số, thông kỳ biến, toại thành thiên hạ chi văn, cực kỳ số, toại định thiên hạ chi tượng; phi thiên hạ chi chí biến, kỳ thục năng dự ư thử!|Đổi lẫn ba năm để biến, đan xen tổng hợp các số, thông chỗ biến mà thành văn vẻ thiên hạ, xét cùng số mà định tượng thiên hạ; không phải biến hóa bậc nhất thì sao làm được.",
    "thuong|10|易，无思也，无為也，寂然不動，感而遂通天下之故。非天下之至神，其孰能與於此！|Dịch, vô tư dã, vô vi dã, tịch nhiên bất động, cảm nhi toại thông thiên hạ chi cố. Phi thiên hạ chi chí thần, kỳ thục năng dự ư thử!|Dịch không nghĩ, không làm, lặng yên không động, cảm thì thông suốt mọi lẽ thiên hạ; không phải thần diệu bậc nhất thì sao làm được.",
    "thuong|10|夫易，聖人之所以極深而研幾也！唯深也，故能通天下之志；唯幾也，故能成天下之務；唯神也，故不疾而速，不行而至。|Phù Dịch, thánh nhân chi sở dĩ cực thâm nhi nghiên cơ dã! Duy thâm dã, cố năng thông thiên hạ chi chí; duy cơ dã, cố năng thành thiên hạ chi vụ; duy thần dã, cố bất tật nhi tốc, bất hành nhi chí.|Dịch là chỗ thánh nhân xét đến tận sâu, nghiên cứu cái mầm nhỏ: vì sâu nên thông được chí thiên hạ, vì thấy mầm nên làm xong việc thiên hạ, vì thần diệu nên không vội mà nhanh, không đi mà tới.",
    "thuong|10|子曰「易有聖人之道四焉」者，此之謂也。|Tử viết \"Dịch hữu thánh nhân chi đạo tứ yên\" giả, thử chi vị dã.|Câu \"Dịch có bốn đạo của thánh nhân\" là nói vậy.",
    "thuong|11|子曰：「夫易，何為者也？夫易，開物成務，冒天下之道，如斯而已者也。」是故聖人以通天下之志，以定天下之業，以斷天下之疑。是故蓍之德圓而神，卦之德方以知，六爻之義易以貢；聖人以此洗心，退藏於密，吉凶與民同患，神以知來，知以藏往，其孰能與此哉？古之聦明叡知神武而不殺者夫！是以明於天之道，而察於民之故，是興神物以前民用；聖人以此齊戒以神明其德夫！是故闔戶謂之坤，闢戶謂之乾，一闔一闢謂之變；往來不窮謂之通，見乃謂之象，形乃謂之器，制而用之謂之法，利用出入，民咸用之謂之神。是故易有太極，是生兩儀，兩儀生四象，四象生八卦，八卦定吉凶，吉凶生大業。是故法象莫大乎天地；變通莫大乎四時；縣象著明莫大乎日月；崇高莫大乎富貴；備物致用，立成器以為天下利，莫大乎聖人；探賾索隱，鉤深致遠，以定天下之吉凶，成天下之亹亹者，莫大乎蓍龜。是故天生神物，聖人則之。天地變化，聖人效之。天垂象，見吉凶，聖人象之。河出圖，洛出書，聖人則之。易有四象，所以示也。繫辭焉，所以告也。定之以吉凶，所以斷也。|Tử viết: \"Phù Dịch, hà vi giả dã? Phù Dịch, khai vật thành vụ, mạo thiên hạ chi đạo, như tư nhi dĩ giả dã.\" Thị cố thánh nhân dĩ thông thiên hạ chi chí, dĩ định thiên hạ chi nghiệp, dĩ đoán thiên hạ chi nghi. Thị cố thi chi đức viên nhi thần, quái chi đức phương dĩ trí, lục hào chi nghĩa dịch dĩ cống; thánh nhân dĩ thử tẩy tâm, thoái tàng ư mật, cát hung dữ dân đồng hoạn, thần dĩ tri lai, trí dĩ tàng vãng, kỳ thục năng dữ thử tai? Cổ chi thông minh duệ trí thần võ nhi bất sát giả phù! Thị dĩ minh ư thiên chi đạo, nhi sát ư dân chi cố, thị hưng thần vật dĩ tiền dân dụng; thánh nhân dĩ thử trai giới dĩ thần minh kỳ đức phù! Thị cố hạp hộ vị chi Khôn, tịch hộ vị chi Càn, nhất hạp nhất tịch vị chi biến; vãng lai bất cùng vị chi thông, hiện nãi vị chi tượng, hình nãi vị chi khí, chế nhi dụng chi vị chi pháp, lợi dụng xuất nhập, dân hàm dụng chi vị chi thần. Thị cố Dịch hữu Thái cực, thị sinh Lưỡng nghi, Lưỡng nghi sinh Tứ tượng, Tứ tượng sinh Bát quái, Bát quái định cát hung, cát hung sinh đại nghiệp. Thị cố pháp tượng mạc đại hồ thiên địa; biến thông mạc đại hồ tứ thời; huyền tượng trứ minh mạc đại hồ nhật nguyệt; sùng cao mạc đại hồ phú quý; bị vật trí dụng, lập thành khí dĩ vi thiên hạ lợi, mạc đại hồ thánh nhân; thám trách sách ẩn, câu thâm trí viễn, dĩ định thiên hạ chi cát hung, thành thiên hạ chi vỉ vỉ giả, mạc đại hồ thi quy. Thị cố thiên sinh thần vật, thánh nhân tắc chi. Thiên địa biến hóa, thánh nhân hiệu chi. Thiên thùy tượng, hiện cát hung, thánh nhân tượng chi. Hà xuất Đồ, Lạc xuất Thư, thánh nhân tắc chi. Dịch hữu tứ tượng, sở dĩ thị dã. Hệ từ yên, sở dĩ cáo dã. Định chi dĩ cát hung, sở dĩ đoán dã.|Dịch để mở vật, làm xong việc, bao trùm đạo thiên hạ: thánh nhân dùng nó thông chí, định nghiệp, quyết điều ngờ của thiên hạ. Đức cỏ thi tròn mà thần, đức quẻ vuông mà rõ, nghĩa sáu hào đổi để báo cho người; thánh nhân nhờ đó gột lòng, giữ kín, cùng lo lành dữ với dân, thần để biết tới, trí để giữ cái đã qua. Cửa khép là Khôn, cửa mở là Càn, một khép một mở là biến, qua lại không cùng là thông, hiện ra là tượng, thành hình là đồ dùng, chế ra mà dùng là phép, ai cũng dùng mà không biết là thần. Dịch có Thái cực sinh Lưỡng nghi, Lưỡng nghi sinh Tứ tượng, Tứ tượng sinh Bát quái; Bát quái định lành dữ, lành dữ sinh nghiệp lớn. Phép tượng không gì lớn bằng trời đất, biến thông không gì bằng bốn mùa, tượng sáng rõ không gì bằng mặt trời mặt trăng, cao quý không gì bằng giàu sang, làm đồ lợi cho thiên hạ không ai bằng thánh nhân, tìm chỗ sâu kín để định lành dữ không gì bằng cỏ thi và mai rùa. Trời sinh vật thiêng, Hà Đồ, Lạc Thư, thánh nhân noi theo; Dịch có bốn tượng để chỉ, buộc lời để báo, định lành dữ để quyết đoán.",
    "thuong|12|易曰：「自天祐之，吉无不利」。子曰：「祐者，助也。天之所助者，順也。人之所助者，信也。履信思乎順，又以尚賢也，是以『自天祐之，吉无不利。』也。」|Dịch viết: \"Tự thiên hựu chi, cát vô bất lợi\". Tử viết: \"Hựu giả, trợ dã. Thiên chi sở trợ giả, thuận dã. Nhân chi sở trợ giả, tín dã. Lý tín tư hồ thuận, hựu dĩ thượng hiền dã, thị dĩ 'Tự thiên hựu chi, cát vô bất lợi.' dã.\"|Bàn hào trên cùng quẻ Đại Hữu (trời giúp, lành, không gì không lợi): hựu là giúp; trời giúp người thuận, người giúp người tín. Giữ chữ tín, nghĩ điều thuận, lại chuộng người hiền nên được trời giúp.",
    "thuong|12|子曰：「書不盡言，言不盡意。」然則聖人之意，其不可見乎？子曰：「聖人立象以盡意，設卦以盡情偽，繫辭以盡其言，變而通之以盡利，鼓之舞之以盡神。」|Tử viết: \"Thư bất tận ngôn, ngôn bất tận ý.\" Nhiên tắc thánh nhân chi ý, kỳ bất khả kiến hồ? Tử viết: \"Thánh nhân lập tượng dĩ tận ý, thiết quái dĩ tận tình ngụy, hệ từ dĩ tận kỳ ngôn, biến nhi thông chi dĩ tận lợi, cổ chi vũ chi dĩ tận thần.\"|Chữ viết không nói hết lời, lời không nói hết ý; vậy ý thánh nhân không thấy được sao? Khổng Tử đáp: thánh nhân lập tượng để nói hết ý, đặt quẻ để nói hết thật giả, buộc lời để nói hết lời, biến thông để hết cái lợi, cổ vũ để hết cái thần.",
    "thuong|12|乾坤，其易之縕邪！乾坤成列，而易立乎其中矣。乾坤毀，則无以見易，易不可見，則乾坤或幾乎息矣。是故形而上者謂之道，形而下者謂之器，化而裁之謂之變，推而行之謂之通，舉而錯之天下之民謂之事業。是故夫象，聖人有以見天下之賾，而擬諸其形容，象其物宜，是故謂之象。聖人有以見天下之動，而觀其會通，以行其典禮，繫辭焉以斷其吉凶，是故謂之爻。極天下之賾者存乎卦；鼓天下之動者存乎辭；化而裁之存乎變；推而行之存乎通；神而明之，存乎其人；默而成之，不言而信，存乎德行。|Càn Khôn, kỳ Dịch chi uẩn da! Càn Khôn thành liệt, nhi Dịch lập hồ kỳ trung hĩ. Càn Khôn hủy, tắc vô dĩ kiến Dịch, Dịch bất khả kiến, tắc Càn Khôn hoặc cơ hồ tức hĩ. Thị cố hình nhi thượng giả vị chi đạo, hình nhi hạ giả vị chi khí, hóa nhi tài chi vị chi biến, thôi nhi hành chi vị chi thông, cử nhi thố chi thiên hạ chi dân vị chi sự nghiệp. Thị cố phù tượng, thánh nhân hữu dĩ kiến thiên hạ chi trách, nhi nghĩ chư kỳ hình dung, tượng kỳ vật nghi, thị cố vị chi tượng. Thánh nhân hữu dĩ kiến thiên hạ chi động, nhi quan kỳ hội thông, dĩ hành kỳ điển lễ, hệ từ yên dĩ đoán kỳ cát hung, thị cố vị chi hào. Cực thiên hạ chi trách giả tồn hồ quái; cổ thiên hạ chi động giả tồn hồ từ; hóa nhi tài chi tồn hồ biến; thôi nhi hành chi tồn hồ thông; thần nhi minh chi, tồn hồ kỳ nhân; mặc nhi thành chi, bất ngôn nhi tín, tồn hồ đức hạnh.|Càn Khôn là cái kho của Dịch: Càn Khôn bày ra thì Dịch đứng ở giữa, Càn Khôn hủy thì không thấy Dịch, không thấy Dịch thì Càn Khôn gần như ngừng. Trên hình là đạo, dưới hình là đồ dùng; hóa mà cắt định là biến, đẩy mà làm là thông, đem ra dùng cho dân là sự nghiệp. Tột chỗ sâu kín ở quẻ, cổ động thiên hạ ở lời, biến ở chỗ hóa mà cắt định, thông ở chỗ đẩy mà làm; làm cho thần diệu sáng tỏ là ở người, lặng lẽ làm nên, không nói mà được tin là ở đức hạnh.",
    "ha|1|八卦成列，象在其中矣；因而重之，爻在其中矣；剛柔相推，變在其中矣；繫辭焉而命之，動在其中矣。吉凶悔吝者，生乎動者也。剛柔者，立本者也；變通者，趣時者也；吉凶者，貞勝者也。天地之道，貞觀者也；日月之道，貞明者也；天下之動，貞夫一者也。夫乾，確然示人易矣；夫坤，隤然示人簡矣。爻也者，效此者也；象也者，像此者也。爻象動乎內，吉凶見乎外，功業見乎變，聖人之情見乎辭。天地之大德曰生，聖人之大寶曰位，何以守位曰仁，何以聚人曰財，理財正辭，禁民為非曰義。|Bát quái thành liệt, tượng tại kỳ trung hĩ; nhân nhi trùng chi, hào tại kỳ trung hĩ; cương nhu tương thôi, biến tại kỳ trung hĩ; hệ từ yên nhi mệnh chi, động tại kỳ trung hĩ. Cát hung hối lận giả, sinh hồ động giả dã. Cương nhu giả, lập bản giả dã; biến thông giả, xu thời giả dã; cát hung giả, trinh thắng giả dã. Thiên địa chi đạo, trinh quan giả dã; nhật nguyệt chi đạo, trinh minh giả dã; thiên hạ chi động, trinh phù nhất giả dã. Phù Càn, xác nhiên thị nhân dị hĩ; phù Khôn, đồi nhiên thị nhân giản hĩ. Hào dã giả, hiệu thử giả dã; tượng dã giả, tượng thử giả dã. Hào tượng động hồ nội, cát hung hiện hồ ngoại, công nghiệp hiện hồ biến, thánh nhân chi tình hiện hồ từ. Thiên địa chi đại đức viết sinh, thánh nhân chi đại bảo viết vị, hà dĩ thủ vị viết nhân, hà dĩ tụ nhân viết tài, lý tài chính từ, cấm dân vi phi viết nghĩa.|Tám quẻ bày ra thì tượng ở trong; chồng lên thành sáu hào thì hào ở trong; cứng mềm đẩy nhau thì biến ở trong; buộc lời để bảo thì động ở trong. Lành dữ hối lận sinh ra từ động. Cứng mềm là gốc, biến thông là theo thời, lành dữ là cái chính thắng. Đạo trời đất chính để soi, đạo mặt trời mặt trăng chính để sáng, mọi động của thiên hạ chính ở chỗ chuyên một. Càn cứng rắn chỉ người lẽ dễ, Khôn mềm thuận chỉ người lẽ giản; hào là bắt chước, tượng là mô phỏng. Hào tượng động bên trong thì lành dữ hiện bên ngoài, công nghiệp hiện ở chỗ biến, lòng thánh nhân hiện ở lời. Đức lớn của trời đất là sinh, báu lớn của thánh nhân là ngôi; giữ ngôi bằng nhân, tụ người bằng của; sửa của, chính lời, cấm dân làm bậy là nghĩa.",
    "ha|2|古者包犧氏之王天下也，仰則觀象於天，俯則觀法於地，觀鳥獸之文，與地之宜，近取諸身，遠取諸物；於是始作八卦，以通神明之德，以類萬物之情。作結繩而為罔罟，以佃以漁，蓋取諸離。|Cổ giả Bao Hy thị chi vương thiên hạ dã, ngưỡng tắc quan tượng ư thiên, phủ tắc quan pháp ư địa, quan điểu thú chi văn, dữ địa chi nghi, cận thủ chư thân, viễn thủ chư vật; ư thị thủy tác bát quái, dĩ thông thần minh chi đức, dĩ loại vạn vật chi tình. Tác kết thằng nhi vi võng cổ, dĩ điền dĩ ngư, cái thủ chư Ly.|Xưa họ Bao Hy (Phục Hy) làm vua, ngửa xem tượng trời, cúi xem phép đất, xem văn vẻ chim muông và chỗ hợp của đất, gần lấy ở thân, xa lấy ở vật mà bắt đầu vạch tám quẻ, để thông đức thần minh, xếp loại tình muôn vật. Thắt dây làm lưới để săn bắt, đánh cá, là lấy ý quẻ Ly.",
    "ha|2|包犧氏沒，神農氏作，斲木為耜，揉木為耒，耒耨之利，以教天下，蓋取諸益。日中為市，致天下之民，聚天下之貨，交易而退，各得其所，蓋取諸噬嗑。|Bao Hy thị một, Thần Nông thị tác, trác mộc vi tỷ, nhu mộc vi lỗi, lỗi nậu chi lợi, dĩ giáo thiên hạ, cái thủ chư Ích. Nhật trung vi thị, trí thiên hạ chi dân, tụ thiên hạ chi hóa, giao dịch nhi thoái, các đắc kỳ sở, cái thủ chư Phệ Hạp.|Bao Hy mất, Thần Nông lên, đẽo gỗ làm lưỡi cày, uốn gỗ làm cán cày, dạy thiên hạ cái lợi cày bừa, là lấy ý quẻ Ích. Giữa trưa họp chợ, người tụ hàng về, đổi trao rồi về, ai nấy được chỗ, là lấy ý quẻ Phệ Hạp.",
    "ha|2|神農氏沒，黃帝、堯、舜氏作，通其變，使民不倦；神而化之，使民宜之；易窮則變，變則通，通則久；是以自天祐之，吉无不利。黃帝、堯、舜垂衣裳而天下治，蓋取諸乾坤。|Thần Nông thị một, Hoàng Đế, Nghiêu, Thuấn thị tác, thông kỳ biến, sử dân bất quyện; thần nhi hóa chi, sử dân nghi chi; Dịch cùng tắc biến, biến tắc thông, thông tắc cửu; thị dĩ tự thiên hựu chi, cát vô bất lợi. Hoàng Đế, Nghiêu, Thuấn thùy y thường nhi thiên hạ trị, cái thủ chư Càn Khôn.|Thần Nông mất, Hoàng Đế, Nghiêu, Thuấn lên, thông chỗ biến để dân không mỏi, hóa một cách thần diệu để dân thấy hợp. Dịch đến cùng thì biến, biến thì thông, thông thì lâu, nên được trời giúp. Hoàng Đế, Nghiêu, Thuấn rủ áo xiêm mà thiên hạ yên, là lấy ý quẻ Càn, Khôn.",
    "ha|2|刳木為舟，剡木為楫，舟楫之利以濟不通，致遠以利天下，蓋取諸渙。|Khô mộc vi chu, diệm mộc vi tiếp, chu tiếp chi lợi dĩ tế bất thông, trí viễn dĩ lợi thiên hạ, cái thủ chư Hoán.|Khoét gỗ làm thuyền, vót gỗ làm chèo để qua chỗ không lối, đi xa lợi cho thiên hạ, là lấy ý quẻ Hoán.",
    "ha|2|服牛乘馬，引重致遠以利天下，蓋取諸隨。重門擊柝以待暴客，蓋取諸豫。|Phục ngưu thừa mã, dẫn trọng trí viễn dĩ lợi thiên hạ, cái thủ chư Tùy. Trùng môn kích thác dĩ đãi bạo khách, cái thủ chư Dự.|Dùng trâu cưỡi ngựa, chở nặng đi xa, là lấy ý quẻ Tùy. Hai lớp cửa, gõ mõ canh để phòng kẻ dữ, là lấy ý quẻ Dự.",
    "ha|2|斷木為杵，掘地為臼，臼杵之利，萬民以濟，蓋取諸小過。|Đoạn mộc vi xử, quật địa vi cữu, cữu xử chi lợi, vạn dân dĩ tế, cái thủ chư Tiểu Quá.|Chặt gỗ làm chày, đào đất làm cối, muôn dân nhờ đó, là lấy ý quẻ Tiểu Quá.",
    "ha|2|弦木為弧，剡木為矢，弧矢之利，以威天下，蓋取諸睽。|Huyền mộc vi hồ, diệm mộc vi thỉ, hồ thỉ chi lợi, dĩ uy thiên hạ, cái thủ chư Khuê.|Căng dây lên gỗ làm cung, vót gỗ làm tên để ra uy với thiên hạ, là lấy ý quẻ Khuê.",
    "ha|2|上古穴居而野處，後世聖人易之以宮室，上棟下宇，以待風雨，蓋取諸大壯。|Thượng cổ huyệt cư nhi dã xử, hậu thế thánh nhân dịch chi dĩ cung thất, thượng đống hạ vũ, dĩ đãi phong vũ, cái thủ chư Đại Tráng.|Thời thượng cổ ở hang, sống ngoài đồng; thánh nhân đời sau đổi ra nhà cửa, trên có nóc, dưới có mái để chống gió mưa, là lấy ý quẻ Đại Tráng.",
    "ha|2|古之葬者，厚衣之以薪，葬之中野，不封不樹，喪期无數，後世聖人易之以棺槨，蓋取諸大過。|Cổ chi táng giả, hậu ý chi dĩ tân, táng chi trung dã, bất phong bất thụ, tang kỳ vô số, hậu thế thánh nhân dịch chi dĩ quan quách, cái thủ chư Đại Quá.|Xưa chôn người chết lấy củi phủ dày, chôn giữa đồng, không đắp mộ, không trồng cây, để tang không hạn; thánh nhân đời sau đổi ra quan quách, là lấy ý quẻ Đại Quá.",
    "ha|2|上古結繩而治，後世聖人易之以書契，百官以治，萬民以察，蓋取諸夬。|Thượng cổ kết thằng nhi trị, hậu thế thánh nhân dịch chi dĩ thư khế, bách quan dĩ trị, vạn dân dĩ sát, cái thủ chư Quải.|Thời thượng cổ thắt nút dây để ghi việc; thánh nhân đời sau đổi ra chữ viết, khế ước, trăm quan nhờ đó mà trị, muôn dân nhờ đó mà xét, là lấy ý quẻ Quải.",
    "ha|3|是故易者，象也。象也者，像也。彖者，材也。爻也者，效天下之動者也。是故吉凶生而悔吝著也。|Thị cố Dịch giả, tượng dã. Tượng dã giả, tượng dã. Thoán giả, tài dã. Hào dã giả, hiệu thiên hạ chi động giả dã. Thị cố cát hung sinh nhi hối lận trứ dã.|Dịch là tượng, tượng là mô phỏng; lời Thoán là chất liệu của quẻ, hào là bắt chước sự động của thiên hạ, nên lành dữ sinh ra và hối lận hiện rõ.",
    "ha|3|陽卦多陰，陰卦多陽，其故何也？陽卦奇，陰卦偶。其德行何也？陽一君而二民，君子之道也；陰二君而一民，小人之道也。|Dương quái đa âm, âm quái đa dương, kỳ cố hà dã? Dương quái cơ, âm quái ngẫu. Kỳ đức hạnh hà dã? Dương nhất quân nhi nhị dân, quân tử chi đạo dã; âm nhị quân nhi nhất dân, tiểu nhân chi đạo dã.|Quẻ dương (Chấn, Khảm, Cấn) nhiều vạch âm, quẻ âm (Tốn, Ly, Đoài) nhiều vạch dương, vì quẻ dương có số vạch lẻ, quẻ âm số chẵn. Quẻ dương một vua hai dân là đạo quân tử; quẻ âm hai vua một dân là đạo tiểu nhân.",
    "ha|4|易曰：「憧憧往來，朋從爾思。」子曰：「天下何思何慮！天下同歸而殊途，一致而百慮，天下何思何慮！日往則月來，月往則日來，日月相推而明生焉。寒往則暑來，暑往則寒來，寒暑相推而歲成焉。往者，屈也；來者，信也。屈信相感而利生焉。尺蠖之屈，以求信也。龍蛇之蟄，以存身也。精義入神，以致用也。利用安身，以崇德也。過此以往，未之或知也。窮神知化，德之盛也。」|Dịch viết: \"Sung sung vãng lai, bằng tòng nhĩ tư.\" Tử viết: \"Thiên hạ hà tư hà lự! Thiên hạ đồng quy nhi thù đồ, nhất trí nhi bách lự, thiên hạ hà tư hà lự! Nhật vãng tắc nguyệt lai, nguyệt vãng tắc nhật lai, nhật nguyệt tương thôi nhi minh sinh yên. Hàn vãng tắc thử lai, thử vãng tắc hàn lai, hàn thử tương thôi nhi tuế thành yên. Vãng giả, khuất dã; lai giả, thân dã. Khuất thân tương cảm nhi lợi sinh yên. Xích hoạch chi khuất, dĩ cầu thân dã. Long xà chi trập, dĩ tồn thân dã. Tinh nghĩa nhập thần, dĩ trí dụng dã. Lợi dụng an thân, dĩ sùng đức dã. Quá thử dĩ vãng, vị chi hoặc tri dã. Cùng thần tri hóa, đức chi thịnh dã.\"|Bàn hào 4 quẻ Hàm (lăng xăng qua lại, bạn theo ý mình): thiên hạ cần gì nghĩ ngợi lo toan; về một chỗ mà khác đường, cùng một đích mà trăm cách nghĩ. Mặt trời mặt trăng thay nhau mà sinh ánh sáng, lạnh nóng thay nhau mà thành năm; đi là co, đến là duỗi, co duỗi cảm nhau mà sinh lợi. Sâu đo co lại để duỗi ra, rồng rắn nằm im để giữ thân; hiểu nghĩa đến tinh vi để dùng, dùng cho lợi, thân yên để nâng đức. Xét cùng cái thần, biết lẽ hóa là đức thịnh nhất.",
    "ha|4|易曰：「困于石，據于蒺蔾，入于其宮，不見其妻，凶。」子曰：「非所困而困焉，名必辱；非所據而據焉，身必危；既辱且危，死期將至，妻其可得見耶！」|Dịch viết: \"Khốn vu thạch, cứ vu tật lê, nhập vu kỳ cung, bất kiến kỳ thê, hung.\" Tử viết: \"Phi sở khốn nhi khốn yên, danh tất nhục; phi sở cứ nhi cứ yên, thân tất nguy; ký nhục thả nguy, tử kỳ tương chí, thê kỳ khả đắc kiến da!\"|Bàn hào 3 quẻ Khốn (khốn ở đá, dựa vào gai, về nhà không thấy vợ, dữ): không đáng khốn mà khốn thì danh nhục, không đáng dựa mà dựa thì thân nguy; đã nhục lại nguy, chết sắp tới, còn đâu thấy vợ.",
    "ha|4|易曰：「公用射隼于高墉之上，獲之，无不利。」子曰：「隼者，禽也；弓矢者，器也。射之者，人也。君子藏器於身，待時而動，何不利之有。動而不括，是以出而有獲，語成器而動者也。」|Dịch viết: \"Công dụng xạ chuẩn vu cao dung chi thượng, hoạch chi, vô bất lợi.\" Tử viết: \"Chuẩn giả, cầm dã; cung thỉ giả, khí dã. Xạ chi giả, nhân dã. Quân tử tàng khí ư thân, đãi thời nhi động, hà bất lợi chi hữu. Động nhi bất quát, thị dĩ xuất nhi hữu hoạch, ngữ thành khí nhi động giả dã.\"|Bàn hào trên cùng quẻ Giải (bắn chim cắt trên tường cao, được): chim là mồi, cung tên là đồ, người bắn là người. Quân tử giữ đồ nghề trong mình, chờ thời mà động thì lợi gì không có; động mà không vướng nên ra là được, tức là có sẵn đồ nghề rồi mới làm.",
    "ha|4|子曰：「小人不恥不仁，不畏不義，不見利不勸，不威不懲，小懲而大誡，此小人之福也。易曰：『履校滅趾，无咎。』此之謂也。善不積不足以成名，惡不積不足以滅身，小人以小善為无益而弗為也，以小惡為无傷而弗去也；故惡積而不可揜，罪大而不可解。易曰：『何校滅耳，凶。』」|Tử viết: \"Tiểu nhân bất sỉ bất nhân, bất úy bất nghĩa, bất kiến lợi bất khuyến, bất uy bất trừng, tiểu trừng nhi đại giới, thử tiểu nhân chi phúc dã. Dịch viết: 'Lý giáo diệt chỉ, vô cữu.' Thử chi vị dã. Thiện bất tích bất túc dĩ thành danh, ác bất tích bất túc dĩ diệt thân, tiểu nhân dĩ tiểu thiện vi vô ích nhi phất vi dã, dĩ tiểu ác vi vô thương nhi phất khứ dã; cố ác tích nhi bất khả yểm, tội đại nhi bất khả giải. Dịch viết: 'Hà giáo diệt nhĩ, hung.'\"|Bàn hào đầu và hào trên cùng quẻ Phệ Hạp: kẻ tiểu nhân không biết hổ vì bất nhân, không sợ việc bất nghĩa, không thấy lợi thì không làm, không bị phạt thì không chừa; phạt nhỏ để răn lớn là phúc cho họ (cùm chân, mất ngón, không lỗi). Thiện không tích thì không nên danh, ác không tích thì không mất mạng; tiểu nhân cho điều thiện nhỏ vô ích nên không làm, điều ác nhỏ vô hại nên không bỏ, nên ác chồng chất không che được, tội lớn không gỡ được (đeo gông mất tai, dữ).",
    "ha|4|子曰：「危者，安其位者也。亡者，保其存者也。亂者，有其治者也。是故君子安而不忘危，存而不忘亡，治而不忘亂，是以身安而國家可保也。易曰：『其亡其亡，繫于苞桑。』」|Tử viết: \"Nguy giả, an kỳ vị giả dã. Vong giả, bảo kỳ tồn giả dã. Loạn giả, hữu kỳ trị giả dã. Thị cố quân tử an nhi bất vong nguy, tồn nhi bất vong vong, trị nhi bất vong loạn, thị dĩ thân an nhi quốc gia khả bảo dã. Dịch viết: 'Kỳ vong kỳ vong, hệ vu bao tang.'\"|Bàn hào 5 quẻ Bĩ: nguy là do yên ổn với ngôi mình, mất là do cậy mình còn, loạn là do cậy mình trị. Quân tử yên không quên nguy, còn không quên mất, trị không quên loạn nên thân yên, nước nhà giữ được, như buộc vào gốc dâu chắc chắn.",
    "ha|4|子曰：「德薄而位尊，知小而謀大，力小而任重，鮮不及矣。易曰：『鼎折足，覆公餗，其形渥，凶。』言不勝其任也。」|Tử viết: \"Đức bạc nhi vị tôn, trí tiểu nhi mưu đại, lực tiểu nhi nhậm trọng, tiển bất cập hĩ. Dịch viết: 'Đỉnh chiết túc, phúc công tốc, kỳ hình ác, hung.' Ngôn bất thắng kỳ nhậm dã.\"|Bàn hào 4 quẻ Đỉnh: đức mỏng mà ngôi cao, trí nhỏ mà mưu lớn, sức yếu mà gánh nặng thì ít ai không gặp họa; như vạc gãy chân đổ cháo của vua, là không kham nổi việc.",
    "ha|4|子曰：「知幾其神乎！君子上交不諂，下交不瀆，其知幾乎！幾者，動之微，吉之先見者也。君子見幾而作，不俟終日。易曰：『介于石，不終日，貞吉。』介如石焉，寧用終日，斷可識矣。君子知微知彰，知柔知剛，萬夫之望。」|Tử viết: \"Tri cơ kỳ thần hồ! Quân tử thượng giao bất siểm, hạ giao bất độc, kỳ tri cơ hồ! Cơ giả, động chi vi, cát chi tiên hiện giả dã. Quân tử kiến cơ nhi tác, bất sĩ chung nhật. Dịch viết: 'Giới vu thạch, bất chung nhật, trinh cát.' Giới như thạch yên, ninh dụng chung nhật, đoán khả thức hĩ. Quân tử tri vi tri chương, tri nhu tri cương, vạn phu chi vọng.\"|Bàn hào 2 quẻ Dự: biết được mầm là thần diệu; quân tử giao với trên không nịnh, với dưới không nhờn là biết mầm. Mầm là chỗ động còn nhỏ, điều lành hiện ra trước; quân tử thấy mầm là làm, không đợi hết ngày. Vững như đá thì cần gì cả ngày, quyết đoán rõ ràng; biết chỗ nhỏ chỗ rõ, chỗ mềm chỗ cứng thì muôn người trông vào.",
    "ha|4|子曰：「顏氏之子，其殆庶幾乎！有不善，未嘗不知；知之，未嘗復行也。易曰：『不遠復，无祇悔，元吉。』天地絪縕，萬物化醇；男女構精，萬物化生。易曰：『三人行，則損一人；一人行，則得其友。』言致一也。」|Tử viết: \"Nhan thị chi tử, kỳ đãi thứ cơ hồ! Hữu bất thiện, vị thường bất tri; tri chi, vị thường phục hành dã. Dịch viết: 'Bất viễn phục, vô chi hối, nguyên cát.' Thiên địa nhân uẩn, vạn vật hóa thuần; nam nữ cấu tinh, vạn vật hóa sinh. Dịch viết: 'Tam nhân hành, tắc tổn nhất nhân; nhất nhân hành, tắc đắc kỳ hữu.' Ngôn trí nhất dã.\"|Bàn hào đầu quẻ Phục: con nhà họ Nhan (Nhan Hồi) gần được như vậy, có điều chưa phải không lần nào không biết, biết rồi không lặp lại (quay lại không xa, không hối, rất lành). Bàn hào 3 quẻ Tổn: trời đất giao hòa, muôn vật thuần hóa; nam nữ kết tinh, muôn vật sinh ra. Ba người đi thì bớt một, một người đi thì được bạn, là nói chuyên một.",
    "ha|4|子曰：「君子安其身而後動，易其心而後語，定其交而後求。君子脩此三者，故全也。危以動，則民不與也。懼以語，則民不應也。无交而求，則民不與也。莫之與，則傷之者至矣。易曰：『莫益之，或擊之。立心勿恒，凶。』」|Tử viết: \"Quân tử an kỳ thân nhi hậu động, dị kỳ tâm nhi hậu ngữ, định kỳ giao nhi hậu cầu. Quân tử tu thử tam giả, cố toàn dã. Nguy dĩ động, tắc dân bất dữ dã. Cụ dĩ ngữ, tắc dân bất ứng dã. Vô giao nhi cầu, tắc dân bất dữ dã. Mạc chi dữ, tắc thương chi giả chí hĩ. Dịch viết: 'Mạc ích chi, hoặc kích chi. Lập tâm vật hằng, hung.'\"|Bàn hào trên cùng quẻ Ích: quân tử yên thân rồi mới động, bình lòng rồi mới nói, định giao tình rồi mới cầu. Động khi nguy thì dân không theo, nói khi sợ thì dân không ứng, chưa thân mà cầu thì dân không cho; không ai giúp thì kẻ hại sẽ tới (không ai thêm cho mà có kẻ đánh, lòng không bền, dữ).",
    "ha|5|子曰：「乾坤，其易之門邪！乾，陽物也；坤，陰物也。陰陽合德，而剛柔有體，以體天地之撰，以通神明之德。」其稱名也，雜而不越，於稽其類，其衰世之意邪！夫易，彰往而察來，而微顯闡幽，開而當名辨物，正言斷辭，則備矣。其稱名也小，其取類也大，其旨遠，其辭文，其言曲而中，其事肆而隱，因貳以濟民行，以明失得之報。|Tử viết: \"Càn Khôn, kỳ Dịch chi môn da! Càn, dương vật dã; Khôn, âm vật dã. Âm dương hợp đức, nhi cương nhu hữu thể, dĩ thể thiên địa chi soạn, dĩ thông thần minh chi đức.\" Kỳ xưng danh dã, tạp nhi bất việt, ư khể kỳ loại, kỳ suy thế chi ý da! Phù Dịch, chương vãng nhi sát lai, nhi vi hiển xiển u, khai nhi đáng danh biện vật, chính ngôn đoán từ, tắc bị hĩ. Kỳ xưng danh dã tiểu, kỳ thủ loại dã đại, kỳ chỉ viễn, kỳ từ văn, kỳ ngôn khúc nhi trúng, kỳ sự tứ nhi ẩn, nhân nhị dĩ tế dân hành, dĩ minh thất đắc chi báo.|Càn Khôn là cửa của Dịch: Càn là vật dương, Khôn là vật âm, âm dương hợp đức thì cứng mềm có thể, để thể hiện việc làm của trời đất, thông đức thần minh. Tên quẻ tuy tạp mà không vượt lẽ, xét loại thì có ý của đời suy. Dịch làm rõ việc qua mà xét việc tới, làm hiện chỗ nhỏ, soi chỗ tối, gọi đúng tên, phân biệt vật, lời ngay ý quyết là đủ. Tên gọi nhỏ mà loại lấy rộng, ý xa, lời đẹp, nói quanh mà trúng, việc bày ra mà ý ẩn; nhân chỗ còn ngờ mà giúp dân hành động, rõ được báo ứng của mất được.",
    "ha|6|易之興也，其於中古乎！作易者，其有憂患乎！是故：|Dịch chi hưng dã, kỳ ư trung cổ hồ! Tác Dịch giả, kỳ hữu ưu hoạn hồ! Thị cố:|Dịch nổi lên vào thời trung cổ; người làm Dịch hẳn có lo hoạn nạn. Cho nên có chín quẻ bàn về đức như sau.",
    "ha|6|履，德之基也。謙，德之柄也。復，德之本也。恒，德之固也。損，德之脩也。益，德之裕也。困，德之辨也。井，德之地也。巽，德之制也。|Lý, đức chi cơ dã. Khiêm, đức chi bính dã. Phục, đức chi bản dã. Hằng, đức chi cố dã. Tổn, đức chi tu dã. Ích, đức chi dụ dã. Khốn, đức chi biện dã. Tỉnh, đức chi địa dã. Tốn, đức chi chế dã.|Lý là nền của đức, Khiêm là cán cầm của đức, Phục là gốc, Hằng là chỗ bền, Tổn là chỗ sửa mình, Ích là chỗ dư dật, Khốn là chỗ phân biệt, Tỉnh là đất đứng, Tốn là chỗ tiết chế của đức.",
    "ha|6|履，和而至。謙，尊而光。復，小而辨於物。恒，雜而不厭。損，先難而後易。益，長裕而不没。困，窮而通。井，居其所而遷。巽，稱而隱。|Lý, hòa nhi chí. Khiêm, tôn nhi quang. Phục, tiểu nhi biện ư vật. Hằng, tạp nhi bất yếm. Tổn, tiên nan nhi hậu dị. Ích, trưởng dụ nhi bất một. Khốn, cùng nhi thông. Tỉnh, cư kỳ sở nhi thiên. Tốn, xứng nhi ẩn.|Lý hòa mà tới nơi; Khiêm được tôn mà sáng; Phục nhỏ mà phân biệt được vật; Hằng lẫn tạp mà không chán; Tổn trước khó sau dễ; Ích lớn rộng mà không phô; Khốn cùng mà thông; Tỉnh ở yên chỗ mà nước chuyển đi; Tốn cân nhắc mà kín đáo.",
    "ha|6|履，以和行。謙，以制禮。復，以自知。恒，以一德。損，以遠害。益，以興利。困，以寡怨。井，以辯義。巽，以行權。|Lý, dĩ hòa hành. Khiêm, dĩ chế lễ. Phục, dĩ tự tri. Hằng, dĩ nhất đức. Tổn, dĩ viễn hại. Ích, dĩ hưng lợi. Khốn, dĩ quả oán. Tỉnh, dĩ biện nghĩa. Tốn, dĩ hành quyền.|Lý để đi cho hòa, Khiêm để giữ lễ, Phục để tự biết mình, Hằng để đức chuyên một, Tổn để tránh hại, Ích để làm lợi, Khốn để bớt oán, Tỉnh để rõ nghĩa, Tốn để biết quyền biến.",
    "ha|7|易之為書也不可遠，為道也屢遷；變動不居，周流六虛，上下无常，剛柔相易，不可為典要，唯變所適。其出入以度，外內使知懼。又明於憂患與故，无有師保，如臨父母。初率其辭而揆其方，既有典常，苟非其人，道不虛行。|Dịch chi vi thư dã bất khả viễn, vi đạo dã lũ thiên; biến động bất cư, chu lưu lục hư, thượng hạ vô thường, cương nhu tương dịch, bất khả vi điển yếu, duy biến sở thích. Kỳ xuất nhập dĩ độ, ngoại nội sử tri cụ. Hựu minh ư ưu hoạn dữ cố, vô hữu sư bảo, như lâm phụ mẫu. Sơ suất kỳ từ nhi quỹ kỳ phương, ký hữu điển thường, cẩu phi kỳ nhân, đạo bất hư hành.|Sách Dịch không thể xa rời, đạo của nó luôn dời đổi: biến động không yên một chỗ, đi khắp sáu vị trí, lên xuống không thường, cứng mềm đổi nhau, không thể làm khuôn cứng, chỉ theo chỗ biến. Ra vào có mực, trong ngoài khiến người biết sợ; lại rõ lo hoạn và nguyên do, không thầy dạy mà như có cha mẹ bên cạnh. Theo lời mà xét phương hướng thì có phép thường; nhưng không đúng người thì đạo không tự đi.",
    "ha|7|易之為書也，原始要終以為質也。六爻相雜，唯其時物也。其初難知，其上易知，本末也。初辭擬之，卒成之終。若夫雜物撰德，辨是與非，則非其中爻不備。噫，亦要存亡吉凶，則居可知矣。知者觀其彖辭，則思過半矣。|Dịch chi vi thư dã, nguyên thủy yếu chung dĩ vi chất dã. Lục hào tương tạp, duy kỳ thời vật dã. Kỳ sơ nan tri, kỳ thượng dị tri, bản mạt dã. Sơ từ nghĩ chi, tốt thành chi chung. Nhược phù tạp vật soạn đức, biện thị dữ phi, tắc phi kỳ trung hào bất bị. Y, diệc yếu tồn vong cát hung, tắc cư khả tri hĩ. Trí giả quan kỳ thoán từ, tắc tư quá bán hĩ.|Sách Dịch xét đầu cuối làm thể chất; sáu hào lẫn nhau, chỉ là thời và vật. Hào đầu khó biết, hào trên dễ biết vì là gốc và ngọn; lời hào đầu phỏng định, hào cuối làm xong. Còn phân biệt đúng sai, xét đức của vật thì không có các hào giữa không đủ. Muốn biết còn mất lành dữ thì ngồi đó cũng biết; người trí xem lời Thoán là hiểu quá nửa.",
    "ha|8|二與四同功而異位，其善不同：二多譽，四多懼，近也。柔之為道，不利近者，其要無咎，其用柔中也。三與五同功而異位，其遇不同：三多凶，五多功，貴賤之等也。其柔危，其剛勝邪？|Nhị dữ tứ đồng công nhi dị vị, kỳ thiện bất đồng: nhị đa dự, tứ đa cụ, cận dã. Nhu chi vi đạo, bất lợi viễn giả, kỳ yếu vô cữu, kỳ dụng nhu trung dã. Tam dữ ngũ đồng công nhi dị vị, kỳ ngộ bất đồng: tam đa hung, ngũ đa công, quý tiện chi đẳng dã. Kỳ nhu nguy, kỳ cương thắng da?|Hào 2 và hào 4 cùng tính âm mà khác chỗ: hào 2 nhiều khen, hào 4 nhiều sợ vì gần ngôi vua; đạo mềm không lợi ở xa, cốt không lỗi, dùng ở chỗ mềm mà giữa. Hào 3 và hào 5 cùng tính dương mà khác chỗ: hào 3 nhiều dữ, hào 5 nhiều công vì sang hèn khác bậc; hào mềm ở đó thì nguy, hào cứng thì thắng.",
    "ha|8|《易》之為書也，廣大悉備：有天道焉，有人道焉，有地道焉，兼三材而兩之，故六。六者，非它也，三材之道也。道有變動，故曰爻；爻有等，故曰物；物相雜，故曰文；文不當，故吉凶生焉。|Dịch chi vi thư dã, quảng đại tất bị: hữu thiên đạo yên, hữu nhân đạo yên, hữu địa đạo yên, kiêm tam tài nhi lưỡng chi, cố lục. Lục giả, phi tha dã, tam tài chi đạo dã. Đạo hữu biến động, cố viết hào; hào hữu đẳng, cố viết vật; vật tương tạp, cố viết văn; văn bất đáng, cố cát hung sinh yên.|Sách Dịch rộng lớn đủ cả: có đạo trời, đạo người, đạo đất; gộp ba ngôi, mỗi ngôi gấp đôi nên có sáu hào. Đạo có biến động gọi là hào, hào có bậc gọi là vật, vật lẫn nhau gọi là văn, văn không xứng thì sinh lành dữ.",
    "ha|8|《易》之興也，其當殷之末世，周之盛德邪！當文王與紂之事邪！是故其辭危，危者使平，易者使傾，其道甚大，百物不廢，懼以終始，其要无咎；此之謂易之道也。|Dịch chi hưng dã, kỳ đương Ân chi mạt thế, Chu chi thịnh đức da! Đương Văn Vương dữ Trụ chi sự da! Thị cố kỳ từ nguy, nguy giả sử bình, dị giả sử khuynh, kỳ đạo thậm đại, bách vật bất phế, cụ dĩ chung thủy, kỳ yếu vô cữu; thử chi vị Dịch chi đạo dã.|Dịch nổi lên vào cuối đời Ân, lúc nhà Chu đức thịnh, khi Văn Vương đối với vua Trụ. Nên lời Dịch nhiều lo nguy: biết lo thì được bình yên, khinh dễ thì nghiêng đổ. Đạo ấy rất lớn, trăm vật không bỏ, giữ lòng e sợ từ đầu đến cuối, cốt không lỗi; đó là đạo Dịch.",
    "ha|9|夫乾，天下之至健也；德行恒易以知險。夫坤，天下之至順也；德行恒簡以知阻。能說諸心，能研諸侯之慮，定天下之吉凶，成天下之亹亹者。是故變化云為，吉事有祥，象事知器，占事知來。|Phù Càn, thiên hạ chi chí kiện dã; đức hạnh hằng dị dĩ tri hiểm. Phù Khôn, thiên hạ chi chí thuận dã; đức hạnh hằng giản dĩ tri trở. Năng duyệt chư tâm, năng nghiên chư hầu chi lự, định thiên hạ chi cát hung, thành thiên hạ chi vỉ vỉ giả. Thị cố biến hóa vân vi, cát sự hữu tường, tượng sự tri khí, chiêm sự tri lai.|Càn mạnh nhất thiên hạ, đức hạnh thường dễ mà biết chỗ hiểm; Khôn thuận nhất thiên hạ, đức hạnh thường giản mà biết chỗ trở ngại. Làm vui được lòng, nghiền ngẫm được mọi lo nghĩ, định lành dữ, làm nên việc lớn của thiên hạ. Nên biến hóa nói làm, việc lành có điềm, xem tượng biết đồ dùng, bói việc biết điều tới.",
    "ha|9|天地設位，聖人成能；人謀鬼謀，百姓與能。八卦以象告，爻彖以情言，剛柔雜居，而吉凶可見矣。變動以利言，吉凶以情遷。是故愛惡相攻而吉凶生，遠近相取而悔吝生，情偽相感而利害生。凡易之情，近而不相得，則凶或害之，悔且吝。|Thiên địa thiết vị, thánh nhân thành năng; nhân mưu quỷ mưu, bách tính dữ năng. Bát quái dĩ tượng cáo, hào thoán dĩ tình ngôn, cương nhu tạp cư, nhi cát hung khả kiến hĩ. Biến động dĩ lợi ngôn, cát hung dĩ tình thiên. Thị cố ái ố tương công nhi cát hung sinh, viễn cận tương thủ nhi hối lận sinh, tình ngụy tương cảm nhi lợi hại sinh. Phàm Dịch chi tình, cận nhi bất tương đắc, tắc hung hoặc hại chi, hối thả lận.|Trời đất đặt ngôi, thánh nhân làm nên tài năng; mưu người, mưu quỷ thần, trăm họ đều dự phần. Tám quẻ báo bằng tượng, lời hào lời Thoán nói bằng tình, cứng mềm ở lẫn mà thấy lành dữ. Biến động nói về lợi, lành dữ dời theo tình: yêu ghét đánh nhau sinh lành dữ, xa gần lấy nhau sinh hối lận, thật giả cảm nhau sinh lợi hại. Gần nhau mà không hợp thì dữ hoặc hại, hối và lận.",
    "ha|9|將叛者其辭慚，中心疑者其辭枝；吉人之辭寡，躁人之辭多；誣善之人其辭游，失其守者其辭屈。|Tương bạn giả kỳ từ tàm, trung tâm nghi giả kỳ từ chi; cát nhân chi từ quả, táo nhân chi từ đa; vu thiện chi nhân kỳ từ du, thất kỳ thủ giả kỳ từ khuất.|Người sắp phản thì lời ngượng, lòng ngờ thì lời rẽ nhánh; người lành ít lời, người nóng nảy nhiều lời; kẻ vu cho người tốt thì lời trôi nổi, kẻ mất chỗ giữ thì lời cong lại.",
  ];
  /** Hệ từ theo thiên ("thuong" hoặc "ha"): [{ chuong, doan: [{ han, am, y }] }]. */
  function heTu(thien) {
    const ds = [];
    for (const s of HE_TU) {
      const [t, c, han, am, y] = s.split("|");
      if (t !== thien) continue;
      const n = Number(c);
      if (!ds[n - 1]) ds[n - 1] = { chuong: n, doan: [] };
      ds[n - 1].doan.push({ han, am, y });
    }
    return ds;
  }

  /** Tiểu Tượng hào i (1…7) của quẻ số `so` (thứ tự Văn Vương). */
  function tieuTuong(so, i) {
    const s = TUONG[so - 1]?.[i - 1];
    if (!s) return null;
    const [han, am, y] = s.split("|");
    return { han, am, y };
  }

  const api = { VERSION, TUONG, tieuTuong, THOAN_TRUYEN, thoanTruyen, VAN_NGON, vanNgon, TU_QUAI, tuQuai, TAP_QUAI, tapQuai, THUYET_QUAI, thuyetQuai, HE_TU, heTu };
  root.KinhDichTuong = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
