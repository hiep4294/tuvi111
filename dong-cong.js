/* Chọn ngày theo Đổng Công (董公選擇日要覽): 12 tháng tiết khí × 12 trực, kèm ngày can chi riêng.
   Nguyên văn: zh.wikisource "董公選擇日要覽"; đối chiếu laiboyee.com (bản đã chấm câu): danh sách ngày can chi
   khớp ở 141 mục; ba mục tháng Ba (Thu, Khai, Bế) laiboyee thiếu, đối chiếu với blog bowiesite.wordpress.com (三月擇日法). Mức tốt xấu và lời tóm tắt do tuvi111 tự viết theo nguyên văn.
   Mỗi dòng: tháng+trực (chữ Hán)|mức chung|tóm tắt|ngày riêng "can chi:mức" cách bằng dấu phẩy.
   Mức: 2 rất tốt, 1 tốt, 0 chỉ dùng việc nhỏ, -1 xấu, -2 rất xấu. Tháng 1 là tháng Dần (từ Lập xuân). */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.DongCong = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  const CAN = "甲乙丙丁戊己庚辛壬癸", CHI = "子丑寅卯辰巳午未申酉戌亥";
  const TRUC = "建除滿平定執破危成收開閉";
  const TRUC_VI = ["Kiến", "Trừ", "Mãn", "Bình", "Định", "Chấp", "Phá", "Nguy", "Thành", "Thu", "Khai", "Bế"];
  const MUC = { "2": "Rất tốt", "1": "Tốt", "0": "Chỉ dùng việc nhỏ", "-1": "Xấu", "-2": "Rất xấu" };
  /** Mục còn chờ so với nguồn thứ hai; khi còn mục ở đây, giao diện chưa hiện Đổng Công. */
  const CHO_DOI_CHIEU = [];
  const DATA = [
    "1建|-2|Ngày vãng vong; không nên xây dựng, cưới hỏi, nạp lễ; phạm thì người nhỏ ốm đau, trong năm có tang; trăm việc không nên.|",
    "1除|-2|Không nên xây dựng, cưới hỏi; phạm thì hại gia trưởng, kiện tụng, anh em chia lìa.|",
    "1滿|-1|Có Thiên tặc, Thiên la; các ngày Thìn đều không tốt.|甲辰:-2,戊辰:-2",
    "1平|-2|Tiểu hồng sa, Chu tước câu giảo; phạm thì kiện tụng, hại gia trưởng, hao tài, mùa màng kém.|",
    "1定|2|Hoàng sa, nhiều cát tinh chiếu; nên xây dựng, an táng, dời nhà, khai trương, xuất hành, cưới hỏi; làm lớn phát lớn, làm nhỏ phát nhỏ.|",
    "1執|-1|Chu tước câu giảo; phạm thì hại gia súc, sinh bệnh; Ất Mùi sát nhập trung cung càng kỵ xây dựng, nhập trạch, cưới hỏi, khai trương.|乙未:-2",
    "1破|-2|Chu tước câu giảo, chiêu kiện tụng, hao tài; Canh Thân chính tứ phế càng xấu.|庚申:-2",
    "1危|-1|Ngày Dậu nói chung không dùng; Tân Dậu chính tứ phế; riêng Đinh Dậu có Thiên đức, nên an táng, xuất hành, khai trương, gặp quan, nhưng không nên xây dựng, cưới hỏi.|辛酉:-2,丁酉:1",
    "1成|-1|Thiên hỷ nhưng là Địa võng, mọi việc không nên; các ngày Tuất sát nhập trung cung, kỵ nhất xây dựng, cưới hỏi, nhập trạch.|丙戌:-2,戊戌:-2,庚戌:-2,壬戌:-2",
    "1收|-2|Có câu giảo, không nên dùng; phạm thì hại gia trưởng, con cháu, nhiều tai nạn.|",
    "1開|-1|Giáp Tý, Nhâm Tý không nên xây dựng, cưới hỏi, nhập trạch, khai trương; Mậu Tý, Bính Tý, Canh Tý có nhiều cát tinh, người mệnh Thủy, Thổ dùng rất tốt, cũng nên an táng.|戊子:2,丙子:2,庚子:2",
    "1閉|-2|Không lợi cưới hỏi, xây dựng; đề phòng thú dữ, tai nạn, bệnh tật.|",
    "2建|-2|Ngày thiên địa chuyển sát của tháng Hai; không nên dùng việc; phạm thì hại gia trưởng, con cháu, lâu dài sinh kiện tụng.|",
    "2除|-1|Không lợi dời nhà, nhập trạch, cưới hỏi, khai trương; phạm thì kiện tụng, hao tài; Giáp Thìn, Mậu Thìn sát nhập trung cung càng xấu.|甲辰:-2,戊辰:-2",
    "2滿|1|Vãng vong, Thiên không nên không động thổ; còn sửa chữa, xuất hành, khai trương, cưới hỏi, nhập trạch đều tốt.|",
    "2平|-1|Chỉ nên đóng thọ mộc, xây sinh phần; cưới hỏi, xây dựng thì kiện tụng, hao người.|",
    "2定|-1|Không lợi cưới hỏi, xây dựng trong nhà; việc ngoài nhà không sao; Ất Mùi Bạch hổ nhập trung cung càng xấu; riêng Quý Mùi nhiều cát tinh, rất tốt.|乙未:-2,癸未:2",
    "2執|2|Có Thiên đức, Nguyệt đức và nhiều cát tinh; nên sửa chữa, động thổ, an táng, cưới hỏi, khai trương, nhập trạch, xuất hành; riêng Canh Thân chính tứ phế, trăm việc kỵ.|庚申:-2",
    "2破|-2|Tiểu hồng sa, Thiên tặc, nguyệt phá; không lợi cưới hỏi, sửa chữa; Tân Dậu chính tứ phế càng xấu.|",
    "2危|-1|Chỉ nên đóng thọ mộc, làm sinh phần; sửa chữa, cưới hỏi bất lợi cho con trưởng; Bính Tuất, Nhâm Tuất sát nhập trung cung càng xấu.|丙戌:-2,壬戌:-2",
    "2成|1|Thiên hỷ, nhiều cát tinh; nên cưới hỏi, khai trương, nhập trạch, xuất hành, xây dựng, an táng; Tân Hợi, Quý Hợi thượng cát.|辛亥:2,癸亥:2",
    "2收|-1|Kỵ cưới hỏi, xây dựng, nhập trạch, khai trương; phạm thì hao tài, thị phi.|",
    "2開|-1|Không lợi sửa chữa, cưới hỏi; phạm thì mùa màng kém, tai nạn nước lửa; Đinh Sửu, Quý Sửu sát nhập trung cung càng xấu.|丁丑:-2,癸丑:-2",
    "2閉|0|Có thể đóng thọ mộc, làm sinh phần; không lợi sửa chữa, động thổ, cưới hỏi, nhập trạch, khai trương; ngũ hành vô khí, tốt nhất không dùng.|",
    "3建|-1|Địa võng câu giảo; không lợi sửa chữa, an táng, cưới hỏi, khai trương; Giáp Thìn, Mậu Thìn sát nhập trung cung càng xấu.|甲辰:-2,戊辰:-2",
    "3除|-1|Đinh Tỵ rất tốt cho sửa chữa, nhập trạch, dời nhà, động thổ, cưới hỏi; Kỷ Tỵ xây dựng, nhập trạch tốt nhưng kỵ an táng; Ất Tỵ, Tân Tỵ, Quý Tỵ không nên dùng.|丁巳:2,己巳:1,乙巳:-2,辛巳:-2",
    "3滿|-1|Thiên phú; Giáp Ngọ có thổ quỷ, Bính Ngọ bình thường, Mậu Ngọ phạm trùng tang, Canh Ngọ thập ác; Nhâm Ngọ có Thiên Nguyệt đức, thứ cát.|丙午:0,戊午:-2,庚午:-2,壬午:1",
    "3平|-2|Không nên dùng việc, kể cả việc nhỏ; Ất Mùi càng hiểm.|",
    "3定|-1|Giáp Thân, Bính Thân nên phá thổ, dựng nhà, an táng; Nhâm Thân mười phần đại cát; Mậu Thân, Canh Thân xấu; ngày Thân là vãng vong, kỵ xuất hành, nhậm chức.|甲申:2,丙申:2,壬申:2,戊申:-2,庚申:-2",
    "3執|-1|Ất Dậu nên sửa chữa, nhập trạch, cưới hỏi, khai trương, xuất hành; Quý Dậu an táng rất tốt, Đinh Dậu an táng thứ cát; Kỷ Dậu có cửu thổ quỷ; Tân Dậu chính tứ phế.|乙酉:2,癸酉:1,丁酉:0,辛酉:-2",
    "3破|-2|Nguyệt phá, mọi việc không nên; Bính Tuất, Nhâm Tuất sát nhập trung cung càng xấu.|",
    "3危|-1|Kỷ Hợi có Văn xương, rất tốt cho việc học, việc khác thứ cát; Ất Hợi thứ cát; Tân Hợi, Đinh Hợi, Quý Hợi không dùng.|己亥:1,乙亥:0,辛亥:-2,癸亥:-2",
    "3成|-1|Nhâm Tý tuy có Thiên Nguyệt đức nhưng ngũ hành vô khí, phúc mỏng; việc nhỏ thì được; khai trương, xuất hành, nhập trạch, cưới hỏi thì thấy hại.|壬子:0",
    "3收|-1|Tiểu hồng sa, Thiên tặc; Đinh Sửu, Quý Sửu sát nhập trung cung, không lợi sửa chữa, cưới hỏi, nhập trạch.|丁丑:-2,癸丑:-2",
    "3開|0|Thiên tặc; Mậu Dần có Thiên xá lại tốt; Nhâm Dần có Thiên Nguyệt đức, chỉ nên an táng, làm sinh phần; ngày Dần khác thứ cát nhưng nên thận trọng.|戊寅:1,壬寅:1",
    "3閉|-2|Không nên xây dựng, cưới hỏi, an táng, nhập trạch; phạm thì ốm đau, sa sút.|",
    "4建|-2|Tiểu hồng sa, ngày thụ tử; không lợi xuất hành, cưới hỏi, an táng, xây dựng, nhập trạch, khai trương; phạm thì ốm đau, hao tài.|",
    "4除|-1|Hoàng sa; Canh Ngọ có Nguyệt đức; Giáp Ngọ, Nhâm Ngọ nhiều cát tinh, nên sửa chữa, cưới hỏi, khai trương, xuất hành, nhập trạch; Bính Ngọ, Mậu Ngọ phạm thiên địa chuyển sát, xấu.|甲午:2,壬午:2,庚午:1,丙午:-2,戊午:-2",
    "4滿|-1|Thiên phú, Thiên tặc; Tân Mùi có Thiên Nguyệt đức, Kỷ Mùi có Hỏa tinh, đều thứ cát, nên đặt đá, dựng khung, an táng; không nói đến cưới hỏi, xây dựng.|辛未:1,己未:1",
    "4平|-1|Chu tước câu giảo; không lợi xây dựng, xuất hành, an táng, cưới hỏi, nhập trạch; Giáp Thân, Canh Thân sát nhập trung cung càng xấu.|甲申:-2,庚申:-2",
    "4定|0|Có cửu thổ quỷ, không nên động thổ, an táng; việc nhỏ thì thứ cát; cưới hỏi, nhập trạch, sửa chữa thì tuyệt đối không dùng.|",
    "4執|-2|Có câu giảo; Bính Tuất, Nhâm Tuất sát nhập trung cung, trăm việc rất xấu; riêng Giáp Tuất việc nhỏ thứ cát; cưới hỏi, an táng, nhập trạch, khai trương không nên.|甲戌:0",
    "4破|-2|Vãng vong, Chu tước câu giảo, chiêu kiện tụng, hao tài, bệnh tật; Quý Hợi chính tứ phế càng xấu; ngày Hợi tháng này mọi việc kỵ.|",
    "4危|-1|Canh Tý có Nguyệt đức; Bính Tý, Mậu Tý nên xây dựng, cưới hỏi, động thổ, xuất hành, khai trương, dời nhà, làm lớn phát lớn; Giáp Tý, Nhâm Tý ngũ hành vô khí, dùng thì sa sút.|庚子:2,丙子:2,戊子:2,甲子:-2,壬子:-2",
    "4成|-1|Thiên hỷ, Thiên thành nhưng phạm Chu tước câu giảo, chiêu kiện tụng, khẩu thiệt; Đinh Sửu, Quý Sửu sát nhập trung cung càng xấu.|丁丑:-2,癸丑:-2",
    "4收|-1|Sách ghi giống mục ngày Thành Sửu trước đó: bất lợi, dễ chiêu kiện tụng, khẩu thiệt.|",
    "4開|1|Tân Mão có Thiên đức; Quý Mão, Kỷ Mão nhiều cát tinh, xuất hành, cưới hỏi, an táng, xây dựng, khai trương, nhập trạch đều tốt; các ngày Mão khác thứ cát.|辛卯:2,癸卯:2,己卯:2",
    "4閉|-1|Mậu Thìn, Giáp Thìn sát nhập trung cung, không lợi cưới hỏi, sửa chữa, khai trương, nhập trạch, an táng; Canh Thìn có Nguyệt đức nhưng ngờ chuyển sát; Bính Thìn, Nhâm Thìn việc nhỏ thì được.|戊辰:-2,甲辰:-2,丙辰:0,壬辰:0",
    "5建|-1|Tháng Năm gặp ngày Ngọ đều là thiên địa chuyển sát; dùng thì chiêu kiện tụng, cô quả, nghèo bệnh; riêng Giáp Ngọ có Thiên xá, an táng thứ cát.|甲午:0",
    "5除|1|Chỉ Ất Mùi là rất bất lợi cho cưới hỏi, khai trương, nhập trạch, sửa chữa; các ngày Mùi khác làm việc nhỏ được, thứ cát.|乙未:-2",
    "5滿|-1|Thiên phú, Thiên hỷ; Giáp Thân, Bính Thân, Mậu Thân nên an táng, xây dựng, cưới hỏi, nhập trạch, khai trương, xuất hành, thứ cát nhưng không động thổ; Canh Thân chỉ nên an táng; Nhâm Thân ngũ hành vô khí, không dùng.|甲申:1,丙申:1,戊申:1,庚申:0,壬申:-2",
    "5平|-2|Tiểu hồng sa, Chu tước câu giảo; chiêu kiện tụng, hại người, trăm việc không nên.|",
    "5定|-1|Giáp Tuất, Mậu Tuất, Canh Tuất nhiều cát tinh, rất tốt cho xây dựng, động thổ, nhập trạch, khai trương, cưới hỏi, an táng; Bính Tuất, Nhâm Tuất sát nhập trung cung, khó được lợi.|甲戌:2,戊戌:2,庚戌:2,丙戌:-2,壬戌:-2",
    "5執|-1|Ất Hợi sửa nhỏ thứ cát, Đinh Hợi, Kỷ Hợi kém hơn; Tân Hợi, Quý Hợi rất xấu.|乙亥:1,丁亥:0,己亥:0,辛亥:-2,癸亥:-2",
    "5破|-2|Thiên tặc; không nên cưới hỏi, xây dựng, an táng, nhập trạch; Nhâm Tý chính tứ phế càng xấu; trăm việc bất lợi.|",
    "5危|-2|Đinh Sửu, Quý Sửu không nên cưới hỏi, xây dựng, an táng, nhập trạch; các ngày Sửu khác cũng không tốt, mọi việc không nên.|",
    "5成|1|Hoàng sa, Thiên hỷ; Bính Dần có Thiên Nguyệt đức, Canh Dần, Mậu Dần, Giáp Dần nhiều cát tinh, nên động thổ, dựng nhà, nhập trạch, khai trương, rất tốt; Nhâm Dần thứ cát.|丙寅:2,庚寅:2,戊寅:2,甲寅:2,壬寅:1",
    "5收|-2|Vãng vong, Chu tước câu giảo; tiểu nhân hại, kiện tụng, trăm việc không nên.|",
    "5開|1|Thiên thành; Bính Thìn có Nguyệt đức, Canh Thìn, Nhâm Thìn nhiều cát tinh, trăm việc rất tốt; Mậu Thìn, Giáp Thìn sát nhập trung cung, rất xấu.|丙辰:2,庚辰:2,壬辰:2,戊辰:-2,甲辰:-2",
    "5閉|-1|Ất Tỵ, Tân Tỵ nhiều cát tinh, nên khởi công, sửa chữa, nhập trạch, cưới hỏi, khai trương, xuất hành, rất tốt; các ngày Tỵ khác không tốt.|乙巳:2,辛巳:2",
    "6建|-2|Ất Mùi sát nhập trung cung; không lợi sửa chữa, cưới hỏi, nhập trạch, khai trương, nhậm chức; phạm thì bệnh dịch, hao người, mất của.|",
    "6除|1|Giáp Thân có Thiên Nguyệt đức, nhiều cát tinh, dựng nhà, xây dựng, an táng, động thổ, xuất hành, khai trương đều tốt; các ngày Thân khác cũng tốt; riêng Bính Thân không dùng, Canh Thân thận trọng.|甲申:2,丙申:-2,庚申:0",
    "6滿|0|Thiên hỷ, Thiên phú; Ất Dậu, Tân Dậu dựng khung, xây dựng thứ cát; Kỷ Dậu cửu thổ quỷ; Quý Dậu chỉ dùng khi gấp; Đinh Dậu không lợi; cát trung có hung, nên thận trọng.|乙酉:1,辛酉:1,己酉:-1,丁酉:-1",
    "6平|-2|Chu tước câu giảo, đáo châu tinh; không lợi nhập trạch, cưới hỏi, phạm thì kiện tụng; riêng Giáp Tuất là ngày sửa lén được, dùng được.|甲戌:1",
    "6定|1|Kỷ Hợi có Hỏa tinh, Đinh Hợi nhiều cát tinh, Ất Hợi có Văn xương, nên xuất hành, nhập trạch, cưới hỏi, nhập học, sửa chữa, động thổ, gặp quan, rất tốt; Tân Hợi, Quý Hợi không nên dùng.|乙亥:2,丁亥:2,己亥:1,辛亥:-2,癸亥:-2",
    "6執|1|Hoàng sa; Bính Tý, Canh Tý nên xây dựng, động thổ, làm kho, nhập trạch, dời nhà, khai trương, xuất hành; Mậu Tý thứ cát; Giáp Tý ngũ hành vô khí, người thường không dùng nổi; Nhâm Tý chính tứ phế càng kỵ.|丙子:2,庚子:2,戊子:1,甲子:-1,壬子:-2",
    "6破|-2|Tiểu hồng sa, không có cát tinh; chỉ dùng việc nhỏ khi bất đắc dĩ; Đinh Sửu, Quý Sửu sát nhập trung cung, cực xấu.|",
    "6危|1|Mùa hạ là quỷ thần không vong; Giáp Dần có Thiên Nguyệt đức, nhiều cát tinh, nên khai sơn, an táng, mưu sự, nhưng không lợi đi xa, xây dựng, nhập trạch, cưới hỏi; các ngày Dần khác thứ cát.|甲寅:2",
    "6成|1|Thiên hỷ; Ất Mão, Tân Mão nhiều cát tinh, nên xây dựng, nhập trạch, khai trương, xuất hành, cưới hỏi, rất tốt; các ngày Mão khác thứ cát.|乙卯:2,辛卯:2",
    "6收|0|Giáp Thìn có Thiên đức, cùng Bính Thìn, Nhâm Thìn thứ cát, nên sửa nhỏ, an táng; Canh Thìn, Mậu Thìn không nên dùng.|甲辰:1,丙辰:1,壬辰:1,庚辰:-1,戊辰:-1",
    "6開|-1|Thiên thành, Thiên tặc; chỉ Ất Tỵ, Quý Tỵ có Phúc sinh, khởi công, động thổ, nhập trạch, khai trương thứ cát; các ngày Tỵ khác phạm nguyệt yếm, xấu.|乙巳:1,癸巳:1",
    "6閉|-1|Vãng vong; Giáp Ngọ có Thiên xá, Nguyệt đức nhưng chỉ dùng việc nhỏ; Bính Ngọ, Nhâm Ngọ, Canh Ngọ an táng nhỏ thứ cát; Mậu Ngọ phạm trùng tang, không dùng.|甲午:0,丙午:0,壬午:0,庚午:0,戊午:-2",
    "7建|-2|Mậu Thân có Thiên xá; Giáp Thân, Nhâm Thân chỉ nên an táng nhưng nguyệt kiến xấu, không dùng; Canh Thân sát nhập trung cung; Bính Thân ngũ hành vô khí, càng xấu.|",
    "7除|-1|Vãng vong; Ất Dậu không có hung tinh, khai sơn, an táng, khởi công, dựng khung, sửa chữa, xuất hành, khai trương, nhập trạch, dời nhà thứ cát; Kỷ Dậu cửu thổ quỷ; Đinh Dậu, Quý Dậu, Tân Dậu xấu.|乙酉:1,丁酉:-2,癸酉:-2,辛酉:-2",
    "7滿|-1|Thiên phú, Thiên tặc; Bính Tuất, Nhâm Tuất phạm Chu tước câu giảo, Bạch hổ nhập trung cung, chiêu kiện tụng, gia đạo suy, bệnh kéo dài, rất kỵ.|丙戌:-2,壬戌:-2",
    "7平|-2|Đằng xà quấn, hại người, kiện tụng, tai họa bất ngờ.|",
    "7定|-1|Bính Tý gặp đất vượng, nhiều cát tinh, nên sửa chữa, an táng, cưới hỏi, khai trương, xuất hành, nhập trạch, động thổ, rất tốt; Canh Tý, Mậu Tý thứ cát; Nhâm Tý, Giáp Tý không nên dùng.|丙子:2,庚子:1,戊子:1,壬子:-2,甲子:-2",
    "7執|-2|Chu tước câu giảo, Đằng xà, Bạch hổ; không nên dùng việc, phạm thì hao tài, hại người; Đinh Sửu, Quý Sửu sát nhập trung cung, tuyệt đối không dùng.|",
    "7破|-2|Giáp Dần chính tứ phế; Canh Dần, Mậu Dần, Bính Dần đều không tốt, chiêu kiện tụng, hao tài; riêng Nhâm Dần có Nguyệt đức, chỉ lợi an táng.|壬寅:0",
    "7危|1|Ất Mão chính tứ phế, xấu; Quý Mão, Đinh Mão có Thiên đức, nhiều cát tinh, nên xây dựng, cưới hỏi, động thổ, khai trương, xuất hành, nhập trạch, nhậm chức, làm kho, chuồng trại; các ngày Mão khác thứ cát.|乙卯:-2,癸卯:2,丁卯:2",
    "7成|0|Thiên hỷ; Nhâm Thìn có Nguyệt đức, cùng Canh Thìn, Bính Thìn là ngày an táng, thứ cát nhưng không nên làm lớn; Mậu Thìn, Giáp Thìn Bạch hổ nhập trung cung, xấu.|壬辰:1,庚辰:1,丙辰:1,戊辰:-2,甲辰:-2",
    "7收|-2|Tiểu hồng sa, Chu tước câu giảo, Đằng xà; mọi việc bất lợi, chiêu kiện tụng, hại người.|",
    "7開|1|Hoàng sa; Nhâm Ngọ có Nguyệt đức, cùng Bính Ngọ, Mậu Ngọ lợi gặp họ hàng, cưới hỏi, sửa chữa, an táng, khai trương, xuất hành, nhập trạch, động thổ; các ngày Ngọ khác thứ cát; riêng Canh Ngọ rất xấu.|壬午:2,丙午:2,戊午:2,庚午:-2",
    "7閉|0|Thiên thành, Thiên tặc; Quý Mùi có Hỏa tinh, Thiên đức, Kỷ Mùi có Hỏa tinh, nên sửa chữa, nhập trạch, dựng khung, xuất hành, khai trương, thứ cát; Tân Mùi, Đinh Mùi việc nhỏ thứ cát; Ất Mùi sát nhập trung cung, rất kỵ ồn ào, đóng đinh trong nhà.|癸未:1,己未:1,乙未:-2",
    "8建|-2|Tiểu hồng sa, ngày ngũ hành tự bại, lại phạm thiên địa chuyển sát; trăm việc đều xấu.|",
    "8除|-1|Canh Tuất có Thiên Nguyệt đức; Mậu Tuất, Giáp Tuất nên khởi công, động thổ, nhập trạch, khai trương, cưới hỏi, thứ cát; Bính Tuất, Nhâm Tuất sát nhập trung cung, mọi việc không nên.|庚戌:1,戊戌:1,甲戌:1,丙戌:-2,壬戌:-2",
    "8滿|1|Thiên phú; Ất Hợi có Văn xương, Đinh Hợi, Kỷ Hợi nhiều cát tinh, lợi xây dựng, động thổ, dựng khung, nhập trạch, cưới hỏi, khai trương, xuất hành, làm lớn phát lớn; Tân Hợi, Quý Hợi không dùng.|乙亥:2,丁亥:2,己亥:2,辛亥:-2,癸亥:-2",
    "8平|-1|Vãng vong, Chu tước câu giảo; Bính Tý, Canh Tý, Mậu Tý lợi xây dựng, cưới hỏi, nhập trạch, xuất hành, động thổ, dùng lại tốt; Giáp Tý có Hỏa tinh nhưng mang khí hắc sát; Nhâm Tý ngũ hành vô khí, không dùng.|丙子:1,庚子:1,戊子:1,壬子:-2",
    "8定|0|Tân Sửu, Quý Sửu, Ất Sửu, Đinh Sửu thứ cát; riêng Kỷ Sửu bất lợi; người chú giải ghi thêm các lịch khác cho Đinh, Quý, Tân, Kỷ Sửu đều có hung sát, chỉ Ất Sửu được nhiều sách cho là tốt.|乙丑:1,己丑:-2",
    "8執|1|Hoàng sa; Canh Dần có Thiên Nguyệt đức và rất nhiều cát tinh, nên xây dựng, cưới hỏi, động thổ, dời nhà, khai trương, xuất hành, rất tốt; các ngày Dần khác thứ cát; Giáp Dần chính tứ phế, xấu.|庚寅:2,甲寅:-2",
    "8破|-1|Thiên tặc; Quý Mão, Kỷ Mão dùng việc thứ cát; các ngày Mão khác phạm Chu tước câu giảo, nguyệt yếm; Ất Mão chính tứ phế cũng xấu.|癸卯:1,己卯:1,乙卯:-2",
    "8危|-1|Nhâm Thìn, Bính Thìn nên phá thổ, khởi công, khai trương, xuất hành, nhập trạch, cưới hỏi, rất tốt; Mậu Thìn, Canh Thìn không tốt; Giáp Thìn sát nhập trung cung, rất xấu.|壬辰:2,丙辰:2,甲辰:-2",
    "8成|1|Thiên hỷ; Ất Tỵ, Kỷ Tỵ nhiều cát tinh, nên cưới hỏi, nhập trạch, khởi công, động thổ, khai trương, xuất hành, xây kho, rất tốt; các ngày Tỵ khác thứ cát.|乙巳:2,己巳:2",
    "8收|-1|Có Phúc sinh nhưng bị kiến phá xung; Nhâm Ngọ có Hỏa tinh, thứ cát; Bính Ngọ việc động thổ, an táng thứ cát; Mậu Ngọ, Canh Ngọ không lợi.|壬午:1,丙午:0",
    "8開|0|Đinh Mùi, Kỷ Mùi, Tân Mùi, Quý Mùi thứ cát, chỉ nên khai sơn, đào đất, an táng; Ất Mùi trăm việc bất lợi.|乙未:-2",
    "8閉|1|Mậu Thân có Thiên xá, Canh Thân, Bính Thân có Thiên Nguyệt đức, nên xuất hành, sửa chữa, động thổ, khởi công, cưới hỏi, nhập trạch, an táng, khai trương, làm kho, chuồng trại, thượng cát; Giáp Thân, Nhâm Thân thứ cát.|戊申:2,庚申:2,丙申:2",
    "9建|-2|Các ngày Tuất bất lợi, dùng thì hao tài, nghèo khó; riêng Bính Tuất có Thiên Nguyệt đức lại tốt.|丙戌:1",
    "9除|1|Thiên thành; Ất Hợi, Đinh Hợi nên xây dựng, khai trương, cưới hỏi, nhập trạch, xuất hành, động thổ, rất tốt; Kỷ Hợi có Hỏa tinh, chỉ tốt cho xây dựng, cưới hỏi; Quý Hợi, Tân Hợi không dùng.|乙亥:2,丁亥:2,癸亥:-2,辛亥:-2",
    "9滿|-1|Hoàng sa, Thiên phú; Bính Tý có Thiên Nguyệt đức và nhiều cát tinh, nên cưới hỏi, khai trương, xuất hành, nhập trạch, động thổ, an táng, rất tốt; Giáp Tý dùng được; Nhâm Tý rất xấu; các ngày Tý khác không nên.|丙子:2,甲子:1,壬子:-2",
    "9平|-2|Tiểu hồng sa; có Phúc sinh nhưng bị xung phá, Chu tước câu giảo, chiêu kiện tụng; việc nhỏ may ra dùng được; Đinh Sửu, Quý Sửu sát nhập trung cung càng xấu.|",
    "9定|1|Bính Dần có Thiên Nguyệt đức, Canh Dần, Mậu Dần nhiều cát tinh, nên xây dựng, cưới hỏi, xuất hành, nhập trạch, khai trương, rất tốt; Nhâm Dần phạm nguyệt yếm, thụ tử; Giáp Dần chính tứ phế, xấu.|丙寅:2,庚寅:2,戊寅:2,壬寅:-2,甲寅:-2",
    "9執|1|Tân Mão, Kỷ Mão nhiều cát tinh, nên cưới hỏi, khai trương, xuất hành, nhập trạch, động thổ, xây kho, rất tốt; các ngày Mão khác thứ cát; Ất Mão chính tứ phế, xấu.|辛卯:2,己卯:2,乙卯:-2",
    "9破|-1|Vãng vong; có Thiên Nguyệt đức, sửa chữa nhỏ thì được; kỵ cưới hỏi, khai trương, nhập trạch, dời nhà; Mậu Thìn, Giáp Thìn sát nhập trung cung, rất xấu.|戊辰:-2,甲辰:-2",
    "9危|0|Ất Tỵ nên an táng, khởi công, cưới hỏi, khai trương, dời nhà, xuất hành, nhập trạch, rất tốt; các ngày Tỵ khác chỉ làm việc nhỏ, không lợi cưới hỏi, dời nhà, khai trương, xuất hành.|乙巳:2",
    "9成|1|Thiên hỷ; Bính Ngọ có Thiên Nguyệt đức và nhiều cát tinh, nên xây dựng, cưới hỏi, nhập trạch, xuất hành, buôn bán, khai trương, động thổ, an táng, toàn cát; các ngày Ngọ khác thứ cát, đều dùng được.|丙午:2",
    "9收|-1|Kỷ Mùi là ngày an táng; Tân Mùi, Quý Mùi dựng khung thứ cát, nhưng không lợi xây dựng, cưới hỏi, xuất hành, nhập trạch, khai trương; Ất Mùi, Đinh Mùi xấu.|己未:0,辛未:0,癸未:0,乙未:-2,丁未:-2",
    "9開|0|Thiên tặc; Mậu Thân có Thiên xá, Giáp Thân nhiều cát tinh, chỉ nên an táng, làm sinh phần; không nên xây dựng, cưới hỏi, nhập trạch, khai trương; Canh Thân Bạch hổ nhập trung cung, rất xấu.|戊申:1,甲申:1,庚申:-2",
    "9閉|-1|Giao mùa thu đông, đều là sát thương; Kỷ Dậu cửu thổ quỷ; Ất Dậu là ngày an táng; các ngày Dậu khác chỉ dùng việc nhỏ; không nên xây dựng, cưới hỏi, nhập trạch, khai trương.|乙酉:0,己酉:-2",
    "10建|-2|Tháng Mười kiến Hợi bất lợi; không nên xây dựng, khai trương, cưới hỏi, nhập trạch, xuất hành, an táng, dùng thì kiện tụng, hại gia trưởng; Ất Hợi, Kỷ Hợi cũng chỉ làm việc nhỏ.|乙亥:0,己亥:0",
    "10除|-1|Tuy ngũ hành vượng tướng nhưng mới giao mùa thu đông, có chuyển sát, không nên dùng nhẹ; Giáp Tý có Thiên xá, không phạm chuyển sát.|甲子:1",
    "10滿|-2|Thiên phú, Thiên thành, Thiên tặc; Đinh Sửu, Quý Sửu sát nhập trung cung, kỵ xây dựng, cưới hỏi, ồn ào, đóng cửa; các ngày Sửu khác chỉ nên an táng.|",
    "10平|-1|Có đáo châu tinh, việc dễ đến cửa quan; Giáp Dần thượng cát; Nhâm Dần, Canh Dần việc nhỏ thứ cát, không làm lớn; các ngày Dần khác xấu.|甲寅:2,壬寅:0,庚寅:0",
    "10定|1|Ất Mão có Thiên đức; Tân Mão, Kỷ Mão nên động thổ, khởi công, dựng khung, cất nóc, cưới hỏi, nhập trạch, xuất hành, khai trương; các ngày Mão khác thứ cát.|乙卯:2,辛卯:2,己卯:2",
    "10執|-1|Giáp Thìn có Thiên Nguyệt đức nhưng chỉ nên sửa lén, xây dựng, cưới hỏi, nhập trạch vẫn bất lợi; Bính Thìn khai sơn, an táng thứ cát; Mậu Thìn sát nhập trung cung, rất xấu.|甲辰:0,丙辰:1,戊辰:-2",
    "10破|-2|Tiểu hồng sa, lại phạm Chu tước câu giảo, mọi việc không nên; riêng Ất Tỵ có Thiên đức, việc nhỏ thứ cát; Đinh Tỵ chính tứ phế, phạm thì tán bại.|乙巳:0",
    "10危|1|Hoàng sa; Giáp Ngọ có Nguyệt đức và nhiều cát tinh, cưới hỏi, khai trương, xây dựng, động thổ, xuất hành, nhập trạch, an táng rất tốt; các ngày Ngọ khác thứ cát; Bính Ngọ chính tứ phế, xấu.|甲午:2,丙午:-2",
    "10成|1|Tháng hợp tam hợp nhưng Ất Mùi sát nhập trung cung, kỵ mọi việc lớn; Quý Mùi có Hỏa tinh, quý nhân tinh, nên xây dựng, cưới hỏi, nạp lễ, xuất hành, thượng cát; các ngày Mùi khác thứ cát.|乙未:-2,癸未:2",
    "10收|-1|Phạm đáo châu tinh, chiêu kiện tụng; riêng Giáp Thân lợi an táng, cưới hỏi, xuất hành, nhập trạch, động thổ, khai trương, xây dựng; Canh Thân thụ tử vô khí, sát nhập trung cung, rất xấu.|甲申:2,庚申:-2",
    "10開|1|Ất Dậu có Thiên đức, là ngày an táng, nên cưới hỏi, nhập trạch, xây dựng, khai trương, thượng cát; Kỷ Dậu cửu thổ quỷ, chỉ an táng, không làm lớn; các ngày Dậu khác thứ cát.|乙酉:2,己酉:0",
    "10閉|-1|Giáp Tuất có Hỏa tinh, Nguyệt đức, nên cưới hỏi, khai trương, xuất hành, nhập trạch nhưng không lợi động thổ, xây dựng, an táng, dời nhà; Bính Tuất, Mậu Tuất trăm việc hỏng.|甲戌:1,丙戌:-2,戊戌:-2",
    "11建|-1|Giáp Tý có Hỏa tinh, Thiên xá nhưng bị nguyệt kiến xung phá, dùng thì kiện tụng; Bính Tý trước lợi sau hại.|",
    "11除|1|Ất Sửu ở đất kim mộ, có cát tinh, nên cưới hỏi, xây dựng, xuất hành, khai trương, động thổ, chặt cây, khai sơn; các ngày Sửu khác thứ cát.|乙丑:2",
    "11滿|1|Hoàng sa, Thiên phú, là thổ ôn nên không động thổ; có Phúc tinh và nhiều cát tinh, nên cưới hỏi, nhập trạch, xây dựng, an táng, xuất hành, khai trương; Nhâm Dần, Mậu Dần thượng cát.|壬寅:2,戊寅:2",
    "11平|-2|Thiên tặc; Tân Mão có Hỏa tinh nhưng phạm Chu tước câu giảo, chiêu kiện tụng, hao tài, tranh chấp; riêng Ất Mão thứ cát; các ngày Mão khác chủ bất hòa, rất xấu.|乙卯:1,辛卯:-1",
    "11定|-1|Có thiên la địa võng, quý nhân không đến, sát nhập trung cung; riêng Nhâm Thìn có Thiên đức và nhiều cát tinh, chỉ nên an táng, lắp cửa, cưới hỏi, nhập trạch, việc khác thận trọng.|壬辰:1",
    "11執|1|Ất Tỵ, Quý Tỵ, Kỷ Tỵ nhiều cát tinh, nên an táng, lắp cửa, khởi công, động thổ, cưới hỏi, nhập trạch, xuất hành, khai trương, rất tốt; Tân Tỵ thứ cát; Đinh Tỵ chính tứ phế, xấu.|乙巳:2,癸巳:2,己巳:2,丁巳:-2",
    "11破|-2|Thiên tặc, nguyệt kiến xung phá, chiêu dịch bệnh, hại gia súc; Nhâm Ngọ có Hỏa tinh, Nguyệt đức, chỉ dùng việc nhỏ khi gấp; Bính Ngọ chính tứ phế.|壬午:0",
    "11危|-1|Đinh Mùi trăm việc toàn cát; Kỷ Mùi an táng thứ cát; Tân Mùi, Quý Mùi mọi việc bất lợi; Ất Mùi sát nhập trung cung càng xấu.|丁未:2,己未:1,乙未:-2",
    "11成|-1|Thiên hỷ; Nhâm Thân có Thiên Nguyệt đức, Giáp Thân có khí, nhiều cát tinh, mọi việc thuận, rất tốt; Canh Thân chỉ nên an táng, sửa nhỏ ngoài nhà, làm lớn thì thấy họa; Bính Thân dùng thì rất kỵ.|壬申:2,甲申:2,庚申:0,丙申:-2",
    "11收|-1|Tiểu hồng sa, đáo châu tinh; chỉ an táng thứ cát; kỵ xây dựng, khai trương, xuất hành, nhập trạch, cưới hỏi, phạm thì kiện tụng, hao tài.|",
    "11開|0|Vãng vong; chỉ dùng an táng nhỏ khi gấp, thứ cát; Bính Tuất, Nhâm Tuất sát nhập trung cung, mọi việc kỵ; Giáp Tuất là ngày sửa lén, dùng được.|丙戌:-2,壬戌:-2,甲戌:1",
    "11閉|1|Ất Hợi, Kỷ Hợi có Văn xương và rất nhiều cát tinh, nên xây dựng, trăm việc đều tốt; Đinh Hợi thứ cát; Quý Hợi, Tân Hợi không dùng.|乙亥:2,己亥:2,丁亥:1,癸亥:-2,辛亥:-2",
    "12建|0|Vãng vong, Hồng sa; Ất Sửu, Kỷ Sửu nên khai sơn, khởi công, động thổ, cưới hỏi, khai trương, xuất hành, nhập trạch, thứ cát; Đinh Sửu sát nhập trung cung, kỵ ồn ào, cưới hỏi; Quý Sửu hại người, xấu.|乙丑:1,己丑:1,丁丑:-2,癸丑:-2",
    "12除|1|Canh Dần có Hỏa tinh, Thiên Nguyệt đức; Giáp Dần, Bính Dần, Nhâm Dần nhiều cát tinh, nên xây dựng, cưới hỏi, an táng, nhập trạch, khai trương, xuất hành, mọi việc thuận; Mậu Dần thứ cát.|庚寅:2,甲寅:2,丙寅:2,壬寅:2,戊寅:1",
    "12滿|-1|Thiên phú, thổ ôn, không nên động thổ; ngày Mão dùng cho hỏi cưới thì hơi tốt nhưng có điều nghi; riêng Tân Mão xây dựng, khởi công thứ cát.|辛卯:1",
    "12平|-1|Có đáo châu tinh; Nhâm Thìn nên an táng, cưới hỏi, động thổ, xuất hành, nhập trạch, thứ cát; Canh Thìn có Thiên Nguyệt đức, việc nhỏ thứ cát; Mậu Thìn sát nhập trung cung, xấu.|壬辰:1,庚辰:0,戊辰:-2",
    "12定|-1|Thiên thành nhưng có quan phù, là ngày tử khí; Quý Tỵ chỉ khai sơn thứ cát, cưới hỏi, khai trương, xuất hành, nhập trạch không nên; Đinh Tỵ chính tứ phế, xấu.|癸巳:0,丁巳:-2",
    "12執|1|Canh Ngọ có Thiên Nguyệt đức và nhiều cát tinh, lợi con cháu, gia đạo, ruộng đất; Nhâm Ngọ cũng tốt; các ngày Ngọ khác thứ cát; Bính Ngọ chính tứ phế, xấu.|庚午:2,壬午:2,丙午:-2",
    "12破|-1|Đinh Mùi, Quý Mùi có Văn xương, nên động thổ, khởi công, xuất hành, nhập trạch, cưới hỏi, khai trương, trăm việc rất tốt; Kỷ Mùi, Tân Mùi sát nhập trung cung, xấu; Ất Mùi cũng bất lợi.|丁未:2,癸未:2,己未:-2,辛未:-2",
    "12危|0|Canh Thân có Thiên Nguyệt đức, nên sửa chữa, an táng, việc nhỏ thứ cát, nhưng sát nhập trung cung, không làm lớn; Giáp Thân xây dựng, an táng tốt; Bính Thân, Nhâm Thân chỉ nên an táng.|甲申:1",
    "12成|1|Thiên hỷ; Kỷ Dậu, Quý Dậu kim vượng, Ất Dậu thủy tịnh, nhiều cát tinh, lợi cưới hỏi, xây dựng, khai trương, nhập trạch, an táng, toàn cát; Đinh Dậu an táng rất tốt, việc khác thứ cát; Tân Dậu thứ cát.|己酉:2,癸酉:2,乙酉:2",
    "12收|-1|Có đáo châu tinh; Canh Tuất có Thiên Nguyệt đức, trước có khẩu thiệt sau tốt; Giáp Tuất là ngày sửa lén, dùng được; Bính Tuất, Nhâm Tuất sát nhập trung cung, trăm việc kỵ; Mậu Tuất cũng không dùng.|庚戌:1,甲戌:1,丙戌:-2,壬戌:-2,戊戌:-2",
    "12開|1|Thiên tặc, nguyệt yếm; Ất Hợi có Văn xương, Kỷ Hợi có Hỏa tinh, nên dựng khung, cưới hỏi, khai trương, nhập trạch, xuất hành, toàn cát; Đinh Hợi cũng dùng được; Tân Hợi, Quý Hợi không dùng.|乙亥:2,己亥:2,辛亥:-2,癸亥:-2",
    "12閉|-1|Hoàng sa; Canh Tý có Thiên Nguyệt đức nhưng gặp thiên địa chuyển sát; Nhâm Tý, Bính Tý kỵ động thổ, rất xấu; Giáp Tý có Thiên xá, cùng Mậu Tý sửa nhỏ thì tốt, làm lớn thì họa.|壬子:-2,丙子:-2,甲子:0,戊子:0",
  ];
  const BANG = {};
  for (const d of DATA) {
    const [k, muc, loi, rieng] = d.split("|");
    const r = {};
    if (rieng) for (const x of rieng.split(",")) { const [cc, m] = x.split(":"); r[cc] = Number(m); }
    BANG[k] = { muc: Number(muc), loi, rieng: r };
  }
  /** thangChi, ngayCan, ngayChi theo chỉ số 0 (Tý = 0, Giáp = 0). */
  function tra(thangChi, ngayCan, ngayChi) {
    const thang = ((thangChi - 2 + 12) % 12) + 1;
    const t = (ngayChi - thangChi + 12) % 12;
    const muc = BANG[thang + TRUC[t]];
    const canChi = CAN[ngayCan] + CHI[ngayChi];
    const rieng = Object.prototype.hasOwnProperty.call(muc.rieng, canChi);
    const m = rieng ? muc.rieng[canChi] : muc.muc;
    return { thang, truc: TRUC_VI[t], canChi, muc: m, nhan: MUC[String(m)], rieng, loi: muc.loi };
  }
  const sanSang = () => CHO_DOI_CHIEU.length === 0;
  return { BANG, TRUC, TRUC_VI, MUC, CHO_DOI_CHIEU, tra, sanSang };
});
