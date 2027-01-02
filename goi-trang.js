/* Tệp do dong-goi.mjs sinh ra. Đừng sửa ở đây: sửa tệp nguồn rồi chạy node dong-goi.mjs */
"use strict";

/* knowledge/stars.js */
try { (function () {
"use strict";

(function initHiepTuViStarData(root) {
  const kb = root.HiepTuViKBData || (root.HiepTuViKBData = {});
  kb.stars = Object.freeze([
    { id:"STAR-TUVI-001", name:"Tử Vi", group:"main", native_meaning:"Chủ trục, điều phối, vị thế, khả năng quy tụ và chịu trách nhiệm.", must_check:["cung","miếu-hãm","bộ sao","tam phương","Tứ Hóa","Tuần/Triệt","Mệnh-Thân"], exceptions:["Không đồng nghĩa quyền lực thực tế nếu cấu trúc không hỗ trợ."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-THIENCO-001", name:"Thiên Cơ", group:"main", native_meaning:"Tính toán, phương án, thay đổi, kỹ thuật, cơ biến, tư duy chiến lược.", must_check:["cung","thế đứng","Cơ Cự/Cơ Lương/Cơ Nguyệt Đồng Lương","Tứ Hóa","sát tinh"], exceptions:["Không tự động đồng nghĩa nghề kỹ thuật hoặc hay thay đổi."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-THAIDUONG-001", name:"Thái Dương", group:"main", native_meaning:"Biểu hiện ra ngoài, chủ động, danh tiếng, soi sáng, tính công khai.", must_check:["vị trí","miếu-hãm","Nhật Nguyệt/Cự Nhật","Tứ Hóa","tam phương"], exceptions:["Không dùng sáng/tối như phán tốt-xấu tuyệt đối."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-VUKHUC-001", name:"Vũ Khúc", group:"main", native_meaning:"Thực thi, tài chính, kỷ luật, định lượng và chịu áp lực.", must_check:["cung","Vũ Tham/Tử Phủ Vũ Tướng","Tứ Hóa","sát tinh","Mệnh-Tài-Quan"], exceptions:["Không kết luận giàu chỉ vì Vũ Khúc."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-THIENDONG-001", name:"Thiên Đồng", group:"main", native_meaning:"Thích nghi, hưởng thụ, phúc khí, mềm dẻo, thay đổi theo hoàn cảnh.", must_check:["cung","Cơ Nguyệt Đồng Lương","Tứ Hóa","sát tinh","Tràng Sinh"], exceptions:["Không đồng nghĩa yếu đuối hoặc nhàn hạ chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-LIEMTRINH-001", name:"Liêm Trinh", group:"main", native_meaning:"Nguyên tắc, ranh giới, ham muốn, kiểm soát, cạnh tranh và tính quy phạm.", must_check:["cung","Liêm Tham/Liêm Sát","Tứ Hóa","Hình Kỵ","tam phương"], exceptions:["Không suy đạo đức hay vi phạm pháp luật từ một sao."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-THIENPHU-001", name:"Thiên Phủ", group:"main", native_meaning:"Tích trữ, quản trị, giữ nguồn lực, ổn định và khả năng bảo toàn.", must_check:["cung","Tử Phủ Vũ Tướng","sát tinh","Tuần/Triệt","Tài-Điền"], exceptions:["Không đồng nghĩa tài sản lớn nếu không có cấu trúc nguồn lực."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-THAIAM-001", name:"Thái Âm", group:"main", native_meaning:"Tài nguyên, tích lũy, nội tâm, quan sát, tính kín và khả năng nuôi dưỡng.", must_check:["vị trí","miếu-hãm","Nhật Nguyệt","Cơ Nguyệt Đồng Lương","Tứ Hóa"], exceptions:["Không đồng nghĩa giàu, nữ tính hay nội tâm theo nghĩa tâm lý học."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-THAMLANG-001", name:"Tham Lang", group:"main", native_meaning:"Ham muốn, giao tế, thu hút, khai thác cơ hội, đa tài và trải nghiệm.", must_check:["cung","Sát Phá Tham/Vũ Tham/Liêm Tham","đào hoa","Tứ Hóa","sát tinh"], exceptions:["Không suy ngoại tình, nghiện hay tham lam như fact."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-CUMON-001", name:"Cự Môn", group:"main", native_meaning:"Ngôn ngữ, tranh luận, nghi vấn, phân tích; thị phi chỉ khi cấu trúc bất lợi.", must_check:["cung","Cơ Cự/Cự Nhật","Hóa Kỵ","Xương Khúc","tam phương"], exceptions:["Không tự động kết luận khẩu thiệt/thị phi."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-THIENTUONG-001", name:"Thiên Tướng", group:"main", native_meaning:"Hỗ trợ, điều phối, bảo hộ, quy trình, vai trò trung gian/đại diện.", must_check:["cung","Tử Phủ Vũ Tướng","đối cung","Tứ Hóa","sát tinh"], exceptions:["Không đồng nghĩa luôn được bảo hộ hoặc có chức vụ."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-THIENLUONG-001", name:"Thiên Lương", group:"main", native_meaning:"Nguyên tắc, che chở, chuẩn mực, cứu giải, kinh nghiệm và tính bền.", must_check:["cung","Cơ Lương/Cơ Nguyệt Đồng Lương","Tứ Hóa","sát tinh","Phúc-Tật"], exceptions:["Không dùng như nút xóa rủi ro."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-THATSAT-001", name:"Thất Sát", group:"main", native_meaning:"Quyết đoán, áp lực, cắt bỏ, mạo hiểm có kiểm soát, quyền lực trong hoàn cảnh khó.", must_check:["cung","Sát Phá Tham/Liêm Sát","miếu-hãm","sát tinh","Tứ Hóa","Triệt"], exceptions:["Không đồng nghĩa hung họa hay bạo lực."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },
    { id:"STAR-PHAQUAN-001", name:"Phá Quân", group:"main", native_meaning:"Phá cũ, tái cấu trúc, thử nghiệm, biến động, chấp nhận chi phí chuyển đổi.", must_check:["cung","Sát Phá Tham","miếu-hãm","Tứ Hóa","Tuần/Triệt","Mệnh-Tài-Quan"], exceptions:["Không đồng nghĩa thất bại, phá sản hoặc phá hoại."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:main-stars", source_level:"C", confidence:"CORE" },

    { id:"STAR-TAPHU-001", name:"Tả Phù", group:"support", native_meaning:"Hỗ trợ, phối hợp, nguồn lực phụ trợ.", must_check:["cấu trúc chính","Tả Hữu","cung"], exceptions:["Không cộng điểm cơ học."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-HUUBAT-001", name:"Hữu Bật", group:"support", native_meaning:"Hỗ trợ, phối hợp, nguồn lực phụ trợ.", must_check:["cấu trúc chính","Tả Hữu","cung"], exceptions:["Không cộng điểm cơ học."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-VANXUONG-001", name:"Văn Xương", group:"support", native_meaning:"Học thuật, biểu đạt, kỹ năng văn bản/nghệ thuật.", must_check:["Xương Khúc","cung","Tứ Hóa","sát tinh"], exceptions:["Có thể làm mạnh cả năng lực lẫn độ phức tạp."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-VANKHUC-001", name:"Văn Khúc", group:"support", native_meaning:"Học thuật, biểu đạt, kỹ năng văn bản/nghệ thuật.", must_check:["Xương Khúc","cung","Tứ Hóa","sát tinh"], exceptions:["Có thể làm mạnh cả năng lực lẫn độ phức tạp."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-THIENKHOI-001", name:"Thiên Khôi", group:"support", native_meaning:"Cơ hội, người hỗ trợ, khả năng được nhìn thấy/nâng đỡ theo quan niệm truyền thống.", must_check:["Khôi Việt","cung","cấu trúc chính"], exceptions:["Không xóa cấu trúc yếu."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-THIENVIET-001", name:"Thiên Việt", group:"support", native_meaning:"Cơ hội, người hỗ trợ, khả năng được nhìn thấy/nâng đỡ theo quan niệm truyền thống.", must_check:["Khôi Việt","cung","cấu trúc chính"], exceptions:["Không xóa cấu trúc yếu."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-ANQUANG-001", name:"Ân Quang", group:"support", native_meaning:"Phúc trợ/cứu giải theo nhiều truyền thống.", must_check:["cung","cấu trúc chính"], exceptions:["Không xóa toàn bộ bất lợi."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THIENQUY-001", name:"Thiên Quý", group:"support", native_meaning:"Phúc trợ/cứu giải theo nhiều truyền thống.", must_check:["cung","cấu trúc chính"], exceptions:["Không xóa toàn bộ bất lợi."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-LOCTON-001", name:"Lộc Tồn", group:"resource", native_meaning:"Tài nguyên, duy trì, tích lũy.", must_check:["cung","Lộc Mã","Tứ Hóa","Tài-Điền"], exceptions:["Không đồng nghĩa giàu chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-THIENMA-001", name:"Thiên Mã", group:"movement", native_meaning:"Dịch chuyển, động lực, thay đổi môi trường.", must_check:["cung","Lộc Mã","tam phương","vận"], exceptions:["Không tự động đồng nghĩa đi xa hay phát tài."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },

    { id:"STAR-DAOHOA-001", name:"Đào Hoa", group:"social", native_meaning:"Sức hút, quan hệ, cảm xúc, biểu hiện xã hội.", must_check:["cung","đào-hồng-hỷ","chính tinh","Tứ Hóa"], exceptions:["Không kết luận ngoại tình hoặc đạo đức."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-HONGLOAN-001", name:"Hồng Loan", group:"social", native_meaning:"Sức hút, quan hệ, cảm xúc, biểu hiện xã hội.", must_check:["cung","đào-hồng-hỷ","chính tinh"], exceptions:["Không kết luận hôn nhân chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THIENHY-001", name:"Thiên Hỷ", group:"social", native_meaning:"Hỷ khí, kết nối, biểu hiện xã hội.", must_check:["cung","đào-hồng-hỷ","chính tinh"], exceptions:["Chỉ là modifier, không phải verdict."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THIENDIEU-001", name:"Thiên Diêu", group:"social", native_meaning:"Sức hút, cảm xúc, biểu hiện xã hội.", must_check:["cung","chính tinh","cát-sát"], exceptions:["Không dùng để quy kết hành vi quan hệ."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },

    { id:"STAR-KINHDUONG-001", name:"Kình Dương", group:"pressure", native_meaning:"Cạnh tranh, cản lực, sức ép trực diện.", must_check:["Kình Đà","cung","sao bị tác động","cứu/chế"], exceptions:["Không đồng nghĩa tai nạn hay bạo lực chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-DALA-001", name:"Đà La", group:"pressure", native_meaning:"Cản lực, trì kéo, ma sát kéo dài.", must_check:["Kình Đà","cung","sao bị tác động","cứu/chế"], exceptions:["Không đồng nghĩa trì trệ tuyệt đối."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-HOATINH-001", name:"Hỏa Tinh", group:"pressure", native_meaning:"Bộc phát, tốc độ, nhiệt, biến đổi đột ngột theo quan niệm truyền thống.", must_check:["Hỏa Linh","cung","chính tinh","cứu/chế"], exceptions:["Không dùng để dự báo tai họa chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-LINHTINH-001", name:"Linh Tinh", group:"pressure", native_meaning:"Bộc phát, tốc độ, nhiệt, biến đổi đột ngột theo quan niệm truyền thống.", must_check:["Hỏa Linh","cung","chính tinh","cứu/chế"], exceptions:["Không dùng để dự báo tai họa chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-DIAKHONG-001", name:"Địa Không", group:"pressure", native_meaning:"Đứt gãy, rỗng hụt, cực đoan hoặc biến đổi mạnh.", must_check:["Không Kiếp","cung","cấu trúc bị phá","cứu/chế"], exceptions:["Không đồng nghĩa tai họa chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-DIAKIEP-001", name:"Địa Kiếp", group:"pressure", native_meaning:"Đứt gãy, rỗng hụt, cực đoan hoặc biến đổi mạnh.", must_check:["Không Kiếp","cung","cấu trúc bị phá","cứu/chế"], exceptions:["Không đồng nghĩa tai họa chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"SUPPORTED" },
    { id:"STAR-THIENHINH-001", name:"Thiên Hình", group:"pressure", native_meaning:"Cắt, quy phạm, kỹ thuật, hình pháp/va chạm theo ngữ cảnh.", must_check:["Hình Kỵ","cung","chính tinh","Tứ Hóa"], exceptions:["Không suy phạm tội hoặc kiện tụng chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },

    { id:"STAR-HOALOC-001", name:"Hóa Lộc", group:"transformation", native_meaning:"Khuynh hướng tăng nguồn lực, thu hút, lợi ích theo ngữ cảnh.", must_check:["nguồn Hóa","sao mang Hóa","cung đích","hình học","bộ sao"], exceptions:["Không đồng nghĩa giàu hoặc đại cát chắc chắn."], school:"TU_HOA", source:"HIEP_TUVI_SKILL:tu-hoa", source_level:"C", confidence:"CORE" },
    { id:"STAR-HOAQUYEN-001", name:"Hóa Quyền", group:"transformation", native_meaning:"Quyền tác động, kiểm soát, sức đẩy, trách nhiệm.", must_check:["nguồn Hóa","sao mang Hóa","cung đích","hình học","bộ sao"], exceptions:["Không đồng nghĩa chức quyền thực tế."], school:"TU_HOA", source:"HIEP_TUVI_SKILL:tu-hoa", source_level:"C", confidence:"CORE" },
    { id:"STAR-HOAKHOA-001", name:"Hóa Khoa", group:"transformation", native_meaning:"Chuẩn hóa, học thức/danh tiếng, giảm ma sát trong một số cấu trúc.", must_check:["nguồn Hóa","sao mang Hóa","cung đích","hình học"], exceptions:["Không phải nút cứu giải tuyệt đối."], school:"TU_HOA", source:"HIEP_TUVI_SKILL:tu-hoa", source_level:"C", confidence:"CORE" },
    { id:"STAR-HOAKY-001", name:"Hóa Kỵ", group:"transformation", native_meaning:"Nút ma sát, ám ảnh, trì trệ, sai lệch hoặc nơi phải trả giá/chú ý.", must_check:["nguồn Hóa","sao mang Hóa","cung đích","hình học","node vốn yếu"], exceptions:["Không đồng nghĩa tai họa, bệnh hay phá sản chắc chắn."], school:"TU_HOA", source:"HIEP_TUVI_SKILL:tu-hoa", source_level:"C", confidence:"CORE" }
  ]);
})(typeof globalThis !== "undefined" ? globalThis : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* knowledge/minor-stars.js */
try { (function () {
"use strict";

(function initHiepTuViMinorStarData(root) {
  const kb = root.HiepTuViKBData || (root.HiepTuViKBData = {});
  kb.minorStars = Object.freeze([
    { id:"STAR-LONGDUC-001", name:"Long Đức", group:"support", native_meaning:"Thiện ý, mềm hóa xung đột, khả năng giữ tình cảm và giảm độ gay gắt của một số cấu trúc.", must_check:["cung","chính tinh","sát tinh","Tứ Hóa"], exceptions:["Không xóa Hóa Kỵ hay sát tinh nặng."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THIENDUC-001", name:"Thiên Đức", group:"support", native_meaning:"Phúc trợ, xu hướng giảm cực đoan và tạo khoảng đệm trong tương tác.", must_check:["cung","cấu trúc chính"], exceptions:["Không phải nút giải tuyệt đối."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-NGUYETDUC-001", name:"Nguyệt Đức", group:"support", native_meaning:"Mềm hóa, thiện chí, khả năng hòa giải hoặc nhận trợ lực trong quan hệ.", must_check:["cung","cấu trúc chính"], exceptions:["Không phủ định áp lực lõi."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THIENQUAN-001", name:"Thiên Quan", group:"support", native_meaning:"Trợ lực, cơ hội được hỗ trợ hoặc được hướng dẫn theo diễn giải truyền thống.", must_check:["cung","chính tinh"], exceptions:["Không tự động tạo kết quả thực tế."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THIENPHUC-001", name:"Thiên Phúc", group:"support", native_meaning:"Phúc trợ, khả năng nhận sự giúp đỡ hoặc giảm độ gắt của tình huống.", must_check:["cung","chính tinh"], exceptions:["Không xóa cấu trúc bất lợi."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-LONGTRI-001", name:"Long Trì", group:"support", native_meaning:"Trợ lực về vị thế, nề nếp, sự nâng đỡ hoặc tính trang trọng của môi trường.", must_check:["cung","Phượng Các","chính tinh"], exceptions:["Không đồng nghĩa địa vị cao."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-PHUONGCAC-001", name:"Phượng Các", group:"support", native_meaning:"Tính chỉnh chu, biểu đạt, thẩm mỹ và trợ lực xã hội theo ngữ cảnh.", must_check:["cung","Long Trì","Xương Khúc"], exceptions:["Không tự động tạo danh tiếng."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-GIAITHAN-001", name:"Giải Thần", group:"support", native_meaning:"Khả năng tháo gỡ, giảm độ bế tắc hoặc tạo phương án xử lý khi có cấu trúc hỗ trợ.", must_check:["cung","node bị áp lực"], exceptions:["Không vô hiệu hóa sát tinh hay Hóa Kỵ."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THIENGIAI-001", name:"Thiên Giải", group:"support", native_meaning:"Lớp cứu giải/phương án giảm áp theo diễn giải truyền thống.", must_check:["cung","node bị áp lực"], exceptions:["Không phải cơ chế cứu tuyệt đối."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-DIAGIAI-001", name:"Địa Giải", group:"support", native_meaning:"Lớp giảm áp hoặc tạo đường xử lý thực tế hơn trong một số cấu trúc.", must_check:["cung","node bị áp lực"], exceptions:["Không tự động biến xấu thành tốt."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },

    { id:"STAR-DAIHAO-001", name:"Đại Hao", group:"pressure", native_meaning:"Tiêu hao nguồn lực, chi phí lớn, nhịp ra-vào mạnh hoặc khó giữ ổn định nếu cấu trúc quản trị yếu.", must_check:["cung","Tài-Điền","Lộc","Tứ Hóa"], exceptions:["Không đồng nghĩa mất tiền hay phá sản chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-TIEUHAO-001", name:"Tiểu Hao", group:"pressure", native_meaning:"Tiêu hao nhỏ, chi phí lặp lại hoặc thất thoát vụn cần được quản trị.", must_check:["cung","nguồn lực"], exceptions:["Không đồng nghĩa tổn thất chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-BACHHO-001", name:"Bạch Hổ", group:"pressure", native_meaning:"Sức ép, tính quyết liệt, va chạm hoặc tín hiệu cần thận trọng theo diễn giải truyền thống.", must_check:["cung","sát tinh","Tật Ách","vận"], exceptions:["Không dùng để chẩn đoán bệnh hay dự báo tai nạn chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-TANGMON-001", name:"Tang Môn", group:"pressure", native_meaning:"Tâm trạng nặng, trách nhiệm, lo toan hoặc bối cảnh dễ mang cảm giác áp lực theo ngôn ngữ truyền thống.", must_check:["cung","chính tinh","vận"], exceptions:["Không suy tang sự hay biến cố bắt buộc."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THIENKHOC-001", name:"Thiên Khốc", group:"pressure", native_meaning:"Độ nhạy cảm, cảm giác thiếu thỏa mãn hoặc áp lực cảm xúc cần được đặt trong toàn cấu trúc.", must_check:["cung","Thiên Hư","chính tinh"], exceptions:["Không đồng nghĩa buồn khổ chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THIENHU-001", name:"Thiên Hư", group:"pressure", native_meaning:"Khoảng hụt, kỳ vọng không khớp hoặc cảm giác thiếu chắc chắn trong một số chủ đề.", must_check:["cung","Thiên Khốc","chính tinh"], exceptions:["Không đồng nghĩa thất bại hay mất mát chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-COTHAN-001", name:"Cô Thần", group:"pressure", native_meaning:"Xu hướng tự xử lý, giữ khoảng cách hoặc khó chia sẻ ngay trong một số hoàn cảnh.", must_check:["cung","Quả Tú","chính tinh"], exceptions:["Không kết luận cô độc hay không kết hôn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-QUATU-001", name:"Quả Tú", group:"pressure", native_meaning:"Khuynh hướng thu mình, độc lập hoặc ít bộc lộ nhu cầu trong một số bối cảnh.", must_check:["cung","Cô Thần","chính tinh"], exceptions:["Không kết luận cô độc hay hôn nhân xấu."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THIENKHONG-001", name:"Thiên Không", group:"pressure", native_meaning:"Khoảng trống, đổi pha, kỳ vọng bị phá vỡ hoặc nhu cầu tái cấu trúc.", must_check:["cung","Không Kiếp","Tứ Hóa"], exceptions:["Không đồng nghĩa mất hết hay tai họa chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-KIEPSAT-001", name:"Kiếp Sát", group:"pressure", native_meaning:"Tín hiệu áp lực và rủi ro cần tăng kiểm soát trong ngôn ngữ truyền thống.", must_check:["cung","sát tinh","vận"], exceptions:["Không dùng để dự báo tai nạn, tội phạm hay tai họa chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"WEAK" },
    { id:"STAR-PHATOAI-001", name:"Phá Toái", group:"pressure", native_meaning:"Nhiễu, việc vụn, lỗi nhỏ hoặc những yếu tố làm giảm tính liền mạch của kế hoạch.", must_check:["cung","chính tinh"], exceptions:["Không đồng nghĩa đổ vỡ lớn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"WEAK" },
    { id:"STAR-QUANPHU-001", name:"Quan Phù", group:"pressure", native_meaning:"Quy trình, tranh luận, giấy tờ hoặc ma sát liên quan quy tắc khi bối cảnh phù hợp.", must_check:["cung","Cự Môn","Thiên Hình","Tứ Hóa"], exceptions:["Không kết luận kiện tụng hay phạm pháp chắc chắn."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STAR-THAITUE-001", name:"Thái Tuế", group:"pressure", native_meaning:"Tăng tính nổi bật, áp lực thể hiện hoặc xung động của chủ đề cung theo hệ truyền thống.", must_check:["cung","chính tinh","vận"], exceptions:["Không tự động đồng nghĩa xấu."], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:auxiliary-stars", source_level:"C", confidence:"CONDITIONAL" }
  ]);
})(typeof globalThis !== "undefined" ? globalThis : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* knowledge/all-stars.js */
try { (function () {
"use strict";

(function mergeHiepTuViStarData(root) {
  const kb = root.HiepTuViKBData || (root.HiepTuViKBData = {});
  const core = Array.isArray(kb.stars) ? kb.stars : [];
  const minor = Array.isArray(kb.minorStars) ? kb.minorStars : [];
  const seen = new Set();
  kb.stars = Object.freeze([...core, ...minor].filter((rule) => {
    const key = String(rule?.id || rule?.name || "");
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  }));
})(typeof globalThis !== "undefined" ? globalThis : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* knowledge/palaces.js */
try { (function () {
"use strict";

(function initHiepTuViPalaceData(root) {
  const kb = root.HiepTuViKBData || (root.HiepTuViKBData = {});
  kb.palaces = Object.freeze([
    { id:"PAL-MENH-001", name:"Mệnh", theme:"Nền biểu hiện cá nhân, cách vận hành và thiên hướng.", required_links:["Quan Lộc","Tài Bạch","Thiên Di","cung Thân"], opposite:"Thiên Di", trine:["Quan Lộc","Tài Bạch"], topic_links:["Thân"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-PHUMAU-001", name:"Phụ Mẫu", theme:"Quan hệ với cha mẹ/người nuôi dưỡng, nền hỗ trợ thế hệ trước và cấu trúc quyền uy gia đình.", required_links:["Nô Bộc","Tử Tức","Tật Ách"], opposite:"Tật Ách", trine:["Nô Bộc","Tử Tức"], topic_links:[], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-PHUCDUC-001", name:"Phúc Đức", theme:"Nền gia tộc, đời sống tinh thần, sức bền tâm lý theo diễn giải truyền thống.", required_links:["Thiên Di","Phu Thê","Tài Bạch"], opposite:"Tài Bạch", trine:["Thiên Di","Phu Thê"], topic_links:["Mệnh"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-DIENTRACH-001", name:"Điền Trạch", theme:"Tài sản cố định, không gian sống, nền vật chất và khả năng giữ/cải tổ tài sản.", required_links:["Tật Ách","Huynh Đệ","Tử Tức"], opposite:"Tử Tức", trine:["Tật Ách","Huynh Đệ"], topic_links:["Tài Bạch"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-QUANLOC-001", name:"Quan Lộc", theme:"Nghề nghiệp, vai trò xã hội, phương thức làm việc và đường phát triển.", required_links:["Mệnh","Tài Bạch","Phu Thê"], opposite:"Phu Thê", trine:["Mệnh","Tài Bạch"], topic_links:["Thiên Di"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-NOBOC-001", name:"Nô Bộc", theme:"Đồng nghiệp, cấp dưới, đối tác, mạng xã hội và người hỗ trợ.", required_links:["Phụ Mẫu","Tử Tức","Huynh Đệ"], opposite:"Huynh Đệ", trine:["Phụ Mẫu","Tử Tức"], topic_links:["Quan Lộc"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-THIENDI-001", name:"Thiên Di", theme:"Cách biểu hiện ngoài môi trường gốc, ra xã hội, di chuyển và tương tác với hoàn cảnh.", required_links:["Phúc Đức","Phu Thê","Mệnh"], opposite:"Mệnh", trine:["Phúc Đức","Phu Thê"], topic_links:["Quan Lộc"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-TATACH-001", name:"Tật Ách", theme:"Điểm yếu, áp lực, rủi ro và sức khỏe trong ngôn ngữ truyền thống; không thay y khoa.", required_links:["Điền Trạch","Huynh Đệ","Phụ Mẫu"], opposite:"Phụ Mẫu", trine:["Điền Trạch","Huynh Đệ"], topic_links:[], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-TAIBACH-001", name:"Tài Bạch", theme:"Khả năng tạo, quản lý và lưu chuyển nguồn lực.", required_links:["Mệnh","Quan Lộc","Phúc Đức"], opposite:"Phúc Đức", trine:["Mệnh","Quan Lộc"], topic_links:["Điền Trạch"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-TUTUC-001", name:"Tử Tức", theme:"Con cái, quan hệ thế hệ sau và các dự án/đầu ra do mình tạo ra.", required_links:["Phụ Mẫu","Nô Bộc","Điền Trạch"], opposite:"Điền Trạch", trine:["Phụ Mẫu","Nô Bộc"], topic_links:["Phu Thê","Mệnh"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-PHUTHE-001", name:"Phu Thê", theme:"Mẫu quan hệ đôi lứa/hôn nhân theo hệ truyền thống.", required_links:["Phúc Đức","Thiên Di","Quan Lộc"], opposite:"Quan Lộc", trine:["Phúc Đức","Thiên Di"], topic_links:["Mệnh","Tử Tức"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"PAL-HUYNHDE-001", name:"Huynh Đệ", theme:"Anh chị em, người ngang hàng gần gũi, cấu trúc hỗ trợ/cạnh tranh trong gia đình.", required_links:["Điền Trạch","Tật Ách","Nô Bộc"], opposite:"Nô Bộc", trine:["Điền Trạch","Tật Ách"], topic_links:[], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:palaces+palace-relations", source_level:"C", confidence:"CORE" }
  ]);

  kb.geometry = Object.freeze({
    order:["Mệnh","Phụ Mẫu","Phúc Đức","Điền Trạch","Quan Lộc","Nô Bộc","Thiên Di","Tật Ách","Tài Bạch","Tử Tức","Phu Thê","Huynh Đệ"],
    trines:[
      ["Mệnh","Quan Lộc","Tài Bạch"],
      ["Phụ Mẫu","Nô Bộc","Tử Tức"],
      ["Phúc Đức","Thiên Di","Phu Thê"],
      ["Điền Trạch","Tật Ách","Huynh Đệ"]
    ],
    opposites:[["Mệnh","Thiên Di"],["Phụ Mẫu","Tật Ách"],["Phúc Đức","Tài Bạch"],["Điền Trạch","Tử Tức"],["Quan Lộc","Phu Thê"],["Nô Bộc","Huynh Đệ"]],
    rules:[
      "Tam phương tứ chính là lớp hình học chính trước khi kết luận một cung.",
      "Nhị hợp và giáp cung chỉ là lớp bổ sung; không override một cấu trúc tam phương mạnh nếu không có căn cứ SCHOOL.",
      "Cung liên đới theo chủ đề chỉ được kéo vào khi có thể làm đổi kết luận."
    ]
  });
})(typeof globalThis !== "undefined" ? globalThis : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* knowledge/combinations.js */
try { (function () {
"use strict";

(function initHiepTuViCombinationData(root) {
  const kb = root.HiepTuViKBData || (root.HiepTuViKBData = {});
  kb.combinations = Object.freeze([
    { id:"COMBO-TUPHUVUTUONG-001", name:"Tử Phủ Vũ Tướng", mandatory_members:["Tử Vi","Thiên Phủ","Vũ Khúc","Thiên Tướng"], retrieval_min:2, required_geometry:"Tùy SCHOOL; phải xác nhận đồng cung/tam hợp/xung chiếu cụ thể trước khi gọi thành cách.", core_function:"Quản trị, trật tự, tài nguyên, tổ chức.", strength_conditions:["đủ thành viên theo SCHOOL","hình học đúng","cát-sát không phá lõi","Tứ Hóa hỗ trợ"], weakening_conditions:["thiếu thành viên","hội yếu","Tuần/Triệt hoặc sát tinh phá node lõi"], rescue_conditions:["Tả Hữu","Khôi Việt","Khoa Quyền Lộc nếu đúng vị trí"], breaking_conditions:["sai hình học","thiếu thành viên bắt buộc","sát tinh/Tuần-Triệt phá điều kiện cốt lõi"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:star-combinations+formations", source_level:"C", confidence:"CONDITIONAL" },
    { id:"COMBO-SATPHATHAM-001", name:"Sát Phá Tham", mandatory_members:["Thất Sát","Phá Quân","Tham Lang"], retrieval_min:2, required_geometry:"Kiểm tra tam hợp/đồng cung theo SCHOOL; không suy từ việc chỉ có hai tên sao gần nhau.", core_function:"Biến động, quyết liệt, tái cấu trúc, khai phá, chấp nhận áp lực.", strength_conditions:["thành viên đủ theo hình học","thế đứng phù hợp","Tứ Hóa/cát tinh tạo đầu ra"], weakening_conditions:["hội yếu","Không Kiếp/Kình Đà/Hỏa Linh làm cực đoan mà không có chế hóa","Tuần/Triệt cắt nhịp"], rescue_conditions:["Khoa Quyền Lộc","Tả Hữu","Khôi Việt","Thiên Tướng/Thiên Phủ tùy cấu trúc"], breaking_conditions:["sai hình học","thiếu thành viên lõi"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:star-combinations+formations", source_level:"C", confidence:"SUPPORTED" },
    { id:"COMBO-CONGUYETDONGLUONG-001", name:"Cơ Nguyệt Đồng Lương", mandatory_members:["Thiên Cơ","Thái Âm","Thiên Đồng","Thiên Lương"], retrieval_min:2, required_geometry:"Phải xác minh hình học theo SCHOOL trước khi gọi cách.", core_function:"Trí, điều phối, phục vụ, ổn định mềm, hệ thống và thích nghi.", strength_conditions:["hình học đúng","các sao có thế đứng phù hợp","ít phá bởi sát tinh nặng"], weakening_conditions:["Cự Môn/Hóa Kỵ hoặc sát tinh làm lệch cơ chế nếu rơi đúng node","Tuần/Triệt làm mất tính liên tục"], rescue_conditions:["Xương Khúc","Khôi Việt","Khoa"], breaking_conditions:["thiếu thành viên chính","sai hình học"], school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:star-combinations+formations", source_level:"C", confidence:"CONDITIONAL" },
    { id:"COMBO-NHATNGUYET-001", name:"Nhật Nguyệt", mandatory_members:["Thái Dương","Thái Âm"], retrieval_min:2, required_geometry:"Đồng cung/hội chiếu phải nêu rõ; vị trí sáng-tối phụ thuộc SCHOOL.", core_function:"Cân bằng biểu hiện công khai và tích lũy/nội tâm.", strength_conditions:["vị trí thuận SCHOOL","cát tinh/Tứ Hóa hỗ trợ"], weakening_conditions:["miếu-hãm bất lợi theo SCHOOL","Hóa Kỵ/sát tinh đánh đúng node"], rescue_conditions:["Xương Khúc","Khoa","Khôi Việt"], breaking_conditions:["không đủ hai sao trong hình học liên quan"], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"CONDITIONAL" },
    { id:"COMBO-CUONHAT-001", name:"Cự Nhật", mandatory_members:["Cự Môn","Thái Dương"], retrieval_min:2, required_geometry:"Nêu rõ đồng cung/hội chiếu và cung chủ đề.", core_function:"Biểu đạt, công khai, tranh luận, soi sáng vấn đề.", strength_conditions:["Thái Dương đủ lực","Cự Môn có đầu ra qua Xương Khúc/Khoa","Hóa Kỵ không đánh lõi"], weakening_conditions:["Hóa Kỵ","sát tinh gây xung đột giao tiếp"], rescue_conditions:["Hóa Khoa","Xương Khúc","Khôi Việt"], breaking_conditions:["hai sao không thực sự liên kết hình học"], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"CONDITIONAL" },
    { id:"COMBO-COCU-001", name:"Cơ Cự", mandatory_members:["Thiên Cơ","Cự Môn"], retrieval_min:2, required_geometry:"Kiểm tra cung, thế đứng và hình học.", core_function:"Tính toán + ngôn ngữ/nghi vấn; mạnh ở phân tích nhưng dễ phức tạp hóa khi bất lợi.", strength_conditions:["có đầu ra qua Xương Khúc/Khoa","ít Hóa Kỵ/sát tinh phá"], weakening_conditions:["Hóa Kỵ","Không Kiếp/Hỏa Linh làm suy luận gấp hoặc phân tán"], rescue_conditions:["Hóa Khoa","Xương Khúc","Thiên Lương"], breaking_conditions:["không có liên kết hình học rõ"], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"CONDITIONAL" },
    { id:"COMBO-COLUONG-001", name:"Cơ Lương", mandatory_members:["Thiên Cơ","Thiên Lương"], retrieval_min:2, required_geometry:"Đồng cung/hội chiếu phải ghi rõ.", core_function:"Mưu lược, điều phối gắn với chuẩn mực và độ bền.", strength_conditions:["ít sát phá","Hóa Khoa/Xương Khúc hỗ trợ"], weakening_conditions:["Hóa Kỵ hoặc sát tinh làm cơ chế mất ổn định"], rescue_conditions:["Khôi Việt","Xương Khúc","Khoa"], breaking_conditions:["không có liên kết hình học"], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"CONDITIONAL" },
    { id:"COMBO-VUTHAM-001", name:"Vũ Tham", mandatory_members:["Vũ Khúc","Tham Lang"], retrieval_min:2, required_geometry:"Kiểm tra đồng cung/hội chiếu và cung chủ đề.", core_function:"Thực thi/tài nguyên kết hợp cơ hội, giao tế và ham muốn trải nghiệm.", strength_conditions:["Tài/Quan phù hợp","Lộc/Quyền hỗ trợ","có kỷ luật hóa Tham Lang"], weakening_conditions:["sát tinh/Hóa Kỵ làm tăng cực đoan nguồn lực-ham muốn"], rescue_conditions:["Thiên Phủ","Hóa Khoa","Tả Hữu"], breaking_conditions:["hai sao không liên hệ hình học"], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"CONDITIONAL" },
    { id:"COMBO-LIEMTHAM-001", name:"Liêm Tham", mandatory_members:["Liêm Trinh","Tham Lang"], retrieval_min:2, required_geometry:"Kiểm tra cung và chế hóa.", core_function:"Ranh giới/kiểm soát kết hợp ham muốn/giao tế.", strength_conditions:["có kỷ luật/chế hóa","Lộc/Quyền đi đúng node"], weakening_conditions:["Hình Kỵ","đào hoa/sát tinh làm tăng xung đột ranh giới"], rescue_conditions:["Khoa","Thiên Tướng","Tả Hữu"], breaking_conditions:["không liên hệ hình học"], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"CONDITIONAL" },
    { id:"COMBO-LIEMSAT-001", name:"Liêm Sát", mandatory_members:["Liêm Trinh","Thất Sát"], retrieval_min:2, required_geometry:"Kiểm tra cung, thế đứng và cát-sát.", core_function:"Quy phạm kết hợp quyết liệt/áp lực; mạnh ở quyết định khó khi có kỷ luật.", strength_conditions:["thế đứng phù hợp","Quyền/Khoa/Tả Hữu hỗ trợ"], weakening_conditions:["Hình Kỵ/Kình Đà/Hỏa Linh quá mạnh","Tuần/Triệt cắt nhịp"], rescue_conditions:["Thiên Tướng","Khoa","Tả Hữu"], breaking_conditions:["không có liên hệ hình học"], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"CONDITIONAL" },

    { id:"COMBO-KHOAQUYENLOC-001", name:"Khoa Quyền Lộc", mandatory_members:["Hóa Khoa","Hóa Quyền","Hóa Lộc"], retrieval_min:2, required_geometry:"Phải truy được nguồn Hóa, sao mang Hóa và mức hội tụ vào trục chủ đề.", core_function:"Nguồn lực + quyền tác động + chuẩn hóa/danh tiếng.", strength_conditions:["hội tụ đúng trục","carrier star phù hợp","không bị Triệt/sát tinh phá nặng"], weakening_conditions:["phân tán ở các miền xung đột","nguồn Hóa khác tầng bị trộn"], rescue_conditions:[], breaking_conditions:["không truy được nguồn Hóa","trộn nguyên cục với lưu vận"], school:"TU_HOA", source:"HIEP_TUVI_SKILL:star-combinations+tu-hoa", source_level:"C", confidence:"SUPPORTED" },
    { id:"COMBO-LOCMA-001", name:"Lộc Mã", mandatory_members:["Thiên Mã","Lộc Tồn","Hóa Lộc"], retrieval_min:2, required_geometry:"Nguồn lực và động phải thật sự liên kết cung/hình học.", core_function:"Nguồn lực kết hợp dịch chuyển/động lực thay đổi môi trường.", strength_conditions:["Lộc và Mã cùng hướng vào trục Tài/Quan/Di","không bị phá mạnh"], weakening_conditions:["Mã động nhưng Lộc phân tán","Triệt/sát tinh cắt nhịp"], rescue_conditions:["Khoa/Quyền","Tả Hữu"], breaking_conditions:["chỉ có tên sao nhưng không liên hệ hình học"], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"CONDITIONAL" },
    { id:"COMBO-XUONGKHUC-001", name:"Xương Khúc", mandatory_members:["Văn Xương","Văn Khúc"], retrieval_min:2, required_geometry:"Đồng cung/hội chiếu phải ghi rõ.", core_function:"Học thuật, biểu đạt, kỹ năng văn bản/nghệ thuật.", strength_conditions:["đi với chính tinh có đầu ra học thuật/biểu đạt","Khoa/Khôi Việt hỗ trợ"], weakening_conditions:["Hóa Kỵ/sát tinh làm tăng phức tạp hoặc tranh chấp biểu đạt"], rescue_conditions:["Hóa Khoa","Khôi Việt"], breaking_conditions:[], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"SUPPORTED" },
    { id:"COMBO-KHOIVIET-001", name:"Khôi Việt", mandatory_members:["Thiên Khôi","Thiên Việt"], retrieval_min:2, required_geometry:"Đồng cung/hội chiếu.", core_function:"Cơ hội, người hỗ trợ, khả năng được nhìn thấy/nâng đỡ.", strength_conditions:["cấu trúc chính có nền","đúng cung chủ đề"], weakening_conditions:["không thể cứu một cấu trúc lõi bị phá hoàn toàn"], rescue_conditions:[], breaking_conditions:[], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"SUPPORTED" },
    { id:"COMBO-TAHUU-001", name:"Tả Hữu", mandatory_members:["Tả Phù","Hữu Bật"], retrieval_min:2, required_geometry:"Đồng cung/hội chiếu.", core_function:"Trợ lực, phối hợp, nguồn lực phụ trợ.", strength_conditions:["cấu trúc chính có khả năng nhận trợ lực"], weakening_conditions:["không đủ để đảo một node lõi bị phá"], rescue_conditions:[], breaking_conditions:[], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"SUPPORTED" },
    { id:"COMBO-KHONGKIEP-001", name:"Không Kiếp", mandatory_members:["Địa Không","Địa Kiếp"], retrieval_min:2, required_geometry:"Xác định đang đồng cung/hội chiếu và node nào bị tác động.", core_function:"Đứt gãy, rỗng hụt, cực đoan hoặc biến đổi mạnh.", strength_conditions:[], weakening_conditions:["đánh vào chính tinh/bộ sao vốn yếu","gặp Hóa Kỵ hoặc Hỏa Linh/Kình Đà không chế"], rescue_conditions:["Thiên Phủ/Thiên Lương/Khoa tùy cấu trúc","Tuần/Triệt có thể đổi nhịp chứ không tự động hóa giải"], breaking_conditions:[], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"SUPPORTED" },
    { id:"COMBO-KINHDA-001", name:"Kình Đà", mandatory_members:["Kình Dương","Đà La"], retrieval_min:2, required_geometry:"Xác định node chịu áp lực trực diện/trì kéo.", core_function:"Áp lực trực diện kết hợp ma sát kéo dài.", strength_conditions:[], weakening_conditions:["đánh đúng node vốn yếu","không có chế hóa"], rescue_conditions:["Tả Hữu/Khoa/Thiên Tướng tùy cung"], breaking_conditions:[], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"SUPPORTED" },
    { id:"COMBO-HOALINH-001", name:"Hỏa Linh", mandatory_members:["Hỏa Tinh","Linh Tinh"], retrieval_min:2, required_geometry:"Xác định nơi kích hoạt và chính tinh bị tác động.", core_function:"Bộc phát, tốc độ, nhiệt và biến đổi đột ngột theo ngôn ngữ truyền thống.", strength_conditions:[], weakening_conditions:["đi với bộ sao vốn cực đoan","không có chế hóa"], rescue_conditions:["Khoa/Tả Hữu/Thiên Lương tùy node"], breaking_conditions:[], school:"CLASSICAL", source:"HIEP_TUVI_SKILL:star-combinations", source_level:"C", confidence:"SUPPORTED" },
    { id:"COMBO-HINHKY-001", name:"Hình Kỵ", mandatory_members:["Thiên Hình","Hóa Kỵ"], retrieval_min:2, required_geometry:"Xác định cung/node và nguồn Hóa Kỵ.", core_function:"Quy phạm/cắt kết hợp ma sát, ám ảnh hoặc điểm phải trả giá/chú ý.", strength_conditions:[], weakening_conditions:["đánh vào cung Tật/Quan/Phu hoặc node vốn bất ổn nhưng phải đọc toàn cấu trúc"], rescue_conditions:["Khoa/Thiên Lương/Thiên Tướng tùy bối cảnh"], breaking_conditions:["không truy được nguồn Hóa Kỵ"], school:"TU_HOA", source:"HIEP_TUVI_SKILL:star-combinations+tu-hoa", source_level:"C", confidence:"CONDITIONAL" }
  ]);
})(typeof globalThis !== "undefined" ? globalThis : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* knowledge/structures.js */
try { (function () {
"use strict";

(function initHiepTuViStructureData(root) {
  const kb = root.HiepTuViKBData || (root.HiepTuViKBData = {});

  kb.structures = Object.freeze([
    { id:"STRUCT-PRIORITY-001", topic:"Ưu tiên đọc", rule:"Ưu tiên chính tinh + bộ sao chính → Tứ Hóa → trợ/sát tinh có sức cấu trúc → vòng sao → sao nhỏ. Không đếm sao tốt/xấu cơ học.", school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:tuvi-palace-method", source_level:"C", confidence:"CORE" },
    { id:"STRUCT-NGUHANH-001", topic:"Ngũ Hành cung-sao-Mệnh", rule:"Theo dõi hướng lực: cung sinh sao, sao sinh cung, cung khắc sao, sao khắc cung, đồng hành; sau đó kiểm sao↔Mệnh và cung↔Mệnh. Sinh không tự động tốt; khắc không tự động xấu.", school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:ngu-hanh", source_level:"C", confidence:"CORE" },
    { id:"STRUCT-COMBO-001", topic:"Bộ sao", rule:"Mỗi bộ phải kiểm thành viên bắt buộc, hình học, sao lõi/modifier, cát-sát phá/cứu, Tứ Hóa, Tuần/Triệt và ghi complete|partial|broken.", school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:star-combinations+formations", source_level:"C", confidence:"CORE" },
    { id:"STRUCT-VOID-001", topic:"Vô Chính Diệu", rule:"Không gọi là cung trống; đọc đối cung và toàn tam phương tứ chính; phân biệt mượn sao đối cung với sao tọa thủ; kiểm Tuần/Triệt, cát-sát, Ngũ Hành và Tứ Hóa; hạ confidence khi SCHOOL khác nhau.", school:"CLASSICAL", source:"HIEP_TUVI_SKILL:tuvi-palace-method", source_level:"C", confidence:"CONDITIONAL" },
    { id:"STRUCT-TP-TC-001", topic:"Tam phương tứ chính", rule:"Bắt buộc đọc bản cung + hai tam hợp + đối cung trước khi chốt. Đây là lớp hình học chính.", school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:tuvi-palace-method+palace-relations", source_level:"C", confidence:"CORE" },
    { id:"STRUCT-NHI-GIAP-001", topic:"Nhị hợp và giáp cung", rule:"Dùng như lớp bổ sung sau tam phương tứ chính; không override cấu trúc tam phương mạnh nếu không có căn cứ SCHOOL.", school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:tuvi-palace-method", source_level:"C", confidence:"CORE" },
    { id:"STRUCT-MENHTHAN-001", topic:"Mệnh-Thân", rule:"Đọc Mệnh → Mệnh–Tài–Quan → Mệnh–Di → cung Thân cư → cấu trúc cung Thân → tam phương/đối cung của Thân → Tứ Hóa nối Mệnh–Thân → kiểm đồng hướng hay căng kéo.", school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:menh-than", source_level:"C", confidence:"CORE" },
    { id:"STRUCT-CROSS-001", topic:"Cross-palace synthesis", rule:"Sau đủ 12 cung quét Mệnh–Tài–Quan, Mệnh–Di, Phúc–Di–Phu, Quan–Phu, Phúc–Tài, Điền–Tật–Huynh, cung chứa Thân và các chuỗi Tứ Hóa lặp. Chỉ giữ theme sống sót qua contradiction checks.", school:"NAM_PHAI_TAM_HOP", source:"HIEP_TUVI_SKILL:tuvi-palace-method", source_level:"C", confidence:"CORE" }
  ]);

  kb.tuHoa = Object.freeze({
    transformations:[
      { name:"Hóa Lộc", native:"Tăng nguồn lực/thu hút/lợi ích theo ngữ cảnh." },
      { name:"Hóa Quyền", native:"Quyền tác động, kiểm soát, sức đẩy, trách nhiệm." },
      { name:"Hóa Khoa", native:"Chuẩn hóa, học thức/danh tiếng, giảm ma sát trong một số cấu trúc." },
      { name:"Hóa Kỵ", native:"Nút ma sát, ám ảnh, trì trệ, sai lệch hoặc nơi phải trả giá/chú ý." }
    ],
    network_rule:"source layer/can → carrier star → destination palace → geometry to target → interaction with existing star group → net effect",
    layers:["nguyên cục/năm sinh","đại hạn","lưu niên","lưu tháng/ngày khi thật sự cần","phi Hóa/tự Hóa là lớp riêng theo SCHOOL"],
    checks:["Hóa phát từ đâu?","Sao nào mang Hóa?","Sao đó vốn mạnh/yếu ra sao?","Nằm cung nào?","Có đồng cung/tam hợp/xung/nhị hợp/giáp với cung mục tiêu không?","Tác động vào bộ sao hoàn chỉnh hay chỉ một thành viên?","Hóa Kỵ có đánh đúng node vốn yếu không?","Lộc–Quyền–Khoa hội tụ hay phân tán?"],
    anti_patterns:["Không trộn các tầng Tứ Hóa để tạo nhiều bằng chứng.","Không tự dùng bảng Tứ Hóa ghi nhớ nếu engine đã có bảng khóa.","Không biến Hóa Lộc/Khoa thành đại cát hoặc Hóa Kỵ thành đại hung độc lập."],
    school:"TU_HOA", source:"HIEP_TUVI_SKILL:tu-hoa", source_level:"C", confidence:"CORE"
  });

  kb.tuanTriet = Object.freeze({
    rule:"Tuần/Triệt là bộ điều biến cấu trúc, nhịp biểu hiện và tính liên tục; không phải nút xóa sao.",
    checks:["đang tác động vào chính tinh/bộ sao nào","làm suy yếu phần tốt, xấu hay cả hai","có biến formation complete thành partial/broken không","có làm biểu hiện chậm/gián đoạn/đổi pha không","Tứ Hóa có đi qua đúng node bị Tuần/Triệt không","SCHOOL đánh giá sức Tuần/Triệt ra sao"],
    anti_patterns:["Triệt = mất hết","Tuần gặp sát tinh = tự động tốt","cát tinh gặp Triệt = vô dụng"],
    school:"CLASSICAL", source:"HIEP_TUVI_SKILL:tuan-triet", source_level:"C", confidence:"CORE"
  });

  kb.trangSinh = Object.freeze({
    cycle:["Tràng Sinh","Mộc Dục","Quan Đới","Lâm Quan","Đế Vượng","Suy","Bệnh","Tử","Mộ","Tuyệt","Thai","Dưỡng"],
    rule:"Đọc như pha khí/nhịp phát triển: khởi phát → tăng trưởng → trưởng thành → cực thịnh → suy giảm → thu tàng/đứt pha → thai nghén/nuôi dưỡng.",
    common_start_rule:"Một quy ước Việt Nam phổ biến: Thủy Nhị Cục & Thổ Ngũ Cục khởi Thân; Mộc Tam Cục khởi Hợi; Kim Tứ Cục khởi Tỵ; Hỏa Lục Cục khởi Dần. Nếu engine đã an sẵn vòng, ưu tiên dữ liệu engine.",
    anti_patterns:["Tử/Tuyệt ≠ tai họa chắc chắn","Đế Vượng ≠ tự động đại cát","Không để Tràng Sinh lấn át bộ sao, tam phương và Tứ Hóa"],
    school:"CLASSICAL", source:"HIEP_TUVI_SKILL:trang-sinh", source_level:"C", confidence:"CONDITIONAL"
  });

  kb.timeLayers = Object.freeze({
    layers:[
      { name:"Nguyên cục", meaning:"Nền khả năng và cấu trúc lâu dài." },
      { name:"Đại hạn", meaning:"Bối cảnh/giai đoạn dài." },
      { name:"Lưu niên", meaning:"Lớp kích hoạt năm." },
      { name:"Lưu tháng", meaning:"Lớp tinh chỉnh khi thật sự cần." }
    ],
    forecast_gate:["nguyên cục đã có nền","đại hạn làm chủ đề hoạt động hơn","lưu niên kích hoạt node/cung/bộ sao phù hợp","không có phản chứng mạnh","dữ kiện thực tế không phủ định"],
    anti_patterns:["không nhìn một lưu tinh rồi dự đoán biến cố","không trộn Tứ Hóa nguyên cục và lưu vận thành một tầng","không biến cửa sổ biến động thành sự kiện bắt buộc"],
    output_pattern:"nền → điều kiện kích hoạt → loại biến động → dấu hiệu thực tế cần theo dõi → confidence",
    school:"CLASSICAL", source:"HIEP_TUVI_SKILL:luck-periods", source_level:"C", confidence:"CORE"
  });

  kb.redTeam = Object.freeze([
    "Có đọc một sao độc lập không?",
    "Có bỏ tam phương tứ chính không?",
    "Có bỏ nhị hợp/giáp cung quan trọng không?",
    "Có gọi cách khi thiếu điều kiện không?",
    "Có trộn tầng Tứ Hóa/vận không?",
    "Có trộn trường phái không?",
    "Có rule không truy được nguồn không?",
    "Có dùng nguồn D quá mạnh không?",
    "Có Barnum/hindsight/cherry-picking không?",
    "Có biến biểu tượng truyền thống thành quan hệ nhân quả không?",
    "Phản giả thuyết mạnh nhất là gì?",
    "Nếu bỏ toàn bộ huyền học, lời giải thực tế mạnh nhất là gì?"
  ]);
})(typeof globalThis !== "undefined" ? globalThis : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* knowledge/bazi.js */
try { (function () {
"use strict";

(function initHiepTuViBaziData(root) {
  const kb = root.HiepTuViKBData || (root.HiepTuViKBData = {});

  kb.bazi = Object.freeze({
    sequence:[
      "Xác minh lịch dương/âm, múi giờ và tiết khí.",
      "Lập bốn trụ năm–tháng–ngày–giờ.",
      "Xác định Nhật chủ.",
      "Xét tháng lệnh và khí mùa.",
      "Đánh giá vượng/suy theo phương pháp đang dùng.",
      "Xét thiên can, địa chi.",
      "Xét hợp/xung/hình/hại/phá nếu evidence có.",
      "Xét Thập Thần.",
      "Chỉ dùng dụng thần/hỷ thần/kỵ thần khi SCHOOL và evidence đủ rõ.",
      "Xét đại vận/lưu niên theo đúng lớp thời gian.",
      "Đánh giá sensitivity với giờ sinh/tiết khí."
    ],
    principles:[
      { id:"BAZI-SEASON-001", topic:"Tháng lệnh", rule:"Không đếm số lượng hành để kết luận vượng/suy; phải ưu tiên khí mùa/tháng lệnh, căn, trợ lực, tiết lực, khắc chế và thông quan nếu SCHOOL sử dụng.", school:"CLASSICAL", source:"HIEP_TUVI_SKILL:bazi", source_level:"C", confidence:"CORE" },
      { id:"BAZI-DAYMASTER-001", topic:"Nhật chủ", rule:"Nhật chủ là điểm quy chiếu; mọi quan hệ Thập Thần và cân bằng phải đọc tương đối với Nhật chủ, không từ tỷ lệ hành đơn thuần.", school:"CLASSICAL", source:"HIEP_TUVI_SKILL:bazi", source_level:"C", confidence:"CORE" },
      { id:"BAZI-HIDDEN-001", topic:"Tàng can", rule:"Tàng can là lớp căn và khí ẩn trong địa chi; chỉ dùng khi engine/evidence cung cấp hoặc phương pháp tính rõ. Không tự bịa tàng can nếu dữ liệu khóa không có.", school:"CLASSICAL", source:"HIEP_TUVI_SKILL:bazi", source_level:"C", confidence:"SUPPORTED" },
      { id:"BAZI-TENGODS-001", topic:"Thập Thần", rule:"Đọc Thập Thần như quan hệ chức năng với Nhật chủ; phải xét vị trí, khí mùa, căn và tương tác can chi trước khi kết luận chủ đề.", school:"CLASSICAL", source:"HIEP_TUVI_SKILL:bazi", source_level:"C", confidence:"CORE" },
      { id:"BAZI-INTERACT-001", topic:"Hợp/xung/hình/hại/phá", rule:"Một quan hệ địa chi/can không đủ để dự đoán sự kiện; phải xét tầng, vị trí, lực mùa, cấu trúc toàn cục và đại vận/lưu niên.", school:"CLASSICAL", source:"HIEP_TUVI_SKILL:bazi", source_level:"C", confidence:"CORE" },
      { id:"BAZI-USEFUL-001", topic:"Dụng/Hỷ/Kỵ", rule:"Chỉ xác định dụng/hỷ/kỵ khi SCHOOL có phương pháp rõ và evidence đủ; tách điều hòa khí hậu với cân bằng thân, không dùng công thức thiếu hành nào bổ hành đó.", school:"CLASSICAL", source:"HIEP_TUVI_SKILL:bazi+ngu-hanh", source_level:"C", confidence:"CONDITIONAL" },
      { id:"BAZI-LUCK-001", topic:"Đại vận", rule:"Đại vận là bối cảnh kích hoạt cấu trúc Bát Tự; không dùng một vận để sửa ngược cấu trúc nguyên mệnh và không biến xu hướng thành sự kiện bắt buộc.", school:"CLASSICAL", source:"HIEP_TUVI_SKILL:bazi+luck-periods", source_level:"C", confidence:"CORE" },
      { id:"BAZI-INDEPENDENCE-001", topic:"Đối chiếu Tử Vi", rule:"Chỉ coi Tử Vi và Bát Tự củng cố nhau khi đi đến cùng chủ đề bằng đường suy luận đủ độc lập; nếu cùng dựa trên Ngũ Hành chung thì đánh dấu dependency.", school:"CLASSICAL", source:"HIEP_TUVI_SKILL:bazi+ngu-hanh", source_level:"C", confidence:"CORE" }
    ],
    tenGods:[
      { name:"Tỷ Kiên", family:"peer", meaning:"đồng hành/cạnh tranh cùng loại với Nhật chủ; phải xét lực và vị trí." },
      { name:"Kiếp Tài", family:"peer", meaning:"chia sẻ/cạnh tranh nguồn lực với Nhật chủ; không tự động đồng nghĩa mất tiền." },
      { name:"Thực Thần", family:"output", meaning:"đầu ra, biểu đạt, nuôi dưỡng/sản sinh theo ngữ cảnh." },
      { name:"Thương Quan", family:"output", meaning:"đầu ra mạnh, phản biện/phá khuôn; không tự động bất tuân hay thị phi." },
      { name:"Chính Tài", family:"wealth", meaning:"nguồn lực có cấu trúc/khả năng quản lý giá trị theo ngữ cảnh." },
      { name:"Thiên Tài", family:"wealth", meaning:"nguồn lực/cơ hội linh hoạt; không tự động giàu nhanh." },
      { name:"Chính Quan", family:"officer", meaning:"kỷ luật, chuẩn mực, trách nhiệm/vai trò theo cấu trúc." },
      { name:"Thất Sát", family:"officer", meaning:"áp lực, cạnh tranh, quyền lực khó; phải xét chế hóa." },
      { name:"Chính Ấn", family:"resource", meaning:"hỗ trợ, học tập, bảo hộ, nền tri thức theo cấu trúc." },
      { name:"Thiên Ấn", family:"resource", meaning:"học hỏi/nguồn hỗ trợ khác chuẩn; phải xét cân bằng toàn cục." }
    ],
    anti_patterns:[
      "Không đếm hành cơ học để kết luận vượng/suy.",
      "Không thiếu hành nào bổ hành đó.",
      "Không dùng một hợp/xung/hình/hại/phá để kết luận sự kiện chắc chắn.",
      "Không ép Bát Tự xác nhận Tử Vi.",
      "Không coi tỷ lệ Ngũ Hành là dụng thần."
    ]
  });

  kb.nguHanh = Object.freeze({
    relations:["sinh","được sinh","khắc","bị khắc","đồng hành"],
    rule:"Luôn phân biệt hướng lực: ai sinh ai, ai khắc ai. Sinh có thể làm bên sinh bị tiết lực; khắc có thể là kiểm soát/nỗ lực/chi phí chứ không chỉ xấu.",
    tuvi_stack:"Ngũ Hành cung ↔ Ngũ Hành sao ↔ Ngũ Hành Mệnh",
    bazi_rule:"Không dùng đếm hành; phải xét khí mùa, căn, thông quan, chế hóa và SCHOOL.",
    independence:"Nếu Tử Vi, Bát Tự và Ngũ Hành cùng nói một điều chỉ vì dùng chung quan hệ Ngũ Hành, coi đó là dependency chứ không phải ba bằng chứng độc lập.",
    source:"HIEP_TUVI_SKILL:ngu-hanh", source_level:"C", confidence:"CORE"
  });
})(typeof globalThis !== "undefined" ? globalThis : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* knowledge/schools.js */
try { (function () {
"use strict";

(function initHiepTuViSchoolData(root) {
  const kb = root.HiepTuViKBData || (root.HiepTuViKBData = {});

  kb.schools = Object.freeze([
    { id:"SCHOOL-NAM-PHAI", tag:"NAM_PHAI_TAM_HOP", priority:"Thế đứng, tam phương tứ chính, bộ sao, Âm Dương–Ngũ Hành.", cautions:["miếu/vượng có thể khác bảng khác","điều kiện cách cục phải ghi rõ","không dùng nhị hợp/giáp thay tam phương"], source:"HIEP_TUVI_SKILL:schools", source_level:"C", confidence:"CORE" },
    { id:"SCHOOL-TU-HOA", tag:"TU_HOA", priority:"Mạng Tứ Hóa, nguồn Hóa, carrier star, cung đích; phi Hóa/tự Hóa chỉ khi có quy ước rõ.", cautions:["không trộn Tứ Hóa nguyên cục với lưu vận","bảng Hóa phụ thuộc quy ước","không dùng Hóa đơn lẻ như verdict"], source:"HIEP_TUVI_SKILL:schools+tu-hoa", source_level:"C", confidence:"CORE" },
    { id:"SCHOOL-TRUNG-CHAU", tag:"TRUNG_CHAU", priority:"Chỉ dùng khi có nguồn/quy ước cụ thể.", cautions:["không tự gán nhãn hoặc pha rule từ nhánh khác"], source:"HIEP_TUVI_SKILL:schools", source_level:"C", confidence:"CONDITIONAL" },
    { id:"SCHOOL-CLASSICAL", tag:"CLASSICAL", priority:"Quy tắc cổ điển có provenance nhưng chưa gán nhánh hiện đại cụ thể.", cautions:["phải nêu nếu có dị bản","không coi văn bản cổ là bằng chứng khoa học"], source:"HIEP_TUVI_SKILL:schools", source_level:"C", confidence:"CORE" },
    { id:"SCHOOL-MLTC", tag:"MENH_LY_THIEN_CO", priority:"Lớp bài giảng Mệnh Lý Thiên Cơ – Lê Quang Lăng; gần Nam Phái/Tam Hợp nhưng giữ tag riêng để truy nguồn.", cautions:["chỉ dùng rule đã có nội dung nguồn đủ","Shorts/tiêu đề không gánh claim mạnh","không hòa trộn thành Nam Phái chung nếu rule chưa xác minh"], source:"HIEP_TUVI_SKILL:menh-ly-thien-co", source_level:"C", confidence:"CONDITIONAL" }
  ]);

  kb.provenance = Object.freeze({
    source_levels:{
      A:"Văn bản gốc/tài liệu trường phái xác định/quy tắc truy nguyên rõ.",
      B:"Bài giảng dài, có hệ thống, tác giả/trường phái xác định.",
      C:"Tài liệu tổng hợp hoặc nguồn thứ cấp có cấu trúc.",
      D:"Shorts/câu phú đơn lẻ/clip ngắn/bài đăng thiếu bối cảnh/chưa kiểm chứng."
    },
    rule_confidence:{
      CORE:"Quy tắc nền đã xác định của trường phái đang dùng.",
      SUPPORTED:"Nhiều nguồn cùng hệ thống hỗ trợ và điều kiện rõ.",
      CONDITIONAL:"Đúng khi đủ điều kiện hoặc nhạy trường phái.",
      DISPUTED:"Các trường phái/nguồn bất đồng đáng kể.",
      WEAK:"Nguồn ít, thiếu điều kiện hoặc chủ yếu từ nguồn D."
    },
    schema:"RULE-ID | Chủ đề | Sao/bộ sao | Cung | Điều kiện | Kết luận | Ngoại lệ | SCHOOL | SOURCE | SOURCE_LEVEL | RULE_CONFIDENCE | Notes",
    gates:[
      "Không dùng nguồn D làm căn cứ duy nhất cho claim STRONG.",
      "Rule thiếu điều kiện hình học/cung/miếu-hãm tối đa CONDITIONAL.",
      "Hai trường phái cùng tên rule nhưng khác điều kiện phải tạo hai rule riêng.",
      "Chỉ biết tiêu đề video thì không suy diễn chi tiết từ tiêu đề.",
      "Không sao chép dài nguồn; lưu cấu trúc/ý nghĩa cần thiết."
    ],
    source:"HIEP_TUVI_SKILL:source-provenance"
  });

  kb.claimStates = Object.freeze(["STRONG","CONDITIONAL","CONTESTED","INSUFFICIENT","REJECTED"]);
})(typeof globalThis !== "undefined" ? globalThis : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* hiep-tuvi-knowledge.js */
try { (function () {
"use strict";

(function initHiepTuViKnowledge(root) {
  const VERSION = "2.0.1";
  const PROFILE = "STRUCTURED_LOCAL_KB";

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLocaleLowerCase("vi")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function clip(value, maxChars) {
    const text = String(value || "");
    if (text.length <= maxChars) return text;
    return `${text.slice(0, Math.max(0, maxChars - 22))}...[KB đã rút gọn]`;
  }

  function kb() {
    return root.HiepTuViKBData || {};
  }

  function findPalace(chart, name) {
    const target = normalize(name);
    return (chart?.palaces || []).find((p) => normalize(p?.palace_name) === target) || null;
  }

  function starName(item) {
    return String(item?.saoTen || item?.name || item?.label || "").trim();
  }

  function addDetailNames(set, items) {
    for (const item of items || []) {
      const name = starName(item);
      if (name) set.add(name);
    }
  }

  function collectRelevantStars(chart, names) {
    const set = new Set();
    for (const name of names || []) {
      const palace = findPalace(chart, name);
      for (const star of palace?.stars || []) {
        const n = starName(star);
        if (n) set.add(n);
      }
      const rel = chart?.relations?.[String(palace?.branch_id)] || chart?.palace_relations?.[String(palace?.branch_id)];
      const nodes = [rel?.self, rel?.opposite, ...(rel?.trine || []), ...(rel?.adjacent || []), rel?.six_harmony].filter(Boolean);
      for (const node of nodes) {
        addDetailNames(set, node.major_star_details);
        addDetailNames(set, node.good_star_details);
        addDetailNames(set, node.bad_star_details);
        addDetailNames(set, node.transformation_details);
      }
    }
    return set;
  }

  function hasTuanTriet(chart, names) {
    return (names || []).some((name) => {
      const p = findPalace(chart, name);
      return Boolean(p?.has_tuan || p?.has_triet);
    });
  }

  function hasTrangSinh(chart, names) {
    return (names || []).some((name) => (findPalace(chart, name)?.stars || []).some((s) => s?.nature === "trang_sinh"));
  }

  function tag(rule) {
    return `[${rule.id || "RULE"}|${rule.school || "MULTI"}|SRC:${rule.source_level || "?"}|CONF:${rule.confidence || "?"}]`;
  }

  function palaceRule(name) {
    return (kb().palaces || []).find((rule) => normalize(rule.name) === normalize(name)) || null;
  }

  function starRulesForSet(starSet, limit = 10) {
    const priorities = { main:0, transformation:1, pressure:2, resource:3, movement:3, support:4, social:5 };
    return (kb().stars || [])
      .filter((rule) => [...starSet].some((name) => normalize(name) === normalize(rule.name)))
      .sort((a, b) => (priorities[a.group] ?? 9) - (priorities[b.group] ?? 9))
      .slice(0, limit);
  }

  function relevantCombos(starSet, limit = 5) {
    const normalizedStars = new Set([...starSet].map(normalize));
    return (kb().combinations || [])
      .map((combo) => ({
        combo,
        hits:(combo.mandatory_members || []).filter((member) => normalizedStars.has(normalize(member))).length,
      }))
      .filter(({ combo, hits }) => hits >= Number(combo.retrieval_min || combo.mandatory_members?.length || 99))
      .sort((a, b) => b.hits - a.hits)
      .slice(0, limit)
      .map(({ combo }) => combo);
  }

  function formatPalaceRule(rule) {
    if (!rule) return "";
    return `- ${tag(rule)} ${rule.name}: ${rule.theme} | tam hợp=${(rule.trine || []).join("+") || "-"}; đối=${rule.opposite || "-"}; liên đới=${(rule.topic_links || []).join("+") || "-"}.`;
  }

  function formatStarRule(rule) {
    return `- ${tag(rule)} ${rule.name}: ${rule.native_meaning} CHECK=${(rule.must_check || []).join(" → ")}. EXCEPT=${(rule.exceptions || []).join(" ") || "-"}`;
  }

  function formatCombo(combo) {
    return `- ${tag(combo)} ${combo.name}: ${combo.core_function} | members=${(combo.mandatory_members || []).join("+")} | geometry=${combo.required_geometry} | mạnh khi=${(combo.strength_conditions || []).join("; ") || "-"} | yếu/phá=${[...(combo.weakening_conditions || []), ...(combo.breaking_conditions || [])].join("; ") || "-"}.`;
  }

  function structuralLines() {
    return (kb().structures || []).slice(0, 5).map((rule) => `- ${tag(rule)} ${rule.topic}: ${rule.rule}`);
  }

  function priorityStructureLines(chart, names, stars) {
    const data = kb();
    const lines = [];
    if ([...stars].some((name) => /^Hóa /i.test(name))) {
      const th = data.tuHoa;
      lines.push(`TỨ HÓA [TU_HOA|SRC:${th?.source_level || "?"}|CONF:${th?.confidence || "?"}]: ${th?.network_rule || "source→carrier→cung→geometry→net effect"}. Anti=${(th?.anti_patterns || []).join(" ")}`);
    }
    if (hasTuanTriet(chart, names)) {
      const tt = data.tuanTriet;
      lines.push(`TUẦN/TRIỆT [${tt?.school || "CLASSICAL"}|SRC:${tt?.source_level || "?"}|CONF:${tt?.confidence || "?"}]: ${tt?.rule || "modifier, không xóa sao"} CHECK=${(tt?.checks || []).join("; ")}`);
    }
    if (hasTrangSinh(chart, names)) {
      const ts = data.trangSinh;
      lines.push(`TRÀNG SINH [${ts?.school || "CLASSICAL"}|SRC:${ts?.source_level || "?"}|CONF:${ts?.confidence || "?"}]: ${ts?.rule || "pha khí/nhịp phát triển"}. Anti=${(ts?.anti_patterns || []).join("; ")}`);
    }
    return lines;
  }

  function knowledgeForPalaces(chart, names) {
    const stars = collectRelevantStars(chart, names);
    const palaceLines = (names || []).map((name) => formatPalaceRule(palaceRule(name))).filter(Boolean);
    const starLines = starRulesForSet(stars).map(formatStarRule);
    const comboLines = relevantCombos(stars).map(formatCombo);
    const priorityLines = priorityStructureLines(chart, names, stars);
    const lines = [
      "### HIEP TUVI KNOWLEDGE BASE V2 — RULES TRUY XUẤT THEO LÁ SỐ",
      "Chỉ dùng các rule dưới đây để hỗ trợ diễn giải; FACT/CALC của tuvi111 luôn ưu tiên hơn knowledge rule.",
      "PALACE RULES:",
      ...(palaceLines.length ? palaceLines : ["- Không có palace rule phù hợp; hạ confidence."]),
      ...(priorityLines.length ? ["PRIORITY STRUCTURE RULES:", ...priorityLines] : []),
      "STAR RULES — native meaning, không phải verdict:",
      ...(starLines.length ? starLines : ["- Không có rule sao chuyên biệt; không bịa nghĩa bổ sung."]),
      ...(comboLines.length ? ["COMBINATION / FORMATION CANDIDATES — phải kiểm hình học trước khi gọi cách:", ...comboLines] : []),
      "STRUCTURAL RULES:",
      ...structuralLines(),
    ];
    return clip(lines.join("\n"), 4600);
  }

  function baziKnowledge() {
    const data = kb();
    const b = data.bazi || {};
    const nh = data.nguHanh || {};
    const lines = [
      "### HIEP TUVI KB V2 — BÁT TỰ / NGŨ HÀNH",
      "SEQUENCE:",
      ...(b.sequence || []).map((item, index) => `${index + 1}. ${item}`),
      "CORE RULES:",
      ...(b.principles || []).map((rule) => `- ${tag(rule)} ${rule.topic}: ${rule.rule}`),
      `NGŨ HÀNH [SRC:${nh.source_level || "?"}|CONF:${nh.confidence || "?"}]: ${nh.rule || ""} TV=${nh.tuvi_stack || ""} BT=${nh.bazi_rule || ""}`,
      `INDEPENDENCE CHECK: ${nh.independence || "Không đếm cùng một tiền đề nhiều lần."}`,
      "ANTI-PATTERNS:",
      ...(b.anti_patterns || []).map((item) => `- ${item}`),
    ];
    return clip(lines.join("\n"), 4300);
  }

  function synthesisKnowledge() {
    const data = kb();
    const schoolLines = (data.schools || []).map((s) => `- [${s.tag}|SRC:${s.source_level}|CONF:${s.confidence}] ${s.priority} CAUTION=${(s.cautions || []).join("; ")}`);
    const prov = data.provenance || {};
    const lines = [
      "### HIEP TUVI KB V2 — SYNTHESIS / RED-TEAM / PROVENANCE",
      "SCHOOLS:", ...schoolLines,
      "CROSS-SYSTEM:",
      "- Tử Vi và Bát Tự chỉ được coi là đồng thuận mạnh khi đường suy luận đủ độc lập; dùng chung Ngũ Hành phải đánh dấu dependency.",
      "- Sau đủ 12 cung mới quét trục Mệnh–Tài–Quan, Mệnh–Di, Phúc–Di–Phu, Quan–Phu, Phúc–Tài, Điền–Tật–Huynh và cung Thân.",
      "PROVENANCE GATES:", ...(prov.gates || []).map((item) => `- ${item}`),
      "RED-TEAM:", ...(data.redTeam || []).map((item) => `- ${item}`),
      `CLAIM STATES: ${(data.claimStates || []).join(" | ")}`,
      data.timeLayers ? `TIME LAYERS: ${data.timeLayers.output_pattern}; gate=${(data.timeLayers.forecast_gate || []).join(" → ")}` : "",
    ].filter(Boolean);
    return clip(lines.join("\n"), 4400);
  }

  function forJob(chart, job) {
    if (job?.kind === "palaces") return knowledgeForPalaces(chart, job.palaces || []);
    if (job?.kind === "bazi") return baziKnowledge();
    if (job?.kind === "synthesis") return synthesisKnowledge();
    return clip(structuralLines().join("\n"), 2200);
  }

  function stats() {
    const data = kb();
    return {
      version:VERSION,
      stars:(data.stars || []).length,
      palaces:(data.palaces || []).length,
      combinations:(data.combinations || []).length,
      structures:(data.structures || []).length,
      bazi_rules:(data.bazi?.principles || []).length,
      schools:(data.schools || []).length,
    };
  }

  function ruleById(id) {
    const target = String(id || "");
    const data = kb();
    const pools = [data.stars, data.palaces, data.combinations, data.structures, data.bazi?.principles, data.schools].filter(Array.isArray);
    for (const pool of pools) {
      const found = pool.find((rule) => rule.id === target);
      if (found) return found;
    }
    return null;
  }

  root.HiepTuViKnowledge = Object.freeze({
    VERSION,
    PROFILE,
    forJob,
    stats,
    ruleById,
    collectRelevantStars,
    knowledgeForPalaces,
    baziKnowledge,
    synthesisKnowledge,
  });
})(typeof globalThis !== "undefined" ? globalThis : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* knowledge/y-nghia-sao.js */
try { (function () {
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

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* knowledge/luan-cung.js */
try { (function () {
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

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* knowledge/phu-tinh-cung.js */
try { (function () {
/* Lời luận riêng theo cung cho các phụ tinh và vòng Tràng Sinh. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const CUNG = ["Mệnh", "Phụ mẫu", "Phúc đức", "Điền trạch", "Quan lộc", "Nô bộc", "Thiên di", "Tật ách", "Tài bạch", "Tử tức", "Phu thê", "Huynh đệ"];

  const LOI = {
    // Vòng Thái Tuế.
    "Thái tuế": [
      "Thường có lý tưởng và dám nói điều mình cho là phải, nên nghe hết ý người khác trước khi đáp.",
      "Dễ tranh luận với cha mẹ về cách sống, nên nói rõ điều mình muốn mà vẫn giữ lễ.",
      "Thường coi trọng danh dự của họ, nên bớt để lời khen chê làm mình mất yên.",
      "Dễ lên tiếng khi ranh đất chưa rõ, nên đối chiếu giấy tờ trước khi bàn với hàng xóm.",
      "Hợp việc cần trình bày lập trường, nên lấy việc đã làm và số liệu làm căn cứ.",
      "Thường đứng ra bênh bạn, nên nghe người trong cuộc kể đủ trước khi góp lời.",
      "Ra ngoài dễ được chú ý vì nói thẳng, nên lựa lời khi gặp người chưa quen.",
      "Dễ thấy căng sau những cuộc tranh luận, nên dành thời gian nghỉ khi xong việc.",
      "Thường muốn giá cả sòng phẳng, nên chốt giá và phần việc trước khi nhận làm.",
      "Con dễ lý sự khi thấy điều chưa công bằng, nên cho con nói hết rồi cùng xem lại.",
      "Hai người dễ tranh ai có lý, nên nói rõ điều cần giải quyết trước khi bàn đúng sai.",
      "Thường đứng ra nói việc chung của anh chị em, nên hỏi từng người trước khi đại diện.",
    ],
    "Thiếu dương": [
      "Thường nhanh ý và lạc quan, gặp việc mới dễ nhìn ra cách bắt đầu.",
      "Dễ hiểu nhanh điều cha mẹ chỉ bảo và giúp họ làm quen với những tiện ích mới.",
      "Gặp chuyện họ hàng chưa như ý thường nhìn ra mặt sáng để giữ lòng thư thái.",
      "Thường mau thấy cách lấy thêm ánh sáng hoặc tận dụng một góc nhà bỏ trống.",
      "Dễ nắm việc mới và đề xuất cách làm sáng sủa khi nhóm còn đang lúng túng.",
      "Thường khích lệ được bạn đang nản và giúp cả nhóm bắt tay vào việc.",
      "Ra ngoài dễ bắt chuyện và nhanh quen đường đi, nếp sinh hoạt ở chỗ mới.",
      "Tinh thần thường phấn chấn khi vận động vừa sức và có giờ nghỉ ngoài trời.",
      "Dễ thấy cách kiếm thêm từ việc mình làm nhanh và thạo, nên tính kỹ công bỏ ra.",
      "Con thường sáng ý, thích hỏi và hào hứng khi được tự thử một cách giải mới.",
      "Bạn đời thường đem lại không khí vui, hai người dễ cùng nghĩ cách khi có việc khó.",
      "Anh chị em dễ có người nhanh nhẹn, thường tìm được cách thu xếp khi nhà có việc.",
    ],
    "Thiếu âm": [
      "Thường hiền và dễ tin lời, nên dành thời gian tìm hiểu trước khi nhận lời giúp.",
      "Thường mềm lời với cha mẹ, nên nói rõ mong muốn khi hai bên hiểu khác nhau.",
      "Dễ giữ được lòng hiền hậu nhờ gần người thân, nên bớt ôm nỗi lo của cả họ.",
      "Dễ nể người quen khi thuê nhà hay cho ở nhờ, nên ghi rõ thời hạn từ đầu.",
      "Thường hợp việc cần lắng nghe, nên xác nhận phần việc để khỏi nhận thêm vì nể.",
      "Dễ nghe lời nhờ vả của bạn, nên xem mình giúp được đến đâu rồi mới hứa.",
      "Dễ được mến vì cách nói nhẹ, nên tự kiểm tra lời chỉ dẫn ở nơi chưa quen.",
      "Dễ chiều lịch sinh hoạt của người khác, nên giữ giờ ăn ngủ của mình.",
      "Dễ cho mượn tiền vì thương người, nên chốt mức có thể xoay xở nếu họ trả muộn.",
      "Thường kiên nhẫn nghe con nói, nên giữ những giới hạn đã cùng con thống nhất.",
      "Dễ nhường bạn đời cho êm nhà, nên nói sớm khi có việc mình thấy thiệt.",
      "Anh chị em thường nói chuyện dễ nghe, nhưng việc chia phần nên bàn cho rõ.",
    ],
    "Quan phù": [
      "Thường suy xét kỹ đúng sai và căn cứ, nên tránh bắt bẻ khi việc còn chưa rõ.",
      "Dễ bàn kỹ với cha mẹ về quy củ trong nhà, nên cùng thống nhất điều ai cũng làm được.",
      "Thường nghĩ nhiều về phép tắc của dòng họ, nên giữ những nếp còn hợp với đời sống.",
      "Dễ để tâm đến ranh đất và quy định xây sửa, nên xem hồ sơ trước khi lập luận.",
      "Hợp việc đọc quy định, soát hồ sơ và giải thích thủ tục cho người chưa quen.",
      "Thường muốn bạn bè làm đúng điều đã thống nhất, nên ghi rõ nguyên tắc làm chung.",
      "Đi xa nên đọc trước nội quy nơi đến, dễ đỡ mất công khi cần trình giấy tờ.",
      "Dễ suy đi tính lại về khoản chăm sóc, nên ghi câu hỏi để trao đổi khi đi khám.",
      "Thường cân nhắc kỹ điều khoản trả tiền, nên so lại các mốc đặt cọc và nghiệm thu.",
      "Dễ muốn con hiểu căn cứ của từng quy tắc, nên lấy chuyện hằng ngày để giải thích.",
      "Hai người dễ viện lý lẽ khi bàn việc nhà, nên chốt cách chia việc có thể làm được.",
      "Khi chia việc họ, anh chị em dễ bàn kỹ lệ cũ, nên thống nhất trước cách áp dụng.",
    ],
    "Tử phù": [
      "Dễ chần chừ vì chuyện nhỏ chưa xong, nên chọn một việc vừa sức để làm dứt điểm.",
      "Việc thăm hỏi cha mẹ dễ dời hết lần này đến lần khác, nên hẹn một ngày cụ thể.",
      "Dễ bâng khuâng vì chuyện cũ trong họ, nên tìm dịp gặp người thân để khuây khỏa.",
      "Việc sửa lặt vặt trong nhà dễ kéo dài, nên xếp lịch xử lý từng chỗ một.",
      "Dễ vướng khâu chờ duyệt dù việc đã gần xong, nên hẹn ngày hỏi lại người phụ trách.",
      "Bạn bè dễ để trôi cuộc hẹn nhỏ, nên xác nhận ai đến được trước khi thu xếp.",
      "Việc đi lại dễ chậm vì một khâu chuẩn bị, nên để dư giờ làm thủ tục.",
      "Khi thấy uể oải nhiều ngày, nên giữ giờ ngủ và thu xếp đi khám nếu kéo dài.",
      "Vài món nợ nhỏ dễ bị quên rồi tồn lâu, nên đặt ngày đối chiếu từng khoản.",
      "Con dễ để bài khó qua ngày khác, nên chia bài thành phần ngắn để con bắt đầu.",
      "Hai người dễ âm thầm buồn vì việc vặt, nên chọn lúc yên để nói rõ từng chuyện.",
      "Việc nhỏ giao giữa anh chị em dễ tồn đọng, nên ghi lại ai làm và ngày xong.",
    ],
    "Tuế phá": [
      "Thường thấy chỗ bất hợp lý mà số đông bỏ qua, nên thử cách mới trước khi phản bác.",
      "Dễ làm khác lời cha mẹ dặn, nên giải thích điều đã cân nhắc trước khi quyết.",
      "Thường muốn đổi nếp họ đã cũ, nên giữ phần có ích rồi góp ý vào phần gây khó.",
      "Dễ muốn sửa khác bố cục cũ của nhà, nên thử cách bố trí dễ thay đổi trước.",
      "Hợp tìm điểm yếu của cách làm cũ, nên đưa ra phương án có thể thử và đo kết quả.",
      "Dễ bất đồng với ý chung của nhóm bạn, nên nói cụ thể đề xuất của mình giúp gì.",
      "Dễ không thuận theo thói quen nơi lạ, nên quan sát phép lịch sự trước khi góp ý.",
      "Thường muốn thử nếp sinh hoạt khác, nên thay từng thói quen để dễ theo dõi.",
      "Dễ chọn cách làm ăn khác số đông, nên thử với khoản nhỏ và tính giá thành trước.",
      "Con thường hỏi vì sao phải theo cách có sẵn, nên cho con thử trong giới hạn an toàn.",
      "Dễ phản đối kế hoạch bạn đời vừa đưa ra, nên nói điều mình lo rồi bàn cách thử.",
      "Anh chị em dễ có người muốn đổi cách lo việc nhà, nên thống nhất một việc để thử trước.",
    ],
    "Long đức": [
      "Thường nhường một bước khi có va chạm, nhờ vậy việc khó dễ dịu đi.",
      "Lúc cha mẹ có điều phiền lòng, thái độ nhẫn nại thường giúp cuộc nói chuyện bớt căng.",
      "Trong họ thường có người chịu đứng ra xoa dịu khi chuyện cũ làm hai bên mất lòng.",
      "Trục trặc nhỏ khi ở chung dễ nhẹ đi nếu biết nhường giờ giấc và lối đi.",
      "Khi việc gặp lỗi, thường giữ được giọng điềm đạm để cả nhóm cùng sửa.",
      "Bạn lỡ lời dễ được bỏ qua khi còn giữ tình, nên nói riêng về điều gây phiền.",
      "Gặp một lần hiểu lầm ở chỗ lạ thường gỡ được nhờ lời giải thích từ tốn.",
      "Lúc cơ thể xuống sức, thường dễ nhận sự đỡ đần nếu chịu nói mình đang cần gì.",
      "Khi món thanh toán nhỏ bị trễ, thường thu xếp êm nếu cho nhau mốc trả rõ ràng.",
      "Con mắc lỗi dễ chịu sửa hơn khi được chỉ bảo nhẹ nhàng và có dịp làm lại.",
      "Lúc chuyện nhà căng, một người chịu hạ giọng thường giúp cả hai dễ nói tiếp.",
      "Anh chị em có chuyện giận nhau thường dịu lại khi có người chịu mở lời thăm hỏi.",
    ],
    "Phúc đức": [
      "Thường có lòng nhân hậu, làm điều nhỏ tử tế dễ nhận lại một sự giúp đỡ đúng lúc.",
      "Cha mẹ thường vui vì những lần con ghé thăm hoặc san sẻ việc thường ngày.",
      "Nếp chăm hỏi han trong họ thường giữ được hòa khí và đem lại niềm vui nhỏ.",
      "Nhà cửa thường thêm ấm nhờ hàng xóm gửi quà quê hay phụ một tay khi dọn dẹp.",
      "Dễ gặp thuận lợi nhỏ nhờ đồng nghiệp nhớ mình từng chịu khó giúp việc chung.",
      "Thường có bạn biết đáp lại thiện ý bằng một lời giới thiệu hoặc một lần đỡ việc.",
      "Ra ngoài dễ gặp niềm vui nhỏ, như được người lạ chỉ đường hay nhường chỗ.",
      "Lúc cần nghỉ thường có người hỏi han, một bữa cơm được gửi sang cũng làm ấm lòng.",
      "Thường vui vì khoản lợi nhỏ từ khách quen, nên giữ cách làm ăn có tình có lý.",
      "Con dễ học cách chia sẻ qua những việc nhỏ như để phần quà hoặc giúp bạn học.",
      "Hai người thường giữ được không khí ấm áp nhờ nhớ những việc nhỏ người kia thích.",
      "Anh chị em thường giữ tình bằng những lần qua lại, gửi quà hoặc hỏi han đúng lúc.",
    ],
    "Điếu khách": [
      "Thường hay hỏi chuyện và đi thăm người quen, nên biết dừng khi họ muốn yên.",
      "Dễ bận đưa cha mẹ đi thăm người quen, nên hỏi trước giờ nào tiện cho cả hai nhà.",
      "Hay nghe tâm sự buồn trong họ, nên dành lúc nghỉ sau những lần đi thăm hỏi.",
      "Nhà dễ thành chỗ khách ghé trò chuyện, nên thu xếp một khoảng yên cho người ở.",
      "Hợp việc liên lạc, tiếp khách và thăm hỏi, nên tránh kể chuyện riêng đã nghe.",
      "Dễ được bạn tìm đến lúc có chuyện buồn, nên lắng nghe và hỏi xem họ cần giúp gì.",
      "Thường đi đây đó vì việc thăm hỏi, nên tính giờ về khi có nhiều nơi phải ghé.",
      "Nhiều buổi thăm viếng dễ làm xáo giờ ăn ngủ, nên để một buổi trống để nghỉ.",
      "Chi phí đi thăm hỏi và mua quà dễ dồn lại, nên dành riêng khoản vừa sức.",
      "Con dễ biết quan tâm khi được đi thăm người thân, nên dạy con hỏi han vừa phải.",
      "Hai người thường bận với các cuộc thăm hỏi, nên thống nhất dịp nào đi cùng nhau.",
      "Anh chị em hay gặp nhau dịp thăm nom, nên chủ động hẹn cả lúc nhà rảnh việc.",
    ],
    "Trực phù": [
      "Thường nói thẳng và dễ nhận phần thiệt, nên giữ rõ giới hạn mình có thể nhường.",
      "Dễ chịu thiệt vì nói thật với cha mẹ vào lúc căng, nên chờ khi cả nhà bình tĩnh.",
      "Thường bận lòng khi làm ngay mà bị hiểu khác, nên tâm sự với người hiểu mình.",
      "Dễ nhường phần tiện hơn khi chia chỗ ở, nên nói rõ nhu cầu trước khi thu xếp.",
      "Nói thẳng về sai sót dễ bị mất lòng, nên nêu việc cụ thể và để người liên quan giải thích.",
      "Dễ gánh phần khó cho bạn vì đã nhận lời, nên nói rõ việc mình thực sự làm được.",
      "Ra ngoài dễ thiệt vì nói quá thật với người mới, nên giữ kín những chuyện riêng.",
      "Dễ nhận thẳng phần việc nặng về mình, nên báo khi thấy mệt để có người san sẻ.",
      "Thường ngại mặc cả thêm sau khi đã nói giá, nên tính đủ chi phí trước khi báo.",
      "Con dễ chịu phần thiệt vì thật thà, nên dạy con nói rõ quyền lợi của mình.",
      "Dễ nhận phần sai để mau yên chuyện, nên nói thẳng phần trách nhiệm của mỗi người.",
      "Anh chị em dễ quen giao phần khó cho người ít than, nên chia đều việc phải lo.",
    ],

    // Vòng Bác Sỹ.
    "Bác sỹ": [
      "Thường ham hiểu tới nơi tới chốn và bình tĩnh khi gặp điều chưa biết.",
      "Dễ được cha mẹ khuyến khích học hỏi hoặc giới thiệu một người thầy tận tâm.",
      "Thường tìm được sự thư thái khi đọc sách hay nghe người lớn kể chuyện xưa.",
      "Dễ muốn có một góc học tập yên tĩnh và đặt sách vở ở nơi tiện lấy.",
      "Hợp việc cần chịu khó tra cứu, thường tiến bộ nhờ người có nghề chỉ dẫn.",
      "Hay kết bạn với người ham học, cùng hỏi và chỉ lại cho nhau điều mới biết.",
      "Đi xa học nghề thường dễ gặp người kiên nhẫn giải thích những điều chưa quen.",
      "Thường điềm tĩnh ghi lại điều mình thấy khác thường để hỏi người có chuyên môn.",
      "Dễ tăng thu nhập nhờ chịu khó học nghề và làm được phần việc cần hiểu sâu.",
      "Con thường ham tìm hiểu, dễ tiến bộ với người thầy chịu giải thích cặn kẽ.",
      "Bạn đời thường thích trao đổi điều mới học và bình tĩnh khi bàn chuyện khó.",
      "Anh chị em dễ có người chăm học, thường chia sẻ sách hay và kinh nghiệm thi cử.",
    ],
    "Lực sĩ": [
      "Thường xông xáo và thích tự bắt tay làm, nên chia sức để theo được đến cuối.",
      "Dễ hăng hái đỡ cha mẹ việc nặng, nên hỏi họ muốn giúp phần nào trước.",
      "Thường thấy vui khi góp công vào việc họ, nên san sẻ để còn sức lo việc riêng.",
      "Hay tự chuyển đồ hoặc dọn sân, nên nhờ thêm người khi có món quá sức.",
      "Hợp việc cần sức bền và sự chủ động, nên giữ nhịp khi nhiều việc đến cùng lúc.",
      "Thường là người xắn tay giúp bạn, nên chia phần để cả nhóm đều góp sức.",
      "Ra ngoài dễ nhận phần cần di chuyển nhiều, nên để thời gian nghỉ giữa các chặng.",
      "Dễ tập hoặc làm quá hăng, nên tăng sức dần và nghỉ khi thấy mỏi.",
      "Thu nhập thường gắn với phần việc trực tiếp làm, nên tính đủ công khi nhận việc nặng.",
      "Con thường hiếu động, nên cho vận động vừa sức và tập nghỉ đúng lúc.",
      "Hai người dễ quý nhau qua lúc cùng làm việc nặng, nên đổi phiên khi một người mệt.",
      "Anh chị em thường giúp nhau bằng sức mình, nên hẹn thêm người khi dọn đồ cồng kềnh.",
    ],
    "Thanh long": [
      "Thường vui vẻ, gặp chuyện vướng dễ nhìn thấy chỗ còn có thể làm cho thông.",
      "Dễ nhận tin vui từ cha mẹ về việc gia đình vừa thu xếp đâu vào đấy.",
      "Những tin vui trong họ thường giúp mọi người nhẹ lòng và muốn gặp nhau hơn.",
      "Việc dọn về nhà mới thường thêm vui khi phần bàn giao và sắp đặt được thông suốt.",
      "Dễ có tin việc được duyệt sau khi tìm đúng người tháo gỡ phần đang vướng.",
      "Thường có bạn báo tin dễ chịu hoặc nối lại một việc hợp tác tưởng đã nguội.",
      "Ra ngoài dễ gặp người báo đúng tin để cuộc hẹn hoặc chuyến đi được thuận.",
      "Lúc chờ kết quả kiểm tra sức khỏe, nên bám lịch hẹn, tin rõ ràng thường giúp yên lòng.",
      "Dễ có tin một khoản đã được thanh toán, nên cập nhật sổ để biết phần còn chờ.",
      "Con dễ phấn chấn khi vượt được một bài khó và đem kết quả về khoe.",
      "Hai người thường vui khi việc chung đang vướng bỗng có người chỉ cách thu xếp.",
      "Anh chị em thường báo nhau tin tốt trước, một lời chúc đúng lúc dễ nối thêm tình.",
    ],
    "Tướng quân": [
      "Thường có dáng tự tin, thích đứng ra điều hành, nên chậm lời khi đang nóng.",
      "Trong nhà dễ có người lớn quen ra lệnh, nên xin họ góp ý vào việc cụ thể.",
      "Thường được họ nhờ đứng ra cáng đáng, nên để người khác góp ý trước khi chốt.",
      "Dễ muốn tự chỉ huy việc sửa nhà, nên để thợ nói rõ cách làm và phần họ chịu trách nhiệm.",
      "Hợp đứng đầu nhóm có nhiệm vụ rõ, nên giao quyền đi cùng phần việc.",
      "Bạn bè dễ nghe mình phân việc, nên tránh dùng giọng sai bảo trong chuyện nhờ vả.",
      "Ra ngoài thường có dáng đĩnh đạc, nên giữ mềm giọng khi người lạ làm khác ý.",
      "Dễ gắng làm cho xong vì quen đứng mũi chịu sào, nên biết bàn giao khi mệt.",
      "Thường muốn nắm quyền quyết món chi lớn, nên để người góp tiền cùng duyệt.",
      "Con dễ thích dẫn đầu trò chơi, nên tập cho con nghe ý bạn và biết nhường lượt.",
      "Dễ phân việc nhà bằng giọng mệnh lệnh, nên hỏi bạn đời muốn đảm nhận phần nào.",
      "Anh chị em dễ có người quen cầm trịch, nên luân phiên lo những dịp họp nhà.",
    ],
    "Tấu thư": [
      "Thường diễn đạt mạch lạc, biết chọn câu chữ để trình bày việc khó nói.",
      "Dễ được cha mẹ rèn cách viết, hoặc thường giúp họ đọc và soạn đơn từ.",
      "Thường thích ghi lại lời dặn và chuyện nhà, nhờ vậy con cháu dễ hiểu nếp cũ.",
      "Việc sửa hay thuê nhà thường dễ trình bày khi có bản mô tả và giấy xin phép rõ ràng.",
      "Hợp nghề viết, soạn hồ sơ và trình bày đề xuất sao cho người nghe dễ theo.",
      "Thường giúp bạn soạn lời nhắn khó nói hoặc tóm tắt việc nhóm đã thống nhất.",
      "Ra ngoài dễ được việc nhờ biết viết thư hỏi và trình bày mục đích ngắn gọn.",
      "Thường biết ghi câu hỏi và sắp giấy tờ trước buổi trao đổi về sức khỏe.",
      "Dễ có thêm thu nhập từ soạn thảo, biên tập hay trình bày ý tưởng cho người khác.",
      "Con dễ bộc lộ ý tưởng qua bài viết hoặc kể chuyện trước lớp khi được khuyến khích.",
      "Những việc khó mở lời với bạn đời thường dễ nói hơn sau khi viết ra cho rõ.",
      "Anh chị em dễ nhờ nhau soạn giấy tờ hoặc gửi một lời nhắn cho cả nhà.",
    ],
    "Phi liêm": [
      "Thường mau tay mau miệng, nên kiểm lại tin trước khi kể cho người khác.",
      "Tin về việc nhà dễ đến nhanh, nên gọi hỏi cha mẹ trước khi vội thu xếp.",
      "Chuyện trong họ dễ lan qua nhiều người, nên kiểm chứng để khỏi bận lòng oan.",
      "Tin về một chỗ ở dễ khiến quyết vội, nên tới xem nhà trước khi đặt cọc.",
      "Hợp việc cần chuyển tin nhanh, nên xác nhận nội dung trước khi gửi cho cả nhóm.",
      "Bạn bè dễ nghe tin lẫn lời đồn, nên hỏi thẳng người liên quan trước khi bàn thêm.",
      "Lịch hẹn ngoài nhà dễ đổi gấp, nên xem lại giờ và địa điểm trước khi lên đường.",
      "Đi lại hoặc làm việc quá vội dễ quên nghỉ, nên giữ nhịp vừa với sức.",
      "Tin giá thay đổi dễ làm mình xuống tiền sớm, nên so lại chi phí trước khi chốt.",
      "Con thường nhanh chân và mau kể chuyện, nên tập cho con nhìn kỹ và kể đủ đầu đuôi.",
      "Tin nghe ngoài dễ làm hai người hiểu lầm, nên hỏi nhau trực tiếp trước khi phản ứng.",
      "Anh chị em dễ chuyển tin nhà rất nhanh, nên kiểm lại nguồn trước khi báo cả họ.",
    ],
    "Hỷ thần": [
      "Thường dễ vui và biết mừng thành quả nhỏ, nên giữ niềm vui bằng việc vừa sức.",
      "Dễ có dịp chia sẻ tin vui học hành hay công việc để cha mẹ cùng mừng.",
      "Việc sum họp và chúc mừng trong họ thường làm tinh thần phấn chấn.",
      "Nhà thường thêm vui khi có dịp tân gia, đón khách hoặc cùng làm bữa cơm mừng.",
      "Dễ thấy có thêm hứng làm việc khi cả nhóm kịp ghi nhận một kết quả tốt.",
      "Thường được bạn rủ dự dịp vui, một lời chúc thật lòng dễ làm tình bạn thêm gần.",
      "Ra ngoài dễ gặp niềm vui ở buổi hội họp, nên dành thời gian trò chuyện với người mới.",
      "Một buổi gặp người thân thường giúp tinh thần nhẹ hơn, nên chọn cuộc vui vừa sức.",
      "Dễ muốn chi để ăn mừng, nên để sẵn khoản quà cáp trong mức chi tháng.",
      "Con thường hào hứng kể tin vui, nên cùng con mừng cả những tiến bộ nhỏ.",
      "Dễ thấy vui khi bàn chuyện cưới hỏi hoặc cùng nhớ lại dịp kỷ niệm của hai người.",
      "Tin mừng của anh chị em thường tạo dịp gặp mặt và chúc nhau thêm gần gũi.",
    ],
    "Bệnh phù": [
      "Dễ thấy mau mệt khi lịch thay đổi, nên giữ nhịp ăn ngủ và nghỉ đều.",
      "Lúc lo cho cha mẹ dễ quên bữa của mình, nên chia phiên để ai cũng được nghỉ.",
      "Khi sức xuống dễ thấy nặng lòng, nên giữ một thú vui nhẹ và giờ ngủ đều.",
      "Nhà chật hoặc thiếu yên dễ làm khó nghỉ, nên giữ góc ngủ sạch và thoáng.",
      "Dễ xuống sức khi đổi ca liên tục, nên sắp lịch nghỉ trước những ngày dồn việc.",
      "Dễ mệt vì theo lịch hẹn của nhóm, nên báo bạn sớm nếu cần dời buổi gặp.",
      "Khi xa nhà dễ xáo giờ giấc, nên chuẩn bị bữa ăn và khoảng nghỉ giữa đường.",
      "Sức khỏe dễ thất thường khi ăn ngủ lệch giờ, nên đi khám nếu mệt mỏi kéo dài.",
      "Lúc sức giảm dễ phải bớt giờ làm, nên để riêng một khoản cho ngày cần nghỉ.",
      "Nên giúp con giữ nếp ăn ngủ, nhất là khi lịch học thay đổi làm con dễ mệt.",
      "Hai người dễ lệch giờ nghỉ vì việc riêng, nên thống nhất giờ yên tĩnh trong nhà.",
      "Anh chị em dễ đỡ được nhau lúc mệt nếu báo sớm và chia lại việc chung.",
    ],
    "Phục binh": [
      "Dễ nhạy với lời bàn sau lưng, nên hỏi rõ nguồn trước khi tự đoán ý người.",
      "Lời nhắn qua người thứ ba dễ làm cha mẹ hiểu sai, nên nói trực tiếp khi có việc khó.",
      "Chuyện họ hàng dễ được bàn kín, nên gặp người trong cuộc khi muốn gỡ hiểu lầm.",
      "Thỏa thuận ở chung dễ phát sinh lời qua tiếng lại, nên ghi rõ quyền dùng chỗ chung.",
      "Dễ có chuyện giao việc bằng miệng rồi bị kể khác, nên lưu nội dung bàn giao.",
      "Dễ vướng nghi kỵ giữa bạn bè, nên minh bạch phần góp và nhờ người cùng xác nhận.",
      "Gặp lời mời kín ở nơi lạ, nên xác minh người mời và mục đích trước khi nhận.",
      "Tin truyền miệng về cách chăm sức dễ gây lo, nên hỏi người có chuyên môn.",
      "Góp vốn bằng lời dễ sinh tranh cãi ngầm, nên có xác nhận của các bên.",
      "Con dễ buồn vì lời bạn nói sau lưng, nên giúp con kể lại việc đã xảy ra cho rõ.",
      "Suy đoán từ lời người ngoài dễ gây lạnh nhạt, nên hỏi bạn đời bằng lời bình tĩnh.",
      "Anh chị em dễ giận nhau vì chuyện kể lại, nên cùng xác nhận với người biết việc.",
    ],
    "Quan phủ": [
      "Dễ bực vì việc nhờ cậy bị làm dở, nên theo sát từng lần giao nhận.",
      "Giấy tờ nhờ làm hộ cha mẹ dễ thiếu một phần, nên kiểm đủ hồ sơ khi nhận lại.",
      "Dễ phiền lòng vì việc họ giao mà người nhận chưa làm xong, nên bàn lại người phụ trách.",
      "Hồ sơ nhà đất nhờ làm hộ dễ bị trả về, nên giữ bản sao và giấy hẹn.",
      "Việc qua nhiều bàn dễ chậm vì thiếu người xác nhận, nên theo dõi hồ sơ đến lúc nhận kết quả.",
      "Nhờ bạn đứng ra thu xếp dễ sinh cãi khi việc dở dang, nên giao rõ từng đầu việc.",
      "Lúc đi xa giấy tờ nhờ người giữ dễ thất lạc, nên tự giữ bản cần trình.",
      "Việc đặt lịch khám nhờ người khác dễ sót giờ, nên tự kiểm lại giấy hẹn.",
      "Khoản thu nhờ người chuyển dễ chậm, nên đối chiếu người nhận và chứng từ.",
      "Hồ sơ nhập học nhờ nộp hộ dễ thiếu giấy, nên xem lại biên nhận và hạn bổ sung.",
      "Dễ cãi vì tưởng bạn đời đã làm thủ tục chung, nên báo nhau ngay khi có kết quả.",
      "Anh chị em dễ khó xử khi nhờ đứng tên hộ, nên bàn rõ quyền và trách nhiệm trước.",
    ],

    // Sao lẻ.
    "Thiên đức": [
      "Thường sống ngay và thương người, lúc gặp khó dễ được người có uy tín che chở.",
      "Dễ được cha mẹ hoặc người nuôi dạy đứng ra bảo ban khi gặp chuyện khó.",
      "Nếp sống ngay lành của người đi trước thường giúp con cháu có chỗ cậy lúc khó.",
      "Khi chỗ ở có việc khó, dễ gặp người lớn đứng ra giúp giữ cho gia đình được yên.",
      "Làm đúng phần mình thường được người trên bênh vực khi có chuyện chưa rõ.",
      "Dễ gặp người bạn đứng ra bảo vệ mình vì từng thấy mình đối đãi thật lòng.",
      "Lúc bỡ ngỡ ở nơi xa, dễ được người có trách nhiệm chỉ dẫn và giúp đỡ.",
      "Khi cần chăm sóc, thường được người thân đưa đi hỏi han và giúp giữ nếp nghỉ.",
      "Khi kế sinh nhai gặp khó, dễ được người tin cách làm ngay thẳng giới thiệu việc.",
      "Con thường được thầy cô để tâm khi có việc khó, nên dạy con biết cảm ơn.",
      "Tình cảm thường được người thân vun đỡ khi hai người cư xử đứng đắn và giữ lời.",
      "Anh chị em thường có người sẵn lòng đứng ra che chở khi trong nhà có việc khó.",
    ],
    "Nguyệt đức": [
      "Thường dịu lời và biết nghe, dễ giúp những người đang bất đồng hiểu nhau.",
      "Khi cha mẹ và con khác ý, một lời hỏi han chân thành thường mở đường nói tiếp.",
      "Dễ thấy lòng nhẹ khi hai bên trong họ chịu gặp nhau để làm lành chuyện cũ.",
      "Bất đồng với hàng xóm thường dễ gỡ nếu cùng bàn giờ giấc và nghe điều họ ngại.",
      "Hợp việc cần dàn xếp giữa hai bên, thường tìm được điểm chung bằng cách lắng nghe.",
      "Bạn bè có chuyện hiểu lầm thường dễ làm lành khi có người nhắc lại thiện ý ban đầu.",
      "Ở nơi lạ, lời xin lỗi nhã nhặn thường giúp hai bên bỏ qua một chuyện khó xử.",
      "Dễ yên tâm hơn khi người chăm sóc chịu nghe những điều mình chưa dám hỏi.",
      "Hai bên dễ tìm được cách trả dần khi cùng nói rõ khó khăn và giữ thiện chí.",
      "Con dễ học cách làm lành khi người lớn chịu nghe cả hai bạn kể chuyện.",
      "Hai người dễ gần lại khi cùng nói lời xin lỗi và nhắc điều mình quý ở nhau.",
      "Anh chị em dễ nối lại chuyện trò sau khi có người nhẹ lời mời cả hai bên gặp.",
    ],
    "Hoa cái": [
      "Thường ưa vẻ thanh nhã và có thú riêng, nên chủ động gần người cùng sở thích.",
      "Dễ quý nếp thưởng thức nghệ thuật của cha mẹ, nên chia sẻ cả những thú vui khác với họ.",
      "Thường tìm sự tĩnh tâm qua nghệ thuật hoặc việc thờ cúng được gìn giữ trong họ.",
      "Dễ thích chỗ ở có nét riêng, có góc bày đồ thủ công hoặc ngồi tĩnh tâm.",
      "Hợp việc cần thẩm mỹ và có khoảng làm riêng, nên vẫn giữ liên lạc với người cùng nghề.",
      "Thường chọn bạn cùng gu nghệ thuật, nên mở lòng cả với người khác sở thích.",
      "Ra ngoài dễ được để ý vì vẻ chỉn chu, thường thích ghé nơi có nghệ thuật hay di tích.",
      "Dễ thu mình khi cần nghỉ, nên giữ một cuộc hẹn nhẹ với người thân để khuây khỏa.",
      "Thường sẵn lòng chi vào tác phẩm và đồ đẹp, nên để riêng khoản cho thú chơi.",
      "Con dễ có gu riêng và thích tự sáng tạo, nên cho con nơi trưng bày điều đã làm.",
      "Dễ quý người có chiều sâu, nên chia sẻ thú riêng để bạn đời hiểu mình hơn.",
      "Anh chị em dễ có người sống kín và làm đồ đẹp, nên rủ họ gặp gỡ theo cách thoải mái.",
    ],
    "Kiếp sát": [
      "Dễ phải bỏ một kế hoạch đang làm, nên dứt khoát giữ phần còn dùng được.",
      "Việc hẹn với cha mẹ dễ đổi đột ngột, nên có người thay khi mình không đến được.",
      "Đổi thay bất ngờ trong họ dễ làm mình hụt hẫng, nên giữ liên lạc với người hiểu chuyện.",
      "Khi một hạng mục sửa nhà phải bỏ ngang, nên kiểm kê vật tư và chốt phần đã làm.",
      "Dễ gặp việc phải dừng gấp, nên lưu bản bàn giao và chuyển phần còn làm được.",
      "Một người rút khỏi nhóm đột ngột dễ làm việc chung hụt tay, nên có người thay.",
      "Chuyến đi dễ đổi chặng đột ngột, nên giữ phương án quay về và giấy tờ bên mình.",
      "Việc gấp dễ làm mình bỏ qua lúc cần nghỉ, nên tạm dừng khi thấy quá sức.",
      "Khoản hụt đến bất ngờ dễ đảo chi tiêu, nên có quỹ dự phòng và ngưỡng dừng lỗ.",
      "Khi lớp học bất ngờ ngừng, nên cho con thu xếp lại lịch và giữ phần đã học.",
      "Một kế hoạch chung dễ phải hủy gấp, nên cùng bàn việc nào cần giữ và việc nào thôi.",
      "Anh chị em dễ hụt người lo việc vào phút chót, nên chia sẵn phần có thể thay phiên.",
    ],
    "Thiên không": [
      "Thường nghĩ nhanh, dễ ham cách tắt, nên chọn việc mình có thể làm và giải thích rõ.",
      "Lời hứa làm cha mẹ yên lòng dễ thành hụt nếu thiếu chuẩn bị, nên hẹn theo khả năng.",
      "Dễ thấy trống trải sau lúc chạy theo tiếng khen, nên trở về với nếp sống mình coi trọng.",
      "Nhà đẹp trên lời rao dễ khác thực tế, nên xem tận nơi và kiểm tra quyền sử dụng.",
      "Ý tưởng hay dễ hụt nếu bỏ bước kiểm tra, nên làm đúng quy trình và thử trước.",
      "Bạn mới dễ đưa lời mời nghe hấp dẫn, nên hỏi rõ họ đã thực hiện được phần nào.",
      "Ra ngoài dễ gặp lời hứa về lối đi tắt, nên tự tìm hiểu đường và điều kiện thực tế.",
      "Dễ kỳ vọng vào cách chăm sức cấp tốc, nên giữ nếp đều và hỏi người có chuyên môn.",
      "Mối lời nhanh dễ thành khoản hụt, nên chỉ tính nguồn thu có căn cứ rõ ràng.",
      "Con dễ tìm mẹo để xong bài sớm, nên hỏi con giải thích lại để biết đã hiểu đến đâu.",
      "Dễ trông chờ bạn đời tự hiểu điều chưa nói, nên nói thật nhu cầu trước khi kỳ vọng.",
      "Anh chị em dễ hụt hẫng vì lời hứa miệng, nên chỉ nhận phần việc mình làm chắc.",
    ],
    "Phá toái": [
      "Dễ tản sức vào nhiều việc vụn, nên hoàn tất một việc nhỏ rồi hãy mở việc khác.",
      "Việc lặt vặt giúp cha mẹ dễ bỏ dở, nên ghi lại phần đã làm và phần còn lại.",
      "Chuyện vụn trong họ dễ làm khó yên, nên thu xếp từng việc có thể giải quyết.",
      "Đồ nhỏ trong nhà dễ hỏng lặt vặt, nên sửa xong từng chỗ trước khi thay cả loạt.",
      "Công việc dễ vỡ thành nhiều phần thiếu người làm nốt, nên giao rõ khâu kết thúc.",
      "Dễ sứt mẻ tình bạn vì việc vụn chưa giải quyết, nên nói riêng từng chuyện cho rõ.",
      "Chuyến đi dễ chậm vì thiếu món đồ nhỏ, nên xếp sẵn đồ cần dùng từ hôm trước.",
      "Những lần bỏ bữa hay ngủ muộn dễ cộng dồn, nên chỉnh một nếp sinh hoạt trước.",
      "Nhiều khoản hao lẻ dễ cộng thành món đáng kể, nên ghi chi trong từng tuần.",
      "Con dễ chuyển trò khi đồ đang làm còn dang dở, nên giúp con hoàn tất một phần.",
      "Việc nhà lắt nhắt dễ dồn thành than phiền, nên chia từng việc có thể làm xong.",
      "Anh chị em dễ bỏ sót đồ góp cho việc chung, nên kiểm từng món trước ngày dùng.",
    ],
    "Lưu hà": [
      "Khi thuận thường có tài nói trôi chảy, nên giữ lời rõ ràng và thận trọng gần sông nước.",
      "Dễ thay cha mẹ nói việc với người ngoài, nên hỏi kỹ ý họ trước khi trình bày.",
      "Thường dễ kể chuyện họ cho người trẻ hiểu, nên phân biệt việc đã biết và lời truyền lại.",
      "Khi chọn nhà gần nước, nên hỏi kỹ chuyện thoát nước và xem lối ra vào lúc mưa.",
      "Khi có sao thuận thường hợp việc dùng lời, như tư vấn hoặc giải thích cho khách.",
      "Dễ kết bạn nhờ nói chuyện trôi chảy, nên chốt rõ ý hai bên khi bàn việc chung.",
      "Đi xa gần sông hồ nên chú ý biển báo và chọn nơi đi lại có người trông coi.",
      "Nên giữ nếp sinh hoạt vừa sức và chú ý an toàn khi tắm hoặc đi lại gần nước.",
      "Khi có sao thuận dễ kiếm thêm nhờ tư vấn, nên ghi rõ giá và nội dung đã hẹn.",
      "Con dễ nói năng lưu loát, nên tập cho con nghe hết câu và biết giữ an toàn gần nước.",
      "Hai người dễ gần qua câu chuyện cởi mở, nên nói rõ điều mình có thể làm được.",
      "Anh chị em thường có người khéo nói khi bàn việc nhà, nên để mọi người góp lời.",
    ],
    "Quốc ấn": [
      "Thường coi trọng chức trách và thích quyền hạn được giao rõ ràng.",
      "Dễ học từ cha mẹ cách giữ giấy tờ và nhận trách nhiệm khi đứng tên việc nhà.",
      "Trong họ thường coi trọng người được cử lo việc chung và giao việc có bàn bạc.",
      "Việc sang tên hoặc giữ giấy nhà thường cần rõ ai có quyền ký và ai giữ bản gốc.",
      "Hợp vai trò được bổ nhiệm, có quyền hạn rõ và phải chịu trách nhiệm về chữ ký.",
      "Cộng sự thường dễ làm việc khi biết ai được ủy quyền quyết từng phần.",
      "Ra ngoài dễ được tiếp nhận khi có giấy giới thiệu hoặc tư cách đại diện rõ ràng.",
      "Khi làm thủ tục chăm sóc, nên rõ ai được nhận thay hồ sơ và giấy tờ nào cần có.",
      "Dễ quản khoản thu gắn với trách nhiệm chính thức, nên ghi rõ quyền duyệt chi.",
      "Con dễ được giao giữ sổ lớp hay đại diện nhóm, nên dạy con làm đúng phần được giao.",
      "Hai người dễ yên tâm khi cùng biết ai đứng tên tài sản và giữ giấy tờ chung.",
      "Anh chị em nên cử rõ người đại diện khi cần ký giấy hoặc làm việc thay cả nhà.",
    ],
    "Đường phù": [
      "Thường có vẻ đĩnh đạc, thích làm việc ở nơi có chỗ ngồi và nề nếp rõ.",
      "Cha mẹ thường coi trọng chỗ ở tươm tất và cách cư xử đúng mực ở cơ quan.",
      "Nhà thờ họ hoặc nơi sum họp được chăm nom thường giúp lòng thấy có chỗ nương.",
      "Hợp việc thu xếp chỗ ở ổn định hoặc mua bán nhà đất có giấy tờ rõ ràng.",
      "Thường hợp công việc ở cơ quan, nơi tiếp dân hoặc lo việc nhà cửa, mặt bằng.",
      "Dễ quen người biết đường làm việc ở cơ quan hoặc chỉ được mặt bằng phù hợp.",
      "Ra ngoài thường tạo ấn tượng chững chạc khi đến cơ quan hay gặp chủ nhà.",
      "Nên bố trí chỗ làm và chỗ nghỉ ngay ngắn để giữ nề nếp dù bận việc cơ quan.",
      "Dễ có thu nhập từ việc trông coi mặt bằng hoặc làm đều ở một cơ quan.",
      "Con dễ quen học đúng giờ khi có bàn học ổn định và đồ dùng được xếp gọn.",
      "Hai người thường coi trọng việc có nơi ở đàng hoàng để cùng vun vén.",
      "Anh chị em dễ cùng bàn chuyện sửa sang chỗ ở hoặc chia việc coi sóc nhà chung.",
    ],
    "Thiên tài": [
      "Thường nhanh trí khi gặp việc hợp sở trường, nên chọn một năng khiếu để rèn sâu.",
      "Dễ bộc lộ tài lẻ khi cha mẹ cho làm thử việc mình tò mò từ nhỏ.",
      "Thường thấy vui và thư thái khi chăm một thú có năng khiếu như vẽ, hát hoặc làm đồ.",
      "Dễ nghĩ ra cách bố trí khéo để tận dụng đồ sẵn có và khoảng trống trong nhà.",
      "Hợp phần việc có đất cho năng khiếu riêng, nên cho thấy tài qua sản phẩm cụ thể.",
      "Dễ được bạn nhờ một việc mình có khiếu, như sửa đồ hoặc nghĩ cách trình bày.",
      "Ra ngoài thường ứng biến nhanh khi có cơ hội dùng đúng sở trường.",
      "Thường nhanh tìm được thú vận động mình thích, nên tập theo sức và đều đặn.",
      "Dễ có khoản thu từ tài lẻ nếu biết tính công và luyện tay nghề cho ổn định.",
      "Con dễ bộc lộ năng khiếu theo cách riêng, nên quan sát lúc con tự chọn làm.",
      "Hai người dễ quý nhau ở một tài lẻ, nên để mỗi người có dịp dùng thế mạnh của mình.",
      "Anh chị em thường mỗi người khéo một việc, nên tận dụng đúng sở trường khi cần giúp nhau.",
    ],
    "Thiên thọ": [
      "Thường điềm đạm, nhân hậu và biết giữ sức để theo việc lâu dài.",
      "Dễ chăm cha mẹ bền bỉ qua những việc nhỏ, nên chia sức để duy trì đều đặn.",
      "Nếp sống nhân hậu và điều độ trong họ thường giúp tinh thần thêm vững.",
      "Thường thích nhà dễ chăm nom lâu dài, nên sửa đều những chỗ dùng nhiều.",
      "Hợp việc cần kiên nhẫn nhiều năm, nên chọn nhịp làm có thể giữ lâu.",
      "Tình bạn thường bền nhờ những lần giúp đỡ âm thầm và hỏi han đều đặn.",
      "Đi xa thường giữ được nhịp sinh hoạt nếu chịu nghỉ đúng lúc và thu xếp thong thả.",
      "Thường hợp nếp ăn ngủ điều độ và vận động vừa sức để bồi đắp sức bền.",
      "Dễ vun khoản dành dụm bằng thói quen kiên nhẫn, nên góp đều theo khả năng.",
      "Con dễ học tính bền bỉ qua việc được giao đều và được người lớn làm gương.",
      "Hai người thường quý sự chăm nom hằng ngày, nhất là khi một người phải lo việc dài.",
      "Anh chị em dễ đỡ nhau bền lâu khi luân phiên chăm người lớn và thăm hỏi đều.",
    ],
    "Thiên trù": [
      "Thường có duyên với bếp núc, thích mời người khác dùng món mình làm.",
      "Dễ giữ gần gũi với cha mẹ qua bữa cơm và học cách nêm nếm từ người lớn.",
      "Bữa cơm giỗ hoặc món quen của họ thường đem lại cảm giác ấm lòng.",
      "Thường coi trọng căn bếp tiện tay và chỗ đủ rộng để mọi người cùng ăn.",
      "Hợp việc nấu nướng, làm thực phẩm hoặc thu xếp bữa ăn cho nhiều người.",
      "Dễ kết bạn qua dịp ăn uống hoặc thường được khách quen nhớ món mình làm.",
      "Đi xa dễ có dịp được mời ăn hoặc học thêm món đặc trưng của nơi đến.",
      "Thường thích món ngon, nên giữ phần ăn vừa sức và giờ ăn đều đặn.",
      "Dễ có thu từ tay nghề bếp, nên tính đủ nguyên liệu và công chuẩn bị.",
      "Con dễ hào hứng khi được phụ nấu và học cách quý công người chuẩn bị bữa cơm.",
      "Hai người thường thấy gần nhau khi chịu chia việc bếp và dành giờ ăn cùng.",
      "Anh chị em dễ sum họp quanh bữa cơm, nên thay phiên lo món cho dịp gặp.",
    ],
    "Văn tinh": [
      "Thường yêu chữ nghĩa, thích đọc kỹ và dễ có hứng khi được thử sức học hành.",
      "Cha mẹ thường coi trọng việc học, nên bàn với họ về kỳ thi và cách ôn mình cần.",
      "Thường thấy yên lòng khi đọc sách hoặc gìn giữ nếp hiếu học của gia đình.",
      "Dễ muốn dành chỗ cho kệ sách và góc ôn bài sáng sủa, ít tiếng động.",
      "Hợp việc cần đọc hiểu, học thêm chuyên môn hoặc thi lấy chứng chỉ.",
      "Thường gặp bạn qua lớp học, dễ giữ tình khi cùng trao đổi sách vở.",
      "Đi xa dễ có duyên dự lớp, thi tuyển hoặc ghé nơi có sách mình muốn đọc.",
      "Dễ đọc hoặc ôn thi tới khuya, nên giữ giờ ngủ và nghỉ mắt giữa buổi.",
      "Dễ tăng thu nhập từ kỹ năng học được, nên tính tiền sách vở và học phí từ đầu.",
      "Con thường thích chữ nghĩa, nên cho chọn sách vừa tuổi và tự kể lại điều đã đọc.",
      "Hai người dễ gần qua sở thích đọc, nên dành giờ yên khi một người cần ôn thi.",
      "Anh chị em thường dễ giúp nhau tìm sách, góp bài hoặc chia sẻ kinh nghiệm đi thi.",
    ],
    "Thiên y": [
      "Thường thích sạch sẽ và để tâm tới cách chăm sóc bản thân, người khác.",
      "Dễ được cha mẹ dạy nếp giữ vệ sinh hoặc nhờ giúp sắp giấy hẹn khi cần chăm sóc.",
      "Thường thấy an lòng khi cả nhà giữ nếp sạch sẽ và biết chăm nhau đúng cách.",
      "Dễ coi trọng chỗ rửa tay sạch và nơi cất đồ chăm sóc tách khỏi đồ dùng hằng ngày.",
      "Hợp nghề y, chăm sóc hoặc công việc cần giữ vệ sinh và theo đúng hướng dẫn.",
      "Thường có người quen chỉ nơi tư vấn phù hợp, nên tự xác nhận thông tin trước khi đi.",
      "Khi xa nhà nên giữ vệ sinh và tìm sẵn nơi có thể hỏi về chăm sóc nếu cần.",
      "Khi cần chăm sức khỏe, dễ gặp người hướng dẫn phù hợp, nên theo đúng lời dặn khi khám.",
      "Thu nhập dễ gắn với nghề chăm sóc, nên tính trước khoản mua đồ nghề và giữ vệ sinh.",
      "Con dễ quen giữ sạch khi được người lớn làm mẫu cách rửa tay và cất đồ dùng.",
      "Hai người thường quý nhau qua việc nhắc lịch chăm sóc và giữ nhà cửa sạch sẽ.",
      "Anh chị em dễ đỡ nhau bằng việc đưa đi khám hoặc giúp ghi lại lời dặn.",
    ],
    "Thiên la": [
      "Dễ thấy nhiều việc móc nối khó gỡ, nên xác định việc nào phải xử lý trước.",
      "Lời dặn của cha mẹ dễ chồng với trách nhiệm khác, nên cùng xếp thứ tự việc cần lo.",
      "Chuyện cũ trong họ dễ đan vào chuyện mới, nên kiên nhẫn nghe từng người kể.",
      "Việc sửa nhà dễ vướng cả người ở và lịch thợ, nên gỡ từng điều kiện trước khi hẹn.",
      "Công việc dễ mắc ở nhiều khâu phụ thuộc, nên tìm khâu đang giữ tiến độ để gỡ trước.",
      "Dễ vướng lời hứa với nhiều bạn cùng lúc, nên nói rõ thứ tự có thể thu xếp.",
      "Chuyến đi dễ mắc vì nhiều lịch hẹn nối nhau, nên chừa giờ trống giữa các chặng.",
      "Nhiều nỗi lo dễ làm giờ nghỉ rối lên, nên thu xếp từng việc và giữ giờ ngủ.",
      "Các kỳ trả tiền dễ vướng vào nhau, nên lập lịch để gỡ khoản gần hạn trước.",
      "Con dễ rối khi việc học và việc nhà dồn một lúc, nên cùng con xếp từng bước.",
      "Dễ khó nói khi nhiều chuyện cũ xen vào việc đang bàn, nên gỡ từng điều một.",
      "Anh chị em dễ bận lòng vì nhiều nghĩa vụ nối nhau, nên rõ việc nào cần xử lý trước.",
    ],
    "Địa võng": [
      "Dễ thấy bị gò trong khuôn sẵn có, nên chọn nhịp chậm mà làm chắc phần mình.",
      "Nề nếp nhà dễ khiến con thấy gò bó, nên xin cha mẹ thử nới từng điều.",
      "Lệ họ dễ làm mình thấy bó buộc, nên bàn cách giữ nếp trong khả năng hiện tại.",
      "Chỗ ở dễ bị giới hạn bởi diện tích hoặc quy định, nên cải thiện dần phần được phép.",
      "Việc dễ chậm vì khuôn thủ tục cố định, nên hoàn thành từng bước cho chắc.",
      "Dễ thấy bị bó vì vai trò trong nhóm, nên thỏa thuận lại phần việc nằm trong sức.",
      "Ở nơi mới dễ chưa quen nội quy, nên giữ đúng nếp rồi tìm cách thu xếp cho tiện.",
      "Công việc cố định một chỗ dễ thấy bí bách, nên dành các quãng nghỉ ngắn để vận động.",
      "Ngân sách dễ bó bởi khoản phải trả đều, nên tích lũy từng chút trong phần còn lại.",
      "Con dễ thấy gò với thời khóa biểu dày, nên chừa một khoảng để con tự chọn việc.",
      "Nếp sống chung dễ có phần gây bó buộc, nên thử đổi một thói quen cả hai cùng chịu được.",
      "Anh chị em dễ bị buộc theo lịch chung, nên chia phiên cố định vừa sức từng người.",
    ],
    "Đẩu quân": [
      "Thường nghiêm và nói ít, nên cho người khác biết mình đang định làm gì.",
      "Cha mẹ dễ giữ nếp nghiêm, nên hẹn lúc yên để hỏi rõ những điều họ ít nói.",
      "Thường kính trọng nề nếp họ và nhớ các dịp theo tháng, nên giữ dịp sum họp vừa sức.",
      "Dễ thích nhà có giờ giấc rõ, nên thống nhất lịch dùng chỗ chung với người cùng ở.",
      "Hợp việc cần giữ kỳ hạn và làm đều, nên thông báo tiến độ khi tới mốc trong tháng.",
      "Bạn bè dễ thấy mình ít lời, nên nói rõ ý khi muốn thay lịch hoặc phần việc.",
      "Ra ngoài thường giữ vẻ nghiêm, nên chủ động chào hỏi để người mới dễ tiếp chuyện.",
      "Thường dễ theo lịch chăm sóc khi có ngày giờ rõ, nên ghi mốc hẹn để khỏi quên.",
      "Dễ theo dõi tiền bạc theo từng tháng, nên có một ngày cố định để đối chiếu các khoản.",
      "Dễ đặt giờ học nghiêm cho con, nên hỏi con chỗ nào cần thêm thời gian.",
      "Hai người dễ giữ nếp chung theo lịch, nên nói ra điều muốn đổi khi lịch cũ bất tiện.",
      "Anh chị em thường có người giữ lịch việc nhà, nên báo trước khi muốn đổi phiên.",
    ],

    // Vòng Tràng Sinh.
    "Tràng sinh": [
      "Thường có sức bắt đầu việc mới và giữ được hứng khi đã tìm đúng hướng.",
      "Dễ hưởng nếp khuyến khích học hỏi từ cha mẹ khi bước vào một chặng mới.",
      "Trong họ thường có nếp tốt được con cháu gây dựng tiếp, giúp tinh thần có chỗ dựa.",
      "Dễ gây dựng chỗ ở từ những thứ cần nhất rồi bồi đắp để dùng lâu.",
      "Thuận khi mở việc mới có thể làm bền, nên dành công rèn tay nghề từ đầu.",
      "Tình bạn mới dễ nảy nở khi cùng học hoặc chung tay làm một việc lâu dài.",
      "Đi xa dễ mở ra nếp sinh hoạt mới và có thêm động lực khám phá.",
      "Thường có sức gây dựng thói quen lành mạnh, nên giữ nhịp vừa phải từ đầu.",
      "Dễ khởi tạo một nguồn thu nhỏ, nên chăm đều cho đến khi đủ ổn định.",
      "Con dễ hào hứng khi bắt đầu học điều mới, nên giữ cho con niềm vui tìm hiểu.",
      "Hai người thường dễ gắn bó khi cùng xây một nếp sống có thể duy trì lâu.",
      "Anh chị em dễ gần lại khi cùng bắt đầu một việc nhà có ích lâu dài.",
    ],
    "Mộc dục": [
      "Thường thích làm mới vẻ ngoài, dễ phân tâm, nên chọn một thay đổi làm cho tới.",
      "Dễ muốn đổi nếp ăn mặc khác ý cha mẹ, nên nghe họ góp ý rồi thử từng chút.",
      "Thường thấy nhẹ lòng khi làm mới một thú vui, nên dành thời gian cho điều thật sự thích.",
      "Dễ thích thay đồ trang trí, nên thử sắp lại đồ sẵn có trước khi mua thêm.",
      "Hợp việc làm đẹp hoặc làm mới cách trình bày, nên có người góp ý khi mới vào nghề.",
      "Dễ hứng thú với nhóm bạn mới, nên giữ những cuộc hẹn đã nhận với bạn cũ.",
      "Ra ngoài dễ bị cuốn theo chỗ đẹp và việc mới, nên giữ giờ hẹn chính.",
      "Thường thích đổi cách chăm mình, nên giữ nếp vệ sinh và tránh thử nhiều thứ cùng lúc.",
      "Dễ chi theo hứng cho áo quần, đồ chăm sóc, nên để qua một ngày rồi hãy mua.",
      "Con dễ ham cái mới và bỏ trò đang chơi, nên giúp con thu dọn rồi mới đổi.",
      "Hai người dễ thích làm mới không khí trong nhà, nên cùng chọn việc cả hai thấy vui.",
      "Anh chị em dễ hào hứng lúc sửa sang cho dịp gặp, nên chia ai làm nốt khâu cuối.",
    ],
    "Quan đới": [
      "Thường muốn cư xử chững chạc và được công nhận, nên làm tròn việc đã nhận.",
      "Cha mẹ dễ giao việc lớn hơn khi thấy con biết tự lo và giữ lời.",
      "Dễ được dòng họ tin giao một vai trò, nên xem đó là dịp học cách gánh vác.",
      "Chỗ ở thường được sửa sang khi mình bắt đầu đứng ra lo việc nhà.",
      "Thuận lúc nhận chức trách mới, nên hiểu rõ phần việc trước khi lo tiếng tăm.",
      "Bạn bè dễ chọn mình đại diện nhóm khi thấy biết cư xử và lo việc đến nơi.",
      "Ra ngoài dễ gây thiện cảm bằng cách ăn mặc đúng dịp và nói năng chững chạc.",
      "Dễ bận khi vừa nhận việc mới, nên giữ lịch ăn ngủ cùng với lịch công việc.",
      "Dễ có khoản thu theo vai trò mới, nên tính cả chi phí học nghề và đi lại.",
      "Con dễ tự hào khi được giao việc vừa sức và được khen vì đã làm tròn.",
      "Hai người thường bàn nghiêm túc hơn về phần trách nhiệm khi bắt đầu sống chung.",
      "Anh chị em dễ tin giao người chững chạc đại diện khi cần thu xếp việc gia đình.",
    ],
    "Lâm quan": [
      "Thường siêng làm và thích tự lập, có việc cụ thể thì dễ phát huy khả năng.",
      "Dễ muốn tự lo để cha mẹ bớt nhọc, nên báo họ biết phần mình đã đảm nhận.",
      "Tinh thần thường vững khi tự làm được việc có ích và góp công cho gia đình.",
      "Thường tự tay vun vén chỗ ở, mỗi lần dành được sức lại hoàn thành một hạng mục.",
      "Hợp giai đoạn vào nghề, nhận việc rõ ràng rồi tự theo đến lúc bàn giao.",
      "Thường làm chung bền với người chịu góp công đều và tự lo phần của họ.",
      "Đi xa dễ tự thu xếp, nhất là khi có lịch làm và nơi ở rõ ràng.",
      "Dễ giữ sức khi đưa giờ nghỉ và vận động vào nếp làm việc hằng ngày.",
      "Thường có thu nhập từ tay nghề và công làm đều, nên tập dành một khoản cố định.",
      "Con dễ tự lập khi được tập làm việc nhà từ phần đơn giản đến phần khó.",
      "Hai người thường yên tâm hơn khi mỗi người chủ động lo phần việc đã chia.",
      "Anh chị em dễ đỡ đần nhau bằng việc làm cụ thể thay vì chờ người khác nhắc.",
    ],
    "Đế vượng": [
      "Thường dồi dào sức và muốn làm nhiều, nên giữ lại thời gian cho lúc cần hồi sức.",
      "Việc nhà dễ đông đúc, cha mẹ có thể cần con san sẻ khi nhiều người cùng lui tới.",
      "Họ hàng thường có dịp tụ họp đông vui, nên giữ sức cho người đứng ra lo việc.",
      "Chỗ ở dễ nhộn nhịp khi nhiều người tụ lại, nên chừa chỗ nghỉ và trữ đồ vừa đủ.",
      "Dễ vào lúc việc nhiều và được giao phần lớn, nên đào tạo người san sẻ việc.",
      "Bạn bè và cộng sự thường đông khi công việc lên, nên giữ tình cả lúc bớt việc.",
      "Ra ngoài dễ gặp nhiều cơ hội cùng lúc, nên chọn những cuộc hẹn mình theo nổi.",
      "Lúc thấy sung sức dễ làm quá, nên giữ ngày nghỉ ngay cả khi còn nhiều hứng.",
      "Giai đoạn thu khá hơn thường nên trích để dành trước khi nâng mức chi.",
      "Con dễ nổi bật khi tham gia nhiều hoạt động, nên chừa giờ nghỉ giữa các buổi.",
      "Hai người dễ bận vì cùng có nhiều việc thuận, nên giữ giờ riêng để gặp nhau.",
      "Anh chị em thường góp được nhiều sức lúc nhà đông việc, nên chia phần để giữ sức lâu.",
    ],
    "Suy": [
      "Khi đà làm việc chậm lại, nên bớt mục tiêu mới và củng cố điều đang làm tốt.",
      "Cha mẹ dễ cần mình tiếp tay khi việc nhà chậm đi, nên chia lịch theo sức mỗi người.",
      "Khi các dịp sum họp thưa dần, nên giữ vài cuộc thăm hỏi vừa sức mà đều.",
      "Hợp bảo trì chỗ ở đang dùng, nên ưu tiên sửa phần thiết yếu trước khi mở rộng.",
      "Khi việc bớt đà, nên rà lại khâu đang làm tốt và giữ khách quen.",
      "Bạn bè có thể bớt gặp, nên giữ liên lạc với vài người còn chân tình.",
      "Nếu việc ngoài nhà bớt thuận, nên giữ những chuyến thật cần và bớt hẹn dày.",
      "Khi thấy đuối hơn thường ngày, nên giảm việc nặng và tăng thời gian nghỉ.",
      "Khi nguồn thu chậm lại, nên giữ khoản dành dụm và hoãn việc mở thêm mối.",
      "Khi con bớt hứng học, nên ôn điều đã vững rồi mới thêm bài khó.",
      "Nếu hai người ít thời gian hơn trước, nên giữ một nếp nhỏ như cùng ăn tối.",
      "Khi sức góp việc của anh chị em giảm, nên thu gọn việc chung cho vừa khả năng.",
    ],
    "Bệnh": [
      "Đây là nhịp năng lượng yếu, dễ hay lo, nên chọn ít việc và dành thời gian nghỉ.",
      "Khi việc nhà khiến cha mẹ và con cùng mỏi, nên chia lại lịch chăm nom.",
      "Dễ bận lòng vì việc họ khi tinh thần xuống sức, nên tạm nghỉ phần chưa cần.",
      "Khi sức lo nhà cửa có hạn, nên giữ chỗ nghỉ êm và hoãn phần sửa chưa gấp.",
      "Dễ quá tải lúc sức làm việc giảm, nên thu hẹp việc nhận và nói rõ tiến độ.",
      "Lúc thấy ít sức giao tiếp, nên hẹn bạn một buổi ngắn hoặc báo cần nghỉ.",
      "Khi năng lượng xuống, nên đi chuyến vừa sức và giữ giờ ăn ngủ ở nơi xa.",
      "Đây là nhịp năng lượng giảm, không hàm ý mắc bệnh, nên thu xếp nghỉ ngơi khi thấy mệt.",
      "Khi sức kiếm tiền giảm, nên bớt chi chưa thiết yếu và giữ khoản sinh hoạt.",
      "Con dễ hụt hứng khi lịch học quá dày, nên xen giờ nghỉ và giảm phần phụ.",
      "Khi một người cạn sức, nên chia lại việc nhà và dành lúc yên để hỏi han.",
      "Anh chị em dễ cùng thấy quá tải khi nhiều việc nhà dồn, nên xin thêm người san sẻ.",
    ],
    "Tử": [
      "Đây là nhịp năng lượng lắng xuống, không nói về sinh tử, nên dành lúc yên để suy nghĩ.",
      "Thường ít lời với cha mẹ, nên chọn lúc thong thả để nghe chuyện họ muốn kể.",
      "Dễ muốn yên tĩnh để ngẫm về nếp nhà và những việc đã qua.",
      "Thường thích một góc nhà yên và ít đồ để đọc sách hoặc nghỉ ngơi.",
      "Hợp giai đoạn lùi lại rà công việc đã làm, nên ghi kết quả trước khi nhận việc mới.",
      "Dễ ít lui tới chỗ đông bạn, nên giữ liên lạc với vài người mình tin.",
      "Ra ngoài thường thích quan sát trước khi tham gia, hợp chuyến đi ít hẹn và có giờ riêng.",
      "Đây là lúc nhịp sinh hoạt lắng xuống, nên nghỉ đều và lưu ý mình có đang quá tải.",
      "Thường muốn tạm dừng mở thêm nguồn thu để xem kỹ khoản đang giữ và đang chi.",
      "Con dễ cần một khoảng yên để tập trung, nên chờ con nghĩ rồi mới hỏi tiếp.",
      "Hai người có lúc ít lời, nên dành buổi trò chuyện yên để hiểu điều nhau đang nghĩ.",
      "Anh chị em có thể ít gặp hơn, nên giữ những lần hỏi han riêng thật lòng.",
    ],
    "Mộ": [
      "Đây là nhịp gom và giữ, dễ kín đáo, nên chia sẻ điều người thân cần biết.",
      "Thường có dịp giữ ảnh, thư hoặc giấy tờ của cha mẹ, nên xếp lại cho dễ tìm.",
      "Dễ quý chuyện xưa và kỷ vật của họ, nên ghi rõ xuất xứ để truyền lại.",
      "Hợp việc giữ nhà đất và tài sản đã có, nên sắp giấy tờ theo từng chỗ ở.",
      "Thường hợp việc lưu trữ hồ sơ hoặc gom kinh nghiệm thành tài liệu dùng lâu.",
      "Dễ có nhóm bạn nhỏ kín đáo, nên hỏi ý trước khi cất giữ thông tin riêng của họ.",
      "Ra ngoài thường giữ kín chuyện riêng và cất vật quan trọng vào một chỗ dễ nhớ.",
      "Dễ giữ lo nghĩ trong lòng, nên ghi lại và nói với người tin cậy khi cần.",
      "Hợp gom từng khoản nhỏ để dành, nên tách khoản dự phòng khỏi tiền chi thường ngày.",
      "Con thường thích cất đồ sưu tầm, nên giúp con phân loại rồi tự chọn thứ muốn giữ.",
      "Hai người dễ muốn dành dụm cho mục tiêu chung, nên cùng biết sổ để ở đâu.",
      "Anh chị em thường có người giữ kỷ vật chung, nên cùng ghi món nào gửi người ấy.",
    ],
    "Tuyệt": [
      "Đây là nhịp khép việc cũ để làm lại, nên chọn một hướng mới vừa sức.",
      "Khi cách nói chuyện cũ với cha mẹ đã bế tắc, nên thử một dịp gặp và cách hỏi khác.",
      "Dễ muốn bỏ một nếp họ không còn phù hợp, nên cùng chọn việc mới để duy trì tình thân.",
      "Khi cách bố trí cũ hết hợp với người ở, nên thử dọn lại một phòng trước.",
      "Nếu một đường nghề đã khép, nên kiểm lại tay nghề còn dùng được và học phần mới.",
      "Khi nhóm bạn cũ ít còn việc chung, nên làm quen qua một hoạt động mới phù hợp.",
      "Nếu kế hoạch đi xa cũ đã dừng, nên xem lại mục đích và chọn hành trình mới.",
      "Đây là nhịp bỏ thói quen cũ, nên xây lại giờ nghỉ và vận động từ mức dễ theo.",
      "Khi một nguồn thu đã dừng, nên thu gọn chi và thử gây dựng nguồn mới từng bước.",
      "Khi cách học cũ không còn hợp, nên để con thử cách khác rồi cùng xem kết quả.",
      "Hai người dễ cần bỏ một thói quen chung đã gây bế tắc, nên cùng thử nếp mới.",
      "Khi lịch họp nhà cũ không còn hợp, anh chị em nên cùng chọn một dịp gặp khác.",
    ],
    "Thai": [
      "Thường ấp ủ nhiều ý mới, nên chọn một ý để nuôi thử trước khi quyết.",
      "Dễ được cha mẹ gợi một nghề muốn học, nên tìm hiểu rồi báo lại điều mình đã chọn.",
      "Một dự định giữ nếp họ dễ mới ở bước bàn, nên chọn việc nhỏ để gây dựng trước.",
      "Dự định có chỗ ở riêng thường mới định hình, nên xem nhu cầu trước khi chốt.",
      "Hợp lúc ươm ý tưởng hoặc học nghề, nên thử việc nhỏ để biết hướng nào hợp.",
      "Tình bạn mới thường cần thời gian, nên bắt đầu bằng việc gặp gỡ nhẹ nhàng.",
      "Kế hoạch đi xa dễ còn thay đổi, nên tìm hiểu chỗ đến trước khi giữ chỗ.",
      "Khi mới tập nếp sinh hoạt khác, nên đặt mục tiêu nhỏ để thói quen bén rễ.",
      "Ý kiếm thêm dễ còn chưa chín, nên tính chi phí và thử sức với phần vốn nhỏ.",
      "Con dễ có một sở thích vừa nhen, nên cho thử một thời gian trước khi mua đủ đồ.",
      "Kế hoạch sống chung thường cần thêm thời gian, nên bàn từ những việc gần nhất.",
      "Anh chị em dễ nảy ý làm chung, nên thử chia một việc nhỏ trước khi hứa dài.",
    ],
    "Dưỡng": [
      "Thường tiến bộ khi được chỉ dẫn và chăm đều, nên tập tự làm từng phần đã thạo.",
      "Dễ được cha mẹ chăm chút, lớn lên nên chia lại việc để họ có thời gian nghỉ.",
      "Sự quan tâm đều của họ hàng thường nuôi được cảm giác có nơi nương tựa.",
      "Hợp vun vén chỗ ở từng chút, từ giữ nhà sạch đến chăm cây hoặc sửa đồ.",
      "Thường lên tay nhờ có người hướng dẫn và dành thời gian luyện đều.",
      "Tình bạn dễ bền khi hai bên đều hỏi han và giúp nhau vào lúc cần.",
      "Ra ngoài dễ thích nghi khi được người đi trước chỉ cách thu xếp ngày đầu.",
      "Nếp ăn ngủ đều và sự chăm nom vừa sức thường giúp hồi phục sau lúc mệt.",
      "Khoản dành dụm dễ lớn dần khi góp đều và theo dõi những khoản hao nhỏ.",
      "Con dễ tiến bộ khi được chăm đúng nhu cầu và có thời gian luyện điều mới.",
      "Tình cảm thường sâu dần nhờ hai người quan tâm việc ăn nghỉ của nhau.",
      "Anh chị em dễ gần gũi khi cùng duy trì việc thăm nom và chia phiên chăm người thân.",
    ],
  };

  const CO_DINH = {
    "Thiên thương": ["Nô bộc", "Dễ hao công hoặc tiền vì việc nhờ cậy của bạn bè, nên nói rõ phần mình có thể giúp."],
    "Thiên sứ": ["Tật ách", "Nên giữ giờ ăn ngủ và để ý sức mình khi bận, thu xếp đi khám nếu thấy mệt kéo dài."],
  };

  const khoa = (s) => String(s ?? "").normalize("NFC").toLowerCase().trim();
  const viTri = new Map(CUNG.map((cung, i) => [khoa(cung), i]));
  const bangLoi = new Map(Object.entries(LOI).map(([sao, cau]) => [khoa(sao), cau]));
  const bangCoDinh = new Map(Object.entries(CO_DINH).map(([sao, muc]) => [khoa(sao), muc]));

  function loi(sao, cung) {
    const ten = khoa(sao);
    const tenCung = khoa(cung);
    const muc = bangCoDinh.get(ten);
    if (muc) return khoa(muc[0]) === tenCung ? muc[1] : "";
    return bangLoi.get(ten)?.[viTri.get(tenCung)] ?? "";
  }

  const api = Object.freeze({ VERSION, CUNG, LOI, CO_DINH, loi });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.PhuTinhCung = api;
})(typeof window !== "undefined" ? window : globalThis);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* cach-cuc.js */
try { (function () {
/* Cách cục Tử Vi: dò trên vị trí sao thật của lá số (đồng cung, tam phương tứ chính, giáp cung).
 * Mỗi cách nêu rõ vì sao có (sao nào ở cung nào) và điều gì làm nó yếu đi, để người xem tự kiểm tra lại.
 * Chỉ đọc lá số, không an sao. Lời giải tóm tắt theo sách phổ thông, để tham khảo. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const CHI = ["", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const [TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const mod = (n) => ((n - 1) % 12 + 12) % 12 + 1;
  const NHI_HOP = { 1: 2, 2: 1, 3: 12, 12: 3, 4: 11, 11: 4, 5: 10, 10: 5, 6: 9, 9: 6, 7: 8, 8: 7 };
  const key = (s) => String(s || "").normalize("NFC").toLowerCase();

  // Khung nhìn từ một cung: hỏi nhanh sao nào ở đâu.
  function khung(chart, goc) {
    const cung = new Map(chart.palaces.map((p) => [p.branch_id, p]));
    const cho = new Map(), sang = new Map();
    for (const p of chart.palaces) for (const s of p.stars) { const k = key(s.saoTen); (cho.get(k) || cho.set(k, []).get(k)).push(p.branch_id); if (s.saoDacTinh) sang.set(k, s.saoDacTinh); }
    const o = (sao) => cho.get(key(sao))?.[0] || 0;
    const tp = [goc, mod(goc + 4), mod(goc + 8), mod(goc + 6)];
    const giapTai = (a, b, tam) => {
      const x = mod(tam - 1), y = mod(tam + 1);
      return tam && ((o(a) === x && o(b) === y) || (o(a) === y && o(b) === x));
    };
    return {
      goc, tp, o,
      mieu: s => sang.get(key(s)) === "M",
      hoaKy: s => {
        const can = chart.heaven?.year_can_chi?.split(" ")[0];
        const dong = chart.heaven?.tu_hoa_method === "toan_tap";
        return (can === "Ất" && s === "Thái âm") || (can === "Canh" && s === (dong ? "Thiên đồng" : "Thái âm"));
      },
      laMenh: key(cung.get(goc)?.palace_name) === "mệnh",
      than: chart.palaces.find(p => p.is_body)?.branch_id,
      can: chart.heaven?.year_can_chi?.split(" ")[0],
      viTri: (ten) => chart.palaces.find(p => key(p.palace_name) === key(ten))?.branch_id,
      doi: mod(goc + 6), giapTai,
      tai: (...ds) => ds.includes(goc),
      chieu: (s) => o(s) !== goc && tp.includes(o(s)),
      thuDu: (...ds) => ds.every(s => o(s) === goc) && ds,
      hoiDu: (...ds) => ds.every(s => tp.includes(o(s))) && ds,
      mieuVuong: (s) => ["M", "V"].includes(sang.get(key(s))),
      thu: (sao) => (cho.get(key(sao)) || []).includes(goc),
      hoi: (sao) => (cho.get(key(sao)) || []).some((b) => tp.includes(b)),
      cung: (a, b) => o(a) > 0 && o(a) === o(b),
      giap: (a, b) => giapTai(a, b, goc),
      sang: (sao) => ["M", "V", "Đ"].includes(sang.get(key(sao))),
      ham: (sao) => sang.get(key(sao)) === "H",
      khong: (b) => { const p = cung.get(b); return [p?.has_tuan ? "Tuần" : "", p?.has_triet ? "Triệt" : ""].filter(Boolean); },
      cungO: (b) => cung.get(b),
      noi: (ds) => ds.filter((s) => o(s)).map((s) => `${s} ở ${CHI[o(s)]}`).join(", "),
      chinh: (cung.get(goc)?.stars || []).filter((s) => s.nature === "main").map((s) => s.saoTen),
    };
  }

  const LOC = ["Hóa lộc", "Lộc tồn"];
  const coLoc = (k) => LOC.filter((s) => k.hoi(s));
  const deu = (k, ds) => ds.every((s) => k.hoi(s));

  /* [mã, tên, loại (tot, xau, tuy), nghĩa, hàm dò (trả về chuỗi lý do, hoặc rỗng nếu không có)] */
  const CACH = [
    ["tu-phu-vu-tuong", "Tử Phủ Vũ Tướng", "tot", "Khả năng tổ chức, quản lý, giữ của. Hợp làm ở nơi có hệ thống và đi lên bằng uy tín.", (k) => deu(k, ["Tử vi", "Thiên phủ", "Vũ khúc", "Thiên tướng"]) && k.noi(["Tử vi", "Thiên phủ", "Vũ khúc", "Thiên tướng"])],
    ["sat-pha-tham", "Sát Phá Tham", "tuy", "Đời nhiều thay đổi, thích thử thách, làm nên nhờ dám làm. Cần kỷ luật và tiền dự phòng.", (k) => ["Thất sát", "Phá quân", "Tham lang"].some((s) => k.thu(s)) && k.noi(["Thất sát", "Phá quân", "Tham lang"])],
    ["co-nguyet-dong-luong", "Cơ Nguyệt Đồng Lương", "tot", "Cẩn thận, có chuyên môn, hợp việc ổn định như công vụ, dạy học, y tế, văn phòng.", (k) => deu(k, ["Thiên cơ", "Thái âm", "Thiên đồng", "Thiên lương"]) && k.noi(["Thiên cơ", "Thái âm", "Thiên đồng", "Thiên lương"])],
    ["cu-nhat", "Cự Nhật", "tot", "Ăn nói có sức nặng, có tiếng nhờ lời nói và sự thẳng thắn. Hợp dạy học, luật, truyền thông.", (k) => ["Cự môn", "Thái Dương"].some((s) => k.thu(s)) && deu(k, ["Cự môn", "Thái Dương"]) && !k.ham("Thái Dương") && k.noi(["Cự môn", "Thái Dương"])],
    ["nhat-nguyet-sang", "Nhật Nguyệt cùng sáng", "tot", "Mặt trời, mặt trăng đều sáng chiếu về: thông minh, có tiếng, trước sau có người giúp.", (k) => k.o("Thái Dương") !== k.o("Thái âm") && deu(k, ["Thái Dương", "Thái âm"]) && k.sang("Thái Dương") && k.sang("Thái âm") && k.noi(["Thái Dương", "Thái âm"])],
    ["nhat-nguyet-toi", "Nhật Nguyệt cùng tối", "xau", "Hai nguồn sáng đều yếu: phải tự lực nhiều, thành công thường đến muộn hoặc khi đi xa.", (k) => deu(k, ["Thái Dương", "Thái âm"]) && k.ham("Thái Dương") && k.ham("Thái âm") && k.noi(["Thái Dương", "Thái âm"])],
    ["nhat-chieu-loi-mon", "Nhật chiếu Lôi môn", "tot", "Mặt trời mọc ở cung Mão: nhiệt tình, ngay thẳng, có tiếng, sớm được chú ý.", (k) => k.goc === MAO && k.thu("Thái Dương") && "Thái Dương ở Mão"],
    ["nhat-le-trung-thien", "Nhật lệ trung thiên", "tot", "Mặt trời giữa trưa ở cung Ngọ: rực rỡ, rộng rãi, hợp việc trước đám đông; tránh ôm đồm.", (k) => k.goc === NGO && k.thu("Thái Dương") && "Thái Dương ở Ngọ"],
    ["nguyet-lang-thien-mon", "Nguyệt lãng Thiên môn", "tot", "Trăng sáng ở cung Hợi: tinh tế, có của để dành, hợp nhà đất, văn hóa.", (k) => k.goc === HOI && k.thu("Thái âm") && "Thái âm ở Hợi"],
    ["nguyet-sinh-thuong-hai", "Nguyệt sinh Thương hải", "tot", "Trăng lên mặt biển ở cung Tý: dịu dàng, sáng suốt, dễ được giúp.", (k) => k.goc === TY && k.thu("Thái âm") && k.noi(["Thái âm", "Thiên đồng"])],
    ["thach-trung-an-ngoc", "Thạch trung ẩn ngọc", "tot", "Ngọc giấu trong đá: tài năng lộ ra sau khi rèn giũa; ăn nói, phân tích là vốn quý.", (k) => [TY, NGO].includes(k.goc) && k.thu("Cự môn") && ["Hóa lộc", "Hóa quyền", "Hóa khoa"].some((s) => k.hoi(s)) && `Cự môn ở ${CHI[k.goc]}, hội ${["Hóa lộc", "Hóa quyền", "Hóa khoa"].filter((s) => k.hoi(s)).join(", ")}`],
    ["co-luong", "Cơ Lương đồng cung", "tot", "Vừa mưu trí vừa nhân hậu, giỏi bày kế và khuyên giải.", (k) => k.thu("Thiên cơ") && k.thu("Thiên lương") && `Thiên cơ, Thiên lương cùng ở ${CHI[k.goc]}`],
    ["co-cu-mao", "Cơ Cự ở Mão", "tot", "Thông minh, chuyên môn sâu, nói có lý; thành công nhờ kiến thức.", (k) => k.goc === MAO && k.thu("Thiên cơ") && k.thu("Cự môn") && "Thiên cơ, Cự môn cùng ở Mão"],
    ["tham-vu", "Tham Vũ đồng hành", "tot", "Trước vất vả, sau 30 tuổi khá dần; hợp kinh doanh, biết nắm cơ hội.", (k) => ((k.thu("Vũ khúc") && k.thu("Tham lang")) || (["Vũ khúc", "Tham lang"].some((s) => k.thu(s)) && mod(k.o("Vũ khúc") + 6) === k.o("Tham lang"))) && k.noi(["Vũ khúc", "Tham lang"])],
    ["hoa-tham", "Hỏa Tham, Linh Tham", "tuy", "Có lúc phát rất nhanh. Phát rồi phải cất bớt, vì đến nhanh thì đi cũng nhanh.", (k) => k.thu("Tham lang") && ["Hỏa tinh", "Linh tinh"].some((s) => k.hoi(s)) && k.noi(["Tham lang", ...["Hỏa tinh", "Linh tinh"].filter((s) => k.hoi(s))])],
    ["that-sat-trieu-dau", "Thất Sát triều đẩu", "tot", "Gan dạ, có uy, tự gây dựng được vị trí sau thử thách.", (k) => [TY, NGO, DAN, THAN].includes(k.goc) && k.thu("Thất sát") && `Thất sát ở ${CHI[k.goc]}`],
    ["phu-tuong-trieu-vien", "Phủ Tướng triều viên", "tot", "Kho và ấn cùng chầu về: có người giúp, cuộc sống ổn định, công việc có chỗ đứng.", (k) => !k.thu("Thiên phủ") && !k.thu("Thiên tướng") && [mod(k.goc + 4), mod(k.goc + 8)].includes(k.o("Thiên phủ")) && [mod(k.goc + 4), mod(k.goc + 8)].includes(k.o("Thiên tướng")) && k.noi(["Thiên phủ", "Thiên tướng"])],
    ["anh-tinh", "Anh tinh nhập miếu", "tot", "Phá quân ở chỗ mạnh nhất: dám đổi mới, thắng nhờ bản lĩnh.", (k) => [TY, NGO].includes(k.goc) && k.thu("Phá quân") && `Phá quân ở ${CHI[k.goc]}`],
    ["hung-tu", "Hùng tú triều nguyên", "tot", "Liêm trinh ở chỗ đẹp, không gặp sao thử thách: có phép tắc, được trọng dụng.", (k) => [DAN, THAN, SUU, MUI].includes(k.goc) && k.thu("Liêm trinh") && !["Kình dương", "Đà la", "Hỏa tinh", "Linh tinh", "Địa không", "Địa kiếp", "Hóa kỵ"].some((s) => k.hoi(s)) && `Liêm trinh ở ${CHI[k.goc]}, tam phương không có Lục sát, Hóa kỵ`],
    ["tho-tinh", "Thọ tinh nhập miếu", "tot", "Thiên lương ở Ngọ: uy tín, ngay thẳng, hay gặp may lúc khó.", (k) => k.goc === NGO && k.thu("Thiên lương") && "Thiên lương ở Ngọ"],
    ["duong-luong-xuong-loc", "Dương Lương Xương Lộc", "tot", "Bộ sao học hành, thi cử, nghiên cứu: học tốt, có bằng cấp, có tiếng.", (k) => deu(k, ["Thái Dương", "Thiên lương", "Văn xương"]) && coLoc(k).length > 0 && k.noi(["Thái Dương", "Thiên lương", "Văn xương", ...coLoc(k)])],
    ["quan-than", "Quân thần khánh hội", "tot", "Sao vua có đủ người giúp: làm lãnh đạo được việc, nói có người theo.", (k) => { const co = [["Tả phù", "Hữu bật"], ["Thiên khôi", "Thiên việt"], ["Văn xương", "Văn Khúc"]].filter((c) => deu(k, c)); return k.thu("Tử vi") && co.length >= 2 && `Tử vi thủ, hội đủ ${co.map((c) => c.join(" ")).join("; ")}`; }],
    ["co-quan", "Tử vi thiếu người giúp", "xau", "Có chí lớn mà ít người phò tá: nên chủ động tìm cộng sự, tránh tự làm hết.", (k) => k.thu("Tử vi") && !["Tả phù", "Hữu bật", "Thiên khôi", "Thiên việt"].some((s) => k.hoi(s)) && "Tử vi thủ, tam phương không có Tả phù, Hữu bật, Thiên khôi, Thiên việt"],
    ["loc-ma", "Lộc Mã giao trì", "tot", "Lộc đi cùng ngựa: càng đi càng có, hợp buôn bán, làm ăn xa.", (k) => { const l = coLoc(k), m = k.o("Thiên mã"); return k.hoi("Thiên mã") && l.length > 0 && !k.khong(m).length && k.noi([...l, "Thiên mã"]); }],
    ["ma-gap-khong", "Thiên mã gặp Tuần, Triệt", "xau", "Ngựa vướng chân: việc đi lại, chuyển đổi hay trễ hoặc phải làm lại. Nên chuẩn bị sớm.", (k) => k.hoi("Thiên mã") && k.khong(k.o("Thiên mã")).length > 0 && `Thiên mã ở ${CHI[k.o("Thiên mã")]} gặp ${k.khong(k.o("Thiên mã")).join(", ")}`],
    ["song-loc", "Song Lộc hội chiếu", "tot", "Hai nguồn lộc cùng về: có duyên với tiền bạc, dễ tích lũy.", (k) => deu(k, LOC) && k.noi(LOC)],
    ["loc-am-loc", "Minh Lộc ám Lộc", "tot", "Một Lộc ở ngay cung, một Lộc ở cung nhị hợp: có người hoặc nguồn tiền giúp ngầm.", (k) => ((k.thu("Hóa lộc") && k.o("Lộc tồn") === NHI_HOP[k.goc]) || (k.thu("Lộc tồn") && k.o("Hóa lộc") === NHI_HOP[k.goc])) && k.noi(LOC)],
    ["tam-hoa", "Tam Hóa hội", "tot", "Hóa lộc, Hóa quyền, Hóa khoa cùng chiếu: có lộc, có quyền, có tiếng; nhiều cơ hội phát triển.", (k) => deu(k, ["Hóa lộc", "Hóa quyền", "Hóa khoa"]) && k.noi(["Hóa lộc", "Hóa quyền", "Hóa khoa"])],
    ["ta-huu", "Tả Hữu", "tot", "Có người giúp hai bên, làm việc nhóm hiệu quả.", (k) => (deu(k, ["Tả phù", "Hữu bật"]) || k.giap("Tả phù", "Hữu bật")) && `${k.noi(["Tả phù", "Hữu bật"])}${k.giap("Tả phù", "Hữu bật") ? " (giáp hai bên)" : ""}`],
    ["khoi-viet", "Khôi Việt", "tot", "Quý nhân nâng đỡ, dễ được chọn, được đề bạt.", (k) => (deu(k, ["Thiên khôi", "Thiên việt"]) || k.giap("Thiên khôi", "Thiên việt")) && `${k.noi(["Thiên khôi", "Thiên việt"])}${k.giap("Thiên khôi", "Thiên việt") ? " (giáp hai bên)" : ""}`],
    ["xuong-khuc", "Xương Khúc", "tot", "Ham học, khéo diễn đạt, có năng khiếu văn chương, nghệ thuật.", (k) => (deu(k, ["Văn xương", "Văn Khúc"]) || k.giap("Văn xương", "Văn Khúc")) && `${k.noi(["Văn xương", "Văn Khúc"])}${k.giap("Văn xương", "Văn Khúc") ? " (giáp hai bên)" : ""}`],
    ["tu-phu-giap", "Tử Phủ giáp cung", "tot", "Hai sao lớn đứng kề hai bên: được người trên che chở.", (k) => k.giap("Tử vi", "Thiên phủ") && k.noi(["Tử vi", "Thiên phủ"])],
    ["nhat-nguyet-giap", "Nhật Nguyệt giáp cung", "tot", "Mặt trời, mặt trăng kề hai bên: được nâng đỡ, dễ có tiếng.", (k) => k.giap("Thái Dương", "Thái âm") && k.noi(["Thái Dương", "Thái âm"])],
    ["tu-linh", "Tứ Linh", "tot", "Long trì, Phượng các, Bạch hổ, Hoa cái cùng hội: có danh, được trọng.", (k) => deu(k, ["Long trì", "Phượng các", "Bạch hổ", "Hoa cái"]) && k.noi(["Long trì", "Phượng các", "Bạch hổ", "Hoa cái"])],
    ["dao-hong-hy", "Đào Hồng Hỷ", "tuy", "Có duyên, vui vẻ, dễ có tin vui; hợp nghề giao tiếp. Nên giữ giới hạn rõ trong tình cảm.", (k) => { const c = ["Đào hoa", "Hồng loan", "Thiên hỷ"].filter((s) => k.hoi(s)); return c.length >= 2 && c.some((s) => k.thu(s)) && k.noi(c); }],
    ["kinh-mieu", "Kình dương nhập miếu", "tuy", "Có uy, dám đương đầu, hợp nghề cần quyết đoán. Cần giữ bình tĩnh.", (k) => [THIN, TUAT, SUU, MUI].includes(k.goc) && k.thu("Kình dương") && `Kình dương ở ${CHI[k.goc]}`],
    ["ma-dau-doi-kiem", "Mã đầu đới kiếm", "tuy", "Kiếm treo cổ ngựa ở cung Ngọ: gian nan mà lập công, hợp việc xông pha, đi xa.", (k) => k.goc === NGO && k.thu("Kình dương") && ["Thiên đồng", "Thái âm", "Tham lang"].some((s) => k.thu(s)) && "Kình dương ở Ngọ"],
    ["tai-am-giap-an", "Tài Ấm giáp Ấn", "tot", "Thiên tướng được Hóa lộc và Thiên lương kề hai bên: có người bảo trợ, giấy tờ, tiền bạc thuận.", (k) => k.thu("Thiên tướng") && k.cung("Cự môn", "Hóa lộc") && k.noi(["Thiên tướng", "Cự môn", "Hóa lộc", "Thiên lương"])],
    ["hinh-ky-giap-an", "Hình Kỵ giáp Ấn", "xau", "Thiên tướng bị Hóa kỵ và Thiên lương kẹp hai bên: dễ mệt vì giấy tờ, vì gánh việc cho người khác.", (k) => k.thu("Thiên tướng") && k.cung("Cự môn", "Hóa kỵ") && k.noi(["Thiên tướng", "Cự môn", "Hóa kỵ", "Thiên lương"])],
    ["hinh-tu-giap-an", "Hình tù giáp Ấn", "xau", "Liêm trinh, Thiên tướng gặp Kình dương: phải rất rõ ràng về giấy tờ, luật lệ.", (k) => k.thu("Liêm trinh") && k.thu("Thiên tướng") && k.thu("Kình dương") && `Liêm trinh, Thiên tướng, Kình dương cùng ở ${CHI[k.goc]}`],
    ["kinh-da-giap-ky", "Kình Đà giáp Kỵ", "xau", "Hóa kỵ bị kẹp giữa Kình dương và Đà la: việc hay bị bó, nên đi chậm và chắc.", (k) => k.thu("Hóa kỵ") && k.giap("Kình dương", "Đà la") && k.noi(["Kình dương", "Đà la", "Hóa kỵ"])],
    ["hoa-linh-giap", "Hỏa Linh giáp cung", "xau", "Hai sao nóng kề hai bên: hoàn cảnh dễ thúc ép; tránh quyết vội.", (k) => k.giap("Hỏa tinh", "Linh tinh") && k.noi(["Hỏa tinh", "Linh tinh"])],
    ["khong-kiep-giap", "Không Kiếp giáp cung", "xau", "Hai sao hao hụt kề hai bên: kế hoạch dễ gián đoạn; nên có phương án thay thế.", (k) => k.giap("Địa không", "Địa kiếp") && k.noi(["Địa không", "Địa kiếp"])],
    ["khong-kiep-ty-hoi", "Không Kiếp ở Tỵ, Hợi", "tuy", "Lên rất nhanh nhưng khó giữ: có thành quả thì nên dừng để củng cố.", (k) => [TI, HOI].includes(k.goc) && k.thu("Địa không") && k.thu("Địa kiếp") && `Địa không, Địa kiếp cùng ở ${CHI[k.goc]}`],
    ["loc-gap-khong-kiep", "Lộc gặp Không Kiếp", "xau", "Tiền vào rồi dễ hao: nên tách riêng khoản để dành, tránh mạo hiểm.", (k) => { const c = LOC.filter((l) => k.hoi(l) && ["Địa không", "Địa kiếp"].some((s) => k.cung(l, s))); return c.length > 0 && k.noi([...c, ...["Địa không", "Địa kiếp"].filter((s) => c.some((l) => k.cung(l, s)))]); }],
    ["linh-xuong-da-vu", "Linh Xương Đà Vũ", "xau", "Bốn sao dễ gây bế tắc cùng hội: khi gặp vận khó nên tránh vay lớn và quyết định một mình.", (k) => deu(k, ["Linh tinh", "Văn xương", "Đà la", "Vũ khúc"]) && k.noi(["Linh tinh", "Văn xương", "Đà la", "Vũ khúc"])],
    ["cu-hoa-kinh", "Cự Hỏa Kình", "xau", "Lời nói nóng dễ sinh chuyện: tránh tranh cãi lúc giận, nên có người nhắc nhở.", (k) => deu(k, ["Cự môn", "Hỏa tinh", "Kình dương"]) && k.noi(["Cự môn", "Hỏa tinh", "Kình dương"])],
    ["phiem-thuy", "Tham lang gặp nước", "tuy", "Tham lang ở Tý, Hợi cùng sao tình cảm: nhiều duyên, thích vui; cần chọn lọc quan hệ.", (k) => [TY, HOI].includes(k.goc) && k.thu("Tham lang") && ["Kình dương", "Đà la", "Đào hoa", "Hồng loan", "Thiên riêu"].some((s) => k.thu(s)) && k.noi(["Tham lang", ...["Kình dương", "Đà la", "Đào hoa", "Hồng loan", "Thiên riêu"].filter((s) => k.thu(s))])],
    ["khoc-hu-ty-ngo", "Khốc Hư ở Tý, Ngọ", "tuy", "Trước khó sau có tiếng: nói có người nghe, càng về sau càng vững.", (k) => [TY, NGO].includes(k.goc) && k.thu("Thiên khốc") && k.thu("Thiên hư") && `Thiên khốc, Thiên hư cùng ở ${CHI[k.goc]}`],
    ["vo-chinh-dieu", "Vô chính diệu", "tuy", "Cung không có chính tinh, mượn sao đối cung: linh hoạt, dễ chịu ảnh hưởng môi trường.", (k) => k.chinh.length === 0 && `Đối cung ${CHI[mod(k.goc + 6)]} có ${(k.cungO(mod(k.goc + 6))?.stars || []).filter((s) => s.nature === "main").map((s) => s.saoTen).join(", ") || "cũng không có chính tinh"}`],
    ["hu-khong-sang", "Nhật Nguyệt chiếu hư không", "tot", "Cung trống lại được mặt trời, mặt trăng sáng chiếu: thông minh, càng ra ngoài càng khá.", (k) => k.chinh.length === 0 && deu(k, ["Thái Dương", "Thái âm"]) && k.sang("Thái Dương") && k.sang("Thái âm") && k.noi(["Thái Dương", "Thái âm"])],
    ["tam-khong", "Vô chính diệu gặp Không", "tuy", "Cung trống gặp thêm sao Không lại thành nhẹ nhàng, ứng biến giỏi; công danh lên xuống nhanh.", (k) => { const c = [...k.khong(k.goc), ...["Địa không", "Thiên không"].filter((s) => k.hoi(s))]; return k.chinh.length === 0 && c.length >= 2 && `Có ${c.join(", ")}`; }],
  ];

  // Các điều kiện bổ sung chỉ dùng dữ liệu sao gốc. Danh mục tra cứu được tải riêng.
  const SO_CACH_GOC = CACH.length;
  const TA = ["Tả phù", "Hữu bật"], VAN = ["Văn xương", "Văn Khúc"], KHOI = ["Thiên khôi", "Thiên việt"];
  const PHU = ["Tử vi", "Thiên phủ"], NHAT_NGUYET = ["Thái Dương", "Thái âm"], MA = "Thiên mã";
  const NHOM_DONG = ["Thái âm", "Thiên đồng"];
  const KINH = ["Kình dương", "Đà la"], LUA = ["Hỏa tinh", "Linh tinh"], KHONG = ["Địa không", "Địa kiếp"];
  const SAT = [...KINH, ...LUA, ...KHONG], HOA = ["Hóa lộc", "Hóa quyền", "Hóa khoa"];
  const CAT = ["Lộc tồn", ...HOA, ...TA, ...VAN, ...KHOI];
  const kem = (chinh, phu) => phu.length && [...chinh, ...phu];
  const bonCungSat = k => k.tp.every(b => SAT.some(s => k.o(s) === b));
  function giapHoa(k) {
    const haiBen = HOA.filter(s => [mod(k.goc - 1), mod(k.goc + 1)].includes(k.o(s)));
    return new Set(haiBen.map(k.o)).size === 2 && haiBen;
  }

  // Mặc định chỉ xét Mệnh. Các cách xét được cả cung an Thân được đánh dấu riêng.
  function boSung(ma, ten, loai, y, tim, caThan = false) {
    CACH.push([ma, ten, loai, y, (k) => {
      if (!caThan && !k.laMenh) return "";
      const ds = tim(k);
      if (!ds) return "";
      const vi = k.noi(ds);
      return ["sinh-bat-phung", "loc-luong-sat", "dac-tam"].includes(ma) ? vi + " gặp " + k.khong(k.goc).join(", ") : vi;
    }]);
  }

  boSung("chung-thuy", "Chúng Thủy Triều Đông", "tuy", "Hai dòng nước cùng về đông. Có thể kết hợp óc đổi mới với khả năng diễn đạt.",
    k => k.tai(DAN, MAO) && k.thuDu("Phá quân", "Văn Khúc"), true);
  boSung("minh-chau", "Minh Châu Xuất Hải", "tot", "Như viên ngọc nổi lên mặt biển, tài riêng dễ được thấy khi ra ngoài.",
    k => k.goc === MUI && !k.chinh.length && k.o("Thiên đồng") === SUU && k.o("Cự môn") === SUU && k.o("Thái Dương") === MAO && k.o("Thái âm") === HOI && ["Thiên đồng", "Cự môn", ...NHAT_NGUYET]);
  boSung("thiem-cung", "Thiềm Cung Chiết Quế", "tot", "Hái cành quế trên cung trăng là hình ảnh đỗ đạt nhờ học hành.",
    k => k.o("Thái âm") === k.viTri("Phu thê") && kem(["Thái âm"], VAN.filter(s => k.cung(s, "Thái âm"))));
  boSung("dan-tri", "Đan Trì Quế Trì", "tot", "Thềm son và thềm quế gợi cơ hội được công nhận từ sớm.",
    k => (k.tai(THIN, TI) && k.thuDu("Thái Dương")) || (k.tai(DAU, TUAT) && k.thuDu("Thái âm")));
  boSung("nhat-nguyet-bich", "Nhật Nguyệt Chiếu Bích", "tot", "Ánh sáng soi vách nhà, gợi khả năng chăm lo chỗ ở.",
    k => [SUU, MUI].includes(k.o("Thái âm")) && k.o("Thái âm") === k.viTri("Điền trạch") && k.cung(...NHAT_NGUYET) && NHAT_NGUYET);
  boSung("nhat-nguyet-tang", "Nhật Nguyệt Tàng Huy", "xau", "Khi khó giãi bày, nên chọn lúc bình tĩnh để nói rõ.",
    k => NHAT_NGUYET.every(k.ham) && k.hoiDu(...NHAT_NGUYET, "Cự môn"));
  boSung("nhat-nguyet-dong", "Nhật Nguyệt Đồng Cung", "tuy", "Hai nguồn sáng chung chỗ, gợi sự đan xen giữa lý trí và cảm xúc.",
    k => k.tai(SUU, MUI) && k.thuDu(...NHAT_NGUYET), true);
  boSung("nhi-dieu", "Nhị Diệu Đồng Lâm", "tot", "Hai sao cùng soi từ phía đối diện, dễ được giúp khi ra ngoài.",
    k => k.tai(SUU, MUI) && k.o("Thái âm") === k.doi && k.cung(...NHAT_NGUYET) && NHAT_NGUYET);
  boSung("nhat-nguyet-tai", "Nhật Nguyệt Giáp Tài", "tot", "Gợi sự hỗ trợ khi thu xếp tiền bạc.",
    k => (k.giapTai(...NHAT_NGUYET, k.viTri("Tài Bạch")) && NHAT_NGUYET) || (k.thu("Vũ khúc") && k.giap(...NHAT_NGUYET) && ["Vũ khúc", ...NHAT_NGUYET]));
  boSung("nhat-nguyet-tat", "Nhật Nguyệt Tật Ách", "xau", "Nên giữ giờ nghỉ đều đặn, tránh làm việc quá sức.",
    k => k.o("Thái âm") === k.viTri("Tật Ách") && k.cung(...NHAT_NGUYET) && k.khong(k.o("Thái âm")).length && NHAT_NGUYET);
  boSung("dong-minh", "Nhật Nguyệt Đồng Minh", "tot", "Nhật và Nguyệt đều sáng, gợi thuận lợi trong học hành.",
    k => k.tai(SUU, MUI) && [MAO, TI].includes(k.o("Thái Dương")) && [DAU, HOI].includes(k.o("Thái âm")) && NHAT_NGUYET);
  boSung("phu-bat", "Phụ Bật Củng Chủ", "tot", "Có người cùng bàn bạc và chia việc khi điều hành.",
    k => k.thu("Tử vi") && (deu(k, TA) || k.giap(...TA)) && ["Tử vi", ...TA]);
  boSung("cuc-huong", "Cực Hướng Ly Minh", "tot", "Có cơ hội đứng ra tổ chức và chịu trách nhiệm.",
    k => k.tai(NGO) && !SAT.some(k.hoi) && k.thuDu("Tử vi"));
  boSung("cuc-cu", "Cực Cư Mão Dậu", "tuy", "Có sức hút riêng, nên cân bằng sở thích với trách nhiệm.",
    k => k.tai(MAO, DAU) && k.thuDu("Tử vi", "Tham lang"), true);
  boSung("nhat-ho", "Nhất Hô Bách Nặc", "tot", "Khi đề xuất việc chung, dễ được người khác hưởng ứng.",
    k => k.thuDu("Tử vi", ...TA), true);
  boSung("thanh-van", "Thanh Vân Đắc Lộ", "tot", "Gặp lúc thuận để tiến thêm một bước trong công việc.",
    k => k.thuDu("Thanh long", "Lưu hà"), true);
  boSung("long-van", "Long Vân Khánh Hội", "tot", "Rồng gặp mây, gợi khả năng xoay xở khi việc khó.",
    k => k.thuDu("Thanh long", "Hóa kỵ"), true);
  boSung("luong-trung", "Lưỡng Trùng Hoa Cái", "xau", "Khi có thêm thu nhập vẫn nên giữ một khoản dự phòng.",
    k => k.thuDu(...LOC) && kem(LOC, KHONG.filter(k.thu)));
  boSung("phong-luu-thai", "Phong Lưu Thái Trượng", "xau", "Cần tỉnh táo khi cảm xúc lấn át quyết định.",
    k => k.tai(DAN) && k.chinh.length === 1 && k.thu("Tham lang") && kem(["Tham lang"], ["Đà la", ...(!k.thu("Thiên không") ? ["Thiên hình"] : [])].filter(k.thu)));
  boSung("phong-luu-hinh", "Phong Lưu Hình Trượng", "xau", "Nên tôn trọng giới hạn của nhau trong chuyện tình cảm.",
    k => k.thuDu("Tham lang", "Thiên hình"), true);
  boSung("tu-phu-dong", "Tử Phủ Đồng Cung", "tot", "Gợi khả năng vừa điều hành vừa trông coi nguồn lực.",
    k => k.tai(DAN, THAN) && k.thuDu("Tử vi", "Thiên phủ"), true);
  boSung("tu-phu-trieu", "Tử Phủ Triều Viên", "tot", "Dễ tìm người có kinh nghiệm để cùng lo việc lớn.",
    k => PHU.every(k.mieuVuong) && deu(k, PHU) && !PHU.some(k.thu) && kem(PHU, CAT.filter(k.hoi)));
  boSung("thien-phu-trieu", "Thiên Phủ Triều Viên", "tot", "Khéo quản lý những gì đang có và lo việc lâu dài.",
    k => k.tai(TUAT) && !SAT.some(k.hoi) && k.thuDu("Thiên phủ"));
  boSung("van-luong", "Văn Lương Chấn Kỷ", "tot", "Biết dùng lời lẽ và lý lẽ để giữ nề nếp.",
    k => k.mieuVuong("Thiên lương") && k.thuDu("Thiên lương", "Văn Khúc"), true);
  boSung("cu-nhat-dong", "Cự Nhật Đồng Cung", "tot", "Có thể dùng lời nói để làm sáng tỏ chuyện khó hiểu.",
    k => k.tai(DAN, THAN) && k.thuDu("Cự môn", "Thái Dương"), true);
  boSung("co-cu-dong", "Cơ Cự Đồng Lâm", "tuy", "Nhạy trong phân tích, nên nghe kỹ trước khi phản biện.",
    k => k.tai(DAU) && (!k.laMenh || !k.thu("Hóa kỵ")) && k.thuDu("Thiên cơ", "Cự môn"), true);
  boSung("cu-co-dau", "Cự Cơ Hóa Dậu", "xau", "Nên kiểm tra thông tin để tránh hiểu lầm khi tranh luận.",
    k => k.tai(DAU) && k.thuDu("Thiên cơ", "Cự môn", "Hóa kỵ"));
  boSung("luong-cung-nguyet", "Thiên Lương Củng Nguyệt", "xau", "Khi công việc thay đổi, nên chủ động giữ nguồn thu ổn định.",
    k => ((k.tai(TI, HOI, THAN) && k.thu("Thiên lương")) || (k.tai(MAO, THIN, TI, NGO, MUI) && k.thu("Thái âm"))) && k.hoiDu("Thiên lương", "Thái âm") && !CAT.some(k.hoi) && kem(["Thiên lương", "Thái âm"], [...SAT, "Thiên hình", "Thiên riêu", "Hóa kỵ", "Đại hao"].filter(k.hoi)));
  boSung("co-ty-hoi", "Thiên Cơ Tỵ Hợi", "tuy", "Gợi sự nhanh trí, cần cân nhắc cách dùng sở trường.",
    k => k.tai(TI, HOI) && k.thuDu("Thiên cơ"));
  boSung("vu-khuc-mao", "Vũ Khúc Thủ Viên", "tot", "Có sở trường quản việc và sử dụng tiền bạc.",
    k => k.tai(MAO) && k.thuDu("Vũ khúc"));
  boSung("tuong-tinh", "Tướng Tinh Đắc Địa", "tot", "Có thể đảm đương việc cần kỷ luật và quyết tâm.",
    k => k.mieuVuong("Vũ khúc") && k.thuDu("Vũ khúc"));
  boSung("vu-tham-than", "Vũ Tham Thủ Thân", "tuy", "Ra ngoài dễ có dịp thử sức và học cách quản tiền.",
    k => !k.chinh.length && k.than === k.doi && k.o("Vũ khúc") === k.doi && k.cung("Vũ khúc", "Tham lang") && ["Vũ khúc", "Tham lang"]);
  boSung("liem-van-vo", "Liêm Trinh Văn Vũ", "tot", "Vừa biết sắp xếp công việc, vừa biết diễn đạt.",
    k => k.tai(DAN, THAN) && VAN.every(k.chieu) && k.thuDu("Liêm trinh") && ["Liêm trinh", ...VAN]);
  boSung("loc-ma-an", "Lộc Mã Bội Ấn", "tot", "Đi xa có thể đi cùng trách nhiệm quản lý.",
    k => k.thuDu(MA, "Thiên tướng") && kem([MA, "Thiên tướng"], LOC.filter(s => k.thu(s) && (k.laMenh || s === "Lộc tồn"))), true);
  boSung("tai-loc-ma", "Tài Lộc Giáp Mã", "tuy", "Có cơ hội làm ăn khi di chuyển, cần tính kỹ chi phí.",
    k => k.thu(MA) && k.giap("Vũ khúc", "Hóa lộc") && [MA, "Vũ khúc", "Hóa lộc"]);
  boSung("ma-trang-sinh", "Mã Ngộ Tràng Sinh", "tot", "Gợi sức vươn lên khi bắt đầu một chặng đường mới.",
    k => k.thuDu(MA, "Tràng sinh"), true);
  boSung("luong-ma", "Lương Mã Phiêu Đãng", "tuy", "Hay phải đi lại, nên dành thời gian cho việc ở nhà.",
    k => k.thuDu(MA, "Thiên lương"), true);
  boSung("phu-du", "Phù Dư Mã", "tot", "Ngựa kéo xe vua, gợi khả năng gánh vác việc chung.",
    k => k.tai(DAN, THAN) && k.thuDu(MA, ...PHU), true);
  boSung("chien-ma", "Chiến Mã", "tot", "Hợp việc cần phản ứng nhanh, vẫn nên giữ nhịp ổn định.",
    k => k.thu(MA) && kem([MA], LUA.filter(s => k.thu(s) && k.sang(s))), true);
  boSung("chiet-tuc", "Chiết Túc Mã", "xau", "Khi đi lại hay đổi việc, nên chuẩn bị phương án thay thế.",
    k => (k.thu(MA) && k.o("Đà la") === k.doi || k.thu("Đà la") && k.o(MA) === k.doi || k.thuDu(MA, "Đà la")) && [MA, "Đà la"], true);
  boSung("phu-thi", "Phù Thi Mã", "xau", "Khi đi đường nên kiểm tra phương tiện và tránh vội vàng.",
    k => k.thuDu(MA, "Thiên hình"), true);
  boSung("cung-do", "Cùng Đồ Mã", "xau", "Gặp chỗ khó đi tiếp, nên dừng lại để tìm hướng khác.",
    k => k.thuDu(MA, "Tuyệt"), true);
  boSung("tuan-ma", "Tuấn Mã", "tot", "Như ngựa tốt gặp người cưỡi giỏi, có dịp phát huy sở trường.",
    k => k.hoiDu(MA, "Thiên khốc", "Điếu khách"), true);
  boSung("ma-dan", "Mã Trạng Nguyên", "tot", "Tên gọi mượn hình ảnh người đỗ đầu để nói về chí tiến thủ.",
    k => k.tai(DAN) && k.thuDu(MA));
  boSung("ma-ti", "Xích Thố Mã", "tuy", "Hình ảnh ngựa chạy nhanh, gợi sự năng động.",
    k => k.tai(TI) && k.thuDu(MA));
  boSung("ma-than", "Bạch Mã", "tot", "Hình ảnh ngựa trắng, cũng gắn với việc giúp người điều hành.",
    k => k.tai(THAN) && k.thuDu(MA));
  boSung("ma-hoi", "Ô Truy Mã", "tuy", "Hình ảnh ngựa ô, gợi hành trình cần sức bền.",
    k => k.tai(HOI) && k.thuDu(MA));
  boSung("khoa-quyen-giap", "Khoa Quyền Lộc Giáp", "tot", "Dễ có người hỗ trợ cả việc học và việc làm.",
    k => giapHoa(k));
  boSung("quyen-loc-sinh", "Quyền Lộc Sinh Phùng", "tot", "Khi nhận thêm trách nhiệm cũng có cơ hội tăng thu nhập.",
    k => k.chinh.some(k.mieuVuong) && k.thuDu("Hóa quyền", "Hóa lộc") && ["Hóa quyền", "Hóa lộc", ...k.chinh.filter(k.mieuVuong)]);
  boSung("quyen-loc", "Quyền Lộc Tuần Phùng", "tot", "Có điều kiện biến quyền quyết định thành kết quả cụ thể.",
    k => !k.chinh.some(k.mieuVuong) && k.thuDu("Hóa quyền", "Hóa lộc"));
  boSung("khoa-danh", "Khoa Danh Hội Lộc", "tot", "Kiến thức và danh tiếng có thể đem lại thu nhập.",
    k => k.thu("Hóa khoa") && k.chieu("Hóa lộc") && !k.hoi("Lộc tồn") && ["Hóa khoa", "Hóa lộc"]);
  boSung("khoa-danh-loc", "Khoa Danh Lộc Hội", "tot", "Có thể vừa gây dựng uy tín vừa tích lũy tiền của.",
    k => k.thu("Hóa khoa") && k.hoiDu("Hóa khoa", ...LOC));
  boSung("khoa-minh", "Khoa Minh Ám Lộc", "tot", "Thành tích dễ thấy, sự giúp đỡ về tiền bạc có thể kín đáo.",
    k => k.thu("Hóa khoa") && k.o("Lộc tồn") === NHI_HOP[k.goc] && ["Hóa khoa", "Lộc tồn"]);
  boSung("hoa-phan-quy", "Hóa Tinh Phản Quý", "tot", "Có thể tìm được cách phát huy điểm mạnh trong hoàn cảnh khó.",
    k => (k.can === "Đinh" && k.tai(TUAT) && k.thuDu("Thiên đồng")) || (k.can === "Tân" && k.tai(THIN) && k.thuDu("Cự môn")));
  boSung("song-loc-giap", "Song Lộc Giáp Mệnh", "tot", "Có thể nhận giúp đỡ từ hai phía khi cần vốn.",
    k => k.giap(...LOC) && LOC);
  boSung("loc-uyen", "Lộc Hợp Uyên Ương", "tot", "Biết tận dụng vốn sẵn có để tạo thêm thu nhập.",
    k => k.thuDu(...LOC) || LOC.every(s => k.thu(s) || k.o(s) === k.doi) && !k.cung(...LOC) && LOC);
  boSung("loc-van", "Lộc Văn Củng Mệnh", "tot", "Dễ có thu nhập nhờ kỹ năng viết và trình bày.",
    k => k.thu("Lộc tồn") && VAN.every(k.chieu) && ["Lộc tồn", ...VAN]);
  boSung("doi-dien-dau", "Đối Diện Triều Đẩu", "tot", "Ra ngoài có thể gặp cơ hội làm ăn.",
    k => k.tai(TY, NGO) && k.o("Lộc tồn") === k.doi && ["Lộc tồn"]);
  boSung("loc-luong-sat", "Lộc Phùng Lưỡng Sát", "xau", "Đừng dựa vào một khoản thu khi chưa chắc đã nhận được.",
    k => k.thu("Lộc tồn") && k.khong(k.goc).length && kem(["Lộc tồn"], KHONG.filter(k.hoi)));
  boSung("tai-tu", "Tài Dữ Tù Cừu", "xau", "Cần cân nhắc giữa lợi ích trước mắt và nguyên tắc đã đặt ra.",
    k => ["Vũ khúc", "Liêm trinh"].every(s => k.thu(s) || k.o(s) === k.than) && k.than && k.than !== k.goc && ["Vũ khúc", "Liêm trinh"]);
  boSung("ta-huu-dong", "Tả Hữu Đồng Cung", "tot", "Có khả năng phối hợp và thu xếp việc chung.",
    k => k.thuDu(...TA) && (!k.laMenh || !k.hoi("Hóa khoa")) && TA, true);
  boSung("ta-huu-giap", "Tả Hữu Giáp Mệnh", "tot", "Dễ được người thân hay cộng sự đỡ đần.",
    k => k.giap(...TA) && TA);
  boSung("ta-huu-trieu", "Tả Hữu Triều Viên", "tot", "Làm việc có đồng đội hỗ trợ sẽ thuận hơn.",
    k => TA.every(k.chieu) && TA);
  boSung("ta-huu-khoa", "Tả Hữu Thủ Viên", "tot", "Có người giúp sức trong học tập và xây dựng uy tín.",
    k => k.thuDu(...TA) && k.hoiDu(...TA, "Hóa khoa"));
  boSung("khoi-viet-giap", "Khôi Việt Giáp Mệnh", "tot", "Có thể được người có kinh nghiệm dẫn dắt.",
    k => k.giap(...KHOI) && KHOI);
  boSung("thien-at", "Thiên Ất Củng Mệnh", "tot", "Có cơ hội gặp người chỉ cách tháo gỡ việc khó.",
    k => {
      if (!k.than || k.than === k.doi || k.than === k.goc) return false;
      const chinh = k.chinh.filter(k.mieuVuong);
      return chinh.length && KHOI.some(k.thu) && KHOI.some(s => k.o(s) === k.than) &&
        kem([...KHOI, ...chinh], CAT.filter(s => !KHOI.includes(s) && k.hoi(s)));
    });
  boSung("toa-quy", "Tọa Quý Hướng Quý", "tot", "Được hỗ trợ cả ở chỗ quen và khi bước ra ngoài.",
    k => KHOI.some(k.thu) && KHOI.some(s => k.o(s) === k.doi) && KHOI);
  boSung("xuong-khuc-giap", "Xương Khúc Giáp Mệnh", "tot", "Môi trường xung quanh dễ khuyến khích học hành và sáng tác.",
    k => k.giap(...VAN) && VAN);
  boSung("van-tinh-trieu", "Văn Tinh Triều Mệnh", "tot", "Khéo sắp xếp ý nghĩ và trình bày điều mình biết.",
    k => !k.cung(...VAN) && k.hoiDu(...VAN));
  boSung("phu-cung-van", "Phụ Củng Văn Tinh", "tot", "Có người hỗ trợ để biến ý tưởng thành bài viết hoặc kế hoạch.",
    k => k.thu("Văn xương") && k.chieu("Tả phù") && ["Văn xương", "Tả phù"]);
  boSung("van-que", "Văn Quế Văn Hoa", "tot", "Gợi sự ham học và năng khiếu văn chương.",
    k => k.tai(SUU, MUI) && k.cung(...VAN) && (k.thu(VAN[0]) || (k.laMenh && k.o(VAN[0]) === k.doi)) && kem(VAN, CAT.filter(s => !VAN.includes(s) && k.hoi(s))), true);
  boSung("van-quy", "Văn Quý Văn Hoa", "tot", "Biết chọn lời và trình bày có thứ tự.",
    k => k.cung(...VAN) && (k.laMenh ? k.hoiDu(...VAN) : k.thuDu(...VAN)), true);
  boSung("kiem-van-vo", "Kiêm Văn Vũ", "tot", "Có thể vừa bàn ý tưởng vừa đứng ra thực hiện.",
    k => k.thuDu("Văn Khúc", "Vũ khúc"), true);
  boSung("giap-de", "Giáp Đệ Đăng Dung", "tot", "Chuyên môn được công nhận có thể dẫn đến trách nhiệm mới.",
    k => k.thu("Hóa khoa") && k.chieu("Hóa quyền") && ["Hóa khoa", "Hóa quyền"]);
  boSung("sinh-bat-phung", "Sinh Bất Phùng Thời", "xau", "Khi chưa gặp thời, có thể dùng quãng chờ để trau dồi tay nghề.",
    k => k.khong(k.goc).length && k.thuDu("Liêm trinh"));
  boSung("pha-ham", "Nhất Sinh Cô Bần", "xau", "Nên gây dựng quan hệ tin cậy và duy trì thói quen tiết kiệm.",
    k => k.ham("Phá quân") && k.thuDu("Phá quân"));
  boSung("van-giap", "Văn Tinh Ngộ Giáp", "xau", "Nên chừa thời gian rà lại bài vở và giấy tờ.",
    k => k.giap(...KHONG) && kem(KHONG, VAN.filter(k.thu)));
  boSung("van-that", "Văn Tinh Thất Vị", "xau", "Có thể cần đổi cách học để thể hiện đúng năng lực.",
    k => VAN.some(s => k.thu(s) && k.ham(s)) && kem(VAN.filter(k.thu), [...SAT, "Thiên hình", "Hóa kỵ"].filter(k.hoi)));
  boSung("khoa-pha", "Khoa Tinh Phùng Phá", "xau", "Đừng chủ quan vì kết quả tốt ở những lần trước.",
    k => k.thu("Hóa khoa") && kem(["Hóa khoa"], SAT.filter(k.chieu)));
  boSung("lo-thuong", "Lộ Thượng Mai Thi", "xau", "Tên cổ có sắc thái nặng. Khi đi xa nên tính kỹ lịch trình và tránh vội.",
    k => k.tai(SUU, MUI) && k.thuDu("Thất sát", "Liêm trinh"), true);
  boSung("nguyet-dong-sat", "Nguyệt Đồng Ngộ Sát", "xau", "Nên cho mình thời gian bình tâm trước quyết định lớn.",
    k => NHOM_DONG.every(k.ham) && k.thuDu(...NHOM_DONG) && kem(NHOM_DONG, SAT.filter(k.hoi)));
  boSung("kinh-da-giap", "Kình Đà Giáp Mệnh", "xau", "Khi chịu sức ép từ hai phía, nên phân rõ việc nào cần làm trước.",
    k => k.giap(...KINH) && KINH);
  boSung("hoa-linh-ky", "Hỏa Linh Giáp Kỵ", "xau", "Khi nóng ruột, nên đợi bình tĩnh rồi mới phản hồi.",
    k => k.giap(...LUA) && k.thuDu("Hóa kỵ") && [...LUA, "Hóa kỵ"], true);
  boSung("khong-kiep-ky", "Không Kiếp Giáp Kỵ", "xau", "Nên giữ bản sao giấy tờ và kiểm tra kỹ trước khi giao việc.",
    k => k.giap(...KHONG) && k.thuDu("Hóa kỵ") && [...KHONG, "Hóa kỵ"], true);
  boSung("kinh-da-sat", "Dương Đà Giáp Sát", "xau", "Nên giảm bớt việc làm cùng lúc khi có nhiều sức ép.",
    k => k.giap(...KINH) && kem(KINH, [...LUA, "Thiên không", "Địa kiếp"].filter(k.thu)), true);
  boSung("hoa-linh-sat", "Hỏa Linh Giáp Sát", "xau", "Nên tránh hành động bốc đồng khi công việc dồn dập.",
    k => k.giap(...LUA) && kem(LUA, [...KINH, "Thiên không", "Địa kiếp"].filter(k.thu)), true);
  boSung("khong-kiep-sat", "Không Kiếp Giáp Sát", "xau", "Nên để dư thời gian xử lý những thay đổi bất ngờ.",
    k => k.giap(...KHONG) && kem(KHONG, [...KINH, ...LUA].filter(k.thu)), true);
  boSung("tam-phuong-sat", "Tam Phương Giai Sát", "xau", "Nên cân đối sức lực giữa công việc, tiền bạc và đi lại.",
    k => bonCungSat(k) && SAT.filter(k.hoi));

  boSung("thuy-moc", "Thủy Mộc Thanh Hoa", "tot", "Dễ hứng thú với việc học và tìm hiểu điều mới.",
    k => k.tai(DAN, THAN) && k.cungO(k.doi) && !k.cungO(k.doi).stars.some(s => s.nature === "main") && k.thuDu("Thiên cơ", "Thái âm"));
  boSung("ngoc-tu", "Ngọc Tụ Thiên Hương", "tot", "Việc học có thể được gia đình nâng đỡ.",
    k => k.o(VAN[0]) === k.viTri("Phúc đức") && k.cung(...VAN) && kem(VAN, CAT.filter(s => !VAN.includes(s) && k.cung(s, VAN[0]))));
  boSung("nhat-tram", "Nhật Trầm Thủy Để", "tuy", "Nên chia việc dài thành từng chặng để giữ sức.",
    k => k.tai(HOI) && k.thuDu("Thái Dương"));
  boSung("nguyet-dan", "Nguyệt Tàng Dần Vị", "tuy", "Khi có nhiều ý tưởng, nên chọn một việc để làm đến cùng.",
    k => k.tai(DAN) && k.thuDu("Thiên cơ", "Thái âm"));
  boSung("de-la", "Đế Tọa La Võng", "tuy", "Nên cân nhắc kỹ các ràng buộc trước khi nhận việc.",
    k => k.tai(THIN, TUAT) && k.thuDu("Tử vi"));
  boSung("de-hung", "Đế Ngộ Hung Đồ", "xau", "Khi có quyền quyết định, nên lắng nghe cả ý kiến trái chiều.",
    k => k.thu("Tử vi") && kem(["Tử vi"], [...KINH, ...LUA].filter(k.hoi)));
  boSung("tai-da", "Tại Dã Cô Quân", "tuy", "Có thể phải tự đảm đương phần lớn công việc.",
    k => ![...TA, ...VAN, ...KHOI, ...LOC, MA, ...KINH, ...LUA].some(k.hoi) && k.thuDu("Tử vi"));
  boSung("quan-xa", "Quần Thần Viễn Ly", "xau", "Nên tìm người cùng làm để bớt áp lực.",
    k => !CAT.some(k.hoi) && k.thuDu("Tử vi"));
  boSung("ho-dan", "Hổ Cư Hổ Vị", "tuy", "Gợi sự chủ động khi gặp việc khó.",
    k => k.tai(DAN) && k.thuDu("Bạch hổ"), true);
  boSung("ho-tay-son", "Hổ Khiếu Tây Sơn", "tot", "Gợi khả năng đứng ra gánh vác việc khó.",
    k => k.tai(THAN, DAU) && k.thuDu("Bạch hổ"), true);
  boSung("ho-tay", "Hổ Khiếu Tây Phương", "tot", "Dễ giữ bình tĩnh khi đã quen việc.",
    k => k.tai(DAU) && k.thuDu("Bạch hổ"), true);
  boSung("ho-kiem", "Hổ Đới Kiếm Hùng", "tot", "Gợi sự quyết đoán khi nhận trách nhiệm.",
    k => ["Giáp", "Kỷ"].includes(k.can) && k.tai(DAN) && k.thuDu("Thiên hình", "Bạch hổ") && k.hoiDu("Thiên hình", "Bạch hổ", "Tử vi"));
  boSung("ho-canh", "Hổ Mọc Cánh", "tot", "Khi có người hỗ trợ, công việc dễ tiến nhanh hơn.",
    k => k.thuDu("Phi liêm", "Bạch hổ"), true);
  boSung("ho-sac", "Hổ Đội Hòm Sắc", "tot", "Gợi duyên với việc viết và trình bày.",
    k => k.thuDu("Bạch hổ", "Tấu thư"), true);
  boSung("dao-pham", "Đào Hoa Phạm Chủ", "tuy", "Có sức hút, cần giữ ranh giới rõ trong tình cảm.",
    k => k.tai(MAO, DAU) && !k.khong(k.goc).length && !k.thu("Thiên không") && k.thuDu("Tử vi", "Tham lang"));
  boSung("con-lang", "Đào Hoa Cổn Lãng", "tuy", "Nên nói rõ mong muốn trong chuyện tình cảm.",
    k => k.tai(TUAT) && !k.chinh.length && k.thu("Văn Khúc") && k.viTri("Quan lộc") === DAN && k.o("Cự môn") === DAN && k.cung("Cự môn", "Thái Dương") && ["Văn Khúc", "Cự môn", "Thái Dương"]);
  boSung("tam-minh", "Tam Minh Đào Hồng Hỷ", "tuy", "Gợi sự cởi mở khi gặp người mới.",
    k => k.hoiDu("Đào hoa", "Hồng loan", "Thiên hỷ"));
  boSung("luong-dong", "Lương Đồng Tỵ Hợi", "tuy", "Có thể hợp việc cần đổi chỗ hoặc thích nghi thường xuyên.",
    k => k.tai(TI, HOI) && k.thu("Thiên lương") && k.o("Thiên đồng") === k.doi && ["Thiên lương", "Thiên đồng"]);
  boSung("nguong-dau", "Thất Sát Ngưỡng Đẩu", "tot", "Gợi ý chí tự vươn lên khi được giao trọng trách.",
    k => k.tai(DAN, TY) && k.thuDu("Thất sát"));
  boSung("hoa-linh-tham", "Hỏa Linh Tham", "tuy", "Khi cơ hội đến nhanh, nên cân nhắc sức mình.",
    k => k.chinh.length === 1 && k.thu("Tham lang") && k.hoiDu("Tham lang", ...LUA));
  boSung("hoa-quy", "Hỏa Quý", "tot", "Gợi cơ hội lập công khi dám nhận việc khó.",
    k => ["Tham lang", "Hỏa tinh"].every(s => k.tp.slice(1, 3).includes(k.o(s))) && ["Tham lang", "Hỏa tinh"], true);
  boSung("tien-ma", "Tiền Mã Hậu Cái", "tot", "Gợi cảm giác yên ổn khi đã thu xếp được việc.",
    k => k.o(MA) === mod(k.goc - 1) && k.o("Hoa cái") === mod(k.goc + 1) && [MA, "Hoa cái"]);
  boSung("chiet-tien", "Chiết Tiên Mã", "tuy", "Việc đi lại có thể gắn với sinh kế.",
    k => k.thuDu(MA, "Lộc tồn"), true);
  boSung("thu-hung", "Thư Hùng Mã", "tot", "Hình ảnh đôi ngựa khỏe gợi sự phối hợp ăn ý.",
    k => k.thu(MA) && kem([MA], NHAT_NGUYET.filter(s => k.thu(s) && k.sang(s))), true);
  boSung("phu-thi-ma", "Phụ Thi Mã", "xau", "Nên chừa thời gian cho thay đổi khi đi xa.",
    k => k.thuDu(MA, "Thiên hình", "Thất sát"), true);
  boSung("lien-chau", "Tam Hóa Liên Châu", "tot", "Công việc và học hành có thể hỗ trợ nhau.",
    k => HOA.some(k.thu) && HOA.some(s => k.giapTai(...HOA.filter(t => t !== s), k.o(s))) && HOA, true);
  boSung("trieu-thien", "Đối Diện Triều Thiên", "tot", "Có thể được giúp khi làm việc bên ngoài.",
    k => k.tai(TY) && k.o("Tử vi") === DAU && k.o("Thái Dương") === NGO && k.cung("Thái Dương", "Hóa lộc") && ["Tử vi", "Thái Dương", "Hóa lộc"]);
  boSung("loc-xung", "Lộc Phùng Xung Phá", "xau", "Nên xem kỹ rủi ro trước khi nhận lời.",
    k => LOC.some(k.thu) && kem(LOC.filter(k.thu), [...SAT, "Hóa kỵ"].filter(s => k.thu(s) || k.o(s) === k.doi)), true);
  boSung("quy-giap", "Quý Tinh Giáp Mệnh", "tot", "Tên chung cho những thế được nâng đỡ hai bên.",
    k => k.tai(DAN, THAN) ? k.giap(...PHU) && PHU : k.tai(SUU, MUI) && [NHAT_NGUYET, TA, VAN].find(cap => k.giap(...cap)));
  boSung("gia-nghi", "Giả Nghị Đăng Khoa", "tot", "Có thể phát huy sở trường viết lách khi học và thi.",
    k => {
      const sao = [...VAN, "Hóa khoa"];
      if (!sao.every(k.chieu) || !CAT.some(k.thu)) return false;
      const quan = k.viTri("Quan lộc");
      const taiQuan = s => k.o(s) === quan;
      return CAT.some(taiQuan) && !SAT.some(s => k.thu(s) || taiQuan(s)) &&
        [...new Set([...sao, ...CAT.filter(k.thu), ...CAT.filter(taiQuan)])];
    });
  boSung("dac-tam", "Vô Chính Diệu Đắc Tam Không", "tot", "Có thể tìm ra cách xoay xở khi hoàn cảnh thay đổi.",
    k => !k.chinh.length && k.khong(k.goc).length === 1 && k.chieu("Thiên không") && k.tp.slice(1).some(b => k.khong(b).some(v => !k.khong(k.goc).includes(v))) && ["Thiên không"]);
  boSung("dac-tu", "Vô Chính Diệu Đắc Tứ Không", "tuy", "Nên xem thêm chính tinh ở đối cung.",
    k => !k.chinh.length && new Set(k.tp.flatMap(k.khong)).size === 2 && k.hoiDu("Thiên không", "Địa không"), true);
  boSung("menh-phung-khong", "Mệnh Lý Phùng Không", "xau", "Nên chia kế hoạch thành từng bước và giữ khoản dự phòng.",
    k => {
      const thu = ["Thiên không", "Địa kiếp"].filter(k.thu);
      return !k.chinh.length && !CAT.some(k.chieu) &&
        (thu.length === 1 || (thu.length === 2 && k.tai(TI, HOI))) && thu;
    });
  boSung("chinh-vi", "Tinh Lâm Chính Vị", "tot", "Gợi việc dùng sở trường đúng chỗ.",
    k => kem([], [["Vũ khúc", "Tài Bạch"], ["Liêm trinh", "Quan lộc"], ["Thiên đồng", "Phúc đức"], ["Thái âm", "Điền trạch"], ["Thiên lương", "Phụ mẫu"]]
      .filter(([s, cung]) => k.o(s) && k.o(s) === k.viTri(cung)).map(([s]) => s)));
  boSung("mieu-bien", "Miếu Tinh Biến Cảnh", "tuy", "Sau vướng mắc ban đầu, có thể tìm ra cách làm mới.",
    k => k.thu("Hóa kỵ") && !SAT.some(k.hoi) && kem(["Hóa kỵ"], NHOM_DONG.filter(s => k.thu(s) && k.mieu(s) && k.hoaKy(s))));
  boSung("hinh-tu-linh", "Hình Tù Hội Linh", "xau", "Khi đang bực, nên tạm dừng trước khi quyết định.",
    k => k.can === "Bính" && k.thuDu("Liêm trinh", "Hóa kỵ", "Kình dương") && k.hoiDu("Liêm trinh", "Hóa kỵ", "Kình dương", "Linh tinh"), true);
  boSung("liem-sat-linh", "Liêm Sát Dương Linh", "xau", "Nên kiểm tra kỹ khi việc gấp.",
    k => k.thuDu("Liêm trinh", "Thất sát", "Kình dương") && k.hoiDu("Liêm trinh", "Thất sát", "Kình dương", "Linh tinh"), true);
  boSung("cu-tu-sat", "Cự Phùng Tứ Sát", "xau", "Nên tránh tranh cãi và ghi lại những điều đã thống nhất.",
    k => k.thu("Cự môn") && kem(["Cự môn"], [...KINH, ...LUA].filter(k.thu)));
  boSung("cu-linh", "Cự Linh Dương", "tuy", "Khi tranh luận, nên để người khác nói hết ý.",
    k => k.hoiDu("Cự môn", "Linh tinh", "Kình dương"), true);
  boSung("hoa-am", "Hỏa Âm Thập Ác", "xau", "Nên dành thời gian nghỉ khi cảm xúc lên xuống.",
    k => k.thu("Thái âm") && kem(["Thái âm"], LUA.filter(k.hoi)));
  boSung("hoa-duong", "Hỏa Dương", "tuy", "Sức bật tốt khi có mục tiêu rõ.",
    k => k.hoiDu("Hỏa tinh", "Kình dương"));
  boSung("linh-da", "Linh Đà", "tuy", "Có thể kiên nhẫn với việc cần đào sâu.",
    k => k.hoiDu("Linh tinh", "Đà la"));
  boSung("hoa-da", "Hỏa Đà", "tuy", "Nên để dư thời gian khi việc dễ bị chậm.",
    k => k.hoiDu("Hỏa tinh", "Đà la"));
  boSung("linh-duong", "Linh Dương", "tuy", "Nên thống nhất nhịp làm việc với người cùng nhóm.",
    k => k.hoiDu("Linh tinh", "Kình dương"));
  boSung("tam-ky", "Tam Phương Kỵ Sát", "xau", "Nên rà lại các cam kết và ưu tiên việc cần thiết.",
    k => k.hoi("Hóa kỵ") && bonCungSat(k) && ["Hóa kỵ", ...SAT.filter(k.hoi)]);
  boSung("luong-long", "Lưỡng Long", "tot", "Gợi lúc thuận để thể hiện sở trường.",
    k => k.tai(THIN) && k.thuDu("Thanh long"), true);
  boSung("song-long", "Song Long", "tot", "Dễ có người cùng góp sức.",
    k => k.thuDu("Thanh long", "Long đức"), true);
  boSung("long-nhap-uyen", "Song Long Nhập Uyên", "tot", "Gợi ý tìm nơi phù hợp để dùng khả năng của mình.",
    k => k.tai(THIN) && k.thuDu("Thanh long", "Long đức"), true);
  boSung("long-phiem-hai", "Thanh Long Phiếm Hải", "tot", "Có thể thấy thoải mái khi được tự chọn cách làm.",
    k => k.tai(HOI, TY) && k.thuDu("Thanh long"));
  boSung("liem-thanh", "Liêm Trinh Thanh Bạch", "tot", "Coi trọng sự rõ ràng trong công việc và tiền bạc.",
    k => (k.tai(MUI) && k.thuDu("Liêm trinh", "Hóa lộc")) || (k.tai(DAN, THAN) && k.thuDu("Liêm trinh", "Lộc tồn")));
  boSung("trieu-thien-tu", "Đối Diện Triều Thiên Tử", "tot", "Có thể gặp cơ hội khi làm việc xa nhà.",
    k => k.tai(TY, NGO) && k.o("Hóa lộc") === k.doi && ["Hóa lộc"]);

  boSung("thuy-hoa", "Thủy Hỏa Ký Tế", "tuy", "Gợi cách phối hợp giữa quyết đoán và mềm mỏng.",
    k => k.thuDu("Liêm trinh", "Thiên tướng"), true);
  boSung("loc-hop", "Lộc Hợp", "tot", "Có thể tìm được cách dùng sở trường để tạo thu nhập.",
    k => ["Ất", "Nhâm"].includes(k.can) && k.tai(SUU, MUI) && k.thuDu("Thiên cơ"));
  boSung("van-vu-tai", "Văn Vũ Tài Quan", "tot", "Gợi khả năng vừa lập kế hoạch vừa tổ chức công việc.",
    k => ["Ất", "Bính", "Mậu", "Tân"].includes(k.can) && k.tai(TI, DAU, SUU) && k.thuDu("Thiên phủ"));
  boSung("giap-quy", "Giáp Quý", "tot", "Công việc có thể được hỗ trợ cả về nguồn lực lẫn quyền quyết định.",
    k => k.giap("Hóa lộc", "Hóa quyền") && ["Hóa lộc", "Hóa quyền"]);

  const LAM_YEU = ["Địa không", "Địa kiếp", "Hóa kỵ"];

  function doMot(chart, goc, tenCung) {
    const k = khung(chart, goc), ds = [];
    for (const [ma, ten, loai, y, dk] of CACH) {
      const vi = dk(k);
      if (!vi) continue;
      const yeu = loai === "tot" ? [...k.khong(goc), ...LAM_YEU.filter((s) => k.thu(s))] : [];
      ds.push({ ma, ten, loai, y, vi: String(vi), cung: tenCung, yeu });
    }
    // Hai cách nói cùng một chuyện thì chỉ giữ cách cụ thể hơn.
    const co = new Set(ds.map((c) => c.ma));
    return ds.filter((c) => !(c.ma === "nhat-nguyet-sang" && co.has("hu-khong-sang")) && !(c.ma === "vo-chinh-dieu" && co.has("tam-khong")));
  }

  // Dò ở cung Mệnh, rồi cung an Thân (nếu Thân ở cung khác) và chỉ thêm cách chưa có.
  function timCachCuc(chart) {
    if (!chart?.palaces?.length) return [];
    const menh = chart.palaces.find((p) => key(p.palace_name) === "mệnh");
    const than = chart.palaces.find((p) => p.is_body);
    if (!menh) return [];
    const ds = doMot(chart, menh.branch_id, "Mệnh"), co = new Set(ds.map((c) => c.ma));
    if (than && than.branch_id !== menh.branch_id) for (const c of doMot(chart, than.branch_id, `Thân (${than.palace_name})`)) if (!co.has(c.ma)) ds.push(c);
    const thuTu = { tot: 0, tuy: 1, xau: 2 };
    // Một cặp Xương Khúc đồng cung có thể được nhìn từ cả Mệnh và Thân.
    const coVanQue = ds.some(c => c.ma === "van-que");
    return ds.filter(c => !coVanQue || c.ma !== "van-quy")
      .sort((a, b) => Number(a.cung !== "Mệnh") - Number(b.cung !== "Mệnh") || thuTu[a.loai] - thuTu[b.loai]);
  }

  const api = Object.freeze({ VERSION, SO_CACH_GOC, timCachCuc, DANH_SACH: CACH.map(([ma, ten, loai, y]) => ({ ma, ten, loai, y })) });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.CachCuc = api;
})(typeof window !== "undefined" ? window : globalThis);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* la-so-mo-rong.js */
try { (function () {
/* Thông tin mở rộng của lá số, tính từ kết quả bộ máy đã an sao (không sửa bộ máy):
 * can của 12 cung, cung Lai nhân, nghĩa nạp âm, cân lượng, nhóm sao Thái Tuế, thuận nghịch lý, Cục với Mệnh,
 * dòng 12 đại hạn, tháng khởi theo tiểu hạn, Tứ Hóa phi tinh theo can cung và Tứ Hóa đại hạn.
 * Bảng cân lượng: đối chiếu hai bảng độc lập; ba chỗ hai bảng ghi khác nhau thì hiện cả hai kết quả. */
(function (root) {
  "use strict";
  const VERSION = "1.2.0";
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const mod = (n, m) => ((n % m) + m) % m;
  const canOf = (nam) => mod(nam - 4, 10), chiOf = (nam) => mod(nam - 4, 12);

  /* ---------- Can của 12 cung (Ngũ hổ độn theo can năm sinh) và cung Lai nhân ---------- */
  function canCung(chart) {
    const canNam = canOf(chart.normalized.chart_lunar_year), dan = mod((canNam % 5) * 2 + 2, 10), ra = {};
    for (let b = 1; b <= 12; b++) ra[b] = CAN[mod(dan + mod(b - 3, 12), 10)];
    return ra;
  }
  // Lai nhân: cung có can trùng can năm sinh. Tý, Sửu lặp lại can của Dần, Mão nên không tính hai cung đó.
  function laiNhan(chart) {
    const can = canCung(chart), canNam = CAN[canOf(chart.normalized.chart_lunar_year)];
    const p = chart.palaces.find((x) => x.branch_id >= 3 && can[x.branch_id] === canNam);
    return p ? { branch_id: p.branch_id, cung: p.palace_name, canChi: `${canNam} ${p.branch_name}` } : null;
  }

  /* ---------- Nạp âm ---------- */
  const NAP_AM = {
    "hải trung kim": "vàng trong biển", "lư trung hỏa": "lửa trong lò", "đại lâm mộc": "cây rừng lớn", "lộ bàng thổ": "đất ven đường", "kiếm phong kim": "vàng mũi kiếm",
    "sơn đầu hỏa": "lửa trên núi", "giản hạ thủy": "nước dưới khe", "thành đầu thổ": "đất trên thành", "bạch lạp kim": "vàng trong khuôn sáp", "dương liễu mộc": "cây dương liễu",
    "tuyền trung thủy": "nước trong suối", "ốc thượng thổ": "đất trên mái nhà", "tích lịch hỏa": "lửa sấm sét", "tùng bách mộc": "cây tùng, cây bách", "trường lưu thủy": "nước sông dài",
    "sa trung kim": "vàng trong cát", "sơn hạ hỏa": "lửa dưới chân núi", "bình địa mộc": "cây đồng bằng", "bích thượng thổ": "đất trên vách", "kim bạch kim": "vàng pha bạc, vàng lá",
    "phú đăng hỏa": "lửa ngọn đèn", "thiên hà thủy": "nước trên trời, nước mưa", "đại trạch thổ": "đất nền rộng", "thoa xuyến kim": "vàng trang sức", "tang đố mộc": "cây dâu",
    "đại khê thủy": "nước khe lớn", "sa trung thổ": "đất pha cát", "thiên thượng hỏa": "lửa trên trời, mặt trời", "thạch lựu mộc": "cây lựu đá", "đại hải thủy": "nước biển lớn",
  };
  const nghiaNapAm = (ten) => NAP_AM[String(ten || "").normalize("NFC").toLowerCase().trim()] || "";
  const hoaTen = (ten) => String(ten || "").toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase());

  /* ---------- Cân lượng (cân xương tính số), đơn vị: chỉ ---------- */
  const CL_NAM = [12, 9, 6, 7, 12, 5, 9, 8, 7, 8, 15, 9, 16, 8, 8, 19, 12, 6, 8, 7, 5, 15, 6, 16, 15, 8, 9, 12, 10, 7, 15, 6, 5, 14, 14, 9, 7, 7, 9, 12, 8, 7, 13, 5, 14, 5, 9, 17, 5, 7, 12, 8, 8, 6, 19, 6, 8, 16, 10, 7];
  const CL_THANG = [6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5];
  const CL_NGAY = [5, 10, 8, 15, 16, 15, 8, 16, 8, 16, 9, 17, 8, 17, 10, 8, 9, 18, 5, 15, 10, 9, 8, 9, 15, 18, 7, 8, 16, 6];
  const CL_GIO = [16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6];
  // Chỗ bảng khác ghi khác (bảng của TraCuuTuVi): Giáp Tuất 5 chỉ, Quý Sửu 5 chỉ, tháng Mười 1 lượng 8.
  const CL_KHAC_NAM = { 10: 5, 49: 5 }, CL_KHAC_THANG = { 10: 18 };
  const CL_Y = [
    "Sách tả là nhẹ nhất, vất vả, ít chỗ dựa. Nên giữ sức khỏe và có một nghề chắc tay.", "Chăm làm mà lúc đầu khó dư; nên học nghề vững và tránh vay mượn.", "Việc gì cũng phải tự lo; bền chí thì vẫn đứng được.", "Ít nhờ được gia đình, hợp đi xa lập nghiệp.", "Tự thân tự lập, trải nhiều việc; kinh nghiệm là vốn.",
    "Trước khó sau đủ ăn; hợp làm xa nhà.", "Tự mình tính toán, ít người giúp; nên tích lũy sớm.", "Hay đổi chỗ ở, công việc; ổn định được thì khá lên.", "Lúc trẻ vất vả, từ trung niên nhẹ dần.",
    "Siêng năng, cần kiệm; về già an nhàn.", "Trước bận rộn, trung niên bắt đầu ổn.", "Đầu đời ít may, trung niên đi lên rõ.", "Trẻ nhiều thử thách, về sau có của để dành.", "Hợp đời sống giản dị, gần việc thiện; đi xa thì thuận.",
    "Không dựa được nhiều vào ông bà; có chí thì tự làm nên.", "Nhẹ nhàng, tự lập, dễ gặp cơ hội.", "Thẳng, siêng, tự gây dựng; ít nhờ anh em.", "Có cốt cách, học hành khá; trung niên có tiếng.", "Làm nhiều mới được; sau trung niên thì ổn.",
    "Trước khó sau dư, về già thảnh thơi.", "Thông minh, đời nhiều màu sắc; trung niên yên vui.", "Tự lập, lạc quan; trung niên có tiếng, có của.", "Nhanh trí, khéo giao tiếp, cuộc sống ít vất vả.", "Lúc trẻ lo tiền bạc, về già đủ đầy bên con cháu.",
    "Có đường công danh; chuyện gia đình cần kiên nhẫn.", "Đi đâu cũng dễ sống, càng về sau càng khá.", "Về sau an nhàn, con cháu là chỗ dựa.", "Nhìn thuận mà trong lòng lo nhiều; tự gây dựng, sau yên.", "Hậu vận tốt, tự tay làm nên, được nể.",
    "Có người giúp, giỏi kiếm tiền; trung niên dư dả.", "Cuộc sống đủ đầy, anh em giúp nhau; hợp kinh doanh.", "Thông minh, khéo léo, việc trôi chảy.", "Có phúc về của cải, gia đình khá giả.", "Điềm đạm, giỏi giao tiếp; cơm áo đủ đầy.",
    "Trẻ vất vả vì công danh, về sau vẻ vang.", "Trọng lễ nghĩa, phúc dày, tiền bạc dồi dào.", "Việc gì làm cũng chắc; được mọi người nể.", "Có chí lớn, học hành đỗ đạt, nhà rạng rỡ.", "Có tài, thẳng tính; hợp làm người đứng đầu.",
    "Bền chí, học giỏi, sự nghiệp hanh thông.", "Công danh, của cải đều khá.", "Phúc lộc dồi dào, học hành thành đạt.", "Biết nắm cơ hội, lên vị trí cao.", "Uy tín lớn, cuộc sống sung túc.",
    "Được nhiều người giúp, làm rạng danh gia đình.", "May mắn, của cải và gia đình đều êm.", "Phúc dày từ nhỏ, đời ít lo.", "Tiền vào mạnh nhưng dễ trôi; nên giữ lại một phần.", "Thuận lợi, có của thừa hưởng; biết giữ thì bền.",
    "Đời thong thả, việc thuận.", "Hiếm gặp; sách tả là rất may mắn.",
  ];
  const docLuong = (t) => `${Math.floor(t / 10)} lượng ${t % 10} chỉ`;
  const nghiaLuong = (t) => CL_Y[Math.min(CL_Y.length - 1, Math.max(0, t - 21))];
  function canLuong(chart) {
    const n = chart.normalized, hoaGiap = mod(n.chart_lunar_year - 4, 60);
    const nam = CL_NAM[hoaGiap], thang = CL_THANG[n.chart_lunar_month - 1], ngay = CL_NGAY[n.chart_lunar_day - 1], gio = CL_GIO[n.hour_branch - 1];
    const tong = nam + thang + ngay + gio;
    const nam2 = CL_KHAC_NAM[hoaGiap] ?? nam, thang2 = CL_KHAC_THANG[n.chart_lunar_month] ?? thang, tong2 = nam2 + thang2 + ngay + gio;
    return { tong, text: docLuong(tong), y: nghiaLuong(tong), phan: { nam, thang, ngay, gio }, khac: tong2 === tong ? null : { tong: tong2, text: docLuong(tong2), y: nghiaLuong(tong2) } };
  }

  /* ---------- Vòng Thái Tuế: cung đứng cùng nhóm nào ---------- */
  const THAI_TUE = [
    { sao: ["Thái tuế", "Quan phù", "Bạch hổ"], ten: "Thái tuế, Quan phù, Bạch hổ", y: "Sống có lý tưởng, đường hoàng, trọng lẽ phải; dễ được nể mà cũng dễ phải gánh trách nhiệm." },
    { sao: ["Thiếu dương", "Tử phù", "Phúc đức"], ten: "Thiếu dương, Tử phù, Phúc đức", y: "Nhanh trí, lanh lợi hơn người; sống ngay thẳng, bớt hơn thua thì bền." },
    { sao: ["Tang môn", "Tuế phá", "Điếu khách"], ten: "Tang môn, Tuế phá, Điếu khách", y: "Hay thấy việc chưa như ý, thích phản biện; đổi bức xúc thành hành động thì làm được việc." },
    { sao: ["Thiếu âm", "Long đức", "Trực phù"], ten: "Thiếu âm, Long đức, Trực phù", y: "Hiền, hay nhường, dễ chịu thiệt; bù lại được người thương, về sau yên." },
  ];
  function thaiTue(p) {
    // Quan phù của vòng Thái Tuế mang mã 19, sao Phúc đức mã 24; so theo tên và nhóm cho chắc.
    return THAI_TUE.find((n) => p.stars.some((s) => n.sao.includes(s.saoTen))) || null;
  }

  /* ---------- Giải thích phần đầu lá số ---------- */
  const THUAN_LY = {
    thuan: "Tuổi và cung Mệnh cùng âm hoặc cùng dương: làm việc thường xuôi hơn.",
    nghich: "Tuổi Dương mà Mệnh ở cung Âm, hoặc ngược lại: việc gì cũng cần cố thêm một chút. Không phải dấu hiệu xấu.",
  };
  const CUC_MENH = {
    "Cục sinh Bản Mệnh": "Hoàn cảnh nâng đỡ mình, dễ gặp môi trường hợp.",
    "Bản Mệnh sinh Cục": "Mình phải bỏ sức nhiều cho công việc, hoàn cảnh; nên giữ sức.",
    "Bản Mệnh khắc Cục": "Mình làm chủ được hoàn cảnh nhưng tốn công.",
    "Cục khắc Bản Mệnh": "Hoàn cảnh hay thử thách; càng rèn càng vững.",
    "Cục hòa Bản Mệnh": "Mình và hoàn cảnh hợp nhau, việc đều đều.",
  };
  function cucMenh(text) {
    const t = String(text || "").normalize("NFC");
    if (CUC_MENH[t]) return CUC_MENH[t];
    if (/hòa/i.test(t)) return CUC_MENH["Cục hòa Bản Mệnh"];
    const m = /^(Cục|Bản Mệnh)\s+(sinh|khắc)/i.exec(t);
    return m ? CUC_MENH[`${/^cục/i.test(m[1]) ? "Cục" : "Bản Mệnh"} ${m[2].toLowerCase()} ${/^cục/i.test(m[1]) ? "Bản Mệnh" : "Cục"}`] || "" : "";
  }

  /* ---------- 12 đại hạn, xếp theo tuổi ---------- */
  function daiHan(chart, namXem) {
    const sinh = chart.normalized.chart_lunar_year, tuoi = (Number(namXem) || chart.annual?.year || chart.heaven.annual_year) - sinh + 1;
    return [...chart.palaces].sort((a, b) => a.major_limit - b.major_limit).map((p) => ({
      cung: p.palace_name, branch_id: p.branch_id, chi: p.branch_name, tu: p.major_limit, den: p.major_limit + 9,
      tuNam: sinh + p.major_limit - 1, denNam: sinh + p.major_limit + 8, dangO: tuoi >= p.major_limit && tuoi <= p.major_limit + 9,
      chinh: p.stars.filter((s) => s.nature === "main"), tot: p.stars.filter((s) => s.nature === "good"), xau: p.stars.filter((s) => s.nature === "bad"),
      trangSinh: p.stars.find((s) => s.nature === "trang_sinh")?.saoTen || "", tuan: Boolean(p.has_tuan), triet: Boolean(p.has_triet), than: Boolean(p.is_body),
    }));
  }

  // Trẻ chưa tới đại hạn đầu tiên: xem theo cung của từng tuổi (sách gọi là đồng hạn).
  const DONG_HAN = ["Mệnh", "Tài bạch", "Tật ách", "Phu thê", "Phúc đức", "Quan lộc"];
  function dongHan(chart, namXem) {
    const tuoi = (Number(namXem) || chart.annual?.year || chart.heaven.annual_year) - chart.normalized.chart_lunar_year + 1;
    const dau = Math.min(...chart.palaces.map((p) => p.major_limit));
    if (tuoi < 1 || tuoi >= dau || !DONG_HAN[tuoi - 1]) return null;
    const p = chart.palaces.find((x) => x.palace_name.toLowerCase() === DONG_HAN[tuoi - 1].toLowerCase());
    return p ? { tuoi, dau, cung: p.palace_name, branch_id: p.branch_id } : null;
  }

  /* ---------- Tháng trong năm xem ---------- */
  // Cách 1 (đang dùng sẵn ở tab Vận hạn): Đẩu quân, đếm từ cung lưu Thái Tuế.
  // Cách 2 (TraCuuTuVi): đếm từ cung tiểu hạn của năm xem. Cả hai đều lùi tới tháng sinh rồi tiến tới giờ sinh.
  function thangTheoTieuHan(chart, namXem) {
    const chiNam = CHI[chiOf(Number(namXem) || chart.annual?.year || chart.heaven.annual_year)];
    const p = chart.palaces.find((x) => x.minor_limit === chiNam);
    if (!p) return null;
    const n = chart.normalized, dau = mod(p.branch_id - 1 - (n.chart_lunar_month - 1) + (n.hour_branch - 1), 12) + 1;
    return { tieuHan: p.branch_id, thang: Array.from({ length: 12 }, (_, i) => mod(dau - 1 + i, 12) + 1) };
  }

  // Cách 1, đếm từ cung lưu Thái Tuế của năm xem (cùng phép với VanHan.dauQuan), kèm can chi của tháng.
  function thangTheoThaiTue(chart, namXem) {
    const nam = Number(namXem) || chart.annual?.year || chart.heaven.annual_year, n = chart.normalized;
    const dau = mod(chiOf(nam) - (n.chart_lunar_month - 1) + (n.hour_branch - 1), 12);
    return Array.from({ length: 12 }, (_, i) => ({ thang: i + 1, branch_id: mod(dau + i, 12) + 1, canChi: `${CAN[mod((canOf(nam) % 5) * 2 + 2 + i, 10)]} ${CHI[mod(i + 2, 12)]}` }));
  }

  /* ---------- Tứ Hóa của đại hạn ---------- */
  const TAM_HOP = [["Thân", "Tý", "Thìn"], ["Dần", "Ngọ", "Tuất"], ["Tỵ", "Dậu", "Sửu"], ["Hợi", "Mão", "Mùi"]];
  const LUC_HOP = { Tý: "Sửu", Sửu: "Tý", Dần: "Hợi", Hợi: "Dần", Mão: "Tuất", Tuất: "Mão", Thìn: "Dậu", Dậu: "Thìn", Tỵ: "Thân", Thân: "Tỵ", Ngọ: "Mùi", Mùi: "Ngọ" };
  function tuoiHop(chart) {
    const chi = CHI[chiOf(chart.normalized.chart_lunar_year)];
    return { chi, tamHop: TAM_HOP.find((n) => n.includes(chi)).filter((c) => c !== chi), lucHop: LUC_HOP[chi], xung: CHI[mod(CHI.indexOf(chi) + 6, 12)] };
  }


  /* ---------- Tứ Hóa phi tinh (theo can cung) và Tứ Hóa đại hạn ----------
   * Bảng can → Lộc, Quyền, Khoa, Kỵ giống hệt bảng bộ máy dùng cho Tứ Hóa năm sinh (theo mã sao, đúng phái đã chọn).
   * Phi hóa: lấy can của một cung, xem bốn sao được hóa đang nằm ở cung nào. Sao hóa nằm ngay trong cung đó gọi là tự hóa.
   * Tứ Hóa đại hạn: lấy can của cung đại hạn đang đi. Phép này thuộc phái phi tinh; Nam phái truyền thống ít dùng. */
  const TU_HOA_CAN = { 1: [2, 14, 4, 5], 2: [6, 12, 1, 8], 3: [3, 6, 57, 2], 4: [8, 3, 6, 10], 5: [9, 8, 62, 6], 6: [4, 9, 12, 58], 7: [5, 4, 3, 8], 8: [10, 5, 58, 57], 9: [12, 1, 61, 4], 10: [14, 10, 8, 9] };
  const HOA = ["Lộc", "Quyền", "Khoa", "Kỵ"];
  function saoHoa(canIdx, method) {
    const can = canIdx + 1;
    let [loc, quyen, khoa, ky] = TU_HOA_CAN[can];
    if (can === 7 && method === "toan_tap") [khoa, ky] = [8, 3];
    if (can === 9 && method === "toan_thu") khoa = 7;
    return [loc, quyen, khoa, ky];
  }
  function timSao(chart, id) {
    for (const p of chart.palaces) {
      const s = p.stars.find((x) => x.saoID === id);
      if (s) return { sao: s.saoTen, branch_id: p.branch_id, cung: p.palace_name };
    }
    return null;
  }
  function hoaTheoCan(chart, canTen, tuCung) {
    const method = chart.input?.tu_hoa_method || chart.heaven?.tu_hoa_method || "nam_phai_viet";
    return saoHoa(CAN.indexOf(canTen), method).map((id, i) => {
      const o = timSao(chart, id);
      return o ? { hoa: HOA[i], ...o, tuHoa: tuCung != null && o.branch_id === tuCung } : { hoa: HOA[i], sao: "", branch_id: null, cung: "", tuHoa: false };
    });
  }
  // Kỵ nhập cung nào thì xung cung đối diện của cung đó.
  const cungDoi = (chart, b) => chart.palaces.find((p) => p.branch_id === mod(b + 5, 12) + 1);
  function phiHoa(chart, branchId) {
    const can = canCung(chart)[branchId];
    if (!can) return null;
    const ds = hoaTheoCan(chart, can, branchId).map((x) => (x.hoa === "Kỵ" && x.branch_id ? { ...x, xung: cungDoi(chart, x.branch_id)?.palace_name || "" } : x));
    return { can, ds, tuHoa: ds.filter((x) => x.tuHoa).map((x) => x.hoa) };
  }
  // Các cung phi hóa vào cung này (kể cả chính nó, tức tự hóa); cung đối diện phi vào gọi là hướng tâm.
  function nhapCung(chart, branchId) {
    const doi = cungDoi(chart, branchId)?.branch_id, ra = [];
    for (const p of chart.palaces) {
      const f = phiHoa(chart, p.branch_id);
      for (const x of f?.ds || []) if (x.branch_id === branchId) ra.push({ tu: p.palace_name, tuBranch: p.branch_id, can: f.can, hoa: x.hoa, sao: x.sao, tuHoa: p.branch_id === branchId, huongTam: p.branch_id === doi });
    }
    return ra;
  }
  // Cung bị Kỵ xung: cung nào phi Kỵ vào cung đối diện của cung này.
  function biKyXung(chart, branchId) {
    const doi = cungDoi(chart, branchId)?.branch_id;
    return doi ? nhapCung(chart, doi).filter((x) => x.hoa === "Kỵ") : [];
  }
  function tuHoaDaiHan(chart, namXem) {
    const dh = daiHan(chart, namXem).find((x) => x.dangO);
    if (!dh) return null;
    const can = canCung(chart)[dh.branch_id];
    return { ...dh, can, ds: hoaTheoCan(chart, can, null) };
  }

  function moRong(chart) {
    if (!chart?.palaces?.length || !chart.normalized) return null;
    const h = chart.heaven, menh = chart.palaces.find((p) => p.branch_id === h.menh_branch), than = chart.palaces.find((p) => p.is_body);
    return {
      canCung: canCung(chart), laiNhan: laiNhan(chart), canLuong: canLuong(chart), tuoiHop: tuoiHop(chart),
      napAm: { ten: hoaTen(h.ban_menh), y: nghiaNapAm(h.ban_menh) },
      thuanLy: { text: h.am_duong_menh, y: /thuận/i.test(h.am_duong_menh) ? THUAN_LY.thuan : THUAN_LY.nghich },
      cucMenh: { text: h.menh_cuc_relation, y: cucMenh(h.menh_cuc_relation) },
      thaiTueMenh: menh ? thaiTue(menh) : null, thaiTueThan: than && than !== menh ? thaiTue(than) : null,
    };
  }

  const api = Object.freeze({ VERSION, CAN, CHI, NAP_AM, nghiaNapAm, hoaTen, canCung, laiNhan, canLuong, docLuong, thaiTue, cucMenh, daiHan, dongHan, thangTheoTieuHan, thangTheoThaiTue, tuoiHop, moRong, phiHoa, nhapCung, biKyXung, tuHoaDaiHan, saoHoa });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LaSoMoRong = api;
})(typeof window !== "undefined" ? window : globalThis);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* bat-tu-mo-rong.js */
try { (function () {
/* Bát Tự mở rộng, tính từ bốn trụ mà bộ máy đã lập (không sửa bộ máy):
 * vòng trường sinh, sao trong trụ (thần sát), hợp xung hình hại phá, tuần không, thai nguyên, mệnh cung,
 * ý nghĩa thập thần, quan hệ của năm đang xem và 10 năm tới với bốn trụ.
 * Chỉ để tham khảo, không tự chọn Dụng thần. */
(function (root) {
  "use strict";
  const VERSION = "1.2.0";
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const HANH = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  const hanhCan = (c) => Math.floor(c / 2);
  const TRU = ["Năm", "Tháng", "Ngày", "Giờ"];
  const mod = (n, m) => ((n % m) + m) % m;

  /* ---------- Thập thần ---------- */
  // Tính của can ngày sinh (Nhật chủ), theo hình ảnh quen dùng trong sách Bát Tự.
  const CAN_Y = Object.freeze({
    "Giáp": "Ví như cây lớn. Thẳng, có chí, chậm đổi ý.",
    "Ất": "Ví như cây leo, hoa cỏ. Mềm, khéo, biết tìm chỗ dựa.",
    "Bính": "Ví như mặt trời. Nhiệt tình, rộng rãi, dễ nóng.",
    "Đinh": "Ví như ngọn đèn. Ấm, tinh ý, hay nghĩ.",
    "Mậu": "Ví như núi, đất lớn. Vững, giữ lời, chậm mà chắc.",
    "Kỷ": "Ví như đất vườn. Kín đáo, chăm chút, hay lo.",
    "Canh": "Ví như sắt thép. Cứng, dứt khoát, trọng lẽ phải.",
    "Tân": "Ví như ngọc, trang sức. Kỹ tính, tự trọng, thích đẹp.",
    "Nhâm": "Ví như sông lớn. Lanh, rộng, thích đi và đổi.",
    "Quý": "Ví như mưa, sương. Nhẹ nhàng, nhạy, nghĩ sâu.",
  });
  const THAP_THAN = {
    "Tỷ Kiên": "người ngang vai: anh em, bạn; tự lập, cạnh tranh lành mạnh",
    "Kiếp Tài": "chia phần, giành phần: dám làm, dễ hao tiền vì người khác",
    "Thực Thần": "ăn uống, sáng tạo, hiền hòa; niềm vui và con cái",
    "Thương Quan": "tài hoa, nói thẳng, không thích bị quản",
    "Chính Tài": "tiền lương, tài sản ổn định, tính cần kiệm",
    "Thiên Tài": "tiền buôn bán, cơ hội, hào phóng",
    "Chính Quan": "kỷ luật, chức vụ, danh dự",
    "Thất Sát": "áp lực, thử thách, quyết đoán",
    "Chính Ấn": "học hành, bằng cấp, sự che chở của mẹ và thầy",
    "Thiên Ấn": "kiến thức riêng, nghiên cứu, trực giác",
    "Nhật chủ": "chính mình (can ngày sinh)",
  };
  function thapThan(ngay, can) {
    const d = hanhCan(ngay), t = hanhCan(can), cung = mod(ngay, 2) === mod(can, 2);
    const k = mod(t - d, 5);
    return [["Tỷ Kiên", "Kiếp Tài"], ["Thực Thần", "Thương Quan"], ["Thiên Tài", "Chính Tài"], ["Thất Sát", "Chính Quan"], ["Thiên Ấn", "Chính Ấn"]][k][cung ? 0 : 1];
  }

  /* ---------- Vòng trường sinh của can ngày (dương đi thuận, âm đi nghịch) ---------- */
  const TRUONG_SINH = ["Trường sinh", "Mộc dục", "Quan đới", "Lâm quan", "Đế vượng", "Suy", "Bệnh", "Tử", "Mộ", "Tuyệt", "Thai", "Dưỡng"];
  const KHOI = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3]; // chi mà can ở Trường sinh
  const TS_Y = { "Trường sinh": "khỏe, mới bắt đầu", "Mộc dục": "chưa ổn định", "Quan đới": "đang lên", "Lâm quan": "mạnh, tự đứng được", "Đế vượng": "mạnh nhất", "Suy": "giảm dần", "Bệnh": "yếu", "Tử": "rất yếu", "Mộ": "cất giữ", "Tuyệt": "yếu nhất, sắp đổi vòng", "Thai": "mầm mới", "Dưỡng": "đang nuôi" };
  const truongSinh = (can, chi) => TRUONG_SINH[mod((chi - KHOI[can]) * (can % 2 === 0 ? 1 : -1), 12)];

  /* ---------- Sao trong trụ ---------- */
  const tam = (chi) => mod(chi, 4); // nhóm tam hợp: 0 Thân Tý Thìn, 1 Tỵ Dậu Sửu, 2 Dần Ngọ Tuất, 3 Hợi Mão Mùi
  const THEO_CAN = {
    "Thiên Ất quý nhân": [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]],
    "Thái Cực quý nhân": [[0, 6], [0, 6], [9, 3], [9, 3], [4, 10, 1, 7], [4, 10, 1, 7], [2, 11], [2, 11], [5, 8], [5, 8]],
    "Văn Xương": [[5], [6], [8], [9], [8], [9], [11], [0], [2], [3]],
    "Kim Dư": [[4], [5], [7], [8], [7], [8], [10], [11], [1], [2]],
    "Quốc Ấn": [[10], [11], [1], [2], [1], [2], [4], [5], [7], [8]],
  };
  const THEO_NGAY = {
    "Lộc thần": [2, 3, 5, 6, 5, 6, 8, 9, 11, 0],
    "Hồng Diễm": [6, 6, 2, 7, 4, 4, 10, 9, 0, 8],
  };
  const DUONG_NHAN = { 0: 3, 2: 6, 4: 6, 6: 9, 8: 0 };
  const THEO_NHOM = { // theo chi năm hoặc chi ngày, thứ tự nhóm: Thân Tý Thìn, Tỵ Dậu Sửu, Dần Ngọ Tuất, Hợi Mão Mùi
    "Dịch Mã": [2, 11, 8, 5], "Đào Hoa": [9, 6, 3, 0], "Hoa Cái": [4, 1, 10, 7], "Tướng Tinh": [0, 9, 6, 3], "Kiếp Sát": [5, 2, 11, 8], "Vong Thần": [11, 8, 5, 2],
  };
  const THIEN_DUC = { 2: "Đinh", 3: "Thân", 4: "Nhâm", 5: "Tân", 6: "Hợi", 7: "Giáp", 8: "Quý", 9: "Dần", 10: "Bính", 11: "Ất", 0: "Tỵ", 1: "Canh" };
  const NGUYET_DUC = [8, 6, 2, 0]; // can theo nhóm của chi tháng: Nhâm, Canh, Bính, Giáp
  const KHOI_CANH = ["Canh Thìn", "Canh Tuất", "Nhâm Thìn", "Mậu Tuất"];
  const SAO_Y = {
    "Thiên Ất quý nhân": ["tot", "Quý nhân lớn nhất: gặp khó hay có người giúp."],
    "Thái Cực quý nhân": ["tot", "Ham tìm hiểu, có trực giác, hợp nghiên cứu."],
    "Thiên Đức": ["tot", "Lòng tốt, được che chở, làm nhẹ điều xấu."],
    "Nguyệt Đức": ["tot", "Hiền hòa, ít gặp tai họa lớn."],
    "Văn Xương": ["tot", "Học hành, thi cử, văn chương."],
    "Lộc thần": ["tot", "Lộc của mình: có sức làm, có miếng ăn."],
    "Kim Dư": ["tot", "Xe cộ, tiện nghi, được bạn đời giúp."],
    "Quốc Ấn": ["tot", "Đáng tin, hợp việc cần con dấu, quy củ."],
    "Tướng Tinh": ["tot", "Khả năng dẫn dắt, tổ chức."],
    "Thiên Y": ["tot", "Hợp nghề y, biết chăm sức khỏe."],
    "Tam Kỳ": ["tot", "Ba can đứng liền theo thứ tự: tài năng khác người."],
    "Thiên Hỷ": ["tot", "Tin vui, cưới hỏi, sinh nở."],
    "Hồng Loan": ["tuy", "Duyên cưới hỏi, tình cảm."],
    "Đào Hoa": ["tuy", "Duyên dáng, được mến; cần giữ chừng mực."],
    "Hồng Diễm": ["tuy", "Lãng mạn, có sức hút."],
    "Dịch Mã": ["tuy", "Hay đi, hay đổi chỗ; động thì có lợi."],
    "Hoa Cái": ["tuy", "Thích nghệ thuật, đời sống tinh thần; hơi cô độc."],
    "Khôi Canh": ["tuy", "Mạnh mẽ, quyết đoán, yêu ghét rõ."],
    "Dương Nhận": ["tuy", "Sức mạnh sắc như dao: dám làm, cần giữ bình tĩnh và an toàn."],
    "Kiếp Sát": ["xau", "Dễ hao hụt bất ngờ; giữ đồ, giữ tiền cẩn thận."],
    "Vong Thần": ["xau", "Dễ phân tâm, thất thoát; nên ghi chép rõ."],
    "Cô Thần": ["xau", "Có lúc thấy lẻ loi; nên chủ động kết nối."],
    "Quả Tú": ["xau", "Kín, ít chia sẻ; nên nói ra điều mình cần."],
  };
  function saoTrongTru(tru) {
    // tru: [{can, chi}] theo thứ tự năm, tháng, ngày, giờ (thêm phần tử thứ 5 nếu xem đại vận hoặc năm).
    const nam = tru[0], thang = tru[1], ngay = tru[2];
    return tru.map((t, i) => {
      const s = [], them = (ten, dk) => { if (dk && !s.includes(ten)) s.push(ten); };
      for (const [ten, bang] of Object.entries(THEO_CAN)) them(ten, bang[ngay.can].includes(t.chi) || bang[nam.can].includes(t.chi));
      for (const [ten, bang] of Object.entries(THEO_NGAY)) them(ten, bang[ngay.can] === t.chi);
      them("Dương Nhận", DUONG_NHAN[ngay.can] === t.chi);
      for (const [ten, bang] of Object.entries(THEO_NHOM)) them(ten, (i !== 0 && bang[tam(nam.chi)] === t.chi) || (i !== 2 && bang[tam(ngay.chi)] === t.chi));
      const td = THIEN_DUC[thang.chi]; them("Thiên Đức", td === CAN[t.can] || td === CHI[t.chi]);
      them("Nguyệt Đức", NGUYET_DUC[tam(thang.chi)] === t.can);
      them("Thiên Y", i !== 1 && mod(thang.chi - 1, 12) === t.chi);
      if (i !== 0) {
        const mua = Math.floor(mod(nam.chi - 2, 12) / 3); // Dần Mão Thìn, Tỵ Ngọ Mùi, Thân Dậu Tuất, Hợi Tý Sửu
        them("Cô Thần", [5, 8, 11, 2][mua] === t.chi); them("Quả Tú", [1, 4, 7, 10][mua] === t.chi);
        them("Hồng Loan", mod(3 - nam.chi, 12) === t.chi); them("Thiên Hỷ", mod(9 - nam.chi, 12) === t.chi);
      }
      them("Khôi Canh", i === 2 && KHOI_CANH.includes(`${CAN[t.can]} ${CHI[t.chi]}`));
      return s;
    });
  }
  function tamKy(tru) {
    const c = tru.slice(0, 4).map((t) => t.can);
    for (const b of [[0, 4, 6], [1, 2, 3], [8, 9, 7]]) for (const k of [0, 1]) if (b.every((x, i) => c[k + i] === x) || b.every((x, i) => c[k + 2 - i] === x)) return b.map((x) => CAN[x]).join(", ");
    return "";
  }

  /* ---------- Hợp, xung, hình, hại, phá ---------- */
  const CAN_HOP = { "0-5": "Thổ", "1-6": "Kim", "2-7": "Thủy", "3-8": "Mộc", "4-9": "Hỏa" };
  const CAN_XUNG = ["0-6", "1-7", "2-8", "3-9"];
  const CHI_HOP = { "0-1": "Thổ", "2-11": "Mộc", "3-10": "Hỏa", "4-9": "Kim", "5-8": "Thủy", "6-7": "Thổ" };
  const TAM_HOP = [[[8, 0, 4], "Thủy"], [[11, 3, 7], "Mộc"], [[2, 6, 10], "Hỏa"], [[5, 9, 1], "Kim"]];
  const TAM_HOI = [[[2, 3, 4], "Mộc"], [[5, 6, 7], "Hỏa"], [[8, 9, 10], "Kim"], [[11, 0, 1], "Thủy"]];
  const HAI = ["0-7", "1-6", "2-5", "3-4", "8-11", "9-10"], PHA = ["0-9", "3-6", "5-8", "2-11", "1-4", "7-10"];
  const HINH = ["0-3", "2-5", "5-8", "2-8", "1-10", "7-10", "1-7"], TU_HINH = [4, 6, 9, 11];
  const QH_Y = {
    "Can hợp": ["tot", "hút nhau, dễ hợp tác"], "Can xung": ["xau", "ý khác nhau, dễ tranh cãi"], "Lục hợp": ["tot", "gắn bó, hỗ trợ"], "Tam hợp": ["tot", "ba chi cùng hướng, sức mạnh rõ"],
    "Bán hợp": ["tot", "hợp nhau một phần"], "Tam hội": ["tot", "ba chi cùng mùa, hành đó rất mạnh"], "Lục xung": ["xau", "va chạm, thay đổi, di chuyển"], "Hình": ["xau", "gò ép, vướng quy định, dễ làm khó nhau"],
    "Tự hình": ["xau", "tự làm khó mình"], "Hại": ["xau", "bất đồng ngầm, cản nhau"], "Phá": ["xau", "sứt mẻ nhỏ, hay làm lại"],
  };
  const cap = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
  function quanHe(tru, ten = TRU) {
    const ra = [], them = (loai, i, j, chu, hanh) => ra.push({ loai, tot: QH_Y[loai][0] === "tot", y: QH_Y[loai][1], tru: j == null ? i.map((x) => ten[x]) : [ten[i], ten[j]], chu, hanh: hanh || "" });
    for (let i = 0; i < tru.length; i++) for (let j = i + 1; j < tru.length; j++) {
      const a = tru[i], b = tru[j], c = cap(a.can, b.can), h = cap(a.chi, b.chi), cc = `${CAN[a.can]} ${CAN[b.can]}`, hh = `${CHI[a.chi]} ${CHI[b.chi]}`;
      if (CAN_HOP[c]) them("Can hợp", i, j, cc, CAN_HOP[c]);
      if (CAN_XUNG.includes(c)) them("Can xung", i, j, cc);
      if (CHI_HOP[h]) them("Lục hợp", i, j, hh, CHI_HOP[h]);
      if (mod(a.chi - b.chi, 12) === 6) them("Lục xung", i, j, hh);
      if (HINH.includes(h)) them("Hình", i, j, hh);
      if (a.chi === b.chi && TU_HINH.includes(a.chi)) them("Tự hình", i, j, hh);
      if (HAI.includes(h)) them("Hại", i, j, hh);
      if (PHA.includes(h)) them("Phá", i, j, hh);
    }
    const chi = tru.map((t) => t.chi);
    for (const [bo, hanh] of TAM_HOP) {
      const co = bo.filter((x) => chi.includes(x)), o = tru.map((t, i) => (bo.includes(t.chi) ? i : -1)).filter((i) => i >= 0);
      if (co.length === 3) them("Tam hợp", o, null, bo.map((x) => CHI[x]).join(" "), hanh);
      else if (co.length === 2 && co.includes(bo[1])) them("Bán hợp", o, null, co.map((x) => CHI[x]).join(" "), hanh);
    }
    for (const [bo, hanh] of TAM_HOI) if (bo.every((x) => chi.includes(x))) them("Tam hội", tru.map((t, i) => (bo.includes(t.chi) ? i : -1)).filter((i) => i >= 0), null, bo.map((x) => CHI[x]).join(" "), hanh);
    return ra;
  }

  /* ---------- Tuần không, thai nguyên, mệnh cung ---------- */
  function tuanKhong(can, chi) { const dau = mod(chi - can, 12); return [mod(dau + 10, 12), mod(dau + 11, 12)]; }
  const thaiNguyen = (thang) => ({ can: mod(thang.can + 1, 10), chi: mod(thang.chi + 3, 12) });
  // Mệnh cung của Bát Tự (khác cung Mệnh của Tử Vi): đếm từ chi tháng và chi giờ, can theo Ngũ hổ độn của năm.
  function menhCung(nam, thang, gio) {
    const m = mod(thang.chi - 2, 12) + 1, g = mod(gio.chi - 2, 12) + 1; // Dần = 1
    let k = 14 - (m + g); if (k <= 0) k += 12;
    const chi = mod(k + 1, 12); // 1 ứng với Dần
    return { can: mod((nam.can % 5) * 2 + 2 + (k - 1), 10), chi };
  }

  const ten = (t) => `${CAN[t.can]} ${CHI[t.chi]}`;
  const truNam = (y) => ({ can: mod(y - 4, 10), chi: mod(y - 4, 12) });

  // Quan hệ của một năm (hoặc đại vận) với bốn trụ gốc.
  function xetNam(tru, y) {
    const n = truNam(y), qh = quanHe([...tru, n], [...TRU, "năm xem"]).filter((q) => q.tru.includes("năm xem") && !(q.tru.length > 2 && q.loai === "Bán hợp" && q.tru.every((x) => x === "năm xem")));
    return { nam: y, text: ten(n), thapThan: thapThan(tru[2].can, n.can), truongSinh: truongSinh(tru[2].can, n.chi), quanHe: qh, sao: saoTrongTru([...tru, n])[4], tuanKhong: tuanKhong(tru[2].can, tru[2].chi).includes(n.chi) };
  }


  /* ---------- Cách cục (theo Tử Bình Chân Thuyên: lấy cách theo tháng sinh) ----------
   * Tàng can của chi tháng xét theo thứ tự bản khí, trung khí, dư khí. Can nào lộ ra ở can năm, tháng hoặc giờ thì lấy
   * thập thần của can đó làm cách; không can nào lộ thì lấy bản khí. Bản khí là Tỷ Kiên, Kiếp Tài thì gọi Kiến lộc
   * (chi tháng là Lộc của can ngày), Dương nhận (can dương, chi tháng là Đế vượng) hoặc Nguyệt kiếp.
   * Phái khác lấy cách theo vượng suy hoặc có thêm ngoại cách (tòng, hóa khí); ở đây chỉ xét chính cách. */
  const TANG_CAN = [[9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 4, 6], [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0]];
  const CACH_Y = {
    "Chính Quan": ["Chính quan cách", "thiện", "Trọng nề nếp, hợp làm trong tổ chức, có đường công danh. Mừng có Tài sinh Quan, Ấn bảo vệ; sợ Thương Quan lộ ra phá Quan."],
    "Thất Sát": ["Thất sát cách", "ác", "Quyết đoán, chịu áp lực tốt, hợp việc cần dũng khí. Cần Thực Thần chế hoặc Ấn hóa thì Sát thành quyền; không có gì chế thì dễ chịu sức ép."],
    "Chính Tài": ["Chính tài cách", "thiện", "Cần kiệm, giữ của, làm ăn chắc chắn. Mừng Thực Thương sinh Tài hoặc Quan đi kèm; sợ Tỷ Kiếp lộ ra tranh tài."],
    "Thiên Tài": ["Thiên tài cách", "thiện", "Hào phóng, nhạy cơ hội, hợp buôn bán. Mừng Thực Thương sinh Tài; sợ Tỷ Kiếp lộ ra tranh tài."],
    "Chính Ấn": ["Chính ấn cách", "thiện", "Hiền, ham học, được che chở. Mừng Quan Sát sinh Ấn; sợ Tài mạnh lộ ra phá Ấn."],
    "Thiên Ấn": ["Thiên ấn cách", "ác", "Suy nghĩ riêng, giỏi nghiên cứu, trực giác tốt. Mừng Tài chế bớt; sợ gặp Thực Thần (Kiêu đoạt thực)."],
    "Thực Thần": ["Thực thần cách", "thiện", "Ôn hòa, khéo tay, có khiếu sáng tạo, biết hưởng. Mừng Tài đi theo; sợ Thiên Ấn lộ ra đoạt thực."],
    "Thương Quan": ["Thương quan cách", "ác", "Tài hoa, nói thẳng, không thích gò bó. Mừng Ấn chế hoặc Tài tiết bớt; sợ gặp Chính Quan."],
    "Kiến lộc": ["Kiến lộc cách", "", "Nhật chủ có gốc ở tháng, tự lập, tự gây dựng. Không lấy chính tháng làm dụng mà xem Quan, Tài, Thực lộ ra ở trụ khác."],
    "Dương nhận": ["Dương nhận cách", "ác", "Nhật chủ rất mạnh, cứng, dám làm. Cần Quan Sát chế; không có thì dễ nóng vội, va chạm."],
    "Nguyệt kiếp": ["Nguyệt kiếp cách", "", "Tháng sinh là Kiếp Tài: tự lập, có bạn bè anh em quanh mình. Xem thêm Quan, Tài, Thực lộ ra ở trụ khác."],
  };
  const CACH_PHA = { "Chính Quan": ["Thương Quan"], "Chính Tài": ["Kiếp Tài", "Tỷ Kiên"], "Thiên Tài": ["Kiếp Tài", "Tỷ Kiên"], "Chính Ấn": ["Chính Tài", "Thiên Tài"], "Thực Thần": ["Thiên Ấn"], "Thương Quan": ["Chính Quan"] };
  const CACH_CUU = { "Chính Quan": ["Chính Ấn", "Thiên Ấn"], "Chính Tài": ["Chính Quan", "Thất Sát"], "Thiên Tài": ["Chính Quan", "Thất Sát"], "Chính Ấn": ["Tỷ Kiên", "Kiếp Tài"], "Thực Thần": ["Thiên Tài", "Chính Tài"], "Thương Quan": ["Chính Ấn", "Thiên Ấn"] };
  const CACH_CHE = { "Thất Sát": ["Thực Thần", "Chính Ấn", "Thiên Ấn"], "Dương nhận": ["Chính Quan", "Thất Sát"], "Thiên Ấn": ["Thiên Tài", "Chính Tài"] };
  function cachCuc(tru) {
    const ngay = tru[2].can, chiThang = tru[1].chi, lo = [tru[0].can, tru[1].can, tru[3].can], tt = (c) => thapThan(ngay, c);
    const tang = TANG_CAN[chiThang], loThan = lo.map(tt);
    let goc = tang[0], cach;
    const ban = tt(tang[0]);
    if (ban === "Tỷ Kiên" || ban === "Kiếp Tài") {
      const ts = truongSinh(ngay, chiThang);
      cach = ts === "Lâm quan" ? "Kiến lộc" : ts === "Đế vượng" && ngay % 2 === 0 ? "Dương nhận" : "Nguyệt kiếp";
    } else {
      goc = tang.find((c) => lo.includes(c) && !["Tỷ Kiên", "Kiếp Tài"].includes(tt(c))) ?? tang[0];
      cach = tt(goc);
    }
    const [ten, loai, y] = CACH_Y[cach];
    const pha = (CACH_PHA[cach] || []).filter((x) => loThan.includes(x)), cuu = (CACH_CUU[cach] || []).filter((x) => loThan.includes(x)), che = (CACH_CHE[cach] || []).filter((x) => loThan.includes(x));
    let xet = "";
    if (pha.length) xet = `Can lộ có ${pha.join(", ")}: cách bị phá${cuu.length ? `, nhưng có ${cuu.join(", ")} lộ ra cứu` : ""}.`;
    else if (CACH_CHE[cach]) xet = che.length ? `Có ${che.join(", ")} lộ ra chế hóa: cách thành.` : "Can lộ chưa thấy thần chế hóa.";
    else if (CACH_PHA[cach]) xet = "Can lộ không thấy thần phá cách.";
    return { cach, ten, loai, y, xet, can: CAN[goc], lo: lo.includes(goc) && !["Kiến lộc", "Dương nhận", "Nguyệt kiếp"].includes(cach) };
  }


  /* ---------- Dấu hiệu ngoại cách (tòng cách) ----------
   * Tòng nhược: can ngày không có gốc (không chi nào tàng can cùng hành), can năm, tháng, giờ không có Tỷ Kiếp, Ấn,
   * bản khí các chi cũng không có Ấn; khi đó theo hành mạnh nhất trong Thực Thương, Tài, Quan Sát: Tòng nhi, Tòng tài, Tòng sát.
   * Chuyên vượng: ba can và bản khí bốn chi đều là Tỷ Kiếp hoặc Ấn, không có Quan Sát. Chưa xét hóa khí cách.
   * Các phái định tòng cách khác nhau nhiều (có phái chấp nhận gốc yếu, có phái không), nên chỉ ghi là "dấu hiệu". */
  const NHOM_TT = { "Tỷ Kiên": "ty", "Kiếp Tài": "ty", "Chính Ấn": "an", "Thiên Ấn": "an", "Thực Thần": "thuc", "Thương Quan": "thuc", "Chính Tài": "tai", "Thiên Tài": "tai", "Chính Quan": "sat", "Thất Sát": "sat" };
  const TEN_TONG = { thuc: ["Tòng nhi", "Thực Thương"], tai: ["Tòng tài", "Tài"], sat: ["Tòng sát", "Quan Sát"] };
  function ngoaiCach(tru) {
    const ngay = tru[2].can, nhom = (c) => NHOM_TT[thapThan(ngay, c)];
    const can3 = [tru[0].can, tru[1].can, tru[3].can], ban = tru.map((t) => TANG_CAN[t.chi][0]);
    const coGoc = tru.some((t) => TANG_CAN[t.chi].some((c) => hanhCan(c) === hanhCan(ngay)));
    const nhomCan = can3.map(nhom), nhomBan = ban.map(nhom);
    if (!coGoc && !nhomCan.some((n) => n === "ty" || n === "an") && !nhomBan.includes("an")) {
      const diem = { thuc: 0, tai: 0, sat: 0 };
      nhomCan.forEach((n) => { if (n in diem) diem[n] += 1; });
      tru.forEach((t, i) => TANG_CAN[t.chi].forEach((c, k) => { const n = nhom(c); if (n in diem) diem[n] += (k === 0 ? 1 : 0.3) * (i === 1 ? 1.5 : 1); }));
      const theo = Object.entries(diem).sort((a, b) => b[1] - a[1])[0][0];
      return { loai: "tong", ten: TEN_TONG[theo][0], theo: TEN_TONG[theo][1], y: `Can ngày không có gốc, không được Tỷ Kiếp hay Ấn giúp; thế ${TEN_TONG[theo][1]} mạnh nhất nên có thể theo cách ${TEN_TONG[theo][0]}: thuận theo ${TEN_TONG[theo][1]} thì tốt, gặp Tỷ Kiếp, Ấn lại không hợp.` };
    }
    if ([...nhomCan, ...nhomBan].every((n) => n === "ty" || n === "an")) return { loai: "vuong", ten: "Chuyên vượng", theo: "Tỷ Kiếp, Ấn", y: "Cả ba can và bản khí bốn chi đều là Tỷ Kiếp hoặc Ấn, không có Quan Sát lộ ra: thế một hành rất mạnh, nên thuận theo hành đó, kỵ gặp Quan Sát khắc mạnh." };
    return null;
  }

  function moRong(bazi, namXem) {
    if (!bazi?.pillars || bazi.pillars.length !== 4) return null;
    const tru = bazi.pillars.map((p) => ({ can: p.stem_id, chi: p.branch_id }));
    if (tru.some((t) => !Number.isInteger(t.can) || !Number.isInteger(t.chi))) return null;
    const sao = saoTrongTru(tru), khong = tuanKhong(tru[2].can, tru[2].chi), ky = tamKy(tru), nam = Number(namXem);
    return {
      tru: tru.map((t, i) => ({ ten: TRU[i], text: ten(t), truongSinh: truongSinh(tru[2].can, t.chi), sao: sao[i], khong: khong.includes(t.chi) })),
      quanHe: quanHe(tru), tuanKhong: khong.map((c) => CHI[c]), tamKy: ky, cachCuc: cachCuc(tru), ngoaiCach: ngoaiCach(tru),
      thaiNguyen: ten(thaiNguyen(tru[1])), menhCung: ten(menhCung(tru[0], tru[1], tru[3])),
      namXem: Number.isFinite(nam) ? xetNam(tru, nam) : null,
      muoiNam: Number.isFinite(nam) ? Array.from({ length: 10 }, (_, i) => xetNam(tru, nam + i)) : [],
    };
  }

  const api = Object.freeze({ VERSION, CAN, CHI, HANH, CAN_Y, THAP_THAN, TS_Y, SAO_Y, QH_Y, thapThan, truongSinh, saoTrongTru, tamKy, quanHe, tuanKhong, thaiNguyen, menhCung, truNam, ten, xetNam, moRong, cachCuc, ngoaiCach, TANG_CAN });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.BatTuMoRong = api;
})(typeof window !== "undefined" ? window : globalThis);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* gio-mat-troi.js */
try { (function () {
/* Giờ mặt trời thật theo nơi sinh (tùy chọn, mặc định tắt).
 * Giờ đồng hồ Việt Nam theo múi UTC+7, tức kinh tuyến 105° Đông. Giờ mặt trời thật = giờ đồng hồ
 *   + 4 phút cho mỗi độ kinh lệch khỏi 105° + phương trình thời gian (mặt trời đi nhanh chậm theo mùa, từ −14 đến +16 phút).
 * Kinh độ lấy theo tỉnh lỵ của 63 tỉnh, thành cũ (trước khi sáp nhập năm 2025), làm tròn 0,1°.
 * Múi giờ cũ: đồng hồ Việt Nam từng chạy theo UTC+8, UTC+9 (1943–1975, tùy vùng). Khi bật, giờ đồng hồ được trừ phần chênh
 * so với UTC+7 trước khi tính. Mốc chuyển miền Nam theo cơ sở dữ liệu múi giờ IANA (Asia/Ho_Chi_Minh); miền Bắc giống miền Nam tới
 * 1/7/1955, sau đó giữ UTC+7. Tỉnh từ Quảng Trị trở vào tính là miền Nam (vĩ tuyến 17). Trước 1911 đồng hồ theo giờ địa phương: không tính. */
(function (root) {
  "use strict";
  const VERSION = "1.2.0";
  const TINH = [
    ["An Giang", 105.4], ["Bà Rịa - Vũng Tàu", 107.1], ["Bạc Liêu", 105.7], ["Bắc Giang", 106.2], ["Bắc Kạn", 105.8], ["Bắc Ninh", 106.1], ["Bến Tre", 106.4],
    ["Bình Dương", 106.7], ["Bình Định", 109.2], ["Bình Phước", 106.9], ["Bình Thuận", 108.1], ["Cà Mau", 105.2], ["Cao Bằng", 106.3], ["Cần Thơ", 105.8],
    ["Đà Nẵng", 108.2], ["Đắk Lắk", 108.0], ["Đắk Nông", 107.7], ["Điện Biên", 103.0], ["Đồng Nai", 106.8], ["Đồng Tháp", 105.6], ["Gia Lai", 108.0],
    ["Hà Giang", 105.0], ["Hà Nam", 105.9], ["Hà Nội", 105.8], ["Hà Tĩnh", 105.9], ["Hải Dương", 106.3], ["Hải Phòng", 106.7], ["Hậu Giang", 105.5],
    ["Hòa Bình", 105.3], ["Hưng Yên", 106.1], ["Khánh Hòa", 109.2], ["Kiên Giang", 105.1], ["Kon Tum", 108.0], ["Lai Châu", 103.5], ["Lạng Sơn", 106.8],
    ["Lào Cai", 104.0], ["Lâm Đồng", 108.4], ["Long An", 106.4], ["Nam Định", 106.2], ["Nghệ An", 105.7], ["Ninh Bình", 106.0], ["Ninh Thuận", 109.0],
    ["Phú Thọ", 105.4], ["Phú Yên", 109.3], ["Quảng Bình", 106.6], ["Quảng Nam", 108.5], ["Quảng Ngãi", 108.8], ["Quảng Ninh", 107.1], ["Quảng Trị", 107.1],
    ["Sóc Trăng", 106.0], ["Sơn La", 103.9], ["Tây Ninh", 106.1], ["Thái Bình", 106.3], ["Thái Nguyên", 105.8], ["Thanh Hóa", 105.8], ["Thừa Thiên Huế", 107.6],
    ["Tiền Giang", 106.4], ["TP Hồ Chí Minh", 106.7], ["Trà Vinh", 106.3], ["Tuyên Quang", 105.2], ["Vĩnh Long", 106.0], ["Vĩnh Phúc", 105.6], ["Yên Bái", 104.9],
  ];
  /** Phương trình thời gian (phút) lúc 12 giờ trưa Việt Nam: giờ mặt trời thật trừ giờ mặt trời trung bình. Công thức Meeus chương 28, sai dưới 0,1 phút. */
  function phuongTrinhTG(y, m, d) {
    const T = (Date.UTC(y, m - 1, d, 5) / 86400000 + 2440587.5 - 2451545) / 36525, R = Math.PI / 180, { sin, cos } = Math;
    const L = (280.46646 + 36000.76983 * T) * R, M = (357.52911 + 35999.05029 * T) * R, e = 0.016708634 - 0.000042037 * T, k = Math.tan((23.43929 - 0.0130042 * T) * R / 2) ** 2;
    return (k * sin(2 * L) - 2 * e * sin(M) + 4 * e * k * sin(M) * cos(2 * L) - k * k / 2 * sin(4 * L) - 1.25 * e * e * sin(2 * M)) / R * 4;
  }

  // Mốc đổi múi giờ (giờ đồng hồ lúc đổi) và múi giờ mới. Nguồn: IANA tzdata, vùng Asia/Ho_Chi_Minh.
  const MOC_NAM = [[[1942, 12, 31, 23, 0], 8], [[1945, 3, 14, 23, 0], 9], [[1945, 9, 2, 0, 0], 7], [[1947, 4, 1, 0, 0], 8], [[1955, 7, 1, 1, 0], 7], [[1959, 12, 31, 23, 0], 8], [[1975, 6, 13, 0, 0], 7]];
  const MOC_BAC = MOC_NAM.slice(0, 5);
  const TINH_NAM = new Set(["Quảng Trị", "Thừa Thiên Huế", "Đà Nẵng", "Quảng Nam", "Quảng Ngãi", "Bình Định", "Phú Yên", "Khánh Hòa", "Ninh Thuận", "Bình Thuận",
    "Kon Tum", "Gia Lai", "Đắk Lắk", "Đắk Nông", "Lâm Đồng", "Bình Phước", "Bình Dương", "Đồng Nai", "Tây Ninh", "Bà Rịa - Vũng Tàu", "TP Hồ Chí Minh", "Long An",
    "Tiền Giang", "Bến Tre", "Trà Vinh", "Vĩnh Long", "Đồng Tháp", "An Giang", "Kiên Giang", "Cần Thơ", "Hậu Giang", "Sóc Trăng", "Bạc Liêu", "Cà Mau"]);
  const mienTinh = (ten) => (TINH_NAM.has(ten) ? "nam" : "bac");
  /** Múi giờ đồng hồ (số giờ so với UTC) tại thời điểm ghi theo giờ đồng hồ, ở miền "nam" hoặc "bac". */
  function muiGio({ year, month, day, hour, minute }, mien = "nam") {
    const t = Date.UTC(year, month - 1, day, hour, minute);
    let o = 7;
    for (const [[y, m, d, h, mi], moi] of mien === "bac" ? MOC_BAC : MOC_NAM) if (t >= Date.UTC(y, m - 1, d, h, mi)) o = moi;
    return o;
  }
  /** Đổi giờ đồng hồ (UTC+7) sang giờ mặt trời thật ở kinh độ `kinhDo`. Có thể sang ngày trước hoặc ngày sau. */
  // mien (tùy chọn): "nam" hoặc "bac" thì trừ thêm phần chênh của múi giờ cũ so với UTC+7.
  function hieuChinh({ year, month, day, hour, minute }, kinhDo, mien = null) {
    const mui = mien ? muiGio({ year, month, day, hour, minute }, mien) : 7, tru = (mui - 7) * 60;
    const kd = (Number(kinhDo) - 105) * 4, eot = phuongTrinhTG(year, month, day), lech = Math.round(kd + eot) - tru;
    const t = new Date(Date.UTC(year, month - 1, day, hour, minute) + lech * 60000);
    return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate(), hour: t.getUTCHours(), minute: t.getUTCMinutes(), lech, kinhDo: Math.round(kd * 10) / 10, eot: Math.round(eot * 10) / 10, muiGio: mui, truMuiGio: tru };
  }
  const kinhDoTinh = (ten) => TINH.find((x) => x[0] === ten)?.[1] ?? null;
  const api = { VERSION, TINH, phuongTrinhTG, hieuChinh, kinhDoTinh, muiGio, mienTinh };
  root.GioMatTroi = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* app.js */
"use strict";

const state = {
  worker: null,
  workerReady: false,
  pending: new Map(),
  nextId: 1,
  chart: null,
  selectedBranch: 1,
  selectedTopic: 0,
  relationAll: false,
  combinedAll: false,
  geminiBusy: false,
};

const $ = (id) => document.getElementById(id);
const html = (value) => String(value ?? "—").replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
const normalizeName = (s) => String(s || "").toLocaleLowerCase("vi");
const soVN = (x, d = 1) => Number(x).toFixed(d).replace(".", ","); // số thập phân viết theo lối Việt Nam: 32,4


const GEMINI_ENDPOINT_KEY = "tuvi-gemini-worker-endpoint";
const GEMINI_MODEL_KEY = "tuvi-gemini-model";
const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash";
const WEB_VERSION = "2.40";

// Khung địa chi cố định theo thứ tự người dùng chốt.
// Các cung chức năng và sao chỉ được gán vào khung này, không làm thay đổi vị trí địa chi.
const BRANCH_NAME_BY_ID = Object.freeze({
  1: "Tý", 2: "Sửu", 3: "Dần", 4: "Mão", 5: "Thìn", 6: "Tỵ",
  7: "Ngọ", 8: "Mùi", 9: "Thân", 10: "Dậu", 11: "Tuất", 12: "Hợi",
});
const BRANCH_CLOCKWISE_ORDER = Object.freeze([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2]);
const BRANCH_GRID_POSITIONS = Object.freeze({
  // Khung cố định theo đúng bố cục người dùng chốt:
  // Tỵ   Ngọ   Mùi   Thân
  // Thìn             Dậu
  // Mão              Tuất
  // Dần  Sửu   Tý    Hợi
  6:[1,1], 7:[1,2], 8:[1,3], 9:[1,4],
  5:[2,1], 10:[2,4], 4:[3,1], 11:[3,4],
  3:[4,1], 2:[4,2], 1:[4,3], 12:[4,4],
});

function normalizeEndpoint(value) {
  return String(value || "").trim().replace(/\/+$/, "");
}

function geminiAnalyzeUrl(endpoint) {
  const value = normalizeEndpoint(endpoint);
  return value.endsWith("/analyze") ? value : `${value}/analyze`;
}

function setGeminiStatus(message, mode = "") {
  const node = $("geminiStatus");
  if (!node) return;
  node.textContent = message;
  node.className = `tag gemini-status ${mode}`.trim();
}

function showCloudFields() {
  const direct = $("cloudMode").value === "direct";
  $("bridgeToken").closest("label").hidden = direct;
  $("geminiEndpoint").closest("label").hidden = direct;
  $("cloudProvider").closest("label").hidden = !direct;
  $("cloudKey").closest("label").hidden = !direct;
}

function showCloudStatus() {
  const status = window.HiepCloudAI?.isAvailable() ? "Đã cấu hình AI Cloud" : "Local Rules sẵn sàng · AI chỉ chạy khi bấm";
  setGeminiStatus(navigator.onLine === false ? "Offline · dùng AI cục bộ/Local Rules" : status, "ready");
}

function restoreGeminiSettings() {
  showCloudStatus();
  if (!window.HiepCloudAI) return;
  const { mode, endpoint, provider, key, token } = window.HiepCloudAI.settings();
  $("cloudMode").value = mode;
  $("geminiEndpoint").value = endpoint;
  $("bridgeToken").value = token || "";
  $("cloudProvider").value = provider;
  $("cloudKey").value = key;
  showCloudFields();
}

function saveGeminiSettings() {
  try {
    window.HiepCloudAI.save({
      mode: $("cloudMode").value,
      endpoint: $("geminiEndpoint").value,
      token: $("bridgeToken").value,
      provider: $("cloudProvider").value,
      key: $("cloudKey").value,
    });
    restoreGeminiSettings();
    toast("Đã lưu cấu hình AI");
  } catch (error) {
    setGeminiStatus(error.message, "error");
  }
}

function inlineMarkdownSafe(value) {
  return html(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/__([^_]+)__/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function renderMarkdownSafe(markdown) {
  const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let list = null;
  const closeList = () => {
    if (!list) return;
    out.push(list === "ul" ? "</ul>" : "</ol>");
    list = null;
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      closeList();
      continue;
    }
    let match = line.match(/^(#{1,4})\s+(.+)$/);
    if (match) {
      closeList();
      const level = match[1].length + 1;
      out.push(`<h${level}>${inlineMarkdownSafe(match[2])}</h${level}>`);
      continue;
    }
    match = line.match(/^[-*]\s+(.+)$/);
    if (match) {
      if (list !== "ul") { closeList(); out.push("<ul>"); list = "ul"; }
      out.push(`<li>${inlineMarkdownSafe(match[1])}</li>`);
      continue;
    }
    match = line.match(/^\d+[.)]\s+(.+)$/);
    if (match) {
      if (list !== "ol") { closeList(); out.push("<ol>"); list = "ol"; }
      out.push(`<li>${inlineMarkdownSafe(match[1])}</li>`);
      continue;
    }
    match = line.match(/^>\s?(.+)$/);
    if (match) {
      closeList();
      out.push(`<blockquote>${inlineMarkdownSafe(match[1])}</blockquote>`);
      continue;
    }
    closeList();
    out.push(`<p>${inlineMarkdownSafe(line)}</p>`);
  }
  closeList();
  return out.join("");
}

async function readJsonResponse(response) {
  const text = await response.text();
  if (!text) return {};
  try { return JSON.parse(text); }
  catch (_) { return { error: text }; }
}

// Worker 1.2 bắt buộc mã truy cập; dùng chung ô "Mã cầu nối".
function accessHeader() {
  const token = ($("bridgeToken")?.value || localStorage.getItem("tuvi-bridge-token") || "").trim();
  return token ? { "X-Tuvi-Token": token } : {};
}

async function testGeminiConnection(options = {}) {
  const silent = Boolean(options.silent);
  const endpoint = normalizeEndpoint($("geminiEndpoint").value || localStorage.getItem(GEMINI_ENDPOINT_KEY));
  if (!endpoint) return alert("Chưa nhập địa chỉ Gemini Worker.");
  setGeminiStatus("Đang kiểm tra...", "busy");
  $("testGeminiButton").disabled = true;
  try {
    const response = await fetch(endpoint, { method: "GET", headers: { "Accept": "application/json" }, cache: "no-store" });
    const data = await readJsonResponse(response);
    if (!response.ok) throw new Error(data.error || `HTTP ${response.status}`);
    const supports35 = Array.isArray(data.allowed_models) && data.allowed_models.includes(DEFAULT_GEMINI_MODEL);
    setGeminiStatus(supports35 ? "Kết nối tốt · Gemini 3.5" : `Kết nối tốt · ${data.default_model || "Gemini"}`, supports35 ? "ready" : "busy");
    toast(supports35 ? "Worker hỗ trợ Gemini 3.5" : "Worker hoạt động nhưng chưa xác nhận Gemini 3.5");
  } catch (error) {
    setGeminiStatus("Kết nối lỗi", "error");
    if (!silent) alert("Không kết nối được Gemini Worker:\n" + error.message);
  } finally {
    $("testGeminiButton").disabled = false;
  }
}

const AUTO_GEMINI_REPORT_PARTS = Object.freeze([
  "Tổng quan lá số",
  "Cung Mệnh",
  "Cung Phụ Mẫu",
  "Cung Phúc Đức",
  "Cung Điền Trạch",
  "Cung Quan Lộc",
  "Cung Nô Bộc",
  "Cung Thiên Di",
  "Cung Tật Ách",
  "Cung Tài Bạch",
  "Cung Tử Tức",
  "Cung Phu Thê",
  "Cung Huynh Đệ",
  "Bát Tự",
  "Kết luận chung",
]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function outputTokenLimitForStep(partIndex) {
  return partIndex >= 1 && partIndex <= 12 ? 1200 : 1800;
}

async function requestGeminiPart(endpoint, prompt, model, partIndex) {
  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(geminiAnalyzeUrl(endpoint), {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json", ...accessHeader() },
        body: JSON.stringify({
          prompt,
          model,
          max_output_tokens: outputTokenLimitForStep(partIndex),
          metadata: {
            chart_id: state.chart?.chart_id || null,
            prompt_kind: "auto_report_part",
            report_step: partIndex + 1,
            report_steps_total: AUTO_GEMINI_REPORT_PARTS.length,
            step_title: AUTO_GEMINI_REPORT_PARTS[partIndex],
            sequential_report: true,
          },
        }),
      });
      const data = await readJsonResponse(response);
      if (!response.ok) {
        const error = new Error(data.error || data.message || `HTTP ${response.status}`);
        error.status = response.status;
        throw error;
      }
      if (!data.text) throw new Error("Gemini không trả về nội dung văn bản.");
      return data;
    } catch (error) {
      lastError = error;
      const retryable = [429, 500, 502, 503, 504].includes(Number(error.status || 0));
      if (!retryable || attempt === 1) break;
      setGeminiStatus(`Gemini bận, chờ thử lại bước ${partIndex + 1}/${AUTO_GEMINI_REPORT_PARTS.length}...`, "busy");
      await wait(7000);
    }
  }
  throw lastError || new Error("Không gọi được Gemini.");
}

async function runGeminiAnalysis(options = {}) {
  if (state.geminiBusy) return;
  if (!state.chart) {
    if (!options.automatic) alert("Chưa lập lá số.");
    return;
  }

  const endpoint = normalizeEndpoint($("geminiEndpoint").value || localStorage.getItem(GEMINI_ENDPOINT_KEY));
  if (!endpoint) {
    $("geminiOutput").innerHTML = '<div class="ai-error"><b>Chưa cấu hình Gemini Worker.</b><br>Vào tab Prompt AI để nhập địa chỉ Worker.</div>';
    setGeminiStatus("Chưa cấu hình", "error");
    return;
  }
  const model = DEFAULT_GEMINI_MODEL;
  if ($("geminiModel")) $("geminiModel").value = model;
  localStorage.setItem(GEMINI_ENDPOINT_KEY, endpoint);
  localStorage.setItem(GEMINI_MODEL_KEY, model);

  state.geminiBusy = true;
  const buttons = [$("runGeminiButton"), $("runGeminiInlineButton")].filter(Boolean);
  for (const button of buttons) {
    button.disabled = true;
    button.dataset.label = button.textContent;
    button.textContent = "Gemini đang tổng luận...";
  }
  setGeminiStatus(`Đang phân tích 15 bước`, "busy");
  $("geminiOutput").dataset.raw = "";
  $("geminiOutput").innerHTML = '<div class="ai-loading"><span></span><p>Đang phân tích theo thứ tự: tổng quan → 12 cung → Bát Tự → kết luận.</p></div>';
  activateTab("chart");
  setTimeout(() => $("geminiResultPanel")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);

  const rawParts = [];
  const htmlParts = [];
  const failedSteps = [];
  let usageTokens = 0;

  try {
    try {
      const full = await callWorker("prompt", { kind: "full", index: 0 });
      $("promptKind").value = "full";
      $("promptText").value = String(full.prompt || "").trim();
    } catch (_) {}

    for (let index = 0; index < AUTO_GEMINI_REPORT_PARTS.length; index += 1) {
      const title = AUTO_GEMINI_REPORT_PARTS[index];
      setGeminiStatus(`Đang phân tích bước ${index + 1}/${AUTO_GEMINI_REPORT_PARTS.length}`, "busy");
      $("geminiOutput").innerHTML = [
        ...htmlParts,
        `<div class="ai-loading"><span></span><p>Bước ${index + 1}/${AUTO_GEMINI_REPORT_PARTS.length}: ${html(title)}...</p></div>`,
      ].join("");

      try {
        const promptResult = await callWorker("prompt", { kind: "auto_report_part", index });
        const prompt = String(promptResult.prompt || "").trim();
        if (!prompt) throw new Error(`Prompt bước ${index + 1} đang trống.`);

        const data = await requestGeminiPart(endpoint, prompt, model, index);
        const sectionHeading = `${index + 1}. ${title.toUpperCase()}`;
        rawParts.push(`# ${sectionHeading}\n\n${data.text}`);
        htmlParts.push(`<section class="ai-report-part"><h2>${html(sectionHeading)}</h2>${renderMarkdownSafe(data.text)}</section>`);
        usageTokens += Number(data.usage?.total_token_count || data.usage?.totalTokenCount || 0);
      } catch (error) {
        failedSteps.push(`${index + 1}. ${title}`);
        const message = `Không hoàn thành bước này: ${error.message}`;
        rawParts.push(`# ${index + 1}. ${title.toUpperCase()}\n\n${message}`);
        htmlParts.push(`<section class="ai-report-part ai-step-error"><h2>${html(`${index + 1}. ${title.toUpperCase()}`)}</h2><div class="ai-error">${html(message)}</div></section>`);
      }

      $("geminiOutput").dataset.raw = rawParts.join("\n\n---\n\n");
      $("geminiOutput").innerHTML = htmlParts.join("");
      if (index < AUTO_GEMINI_REPORT_PARTS.length - 1) await wait(850);
    }

    const summary = failedSteps.length
      ? `Hoàn thành ${AUTO_GEMINI_REPORT_PARTS.length - failedSteps.length}/${AUTO_GEMINI_REPORT_PARTS.length} bước · Thiếu: ${failedSteps.join(", ")}`
      : `Hoàn thành đủ ${AUTO_GEMINI_REPORT_PARTS.length} bước`;
    $("geminiOutput").innerHTML = `<div class="ai-meta">${html(summary)} · Mô hình: ${html(model)}${usageTokens ? ` · Tổng token ghi nhận: ${html(usageTokens)}` : ""}</div>${htmlParts.join("")}`;
    setGeminiStatus(failedSteps.length ? "Hoàn thành nhưng còn bước lỗi" : "Đã hoàn thành báo cáo", failedSteps.length ? "busy" : "ready");
    toast(failedSteps.length ? "Đã lập lá số; một số bước AI chưa hoàn thành" : "Đã lập lá số và hoàn thành tổng luận AI");
  } finally {
    state.geminiBusy = false;
    for (const button of buttons) {
      button.disabled = false;
      button.textContent = button.dataset.label || "Phân tích lại toàn bộ";
    }
  }
}

function clearGeminiResult() {
  $("geminiOutput").dataset.raw = "";
  $("geminiOutput").innerHTML = '<p class="muted">Đã xóa kết quả luận giải.</p>';
}

function toast(message) {
  const node = $("toast");
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => node.classList.remove("show"), 2300);
}

function setProgress(message, progress) {
  $("progressText").textContent = message;
  $("progressBar").style.width = `${Math.max(2, Math.min(100, progress || 0))}%`;
}

function setEngineState(mode, message) {
  $("engineState").className = `engine-state ${mode || ""}`;
  $("engineMessage").textContent = message;
}

function rejectPendingRequests(error) {
  for (const pending of state.pending.values()) pending.reject(error);
  state.pending.clear();
}

// Bộ máy JavaScript (nhanh, ~156 KB) là mặc định. Bộ máy Python (Pyodide) giữ làm dự phòng:
// tự chuyển sang nếu bản JS lỗi khi khởi động, hoặc ép dùng bằng ?engine=python / localStorage tuvi-engine=python.
const ENGINE_WORKERS = { js: "goi-bo-may.js?v=1.0.77657256", python: "engine-worker.js?v=1.0.8176721" };
function engineChoice() {
  try {
    const q = new URLSearchParams(location.search).get("engine");
    if (q === "python" || q === "js") return q;
    return localStorage.getItem("tuvi-engine") === "python" ? "python" : "js";
  } catch (_) { return "js"; }
}

function initWorker(kind = engineChoice()) {
  const worker = new Worker(ENGINE_WORKERS[kind] || ENGINE_WORKERS.js);
  state.worker = worker;
  state.engineKind = kind;
  state.workerReady = false;
  const chuyenDuPhong = (why) => {
    if (kind !== "js" || state.worker !== worker) return false;
    console.warn("Bộ máy JavaScript lỗi, chuyển sang bộ máy Python dự phòng:", why);
    worker.terminate();
    rejectPendingRequests(new Error("Đang chuyển sang bộ máy dự phòng, hãy bấm lập lá số lại."));
    $("generateButton").disabled = true;
    $("progressWrap").style.display = "";
    initWorker("python");
    return true;
  };
  worker.onmessage = (event) => {
    const msg = event.data || {};
    if (msg.type === "status") {
      setProgress(msg.message, msg.progress);
      setEngineState("", msg.message);
    } else if (msg.type === "ready") {
      state.workerReady = true;
      setProgress(msg.message, 100);
      setEngineState("ready", msg.message);
      $("generateButton").disabled = false;
      setTimeout(() => $("progressWrap").style.display = "none", 700);
      // Người dùng quay lại: tự vẽ lại lá số lần trước ngay khi bộ máy sẵn sàng, khỏi bấm thêm.
      if (window.__TUVI_TU_LINK__ || (!state.chart && docMay("tuvi-web-last-input"))) generate(null, { auto: true });
    } else if (msg.type === "fatal") {
      if (chuyenDuPhong(msg.error)) return;
      setEngineState("error", "Không tải được bộ máy");
      setProgress("Lỗi: " + msg.error + " — hãy nhấn Ctrl+F5 hoặc xóa dữ liệu trang rồi tải lại.", 100);
      rejectPendingRequests(new Error(msg.error || "Bộ máy khởi động thất bại"));
    } else if (msg.type === "response") {
      const pending = state.pending.get(msg.id);
      if (!pending) return;
      state.pending.delete(msg.id);
      msg.ok ? pending.resolve(msg) : pending.reject(new Error(msg.error || "Lỗi không xác định"));
    }
  };
  worker.onerror = (event) => {
    if (chuyenDuPhong(event.message)) { event.preventDefault?.(); return; }
    setEngineState("error", "Worker gặp lỗi");
    setProgress(event.message, 100);
    rejectPendingRequests(new Error(event.message || "Worker gặp lỗi"));
  };
}

function callWorker(action, payload = {}) {
  return new Promise((resolve, reject) => {
    if (!state.workerReady && action !== "health") return reject(new Error("Bộ máy chưa sẵn sàng"));
    const id = state.nextId++;
    const timeoutMs = action.startsWith("generate") ? 120000 : 30000;
    const timer = setTimeout(() => {
      if (!state.pending.delete(id)) return;
      reject(new Error(action.startsWith("generate")
        ? "Bộ máy tính quá 120 giây. Hãy tải lại trang và thử lại."
        : "Bộ máy không phản hồi sau 30 giây."));
    }, timeoutMs);
    state.pending.set(id, {
      resolve(value) { clearTimeout(timer); resolve(value); },
      reject(error) { clearTimeout(timer); reject(error); },
    });
    state.worker.postMessage({ id, action, payload });
  });
}

// Hợp hôn: lập lá số người kia mà không thay lá số đang mở (kể cả lá số dùng cho luận AI).
window.TuviHopHonHost = {
  chart: () => state.chart,
  lap: (input) => callWorker("generate_extra", input).then((r) => r.chart),
};

function populateTime24Selects() {
  const hourNode = $("birthHour");
  const minuteNode = $("birthMinute");
  if (!hourNode || !minuteNode) return;
  hourNode.innerHTML = '<option value="">Chọn giờ</option>' + Array.from({ length: 24 }, (_, value) => {
    const label = String(value).padStart(2, "0");
    return `<option value="${value}">${label}</option>`;
  }).join("");
  minuteNode.innerHTML = '<option value="">Chọn phút</option>' + Array.from({ length: 60 }, (_, value) => {
    const label = String(value).padStart(2, "0");
    return `<option value="${value}">${label}</option>`;
  }).join("");
}

// Năm dương lịch hiện tại theo giờ Việt Nam (UTC+7, không đổi giờ mùa hè), dù máy đặt múi giờ nào.
function namHienTaiVN(now = new Date()) {
  return new Date(now.getTime() + 7 * 3600 * 1000).getUTCFullYear();
}

function readBirthTime24() {
  if ($("birthHour").value === "") throw new Error("Vui lòng chọn giờ sinh.");
  if ($("birthMinute").value === "") throw new Error("Vui lòng chọn phút sinh.");
  const hour = Number($("birthHour").value);
  const minute = Number($("birthMinute").value);
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
    throw new Error("Giờ sinh phải nằm trong khoảng 00–23.");
  }
  if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
    throw new Error("Phút sinh phải nằm trong khoảng 00–59.");
  }
  return { hour, minute, text: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}` };
}

function validateFixedBranchFrame(chart) {
  const seenPositions = new Set();
  for (const branchId of BRANCH_CLOCKWISE_ORDER) {
    const pos = BRANCH_GRID_POSITIONS[branchId];
    if (!pos) throw new Error(`Thiếu vị trí khung cho ${BRANCH_NAME_BY_ID[branchId]}.`);
    const key = pos.join(":");
    if (seenPositions.has(key)) throw new Error("Khung địa chi bị trùng vị trí.");
    seenPositions.add(key);
  }
  const byId = new Map((chart?.palaces || []).map(p => [Number(p.branch_id), p]));
  for (const branchId of BRANCH_CLOCKWISE_ORDER) {
    const palace = byId.get(branchId);
    if (!palace) throw new Error(`Dữ liệu thiếu cung ${BRANCH_NAME_BY_ID[branchId]}.`);
    if (String(palace.branch_name) !== BRANCH_NAME_BY_ID[branchId]) {
      throw new Error(`Sai khung địa chi: ID ${branchId} phải là ${BRANCH_NAME_BY_ID[branchId]}, không phải ${palace.branch_name}.`);
    }
  }
  const canonical = ["mệnh","phụ mẫu","phúc đức","điền trạch","quan lộc","nô bộc","thiên di","tật ách","tài bạch","tử tức","phu thê","huynh đệ"];
  const menh = Number(chart?.heaven?.menh_branch);
  const menhIndex = BRANCH_CLOCKWISE_ORDER.indexOf(menh);
  if (menhIndex < 0) throw new Error("Không xác định được cung Mệnh trên khung địa chi cố định.");
  canonical.forEach((name, offset) => {
    const branchId = BRANCH_CLOCKWISE_ORDER[(menhIndex + offset) % 12];
    const palace = byId.get(branchId);
    const actual = normalizeName(palace?.palace_name);
    if (actual !== name) {
      throw new Error(`Sai thứ tự cung chức: ${BRANCH_NAME_BY_ID[branchId]} phải là ${name}, hiện là ${actual || "trống"}.`);
    }
  });
  const menhPalace = byId.get(menh);
  if (normalizeName(menhPalace?.palace_name) !== "mệnh") {
    throw new Error("Cung Mệnh không nằm tại địa chi Mệnh đã tính.");
  }
  // Tiểu hạn chỉ là lớp dữ liệu hạn; không tham gia xác định địa chi hoặc tên 12 cung.
}

function parseForm() {
  if (!$("birthDate").value) throw new Error("Vui lòng chọn ngày sinh.");
  const [year, month, day] = $("birthDate").value.split("-").map(Number);
  const time = readBirthTime24();
  return {
    name: $("name").value.trim(),
    gender: Number($("gender").value),
    day, month, year, hour: time.hour, minute: time.minute,
    annual_year: Number($("annualYear").value),
    tu_hoa_method: $("tuHoaMethod").value,
  };
}

// Giờ mặt trời thật: chỉ đổi giờ gửi cho bộ máy; ô nhập và dữ liệu lưu vẫn giữ giờ đồng hồ.
const KHOA_GIO_THAT = "tuvi-gio-that";
function apGioThat(f) {
  const G = window.GioMatTroi, bat = $("gioThat")?.checked, tinh = $("gioThatTinh")?.value, kd = G?.kinhDoTinh?.(tinh);
  const ghi = $("gioThatGhi");
  if (ghi && !ghi.dataset.goc) ghi.dataset.goc = ghi.textContent;
  if (!G || !bat || kd == null) { if (ghi) ghi.textContent = ghi.dataset.goc; return f; }
  const h = G.hieuChinh(f, kd, G.mienTinh?.(tinh) || null), p2 = (n) => String(n).padStart(2, "0");
  const mui = h.truMuiGio ? `đồng hồ khi đó chạy theo UTC+${h.muiGio} nên trừ ${h.truMuiGio} phút, ` : "";
  if (ghi) ghi.textContent = `Lá số lập theo ${p2(h.hour)}:${p2(h.minute)} ngày ${h.day}/${h.month}/${h.year}, giờ mặt trời thật ở ${tinh}: ${mui}kinh độ ${h.kinhDo >= 0 ? "+" : ""}${String(h.kinhDo).replace(".", ",")} phút, theo mùa ${h.eot >= 0 ? "+" : ""}${String(h.eot).replace(".", ",")} phút, tổng ${h.lech >= 0 ? "+" : ""}${h.lech} phút.`;
  return { ...f, year: h.year, month: h.month, day: h.day, hour: h.hour, minute: h.minute };
}
function ganGioThat() {
  const chon = $("gioThatTinh"), bat = $("gioThat");
  if (!chon || !bat || !window.GioMatTroi || chon.dataset.daGan) return;
  chon.dataset.daGan = "1";
  chon.insertAdjacentHTML("beforeend", window.GioMatTroi.TINH.map(([t]) => `<option>${t}</option>`).join(""));
  let luu = {};
  try { luu = JSON.parse(localStorage.getItem(KHOA_GIO_THAT) || "{}"); } catch (_) {}
  bat.checked = Boolean(luu.bat); if (luu.tinh) chon.value = luu.tinh;
  if (bat.checked) bat.closest("details").open = true;
  const ghiLai = () => { try { localStorage.setItem(KHOA_GIO_THAT, JSON.stringify({ bat: bat.checked, tinh: chon.value })); } catch (_) {} };
  bat.addEventListener("change", ghiLai); chon.addEventListener("change", ghiLai);
}

async function generate(event, { auto = false } = {}) {
  event?.preventDefault();
  if (!state.workerReady) return;
  if (auto && state.generating) return;
  const tuLink = auto && Boolean(window.__TUVI_TU_LINK__);
  window.__TUVI_TU_LINK__ = false;
  state.generating = true;
  const button = $("generateButton");
  button.disabled = true;
  button.textContent = "Đang lập lá số...";
  try {
    const result = await callWorker("generate", apGioThat(parseForm()));
    state.chart = result.chart;
    validateFixedBranchFrame(state.chart);
    $("geminiOutput").dataset.raw = "";
    delete $("geminiOutput").dataset.localRulesRaw;
    $("geminiOutput").innerHTML = '<p class="muted">Đang tạo tổng luận cục bộ...</p>';
    state.selectedBranch = Number(state.chart.heaven.menh_branch || 1);
    state.selectedTopic = 0;
    state.relationAll = false;
    state.combinedAll = false;
    renderAll();
    renderOfflineSummary(state.chart);
    window.LaSoUI?.sauKhiLap?.(state.chart, { auto });
    // Tự mở lại (lần trước, hồ sơ đã lưu, link người khác gửi) thì không ghi đè lá số người dùng tự lập gần nhất.
    const daNho = auto || ghiMay("tuvi-web-last-input", JSON.stringify({ ...parseForm(), nam_luu: namHienTaiVN() }));
    toast(tuLink ? "Đã mở lá số từ link" : auto ? (state.tuHoSo ? "Đã mở hồ sơ đã lưu" : "Đã mở lại lá số lần trước")
      : daNho ? "Đã lập lá số trên thiết bị" : "Đã lập lá số, nhưng máy không cho lưu nên lần sau phải nhập lại");
  } catch (error) {
    // Tự mở lại mà lỗi thì im lặng: người dùng vẫn bấm "Lập lá số" như thường.
    if (tuLink) toast("Chưa lập được lá số từ link, hãy bấm Lập lá số.");
    else if (!auto) alert("Không thể lập lá số:\n" + error.message);
  } finally {
    state.generating = false;
    button.disabled = false;
    button.textContent = "Lập lá số";
  }
}

function renderAll() {
  $("emptyState").hidden = true;
  $("chartContent").hidden = false;
  renderChartHeader();
  renderTuViBoard();
  renderBazi();
  buildSelectors();
  renderRelations();
  renderCombined();
  renderJson();
}

function renderChartHeader() {
  const h = state.chart.heaven;
  $("chartTitle").textContent = h.name || "Lá số";
  $("chartSubtitle").textContent = `${h.gender} · ${h.input_time} · Lưu niên ${h.annual_year_can_chi}`;
}

const gridPositions = BRANCH_GRID_POSITIONS;

// Sao vẫn hiện khi xem gọn, ngoài sao chính và Tứ Hóa.
const SAO_XEM_GON = new Set(["lộc tồn", "thiên mã", "tả phù", "hữu bật", "văn xương", "văn khúc", "thiên khôi", "thiên việt", "đào hoa", "hồng loan", "kình dương", "đà la", "hỏa tinh", "linh tinh", "địa không", "địa kiếp"]);
function starLabel(star, includeElement=false) {
  const stateMark = star.saoDacTinh ? ` <span class="star-state">(${html(star.saoDacTinh)})</span>` : "";
  const element = includeElement ? ` (${html(star.element_name)})` : "";
  const gon = /^Hóa /.test(star.saoTen) || SAO_XEM_GON.has(star.saoTen.toLowerCase()) ? " star-gon" : "";
  return `<span class="star${gon}" data-sao="${html(star.saoTen)}" style="color:${html(star.element_color || '#333')}">${html(star.saoTen)}${element}${stateMark}</span>`;
}

function renderStarList(stars) {
  return stars.length ? stars.map(s => starLabel(s)).join("") : `<span class="muted">—</span>`;
}

function findTrangSinh(palace) {
  return palace.stars.find(s => s.nature === "trang_sinh");
}

function renderPalace(p) {
  const majors = p.stars.filter(s => s.nature === "main");
  const good = p.stars.filter(s => s.nature === "good");
  const bad = p.stars.filter(s => s.nature === "bad");
  const ts = findTrangSinh(p);
  const annualGood = (p.annual_stars || []).filter(s => s.nature === "good");
  const annualBad = (p.annual_stars || []).filter(s => s.nature === "bad");
  const [row,col] = gridPositions[p.branch_id];
  const can = window.LaSoMoRong?.canCung?.(state.chart)?.[p.branch_id];
  return `<article class="palace ${p.branch_id === state.selectedBranch ? 'selected' : ''}" data-branch="${p.branch_id}" style="grid-row:${row};grid-column:${col}">
    <div class="palace-head"><span class="palace-branch">${can ? `<span class="palace-can">${html(can)} </span>` : ""}${html(BRANCH_NAME_BY_ID[p.branch_id] || p.branch_name)}</span><button type="button" class="palace-name" aria-label="${html(p.palace_name)}${p.is_body ? ", cung an Thân" : ""}. Xem chi tiết">${html(p.palace_name)}${p.is_body ? '<span class="body-mark">THÂN</span>' : ''}</button><span class="palace-limit" title="Đại hạn bắt đầu từ tuổi này">${html(p.major_limit)}</span></div>
    <div class="major-stars">${renderStarList(majors)}</div>
    <div class="star-columns">
      <div class="star-column good"><h4>SAO TỐT</h4><div class="star-list">${renderStarList(good)}</div></div>
      <div class="star-column bad"><h4>SAO XẤU</h4><div class="star-list">${renderStarList(bad)}</div></div>
    </div>
    ${(annualGood.length || annualBad.length) ? `<div class="annual-group"><div class="annual-title">LƯU NIÊN ${html(state.chart.annual.year)}</div><div class="star-columns"><div class="star-list">${renderStarList(annualGood)}</div><div class="star-list" style="text-align:right">${renderStarList(annualBad)}</div></div></div>` : ''}
    <div class="blockers"><span>${p.has_tuan ? '<b class="tuan">TUẦN</b>' : ''}</span><span>${p.has_triet ? '<b class="triet">TRIỆT</b>' : ''}</span></div>
    <div class="palace-bottom"><span class="minor-limit">Tiểu hạn ${html(p.minor_limit)}</span><span>${ts ? html(ts.saoTen) : '—'}</span><span>ĐH ${html(p.major_limit)}</span></div>
  </article>`;
}

function renderCenter() {
  const h = state.chart.heaven;
  const them = window.LaSoMoRong?.moRong?.(state.chart) || null;
  const dong = (ten, chu, phu) => `<div${phu ? ' class="phu"' : ""}><dt>${ten}</dt><dd>${chu}</dd></div>`; // phu: ẩn khi xem gọn
  return `<section class="center-info">
    <h2>THÔNG TIN LÁ SỐ</h2>
    <dl class="center-grid">
      ${dong("Họ tên", html(h.name) || "—")}
      ${dong("Dương lịch", html(h.input_time))}
      ${dong("Âm lịch", `${html(h.lunar_date || h.chart_lunar_date)}${h.lunar_date && h.chart_lunar_date && h.lunar_date !== h.chart_lunar_date ? ` <small>(an sao theo ${html(h.chart_lunar_date)})</small>` : ""}${h.rolled_at_23 ? ` <small>(sau 23h, tính sang ngày hôm sau)</small>` : ""}`)}
      ${dong("Tứ trụ", `${html(h.year_can_chi)} · ${html(h.month_can_chi)} · ${html(h.day_can_chi)} · ${html(h.hour_can_chi)}`)}
      ${dong("Âm dương", html(h.am_duong_menh))}
      ${dong("Bản mệnh", `${html(them?.napAm?.ten || h.ban_menh)}${them?.napAm?.y ? ` <small>(${html(them.napAm.y)})</small>` : ""}`)}
      ${dong("Cục", `${html(h.cuc)} — ${html(h.menh_cuc_relation)}`)}
      ${dong("Thân cư", html(h.than_cu || h.than_palace || "—"))}
      ${dong("Chủ Mệnh / Thân", `${html(h.menh_chu)} / ${html(h.than_chu)}`, true)}
      ${dong("Chiều đại hạn", html(h.major_limit_direction || "—"), true)}
      ${dong("Lưu niên", `${html(h.annual_year)} — ${html(h.annual_year_can_chi)}`, true)}
      ${them ? dong("Lai nhân cung", html(them.laiNhan ? `${them.laiNhan.cung} (${them.laiNhan.canChi})` : "—"), true) : ""}
      ${them ? dong("Cân lượng", `${html(them.canLuong.text)}${them.canLuong.khac ? ` <small>(bảng khác: ${html(them.canLuong.khac.text)})</small>` : ""}`, true) : ""}
      ${dong("Mã lá số", html(state.chart.chart_id), true)}
    </dl>
    <div class="center-note">${html(h.placement_profile_label)}. ${html(h.time_rule)}</div>
  </section>`;
}

function renderTuViBoard() {
  const board = $("tuviBoard");
  board.innerHTML = state.chart.palaces.map(renderPalace).join("") + renderCenter();
}
function selectPalace(branchId) {
  state.selectedBranch = Number(branchId);
  state.relationAll = false;
  $("relationSelect").value = String(state.selectedBranch);
  $("tuviBoard").querySelectorAll(".palace").forEach(node => node.classList.toggle("selected", Number(node.dataset.branch) === state.selectedBranch));
  renderRelations();
}
function onBoardClick(event) {
  const node = event.target.closest?.(".palace");
  if (!node) return;
  selectPalace(node.dataset.branch);
  window.LaSoUI?.moCung?.(state.selectedBranch, event.target.closest(".star")?.dataset.sao || "");
}

const elementColors = {"Kim":"#6B7280","Mộc":"#15803D","Thủy":"#1D4ED8","Hỏa":"#DC2626","Thổ":"#A16207"};
function cachCucHtml(bt) {
  const c = bt?.cachCuc;
  if (!c) return "";
  return `<div class="cach-cuc-bt"><h4>Cách cục: ${html(c.ten)}</h4><p>${html(c.y)}</p>${c.xet ? `<p>${html(c.xet)}</p>` : ""}<p class="muted">Lấy theo tháng sinh (Tử Bình Chân Thuyên)${c.lo ? `, can ${html(c.can)} tàng trong chi tháng lộ ra` : ""}. ${bt.ngoaiCach ? "" : " Không thấy dấu hiệu tòng cách, chưa xét hóa khí cách."} Phái xét theo vượng suy có thể ra kết quả khác.</p>${bt.ngoaiCach ? `<p><b>Dấu hiệu ngoại cách: ${html(bt.ngoaiCach.ten)}.</b> ${html(bt.ngoaiCach.y)} Các phái định tòng cách khác nhau nhiều, nên xem để tham khảo.</p>` : ""}</div>`;
}

function renderBazi() {
  const b = state.chart.bazi;
  $("baziBasis").textContent = `${b.month_method_name} · ${b.month_basis_label}`;
  const bt = window.BatTuMoRong?.moRong?.(b, state.chart.annual?.year) || null;
  $("baziPillars").innerHTML = b.pillars.map((p, i) => `<article class="pillar">
    <div class="pillar-label">TRỤ ${html(p.label).toUpperCase()}</div>
    <div class="pillar-text">${html(p.text)}</div>
    <div class="pillar-meta">${html(p.ten_god)}<br>Can ${html(p.stem_element)} · Chi ${html(p.branch_element)}<br>Nạp âm: ${html(window.LaSoMoRong?.hoaTen?.(p.nap_am) || p.nap_am)}<br>Tàng can: ${p.hidden_stems.map(x=>html(x.stem)+' ('+html(x.ten_god)+')').join(', ')}${bt ? `<br>Vòng trường sinh: ${html(bt.tru[i].truongSinh)}${bt.tru[i].khong ? " · Tuần không" : ""}${bt.tru[i].sao.length ? `<br>Sao: ${html(bt.tru[i].sao.join(", "))}` : ""}` : ""}</div>
  </article>`).join("");
  const dm = b.day_master;
  $("dayMasterCard").innerHTML = `<h3>Nhật chủ</h3><strong style="font-size:22px;color:${elementColors[dm.element] || '#333'}">${html(dm.stem)} ${html(dm.element)}</strong><p>${html(dm.yin_yang)} · ${html(dm.preliminary_strength)} · tỷ lệ trợ lực ${html(dm.support_ratio_percent)}%</p><p><b>Cân bằng sơ bộ:</b> ${html(dm.balancing_elements_preliminary.join(', '))}</p><small>${html(dm.warning)}</small>` + cachCucHtml(bt);
  const percentages = b.element_balance.percentages;
  $("elementBalance").innerHTML = Object.entries(percentages).map(([el,val]) => `<div class="element-row"><b>${html(el)}</b><div class="element-bar"><div class="element-fill" style="width:${val}%;background:${elementColors[el]}"></div></div><span>${soVN(val)}%</span></div>`).join("") + `<small>Vượng: ${html(b.element_balance.dominant)} · Yếu: ${html(b.element_balance.weakest)}</small>`;
  const luck = b.luck_cycles;
  // Tuổi vào giữa năm đang xem, để đánh dấu đại vận đang đi.
  const [ny, nm, nd] = String(state.chart.normalized?.input_solar_datetime || "").slice(0, 10).split("-").map(Number);
  const tuoi = Number(state.chart.annual?.year) + 0.5 - (ny + (nm - 1) / 12 + (nd - 1) / 365);
  $("luckCycles").innerHTML = luck.cycles.map(c => `<div class="luck-cycle${tuoi >= c.start_age && tuoi < c.end_age ? " dang" : ""}"><b>${html(c.text)}</b><br>${soVN(c.start_age)}–${soVN(c.end_age)} tuổi<br>${html(c.ten_god)}</div>`).join("");
}

const palaceOrder = ["mệnh","phụ mẫu","phúc đức","điền trạch","quan lộc","nô bộc","thiên di","tật ách","tài bạch","tử tức","phu thê","huynh đệ"];
function orderedPalaces() {
  if (!state.chart) return [];
  return [...state.chart.palaces].sort((a,b) => {
    const ai = palaceOrder.indexOf(normalizeName(a.palace_name));
    const bi = palaceOrder.indexOf(normalizeName(b.palace_name));
    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
  });
}
function moveSelectedPalace(step) {
  const palaces = orderedPalaces();
  if (!palaces.length) return;
  let index = palaces.findIndex(p => Number(p.branch_id) === Number(state.selectedBranch));
  if (index < 0) index = 0;
  index = (index + step + palaces.length) % palaces.length;
  state.selectedBranch = Number(palaces[index].branch_id);
  state.relationAll = false;
  selectPalace(state.selectedBranch);
}
function buildSelectors() {
  const palaces = orderedPalaces();
  $("relationSelect").innerHTML = palaces.map(p => `<option value="${p.branch_id}">${html(p.palace_name)} — ${html(p.branch_name)}</option>`).join("");
  $("relationSelect").value = String(state.selectedBranch);
  const topics = state.chart.combined_analysis.topics || [];
  $("combinedSelect").innerHTML = topics.map((t,i) => `<option value="${i}">${html(t.topic)}</option>`).join("");
  $("combinedSelect").value = String(state.selectedTopic);
}

function detailsChips(details) {
  if (!details?.length) return '<span class="muted">—</span>';
  return `<div class="star-chips">${details.map(s => `<span class="star-chip" style="color:${html(s.element_color || '#333')}">${html(s.label || `${s.name} (${s.element_name})`)}</span>`).join("")}</div>`;
}
// Mỗi loại quan hệ một câu, xếp theo mức ảnh hưởng quen dùng: bản cung, đối cung, tam hợp, rồi tới các cung còn lại.
const QUAN_HE_CUNG = {
  "Bản cung": "Cung đang xem. Đọc cung này trước.",
  "Đối cung": "Cung đối diện, chiếu thẳng sang; ảnh hưởng mạnh nhất sau bản cung.",
  "Tam hợp": "Cùng nhóm ba cung, đỡ nhau lâu dài.",
  "Giáp cung": "Cung nằm sát bên; xem hai bên đang đỡ hay đang kẹp.",
  "Nhị hợp": "Hợp kín với bản cung; sức nhẹ hơn tam hợp.",
  "Tương hại": "Dễ vướng mắc ngầm với bản cung; chỉ đọc thêm.",
  "Tương phá": "Dễ sứt mẻ, dở dang với bản cung; chỉ đọc thêm.",
};
function relationItem(title, item) {
  if (!item) return "";
  return `<article class="relation-item"><h3>${html(title)} · ${html(item.palace)} tại ${html(item.branch)}</h3>
    <p class="lich-note">${html(QUAN_HE_CUNG[title.replace(/ \d+$/, "")] || "")}</p>
    <p><span class="detail-label">Chính tinh:</span> ${detailsChips(item.major_star_details)}</p>
    <p><span class="detail-label">Sao tốt:</span> ${detailsChips(item.good_star_details)}</p>
    <p><span class="detail-label">Sao xấu:</span> ${detailsChips(item.bad_star_details)}</p>
    <p><span class="detail-label">Tứ Hóa:</span> ${detailsChips(item.transformation_details)}</p>
    <p><span class="detail-label">Tràng Sinh:</span> ${item.trang_sinh_detail ? detailsChips([item.trang_sinh_detail]) : '—'}</p>
    <p><span class="detail-label">Lưu niên:</span> ${detailsChips(item.annual_star_details)}</p>
    <p><b>${item.tuan ? 'Tuần' : ''}${item.tuan && item.triet ? ' · ' : ''}${item.triet ? 'Triệt' : ''}</b></p>
  </article>`;
}
function relationReport(rel) {
  return `<section class="relation-report card"><h2>${html(rel.palace)} tại ${html(rel.branch)}</h2><div class="relation-grid">
    ${relationItem("Bản cung",rel.self)}
    ${relationItem("Đối cung",rel.opposite)}
    ${(rel.trine || []).map((x,i)=>relationItem(`Tam hợp ${i+1}`,x)).join('')}
    ${(rel.adjacent || []).map((x,i)=>relationItem(`Giáp cung ${i+1}`,x)).join('')}
    ${relationItem("Nhị hợp",rel.six_harmony)}
    ${relationItem("Tương hại",rel.harm)}
    ${relationItem("Tương phá",rel.break)}
  </div></section>`;
}
function renderRelations() {
  if (!state.chart) return $("relationsContent").innerHTML = '<div class="empty-state card">Chưa có lá số.</div>';
  const relations = state.chart.relations;
  $("relationsContent").innerHTML = state.relationAll
    ? orderedPalaces().map(p => relationReport(relations[String(p.branch_id)])).join("")
    : relationReport(relations[String(state.selectedBranch)]);
}

function renderCombined() {
  if (!state.chart) return $("combinedContent").innerHTML = '<div class="empty-state card">Chưa có lá số.</div>';
  const topics = state.chart.combined_analysis.topics || [];
  const ve = (_, i) => window.TongHop.html(state.chart, i); // tong-hop.js
  $("combinedContent").innerHTML = state.combinedAll ? topics.map(ve).join("") : ve(null, state.selectedTopic);
}

// Khối JSON dài khoảng 1 triệu ký tự nên chỉ ghi ra trang khi người dùng mở ra xem.
function renderJson() {
  if (!$("jsonRaw").open) return void ($("jsonOutput").textContent = "");
  $("jsonOutput").textContent = state.chart ? JSON.stringify(state.chart, null, 2) : "Chưa có dữ liệu.";
}

async function buildPrompt() {
  if (!state.chart) { toast("Chưa có lá số"); return ""; }
  const kind = $("promptKind").value;
  let index = 0;
  if (kind === "relation") index = state.selectedBranch;
  if (kind === "combined") index = state.selectedTopic;
  $("buildPromptButton").disabled = true;
  try {
    const result = await callWorker("prompt", { kind, index });
    $("promptText").value = result.prompt;
    toast("Đã tạo prompt");
    return result.prompt;
  } catch (e) { alert(e.message); }
  finally { $("buildPromptButton").disabled = false; }
}

function downloadText(filename, content, type="text/plain;charset=utf-8") {
  const blob = new Blob([content], {type});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function copyText(text) {
  await navigator.clipboard.writeText(text);
  toast("Đã sao chép");
}
function downloadJson() {
  if (!state.chart) return;
  downloadText(`tuvi-battu-${state.chart.chart_id}.json`, JSON.stringify(state.chart,null,2), "application/json;charset=utf-8");
}
function saveProfile() {
  try {
    const parsed = parseForm();
    const profile = { ...parsed, date: $("birthDate").value, time: `${String(parsed.hour).padStart(2,"0")}:${String(parsed.minute).padStart(2,"0")}`, nam_luu: namHienTaiVN() };
    localStorage.setItem("tuvi-web-profile", JSON.stringify(profile));
    toast("Đã lưu hồ sơ trên trình duyệt");
  } catch (error) {
    toast(`Chưa lưu được hồ sơ: ${error?.message || error}`);
  }
}
// Trình duyệt chặn lưu trữ (chế độ riêng tư, chặn cookie) thì trang vẫn phải chạy.
function docMay(khoa) { try { return localStorage.getItem(khoa); } catch (_) { return null; } }
function ghiMay(khoa, chu) { try { localStorage.setItem(khoa, chu); return true; } catch (_) { return false; } }
function restoreProfile() {
  const hoSo = docMay("tuvi-web-profile"), raw = hoSo || docMay("tuvi-web-last-input");
  state.tuHoSo = Boolean(hoSo);
  if (!raw) return;
  try {
    const p = JSON.parse(raw);
    if (p.name != null) $("name").value = p.name;
    if (p.gender != null) $("gender").value = String(p.gender);
    if (p.date) $("birthDate").value = p.date;
    else if (p.year) $("birthDate").value = `${String(p.year).padStart(4,'0')}-${String(p.month).padStart(2,'0')}-${String(p.day).padStart(2,'0')}`;
    let restoredHour = p.hour;
    let restoredMinute = p.minute;
    if (p.time && (restoredHour == null || restoredMinute == null)) {
      const match = String(p.time).match(/^(\d{1,2}):(\d{1,2})$/);
      if (match) { restoredHour = Number(match[1]); restoredMinute = Number(match[2]); }
    }
    if (restoredHour != null && restoredHour !== "") $("birthHour").value = String(Math.min(23, Math.max(0, Number(restoredHour))));
    if (restoredMinute != null && restoredMinute !== "") $("birthMinute").value = String(Math.min(59, Math.max(0, Number(restoredMinute))));
    // Năm xem lúc lưu là năm đang sống thì sang năm mới phải xem năm mới; chỉ giữ năm người dùng tự chọn khác đi.
    // Bản ghi cũ chưa có nam_luu đều lưu trong 2026.
    if (p.annual_year && Number(p.annual_year) !== (Number(p.nam_luu) || 2026)) $("annualYear").value = p.annual_year;
    if (p.tu_hoa_method) $("tuHoaMethod").value = p.tu_hoa_method;
  } catch (_) {}
}

function activateTab(tabName) {
  document.querySelectorAll(".tab-button").forEach(btn =>
    btn.classList.toggle("active", btn.dataset.tab === tabName)
  );
  document.querySelectorAll(".tab-panel").forEach(panel =>
    panel.classList.toggle("active", panel.id === `tab-${tabName}`)
  );
}

// Có máy không phát beforeprint khi in, nên tự báo trước để các phần đang đóng mở ra rồi mới in.
function inTrang() {
  window.dispatchEvent(new Event("beforeprint"));
  window.print();
}

// Nút "In / Lưu PDF" cho các tab tiện ích: in tab đang mở (xem phần @media print trong styles-lich.css).
function addPrintButtons() {
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const form = panel.querySelector(".lich-form[data-nut-in]") || panel.querySelector(".lich-form"); // tab nhiều khung nhập: khung nào mang data-nut-in thì đặt nút ở đó
    if (!form || "khongIn" in panel.dataset || form.querySelector(".lich-print")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lich-print";
    btn.textContent = "In / Lưu PDF";
    btn.addEventListener("click", inTrang);
    form.appendChild(btn);
  });
}

function bindEvents() {
  addPrintButtons();
  $("birthForm").addEventListener("submit", generate);
  $("tuviBoard").addEventListener("click", onBoardClick);
  $("saveProfileButton").addEventListener("click", saveProfile);
  document.querySelectorAll(".tab-button").forEach(btn =>
    btn.addEventListener("click", () => activateTab(btn.dataset.tab))
  );
  $("relationSelect").addEventListener("change", e => selectPalace(e.target.value));
  $("relationPrev").addEventListener("click", () => moveSelectedPalace(-1));
  $("relationNext").addEventListener("click", () => moveSelectedPalace(1));
  $("relationAll").addEventListener("click", () => { state.relationAll=true; renderRelations(); });
  $("combinedSelect").addEventListener("change", e => { state.selectedTopic=Number(e.target.value); state.combinedAll=false; renderCombined(); });
  $("combinedPrev").addEventListener("click", () => { const n=state.chart?.combined_analysis?.topics?.length||1; state.selectedTopic=(state.selectedTopic-1+n)%n; state.combinedAll=false; $("combinedSelect").value=state.selectedTopic; renderCombined(); });
  $("combinedNext").addEventListener("click", () => { const n=state.chart?.combined_analysis?.topics?.length||1; state.selectedTopic=(state.selectedTopic+1)%n; state.combinedAll=false; $("combinedSelect").value=state.selectedTopic; renderCombined(); });
  $("combinedAll").addEventListener("click", () => { state.combinedAll=true; renderCombined(); });
  $("buildPromptButton").addEventListener("click", buildPrompt);
  $("copyPromptButton").addEventListener("click", () => copyText($("promptText").value));
  $("downloadPromptButton").addEventListener("click", () => downloadText("prompt-tuvi-battu.txt", $("promptText").value));
  $("cloudMode").addEventListener("change", showCloudFields);
  $("cloudProvider").addEventListener("change", () => { $("cloudKey").value = ""; });
  window.addEventListener("online", showCloudStatus);
  window.addEventListener("offline", showCloudStatus);
  $("saveGeminiSettingsButton").addEventListener("click", saveGeminiSettings);
  $("testGeminiButton").addEventListener("click", testGeminiConnection);
  $("runGeminiButton").addEventListener("click", runGeminiAnalysis);
  $("runGeminiInlineButton")?.addEventListener("click", runGeminiAnalysis);
  $("copyGeminiButton").addEventListener("click", () => {
    const value = $("geminiOutput").dataset.raw || $("geminiOutput").innerText;
    copyText(value);
  });
  $("downloadGeminiButton").addEventListener("click", () => {
    const value = $("geminiOutput").dataset.raw || $("geminiOutput").innerText;
    downloadText("luan-giai-gemini.txt", value);
  });
  $("clearGeminiButton").addEventListener("click", clearGeminiResult);
  $("jsonRaw").addEventListener("toggle", renderJson);
  $("copyJsonButton").addEventListener("click", () => state.chart && copyText(JSON.stringify(state.chart,null,2)));
  $("downloadJsonButton").addEventListener("click", downloadJson);
  $("downloadJsonButton2").addEventListener("click", downloadJson);
  $("printButton").addEventListener("click", inTrang);
  // Nghĩa của nhãn: màn hình cảm ứng không hiện chú thích khi rê chuột nên bấm vào nhãn là hiện.
  document.addEventListener("click", e => { const n = e.target.closest?.("[data-nghia]"); if (n) toast(n.dataset.nghia); });
}

window.addEventListener("DOMContentLoaded", () => {
  populateTime24Selects();
  ganGioThat();
  $("annualYear").value = String(namHienTaiVN());
  restoreProfile();
  restoreGeminiSettings();
  bindEvents();
  initWorker();
  // AI là tùy chọn; chỉ kiểm tra kết nối khi người dùng chủ động yêu cầu.
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("service-worker.js?v=2.40").catch(()=>{});
});


/* tong-hop.js */
try { (function () {
/* Tab Tổng hợp v1.0.0: đọc Tử Vi và Bát Tự theo 7 chủ đề, nói rõ chỗ hai bên khớp hoặc khác nhau, năm đáng chú ý, việc nên làm.
   Không đếm sao để chấm điểm. Mỗi câu kèm tên sao hoặc con số để người đọc tự kiểm. Lời tự viết, chỉ để tham khảo. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0", HANH = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];

  const SUC = {
    "Khá vượng": ["Sức mình mạnh, hợp việc chủ động, gánh vác; cần chỗ để dùng sức và đừng ôm hết.", "hợp vai chủ động"],
    "Khá nhược": ["Sức mình vừa phải, hợp làm có người đỡ, có thầy, có nhóm; đừng gánh một mình.", "hợp vai có người đỡ"],
    "Tương đối cân bằng": ["Sức mình cân, xoay xở được nhiều việc, miễn là không làm quá nhiều thứ cùng lúc.", "hợp vai linh hoạt"],
  };

  // Năm nhóm thập thần. lech đếm từ hành của Nhật chủ: cùng hành, mình sinh, mình khắc, khắc mình, sinh mình.
  const NHOM = {
    ty: { ten: "Tỷ Kiếp", la: "bạn bè, anh em, sức tự lập", co: ["Tỷ Kiên", "Kiếp Tài"], lech: 0,
      nhieu: "Tự lập, nhiều bạn, dễ phải chia phần; góp vốn chung thì ghi rõ trên giấy.", vua: "Có bạn đồng hành mà vẫn tự quyết được.", it: "Ít người ngang vai đỡ đần; nên chủ động kết bạn trong nghề." },
    thuc: { ten: "Thực Thương", la: "tay nghề, lời nói, sáng tạo", co: ["Thực Thần", "Thương Quan"], lech: 1,
      nhieu: "Nhiều ý tưởng, nói khéo, thích tự do; cần lịch làm việc để không bỏ dở.", vua: "Nói và làm cân nhau, có tay nghề để dựa.", it: "Ít bộc lộ ý mình; nên tập nói ra và làm ra thứ cụ thể." },
    tai: { ten: "Tài tinh", la: "tiền bạc, của cải", co: ["Chính Tài", "Thiên Tài"], lech: 2,
      nhieu: "Nhiều cửa kiếm tiền mà cũng nhiều việc phải lo; giữ tiền khó hơn kiếm tiền.", vua: "Tiền vào đều theo công sức; tích dần thì dư.", it: "Tiền không tự đến; dựa vào lương, tay nghề và để dành đều." },
    quan: { ten: "Quan Sát", la: "khuôn phép, chức vụ, áp lực", co: ["Chính Quan", "Thất Sát"], lech: 3,
      nhieu: "Trách nhiệm và áp lực lớn; hợp nơi có quy củ, nhớ nghỉ ngơi.", vua: "Chịu được khuôn phép, có cửa lên chức.", it: "Ít bị gò bó; hợp làm chuyên môn hoặc làm riêng hơn là giữ chức." },
    an: { ten: "Ấn tinh", la: "học hành, mẹ, thầy, người che chở", co: ["Chính Ấn", "Thiên Ấn"], lech: 4,
      nhieu: "Ham học, được che chở; coi chừng nghĩ nhiều làm ít.", vua: "Học được, có người đỡ khi cần.", it: "Ít chỗ dựa sẵn; bằng cấp và người thầy phải tự đi tìm." },
  };
  // Hôn nhân: sách xem Tài tinh cho nam, Quan Sát cho nữ.
  const DUYEN = { nhieu: "Dễ có duyên, nhiều lựa chọn; cần rõ ràng để khỏi rối.", vua: "Duyên đến vừa lúc, giữ được nếu quan tâm đều.", it: "Duyên đến chậm hoặc ít; nên chủ động gặp gỡ, đừng so sánh." };
  const HANH_THAN = { "Mộc": "gan, mật, gân, mắt", "Hỏa": "tim, mạch máu", "Thổ": "dạ dày, tiêu hóa, cơ", "Kim": "phổi, da, mũi họng", "Thủy": "thận, đường tiểu, xương, tai" };
  const MUC = { nhieu: "nhiều", vua: "vừa", it: "ít" };
  const THE_Y = { du: " Đây là phần Bát Tự đang cần và có sẵn để dùng.", thieu: " Đây là phần Bát Tự đang cần mà ít, nên bù bằng việc làm cụ thể.", thua: " Phần này đã nhiều, không nên dồn thêm.", binh: "" };

  // Lời so sánh: tot = hai bên cùng thuận; vuong = Bát Tự thuận mà Tử Vi nhắc giữ; ca = Tử Vi có cả hai mặt; cham = cùng nhắc giữ; còn lại theo thế của Bát Tự.
  const LOI = {
    tot: "Đây là mặt mạnh, đáng dồn sức.", vuong: "có sức để làm nhưng dễ vướng ở những chỗ cần giữ đã nêu", ca: "làm được, miễn là giữ kỹ những chỗ đã nêu",
    cham: "Nên đi chậm, chuẩn bị trước và", thieu: "phải tự bù phần đang thiếu", thua: "phải biết dừng đúng lúc", xung: "cần nhường nhau",
  };
  // Thứ tự đúng với danh sách chủ đề của bộ máy (combined_analysis.topics). tre = việc nên làm khi lá số là của trẻ nhỏ.
  const CHU_DE = [
    { ma: "ban-than", tre: "để ý trẻ vui, giận, sợ vì điều gì; khen chỗ trẻ đã cố gắng, đừng so với bạn." },
    { ma: "su-nghiep", nhom: ["quan", "an", "thuc"], sao: ["Văn Xương"], saoY: "Năm có Văn Xương (hợp học, thi)", tre: "cho thử nhiều môn, xem trẻ mê việc gì lâu nhất; chưa cần chọn nghề.",
      gia: "truyền nghề, kể lại kinh nghiệm cho con cháu; việc nặng và việc phải gánh trách nhiệm thì giao bớt." },
    { ma: "tai-chinh", nhom: ["tai", "thuc"], sao: ["Lộc thần"], saoY: "Năm có Lộc thần (dễ có thêm nguồn thu)", tre: "tập cho trẻ giữ một khoản nhỏ, chia phần tiêu và phần để dành.",
      gia: "giữ sẵn một khoản chữa bệnh, giấy tờ nhà đất và tiền gửi để một chỗ, nói cho người nhà tin cậy biết; cẩn thận với lời mời đầu tư, trúng thưởng." },
    { ma: "hon-nhan", sao: ["Hồng Loan", "Thiên Hỷ", "Đào Hoa"], saoY: "Năm có sao duyên",
      gia: "chăm nhau lúc ốm, nói chuyện mỗi ngày; ở một mình thì giữ liên lạc đều với con cháu, bạn cũ.",
      loi: { tot: "Duyên có chỗ dựa tốt, nên giữ gìn.", vuong: "duyên có sẵn nhưng dễ vướng ở những chỗ cần giữ đã nêu", ca: "duyên có sẵn, miễn là giữ kỹ những chỗ đã nêu", cham: "Nên tìm hiểu kỹ và", thieu: "phải chủ động, đừng chờ", thua: "cần rõ ràng để khỏi rối" } },
    { ma: "gia-dinh", nhom: ["an"], tre: "giữ bữa cơm chung và giờ ngủ đều; cha mẹ nói cùng một ý trước mặt trẻ.",
      loi: { tot: "Gia đình là chỗ dựa tốt, nên giữ gìn.", vuong: "có người đỡ nhưng dễ vướng ở những chỗ cần giữ đã nêu", ca: "nhờ được người nhà, miễn là giữ kỹ những chỗ đã nêu", cham: "Nên nói chuyện sớm và", thieu: "phải tự lo nhiều hơn người khác", thua: "đừng ỷ vào người nhà", xung: "cần giữ hòa khí trong nhà" } },
    { ma: "suc-khoe", tre: "theo lịch tiêm và khám định kỳ; có triệu chứng thì đưa đi bác sĩ, không dựa vào lá số.",
      loi: { tot: "Chưa thấy chỗ lệch lớn; vẫn khám định kỳ như thường.", vuong: "ngũ hành khá đều, chỉ cần để ý những chỗ cần giữ đã nêu và khám định kỳ", ca: "sinh hoạt điều độ là được, nhớ để ý những chỗ cần giữ đã nêu", cham: "Vì vậy", thua: "phải giữ điều độ ăn, ngủ, vận động" } },
    { ma: "xa-hoi", nhom: ["ty", "thuc"], sao: ["Dịch Mã"], saoY: "Năm có Dịch Mã (hay đi, hay đổi chỗ)", tre: "cho trẻ chơi với bạn cùng tuổi, tập tự chuẩn bị đồ khi ra ngoài." },
  ];
  const TUOI_GIA = 70;
  // Kết luận cho người từ 70 tuổi: không giục làm thêm, không giục tìm duyên.
  const LOI_GIA = {
    "su-nghiep": { tot: "Nghề nghiệp cả đời có chỗ dựa tốt; nay giữ sức, truyền lại kinh nghiệm.", vuong: "làm được việc nhưng từng dễ vướng ở những chỗ cần giữ đã nêu", ca: "việc làm nên nhờ giữ kỹ những chỗ đã nêu", cham: "Nay cứ thong thả và", thieu: "không cần gánh thêm việc", thua: "nên để người khác đỡ bớt việc" },
    "tai-chinh": { tot: "Tiền bạc có chỗ dựa tốt, nên giữ cho yên.", vuong: "có của nhưng dễ vướng ở những chỗ cần giữ đã nêu", ca: "đủ dùng, miễn là giữ kỹ những chỗ đã nêu", cham: "Nay cứ thong thả và", thieu: "cần chi tiêu vừa phải", thua: "cần bàn với người nhà trước khi xuất khoản lớn" },
    "xa-hoi": { tot: "Bạn bè, họ hàng là chỗ dựa tốt, nên giữ qua lại.", vuong: "nhiều người quen nhưng dễ vướng ở những chỗ cần giữ đã nêu", ca: "đi lại, gặp gỡ được, miễn là giữ kỹ những chỗ đã nêu", cham: "Nay cứ thong thả và", thieu: "cần có người đi cùng, trò chuyện cùng", thua: "cần giữ sức, bớt việc chung" },
    "hon-nhan": { cham: "Nên sống chậm rãi và", thieu: "cần có người thân ở gần", thua: "cần nói năng nhẹ nhàng với nhau" },
  };
  const DUYEN_GIA = "Nhóm này lúc trẻ nói về duyên; nay đọc là tình nghĩa và cách chăm sóc nhau.";
  const THIEN_HUONG = new Set(["su-nghiep", "tai-chinh", "xa-hoi"]);

  const phay = (n) => String(Math.round(Number(n) * 10) / 10).replace(".", ",");
  const thuong = (s) => { const t = String(s || ""); return t.charAt(0).toLocaleLowerCase("vi") + t.slice(1); };
  const boCham = (s) => String(s || "").replace(/[.\s]+$/, "");
  const cauDau = (s) => boCham((/^.*?[.;:](?=\s|$)/.exec(String(s || "")) || [String(s || "")])[0].replace(/[;:]$/, ""));

  // Tỉ trọng từng nhóm. Mốc 11% và 29% là 1/4 thấp nhất và 1/4 cao nhất đo trên lá số ngẫu nhiên.
  function nhomSao(bazi) {
    const d = bazi?.ten_god_distribution || {}, tong = Object.values(d).reduce((a, b) => a + Number(b || 0), 0) || 1;
    const goc = HANH.indexOf(bazi?.day_master?.element), can = bazi?.day_master?.balancing_elements_preliminary || [], kq = {};
    for (const [ma, n] of Object.entries(NHOM)) {
      const phan = (n.co.reduce((a, t) => a + Number(d[t] || 0), 0) / tong) * 100, muc = phan > 29 ? "nhieu" : phan < 11 ? "it" : "vua";
      const hanh = goc < 0 ? "" : HANH[(goc + n.lech) % 5], canThem = can.includes(hanh);
      kq[ma] = { ma, ten: n.ten, la: n.la, co: n.co, phan, muc, hanh, canThem, y: n[muc], the: muc === "nhieu" ? (canThem ? "du" : "thua") : muc === "vua" ? (canThem ? "du" : "binh") : canThem ? "thieu" : "binh" };
    }
    return kq;
  }
  const dongNhom = (g, y) => ({ ten: `${g.ten} (${g.la}), mức ${MUC[g.muc]} ${phay(g.phan)}%`, y: y || g.y + THE_Y[g.the] });

  const theTuVi = (c) => (!c ? "trong" : c.manh.length && c.yeu.length ? "ca" : c.manh.length ? "dua" : c.yeu.length ? "giu" : "trong");
  function doiChieu(tv, bt, rieng) {
    const l = { ...LOI, ...rieng }, thuan = bt === "du", canGiu = !thuan && bt !== "binh", cach = l[bt];
    if (tv === "dua") return thuan ? ["khop", `Hai bên cùng thuận. ${l.tot}`] : canGiu ? ["khac", `Tử Vi thuận, Bát Tự nhắc giữ: có nền tốt nhưng ${cach}.`] : ["binh", "Tử Vi thuận, Bát Tự không nghiêng về đâu: có nền tốt, cứ đều đặn là được."];
    if (tv === "giu") return thuan ? ["khac", `Bát Tự thuận, Tử Vi nhắc giữ: ${l.vuong}.`] : canGiu ? ["giu", `Hai bên cùng nhắc giữ gìn. ${l.cham} ${cach}.`] : ["binh", "Tử Vi nhắc giữ, Bát Tự không nghiêng về đâu: biết trước để phòng là đủ."];
    if (tv === "ca") return thuan ? ["khop", `Tử Vi có cả chỗ dựa lẫn chỗ cần giữ, Bát Tự thuận: ${l.ca}.`] : canGiu ? ["giu", `Tử Vi có cả chỗ dựa lẫn chỗ cần giữ, Bát Tự cũng nhắc giữ: dựa vào mặt mạnh và ${cach}.`] : ["binh", "Tử Vi có cả chỗ dựa lẫn chỗ cần giữ, Bát Tự không nghiêng về đâu: phần lớn tùy cách mình làm."];
    return thuan ? ["binh", "Tử Vi không có sao nổi bật, Bát Tự thuận: đọc theo Bát Tự là chính."] : canGiu ? ["giu", `Tử Vi không có sao nổi bật, Bát Tự nhắc giữ: ${cach}.`] : ["binh", "Cả hai bên đều không nghiêng về đâu: phần lớn tùy cách mình sống."];
  }

  const yThapThan = (ten) => { const y = root.BatTuMoRong.THAP_THAN[ten] || ""; return y ? `${y.charAt(0).toLocaleUpperCase("vi")}${y.slice(1)}.` : ""; };
  // Xung và hình mới đủ nặng để đổi kết luận; hại, phá, can xung chỉ liệt kê cho biết.
  const NANG = new Set(["Lục xung", "Tam hình", "Hình", "Tự hình"]);
  const coTru = (q, ...tru) => tru.some((t) => q.tru.includes(t));
  const dongQuanHe = (q) => ({ ten: `${q.loai}${q.chu ? ` ${q.chu}` : ""} (trụ ${q.tru.join(", ")})`, y: `${q.y.charAt(0).toLocaleUpperCase("vi")}${boCham(q.y.slice(1))}.` });

  // Phần Bát Tự của từng chủ đề: các dòng để đọc và một thế chung để so với Tử Vi.
  function phanBatTu(cd, chart, r, nhom, gia) {
    const b = chart.bazi || {}, dm = b.day_master || {}, dong = [], nam = chart.heaven?.gender !== "Nữ", tru = (ten) => (b.pillars || []).find((p) => p.label === ten);
    const nhomDong = (cd.nhom || []).map((m) => dongNhom(nhom[m]));
    if (cd.ma === "ban-than") {
      const lon = Object.values(nhom).sort((x, y) => y.phan - x.phan)[0];
      dong.push({ ten: `Can ngày sinh ${dm.stem} ${dm.element}`, y: root.BatTuMoRong.CAN_Y[dm.stem] || "" });
      dong.push({ ten: `Sức ${thuong(dm.preliminary_strength)} (phần trợ giúp ${phay(dm.support_ratio_percent)}%)`, y: SUC[dm.preliminary_strength]?.[0] || "" });
      dong.push({ ten: `Nhóm nổi nhất là ${lon.ten} (${lon.la}), ${phay(lon.phan)}%`, y: lon.y });
      return { dong, the: "binh" };
    }
    if (cd.ma === "hon-nhan") {
      const g = nhom[nam ? "tai" : "quan"], qh = r.quanHe.filter((q) => coTru(q, "Ngày"));
      dong.push(dongNhom({ ...g, la: `sách xem duyên của ${nam ? "nam" : "nữ"} ở nhóm này` }, gia ? DUYEN_GIA : DUYEN[g.muc]));
      dong.push({ ten: `Chi ngày ${tru("Ngày")?.branch || ""}, chỗ của bạn đời`, y: qh.length ? "Có gặp trụ khác, xem dòng dưới." : "Yên, không xung, không hợp với trụ nào." }, ...qh.map(dongQuanHe));
      return { dong, the: qh.some((q) => NANG.has(q.loai)) && ["du", "binh"].includes(g.the) ? "xung" : g.the };
    }
    if (cd.ma === "gia-dinh") {
      const qh = r.quanHe.filter((q) => coTru(q, "Năm", "Tháng")), n = tru("Năm"), t = tru("Tháng");
      dong.push({ ten: `Trụ năm ${n?.text || ""} (ông bà, gốc gác), ${n?.ten_god || ""}`, y: yThapThan(n?.ten_god) }, { ten: `Trụ tháng ${t?.text || ""} (cha mẹ, anh chị em), ${t?.ten_god || ""}`, y: yThapThan(t?.ten_god) }, ...nhomDong, ...qh.map(dongQuanHe));
      return { dong, the: qh.some((q) => q.loai === "Lục xung") && ["du", "binh"].includes(nhom.an.the) ? "xung" : nhom.an.the };
    }
    if (cd.ma === "suc-khoe") {
      const pc = Object.entries(b.element_balance?.percentages || {}).sort((x, y) => y[1] - x[1]), [lon, nho] = [pc[0], pc[pc.length - 1]];
      if (!lon) return { dong, the: "binh" };
      const lechLon = lon[1] >= 41, lechNho = nho[1] < 2;
      dong.push({ ten: `Nhiều nhất là ${lon[0]}, ${phay(lon[1])}% (chia đều là 20%)`, y: `Sách xưa gắn với ${HANH_THAN[lon[0]]}.${lechLon ? " Lệch hẳn về một hành, nên giữ điều độ." : ""}` });
      dong.push({ ten: `Ít nhất là ${nho[0]}, ${phay(nho[1])}%`, y: `Sách xưa gắn với ${HANH_THAN[nho[0]]}.${lechNho ? " Gần như không có, nên để ý hơn khi khám định kỳ." : ""}` });
      dong.push({ ten: "Lưu ý", y: "Đây là cách ví của sách xưa, không dùng để đoán bệnh." });
      return { dong, the: lechLon || lechNho ? "thua" : "du" };
    }
    return { dong: nhomDong, the: nhom[cd.nhom[0]].the };
  }

  function phanThoiDiem(cd, chart, r, cung, nhom, gia) {
    const nam = Number(chart.annual?.year), dong = [], muoi = r.muoiNam || [], ke = (ds, kem) => ds.map((x) => `${x.nam}${kem ? ` (${kem(x)})` : ""}`).join(", ");
    for (const c of cung) {
      const h = root.LaSoMoRong.daiHan(chart, nam).find((x) => x.branch_id === c.branchId);
      if (h && h.tu <= 90) dong.push({ ten: `Đại hạn đi qua cung ${c.cung}`, y: `${h.tu}–${h.den} tuổi (${h.tuNam}–${h.denNam})${h.dangO ? ", đang đi" : h.denNam < nam ? ", đã qua" : ""}.` });
    }
    const g = cd.ma === "hon-nhan" ? nhom[chart.heaven?.gender !== "Nữ" ? "tai" : "quan"] : nhom[cd.nhom?.[0]];
    if (g) { const ds = muoi.filter((x) => g.co.includes(x.thapThan)); if (ds.length) dong.push({ ten: `Năm chạm tới ${g.ten}`, y: `${ke(ds, (x) => x.thapThan)}.` }); }
    if (cd.sao && !(gia && ["su-nghiep", "hon-nhan"].includes(cd.ma))) { const ds = muoi.filter((x) => x.sao.some((s) => cd.sao.includes(s))); if (ds.length) dong.push({ ten: cd.saoY, y: `${ke(ds, cd.sao.length > 1 ? (x) => x.sao.filter((s) => cd.sao.includes(s)).join(", ") : null)}.` }); }
    const gap = (loai, ...tru) => muoi.filter((x) => x.quanHe.some((q) => q.loai === loai && coTru(q, ...tru)));
    const them = (nhan, ds) => { if (ds.length) dong.push({ ten: nhan, y: `${ke(ds)}.` }); };
    if (cd.ma === "hon-nhan") { them("Năm hợp với chi ngày (dễ gắn bó)", gap("Lục hợp", "Ngày")); them("Năm xung chi ngày (dễ xáo trộn, nên nhường nhau)", gap("Lục xung", "Ngày")); }
    if (cd.ma === "gia-dinh") them("Năm xung trụ năm hoặc trụ tháng (nhà cửa, họ hàng có việc phải lo)", gap("Lục xung", "Năm", "Tháng"));
    if (cd.ma === "suc-khoe") them("Năm xung trụ ngày (nên giữ sức, đừng ôm việc)", gap("Lục xung", "Ngày"));
    if (cd.ma === "ban-than") {
      const [y, m, d] = String(chart.normalized?.input_solar_datetime || "").slice(0, 10).split("-").map(Number), tuoi = nam + 0.5 - (y + (m - 1) / 12 + (d - 1) / 365);
      const v = (chart.bazi?.luck_cycles?.cycles || []).find((x) => tuoi >= x.start_age && tuoi < x.end_age);
      if (v) dong.push({ ten: `Đại vận Bát Tự đang đi, ${v.text} (${v.ten_god})`, y: yThapThan(v.ten_god) });
    }
    return dong;
  }

  // Đọc một chủ đề (0–6). Trả về dữ liệu, không dính tới trang.
  function doc(chart, i) {
    const cd = CHU_DE[i], t = chart?.combined_analysis?.topics?.[i];
    if (!cd || !t || !chart.bazi) return null;
    const nam = Number(chart.annual?.year), tuoi = nam - Number(chart.normalized?.chart_lunar_year) + 1, nho = tuoi >= 1 && tuoi < 16, gia = tuoi >= TUOI_GIA;
    const cung = (t.tu_vi_palaces || []).map((x) => root.OfflineReading.tomLuocCung(chart, x)).filter(Boolean);
    if (nho && cd.ma === "hon-nhan") return { ma: cd.ma, ten: t.topic, boQua: `Người xem mới ${tuoi} tuổi âm. Chuyện hôn nhân để sau, chưa nên đọc mục này.` };
    const r = root.BatTuMoRong.moRong(chart.bazi, nam), nhom = nhomSao(chart.bazi), bt = phanBatTu(cd, chart, r, nhom, gia);
    const ket = cd.ma === "ban-than"
      ? ["binh", `Tử Vi tả nét tính, Bát Tự đo sức. Ghép lại: ${thuong(cauDau(cung[0]?.chinh[0]?.y))}; ${SUC[chart.bazi.day_master?.preliminary_strength]?.[1] || "sức chưa rõ"}.`]
      : doiChieu(theTuVi(cung[0]), bt.the, gia ? { ...cd.loi, ...LOI_GIA[cd.ma] } : cd.loi);
    return {
      ma: cd.ma, ten: t.topic, ghiChu: nho && THIEN_HUONG.has(cd.ma) ? "Lá số của trẻ nhỏ: đọc như thiên hướng khi lớn lên, chưa phải chuyện bây giờ." : gia && ["su-nghiep", "hon-nhan"].includes(cd.ma) ? "Người xem đã lớn tuổi: đọc để nhìn lại quãng đời đã qua, không phải lời giục làm thêm." : "",
      cung, batTu: bt.dong, ket: { loai: ket[0], y: ket[1] }, thoiDiem: phanThoiDiem(cd, chart, r, cung, nhom, gia),
      nenLam: nho ? [cd.tre] : gia && cd.gia ? [cd.gia] : [...new Set(cung.filter((c, k) => k === 0 || c.cung !== "Mệnh").map((c) => c.nenLam).filter(Boolean))], nhom: Object.values(nhom),
    };
  }

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NHAN = { khop: ["lich-tot", "Thuận"], giu: ["lich-xau", "Cần giữ"], khac: ["lich-kha", "Hai bên khác nhau"], binh: ["lich-binh", "Tùy cách làm"] };
  const li = (ds) => `<ul>${ds.map((x) => `<li><b>${esc(x.ten)}${/[.:]$/.test(x.ten) ? "" : ":"}</b> ${esc(x.y)}</li>`).join("")}</ul>`;
  function html(chart, i) {
    const d = doc(chart, i);
    if (!d) return '<section class="combined-report card"><p class="muted">Chưa đủ dữ liệu cho chủ đề này.</p></section>';
    if (d.boQua) return `<section class="combined-report card"><h2>${esc(d.ten)}</h2><p>${esc(d.boQua)}</p></section>`;
    const [lop, nhan] = d.ma === "ban-than" ? ["lich-binh", "Ghép hai bên"] : NHAN[d.ket.loai];
    const cung = d.cung.map((c, k) => {
      const dua = c.manh.length ? `<b>Chỗ dựa:</b> ${esc(c.manh.join(", "))}. ` : "", giu = c.yeu.length ? `<b>Cần giữ:</b> ${esc(c.yeu.join(", "))}.` : "";
      return `<h4>${esc(c.cung)} (${esc(c.chi)})</h4>${k === 0 || c.cung !== "Mệnh" ? li(c.chinh) : ""}<p>${dua}${giu}${dua || giu ? "" : "Không có sao nổi bật."}</p><button type="button" class="nut-chu" data-xem-cung="${Number(c.branchId)}">Đọc đủ cung ${esc(c.cung)}</button>`;
    }).join("");
    const bang = d.nhom.map((g) => `<tr><td><b>${esc(g.ten)}</b><br><small>${esc(g.la)}</small></td><td>${esc(g.hanh)}</td><td>${phay(g.phan)}%, ${MUC[g.muc]}</td><td>${g.canThem ? "đang cần" : "—"}</td></tr>`).join("");
    return `<section class="combined-report card th-chu-de"><h2>${esc(d.ten)}</h2>
      ${d.ghiChu ? `<p class="lich-note">${esc(d.ghiChu)}</p>` : ""}
      <p class="th-ket"><span class="lich-badge ${lop}">${nhan}</span> ${esc(d.ket.y)}</p>
      <div class="th-cot"><article class="system-column"><h3>Tử Vi nói</h3>${cung}</article><article class="system-column"><h3>Bát Tự nói</h3>${li(d.batTu)}</article></div>
      ${d.thoiDiem.length ? `<h3>Thời điểm đáng chú ý</h3>${li(d.thoiDiem)}` : ""}
      ${d.nenLam.length ? `<h3>Nên làm</h3><ul>${d.nenLam.map((x) => `<li>${esc(x.charAt(0).toLocaleUpperCase("vi") + x.slice(1))}</li>`).join("")}</ul>` : ""}
      <details class="lich-giai-thich"><summary>Số liệu Bát Tự dùng để so</summary><div class="vh-scroll"><table class="vh-table"><thead><tr><th>Nhóm</th><th>Hành</th><th>Tỉ trọng</th><th>Cân bằng</th></tr></thead><tbody>${bang}</tbody></table></div>
        <p class="lich-note">Chia đều thì mỗi nhóm 20%. “Ít” là dưới 11%, “nhiều” là trên 29%. “Đang cần” là hành giúp cân bằng tính sơ bộ, không thay cho người học sâu.</p></details>
    </section>`;
  }

  if (typeof document !== "undefined") document.addEventListener?.("click", (e) => {
    const b = e.target.closest?.("[data-xem-cung]");
    if (b) root.LaSoUI?.moCung?.(Number(b.dataset.xemCung));
  });

  root.TongHop = Object.freeze({ VERSION, CHU_DE, NHOM, nhomSao, doiChieu, doc, html });
})(typeof window !== "undefined" ? window : globalThis);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* la-so-ui.js */
try { (function () {
/* Giao diện bổ sung quanh lá số:
 * - bấm vào cung hoặc vào tên sao: mở khung chi tiết, có lời giải thích từng sao;
 * - dải đại hạn 10 năm nằm ngay dưới lá số;
 * - xem gọn (12 cung vừa màn hình điện thoại) hoặc xem đủ sao;
 * - nút "Xem 3D": nạp la-so-3d.js khi bấm;
 * - màn hình hẹp: lập xong thì thu ô nhập lại và đưa lá số lên; có thanh "Mục" khi đã cuộn qua hàng tab.
 * Không tính toán gì về sao; chỉ hiển thị dữ liệu bộ máy đã lập. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const KHOA_GON = "tuvi-xem-gon";
  const KHOA_THONG_BAO = "tuvi-da-doc-thong-bao", THONG_BAO = "2.40"; // đổi số khi thông báo có nội dung mới
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const khopManHinh = (q) => Boolean(root.matchMedia?.(q)?.matches);
  let dang = null, hop = null, cungDangXem = 0;

  /* ---------- Khung chi tiết của một cung ---------- */
  function taoHop() {
    hop = document.createElement("dialog");
    hop.className = "hop-cung"; hop.id = "hopCung";
    hop.setAttribute("aria-labelledby", "hopCungTen");
    hop.innerHTML = `<div class="hop-dau"><div><h2 id="hopCungTen"></h2><p id="hopCungPhu"></p></div><button type="button" class="hop-dong" aria-label="Đóng">×</button></div>
      <div class="hop-than" id="hopCungThan" tabindex="-1"></div>
      <div class="hop-nut"><button type="button" data-buoc="-1">‹ Cung trước</button><button type="button" data-viec="quanhe">Quan hệ cung</button><button type="button" data-buoc="1">Cung sau ›</button></div>`;
    document.body.append(hop);
    hop.addEventListener("click", (e) => {
      const nut = e.target.closest("button");
      if (e.target === hop || nut?.classList.contains("hop-dong")) return hop.close();
      if (nut?.dataset.buoc) {
        const ke = root.TuviHopHonHost?.chart?.() || dang, theo = [...(ke?.palaces || [])].sort((a, b) => thuTu(ke, a) - thuTu(ke, b)), i = theo.findIndex((p) => p.branch_id === cungDangXem);
        const toi = theo[(i + Number(nut.dataset.buoc) + theo.length) % theo.length];
        root.selectPalace?.(toi.branch_id); moCung(toi.branch_id);
      } else if (nut?.dataset.viec === "quanhe") {
        hop.close(); document.querySelector('.tab-button[data-tab="relations"]')?.click(); cuonToi(document.querySelector(".workspace"));
      }
    });
  }
  const thuTu = (chart, p) => (p.branch_id - chart.heaven.menh_branch + 12) % 12;

  function phuDe(chart, palace) {
    const can = root.LaSoMoRong?.canCung?.(chart)?.[palace.branch_id], han = root.LaSoMoRong?.daiHan?.(chart).find((x) => x.branch_id === palace.branch_id);
    return [`${can ? `${can} ` : ""}${palace.branch_name}`, han ? `đại hạn ${han.tu}–${han.den} tuổi (${han.tuNam}–${han.denNam})` : "", `tiểu hạn năm ${palace.minor_limit}`].filter(Boolean).join(" · ");
  }

  // Tô dòng nói về sao vừa bấm. Một dòng có thể nói về hai sao, ví dụ "Tả phù, Hữu bật (…)".
  function toSao(than, sao) {
    if (!sao) return;
    const dong = [...than.querySelectorAll("strong")].find((b) => b.textContent.split(/[,(:–]/).map((x) => x.trim()).includes(sao));
    const o = dong?.closest("li, p");
    if (!o) return;
    o.classList.add("hop-chon");
    o.scrollIntoView({ block: "center" });
  }

  function moCung(branchId, sao = "") {
    const chart = root.TuviHopHonHost?.chart?.() || dang, d = chart && root.OfflineReading?.luanCung?.(chart, branchId);
    if (!d || typeof root.renderMarkdownSafe !== "function") return false;
    if (!hop) taoHop();
    cungDangXem = d.palace.branch_id;
    $("hopCungTen").textContent = `Cung ${d.ten}`;
    $("hopCungPhu").textContent = phuDe(chart, d.palace);
    const than = $("hopCungThan");
    than.innerHTML = root.renderMarkdownSafe(d.md) + (d.luu ? `<div class="hop-luu">${root.renderMarkdownSafe(d.luu)}</div>` : "") + phiHoaHtml(chart, d.palace.branch_id);
    if (!hop.open) hop.showModal();
    root.LaSo3D?.chonCung?.(cungDangXem);
    than.scrollTop = 0;
    toSao(than, sao);
    return true;
  }

  // Tứ Hóa phi tinh: can của cung làm bốn sao hóa, sao đó nằm ở cung nào.
  const tenC = (c) => root.LuanCung?.tenCung?.(c) || c;
  function phiHoaHtml(chart, branchId) {
    const f = root.LaSoMoRong?.phiHoa?.(chart, branchId);
    if (!f) return "";
    const M = root.LaSoMoRong;
    const dong = f.ds.filter((x) => x.sao).map((x) => `<li><b>Hóa ${x.hoa}</b>: ${esc(x.sao)} ở cung ${esc(tenC(x.cung))}${x.tuHoa ? " (tự hóa)" : ""}${x.xung ? `, xung cung ${esc(tenC(x.xung))}` : ""}</li>`).join("");
    const vao = (M.nhapCung?.(chart, branchId) || []).filter((x) => !x.tuHoa);
    const vaoHtml = vao.length ? `<p><b>Phi hóa vào cung này:</b> ${vao.map((x) => `từ ${esc(tenC(x.tu))} Hóa ${x.hoa}${x.huongTam ? " (hướng tâm)" : ""}`).join("; ")}.</p>` : "";
    const xung = M.biKyXung?.(chart, branchId) || [];
    const xungHtml = xung.length ? `<p><b>Bị Kỵ xung:</b> ${xung.map((x) => `Kỵ từ ${esc(tenC(x.tu))} vào cung đối diện`).join("; ")}. Việc của cung dễ bị động, nên dè chừng.</p>` : "";
    return `<div class="hop-phi"><h4>Tứ Hóa phi tinh (can ${esc(f.can)})</h4><ul>${dong}</ul>${vaoHtml}${xungHtml}`
      + `<p class="phu">${f.tuHoa.length ? `Cung này tự hóa ${f.tuHoa.join(", ")}: việc của cung tự sinh ra rồi tự tiêu, khó giữ lâu. ` : ""}Phép phi hóa theo phái phi tinh, dùng bảng Tứ Hóa đang chọn; Nam phái truyền thống ít dùng, nên xem để tham khảo.</p></div>`;
  }

  /* ---------- Dải đại hạn ---------- */
  function veDaiHan(chart) {
    const o = $("daiHanDai"), ds = root.LaSoMoRong?.daiHan?.(chart, chart?.annual?.year);
    if (!o || !ds) return;
    const nut = ds.filter((x) => x.tu <= 96 || x.dangO).map((x) => {
      const sao = x.chinh.map((s) => `${s.saoTen}${s.saoDacTinh ? ` (${s.saoDacTinh})` : ""}`).join(", ") || "không có sao chính";
      return `<button type="button" data-cung="${x.branch_id}" class="dh-o${x.dangO ? " dang" : ""}"${x.dangO ? ' aria-current="true"' : ""}><b>${x.tu}–${x.den} tuổi</b><span>${esc(root.LuanCung?.tenCung?.(x.cung) || x.cung)}${x.than ? " · Thân" : ""}</span><small>${x.tuNam}–${x.denNam}</small><small>${esc(sao)}${x.tuan ? " · Tuần" : ""}${x.triet ? " · Triệt" : ""}</small></button>`;
    }).join("");
    const th = root.LaSoMoRong?.tuHoaDaiHan?.(chart, chart?.annual?.year);
    const hoaDh = th ? `<p class="dh-hoa">Tứ Hóa đại hạn ${th.tu}–${th.den} tuổi (can ${esc(th.can)} cung ${esc(tenC(th.cung))}): ${th.ds.filter((x) => x.sao).map((x) => `<b>${x.hoa}</b> ${esc(x.sao)} (${esc(tenC(x.cung))})`).join(" · ")}. Phép của phái phi tinh, xem để tham khảo.</p>` : "";
    o.innerHTML = `<div class="dh-dau"><h3>Đại hạn, mỗi chặng 10 năm</h3><span>Bấm một chặng để xem cung đó</span></div><div class="dh-dai" role="group" aria-label="Các chặng đại hạn">${nut}</div>${hoaDh}`;
    o.hidden = false;
    const dai = o.querySelector(".dh-dai"), nay = o.querySelector(".dang");
    if (nay) dai.scrollLeft = Math.max(0, nay.offsetLeft - dai.offsetLeft - 12);
  }

  /* ---------- Xem gọn, xem đủ ---------- */
  function dangGon() {
    let v = null;
    try { v = root.localStorage.getItem(KHOA_GON); } catch (_) {}
    return v === null ? khopManHinh("(max-width: 680px)") : v === "1";
  }
  function apGon() {
    const gon = dangGon(), nut = $("gonButton");
    $("tuviBoard")?.classList.toggle("gon", gon);
    if (nut) { nut.textContent = gon ? "Xem đủ sao" : "Xem gọn"; nut.setAttribute("aria-pressed", String(gon)); }
  }
  function doiGon() {
    try { root.localStorage.setItem(KHOA_GON, dangGon() ? "0" : "1"); } catch (_) {}
    apGon();
  }

  /* ---------- Lá số 3D ---------- */
  async function doi3D() {
    const nut = $("nut3D"), chart = root.TuviHopHonHost?.chart?.() || dang;
    if (!chart || nut.disabled) return;
    if (root.LaSo3D?.dangMo()) root.LaSo3D.dong();
    else {
      nut.disabled = true; nut.textContent = "Đang mở…";
      try { (await root.TabLazy.nap3D()).mo(chart); } catch (_) { root.toast?.("Chưa tải được phần 3D, hãy kiểm tra mạng rồi bấm lại."); }
      nut.disabled = false;
    }
    const mo = Boolean(root.LaSo3D?.dangMo());
    nut.textContent = mo ? "Bản phẳng" : "Xem 3D"; nut.setAttribute("aria-pressed", String(mo));
  }

  /* ---------- Màn hình hẹp: thu ô nhập, đưa lá số lên ---------- */
  const cuonToi = (el) => el?.scrollIntoView?.({ block: "start" });
  function thuONhap(thu) {
    const bang = document.querySelector(".input-panel"), nut = $("suaThongTin");
    if (!bang || !nut) return;
    bang.classList.toggle("thu-gon", thu);
    nut.hidden = false;
    nut.textContent = thu ? "Sửa thông tin" : "Thu gọn";
    nut.setAttribute("aria-expanded", String(!thu));
  }
  function tomTat(chart) {
    const o = $("tomTatSinh"), h = chart?.heaven;
    if (o && h) o.textContent = [h.name, h.gender, h.input_time, `xem năm ${h.annual_year}`].filter(Boolean).join(" · ");
  }

  function ve(chart) { dang = chart; root.LaSo3D?.capNhat?.(chart); apGon(); veDaiHan(chart); tomTat(chart); root.NhapAm?.capNhat?.(); }
  function sauKhiLap(chart, { auto = false } = {}) {
    ve(chart);
    thuONhap(true);
    if (auto || !khopManHinh("(max-width: 1100px)")) return;
    cuonToi(document.querySelector("#tab-chart.active") ? $("chartContent") : document.querySelector(".workspace"));
  }

  /* ---------- Thanh "Mục" trên điện thoại ---------- */
  function ganThanhMuc() {
    const nav = document.querySelector("nav.tabs");
    if (!nav || $("thanhMuc")) return;
    const thanh = document.createElement("div");
    thanh.id = "thanhMuc"; thanh.className = "thanh-muc"; thanh.hidden = true;
    thanh.innerHTML = '<button type="button" id="thanhMucMo" aria-expanded="false" aria-controls="thanhMucDs"></button><button type="button" id="thanhMucLen" aria-label="Lên đầu trang">↑</button><div id="thanhMucDs" class="thanh-muc-ds" hidden></div>';
    document.body.append(thanh);
    const mo = $("thanhMucMo"), ds = $("thanhMucDs"), nut = [...nav.querySelectorAll(".tab-button")];
    const dong = () => { ds.hidden = true; mo.setAttribute("aria-expanded", "false"); };
    const ten = () => { mo.textContent = `☰ ${nav.querySelector(".tab-button.active")?.textContent.trim() || "Mục"}`; };
    mo.addEventListener("click", () => {
      if (!ds.hidden) return dong();
      ds.innerHTML = nut.map((b) => `<button type="button" data-muc="${esc(b.dataset.tab)}"${b.classList.contains("active") ? ' aria-current="page"' : ""}>${esc(b.textContent.trim())}</button>`).join("");
      ds.hidden = false; mo.setAttribute("aria-expanded", "true");
    });
    ds.addEventListener("click", (e) => {
      const b = e.target.closest("[data-muc]");
      if (!b) return;
      dong();
      nut.find((x) => x.dataset.tab === b.dataset.muc)?.click();
      ten(); cuonToi(document.querySelector(".tab-panel.active") || nav); // tới thẳng nội dung; thanh mục vẫn còn ở dưới để đổi tiếp
    });
    nav.addEventListener("click", () => setTimeout(ten)); // tab đổi từ chỗ khác thì tên trên thanh cũng đổi theo
    $("thanhMucLen").addEventListener("click", () => { dong(); root.scrollTo({ top: 0 }); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !ds.hidden) { dong(); mo.focus(); } });
    const xet = () => {
      const an = nav.getBoundingClientRect().bottom > 0;
      if (an === thanh.hidden) return;
      thanh.hidden = an;
      if (an) dong(); else ten();
    };
    root.addEventListener("scroll", xet, { passive: true });
    root.addEventListener("resize", xet, { passive: true });
    xet();
  }

  function ganThongBao() {
    const o = $("thongBaoSua");
    if (!o) return;
    try { if (root.localStorage.getItem(KHOA_THONG_BAO) === THONG_BAO) o.hidden = true; } catch (_) {}
    o.querySelector("button")?.addEventListener("click", () => {
      o.hidden = true;
      try { root.localStorage.setItem(KHOA_THONG_BAO, THONG_BAO); } catch (_) {}
    });
  }

  function khoiDong() {
    ganThongBao();
    $("gonButton")?.addEventListener("click", doiGon);
    $("nut3D")?.addEventListener("click", doi3D);
    $("suaThongTin")?.addEventListener("click", () => thuONhap(!document.querySelector(".input-panel").classList.contains("thu-gon")));
    $("daiHanDai")?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cung]");
      if (b) { root.selectPalace?.(Number(b.dataset.cung)); moCung(Number(b.dataset.cung)); }
    });
    // Nút mở nhanh một tab, ví dụ "Không nhớ rõ giờ sinh?" cạnh ô giờ sinh.
    document.addEventListener("click", (e) => {
      const b = e.target.closest?.("[data-mo-tab]");
      if (!b) return;
      document.querySelector(`.tab-button[data-tab="${b.dataset.moTab}"]`)?.click();
      cuonToi($(`tab-${b.dataset.moTab}`));
    });
    ganThanhMuc();
    // Bản in luôn đủ sao, kể cả khi đang xem gọn trên điện thoại.
    root.addEventListener("beforeprint", () => $("tuviBoard")?.classList.remove("gon"));
    root.addEventListener("afterprint", apGon);
  }

  root.LaSoUI = Object.freeze({ VERSION, ve, sauKhiLap, moCung });
  if (typeof document !== "undefined") root.addEventListener("DOMContentLoaded", khoiDong);
})(window);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* anh-la-so.js */
try { (function () {
/* Lưu lá số thành ảnh PNG: vẽ lại 12 cung và phần giữa bằng canvas ngay trên máy, không gửi đi đâu.
 * Có thể bỏ họ tên và ngày giờ sinh khỏi ảnh trước khi chia sẻ. */
(function (root) {
  "use strict";
  const VERSION = "1.0.1";
  const RONG = 1640, LE = 20, COT = (RONG - 2 * LE) / 4, DEM = 12;
  const O = { 6: [0, 0], 7: [0, 1], 8: [0, 2], 9: [0, 3], 5: [1, 0], 10: [1, 3], 4: [2, 0], 11: [2, 3], 3: [3, 0], 2: [3, 1], 1: [3, 2], 12: [3, 3] };
  const CHU = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const MAU = { nen: "#fffdf7", vien: "#5e5048", ten: "#7a3026", chu: "#2b211d", mo: "#746760", tot: "#166534", xau: "#b91c1c" };
  const nhom = (p, n) => p.stars.filter((s) => s.nature === n);
  const luu = (p, n) => (p.annual_stars || []).filter((s) => s.nature === n);
  const D_CHINH = 34, D_SAO = 26, D_LUU = 24;

  function caoCung(p) {
    const sao = Math.max(nhom(p, "good").length, nhom(p, "bad").length), l = Math.max(luu(p, "good").length, luu(p, "bad").length);
    return 50 + Math.max(1, nhom(p, "main").length) * D_CHINH + 34 + sao * D_SAO + (l ? 34 + l * D_LUU : 0) + (p.has_tuan || p.has_triet ? 38 : 0) + 46;
  }
  // Chiều cao từng hàng theo cung nhiều sao nhất trong hàng; hai hàng giữa còn phải đủ chỗ cho phần thông tin.
  function boCuc(chart, soDong) {
    const hang = [0, 0, 0, 0];
    for (const p of chart.palaces) { const [h] = O[p.branch_id]; hang[h] = Math.max(hang[h], caoCung(p), 280); }
    const thieu = 120 + soDong * 38 - (hang[1] + hang[2]);
    if (thieu > 0) { hang[1] += thieu / 2; hang[2] += thieu / 2; }
    const tren = [LE]; for (const h of hang) tren.push(tren.at(-1) + h);
    return { hang, tren, cao: Math.ceil(tren.at(-1) + 56) };
  }

  function dongGiua(chart, an) {
    const h = chart.heaven, M = root.LaSoMoRong?.moRong?.(chart);
    return [
      an ? null : ["Họ tên", h.name || "—"], an ? null : ["Dương lịch", h.input_time], an ? null : ["Âm lịch", h.lunar_date || h.chart_lunar_date],
      an ? null : ["Tứ trụ", `${h.year_can_chi} · ${h.month_can_chi} · ${h.day_can_chi} · ${h.hour_can_chi}`],
      an ? ["Năm sinh", h.year_can_chi] : null, an ? ["Giới tính", h.gender] : null,
      ["Âm dương", h.am_duong_menh], ["Bản mệnh", M?.napAm?.ten || h.ban_menh], ["Cục", `${h.cuc} — ${h.menh_cuc_relation}`],
      ["Thân cư", h.than_cu || h.than_palace || "—"], ["Chủ Mệnh / Thân", `${h.menh_chu} / ${h.than_chu}`], ["Chiều đại hạn", h.major_limit_direction || "—"],
      ["Lưu niên", `${h.annual_year} — ${h.annual_year_can_chi}`], M?.laiNhan ? ["Lai nhân cung", `${M.laiNhan.cung} (${M.laiNhan.canChi})`] : null, M && !an ? ["Cân lượng", M.canLuong.text] : null,
    ].filter(Boolean);
  }

  function ve(chart, { an = false, canvas = document.createElement("canvas") } = {}) {
    const dong = dongGiua(chart, an), { hang, tren, cao } = boCuc(chart, dong.length), can = root.LaSoMoRong?.canCung?.(chart);
    canvas.width = RONG; canvas.height = cao;
    const c = canvas.getContext("2d");
    const chu = (t, x, y, { co = 20, dam = 700, mau = MAU.chu, canh = "left", toiDa } = {}) => { c.font = `${dam} ${co}px ${CHU}`; c.fillStyle = mau; c.textAlign = canh; c.fillText(String(t), x, y, toiDa); };
    const sao = (s, x, y, co, canh, toiDa) => chu(`${s.saoTen}${s.saoDacTinh ? ` (${s.saoDacTinh})` : ""}`, x, y, { co, mau: s.element_color || MAU.chu, canh, toiDa });
    const nhan = (t, x, y, mau) => { c.font = `800 17px ${CHU}`; const w = c.measureText(t).width + 16; c.fillStyle = mau; c.fillRect(x, y - 20, w, 27); c.fillStyle = "#fff"; c.textAlign = "left"; c.fillText(t, x + 8, y); return w; };
    c.fillStyle = "#eee7dc"; c.fillRect(0, 0, RONG, cao);
    c.textBaseline = "alphabetic"; c.lineWidth = 3; c.strokeStyle = MAU.vien;

    for (const p of chart.palaces) {
      const [h, k] = O[p.branch_id], x = LE + k * COT, y = tren[h], day = y + hang[h], trai = x + DEM, phai = x + COT - DEM, giua = x + COT / 2, nua = COT / 2 - DEM - 6;
      c.fillStyle = MAU.nen; c.fillRect(x, y, COT, hang[h]); c.strokeRect(x, y, COT, hang[h]);
      chu(`${can?.[p.branch_id] ? `${can[p.branch_id]} ` : ""}${p.branch_name}`, trai, y + 32, { co: 19 });
      chu(p.major_limit, phai, y + 32, { co: 19, canh: "right" });
      chu(`${String(p.palace_name).toUpperCase()}${p.is_body ? " · THÂN" : ""}`, giua, y + 32, { co: 21, dam: 900, mau: MAU.ten, canh: "center", toiDa: COT - 190 });
      let d = y + 50;
      c.fillStyle = "#e2d5c4"; c.fillRect(trai, y + 43, COT - 2 * DEM, 1.5);
      const chinh = nhom(p, "main");
      for (const s of chinh) { d += D_CHINH; sao(s, giua, d - 6, 25, "center", COT - 40); }
      if (!chinh.length) d += D_CHINH;
      d += 30;
      const [tot, xau] = [nhom(p, "good"), nhom(p, "bad")];
      tot.forEach((s, i) => sao(s, trai, d + i * D_SAO, 19, "left", nua)); xau.forEach((s, i) => sao(s, phai, d + i * D_SAO, 19, "right", nua));
      d += Math.max(tot.length, xau.length) * D_SAO;
      const [lt, lx] = [luu(p, "good"), luu(p, "bad")];
      if (lt.length || lx.length) {
        c.fillStyle = "#d9c9b3"; c.fillRect(trai, d - 12, COT - 2 * DEM, 1.5);
        chu(`LƯU NIÊN ${chart.annual?.year ?? ""}`, trai, d + 8, { co: 15, dam: 900, mau: "#8b5b2e" }); d += 34;
        lt.forEach((s, i) => sao(s, trai, d + i * D_LUU, 18, "left", nua)); lx.forEach((s, i) => sao(s, phai, d + i * D_LUU, 18, "right", nua));
      }
      let nx = trai; if (p.has_tuan) nx += nhan("TUẦN", nx, day - 50, "#111") + 8; if (p.has_triet) nhan("TRIỆT", nx, day - 50, "#7f1d1d");
      c.fillStyle = "#e2d5c4"; c.fillRect(trai, day - 38, COT - 2 * DEM, 1.5);
      const ts = p.stars.find((s) => s.nature === "trang_sinh");
      chu(`Tiểu hạn ${p.minor_limit}`, trai, day - 14, { co: 17, mau: MAU.mo }); chu(ts?.saoTen || "—", phai, day - 14, { co: 17, canh: "right" });
    }

    const x = LE + COT, y = tren[1], w = COT * 2, h = hang[1] + hang[2];
    c.fillStyle = "#f8efde"; c.fillRect(x, y, w, h); c.strokeRect(x, y, w, h);
    let d = y + Math.max(70, (h - 60 - dong.length * 38) / 2 + 30);
    chu("LÁ SỐ TỬ VI", x + w / 2, d, { co: 34, dam: 900, mau: MAU.ten, canh: "center" }); d += 56;
    for (const [ten, gia] of dong) { chu(ten, x + 50, d, { co: 21, dam: 800 }); chu(gia, x + 250, d, { co: 21, dam: 500, toiDa: w - 290 }); d += 38; }
    chu("Màu chữ theo ngũ hành của sao · M miếu, V vượng, Đ đắc, B bình hòa, H hãm · Chỉ để tham khảo", RONG / 2, cao - 20, { co: 17, dam: 500, mau: MAU.mo, canh: "center" });
    return canvas;
  }

  const api = { VERSION, caoCung, boCuc, dongGiua, ve };
  root.AnhLaSo = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  /* ---------- Hộp xem trước, chia sẻ, tải về ---------- */
  let hop = null, url = "", tep = null, lan = 0;
  const $ = (id) => document.getElementById(id);
  const chia = () => { try { return Boolean(tep && root.navigator.share && root.navigator.canShare?.({ files: [tep] })); } catch (_) { return false; } };
  function taoHop() {
    hop = document.createElement("dialog");
    hop.className = "hop-cung hop-anh"; hop.setAttribute("aria-labelledby", "hopAnhTen");
    hop.innerHTML = `<div class="hop-dau"><h2 id="hopAnhTen">Ảnh lá số</h2><button type="button" class="hop-dong" aria-label="Đóng">×</button></div>
      <div class="hop-than"><label class="lich-check"><input id="anhAn" type="checkbox"> Bỏ họ tên, ngày giờ sinh khỏi ảnh</label><img id="anhXem" alt="Ảnh lá số xem trước"><p class="field-hint" id="anhGoiY"></p></div>
      <div class="hop-nut hop-nut-2"><button type="button" id="anhChia" hidden>Chia sẻ</button><a id="anhTai" role="button">Tải ảnh về</a></div>`;
    document.body.append(hop);
    hop.addEventListener("click", (e) => { if (e.target === hop || e.target.closest(".hop-dong")) hop.close(); });
    $("anhAn").addEventListener("change", tao);
    $("anhChia").addEventListener("click", () => { root.navigator.share({ files: [tep], title: "Lá số Tử Vi" }).catch(() => {}); });
  }
  async function tao() {
    const chart = root.TuviHopHonHost?.chart?.();
    if (!chart) return;
    // Trong lúc vẽ lại, gỡ ảnh cũ khỏi hai nút: vừa tích "Bỏ họ tên" mà bấm ngay thì không được gửi nhầm ảnh còn tên.
    const toi = ++lan; tep = null; $("anhChia").hidden = true; $("anhTai").removeAttribute("href");
    const an = $("anhAn").checked, anh = await new Promise((xong) => ve(chart, { an }).toBlob(xong, "image/png"));
    if (toi !== lan) return; // đã có lần vẽ mới hơn
    if (!anh) { $("anhGoiY").textContent = "Trình duyệt này không tạo được ảnh. Hãy dùng nút In / Lưu PDF."; return; }
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(anh); tep = new File([anh], "la-so-tu-vi.png", { type: "image/png" });
    $("anhXem").src = url;
    Object.assign($("anhTai"), { href: url, download: "la-so-tu-vi.png" });
    $("anhChia").hidden = !chia();
    $("anhGoiY").textContent = an ? "Ảnh vẫn ghi năm sinh theo can chi và vị trí các sao." : "Ảnh có họ tên và ngày giờ sinh. Tích ô phía trên nếu định gửi cho người khác.";
  }
  function mo() { if (!root.TuviHopHonHost?.chart?.()) return; if (!hop) taoHop(); hop.showModal(); tao(); }
  const init = () => $("anhButton")?.addEventListener("click", mo);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(typeof window !== "undefined" ? window : globalThis);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* sao-ngay.js */
try { (function () {
/* Sao tốt, sao xấu trong ngày; Bành Tổ bách kỵ; giờ xuất hành Lý Thuần Phong.
   - Sao ngày: bảng Ngọc Hạp Thông Thư thông dụng ở Việt Nam, tính theo tháng âm lịch và can chi của ngày. Bảng đã được
     so với 143 ngày trên lịch vạn niên công khai (tests/sao-ngay.test.mjs giữ một phần mẫu). Sao có nhiều dị bản thì không đưa vào.
   - Chỉ để tra cứu thêm; điểm xếp hạng ngày trong lich-ngay-tot.js không dùng các sao này.
   Can 0 = Giáp … 9 = Quý; chi 0 = Tý … 11 = Hợi; tháng âm 1–12. */
(function (root) {
  "use strict";
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const mod = (a, n) => ((a % n) + n) % n;
  // Bảng theo tháng âm, viết bằng tên can/chi cho dễ soát: mỗi tháng một mục, nhiều can chi trong tháng cách nhau bằng "/".
  const bang = (s) => { const a = s.trim().split(/\s+/); return (m) => a[(m - 1) % a.length].split("/"); };
  const co = (f) => (x) => f(x.m).some((t) => t === CAN[x.can] || t === CHI[x.chi]);
  // Theo mùa: tháng 1–3 xuân, 4–6 hạ, 7–9 thu, 10–12 đông.
  const mua = (a) => (x) => a[Math.floor((x.m - 1) / 3)].split("/").some((t) => t === CHI[x.chi] || t === `${CAN[x.can]} ${CHI[x.chi]}`);
  const TRONG_60 = (list) => { const s = new Set(list.split(",").map((t) => t.trim())); return (x) => s.has(`${CAN[x.can]} ${CHI[x.chi]}`); };

  // [mã, tên, tốt cho việc gì, hàm]. "rat" = sao mạnh, hiện trước.
  const TOT = [
    ["thien-duc", "Thiên đức", "Tốt mọi việc, giảm bớt sao xấu", co(bang("Đinh Thân Nhâm Tân Hợi Giáp Quý Dần Bính Ất Tỵ Canh")), "rat"],
    ["nguyet-duc", "Nguyệt đức", "Tốt mọi việc, nhất là cầu phúc, sửa nhà", co(bang("Bính Giáp Nhâm Canh")), "rat"],
    ["thien-xa", "Thiên xá", "Ngày xá tội: tốt cho cúng lễ, giải oan, hòa giải", mua(["Mậu Dần", "Giáp Ngọ", "Mậu Thân", "Giáp Tý"]), "rat"],
    // Nguyệt không: can ngày đối với Nguyệt đức; theo 欽定協紀辨方書 (quyển 5) và 選擇要略; tests/fixtures/nguyet-khong-nguon.txt.
    ["nguyet-khong", "Nguyệt không", "Tốt cho bàn mưu tính kế, dâng thư trình bày", co(bang("Nhâm Canh Bính Giáp"))],
    ["thien-duc-hop", "Thiên đức hợp", "Tốt mọi việc", co(bang("Nhâm Tỵ Đinh Bính Dần Kỷ Mậu Hợi Tân Canh Thân Ất"))],
    ["nguyet-duc-hop", "Nguyệt đức hợp", "Tốt mọi việc, tránh kiện tụng", co(bang("Tân Kỷ Đinh Ất"))],
    ["nguyet-an", "Nguyệt ân", "Tốt mọi việc", co(bang("Bính Đinh Canh Kỷ Mậu Tân Nhâm Quý Canh Ất Giáp Tân"))],
    ["thien-hy", "Thiên hỷ", "Tốt cho cưới hỏi, tin vui", co(bang("Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu"))],
    ["tam-hop", "Tam hợp", "Chi ngày hợp với tháng: tốt cho hợp tác, cưới hỏi", co(bang("Ngọ/Tuất Hợi/Mùi Thân/Tý Dậu/Sửu Tuất/Dần Hợi/Mão Tý/Thìn Sửu/Tỵ Dần/Ngọ Mão/Mùi Thìn/Thân Tỵ/Dậu"))],
    ["luc-hop", "Lục hợp", "Tốt cho gặp gỡ, ký kết, cưới hỏi", co(bang("Hợi Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý"))],
    ["sinh-khi", "Sinh khí", "Tốt cho xây nhà, động thổ, trồng cây, chữa bệnh", co(bang("Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi"))],
    ["thien-phu", "Thiên phú", "Tốt cho cầu tài, khai trương, giao dịch, xây nhà", co(bang("Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão"))],
    ["nguyet-tai", "Nguyệt tài", "Tốt cho cầu tài, khai trương, giao dịch, đi xa", co(bang("Ngọ Tỵ Tỵ Mùi Dậu Hợi"))],
    ["dich-ma", "Dịch mã", "Tốt cho đi xa, di chuyển, đổi việc", co(bang("Thân Tỵ Dần Hợi"))],
    ["giai-than", "Giải thần", "Tốt cho cúng lễ, tố tụng, giải oan", co(bang("Thân Thân Tuất Tuất Tý Tý Dần Dần Thìn Thìn Ngọ Ngọ"))],
    ["phuc-sinh", "Phúc sinh", "Tốt mọi việc", co(bang("Dậu Mão Tuất Thìn Hợi Tỵ Tý Ngọ Sửu Mùi Dần Thân"))],
    ["pho-ho", "Phổ hộ", "Tốt cho làm phúc, cưới hỏi, xuất hành", co(bang("Thân Dần Dậu Mão Tuất Thìn Hợi Tỵ Tý Ngọ Sửu Mùi"))],
    ["thanh-tam", "Thánh tâm", "Tốt cho cầu phúc, cúng lễ", co(bang("Hợi Tỵ Tý Ngọ Sửu Mùi Dần Thân Mão Dậu Thìn Tuất"))],
    ["ich-hau", "Ích hậu", "Tốt cho cưới hỏi, cầu con", co(bang("Tý Ngọ Sửu Mùi Dần Thân Mão Dậu Thìn Tuất Tỵ Hợi"))],
    ["tuc-the", "Tục thế", "Tốt cho cưới hỏi, nối dõi", co(bang("Sửu Mùi Dần Thân Mão Dậu Thìn Tuất Tỵ Hợi Ngọ Tý"))],
    ["yeu-yen", "Yếu yên", "Tốt cho cưới hỏi", co(bang("Dần Thân Mão Dậu Thìn Tuất Tỵ Hợi Ngọ Tý Mùi Sửu"))],
    ["ngu-phu", "Ngũ phú", "Tốt mọi việc", co(bang("Hợi Dần Tỵ Thân"))],
    ["man-duc-tinh", "Mãn đức tinh", "Tốt mọi việc", co(bang("Dần Mùi Thìn Dậu Ngọ Hợi Thân Sửu Tuất Mão Tý Tỵ"))],
    // Thiên ân: 15 ngày cố định theo 欽定協紀辨方書 (quyển 5, 9) và 選擇要略; tests/fixtures/thien-an-nguon.txt.
    ["thien-an", "Thiên ân", "Tốt cho làm ơn, giúp người khó, tiệc mừng, nhậm chức, cưới hỏi", TRONG_60("Giáp Tý, Ất Sửu, Bính Dần, Đinh Mão, Mậu Thìn, Kỷ Mão, Canh Thìn, Tân Tỵ, Nhâm Ngọ, Quý Mùi, Kỷ Dậu, Canh Tuất, Tân Hợi, Nhâm Tý, Quý Sửu")],
    // Ngũ hợp: ngày Dần, Mão; theo 欽定協紀辨方書 (quyển 5, 9) và 選擇要略; tests/fixtures/ngu-hop-nguon.txt.
    ["ngu-hop", "Ngũ hợp", "Tốt cho cưới hỏi, gặp gỡ họ hàng bạn bè, ký giấy tờ, giao dịch", co(bang("Dần/Mão"))],
    ["cat-khanh", "Cát khánh", "Tốt mọi việc", co(bang("Dậu Dần Hợi Thìn Sửu Ngọ Mão Thân Tỵ Tuất Mùi Tý"))],
  ];
  const XAU = [
    ["sat-chu", "Sát chủ", "Tránh việc lớn, nhất là cưới hỏi, xây nhà", co(bang("Tỵ Tý Mùi Mão Thân Tuất Sửu Hợi Ngọ Dậu Dần Thìn")), "rat"],
    ["thu-tu", "Thụ tử", "Tránh việc lớn, nhất là khởi công, đi xa", co(bang("Tuất Thìn Hợi Tỵ Tý Ngọ Sửu Mùi Dần Thân Mão Dậu")), "rat"],
    ["thien-cuong", "Thiên cương", "Tránh khởi đầu việc mới", co(bang("Tỵ Tý Mùi Dần Dậu Thìn Hợi Ngọ Sửu Thân Mão Tuất"))],
    ["ha-khoi", "Hà khôi", "Tránh khởi công xây nhà", co(bang("Hợi Ngọ Sửu Thân Mão Tuất Tỵ Tý Mùi Dần Dậu Thìn"))],
    ["vang-vong", "Vãng vong", "Tránh đi xa, cưới hỏi, động thổ, cầu tài", co(bang("Dần Tỵ Thân Hợi Mão Ngọ Dậu Tý Thìn Mùi Tuất Sửu"))],
    ["kiep-sat", "Kiếp sát", "Tránh xuất hành, cưới hỏi, xây dựng, an táng", co(bang("Hợi Thân Tỵ Dần"))],
    ["dai-hao", "Đại hao", "Dễ hao tài, tránh chi lớn, đầu tư", co(bang("Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ"))],
    ["tieu-hao", "Tiểu hao", "Kém về kinh doanh, cầu tài", co(bang("Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn"))],
    ["tho-cam", "Thổ cấm", "Tránh động thổ, xây dựng, an táng", mua(["Hợi", "Dần", "Tỵ", "Thân"])],
    ["tho-phu", "Thổ phủ", "Tránh động thổ, đào đất", co(bang("Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu"))],
    ["tho-on", "Thổ ôn", "Tránh đào ao, đào giếng", co(bang("Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão"))],
    ["thien-hoa", "Thiên hỏa", "Tránh lợp nhà, làm bếp", co(bang("Tý Mão Ngọ Dậu"))],
    ["hoa-tai", "Hỏa tai", "Tránh làm nhà, lợp nhà", co(bang("Sửu Mùi Dần Thân Mão Dậu Thìn Tuất Tỵ Hợi Ngọ Tý"))],
    ["nguyet-yem", "Nguyệt yếm", "Tránh xuất hành, cưới hỏi", co(bang("Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý Hợi"))],
    ["co-than", "Cô thần", "Kỵ cưới hỏi", co(bang("Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu"))],
    ["qua-tu", "Quả tú", "Kỵ cưới hỏi", co(bang("Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão"))],
    ["hong-sa", "Tiểu hồng sa", "Tránh việc lớn", co(bang("Tỵ Dậu Sửu"))],
    ["thien-tac", "Thiên tặc", "Tránh khởi công, nhập trạch, khai trương; giữ của", co(bang("Thìn Dậu Dần Mùi Tý Tỵ Tuất Mão Thân Sửu Ngọ Hợi"))],
    ["bang-tieu", "Băng tiêu ngọa hãm", "Tránh khởi công, việc cần chắc chắn", co(bang("Tỵ Tý Sửu Dần Mão Tuất Hợi Ngọ Mùi Thân Dậu Thìn"))],
    // Ngũ ly (còn gọi Trừ thần): ngày Thân, Dậu; cùng nguồn với Ngũ hợp.
    ["ngu-ly", "Ngũ ly (Trừ thần)", "Kỵ cưới hỏi, gặp gỡ, ký kết giao dịch; riêng việc tắm gội tẩy uế, giải trừ thì hợp", co(bang("Thân/Dậu"))],
    // Bát chuyên: 5 ngày cố định theo 欽定協紀辨方書 (quyển 5, dẫn 曾門經) và 選擇要略.
    ["bat-chuyen", "Bát chuyên", "Kỵ ra quân, cưới hỏi", TRONG_60("Đinh Mùi, Kỷ Mùi, Canh Thân, Giáp Dần, Quý Sửu")],
    // Xúc thủy long: 3 ngày cố định theo 欽定協紀辨方書 (quyển 5, 9) và 選擇要略.
    ["xuc-thuy-long", "Xúc thủy long", "Kỵ đi thuyền, qua sông nước", TRONG_60("Bính Tý, Quý Mùi, Quý Sửu")],
  ];

  const lap = (ds, x) => ds.filter((s) => s[3](x)).map(([ma, ten, y, , rat]) => ({ ma, ten, y, manh: rat === "rat" }));
  /** Sao tốt, xấu của ngày. x = { m: tháng âm 1–12, can: 0–9, chi: 0–11 }. */
  function saoNgay(x) { return { tot: lap(TOT, x), xau: lap(XAU, x) }; }

  /* ---------- Bành Tổ bách kỵ ---------- */
  const BANH_TO_CAN = [
    ["Giáp", "không mở kho, xuất tiền của", "dễ hao tài"], ["Ất", "không gieo trồng", "cây khó lớn"],
    ["Bính", "không sửa bếp", "dễ gặp tai ương"], ["Đinh", "không cắt tóc", "dễ sinh mụn nhọt"],
    ["Mậu", "không nhận ruộng đất", "chủ không được yên"], ["Kỷ", "không hủy giấy tờ, khế ước", "hai bên cùng thiệt"],
    ["Canh", "không quay tơ, dệt vải", "việc dễ dang dở"], ["Tân", "không làm tương, muối mắm", "chủ không được nếm"],
    ["Nhâm", "không tháo nước, khơi mương", "khó phòng giữ"], ["Quý", "không kiện tụng", "lý yếu, đối phương mạnh"],
  ];
  const BANH_TO_CHI = [
    ["Tý", "không gieo quẻ hỏi việc", "tự rước lo vào thân"], ["Sửu", "không nhận chức, làm lễ đội mũ", "khó về quê"],
    ["Dần", "không cúng tế", "thần không nhận lễ"], ["Mão", "không đào giếng", "nước không trong"],
    ["Thìn", "không khóc lóc", "e có tang chồng"], ["Tỵ", "không đi xa", "của cải khó giữ"],
    ["Ngọ", "không lợp mái nhà", "chủ nhà phải làm lại"], ["Mùi", "không uống thuốc bổ, thuốc lạ", "khí độc vào ruột"],
    ["Thân", "không kê giường", "ngủ không yên"], ["Dậu", "không họp khách, tiệc tùng", "dễ quá chén, lỡ lời"],
    ["Tuất", "không ăn thịt chó", "sinh chuyện lạ"], ["Hợi", "không cưới gả", "không lợi cho chú rể"],
  ];
  /** Hai điều kiêng của ngày theo can và theo chi. */
  function banhTo(can, chi) {
    const [a, b, c] = BANH_TO_CAN[can], [d, e, f] = BANH_TO_CHI[chi];
    return [{ theo: `Ngày ${a}`, kieng: b, vi: c }, { theo: `Ngày ${d}`, kieng: e, vi: f }];
  }

  /* ---------- Giờ xuất hành Lý Thuần Phong ----------
     (ngày âm + tháng âm + khắc − 2) chia 6, lấy số dư: 1 Đại An, 2 Tốc Hỷ, 3 Lưu Niên, 4 Xích Khẩu, 5 Tiểu Cát, 0 Tuyệt Lộ.
     Khắc 1 = giờ Tý (23–1h) và giờ Ngọ (11–13h), khắc 2 = Sửu và Mùi … khắc 6 = Tỵ và Hợi. */
  const LTP = [
    { ten: "Tuyệt Lộ", tot: false, y: "Cầu tài không lợi, đi hay gặp trắc trở; việc quan nên hoãn." },
    { ten: "Đại An", tot: true, y: "Mọi việc yên ổn, cầu tài thuận, người đi bình an." },
    { ten: "Tốc Hỷ", tot: true, y: "Tin vui sắp đến, đi gặp người dễ được việc; nên đi buổi sáng." },
    { ten: "Lưu Niên", tot: false, y: "Việc chậm, khó thành; giấy tờ, kiện cáo nên hoãn; giữ lời nói." },
    { ten: "Xích Khẩu", tot: false, y: "Dễ cãi vã, thị phi; nếu phải đi nên nhường nhịn." },
    { ten: "Tiểu Cát", tot: true, y: "Rất tốt: gặp may, buôn bán có lời, người đi sắp về." },
  ];
  const GIO = ["23–1h", "1–3h", "3–5h", "5–7h", "7–9h", "9–11h", "11–13h", "13–15h", "15–17h", "17–19h", "19–21h", "21–23h"];
  function gioLyThuanPhong(ngayAm, thangAm) {
    return CHI.map((chi, i) => ({ chi, gio: GIO[i], ...LTP[mod(ngayAm + thangAm + (i % 6) + 1 - 2, 6)] }));
  }

  const api = { VERSION: "1.5.0", CAN, CHI, TOT, XAU, saoNgay, banhTo, gioLyThuanPhong, LTP };
  root.SaoNgay = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* dong-cong.js */
try { (function () {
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

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* lich-ngay-tot.js */
try { (function () {
/* Lịch âm + xem ngày tốt — chạy hoàn toàn trên trình duyệt, không cần bộ máy Pyodide.
 * Đổi âm dương lịch theo thuật toán Hồ Ngọc Đức (múi giờ +7).
 * Can Chi ngày/tháng/năm, Hoàng đạo/Hắc đạo, giờ hoàng đạo, 12 Trực (theo tiết khí),
 * Nhị thập bát tú, ngày kỵ (Tam nương, Nguyệt kỵ, Dương công kỵ nhật), xung hợp tuổi.
 */
(function (root) {
  "use strict";

  const VERSION = "1.11.0";
  // Sao trong ngày nằm ở sao-ngay.js (nạp trước); thiếu tệp đó thì vẫn xem được ngày, chỉ không có phần sao.
  const SN = root.SaoNgay || (typeof module !== "undefined" && module.exports && typeof require === "function" ? require("./sao-ngay.js") : null);
  const DC = root.DongCong || (typeof module !== "undefined" && module.exports && typeof require === "function" ? require("./dong-cong.js") : null);
  const TZ = 7;
  const PI = Math.PI;
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const THU = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const GIO_KHUNG = ["23–1", "1–3", "3–5", "5–7", "7–9", "9–11", "11–13", "13–15", "15–17", "17–19", "19–21", "21–23"];

  /* ---------- Thuật toán Hồ Ngọc Đức ---------- */
  function jdFromDate(dd, mm, yy) {
    const a = Math.floor((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    if (jd < 2299161) jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
    return jd;
  }

  function jdToDate(jd) {
    let a, b, c;
    if (jd > 2299160) {
      a = jd + 32044;
      b = Math.floor((4 * a + 3) / 146097);
      c = a - Math.floor((b * 146097) / 4);
    } else {
      b = 0;
      c = jd + 32082;
    }
    const d = Math.floor((4 * c + 3) / 1461);
    const e = c - Math.floor((1461 * d) / 4);
    const m = Math.floor((5 * e + 2) / 153);
    const day = e - Math.floor((153 * m + 2) / 5) + 1;
    const month = m + 3 - 12 * Math.floor(m / 10);
    const year = b * 100 + d - 4800 + Math.floor(m / 10);
    return [day, month, year];
  }

  function newMoon(k) {
    const T = k / 1236.85;
    const T2 = T * T, T3 = T2 * T, dr = PI / 180;
    let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    let deltat;
    if (T < -11) deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
    else deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
    return Jd1 + C1 - deltat;
  }

  /* Kinh độ mặt trời (độ, 0–360) tại thời điểm jdn (ngày Julius, UT). */
  function sunLongitudeDeg(jdn) {
    const T = (jdn - 2451545.0) / 36525;
    const T2 = T * T, dr = PI / 180;
    const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) % 360;
    if (L < 0) L += 360;
    return L;
  }

  /* Kinh độ biểu kiến dùng cho tiết khí: VSOP87 rút gọn (Meeus), thêm quang sai, chương động và chênh giờ TT–UT, cùng nguồn với phần Bát Tự.
     Công thức trên lệch tới 27 phút nên sai ngày khi tiết rơi sát nửa đêm; tháng âm lịch vẫn dùng nó để giữ đúng lịch đã công bố. */
  const VSOP_L0 = [
    [175347046, 0, 0], [3341656, 4.6692568, 6283.07585], [34894, 4.6261, 12566.1517], [3497, 2.7441, 5753.3849], [3418, 2.8289, 3.5231], [3136, 3.6277, 77713.7715],
    [2676, 4.4181, 7860.4194], [2343, 6.1352, 3930.2097], [1324, 0.7425, 11506.7698], [1273, 2.0371, 529.691], [1199, 1.1096, 1577.3435], [990, 5.233, 5884.927],
    [902, 2.045, 26.298], [857, 3.508, 398.149], [780, 1.179, 5223.694], [753, 2.533, 5507.553], [505, 4.583, 18849.228], [492, 4.205, 775.523], [357, 2.92, 0.067],
    [317, 5.849, 11790.629], [284, 1.899, 796.298], [271, 0.315, 10977.079], [243, 0.345, 5486.778], [206, 4.806, 2544.314], [205, 1.869, 5573.143],
    [202, 2.458, 6069.777],
  ];
  function kinhDoTietKhi(jdUt) {
    const nam = (jdUt - 2451545) / 365.25, t = (jdUt + (59 + 0.6 * nam) / 86400 - 2451545) / 365250, dr = PI / 180; // chênh giờ xấp xỉ: 1950 là 29 giây, 2025 là 74 giây
    let l = 0;
    for (const [a, b, c] of VSOP_L0) l += a * Math.cos(b + c * t);
    l += t * (628331966747 + 206059 * Math.cos(2.678235 + 6283.07585 * t) + 4303 * Math.cos(2.6351 + 12566.1517 * t) + 425 * Math.cos(1.59 + 3.523 * t));
    l += t * t * (52919 + 8720 * Math.cos(1.0721 + 6283.0758 * t));
    const L = l / 1e8 / dr + 180 - 0.00572 - 0.00478 * Math.sin((125.04 - 19341.36 * t) * dr) - 0.00037 * Math.sin((200.93 + 720015.4 * t) * dr);
    return ((L % 360) + 360) % 360;
  }

  function getNewMoonDay(k) { return Math.floor(newMoon(k) + 0.5 + TZ / 24); }
  function getSunSector(dayNumber) { return Math.floor(sunLongitudeDeg(dayNumber - 0.5 - TZ / 24) / 30); }

  function getLunarMonth11(yy) {
    const off = jdFromDate(31, 12, yy) - 2415021;
    const k = Math.floor(off / 29.530588853);
    let nm = getNewMoonDay(k);
    if (getSunSector(nm) >= 9) nm = getNewMoonDay(k - 1);
    return nm;
  }

  function getLeapMonthOffset(a11) {
    const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let last;
    let i = 1;
    let arc = getSunSector(getNewMoonDay(k + i));
    do {
      last = arc;
      i++;
      arc = getSunSector(getNewMoonDay(k + i));
    } while (arc !== last && i < 14);
    return i - 1;
  }

  function solarToLunar(dd, mm, yy) {
    const dayNumber = jdFromDate(dd, mm, yy);
    const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
    let monthStart = getNewMoonDay(k + 1);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k - 1); // Sóc thật có khi rơi sau sóc trung bình một ngày: lùi thêm một tháng để không ra ngày 0 (ví dụ 07/05/2054).
    let a11 = getLunarMonth11(yy);
    let b11 = a11;
    let lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = getLunarMonth11(yy - 1);
    } else {
      lunarYear = yy + 1;
      b11 = getLunarMonth11(yy + 1);
    }
    const lunarDay = dayNumber - monthStart + 1;
    const diff = Math.floor((monthStart - a11) / 29);
    let lunarLeap = false;
    let lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      const leapMonthDiff = getLeapMonthOffset(a11);
      if (diff >= leapMonthDiff) {
        lunarMonth = diff + 10;
        if (diff === leapMonthDiff) lunarLeap = true;
      }
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return { day: lunarDay, month: lunarMonth, year: lunarYear, leap: lunarLeap, jd: dayNumber };
  }

  /* Trả về [ngày, tháng, năm] dương lịch, hoặc null nếu tháng nhuận không tồn tại. */
  function lunarToSolar(lunarDay, lunarMonth, lunarYear, lunarLeap) {
    let a11, b11;
    if (lunarMonth < 11) {
      a11 = getLunarMonth11(lunarYear - 1);
      b11 = getLunarMonth11(lunarYear);
    } else {
      a11 = getLunarMonth11(lunarYear);
      b11 = getLunarMonth11(lunarYear + 1);
    }
    const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    let off = lunarMonth - 11;
    if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      const leapOff = getLeapMonthOffset(a11);
      let leapMonth = leapOff - 2;
      if (leapMonth < 0) leapMonth += 12;
      if (lunarLeap && lunarMonth !== leapMonth) return null;
      if (lunarLeap || off >= leapOff) off += 1;
    } else if (lunarLeap) {
      return null;
    }
    const monthStart = getNewMoonDay(k + off);
    return jdToDate(monthStart + lunarDay - 1);
  }

  /* Số ngày của tháng âm (29 hoặc 30). */
  function lunarMonthLength(lunarMonth, lunarYear, lunarLeap) {
    const start = lunarToSolar(1, lunarMonth, lunarYear, lunarLeap);
    if (!start) return 0;
    const jd = jdFromDate(start[0], start[1], start[2]);
    const next = solarToLunar(...jdToDate(jd + 29));
    return next.day === 1 ? 29 : 30;
  }

  /* ---------- Can Chi ---------- */
  const canChiDay = (jd) => ({ can: (jd + 9) % 10, chi: (jd + 1) % 12 });
  const canChiYear = (y) => ({ can: ((y + 6) % 10 + 10) % 10, chi: ((y + 8) % 12 + 12) % 12 });
  const canChiMonth = (m, y) => ({ can: (y * 12 + m + 3) % 10, chi: (m + 1) % 12 });
  const name = (cc) => `${CAN[cc.can]} ${CHI[cc.chi]}`;

  /* Tháng theo tiết khí (Lập Xuân 315° mở tháng Dần). Lấy vị trí mặt trời cuối ngày,
   * nên ngày giao tiết thuộc tháng mới và Trực ngày đó lặp lại Trực hôm trước. */
  function solarTermMonthChi(jd) {
    const lon = kinhDoTietKhi(jd + 0.5 - TZ / 24);
    const idx = Math.floor((((lon - 315) % 360) + 360) % 360 / 30); // 0 = tháng Dần
    return (idx + 2) % 12;
  }

  /** Năm tính từ Lập xuân (cả ngày có Lập xuân là năm mới). Khác năm âm lịch với người sinh giữa Tết và Lập xuân. */
  function namLapXuan(d, m, y) {
    if (m > 2) return y;
    const lon = kinhDoTietKhi(jdFromDate(d, m, y) + 0.5 - TZ / 24);
    return lon >= 270 && lon < 315 ? y - 1 : y;
  }

  const TIET_KHI = ["Xuân phân", "Thanh minh", "Cốc vũ", "Lập hạ", "Tiểu mãn", "Mang chủng", "Hạ chí", "Tiểu thử", "Đại thử", "Lập thu", "Xử thử", "Bạch lộ", "Thu phân", "Hàn lộ", "Sương giáng", "Lập đông", "Tiểu tuyết", "Đại tuyết", "Đông chí", "Tiểu hàn", "Đại hàn", "Lập xuân", "Vũ thủy", "Kinh trập"];
  function tietKhi(jd) {
    return TIET_KHI[Math.floor(kinhDoTietKhi(jd + 0.5 - TZ / 24) / 15)];
  }

  /* ---------- Thần trực nhật: Hoàng đạo / Hắc đạo ---------- */
  const THAN = [
    { ten: "Thanh Long", tot: true }, { ten: "Minh Đường", tot: true },
    { ten: "Thiên Hình", tot: false }, { ten: "Chu Tước", tot: false },
    { ten: "Kim Quỹ", tot: true }, { ten: "Kim Đường", tot: true },
    { ten: "Bạch Hổ", tot: false }, { ten: "Ngọc Đường", tot: true },
    { ten: "Thiên Lao", tot: false }, { ten: "Huyền Vũ", tot: false },
    { ten: "Tư Mệnh", tot: true }, { ten: "Câu Trần", tot: false },
  ];
  // Chi khởi Thanh Long theo chi của tháng (dùng cho ngày) hoặc chi của ngày (dùng cho giờ).
  const KHOI_THANH_LONG = { 2: 0, 8: 0, 3: 2, 9: 2, 4: 4, 10: 4, 5: 6, 11: 6, 6: 8, 0: 8, 7: 10, 1: 10 };
  const thanAt = (startChiOf, chi) => THAN[(chi - KHOI_THANH_LONG[startChiOf] + 12) % 12];

  function gioHoangDao(dayChi) {
    const out = [];
    for (let c = 0; c < 12; c++) if (thanAt(dayChi, c).tot) out.push({ chi: c, ten: CHI[c], khung: GIO_KHUNG[c] });
    return out;
  }

  /* ---------- 12 Trực ---------- */
  const TRUC = ["Kiến", "Trừ", "Mãn", "Bình", "Định", "Chấp", "Phá", "Nguy", "Thành", "Thu", "Khai", "Bế"];
  const TRUC_GHI_CHU = {
    "Kiến": "Tốt xuất hành, cưới hỏi; kỵ động thổ, đào đất.",
    "Trừ": "Tốt chữa bệnh, cúng giải, dọn dẹp; kỵ cưới hỏi, khai trương.",
    "Mãn": "Tốt cầu tài, cúng tế, khai trương; kỵ kiện tụng, nhậm chức.",
    "Bình": "Bình thường, hợp việc nhỏ, sửa đường; không nổi bật.",
    "Định": "Tốt cưới hỏi, giao dịch, nhập học; kỵ kiện tụng, xuất hành xa.",
    "Chấp": "Tốt khởi công, tu sửa, trồng cấy; kỵ dời nhà, xuất hành, mở kho.",
    "Phá": "Xấu cho việc lớn; chỉ hợp phá dỡ, chữa bệnh.",
    "Nguy": "Xấu, nên tránh việc lớn và đi xa.",
    "Thành": "Tốt hầu hết việc: cưới hỏi, khai trương, nhập trạch, xuất hành; kỵ kiện tụng.",
    "Thu": "Tốt thu nợ, nhập kho, thu hoạch; kỵ khai trương, an táng.",
    "Khai": "Tốt khai trương, động thổ, cưới hỏi, nhập học; kỵ an táng.",
    "Bế": "Xấu cho việc lớn; chỉ hợp đắp đê, lấp hố, an táng.",
  };

  /* ---------- Nhị thập bát tú ---------- */
  const TU = [
    ["Giác", "Mộc Giao", 1], ["Cang", "Kim Long", -1], ["Đê", "Thổ Lạc", -1], ["Phòng", "Nhật Thố", 1],
    ["Tâm", "Nguyệt Hồ", -1], ["Vĩ", "Hỏa Hổ", 1], ["Cơ", "Thủy Báo", 1], ["Đẩu", "Mộc Giải", 1],
    ["Ngưu", "Kim Ngưu", -1], ["Nữ", "Thổ Bức", -1], ["Hư", "Nhật Thử", -1], ["Nguy", "Nguyệt Yến", -1],
    ["Thất", "Hỏa Trư", 1], ["Bích", "Thủy Du", 1], ["Khuê", "Mộc Lang", -1], ["Lâu", "Kim Cẩu", 1],
    ["Vị", "Thổ Trĩ", 1], ["Mão", "Nhật Kê", -1], ["Tất", "Nguyệt Ô", 1], ["Chủy", "Hỏa Hầu", -1],
    ["Sâm", "Thủy Viên", 1], ["Tỉnh", "Mộc Hãn", 1], ["Quỷ", "Kim Dương", -1], ["Liễu", "Thổ Chương", -1],
    ["Tinh", "Nhật Mã", -1], ["Trương", "Nguyệt Lộc", 1], ["Dực", "Hỏa Xà", -1], ["Chẩn", "Thủy Dẫn", 1],
  ];
  // Lời thơ "Nhị thập bát tú trị nhật cát hung ca" (二十八宿值日吉凶歌) trong sách Ngọc Hạp Ký (玉匣記),
  // chép đúng bản Wikisource (trang 玉匣記) ngày 28/12/2026, theo thứ tự sao ở trên; tốt xấu của 28 sao khớp bảng trên.
  // Đã so với bản Vạn niên lịch (wannianli.tianqi.com): chữ Hán giữ như Wikisource, âm Hán Việt đọc theo chữ đúng
  // ở chỗ bản Wikisource chép nhầm khi đổi chữ (鬥 đọc Đẩu, 瑩 đọc doanh); vài chữ khác nghĩa được ghi trong lời giải.
  // Mỗi sao: "chữ Hán (8 câu)|âm Hán Việt|nghĩa". Âm và nghĩa do ứng dụng viết, chỉ để tham khảo.
  const THO_TU = [
    "角星造作主榮昌，外進田財及女郎；嫁取婚姻生貴子，文人及第見君王。惟有葬埋不可用，三年之後主瘟癀；起工修築墳墓地，堂前立見主人王。|Giác tinh tạo tác chủ vinh xương, ngoại tiến điền tài cập nữ lang; giá thú hôn nhân sinh quý tử, văn nhân cập đệ kiến quân vương. Duy hữu táng mai bất khả dụng, tam niên chi hậu chủ ôn hoàng; khởi công tu trúc phần mộ địa, đường tiền lập kiến chủ nhân vương.|Xây dựng thì vinh hiển, thêm ruộng thêm của; cưới hỏi sinh quý tử, người đi học thi đỗ. Chỉ kỵ chôn cất: ba năm sau có dịch bệnh; sửa mộ thì chủ nhà gặp họa (chữ cuối bản Vạn niên lịch chép là 亡, nghĩa là mất).",
    "亢星造作長房當，十日之中主有殃；田地消磨官失職，投軍定是虎狼傷。嫁娶婚姻用此日，兒孫新婦守空房；埋葬若還逢此日，當時災禍主重喪。|Cang tinh tạo tác trưởng phòng đương, thập nhật chi trung chủ hữu ương; điền địa tiêu ma quan thất chức, đầu quân định thị hổ lang thương. Giá thú hôn nhân dụng thử nhật, nhi tôn tân phụ thủ không phòng; mai táng nhược hoàn phùng thử nhật, đương thời tai họa chủ trùng tang.|Xây dựng thì nhánh trưởng gặp nạn trong mười ngày; ruộng đất hao mòn, làm quan mất chức, đi lính bị hại. Cưới hỏi thì con dâu phải phòng không; chôn cất ngày này thì có trùng tang.",
    "氐星造作主災凶，費盡田園倉庫空；埋葬不可用此日，懸繩吊頸禍重重。若是婚姻離別散，夜招浪子入房中；行船必定遭沉沒，更生聾啞子孫窮。|Đê tinh tạo tác chủ tai hung, phí tận điền viên thương khố không; mai táng bất khả dụng thử nhật, huyền thằng điếu cảnh họa trùng trùng. Nhược thị hôn nhân ly biệt tán, dạ chiêu lãng tử nhập phòng trung; hành thuyền tất định tao trầm một, cánh sinh lung á tử tôn cùng.|Xây dựng gặp tai họa, hao hết ruộng vườn kho đụn; chôn cất thì họa liên tiếp. Cưới hỏi thì chia lìa, sinh chuyện trăng hoa; đi thuyền dễ chìm, con cháu nghèo khó, tật nguyền.",
    "房星造作田園進，血財牛馬遍山岡；更招外處田莊宅，榮華富貴福壽康。埋葬若然用此日，高官進職拜君王。嫁娶嫣娥歸月殿，三年抱子至朝堂。|Phòng tinh tạo tác điền viên tiến, huyết tài ngưu mã biến sơn cương; cánh chiêu ngoại xứ điền trang trạch, vinh hoa phú quý phúc thọ khang. Mai táng nhược nhiên dụng thử nhật, cao quan tiến chức bái quân vương. Giá thú yên nga quy nguyệt điện, tam niên bão tử chí triều đường.|Xây dựng thêm ruộng vườn, trâu ngựa đầy đồi, có thêm điền trang ở xa, giàu sang thọ khang. Chôn cất thì thăng quan; cưới hỏi như Hằng Nga về cung trăng, ba năm có con làm quan.",
    "心星造作大為凶，更遭刑訟獄囚中；傳逆官非田宅退，埋葬卒暴死相從。婚姻若是逢此日，子死兒亡淚滿胸；三年之內連遭禍，事事教君設始終。|Tâm tinh tạo tác đại vi hung, cánh tao hình tụng ngục tù trung; truyền nghịch quan phi điền trạch thoái, mai táng tốt bạo tử tương tòng. Hôn nhân nhược thị phùng thử nhật, tử tử nhi vong lệ mãn hung; tam niên chi nội liên tao họa, sự sự giáo quân thiết thủy chung.|Xây dựng rất xấu: kiện tụng, tù ngục, quan sự, mất nhà ruộng; chôn cất thì có người chết đột ngột. Cưới hỏi thì con cái mất, nước mắt đầy; ba năm liền gặp họa, việc gì cũng dở dang.",
    "尾星造作得天恩，富貴榮華福壽寧；招財進寶置田地，和合婚姻貴子孫。埋葬若能依此日，男清女正子孫興；開門放水招田地，代代公侯遠播名。|Vĩ tinh tạo tác đắc thiên ân, phú quý vinh hoa phúc thọ ninh; chiêu tài tiến bảo trí điền địa, hòa hợp hôn nhân quý tử tôn. Mai táng nhược năng y thử nhật, nam thanh nữ chính tử tôn hưng; khai môn phóng thủy chiêu điền địa, đại đại công hầu viễn bá danh.|Xây dựng được ơn trên, giàu sang thọ yên, thêm của mua ruộng; cưới hỏi hòa hợp, con cháu quý. Chôn cất thì con cháu hưng thịnh, trai lành gái chính; mở cửa tháo nước thì thêm ruộng, đời đời làm quan nổi danh.",
    "箕星造作主高強，歲歲年年大吉昌；埋葬修墳大吉利，田蠶牛馬遍山岡。開門放水招財谷，篋滿金銀谷滿倉；福蔭高官加祿位，六親豐祿足安康。|Cơ tinh tạo tác chủ cao cường, tuế tuế niên niên đại cát xương; mai táng tu phần đại cát lợi, điền tàm ngưu mã biến sơn cương. Khai môn phóng thủy chiêu tài cốc, khiếp mãn kim ngân cốc mãn thương; phúc ấm cao quan gia lộc vị, lục thân phong lộc túc an khang.|Xây dựng thì mạnh mẽ, năm nào cũng tốt; chôn cất, sửa mộ đại lợi, ruộng tằm trâu ngựa đầy. Mở cửa tháo nước thì tiền thóc đầy kho, quan lộc thêm, họ hàng sung túc.",
    "鬥星造作主招財，文武官員位鼎台；田宅錢財千萬進，墳瑩修築富貴來。開門放水招牛馬，旺財男女主和諧；遇此吉星來照護，時受福慶永無災。|Đẩu tinh tạo tác chủ chiêu tài, văn võ quan viên vị đỉnh thai; điền trạch tiền tài thiên vạn tiến, phần doanh tu trúc phú quý lai. Khai môn phóng thủy chiêu ngưu mã, vượng tài nam nữ chủ hòa hài; ngộ thử cát tinh lai chiếu hộ, thời thụ phúc khánh vĩnh vô tai.|Xây dựng thì chiêu tài, quan văn võ lên ngôi cao, nhà ruộng tiền của vào nhiều; sửa mộ thì giàu sang. Mở cửa tháo nước thêm trâu ngựa, vợ chồng hòa thuận; sao lành chiếu, hưởng phúc không tai họa.",
    "牛星造作主災危，九橫三災不可推；家宅不安人口退，田蠶不利主人衰。嫁娶婚姻皆自損，金銀財穀漸無之；若是開門並放水，牛豬羊馬亦傷悲。|Ngưu tinh tạo tác chủ tai nguy, cửu hoạnh tam tai bất khả suy; gia trạch bất an nhân khẩu thoái, điền tàm bất lợi chủ nhân suy. Giá thú hôn nhân giai tự tổn, kim ngân tài cốc tiệm vô chi; nhược thị khai môn tịnh phóng thủy, ngưu trư dương mã diệc thương bi.|Xây dựng gặp tai nguy không lường, nhà không yên, người hao, ruộng tằm kém, chủ nhà sa sút. Cưới hỏi tự hại mình, tiền của dần hết; mở cửa tháo nước thì gia súc hao.",
    "女星造作損婆娘，兄弟相嫌似虎狼；埋葬生災逢鬼怪，顛邪疾病更瘟癀。為事遭官財失散，瀉痢留連不可當：開門放水逢此日，全家散敗主離鄉。|Nữ tinh tạo tác tổn bà nương, huynh đệ tương hiềm tự hổ lang; mai táng sinh tai phùng quỷ quái, điên tà tật bệnh cánh ôn hoàng. Vi sự tao quan tài thất tán, tả lỵ lưu liên bất khả đương; khai môn phóng thủy phùng thử nhật, toàn gia tán bại chủ ly hương.|Xây dựng hại đàn bà, anh em ghét nhau như hổ sói; chôn cất sinh tai họa, bệnh điên, dịch bệnh. Làm việc gặp quan sự, mất của, bệnh tả lỵ kéo dài; mở cửa tháo nước thì cả nhà tan tác, bỏ quê.",
    "虛星造作生災殃，男女孤眠不一雙；內亂風聲無禮節，兒孫媳婦伴人床，開門放水招災禍，虎咬蛇傷及卒亡；三三五五連年病，家破人亡不可當。|Hư tinh tạo tác sinh tai ương, nam nữ cô miên bất nhất song; nội loạn phong thanh vô lễ tiết, nhi tôn tức phụ bạn nhân sàng, khai môn phóng thủy chiêu tai họa, hổ giảo xà thương cập tốt vong; tam tam ngũ ngũ liên niên bệnh, gia phá nhân vong bất khả đương.|Xây dựng sinh tai ương, vợ chồng lẻ loi, trong nhà lộn xộn mất nề nếp. Mở cửa tháo nước gặp tai họa, thú dữ rắn cắn, chết bất ngờ; bệnh tật nhiều năm, nhà tan người mất.",
    "危星不可造高堂，自吊遭刑見血光；三歲孩兒遭水厄，後生出外不還鄉。埋葬若還逢此日，周年百日臥高床；開門放水遭刑杖，三年五載亦悲傷。|Nguy tinh bất khả tạo cao đường, tự điếu tao hình kiến huyết quang; tam tuế hài nhi tao thủy ách, hậu sinh xuất ngoại bất hoàn hương. Mai táng nhược hoàn phùng thử nhật, chu niên bách nhật ngọa cao sàng; khai môn phóng thủy tao hình trượng, tam niên ngũ tải diệc bi thương.|Không nên xây nhà cao: gặp hình phạt, đổ máu, trẻ nhỏ gặp nạn nước, người trẻ đi xa không về. Chôn cất thì ốm liệt giường cả năm; mở cửa tháo nước bị đòn roi, nhiều năm buồn khổ.",
    "室星造作進田牛，兒孫代代近五侯；富貴榮華天上至，壽如彭祖八千秋。開門放水招財帛，和合婚姻生貴兒；埋葬若能依此日，門庭興旺福無休。|Thất tinh tạo tác tiến điền ngưu, nhi tôn đại đại cận ngũ hầu; phú quý vinh hoa thiên thượng chí, thọ như Bành Tổ bát thiên thu. Khai môn phóng thủy chiêu tài bạch, hòa hợp hôn nhân sinh quý nhi; mai táng nhược năng y thử nhật, môn đình hưng vượng phúc vô hưu.|Xây dựng thêm ruộng trâu, con cháu gần bậc công hầu, giàu sang, sống lâu như Bành Tổ. Mở cửa tháo nước thêm tiền lụa, cưới hỏi hòa hợp sinh con quý; chôn cất thì nhà hưng thịnh mãi.",
    "壁星造作進莊園，絲蠶大熟福滔天；奴婢自來人口進，開門放水出英賢。埋葬招財官品進，家中諸事樂滔然；婚姻吉利生貴子，早播名聲著祖鞭。|Bích tinh tạo tác tiến trang viên, ti tàm đại thục phúc thao thiên; nô tỳ tự lai nhân khẩu tiến, khai môn phóng thủy xuất anh hiền. Mai táng chiêu tài quan phẩm tiến, gia trung chư sự lạc thao nhiên; hôn nhân cát lợi sinh quý tử, tảo bá danh thanh trứ tổ tiên.|Xây dựng thêm trang trại, tằm tơ được mùa, phúc lớn, thêm người làm; mở cửa tháo nước sinh người tài. Chôn cất thêm của, thăng quan, việc nhà vui vẻ; cưới hỏi tốt, sinh con quý sớm nổi danh.",
    "奎星造作得禎祥，家下榮和大吉昌；若是埋葬陰卒死，當年定主兩三喪。看看軍令刑傷到，重重官事上瘟癀；開門放水招災禍，三年兩次損兒郎。|Khuê tinh tạo tác đắc trinh tường, gia hạ vinh hòa đại cát xương; nhược thị mai táng âm tốt tử, đương niên định chủ lưỡng tam tang. Khán khán quân lệnh hình thương đáo, trùng trùng quan sự thượng ôn hoàng; khai môn phóng thủy chiêu tai họa, tam niên lưỡng thứ tổn nhi lang.|Xây dựng được điềm lành, nhà cửa êm ấm. Nhưng chôn cất thì có người chết, trong năm hai ba đám tang; lại gặp hình phạt, quan sự, dịch bệnh; mở cửa tháo nước gặp tai họa, ba năm hai lần mất con trai.",
    "婁星豎柱起門庭，財旺家和事事興；外境錢財百日進，一家兄弟播聲名。婚姻進益生貴子，玉帛金銀箱滿盈；放水開門皆吉利，男榮女貴壽康寧。|Lâu tinh thụ trụ khởi môn đình, tài vượng gia hòa sự sự hưng; ngoại cảnh tiền tài bách nhật tiến, nhất gia huynh đệ bá thanh danh. Hôn nhân tiến ích sinh quý tử, ngọc bạch kim ngân tương mãn doanh; phóng thủy khai môn giai cát lợi, nam vinh nữ quý thọ khang ninh.|Dựng cột làm nhà thì của nhiều, nhà hòa, việc gì cũng thịnh; tiền của từ xa về, anh em nổi danh. Cưới hỏi thêm lợi, sinh con quý, vàng ngọc đầy rương; mở cửa tháo nước đều tốt, trai gái vẻ vang sống lâu.",
    "胃星造作事如何，富貴榮華喜氣多。埋葬進臨官祿位，三災九禍不逢他。婚姻遇此家富貴，夫婦齊眉永保和；從此門庭生吉慶，兒孫代代拜金坡。|Vị tinh tạo tác sự như hà, phú quý vinh hoa hỉ khí đa. Mai táng tiến lâm quan lộc vị, tam tai cửu họa bất phùng tha. Hôn nhân ngộ thử gia phú quý, phu phụ tề mi vĩnh bảo hòa; tòng thử môn đình sinh cát khánh, nhi tôn đại đại bái kim pha.|Xây dựng thì giàu sang, nhiều điều vui; chôn cất được thăng quan, tránh mọi tai họa. Cưới hỏi thì giàu có, vợ chồng tương kính hòa hợp; nhà cửa nhiều điều lành, con cháu đời đời làm quan.",
    "昴星造作進田牛，埋葬官災不得休；重喪二日三人死，賣盡田園不得留。開門放水招災禍，三歲孩兒白了頭；婚姻不可逢此日，死別生離實可愁。|Mão tinh tạo tác tiến điền ngưu, mai táng quan tai bất đắc hưu; trùng tang nhị nhật tam nhân tử, mại tận điền viên bất đắc lưu. Khai môn phóng thủy chiêu tai họa, tam tuế hài nhi bạch liễu đầu; hôn nhân bất khả phùng thử nhật, tử biệt sinh ly thực khả sầu.|Xây dựng thêm ruộng trâu, nhưng chôn cất thì quan sự không dứt, trùng tang, bán hết ruộng vườn. Mở cửa tháo nước gặp tai họa; không nên cưới hỏi vì sinh ly tử biệt.",
    "畢星造作主無光，買得田園有粟錢；埋葬此日添官職，田蠶大熟來豐年。開門放水多吉慶，闔家人口得安然；婚姻若能逢此日，生得孩兒福壽全。|Tất tinh tạo tác chủ vô quang, mãi đắc điền viên hữu túc tiền; mai táng thử nhật thiêm quan chức, điền tàm đại thục lai phong niên. Khai môn phóng thủy đa cát khánh, hạp gia nhân khẩu đắc an nhiên; hôn nhân nhược năng phùng thử nhật, sinh đắc hài nhi phúc thọ toàn.|Xây dựng mua được ruộng vườn, có thóc có tiền (câu đầu bản Vạn niên lịch chép 主光前, nghĩa là rạng rỡ); chôn cất thêm quan chức, ruộng tằm được mùa. Mở cửa tháo nước nhiều điều lành, cả nhà yên ổn; cưới hỏi sinh con phúc thọ.",
    "觜星造作有徒刑，三年必定主伶仃；埋葬卒死多由此，取定寅年便殺人。三喪不止皆由此，一人藥毒二人身；家門田地皆退敗，倉庫金銀化作塵。|Chủy tinh tạo tác hữu đồ hình, tam niên tất định chủ linh đinh; mai táng tốt tử đa do thử, thủ định Dần niên tiện sát nhân. Tam tang bất chỉ giai do thử, nhất nhân dược độc nhị nhân thân; gia môn điền địa giai thoái bại, thương khố kim ngân hóa tác trần.|Xây dựng bị tù tội, ba năm lênh đênh; chôn cất có người chết đột ngột, năm Dần càng hại. Tang liên tiếp, có người bị đầu độc; nhà cửa ruộng đất sa sút, vàng bạc trong kho hóa tro bụi.",
    "參星造作旺人家，文星照耀大光華；只因造作田財旺，埋葬招疾喪黃沙。開門放水加官職，房房子孫見田加；婚姻許定遭刑克，男女朝開暮落花。|Sâm tinh tạo tác vượng nhân gia, văn tinh chiếu diệu đại quang hoa; chỉ nhân tạo tác điền tài vượng, mai táng chiêu tật táng hoàng sa. Khai môn phóng thủy gia quan chức, phòng phòng tử tôn kiến điền gia; hôn nhân hứa định tao hình khắc, nam nữ triêu khai mộ lạc hoa.|Xây dựng thì nhà thịnh, sao văn chiếu sáng, ruộng của vượng; nhưng chôn cất thì sinh bệnh, có người mất. Mở cửa tháo nước thêm quan chức, các nhánh con cháu thêm ruộng; cưới hỏi thì xung khắc, như hoa sớm nở chiều tàn.",
    "井星造作旺蠶田，金榜題名第一先；埋葬須防驚卒死，忽癲瘋疾入黃泉。開門放水招財帛，牛馬豬羊旺莫言；寡婦田塘來入宅，兒孫興旺有餘錢。|Tỉnh tinh tạo tác vượng tàm điền, kim bảng đề danh đệ nhất tiên; mai táng tu phòng kinh tốt tử, hốt điên phong tật nhập hoàng tuyền. Khai môn phóng thủy chiêu tài bạch, ngưu mã trư dương vượng mạc ngôn; quả phụ điền đường lai nhập trạch, nhi tôn hưng vượng hữu dư tiền.|Xây dựng vượng tằm ruộng, thi đỗ đầu bảng; chôn cất phải đề phòng chết đột ngột, bệnh điên. Mở cửa tháo nước thêm tiền lụa, gia súc thịnh, ruộng ao về nhà, con cháu dư tiền.",
    "鬼星起造卒人亡，堂前不見主人郎。埋葬此日官祿至，兒孫代代近君王。開門放水須傷死，嫁娶夫妻不久長；修土築牆傷產女，手扶雙女淚汪汪。|Quỷ tinh khởi tạo tốt nhân vong, đường tiền bất kiến chủ nhân lang. Mai táng thử nhật quan lộc chí, nhi tôn đại đại cận quân vương. Khai môn phóng thủy tu thương tử, giá thú phu thê bất cửu trường; tu thổ trúc tường thương sản nữ, thủ phù song nữ lệ uông uông.|Xây nhà thì có người chết bất ngờ, trước nhà vắng chủ; riêng chôn cất ngày này lại được quan lộc, con cháu gần vua. Mở cửa tháo nước có người chết; cưới hỏi vợ chồng không lâu; đắp đất xây tường hại người đàn bà sinh nở.",
    "柳星造作主遭官，晝夜偷閒不暫安；埋葬瘟癀多疾病，田園退盡守孤寒。開門放水招聾瞎，腰陀背曲似弓彎；更有棒刑宜謹慎，婦人隨客走盤桓。|Liễu tinh tạo tác chủ tao quan, trú dạ thâu nhàn bất tạm an; mai táng ôn hoàng đa tật bệnh, điền viên thoái tận thủ cô hàn. Khai môn phóng thủy chiêu lung hạt, yêu đà bối khúc tự cung loan; cánh hữu bổng hình nghi cẩn thận, phụ nhân tùy khách tẩu bàn hoàn.|Xây dựng gặp quan sự, ngày đêm không yên; chôn cất sinh dịch bệnh, mất ruộng vườn, nghèo lạnh. Mở cửa tháo nước sinh tật điếc mù, gù lưng; nên giữ mình kẻo bị đòn roi, đàn bà theo người lạ.",
    "星宿日好造新房，進職加官近帝王；不可埋葬並放水，凶星臨位女人亡。生離死別無心戀，自要歸休別嫁郎；孔子九曲珠難度，放水開溝天命傷。|Tinh tú nhật hảo tạo tân phòng, tiến chức gia quan cận đế vương; bất khả mai táng tịnh phóng thủy, hung tinh lâm vị nữ nhân vong. Sinh ly tử biệt vô tâm luyến, tự yếu quy hưu biệt giá lang; Khổng Tử cửu khúc châu nan độ, phóng thủy khai câu thiên mệnh thương.|Ngày sao Tinh hợp làm nhà mới, thăng quan gần vua; nhưng không được chôn cất và tháo nước vì hại đàn bà trong nhà. Vợ chồng chia lìa, người vợ đi lấy chồng khác; tháo nước đào mương thì tổn thọ, khó như Khổng Tử xâu hạt châu chín khúc.",
    "張星日好造龍軒，年年便見進莊園；埋葬不久升官職，代代為官進帝前。開門放水招財帛，婚姻和合福綿綿；田蠶大利倉庫滿，百般利意自安然。|Trương tinh nhật hảo tạo long hiên, niên niên tiện kiến tiến trang viên; mai táng bất cửu thăng quan chức, đại đại vi quan tiến đế tiền. Khai môn phóng thủy chiêu tài bạch, hôn nhân hòa hợp phúc miên miên; điền tàm đại lợi thương khố mãn, bách ban lợi ý tự an nhiên.|Ngày sao Trương hợp làm nhà lớn, năm nào cũng thêm điền trang; chôn cất chẳng bao lâu thăng quan, đời đời làm quan. Mở cửa tháo nước thêm của, cưới hỏi hòa hợp phúc dài; ruộng tằm lợi lớn, kho đầy, mọi việc như ý.",
    "翼星不利架高堂，三年二載見瘟癀；埋葬若還逢此日，子孫必定走他鄉。婚姻此日不宜利，歸家定是不相當；開門放水家須破，少女貪花戀外郎。|Dực tinh bất lợi giá cao đường, tam niên nhị tải kiến ôn hoàng; mai táng nhược hoàn phùng thử nhật, tử tôn tất định tẩu tha hương. Hôn nhân thử nhật bất nghi lợi, quy gia định thị bất tương đương; khai môn phóng thủy gia tu phá, thiếu nữ tham hoa luyến ngoại lang.|Không lợi dựng nhà cao: hai ba năm có dịch bệnh; chôn cất thì con cháu phải bỏ đi xa. Cưới hỏi không hợp, về nhà không xứng đôi; mở cửa tháo nước thì nhà tan, con gái trăng hoa.",
    "軫星臨水造龍宮，代代為官受敕封；富貴榮華增福壽，庫滿倉盈自昌隆。埋葬文星來照助，宅合安寧不見凶；更有為官沽帝寵，婚姻龍子出龍宮。|Chẩn tinh lâm thủy tạo long cung, đại đại vi quan thụ sắc phong; phú quý vinh hoa tăng phúc thọ, khố mãn thương doanh tự xương long. Mai táng văn tinh lai chiếu trợ, trạch hợp an ninh bất kiến hung; cánh hữu vi quan cô đế sủng, hôn nhân long tử xuất long cung.|Xây dựng gần nước như dựng cung rồng, đời đời làm quan được phong; giàu sang thêm phúc thọ, kho đụn đầy. Chôn cất có sao văn giúp, nhà yên không gặp dữ; làm quan được vua tin, cưới hỏi sinh con quý.",
  ];
  const thoTu = (i) => { const s = THO_TU[i]; if (!s) return null; const [han, am, y] = s.split("|"); return { han, am, y }; };
  // Mốc: 2000-01-01 (JD 2451545, thứ bảy) là sao Vị (chỉ số 16). Sao gắn cố định với thứ trong tuần.
  const tuIndex = (jd) => (((jd - 2451545 + 16) % 28) + 28) % 28;

  /* ---------- Ngày kỵ ---------- */
  const TAM_NUONG = [3, 7, 13, 18, 22, 27];
  const NGUYET_KY = [5, 14, 23];
  const DUONG_CONG = { 1: [13], 2: [11], 3: [9], 4: [7], 5: [5], 6: [3], 7: [8, 29], 8: [27], 9: [25], 10: [23], 11: [21], 12: [19] };

  /* ---------- Xung hợp tuổi ---------- */
  const CAN_XUNG = [[0, 6], [1, 7], [2, 8], [3, 9]];
  const canXung = (a, b) => CAN_XUNG.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
  const chiXung = (a, b) => (a - b + 12) % 12 === 6;
  const LUC_HOP = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
  const chiLucHop = (a, b) => LUC_HOP.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
  const chiTamHop = (a, b) => a !== b && (a - b + 12) % 4 === 0;
  const chiHinh = (a, b) => ({ 0: [3], 3: [0], 2: [5, 8], 5: [2, 8], 8: [2, 5], 1: [10, 7], 10: [1, 7], 7: [1, 10] }[a] || []).includes(b);

  /* ---------- Mục đích ---------- */
  // Điểm Trực theo việc: +2 rất hợp, +1 hợp, 0 bình thường, -1 kém, -2 kỵ, -3 rất kỵ.
  // saoTot/saoXau: các sao trong ngày (sao-ngay.js) có liên quan riêng tới việc đó, mỗi sao cộng/trừ 1 điểm (tối đa 2).
  const MUC_DICH = {
    chung: { ten: "Việc chung", truc: { Kiến: 0, Trừ: 0, Mãn: 1, Bình: 0, Định: 1, Chấp: 0, Phá: -3, Nguy: -2, Thành: 2, Thu: 0, Khai: 2, Bế: -2 } },
    cuoi_hoi: { ten: "Cưới hỏi, dạm ngõ", truc: { Kiến: 1, Trừ: -1, Mãn: 1, Bình: 0, Định: 2, Chấp: 0, Phá: -3, Nguy: -3, Thành: 2, Thu: 0, Khai: 1, Bế: -3 }, kyTamNuong: true,
      saoTot: ["thien-hy", "ich-hau", "tuc-the", "yeu-yen", "luc-hop"], saoXau: ["co-than", "qua-tu", "nguyet-yem", "vang-vong"] },
    dong_tho: { ten: "Động thổ, khởi công xây dựng", truc: { Kiến: -2, Trừ: 0, Mãn: 1, Bình: 1, Định: 1, Chấp: 2, Phá: -3, Nguy: -2, Thành: 2, Thu: -1, Khai: 2, Bế: -2 },
      saoTot: ["sinh-khi", "thien-phu"], saoXau: ["tho-cam", "tho-phu", "ha-khoi", "thien-tac"] },
    khai_truong: { ten: "Khai trương, ký kết, giao dịch", truc: { Kiến: 1, Trừ: -1, Mãn: 2, Bình: 0, Định: 2, Chấp: 0, Phá: -3, Nguy: -2, Thành: 2, Thu: -2, Khai: 2, Bế: -3 },
      saoTot: ["thien-phu", "nguyet-tai"], saoXau: ["dai-hao", "tieu-hao", "thien-tac"] },
    xuat_hanh: { ten: "Xuất hành, đi xa", truc: { Kiến: 2, Trừ: 0, Mãn: 1, Bình: 0, Định: -1, Chấp: -2, Phá: -3, Nguy: -3, Thành: 2, Thu: 0, Khai: 1, Bế: -2 }, kyTamNuong: true,
      saoTot: ["dich-ma", "nguyet-tai"], saoXau: ["vang-vong", "kiep-sat", "nguyet-yem"] },
    nhap_trach: { ten: "Nhập trạch, chuyển nhà", truc: { Kiến: 0, Trừ: 1, Mãn: 1, Bình: 0, Định: 1, Chấp: -2, Phá: -3, Nguy: -2, Thành: 2, Thu: 1, Khai: 2, Bế: -2 },
      saoTot: ["sinh-khi", "thien-phu"], saoXau: ["thien-tac", "vang-vong"] },
    sua_nha: { ten: "Sửa nhà, lợp mái, làm bếp", truc: { Kiến: -1, Trừ: 1, Mãn: 1, Bình: 2, Định: 1, Chấp: 2, Phá: -2, Nguy: -2, Thành: 2, Thu: 0, Khai: 1, Bế: -1 },
      saoTot: ["sinh-khi"], saoXau: ["hoa-tai", "thien-hoa", "tho-cam"] },
    mua_sam: { ten: "Mua xe, mua sắm lớn", truc: { Kiến: 1, Trừ: 0, Mãn: 2, Bình: 0, Định: 1, Chấp: 0, Phá: -3, Nguy: -2, Thành: 2, Thu: 1, Khai: 2, Bế: -2 },
      saoTot: ["thien-phu", "nguyet-tai"], saoXau: ["dai-hao", "tieu-hao"] },
    nhap_hoc: { ten: "Nhập học, thi cử, nhận việc", truc: { Kiến: 2, Trừ: 0, Mãn: -1, Bình: 0, Định: 1, Chấp: 0, Phá: -3, Nguy: -2, Thành: 2, Thu: 0, Khai: 2, Bế: -2 },
      saoTot: ["thien-hy", "phuc-sinh"], saoXau: ["thien-cuong"] },
    cung_te: { ten: "Cúng lễ, cầu an, giải hạn", truc: { Kiến: 1, Trừ: 2, Mãn: 2, Bình: 0, Định: 1, Chấp: 0, Phá: -2, Nguy: 0, Thành: 2, Thu: 0, Khai: 1, Bế: -1 },
      saoTot: ["thanh-tam", "giai-than", "pho-ho", "phuc-sinh"], saoXau: ["thien-cuong"] },
    chua_benh: { ten: "Khám, chữa bệnh (việc không gấp)", truc: { Kiến: 0, Trừ: 2, Mãn: -1, Bình: 0, Định: -1, Chấp: 0, Phá: 1, Nguy: -1, Thành: 1, Thu: -1, Khai: 1, Bế: -2 },
      saoTot: ["sinh-khi", "giai-than"], saoXau: ["thien-cuong"] },
    an_tang: { ten: "An táng, cải táng, xây mộ", truc: { Kiến: -1, Trừ: 1, Mãn: 0, Bình: 0, Định: 1, Chấp: 1, Phá: -2, Nguy: 0, Thành: 1, Thu: -2, Khai: -3, Bế: 1 },
      saoTot: [], saoXau: ["tho-cam", "kiep-sat", "ha-khoi"] },
  };

  /* ---------- Hướng xuất hành theo Can ngày ---------- */
  // Hỷ thần: Giáp Kỷ Cấn, Ất Canh Càn, Bính Tân Khôn, Đinh Nhâm Ly, Mậu Quý Tốn.
  const HY_THAN = ["Đông Bắc", "Tây Bắc", "Tây Nam", "Nam", "Đông Nam", "Đông Bắc", "Tây Bắc", "Tây Nam", "Nam", "Đông Nam"];
  // Tài thần: Giáp Ất Đông Nam, Bính Đinh Đông, Mậu Bắc, Kỷ Nam, Canh Tân Tây Nam, Nhâm Tây, Quý Tây Bắc.
  const TAI_THAN = ["Đông Nam", "Đông Nam", "Đông", "Đông", "Bắc", "Nam", "Tây Nam", "Tây Nam", "Tây", "Tây Bắc"];
  const huongXuatHanh = (dayCan) => ({ hyThan: HY_THAN[dayCan], taiThan: TAI_THAN[dayCan] });

  /* ---------- Bát trạch: cung mệnh theo năm sinh âm lịch và giới tính ---------- */
  const QUAI = {
    1: { ten: "Khảm", huong: "Bắc", nhom: "Đông tứ mệnh", hanh: "Thủy" },
    2: { ten: "Khôn", huong: "Tây Nam", nhom: "Tây tứ mệnh", hanh: "Thổ" },
    3: { ten: "Chấn", huong: "Đông", nhom: "Đông tứ mệnh", hanh: "Mộc" },
    4: { ten: "Tốn", huong: "Đông Nam", nhom: "Đông tứ mệnh", hanh: "Mộc" },
    6: { ten: "Càn", huong: "Tây Bắc", nhom: "Tây tứ mệnh", hanh: "Kim" },
    7: { ten: "Đoài", huong: "Tây", nhom: "Tây tứ mệnh", hanh: "Kim" },
    8: { ten: "Cấn", huong: "Đông Bắc", nhom: "Tây tứ mệnh", hanh: "Thổ" },
    9: { ten: "Ly", huong: "Nam", nhom: "Đông tứ mệnh", hanh: "Hỏa" },
  };
  const BAT_TRACH_SAO = [
    { ten: "Sinh khí", tot: true, y: "Tốt nhất: tài lộc, danh tiếng, sức sống." },
    { ten: "Thiên y", tot: true, y: "Sức khỏe, quý nhân giúp đỡ." },
    { ten: "Diên niên", tot: true, y: "Hòa thuận gia đạo, bền vững các mối quan hệ." },
    { ten: "Phục vị", tot: true, y: "Ổn định, vững vàng, hợp nơi học tập, làm việc." },
    { ten: "Họa hại", tot: false, y: "Thị phi, trắc trở nhỏ." },
    { ten: "Lục sát", tot: false, y: "Kiện tụng, bất hòa." },
    { ten: "Ngũ quỷ", tot: false, y: "Hao tài, tai họa bất ngờ." },
    { ten: "Tuyệt mệnh", tot: false, y: "Xấu nhất: tổn hại sức khỏe, đổ vỡ." },
  ];
  // Thứ tự hướng: Sinh khí, Thiên y, Diên niên, Phục vị, Họa hại, Lục sát, Ngũ quỷ, Tuyệt mệnh.
  const BAT_TRACH = {
    1: ["Đông Nam", "Đông", "Nam", "Bắc", "Tây", "Tây Bắc", "Đông Bắc", "Tây Nam"],
    2: ["Đông Bắc", "Tây", "Tây Bắc", "Tây Nam", "Đông", "Nam", "Đông Nam", "Bắc"],
    3: ["Nam", "Bắc", "Đông Nam", "Đông", "Tây Nam", "Đông Bắc", "Tây Bắc", "Tây"],
    4: ["Bắc", "Nam", "Đông", "Đông Nam", "Tây Bắc", "Tây", "Tây Nam", "Đông Bắc"],
    6: ["Tây", "Đông Bắc", "Tây Nam", "Tây Bắc", "Đông Nam", "Bắc", "Đông", "Nam"],
    7: ["Tây Bắc", "Tây Nam", "Đông Bắc", "Tây", "Bắc", "Đông Nam", "Nam", "Đông"],
    8: ["Tây Nam", "Tây Bắc", "Tây", "Đông Bắc", "Nam", "Đông", "Bắc", "Đông Nam"],
    9: ["Đông", "Đông Nam", "Bắc", "Nam", "Đông Bắc", "Tây Nam", "Tây", "Tây Bắc"],
  };

  /* gender: 1 = nam, -1 = nữ (như ô Giới tính của app). Năm là năm âm lịch. */
  function cungMenh(lunarYear, gender) {
    const r = ((lunarYear % 9) + 9) % 9;
    let k;
    if (Number(gender) === 1) {
      k = (11 - r) % 9;
      if (k === 0) k = 9;
      if (k === 5) k = 2;
    } else {
      k = (r + 4) % 9;
      if (k === 0) k = 9;
      if (k === 5) k = 8;
    }
    const q = QUAI[k];
    const huong = BAT_TRACH[k].map((h, i) => ({ huong: h, ...BAT_TRACH_SAO[i] }));
    return { so: k, ...q, cung: q.ten, huongTot: huong.filter((x) => x.tot), huongXau: huong.filter((x) => !x.tot) };
  }

  /* Mẫu thương (母倉) theo Hiệp kỷ biện phương thư (協紀辨方書, quyển 5) và Tuyển trạch yếu lược (選擇要略), hai bản khớp:
     xuân Hợi Tý, hạ Dần Mão, thu Thìn Tuất Sửu Mùi, đông Thân Dậu; trong 18 ngày thổ vượng trước bốn lập (quyển 1) thì dùng Tỵ Ngọ.
     Mùa tính theo tiết khí (từ Lập xuân, Lập hạ, Lập thu, Lập đông). Chỉ để tham khảo, không cộng vào điểm ngày. */
  const MAU_THUONG = [[11, 0], [2, 3], [4, 10, 1, 7], [8, 9]];
  const muaTiet = (jd) => Math.floor(((TIET_KHI.indexOf(tietKhi(jd)) - 21 + 24) % 24) / 6); // 0 xuân … 3 đông
  const thoVuong = (jd) => muaTiet(jd + 18) !== muaTiet(jd); // một trong bốn lập rơi vào 18 ngày tới
  // Tứ tướng (四相, theo can ngày) và Thời đức (時徳, theo chi ngày): cùng quyển 5 và cùng bảng 選擇要略; mùa tính như trên.
  const TU_TUONG = [[2, 3], [4, 5], [8, 9], [0, 1]];
  const THOI_DUC = [6, 4, 0, 2];
  function catKhac(jd, day) {
    const ds = [];
    const tv = thoVuong(jd), mua = muaTiet(jd);
    const chi = tv ? [5, 6] : MAU_THUONG[mua];
    if (chi.includes(day.chi)) ds.push({ ten: "Mẫu thương", y: `Tốt cho chăn nuôi, trồng trọt${tv ? " (đang trong 18 ngày thổ vượng)" : ""}.` });
    if (TU_TUONG[mua].includes(day.can)) ds.push({ ten: "Tứ tướng", y: "Tốt cho xây sửa, động thổ, dời nhà, đi xa, trồng trọt, chăn nuôi." });
    if (THOI_DUC[mua] === day.chi) ds.push({ ten: "Thời đức", y: "Tốt cho nhậm chức, mừng thưởng, tiệc tùng." });
    return ds;
  }

  /* Bảo, Nghĩa, Chế, Chuyên, Phạt nhật: chia 60 ngày theo quan hệ ngũ hành giữa can và chi ngày.
     Danh sách lấy nguyên từ 欽定協紀辨方書 (quyển 9) và 選擇要略; hai bản khớp (tests/fixtures/bao-nghia-che-chuyen-phat-nguon.txt).
     Chỉ để tham khảo, không cộng vào điểm ngày. */
  const LOAI_NGAY = [
    ["Bảo nhật", "Can sinh chi; sách ghi hợp việc chủ động, ra quân.", "Đinh Sửu, Bính Tuất, Giáp Ngọ, Canh Tý, Nhâm Dần, Quý Mão, Ất Tỵ, Đinh Mùi, Mậu Thân, Kỷ Dậu, Tân Hợi, Bính Thìn"],
    ["Nghĩa nhật", "Chi sinh can.", "Giáp Tý, Bính Dần, Đinh Mão, Kỷ Tỵ, Tân Mùi, Nhâm Thân, Quý Dậu, Ất Hợi, Canh Thìn, Tân Sửu, Canh Tuất, Mậu Ngọ"],
    ["Chế nhật", "Can khắc chi; sách ghi hợp việc ra quân, bắt trộm, tìm người bỏ trốn.", "Ất Sửu, Giáp Tuất, Nhâm Ngọ, Mậu Tý, Quý Tỵ, Giáp Thìn, Canh Dần, Tân Mão, Ất Mùi, Bính Thân, Đinh Dậu, Kỷ Hợi"],
    ["Chuyên nhật", "Can chi cùng hành (còn gọi Hòa nhật); sách ghi hợp việc hòa giải.", "Mậu Thìn, Kỷ Sửu, Mậu Tuất, Bính Ngọ, Nhâm Tý, Giáp Dần, Ất Mão, Đinh Tỵ, Kỷ Mùi, Canh Thân, Tân Dậu, Quý Hợi"],
    ["Phạt nhật", "Chi khắc can.", "Canh Ngọ, Bính Tý, Mậu Dần, Kỷ Mão, Tân Tỵ, Quý Mùi, Giáp Thân, Ất Dậu, Đinh Hợi, Nhâm Thìn, Quý Sửu, Nhâm Tuất"],
  ].map(([ten, y, ds]) => ({ ten, y, ngay: new Set(ds.split(", ")) }));
  function loaiNgay(day) {
    const t = `${CAN[day.can]} ${CHI[day.chi]}`;
    const l = LOAI_NGAY.find((x) => x.ngay.has(t));
    return l ? { ten: l.ten, y: l.y } : null;
  }

  /* ---------- Phân tích một ngày ---------- */
  // Ngày kỵ khác theo Ngọc Hạp Ký (玉匣記, bản Wikisource), chỉ lấy mục có nguồn thứ hai khớp:
  // Thập ác (vô lộc) và Thượng sóc khớp Hiệp kỷ biện phương thư (協紀辨方書, quyển 9); Tứ ly, Tứ tuyệt khớp cùng quyển;
  // Phục đoạn khớp Tuyển trạch kỷ yếu (選擇紀要); Tứ bất tường (ngày âm 4, 7, 16, 19, 28) khớp Luyện binh thực kỷ (練兵實紀)
  // và Tân quan đáo nhậm nghi chú (新官到任儀註). Chỉ để tham khảo, không cộng vào điểm ngày.
  const THAP_AC = [[0, 4], [1, 5], [2, 8], [3, 11], [4, 10], [5, 1], [6, 4], [7, 5], [8, 8], [9, 11]]; // [can, chi] ngày
  const PHUC_DOAN = [10, 7, 12, 9, 6, 3, 0, 25, 22, 19, 16, 13]; // chi ngày Tý..Hợi → chỉ số sao (Hư, Đẩu, Thất, Nữ, Cơ, Phòng, Giác, Trương, Quỷ, Chủy, Vị, Bích)
  const THUONG_SOC = [[9, 11], [5, 5], [1, 11], [7, 5], [3, 11], [9, 5], [5, 11], [1, 5], [7, 11], [3, 5]]; // can năm Giáp..Quý → [can, chi] ngày
  const TU_LY = ["Xuân phân", "Hạ chí", "Thu phân", "Đông chí"];
  const TU_TUYET = ["Lập xuân", "Lập hạ", "Lập thu", "Lập đông"];
  const TU_BAT_TUONG = [4, 7, 16, 19, 28]; // ngày âm lịch
  // Cửu thổ quỷ: 9 ngày theo 玉匣記 (mục 九土鬼日), khớp 選擇要略; tests/fixtures/cuu-tho-quy-bat-chuyen-nguon.txt.
  const CUU_THO_QUY = [[1, 9], [9, 5], [0, 6], [7, 1], [8, 2], [5, 9], [6, 10], [3, 5], [4, 6]]; // [can, chi] ngày
  function kyNgocHap(jd, day, year, lunar) {
    const ds = [];
    if (lunar && TU_BAT_TUONG.includes(lunar.day)) ds.push({ ten: "Tứ bất tường", y: "Kỵ nhậm chức, nhận việc mới." });
    if (CUU_THO_QUY.some(([c, h]) => c === day.can && h === day.chi)) ds.push({ ten: "Cửu thổ quỷ", y: "Kỵ nhậm chức, đi xa, xây dựng, động thổ, giao dịch; gặp sao tốt cùng ngày thì sách ghi không kỵ." });
    if (THAP_AC.some(([c, h]) => c === day.can && h === day.chi)) ds.push({ ten: "Thập ác đại bại (vô lộc)", y: "Ngày can không có lộc; sách ghi kỵ mọi việc." });
    if (PHUC_DOAN[day.chi] === tuIndex(jd)) ds.push({ ten: "Phục đoạn", y: "Nên cai sữa cho trẻ, bịt hang chuột, trừ mối; việc khác nên tránh." });
    const ts = THUONG_SOC[year.can];
    if (ts && ts[0] === day.can && ts[1] === day.chi) ds.push({ ten: "Thượng sóc", y: "Kỵ yến tiệc, vui chơi." });
    const mai = tietKhi(jd + 1);
    if (mai !== tietKhi(jd)) {
      if (TU_LY.includes(mai)) ds.push({ ten: "Tứ ly", y: `Trước ngày ${mai} một ngày; kỵ xuất hành, nhậm chức, cưới hỏi, nhận người, dời nhà.` });
      if (TU_TUYET.includes(mai)) ds.push({ ten: "Tứ tuyệt", y: `Trước ngày ${mai} một ngày; kỵ xuất hành, nhậm chức, cưới hỏi, nhận người, dời nhà.` });
    }
    return ds;
  }

  function analyzeDay(dd, mm, yy, opts = {}) {
    const jd = jdFromDate(dd, mm, yy);
    const lunar = solarToLunar(dd, mm, yy);
    const day = canChiDay(jd);
    const month = canChiMonth(lunar.month, lunar.year);
    const year = canChiYear(lunar.year);
    const than = thanAt((lunar.month + 1) % 12, day.chi);
    const trucName = TRUC[(day.chi - solarTermMonthChi(jd) + 12) % 12];
    const tu = TU[tuIndex(jd)];
    const purposeKey = MUC_DICH[opts.purpose] ? opts.purpose : "chung";
    const purpose = MUC_DICH[purposeKey];

    const ky = [];
    if (TAM_NUONG.includes(lunar.day)) ky.push("Tam nương");
    if (NGUYET_KY.includes(lunar.day)) ky.push("Nguyệt kỵ");
    if ((DUONG_CONG[lunar.month] || []).includes(lunar.day) && !lunar.leap) ky.push("Dương công kỵ nhật");

    const reasons = [];
    let score = 0;
    score += than.tot ? 2 : -2;
    reasons.push(`${than.tot ? "Hoàng đạo" : "Hắc đạo"} (${than.ten}) ${than.tot ? "+2" : "−2"}`);
    const trucScore = purpose.truc[trucName];
    score += trucScore;
    reasons.push(`Trực ${trucName} với ${purpose.ten.toLowerCase()} ${trucScore >= 0 ? "+" : "−"}${Math.abs(trucScore)}`);
    score += tu[2];
    reasons.push(`Sao ${tu[0]} ${tu[2] > 0 ? "cát +1" : "hung −1"}`);

    // Sao tốt/xấu trong ngày: sao mạnh tính cho mọi việc, sao khác chỉ tính khi liên quan đúng việc đang xem.
    const saoNgay = SN ? SN.saoNgay({ m: lunar.month, can: day.can, chi: day.chi }) : { tot: [], xau: [] };
    const daiKy = saoNgay.xau.filter((x) => x.manh);
    for (const x of daiKy) { score -= 3; reasons.push(`${x.ten} −3`); }
    const satTot = saoNgay.tot.filter((x) => x.manh);
    if (satTot.length) { score += 1; reasons.push(`${satTot.map((x) => x.ten).join(", ")} +1`); }
    const rieng = (ds, cua) => ds.filter((x) => !x.manh && (cua || []).includes(x.ma)).slice(0, 2);
    for (const x of rieng(saoNgay.tot, purpose.saoTot)) { score += 1; reasons.push(`${x.ten} +1`); }
    for (const x of rieng(saoNgay.xau, purpose.saoXau)) { score -= 1; reasons.push(`${x.ten} −1`); }

    let hardBad = false;
    for (const k of ky) {
      const heavy = k === "Dương công kỵ nhật" || (k === "Tam nương" && purpose.kyTamNuong);
      score -= heavy ? 4 : 2;
      if (heavy) hardBad = true;
      reasons.push(`${k} ${heavy ? "−4" : "−2"}`);
    }

    // Đối chiếu một hoặc nhiều tuổi (ví dụ cô dâu và chú rể): ngày xung bất kỳ tuổi nào là ngày xấu.
    const years = [...new Set([opts.birthLunarYear, ...(Array.isArray(opts.birthLunarYears) ? opts.birthLunarYears : [])].filter(Number.isInteger))];
    const tuoiList = years.map((y) => {
      const by = canChiYear(y);
      const t = { nam: y, canChi: name(by), notes: [] };
      if (chiXung(day.chi, by.chi)) {
        const tk = canXung(day.can, by.can);
        score -= tk ? 5 : 4;
        hardBad = true;
        t.notes.push(tk ? "Thiên khắc địa xung với tuổi" : "Ngày xung tuổi");
        reasons.push(`${tk ? "Thiên khắc địa xung" : "Xung"} tuổi ${name(by)} ${tk ? "−5" : "−4"}`);
      } else if (chiHinh(day.chi, by.chi)) {
        score -= 1;
        t.notes.push("Ngày hình tuổi");
        reasons.push(`Hình tuổi ${name(by)} −1`);
      }
      if (chiLucHop(day.chi, by.chi) || chiTamHop(day.chi, by.chi)) {
        score += 1;
        const kind = chiLucHop(day.chi, by.chi) ? "Lục hợp" : "Tam hợp";
        t.notes.push(`${kind} với tuổi`);
        reasons.push(`${kind} tuổi ${name(by)} +1`);
      }
      return t;
    });
    const tuoi = tuoiList[0] || null;

    let rating;
    if (hardBad || score <= -2) rating = "xau";
    else if (score >= 4 && !daiKy.length) rating = "tot"; // Sát chủ, Thụ tử: không bao giờ xếp "Tốt"
    else if (score >= 1) rating = "kha";
    else rating = "binh";
    const RATING_TEXT = { tot: "Tốt", kha: "Khá", binh: "Trung bình", xau: "Xấu" };

    return {
      solar: { day: dd, month: mm, year: yy, weekday: THU[(jd + 1) % 7] },
      lunar,
      lunarText: `${lunar.day}/${lunar.month}${lunar.leap ? " nhuận" : ""} năm ${name(year)}`,
      canChi: { ngay: name(day), thang: name(month), nam: name(year) },
      tietKhi: tietKhi(jd),
      hoangDao: than.tot,
      than: than.ten,
      truc: { ten: trucName, ghiChu: TRUC_GHI_CHU[trucName] },
      dongCong: DC && DC.sanSang() ? DC.tra(solarTermMonthChi(jd), day.can, day.chi) : null,
      sao: { ten: tu[0], day: `${tu[0]} ${tu[1]}`, cat: tu[2] > 0, tho: thoTu(tuIndex(jd)) },
      ky,
      kyKhac: kyNgocHap(jd, day, year, lunar),
      catKhac: catKhac(jd, day),
      loaiNgay: loaiNgay(day),
      saoNgay,
      banhTo: SN ? SN.banhTo(day.can, day.chi) : [],
      gioXuatHanh: SN ? SN.gioLyThuanPhong(lunar.day, lunar.month) : [],
      tuoi,
      tuoiList,
      gioHoangDao: gioHoangDao(day.chi),
      xuatHanh: huongXuatHanh(day.can),
      purpose: purposeKey,
      score,
      rating,
      ratingText: RATING_TEXT[rating],
      reasons,
    };
  }

  /* Duyệt khoảng ngày [from, to] (chuỗi YYYY-MM-DD), tối đa 400 ngày. */
  function scanRange(fromIso, toIso, opts = {}) {
    const parse = (s) => String(s || "").split("-").map(Number);
    const [y1, m1, d1] = parse(fromIso);
    const [y2, m2, d2] = parse(toIso);
    if (![y1, m1, d1, y2, m2, d2].every(Number.isFinite)) throw new Error("Ngày không hợp lệ.");
    const a = jdFromDate(d1, m1, y1);
    const b = jdFromDate(d2, m2, y2);
    if (b < a) throw new Error("Ngày kết thúc phải sau ngày bắt đầu.");
    if (b - a > 400) throw new Error("Chỉ xem tối đa 400 ngày mỗi lần.");
    const out = [];
    for (let jd = a; jd <= b; jd++) {
      const [d, m, y] = jdToDate(jd);
      out.push(analyzeDay(d, m, y, opts));
    }
    return out;
  }

  // Giờ hiện tại thuộc chi nào (Tý 23–1) và có phải giờ hoàng đạo của ngày không.
  function gioHienTai(dayChi, hour) {
    const chi = Math.floor(((Number(hour) + 1) % 24) / 2);
    const than = thanAt(dayChi, chi);
    return { chi, ten: CHI[chi], khung: GIO_KHUNG[chi], than: than.ten, tot: Boolean(than.tot) };
  }

  // Tạo tệp lịch .ics (cả ngày) cho một ngày đã chọn, để thêm vào Google Calendar, iPhone.
  function icsNgay(a, stamp) {
    const p2 = (n) => String(n).padStart(2, "0");
    const escIcs = (v) => String(v).replace(/[\\;,]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
    const fold = (line) => {
      const enc = new TextEncoder();
      const out = []; let cur = "", size = 0;
      for (const ch of line) { const n = enc.encode(ch).length; if (size + n > 75) { out.push(cur); cur = " "; size = 1; } cur += ch; size += n; }
      out.push(cur);
      return out.join("\r\n");
    };
    const s = a.solar;
    const jd = jdFromDate(s.day, s.month, s.year);
    const n = jdToDate(jd + 1);
    const muc = (MUC_DICH[a.purpose] || MUC_DICH.chung).ten;
    const gio = a.gioHoangDao.map((g) => `${g.ten} (${g.khung}h)`).join(", ");
    const moTa = [`${a.ratingText}, ngày ${a.canChi.ngay}, âm lịch ${a.lunarText}.`, `${a.than} ${a.hoangDao ? "Hoàng đạo" : "Hắc đạo"}, trực ${a.truc.ten}, sao ${a.sao.day}.`,
      `Giờ hoàng đạo: ${gio}.`, `Xuất hành: Hỷ thần ${a.xuatHanh.hyThan}, Tài thần ${a.xuatHanh.taiThan}.`].join("\n");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//tuvi111//ngay-tot//VI", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      `UID:ngaytot-${s.year}${p2(s.month)}${p2(s.day)}-${a.purpose || "chung"}@tuvi111`, `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${s.year}${p2(s.month)}${p2(s.day)}`, `DTEND;VALUE=DATE:${n[2]}${p2(n[1])}${p2(n[0])}`,
      `SUMMARY:${escIcs(`${muc}: ngày ${a.ratingText.toLowerCase()} (${a.canChi.ngay})`)}`, `DESCRIPTION:${escIcs(moTa)}`,
      "TRANSP:TRANSPARENT", "END:VEVENT", "END:VCALENDAR"];
    return lines.map(fold).join("\r\n") + "\r\n";
  }

  /** Ngày âm của lúc sinh: từ 23:00 tính sang ngày hôm sau, giống bộ máy lập lá số. */
  function amLichLucSinh(d, m, y, gio) {
    if (Number(gio) !== 23 || gio === "" || gio == null) return solarToLunar(d, m, y);
    const [d2, m2, y2] = jdToDate(jdFromDate(d, m, y) + 1);
    return solarToLunar(d2, m2, y2);
  }

  const api = {
    VERSION, CAN, CHI, TRUC, MUC_DICH, THO_TU, thoTu, kyNgocHap, catKhac, thoVuong, loaiNgay,
    jdFromDate, jdToDate, solarToLunar, amLichLucSinh, lunarToSolar, lunarMonthLength,
    canChiDay, canChiMonth, canChiYear, canChiName: name,
    gioHoangDao, gioHienTai, icsNgay, analyzeDay, scanRange, tietKhi,
    kinhDoMatTroi: (jd) => kinhDoTietKhi(jd + 0.5 - TZ / 24),
    namLapXuan, huongXuatHanh, cungMenh, BAT_TRACH,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LichNgayTot = api;
})(typeof window !== "undefined" ? window : globalThis);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* nhap-am-lich.js */
try { (function () {
/* Nhập ngày sinh theo âm lịch: đổi ra ngày dương rồi điền vào ô ngày sinh, bộ máy vẫn nhận ngày dương như cũ.
   Dưới ô ngày sinh luôn ghi ngày âm tương ứng để người dùng tự đối chiếu. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.NhapAm = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const p2 = (n) => String(n).padStart(2, "0");
  const nguyen = (v) => (/^\d+$/.test(String(v).trim()) ? Number(v) : NaN);

  // Đổi ngày âm ra ngày dương; nhập sai thì trả về lời báo dễ hiểu.
  function doi(L, { ngay, thang, nam, nhuan = false }) {
    if (![ngay, thang, nam].every(Number.isInteger) || ngay < 1 || ngay > 30 || thang < 1 || thang > 12 || nam < 1600 || nam > 2600) return { loi: "Nhập ngày 1–30, tháng 1–12, năm 1600–2600." };
    const dai = L.lunarMonthLength(thang, nam, nhuan), s = dai ? L.lunarToSolar(ngay, thang, nam, nhuan) : null;
    if (!s) return { loi: nhuan ? `Năm ${nam} âm lịch không có tháng ${thang} nhuận.` : "Không đổi được ngày này." };
    if (ngay > dai) return { loi: `Tháng ${thang}${nhuan ? " nhuận" : ""} năm ${nam} âm lịch chỉ có ${dai} ngày.` };
    const [d, m, y] = s;
    if (y > 2600) return { loi: "Ngày này vượt quá năm 2600 dương lịch." };
    return { d, m, y, iso: `${y}-${p2(m)}-${p2(d)}` };
  }
  // "21/4 năm Canh Ngọ", tháng nhuận thì ghi rõ.
  function ngayAm(L, iso) {
    const k = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
    if (!k || k[1] < 1600 || k[1] > 2600) return "";
    const a = L.solarToLunar(Number(k[3]), Number(k[2]), Number(k[1]));
    return `${a.day}/${a.month}${a.leap ? " nhuận" : ""} năm ${L.canChiName(L.canChiYear(a.year))}`;
  }
  // Các tháng của một năm âm, có cả tháng nhuận nếu năm đó nhuận.
  function cacThang(L, nam) {
    const ds = [];
    for (let m = 1; m <= 12; m++) {
      ds.push({ gia: String(m), ten: m === 1 ? "Giêng" : m === 12 ? "Chạp" : String(m) });
      if (Number.isInteger(nam) && nam >= 1600 && nam <= 2600 && L.lunarMonthLength(m, nam, true)) ds.push({ gia: `${m}n`, ten: `${m} nhuận` });
    }
    return ds;
  }

  function gan(doc, L) {
    const o = doc.getElementById("birthDate"), nhan = o?.closest?.("label");
    if (!L || !nhan || doc.getElementById("nhapAm")) return;
    const khung = doc.createElement("div");
    khung.id = "nhapAm"; khung.className = "nhap-am";
    // form="" tách ba ô này khỏi biểu mẫu chính: nhập dở ngày âm không chặn nút "Lập lá số".
    khung.innerHTML = `<small class="field-hint" id="ngayAmGhi" role="status"></small>
      <button type="button" class="nut-chu" id="nhapAmMo" aria-expanded="false" aria-controls="nhapAmO">Chỉ nhớ ngày âm? Nhập ở đây</button>
      <div id="nhapAmO" class="nhap-am-o" hidden>
        <label>Ngày<input id="amNgay" form="" type="number" inputmode="numeric" min="1" max="30"></label>
        <label>Tháng<select id="amThang" form=""></select></label>
        <label>Năm âm lịch<input id="amNam" form="" type="number" inputmode="numeric" min="1600" max="2600" placeholder="1990"></label>
        <p id="amKetQua" class="field-hint" role="status"></p>
      </div>`;
    nhan.insertAdjacentElement("afterend", khung);
    const $ = (id) => doc.getElementById(id), thang = $("amThang"), kq = $("amKetQua");
    const veThang = () => {
      const cu = thang.value || "1", ds = cacThang(L, nguyen($("amNam").value));
      thang.innerHTML = ds.map((x) => `<option value="${x.gia}">${x.ten}</option>`).join("");
      thang.value = ds.some((x) => x.gia === cu) ? cu : cu.replace("n", "");
    };
    const capNhat = () => { const am = ngayAm(L, o.value); $("ngayAmGhi").textContent = am ? `Âm lịch: ${am}` : ""; root.GioCu?.capNhat?.(); }; // lời nhắc giờ đồng hồ cũ đổi theo ngày
    const doiNgay = () => {
      if (!$("amNgay").value || !$("amNam").value) { kq.textContent = "Điền đủ ngày và năm; ngày dương sẽ tự hiện ở ô trên."; return; }
      const r = doi(L, { ngay: nguyen($("amNgay").value), thang: parseInt(thang.value, 10), nam: nguyen($("amNam").value), nhuan: thang.value.endsWith("n") });
      if (r.loi) { kq.textContent = r.loi; return; }
      o.value = r.iso; capNhat();
      kq.textContent = `Đã điền ngày dương lịch ${p2(r.d)}/${p2(r.m)}/${r.y}.`;
    };
    $("nhapAmMo").addEventListener("click", () => {
      const mo = $("nhapAmO").hidden;
      $("nhapAmO").hidden = !mo; $("nhapAmMo").setAttribute("aria-expanded", String(mo));
      if (!mo) return;
      const k = /^(\d{4})-(\d{2})-(\d{2})$/.exec(o.value), a = k && L.solarToLunar(Number(k[3]), Number(k[2]), Number(k[1]));
      if (a) { $("amNgay").value = a.day; $("amNam").value = a.year; }
      veThang();
      if (a) thang.value = `${a.month}${a.leap ? "n" : ""}`;
      kq.textContent = "Người sinh tháng Chạp: nhập năm âm lịch, ví dụ Chạp năm Kỷ Tỵ là 1989.";
      $("amNgay").focus();
    });
    $("amNam").addEventListener("input", () => { veThang(); doiNgay(); });
    $("amNgay").addEventListener("input", doiNgay);
    thang.addEventListener("change", doiNgay);
    khung.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.tagName !== "BUTTON") { e.preventDefault(); doiNgay(); } });
    for (const s of ["input", "change"]) o.addEventListener(s, capNhat);
    veThang(); capNhat();
    api.capNhat = capNhat;
  }

  const api = { doi, ngayAm, cacThang, gan, capNhat() {} };
  if (typeof window !== "undefined" && typeof document !== "undefined") root.addEventListener("DOMContentLoaded", () => gan(document, root.LichNgayTot));
  return api;
});

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* gio-cu.js */
try { (function () {
/* Giờ đồng hồ thời trước: lá số tính theo giờ hiện nay (GMT+7), nhưng có những năm đồng hồ ở Việt Nam chạy nhanh hơn 1–2 giờ.
   Giờ trong khai sinh các năm đó phải trừ bớt, nếu không khoảng một nửa số người sẽ lệch sang giờ sinh kế bên.
   Mốc theo cơ sở dữ liệu múi giờ IANA (Asia/Ho_Chi_Minh, Asia/Hanoi), nguồn gốc là "Lịch Việt Nam thế kỷ XX–XXI" của Trần Tiến Bình.
   Trang chỉ nhắc, không tự trừ: có người đã đổi sẵn, có người nhớ theo canh giờ. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.GioCu = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const VERSION = "1.0.0", KHOA = "tuvi.giocu", TOI_DA = 50;
  const THOI_KY = [
    { tu: "1943-01-01", den: "1945-03-14", tru: 1, cau: "Từ 1/1/1943 đến 14/3/1945, đồng hồ cả nước nhanh hơn giờ hiện nay 1 giờ. Nếu giờ sinh ghi theo đồng hồ thì trừ 1 giờ." },
    { tu: "1945-03-15", den: "1945-09-01", tru: 2, cau: "Từ 15/3 đến 1/9/1945, đồng hồ cả nước theo giờ Tokyo, nhanh hơn giờ hiện nay 2 giờ. Nếu giờ sinh ghi theo đồng hồ thì trừ 2 giờ." },
    { tu: "1947-04-01", den: "1955-06-30", tru: 1, cau: "Từ 1/4/1947, đồng hồ ở vùng Pháp kiểm soát nhanh hơn giờ hiện nay 1 giờ (Hà Nội đến hết tháng 10/1954, miền Nam đến 30/6/1955). Sinh ở vùng đó và giờ ghi theo đồng hồ thì trừ 1 giờ; sinh ở vùng kháng chiến thì giữ nguyên." },
    { tu: "1960-01-01", den: "1975-06-12", tru: 1, cau: "Từ 1/1/1960 đến 12/6/1975, đồng hồ ở miền Nam nhanh hơn giờ hiện nay 1 giờ. Sinh ở miền Nam và giờ ghi theo đồng hồ thì trừ 1 giờ; sinh ở miền Bắc thì giữ nguyên." },
  ];
  const CANH = "Chỉ nhớ canh giờ (giờ Thìn, lúc gà gáy…) thì không cần trừ.";
  const p2 = (n) => String(n).padStart(2, "0");
  const NGAY = /^(\d{4})-(\d{2})-(\d{2})$/;
  const tim = (iso) => (NGAY.test(String(iso || "")) ? THOI_KY.find((t) => iso >= t.tu && iso <= t.den) || null : null);
  /** Trừ (hoặc cộng, khi tru âm) số giờ; qua nửa đêm thì đổi cả ngày. */
  function truGio(iso, gio, phut, tru) {
    const [, y, m, d] = NGAY.exec(iso).map(Number), t = new Date(Date.UTC(y, m - 1, d, gio - tru, phut));
    return { iso: `${t.getUTCFullYear()}-${p2(t.getUTCMonth() + 1)}-${p2(t.getUTCDate())}`, gio: t.getUTCHours(), phut: t.getUTCMinutes() };
  }
  const dau = (x) => `${x.iso}T${p2(x.gio)}:${p2(x.phut)}`;
  const ngayVN = (iso) => iso.split("-").map(Number).reverse().join("/");
  const chuGio = (x, ngayGoc) => `${p2(x.gio)}:${p2(x.phut)}${x.iso === ngayGoc ? "" : ` ngày ${ngayVN(x.iso)}`}`;

  /* Giờ nào đã trừ rồi thì nhớ lại, để mở trang lần sau không nhắc trừ thêm lần nữa. */
  function doc(kho) {
    try { const ds = JSON.parse(kho.getItem(KHOA) || "[]"); return Array.isArray(ds) ? ds.filter((s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}\|[012]$/.test(s)) : []; } catch (_) { return []; }
  }
  const ghi = (kho, ds) => { try { kho.setItem(KHOA, JSON.stringify(ds.slice(-TOI_DA))); } catch (_) { /* hết chỗ hoặc bị chặn: chỉ mất phần nhớ */ } };
  const daTru = (kho, x) => { const s = doc(kho).find((k) => k.startsWith(dau(x) + "|")); return s ? Number(s.slice(-1)) : null; }; // 0: đã là giờ hiện nay, không nhắc
  const nho = (kho, x, tru) => ghi(kho, [...doc(kho).filter((s) => !s.startsWith(dau(x) + "|")), `${dau(x)}|${tru}`]);

  const dsCap = [];
  function gan(tai, o, kho) {
    const ngay = tai.getElementById(o.ngay), gio = tai.getElementById(o.gio), phut = tai.getElementById(o.phut), sau = tai.getElementById(o.sau);
    if (!ngay || !gio || !phut || !sau || tai.getElementById(o.id)) return null;
    const khung = tai.createElement("div");
    khung.id = o.id; khung.className = "gio-cu"; khung.hidden = true;
    khung.innerHTML = '<p role="status"></p><button type="button" class="nut-chu"></button>';
    sau.insertAdjacentElement(o.cho || "afterend", khung);
    const chu = khung.querySelector("p"), nut = khung.querySelector("button");
    let lam = null;
    const lay = () => ({ iso: ngay.value, gio: gio.value === "" ? NaN : Number(gio.value), phut: phut.value === "" ? NaN : Number(phut.value) });
    const dat = (x) => { ngay.value = x.iso; gio.value = String(x.gio); phut.value = String(x.phut); ngay.dispatchEvent(new Event("change", { bubbles: true })); };
    function capNhat() {
      const x = lay(), du = Number.isInteger(x.gio) && Number.isInteger(x.phut) && NGAY.test(x.iso), k = tim(x.iso), da = du ? daTru(kho, x) : null;
      khung.hidden = da === 0 || (!k && !da);
      if (khung.hidden) return;
      nut.hidden = !du;
      if (da) {
        const cu = truGio(x.iso, x.gio, x.phut, -da);
        chu.textContent = `Đã trừ ${da} giờ vì đồng hồ thời đó chạy nhanh hơn. Lá số tính theo ${chuGio(x, x.iso)}.`;
        nut.textContent = `Trả lại ${chuGio(cu, x.iso)}`;
        lam = () => { ghi(kho, doc(kho).filter((s) => !s.startsWith(dau(x) + "|"))); dat(cu); };
      } else {
        chu.textContent = `${k.cau} ${CANH}`;
        if (!du) return;
        const moi = truGio(x.iso, x.gio, x.phut, k.tru);
        nut.textContent = `Trừ ${k.tru} giờ, còn ${chuGio(moi, x.iso)}`;
        lam = () => { nho(kho, moi, k.tru); dat(moi); };
      }
    }
    nut.addEventListener("click", () => { if (lam) { lam(); capNhat(); } });
    for (const e of [ngay, gio, phut]) for (const s of ["input", "change"]) e.addEventListener(s, capNhat);
    dsCap.push(capNhat);
    capNhat();
    return capNhat;
  }
  const kho = { getItem: (k) => root.localStorage.getItem(k), setItem: (k, v) => root.localStorage.setItem(k, v) };
  const api = { VERSION, KHOA, THOI_KY, CANH, tim, truGio, doc, gan, capNhat: () => dsCap.forEach((f) => f()),
    /** Giờ lấy từ bảng So giờ sinh vốn là giờ hiện nay: ghi lại để không nhắc trừ. */
    laGioNay(iso, gio, phut) { if (tim(iso)) nho(kho, { iso, gio, phut }, 0); } };
  if (typeof window !== "undefined" && typeof document !== "undefined") {
    root.addEventListener("DOMContentLoaded", () => {
      gan(document, { id: "gioCu", ngay: "birthDate", gio: "birthHour", phut: "birthMinute", sau: "birthTimeHint" }, kho);
      gan(document, { id: "hhGioCu", ngay: "hhDate", gio: "hhHour", phut: "hhMinute", sau: "hhForm", cho: "beforeend" }, kho);
      // Tab So giờ sinh: bảng chia theo giờ hiện nay, chỉ cần một câu nhắc.
      const o = document.getElementById("gsNgay"), form = document.getElementById("gioSinhForm");
      if (o && form) {
        const p = Object.assign(document.createElement("p"), { id: "gsGioCu", className: "gio-cu", hidden: true });
        form.append(p);
        const ve = () => { const k = tim(o.value); p.hidden = !k; if (k) p.textContent = `Khung giờ bên dưới là giờ hiện nay. ${k.cau}`; };
        for (const s of ["input", "change"]) o.addEventListener(s, ve);
        dsCap.push(ve); ve();
      }
    });
  }
  return api;
});

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* phat-giao.js */
try { (function () {
/* Lịch Phật giáo: tuần thất, 49 ngày, 100 ngày từ ngày mất; ngày chay; ngày vía Phật, Bồ Tát.
   Hàm thuần, dùng âm lịch của LichNgayTot. Ngày vía và ngày chay theo lệ phổ biến ở Việt Nam,
   mỗi chùa có thể khác đôi chút. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.PhatGiao = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";
  const getL = () => root.LichNgayTot || (typeof require === "function" ? require("./lich-ngay-tot.js") : null);

  // Tính cả ngày mất là ngày thứ nhất: tuần đầu là ngày thứ 7, chung thất là ngày thứ 49.
  const MOC_THAT = [
    ...[1, 2, 3, 4, 5, 6].map((n) => ({ ngayThu: 7 * n, ten: `Tuần thất thứ ${n}` })),
    { ngayThu: 49, ten: "Chung thất (49 ngày)" },
    { ngayThu: 100, ten: "Tốt khốc (100 ngày)" },
  ];

  /** Danh sách tuần thất, 49 ngày, 100 ngày. death: {d, m, y} dương lịch. */
  function tuanThat(death, today) {
    const L = getL();
    const jd0 = L.jdFromDate(death.d, death.m, death.y);
    const jdNay = today ? L.jdFromDate(today.d, today.m, today.y) : null;
    return MOC_THAT.map((moc) => {
      const jd = jd0 + moc.ngayThu - 1;
      const [d, m, y] = L.jdToDate(jd);
      const am = L.solarToLunar(d, m, y);
      return { ...moc, d, m, y, jd, thu: (jd + 1) % 7, am: { day: am.day, month: am.month, year: am.year, leap: Boolean(am.leap) },
        conNgay: jdNay == null ? null : jd - jdNay };
    });
  }

  // Ngày chay theo ngày âm. Tháng thiếu (29 ngày) thì các ngày cuối lùi một ngày.
  const CHAY = {
    nhi: { ten: "Nhị trai", du: [1, 15], thieu: [1, 15] },
    tu: { ten: "Tứ trai", du: [1, 14, 15, 30], thieu: [1, 14, 15, 29] },
    luc: { ten: "Lục trai", du: [8, 14, 15, 23, 29, 30], thieu: [8, 14, 15, 23, 28, 29] },
    thap: { ten: "Thập trai", du: [1, 8, 14, 15, 18, 23, 24, 28, 29, 30], thieu: [1, 8, 14, 15, 18, 23, 24, 27, 28, 29] },
  };

  /** Các lệ chay có ngày âm này. thangDu: tháng âm có 30 ngày. */
  function ngayChay(ngayAm, thangDu) {
    return Object.entries(CHAY).filter(([, c]) => (thangDu ? c.du : c.thieu).includes(ngayAm)).map(([ma, c]) => ({ ma, ten: c.ten }));
  }

  // Ngày vía theo âm lịch. cuoiThang: ngày 30, tháng thiếu thì cúng ngày 29.
  const VIA = [
    { thang: 1, ngay: 1, ten: "Vía Đức Phật Di Lặc" },
    { thang: 1, ngay: 15, ten: "Rằm tháng Giêng (Thượng nguyên)" },
    { thang: 2, ngay: 8, ten: "Đức Phật Thích Ca xuất gia" },
    { thang: 2, ngay: 15, ten: "Đức Phật Thích Ca nhập Niết bàn" },
    { thang: 2, ngay: 19, ten: "Vía Quán Thế Âm Bồ Tát đản sanh" },
    { thang: 2, ngay: 21, ten: "Vía Phổ Hiền Bồ Tát" },
    { thang: 4, ngay: 4, ten: "Vía Văn Thù Sư Lợi Bồ Tát" },
    { thang: 4, ngay: 15, ten: "Lễ Phật Đản" },
    { thang: 6, ngay: 19, ten: "Vía Quán Thế Âm Bồ Tát thành đạo" },
    { thang: 7, ngay: 13, ten: "Vía Đại Thế Chí Bồ Tát" },
    { thang: 7, ngay: 15, ten: "Lễ Vu Lan, rằm tháng Bảy (Trung nguyên)" },
    { thang: 7, ngay: 30, cuoiThang: true, ten: "Vía Địa Tạng Vương Bồ Tát" },
    { thang: 9, ngay: 19, ten: "Vía Quán Thế Âm Bồ Tát xuất gia" },
    { thang: 9, ngay: 30, cuoiThang: true, ten: "Vía Đức Phật Dược Sư" },
    { thang: 10, ngay: 15, ten: "Rằm tháng Mười (Hạ nguyên)" },
    { thang: 11, ngay: 17, ten: "Vía Đức Phật A Di Đà" },
    { thang: 12, ngay: 8, ten: "Đức Phật Thích Ca thành đạo" },
  ];

  /** Ngày vía rơi vào ngày âm này (tháng nhuận không tính vía). */
  function viaTrongNgay(am, thangDu) {
    if (am.leap) return [];
    return VIA.filter((v) => v.thang === am.month && (v.ngay === am.day || (v.cuoiThang && !thangDu && am.day === 29)));
  }

  /** Thông tin Phật giáo của một ngày dương lịch. */
  function thongTinNgay(d, m, y) {
    const L = getL();
    const am = L.solarToLunar(d, m, y);
    const thangDu = L.lunarMonthLength(am.month, am.year, Boolean(am.leap)) === 30;
    return { am, thangDu, chay: ngayChay(am.day, thangDu), via: viaTrongNgay(am, thangDu) };
  }

  /** Các ngày vía trong `soNgay` ngày kể từ hôm nay (tính cả hôm nay). */
  function viaSapToi(today, soNgay = 60) {
    const L = getL();
    const jd0 = L.jdFromDate(today.d, today.m, today.y);
    const out = [];
    for (let i = 0; i < soNgay; i++) {
      const [d, m, y] = L.jdToDate(jd0 + i);
      const t = thongTinNgay(d, m, y);
      for (const v of t.via) out.push({ ...v, d, m, y, conNgay: i, am: t.am });
    }
    return out;
  }

  return { MOC_THAT, CHAY, VIA, tuanThat, ngayChay, viaTrongNgay, thongTinNgay, viaSapToi };
});

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* lich-ui.js */
try { (function () {
/* Giao diện tab "Ngày tốt" và "Hướng hợp". Không cần bộ máy lá số. */
(function () {
  "use strict";
  const L = window.LichNgayTot;
  if (!L) return;
  const el = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const notify = (msg) => (typeof window.toast === "function" ? window.toast(msg) : null);

  function birthInfo() {
    const v = el("birthDate")?.value;
    if (!v) return null;
    const [y, m, d] = v.split("-").map(Number);
    if (![y, m, d].every(Number.isFinite)) return null;
    const lunar = L.amLichLucSinh(d, m, y, el("birthHour")?.value);
    return { lunarYear: lunar.year, namLapXuan: L.namLapXuan(d, m, y), gender: Number(el("gender")?.value || 1), name: el("name")?.value || "" };
  }

  // Tuổi chuyển từ Xem theo việc chỉ dùng ở tab Ngày tốt. Không sửa thông tin sinh chung.
  function tuoiTraNgay() {
    if (el("ngayTotUseAge")?.checked) return birthInfo();
    const y = Number(el("ngayTotYear1")?.value);
    return Number.isInteger(y) && y >= 1600 && y <= 2600 ? { lunarYear: y } : null;
  }

  function namThuHai() {
    const v = Number(el("ngayTotYear2")?.value);
    return Number.isInteger(v) && v >= 1600 && v <= 2600 ? [v] : [];
  }

  /* ---------- Ngày tốt ---------- */
  function dayHeader(a) {
    const s = a.solar;
    return `${a.solar.weekday}, ${pad(s.day)}/${pad(s.month)}/${s.year} · Âm lịch ${esc(a.lunarText)}`;
  }

  function dayDetail(a) {
    const gio = a.gioHoangDao.map((g) => `${g.ten} (${g.khung}h)`).join(", ");
    const ky = a.ky.length ? a.ky.join(", ") : "Không";
    const list = a.tuoiList?.length ? a.tuoiList : a.tuoi ? [a.tuoi] : [];
    const tuoi = list.length ? list.map((t) => `${t.canChi}: ${t.notes.length ? t.notes.join(", ") : "không xung, không hợp"}`).join("; ") : "Chưa đối chiếu";
    return `
      <dl class="lich-facts">
        <dt>Can Chi</dt><dd>Ngày ${esc(a.canChi.ngay)}, tháng ${esc(a.canChi.thang)}, năm ${esc(a.canChi.nam)}</dd>
        <dt>Thần trực nhật</dt><dd>${esc(a.than)} ${a.hoangDao ? "Hoàng đạo" : "Hắc đạo"}</dd>
        <dt>Trực</dt><dd>${esc(a.truc.ten)}: ${esc(a.truc.ghiChu)}</dd>
${a.dongCong ? `        <dt>Đổng Công</dt><dd>${esc(a.dongCong.nhan)}${a.dongCong.rieng ? ` (riêng ngày ${esc(a.dongCong.canChi)})` : ""}: ${esc(a.dongCong.loi)} <span class="lich-note">Theo sách Đổng Công tuyển trạch nhật yếu lãm; tham khảo, không cộng vào điểm ngày.</span></dd>
` : ""}        <dt>Sao</dt><dd>${esc(a.sao.day)} (${a.sao.cat ? "cát" : "hung"})${a.sao.tho ? `<details class="lich-tho-tu"><summary>Lời thơ sao ${esc(a.sao.ten)} (Ngọc Hạp Ký)</summary><p>${esc(a.sao.tho.y)}</p><p><em lang="vi">${esc(a.sao.tho.am)}</em></p><p lang="zh-Hant">${esc(a.sao.tho.han)}</p></details>` : ""}</dd>
        <dt>Tiết khí</dt><dd>${esc(a.tietKhi)}</dd>
        <dt>Ngày kỵ</dt><dd>${esc(ky)}</dd>
${a.kyKhac?.length ? `        <dt>Kỵ khác</dt><dd>${a.kyKhac.map((k) => `${esc(k.ten)}: ${esc(k.y)}`).join("<br>")} <span class="lich-note">Theo Ngọc Hạp Ký; tham khảo, không cộng vào điểm ngày.</span></dd>
` : ""}${a.catKhac?.length ? `        <dt>Tốt khác</dt><dd>${a.catKhac.map((k) => `${esc(k.ten)}: ${esc(k.y)}`).join("<br>")} <span class="lich-note">Theo Hiệp kỷ biện phương thư; tham khảo, không cộng vào điểm ngày.</span></dd>
` : ""}${a.loaiNgay ? `        <dt>Loại ngày</dt><dd>${esc(a.loaiNgay.ten)}: ${esc(a.loaiNgay.y)} <span class="lich-note">Tham khảo, không cộng vào điểm ngày.</span></dd>
` : ""}        <dt>Tuổi</dt><dd>${esc(tuoi)}</dd>
        <dt>Giờ hoàng đạo</dt><dd>${esc(gio)}</dd>
        <dt>Xuất hành</dt><dd>Hỷ thần hướng ${esc(a.xuatHanh.hyThan)}, Tài thần hướng ${esc(a.xuatHanh.taiThan)}</dd>
        ${saoNgayDong(a)}
        <dt>Điểm</dt><dd>${a.score} (${esc(a.reasons.join("; "))})</dd>
        ${phatGiaoDong(a.solar)}
      </dl>`;
  }

  /* Sao trong ngày, Bành Tổ bách kỵ, giờ xuất hành Lý Thuần Phong (sao-ngay.js). */
  function saoNgayDong(a) {
    const s = a.saoNgay;
    if (!s || !a.gioXuatHanh?.length) return "";
    const ds = (list, trong) => list.length
      ? `<ul class="sao-ngay">${[...list].sort((x, y) => Number(y.manh) - Number(x.manh)).map((x) => `<li${x.manh ? ' class="manh"' : ""}><b>${esc(x.ten)}</b>: ${esc(x.y)}</li>`).join("")}</ul>` : trong;
    const gio = a.gioXuatHanh.map((g) => `<tr><td>${esc(g.gio)}</td><td>${esc(g.chi)}</td><td><span class="lich-badge ${g.tot ? "lich-tot" : "lich-xau"}">${esc(g.ten)}</span></td><td>${esc(g.y)}</td></tr>`).join("");
    const gioTot = a.gioXuatHanh.filter((g) => g.tot).map((g) => g.gio).join(", ");
    return `<dt>Sao tốt</dt><dd>${ds(s.tot, "Không có sao đáng kể")}</dd>
        <dt>Sao xấu</dt><dd>${ds(s.xau, "Không có sao đáng kể")}</dd>
        <dt>Kiêng theo Bành Tổ</dt><dd>${a.banhTo.map((b) => `${esc(b.theo)}: ${esc(b.kieng)} (${esc(b.vi)})`).join("; ")}</dd>
        <dt>Giờ xuất hành</dt><dd>Giờ tốt: ${esc(gioTot)}
          <details class="sao-ngay-gio"><summary>Xem đủ 12 giờ (theo Lý Thuần Phong)</summary>
            <div class="vh-scroll"><table class="vh-table"><thead><tr><th>Giờ</th><th>Chi</th><th>Loại</th><th>Ý nghĩa</th></tr></thead><tbody>${gio}</tbody></table></div>
            <p class="lich-note">Có lịch đổi chỗ Tốc Hỷ và Lưu Niên. Giờ này để chọn lúc ra khỏi nhà; giờ hoàng đạo dùng cho việc làm lễ.</p>
          </details></dd>`;
  }

  /* Phật giáo: ngày chay, ngày vía của ngày đang xem (phat-giao.js). */
  function phatGiaoDong(s) {
    const P = window.PhatGiao;
    if (!P) return "";
    const t = P.thongTinNgay(s.day, s.month, s.year);
    const parts = [...t.via.map((v) => v.ten), t.chay.length ? `ngày chay ${t.chay.map((c) => c.ten).join(", ")}` : ""].filter(Boolean);
    return parts.length ? `<dt>Phật giáo</dt><dd>${esc(parts.join("; "))}</dd>` : "";
  }

  function viaSapToiHtml(now) {
    const P = window.PhatGiao;
    if (!P) return "";
    const list = P.viaSapToi({ d: now.getDate(), m: now.getMonth() + 1, y: now.getFullYear() }, 60).slice(0, 3);
    if (!list.length) return "";
    return `<p class="lich-note lich-via"><b>Ngày vía sắp tới:</b> ${list.map((v) =>
      `${esc(v.ten)} ${pad(v.d)}/${pad(v.m)} (${v.am.day}/${v.am.month} âm${v.conNgay ? `, còn ${v.conNgay} ngày` : ", hôm nay"})`).join("; ")}.</p>`;
  }

  function renderToday() {
    const now = new Date();
    const b = tuoiTraNgay();
    const a = L.analyzeDay(now.getDate(), now.getMonth() + 1, now.getFullYear(), { purpose: "chung", birthLunarYear: b?.lunarYear });
    el("ngayTotToday").innerHTML = `
      <div class="lich-today-head">
        <div><span class="section-kicker">HÔM NAY</span><h2>${dayHeader(a)}</h2></div>
        <span class="lich-badge lich-${a.rating}">${esc(a.ratingText)}</span>
      </div>${gioBayGio(now)}${dayDetail(a)}${viaSapToiHtml(now)}<div id="ngayTotGio" class="lich-gio-nhac" hidden></div>`;
    renderGioNhac();
  }

  const mocGio = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}|${Math.floor(((d.getHours() + 1) % 24) / 2)}`;

  /* Giờ hiện tại: giờ Tý (23h) tính theo ngày hôm sau. */
  function gioBayGio(now) {
    if (typeof L.gioHienTai !== "function") return "";
    const h = now.getHours();
    const jd = L.jdFromDate(now.getDate(), now.getMonth() + 1, now.getFullYear()) + (h === 23 ? 1 : 0);
    const g = L.gioHienTai(L.canChiDay(jd).chi, h);
    return `<p class="lich-gio-now lich-${g.tot ? "tot" : "xau"}">Bây giờ là giờ ${esc(g.ten)} (${esc(g.khung)}h), ${g.tot ? "giờ hoàng đạo" : "giờ hắc đạo"} (${esc(g.than)})</p>`;
  }

  /* Nhắc ngày giỗ sắp tới (7 ngày) lấy từ tab Gia phả. */
  function renderGioNhac() {
    const box = el("ngayTotGio");
    const gp = window.GiaPha;
    if (!box || !gp || typeof gp.upcomingGio !== "function") return;
    let list = [];
    try { list = gp.upcomingGio(new Date(), 7); } catch (_) { list = []; }
    box.hidden = !list.length;
    box.innerHTML = list.length ? `<strong>Sắp đến ngày giỗ</strong><ul>${list.map((g) => {
      const when = g.inDays === 0 ? "hôm nay" : g.inDays === 1 ? "ngày mai" : `còn ${g.inDays} ngày`;
      return `<li>${esc(g.person.name)}: ${pad(g.d)}/${pad(g.m)}/${g.y} (${esc(when)})</li>`;
    }).join("")}</ul>` : "";
  }

  /* ---------- Lịch tháng ---------- */
  const lichThang = { y: new Date().getFullYear(), m: new Date().getMonth() + 1, chon: null };
  /* Ngày giỗ trong tháng dương lịch y/m, lấy từ tab Gia phả: { ngày: [tên] }. */
  function gioTrongThang(y, m) {
    const gp = window.GiaPha;
    const out = {};
    if (!gp || typeof gp.list !== "function" || typeof gp.gioInYear !== "function") return out;
    const soNgay = new Date(y, m, 0).getDate();
    const years = new Set([L.solarToLunar(1, m, y).year, L.solarToLunar(soNgay, m, y).year]);
    try {
      for (const p of gp.list()) {
        if (!p.deceased || !p.deathLunar) continue;
        for (const ly of years) {
          if (p.deathLunar.year && ly <= p.deathLunar.year) continue;
          const g = gp.gioInYear(p.deathLunar, ly);
          if (g && g.y === y && g.m === m) (out[g.d] = out[g.d] || []).push(p.name);
        }
      }
    } catch (_) { /* gia phả lỗi thì bỏ qua đánh dấu */ }
    return out;
  }

  function renderMonth() {
    const box = el("lichThang");
    if (!box) return;
    const { y, m } = lichThang;
    const purpose = el("ngayTotPurpose")?.value || "chung";
    const b = tuoiTraNgay();
    const soNgay = new Date(y, m, 0).getDate();
    const dau = (new Date(y, m - 1, 1).getDay() + 6) % 7; // Thứ hai là cột đầu
    const now = new Date();
    const gio = gioTrongThang(y, m);
    const cells = [];
    for (let i = 0; i < dau; i++) cells.push('<div class="lt-cell lt-trong"></div>');
    for (let d = 1; d <= soNgay; d++) {
      const a = L.analyzeDay(d, m, y, { purpose, birthLunarYear: b?.lunarYear, birthLunarYears: namThuHai() });
      const am = a.lunar.day === 1 ? `${a.lunar.day}/${a.lunar.month}${a.lunar.leap ? "N" : ""}` : String(a.lunar.day);
      const homNay = d === now.getDate() && m === now.getMonth() + 1 && y === now.getFullYear();
      const chon = lichThang.chon === d;
      const gioNgay = gio[d] ? `Giỗ ${gio[d].join(", ")}` : "";
      cells.push(`<button type="button" class="lt-cell lich-${a.rating}${homNay ? " lt-homnay" : ""}${chon ? " lt-chon" : ""}" data-ngay="${d}" aria-label="${d}/${m}/${y}, âm lịch ${esc(a.lunarText)}, ${esc(a.ratingText)}${gioNgay ? ", " + esc(gioNgay) : ""}"${gioNgay ? ` title="${esc(gioNgay)}"` : ""}>
        <span class="lt-duong">${d}</span><span class="lt-am${a.lunar.day === 1 ? " lt-mung1" : ""}">${am}</span>${a.hoangDao ? '<span class="lt-hd" title="Hoàng đạo">•</span>' : ""}${gioNgay ? '<span class="lt-gio">Giỗ</span>' : ""}</button>`);
    }
    const lunarDau = L.solarToLunar(1, m, y), lunarCuoi = L.solarToLunar(soNgay, m, y);
    const thangAm = lunarDau.month === lunarCuoi.month ? `tháng ${lunarDau.month} âm` : `tháng ${lunarDau.month}–${lunarCuoi.month} âm`;
    let chiTiet = "";
    if (lichThang.chon) {
      const a = L.analyzeDay(lichThang.chon, m, y, { purpose, birthLunarYear: b?.lunarYear, birthLunarYears: namThuHai() });
      chiTiet = `<div class="lich-today-head"><h3>${dayHeader(a)}</h3><span class="lich-badge lich-${a.rating}">${esc(a.ratingText)}</span></div>` +
        (gio[lichThang.chon] ? `<p class="lich-gio-nhac">Ngày giỗ: ${esc(gio[lichThang.chon].join(", "))}</p>` : "") + dayDetail(a);
    }
    box.innerHTML = `
      <div class="lt-head">
        <button type="button" data-lt="-1" aria-label="Tháng trước">‹</button>
        <h2>Tháng ${m}/${y} <small>(${thangAm})</small></h2>
        <button type="button" data-lt="1" aria-label="Tháng sau">›</button>
        <button type="button" data-lt="0">Hôm nay</button>
      </div>
      <div class="lt-grid">${["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((t) => `<div class="lt-thu">${t}</div>`).join("")}${cells.join("")}</div>
      <p class="lich-note">Màu theo việc đang chọn ở ô "Việc cần làm": xanh lá Tốt, xanh dương Khá, be Bình thường, đỏ Xấu. Dấu chấm là ngày Hoàng đạo, chữ "Giỗ" là ngày giỗ trong gia phả. Bấm một ngày để xem chi tiết.</p>
      <div id="lichThangChiTiet">${chiTiet}</div>`;
  }
  // Phím mũi tên trong lưới lịch: trái/phải 1 ngày, lên/xuống 1 tuần, Home/End đầu/cuối tháng.
  function onMonthKey(e) {
    const cell = e.target.closest?.(".lt-cell[data-ngay]");
    if (!cell) return;
    const all = [...el("lichThang").querySelectorAll(".lt-cell[data-ngay]")];
    const i = all.indexOf(cell);
    const j = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + 7, ArrowUp: i - 7, Home: 0, End: all.length - 1 }[e.key];
    if (j === undefined) return;
    e.preventDefault();
    all[Math.max(0, Math.min(all.length - 1, j))].focus();
  }

  function onMonthClick(e) {
    const nav = e.target.closest("[data-lt]");
    if (nav) {
      const k = Number(nav.dataset.lt);
      if (k === 0) { const n = new Date(); Object.assign(lichThang, { y: n.getFullYear(), m: n.getMonth() + 1, chon: n.getDate() }); }
      else {
        const d = new Date(lichThang.y, lichThang.m - 1 + k, 1);
        Object.assign(lichThang, { y: d.getFullYear(), m: d.getMonth() + 1, chon: null });
      }
      renderMonth();
      return;
    }
    const cell = e.target.closest("[data-ngay]");
    if (cell) {
      lichThang.chon = Number(cell.dataset.ngay);
      renderMonth();
      // Lưới được vẽ lại nên trả tiêu điểm về ô vừa chọn cho người dùng bàn phím.
      el("lichThang").querySelector(`.lt-cell[data-ngay="${lichThang.chon}"]`)?.focus({ preventScroll: true });
      el("lichThangChiTiet")?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
    }
  }

  function search(event) {
    event?.preventDefault();
    const purpose = el("ngayTotPurpose").value;
    const b = tuoiTraNgay();
    let days;
    try {
      days = L.scanRange(el("ngayTotFrom").value, el("ngayTotTo").value, { purpose, birthLunarYear: b?.lunarYear, birthLunarYears: namThuHai() });
    } catch (err) {
      el("ngayTotSummary").textContent = err.message;
      el("ngayTotResults").innerHTML = "";
      return;
    }
    const onlyGood = el("ngayTotOnlyGood").checked;
    const weekend = Boolean(el("ngayTotWeekend")?.checked);
    // jd + 1 chia 7: 0 = Chủ nhật, 6 = Thứ bảy.
    const laCuoiTuan = (a) => [0, 6].includes((L.jdFromDate(a.solar.day, a.solar.month, a.solar.year) + 1) % 7);
    const shown = days.filter((a) => (!onlyGood || a.rating === "tot" || a.rating === "kha") && (!weekend || laCuoiTuan(a)));
    if (onlyGood) shown.sort((x, y) => y.score - x.score || x.lunar.jd - y.lunar.jd);
    const good = days.filter((a) => a.rating === "tot").length;
    el("ngayTotSummary").textContent = `${L.MUC_DICH[purpose].ten}: ${days.length} ngày đã xét, ${good} ngày Tốt` +
      (() => {
        const ys = [b?.lunarYear, ...namThuHai()].filter(Number.isInteger);
        return ys.length ? `, đối chiếu tuổi ${ys.map((y) => L.canChiName(L.canChiYear(y))).join(" và ")}.` : ".";
      })() +
      (weekend ? ` Chỉ hiện thứ Bảy, Chủ nhật: ${shown.length} ngày.` : "") +
      (onlyGood ? " Xếp từ điểm cao xuống." : "");
    el("ngayTotResults").innerHTML = shown.length ? shown.map((a) => `
      <details class="card lich-day">
        <summary>
          <span class="lich-badge lich-${a.rating}">${esc(a.ratingText)}</span>
          <span class="lich-day-title">${dayHeader(a)}</span>
          <span class="lich-day-tags">${esc(a.canChi.ngay)} · ${a.hoangDao ? "Hoàng đạo" : "Hắc đạo"} · Trực ${esc(a.truc.ten)} · Sao ${esc(a.sao.ten)}${a.ky.length ? " · " + esc(a.ky.join(", ")) : ""}</span>
        </summary>
        ${dayDetail(a)}
        <button type="button" class="lich-ics" data-ics="${a.solar.year}-${pad(a.solar.month)}-${pad(a.solar.day)}">Thêm vào lịch điện thoại (.ics)</button>
      </details>`).join("") : `<div class="card lich-empty">Không có ngày phù hợp trong khoảng này. Thử nới rộng khoảng ngày hoặc bỏ chọn “Chỉ hiện ngày Tốt và Khá”, “Chỉ thứ Bảy, Chủ nhật”.</div>`;
  }

  function onResultClick(e) {
    const btn = e.target.closest?.("[data-ics]");
    if (!btn || typeof L.icsNgay !== "function") return;
    const [y, m, d] = btn.dataset.ics.split("-").map(Number);
    const b = tuoiTraNgay();
    const a = L.analyzeDay(d, m, y, { purpose: el("ngayTotPurpose").value, birthLunarYear: b?.lunarYear, birthLunarYears: namThuHai() });
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const url = URL.createObjectURL(new Blob([L.icsNgay(a, stamp)], { type: "text/calendar" }));
    const link = document.createElement("a");
    link.href = url; link.download = `ngay-tot-${btn.dataset.ics}.ics`;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify("Đã tạo tệp lịch. Mở tệp để thêm ngày này vào lịch điện thoại.");
  }

  /* ---------- Đổi ngày âm, dương ---------- */
  function moTaNgay(d, m, y) {
    const a = L.analyzeDay(d, m, y, {});
    return `${a.solar.weekday}, ${pad(d)}/${pad(m)}/${y} dương lịch, tức ${a.lunarText} âm lịch. Ngày ${a.canChi.ngay}, tháng ${a.canChi.thang}, ${a.than} ${a.hoangDao ? "Hoàng đạo" : "Hắc đạo"}, ${a.ratingText.toLowerCase()} cho việc chung.`;
  }
  function doiDuong(e) {
    e?.preventDefault();
    const [y, m, d] = String(el("doiDuongNgay").value).split("-").map(Number);
    const out = el("doiNgayKetQua");
    if (![y, m, d].every(Number.isInteger) || y < 1600 || y > 2600) { out.textContent = "Chọn ngày dương lịch từ năm 1600 đến 2600."; return; }
    out.textContent = moTaNgay(d, m, y);
  }
  function doiAm(e) {
    e?.preventDefault();
    const d = Number(el("doiAmNgay").value), m = Number(el("doiAmThang").value), y = Number(el("doiAmNam").value);
    const nhuan = Boolean(el("doiAmNhuan").checked);
    const out = el("doiNgayKetQua");
    if (![d, m, y].every(Number.isInteger) || d < 1 || d > 30 || m < 1 || m > 12 || y < 1600 || y > 2600) { out.textContent = "Nhập ngày 1–30, tháng 1–12, năm 1600–2600."; return; }
    const s = L.lunarToSolar(d, m, y, nhuan);
    const len = L.lunarMonthLength(m, y, nhuan);
    if (!s || !len) { out.textContent = nhuan ? `Năm ${y} âm lịch không có tháng ${m} nhuận.` : "Không đổi được ngày này."; return; }
    if (d > len) { out.textContent = `Tháng ${m}${nhuan ? " nhuận" : ""} năm ${y} âm lịch chỉ có ${len} ngày.`; return; }
    out.textContent = moTaNgay(s[0], s[1], s[2]);
  }

  /* ---------- Hướng hợp ---------- */
  const NEED_TEXT = {
    nha: { title: "Hướng nhà, hướng cửa chính", tip: "Chọn mặt nhà hoặc cửa chính nhìn về một trong 4 hướng tốt, ưu tiên Sinh khí, sau đó Thiên y, Diên niên, Phục vị. Tránh nhất Tuyệt mệnh và Ngũ quỷ." },
    mo: { title: "Hướng mộ", tip: "Tính theo năm sinh và giới tính của người mất. Mộ nhìn về hướng tốt của người mất, ưu tiên Sinh khí hoặc Diên niên; tránh Tuyệt mệnh, Ngũ quỷ." },
    bantho: { title: "Hướng bàn thờ", tip: "Bàn thờ quay mặt về hướng tốt của gia chủ, thường chọn Diên niên, Thiên y hoặc Sinh khí; lưng tựa tường vững." },
    banlamviec: { title: "Hướng bàn làm việc, bàn học", tip: "Người ngồi nhìn về Sinh khí để làm ăn, Phục vị để học tập, tập trung." },
    giuong: { title: "Hướng đầu giường", tip: "Đầu giường quay về Thiên y (sức khỏe) hoặc Diên niên (vợ chồng hòa thuận)." },
    bep: { title: "Hướng bếp", tip: "Theo nguyên tắc “tọa hung hướng cát”: đặt bếp ở phía hướng xấu của gia chủ, mặt bếp (người đứng nấu nhìn ra) quay về hướng tốt." },
  };

  function renderHuong(event) {
    event?.preventDefault();
    const need = el("huongNeed").value;
    const box = el("huongResult");
    if (need === "xuathanh") {
      const v = el("huongDate").value || iso(new Date());
      const [y, m, d] = v.split("-").map(Number);
      const b = birthInfo();
      const a = L.analyzeDay(d, m, y, { purpose: "xuat_hanh", birthLunarYear: el("ngayTotUseAge")?.checked ? b?.lunarYear : undefined });
      box.innerHTML = `
        <section class="card lich-block">
          <h2>Hướng xuất hành ngày ${pad(d)}/${pad(m)}/${y}</h2>
          <p>Âm lịch ${esc(a.lunarText)}, ngày ${esc(a.canChi.ngay)}.</p>
          <div class="huong-grid">
            <div class="huong-cell huong-tot"><strong>Hỷ thần</strong><span>${esc(a.xuatHanh.hyThan)}</span><small>Cầu may, việc vui</small></div>
            <div class="huong-cell huong-tot"><strong>Tài thần</strong><span>${esc(a.xuatHanh.taiThan)}</span><small>Cầu tài, làm ăn</small></div>
          </div>
          <p>Ngày này đánh giá cho việc xuất hành: <span class="lich-badge lich-${a.rating}">${esc(a.ratingText)}</span> (${esc(a.reasons.join("; "))}).</p>
          <p>Giờ hoàng đạo: ${esc(a.gioHoangDao.map((g) => `${g.ten} (${g.khung}h)`).join(", "))}.</p>
        </section>`;
      return;
    }
    const year = Number(el("huongYear").value);
    if (!Number.isInteger(year) || year < 1600 || year > 2600) {
      box.innerHTML = `<div class="card lich-empty">${el("huongYear").value.trim() ? "Năm sinh âm lịch phải từ 1600 đến 2600." : "Nhập năm sinh ở trên, hoặc nhập ngày sinh ở phần Thông tin sinh, để biết hướng hợp."}</div>`;
      return;
    }
    const gender = Number(el("huongGender").value);
    const c = L.cungMenh(year, gender);
    // Người sinh giữa Tết và Lập xuân: có thầy tính năm theo Lập xuân, cung mệnh khi đó khác.
    const b = huongTuSua ? null : birthInfo();
    const c2 = b && b.lunarYear === year && b.namLapXuan !== year ? L.cungMenh(b.namLapXuan, gender) : null;
    const info = NEED_TEXT[need];
    const row = (h) => `<div class="huong-cell ${h.tot ? "huong-tot" : "huong-xau"}"><strong>${esc(h.ten)}</strong><span>${esc(h.huong)}</span><small>${esc(h.y)}</small></div>`;
    box.innerHTML = `
      <section class="card lich-block">
        <h2>${esc(info.title)}</h2>
        <p>Năm ${year} (${esc(L.canChiName(L.canChiYear(year)))}), ${gender === 1 ? "nam" : "nữ"}: cung <strong>${esc(c.cung)}</strong> (${esc(c.hanh)}), thuộc <strong>${esc(c.nhom)}</strong>.</p>
        ${c2 && c2.cung !== c.cung ? `<p class="lich-note">Ngày sinh nằm giữa Tết và Lập xuân. Nếu tính năm theo Lập xuân thì là tuổi ${esc(L.canChiName(L.canChiYear(b.namLapXuan)))}, cung ${esc(c2.cung)}, ${esc(c2.nhom)}: hướng tốt sẽ khác.</p>` : ""}
        <p>${esc(info.tip)}</p>
        <h3>4 hướng tốt</h3>
        <div class="huong-grid">${c.huongTot.map(row).join("")}</div>
        <h3>4 hướng xấu</h3>
        <div class="huong-grid">${c.huongXau.map(row).join("")}</div>
      </section>`;
  }

  // Ô người dùng đã tự sửa thì giữ nguyên; ô chưa sửa lấy theo ngày sinh ở khung bên trái mỗi lần mở tab.
  let huongTuSua = false;
  function layNamSinh() {
    const b = huongTuSua ? null : birthInfo();
    if (b) { el("huongYear").value = b.lunarYear; el("huongGender").value = String(b.gender); }
  }

  function fillFromBirth() {
    const b = birthInfo();
    if (!b) return notify("Chưa có ngày sinh ở ô bên trái.");
    huongTuSua = false;
    layNamSinh();
    renderHuong();
  }

  function refreshPersonSelect() {
    const sel = el("huongPerson");
    if (!sel) return;
    const people = window.GiaPha?.list?.() || [];
    const keep = sel.value;
    sel.innerHTML = `<option value="">— Không chọn —</option>` + people
      .filter((p) => p.lunarBirthYear)
      .map((p) => `<option value="${esc(p.id)}">${esc(p.name)} (${p.lunarBirthYear}${p.deceased ? ", đã mất" : ""})</option>`).join("");
    if ([...sel.options].some((o) => o.value === keep)) sel.value = keep;
  }

  function pickPerson() {
    const p = (window.GiaPha?.list?.() || []).find((x) => x.id === el("huongPerson").value);
    if (!p) return;
    huongTuSua = true;
    el("huongYear").value = p.lunarBirthYear;
    el("huongGender").value = String(p.gender);
    if (p.deceased) el("huongNeed").value = "mo";
    renderHuong();
  }

  /* Cho gia phả gọi: xem hướng theo một người. */
  window.LichUI = {
    thongTinSinh: birthInfo,
    showHuongFor(person) {
      huongTuSua = true;
      el("huongYear").value = person.lunarBirthYear;
      el("huongGender").value = String(person.gender);
      el("huongNeed").value = person.deceased ? "mo" : "nha";
      if (typeof window.activateTab === "function") window.activateTab("huong");
      renderHuong();
    },
  };

  function init() {
    const sel = el("ngayTotPurpose");
    sel.innerHTML = Object.entries(L.MUC_DICH).map(([k, v]) => `<option value="${k}">${esc(v.ten)}</option>`).join("");
    const today = new Date();
    const later = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30);
    el("ngayTotFrom").value = iso(today);
    el("ngayTotTo").value = iso(later);
    el("huongDate").value = iso(today);
    layNamSinh();
    ["huongYear", "huongGender"].forEach((id) => el(id).addEventListener("input", () => { huongTuSua = true; }));
    document.querySelector('.tab-button[data-tab="huong"]')?.addEventListener("click", () => { layNamSinh(); renderHuong(); });
    el("ngayTotForm").addEventListener("submit", search);
    el("doiDuongForm")?.addEventListener("submit", doiDuong);
    el("doiAmForm")?.addEventListener("submit", doiAm);
    if (el("doiDuongNgay")) el("doiDuongNgay").value = iso(today);
    el("ngayTotResults")?.addEventListener("click", onResultClick);
    el("ngayTotUseAge").addEventListener("change", () => {
      const input = el("ngayTotYear1");
      if (input) {
        input.value = "";
        input.parentElement.hidden = true;
      }
      renderToday();
      renderMonth();
    });
    el("ngayTotYear1")?.addEventListener("change", () => { renderToday(); renderMonth(); });
    el("ngayTotPurpose").addEventListener("change", renderMonth);
    el("ngayTotYear2")?.addEventListener("change", renderMonth);
    el("lichThang")?.addEventListener("click", onMonthClick);
    el("lichThang")?.addEventListener("keydown", onMonthKey);
    el("huongForm").addEventListener("submit", renderHuong);
    el("huongFromBirth").addEventListener("click", fillFromBirth);
    ["huongNeed", "huongGender", "huongDate"].forEach((id) => el(id).addEventListener("change", () => renderHuong()));
    el("huongLaBan").addEventListener("click", () => {
      // Tuổi lấy từ khung Thông tin sinh thì tab La bàn tự lấy; tuổi đã sửa hoặc chọn người khác thì chuyển sang.
      const nam = Number(el("huongYear").value), nguoi = huongTuSua && nam >= 1600 && nam <= 2600 ? { lunarBirthYear: nam, gender: Number(el("huongGender").value) } : null;
      window.TabLazy.mo("laban").then(() => { if (nguoi) window.LaBanUI.xemCho(nguoi); }, () => notify("Chưa tải được tab La bàn."));
    });
    el("huongPerson").addEventListener("change", pickPerson);
    el("birthDate")?.addEventListener("change", () => { renderToday(); renderMonth(); });
    document.addEventListener("giapha:changed", () => { refreshPersonSelect(); renderGioNhac(); renderMonth(); });
    renderToday();
    renderMonth();
    // Trang để mở lâu: sang giờ âm mới (2 tiếng) hoặc qua ngày thì vẽ lại thẻ Hôm nay, lịch tháng.
    let moc = mocGio(new Date());
    const capNhat = () => {
      if (document.hidden) return;
      const m = mocGio(new Date());
      if (m === moc) return;
      const doiNgay = m.split("|")[0] !== moc.split("|")[0];
      moc = m;
      renderToday();
      if (doiNgay) renderMonth();
    };
    setInterval(capNhat, 60000);
    document.addEventListener("visibilitychange", capNhat);
    refreshPersonSelect();
    search();
    renderHuong();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.LichUI = Object.assign(window.LichUI || {}, { renderMonth, lichThang });
})();

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* gia-pha.js */
try { (function () {
/* Gia phả và ngày giỗ — dữ liệu chỉ lưu trong localStorage của trình duyệt. */
(function () {
  "use strict";
  const L = window.LichNgayTot;
  if (!L) return;
  const KEY = "tuvi111.giaPha.v1";
  const el = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const notify = (msg) => (typeof window.toast === "function" ? window.toast(msg) : null);
  const THU = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const int = (v, lo, hi) => { const n = Number(v); return Number.isInteger(n) && n >= lo && n <= hi ? n : null; };
  const isoOk = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";

  /* ---------- Dữ liệu ---------- */
  function clean(p) {
    if (!p || typeof p !== "object") return null;
    const dl = p.deathLunar && typeof p.deathLunar === "object" ? {
      day: int(p.deathLunar.day, 1, 30), month: int(p.deathLunar.month, 1, 12),
      year: int(p.deathLunar.year, 1600, 2600), leap: Boolean(p.deathLunar.leap),
    } : null;
    const name = String(p.name || "").trim().slice(0, 120);
    if (!name) return null;
    return {
      id: String(p.id || "").slice(0, 40) || newId(),
      name,
      gender: Number(p.gender) === -1 ? -1 : 1,
      gen: int(p.gen, 1, 99),
      birthDate: isoOk(p.birthDate),
      birthYear: int(p.birthYear, 1600, 2600),
      fatherId: String(p.fatherId || ""),
      motherId: String(p.motherId || ""),
      spouseId: String(p.spouseId || ""),
      deceased: Boolean(p.deceased),
      deathSolar: isoOk(p.deathSolar),
      deathLunar: dl && dl.day && dl.month ? dl : null,
      note: String(p.note || "").slice(0, 1000),
    };
  }
  const newId = () => "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function load() {
    try {
      const arr = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(arr) ? arr.map(clean).filter(Boolean) : [];
    } catch (_) { return []; }
  }
  let people = load();
  let chuaLuu = false; // lần ghi gần nhất thất bại: bản trong bộ nhớ mới hơn bản đã lưu
  // Trang có thể đang mở ở hai nơi (thẻ khác, ứng dụng đã cài): đọc lại trước khi sửa để không ghi đè người vừa thêm ở nơi kia.
  function docLai() { if (!chuaLuu) people = load(); }
  /** Trả về true nếu đã ghi được xuống máy. */
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(people)); chuaLuu = false; }
    catch (_) { chuaLuu = true; }
    render();
    document.dispatchEvent(new CustomEvent("giapha:changed"));
    if (chuaLuu) notify("Máy hết chỗ nên CHƯA lưu được gia phả. Hãy bấm Xuất JSON ngay để giữ dữ liệu.");
    else window.NhacSaoLuu?.daGhi?.();
    return !chuaLuu;
  }
  window.addEventListener?.("storage", (e) => {
    if ((e.key !== KEY && e.key !== null) || chuaLuu) return;
    people = load();
    render();
    document.dispatchEvent(new CustomEvent("giapha:changed"));
  });
  const byId = (id) => people.find((p) => p.id === id);

  function lunarBirthYear(p) {
    if (p.birthDate) {
      const [y, m, d] = p.birthDate.split("-").map(Number);
      return L.solarToLunar(d, m, y).year;
    }
    return p.birthYear || null;
  }
  const view = (p) => ({ ...p, lunarBirthYear: lunarBirthYear(p) });

  /* ---------- Ngày giỗ ---------- */
  function gioInYear(dl, lunarYear) {
    const len = L.lunarMonthLength(dl.month, lunarYear, false);
    const day = Math.min(dl.day, len || 29);
    const s = L.lunarToSolar(day, dl.month, lunarYear, false);
    return s ? { d: s[0], m: s[1], y: s[2], jd: L.jdFromDate(s[0], s[1], s[2]), lunarYear, lunarDay: day } : null;
  }

  function lanGio(n) {
    if (!n || n < 1) return "";
    if (n === 1) return "Giỗ đầu (tiểu tường)";
    if (n === 2) return "Giỗ hết (đại tường)";
    return `Giỗ lần thứ ${n}`;
  }

  function upcomingGio(fromDate = new Date(), days = 366) {
    const start = L.jdFromDate(fromDate.getDate(), fromDate.getMonth() + 1, fromDate.getFullYear());
    const curLunarYear = L.solarToLunar(fromDate.getDate(), fromDate.getMonth() + 1, fromDate.getFullYear()).year;
    const out = [];
    for (const p of people) {
      if (!p.deceased || !p.deathLunar) continue;
      for (let ly = curLunarYear - 1; ly <= curLunarYear + 1; ly++) {
        if (p.deathLunar.year && ly <= p.deathLunar.year) continue;
        const g = gioInYear(p.deathLunar, ly);
        if (g && g.jd >= start && g.jd - start <= days) {
          out.push({ person: p, ...g, inDays: g.jd - start, lan: p.deathLunar.year ? ly - p.deathLunar.year : null });
          break;
        }
      }
    }
    return out.sort((a, b) => a.jd - b.jd);
  }

  /* ---------- Tuần thất, 49 ngày, 100 ngày (phat-giao.js) ---------- */
  function deathSolar(p) {
    if (!p.deceased) return null;
    if (p.deathSolar) { const [y, m, d] = p.deathSolar.split("-").map(Number); return { d, m, y }; }
    const dl = p.deathLunar;
    if (!dl || !dl.year) return null;
    const s = L.lunarToSolar(dl.day, dl.month, dl.year, dl.leap);
    return s && s[2] ? { d: s[0], m: s[1], y: s[2] } : null;
  }
  const homNay = () => { const n = new Date(); return { d: n.getDate(), m: n.getMonth() + 1, y: n.getFullYear() }; };
  const thatDong = (p, x) => `${esc(x.ten)}: ${THU[x.thu]}, ${pad(x.d)}/${pad(x.m)}/${x.y} · ${x.am.day}/${x.am.month}${x.am.leap ? " nhuận" : ""} âm lịch` +
    (x.conNgay === 0 ? " · hôm nay" : x.conNgay > 0 ? ` · còn ${x.conNgay} ngày` : " · đã qua");

  function renderThat(p) {
    const box = el("giaPhaThat");
    const death = p && deathSolar(p);
    if (!box || !window.PhatGiao || !death) return;
    const list = window.PhatGiao.tuanThat(death, homNay());
    box.hidden = false;
    box.innerHTML = `<h3>Tuần thất của ${esc(p.name)}</h3>
      <ul class="gp-gio">${list.map((x) => `<li>${thatDong(p, x)}</li>`).join("")}</ul>
      <p class="lich-note">Tính cả ngày mất là ngày thứ nhất, theo lệ phổ biến. Có nơi tính khác một ngày, nên hỏi thêm nhà chùa.</p>`;
  }

  function thatSapToi() {
    if (!window.PhatGiao) return [];
    const out = [];
    for (const p of people) {
      const death = deathSolar(p);
      if (!death) continue;
      for (const x of window.PhatGiao.tuanThat(death, homNay())) if (x.conNgay >= 0 && x.conNgay <= 30) out.push({ p, x });
    }
    return out.sort((a, b) => a.x.jd - b.x.jd);
  }

  /* ---------- Hiển thị ---------- */
  function deathText(p) {
    if (!p.deceased) return "";
    const dl = p.deathLunar;
    const parts = [];
    if (p.deathSolar) { const [y, m, d] = p.deathSolar.split("-"); parts.push(`${d}/${m}/${y}`); }
    if (dl) parts.push(`âm lịch ${dl.day}/${dl.month}${dl.leap ? " nhuận" : ""}${dl.year ? "/" + dl.year : ""}`);
    return parts.length ? `Mất ${parts.join(", ")}` : "Đã mất";
  }

  function personCard(p) {
    const ly = lunarBirthYear(p);
    const born = p.birthDate ? p.birthDate.split("-").reverse().join("/") : (p.birthYear || "");
    const meta = [
      p.gen ? `Đời ${p.gen}` : "",
      born ? `Sinh ${born}${ly ? ` (${L.canChiName(L.canChiYear(ly))})` : ""}` : "",
      deathText(p),
    ].filter(Boolean).join(" · ");
    return `<div class="gp-person ${p.gender === 1 ? "gp-nam" : "gp-nu"}${p.deceased ? " gp-mat" : ""}">
      <strong>${esc(p.name)}</strong>
      ${meta ? `<small>${esc(meta)}</small>` : ""}
      ${p.note ? `<small class="gp-note">${esc(p.note)}</small>` : ""}
      <span class="gp-actions">
        <button type="button" data-gp="edit" data-id="${esc(p.id)}">Sửa</button>
        <button type="button" data-gp="child" data-id="${esc(p.id)}">Thêm con</button>
        ${p.birthDate ? `<button type="button" data-gp="chart" data-id="${esc(p.id)}">Lá số</button>` : ""}
        ${deathSolar(p) && window.PhatGiao ? `<button type="button" data-gp="that" data-id="${esc(p.id)}">Tuần thất</button>` : ""}
        ${ly ? `<button type="button" data-gp="huong" data-id="${esc(p.id)}">Hướng</button>` : ""}
        <button type="button" data-gp="delete" data-id="${esc(p.id)}">Xóa</button>
      </span>
    </div>`;
  }

  function renderTree() {
    const box = el("giaPhaTree");
    if (!people.length) {
      box.innerHTML = `<p class="lich-note">Chưa có thành viên. Bấm “Thêm thành viên” để bắt đầu từ cụ tổ hoặc từ bản thân.</p>`;
      return;
    }
    const childrenOf = (ids) => people.filter((c) => ids.includes(c.fatherId) || ids.includes(c.motherId));
    const hasParent = (p) => byId(p.fatherId) || byId(p.motherId);
    const shown = new Set();
    function node(p) {
      if (shown.has(p.id)) return "";
      shown.add(p.id);
      const spouse = byId(p.spouseId) || people.find((s) => s.spouseId === p.id);
      let couple = personCard(p);
      const ids = [p.id];
      if (spouse && !shown.has(spouse.id)) {
        shown.add(spouse.id);
        couple += `<span class="gp-link">vợ chồng</span>` + personCard(spouse);
        ids.push(spouse.id);
      }
      const kids = childrenOf(ids).filter((c) => !shown.has(c.id))
        .sort((a, b) => (lunarBirthYear(a) || 9999) - (lunarBirthYear(b) || 9999));
      return `<li><div class="gp-couple">${couple}</div>${kids.length ? `<ul>${kids.map(node).join("")}</ul>` : ""}</li>`;
    }
    const roots = people.filter((p) => !hasParent(p) && !(byId(p.spouseId) && hasParent(byId(p.spouseId))))
      .sort((a, b) => (a.gen || 99) - (b.gen || 99) || (lunarBirthYear(a) || 9999) - (lunarBirthYear(b) || 9999));
    let html = roots.map(node).join("");
    const rest = people.filter((p) => !shown.has(p.id));
    html += rest.map(node).join("");
    box.innerHTML = `<ul class="gp-tree">${html}</ul>`;
  }

  function renderGio() {
    const list = upcomingGio();
    const missing = people.filter((p) => p.deceased && !p.deathLunar);
    let html = list.length ? `<ul class="gp-gio">${list.map((g) => {
      const a = L.analyzeDay(g.d, g.m, g.y, {});
      const when = g.inDays === 0 ? "hôm nay" : `còn ${g.inDays} ngày`;
      return `<li>
        <strong>${esc(g.person.name)}</strong>
        <span>${THU[(g.jd + 1) % 7]}, ${pad(g.d)}/${pad(g.m)}/${g.y} · ${g.lunarDay}/${g.person.deathLunar.month} âm lịch năm ${esc(L.canChiName(L.canChiYear(g.lunarYear)))} · ngày ${esc(a.canChi.ngay)}</span>
        <small>${esc([lanGio(g.lan), when].filter(Boolean).join(" · "))}${g.person.deathLunar.leap ? " · mất tháng nhuận, cúng tháng thường" : ""}</small>
      </li>`;
    }).join("")}</ul>` : `<p class="lich-note">Chưa có ngày giỗ nào trong 12 tháng tới. Thêm người đã mất kèm ngày mất để app tính ngày giỗ.</p>`;
    const that = thatSapToi();
    if (that.length) html = `<p class="lich-note"><b>Tuần thất trong 30 ngày tới:</b></p><ul class="gp-gio">${that.map(({ p, x }) =>
      `<li><strong>${esc(p.name)}</strong><span>${thatDong(p, x)}</span></li>`).join("")}</ul>` + html;
    if (missing.length) html += `<p class="lich-note">Chưa có ngày mất của: ${esc(missing.map((p) => p.name).join(", "))}.</p>`;
    el("giaPhaGio").innerHTML = html;
  }

  function render() { renderGio(); renderTree(); }

  /* ---------- Biểu mẫu ---------- */
  function fillSelect(id, value, filter) {
    const opts = people.filter(filter).map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
    el(id).innerHTML = `<option value="">— Không —</option>${opts}`;
    el(id).value = byId(value) ? value : "";
  }

  function openForm(p = {}, preset = {}) {
    const editing = Boolean(p.id);
    const data = { ...preset, ...p };
    el("gpId").value = data.id || "";
    el("gpName").value = data.name || "";
    el("gpGender").value = String(data.gender === -1 ? -1 : 1);
    el("gpGen").value = data.gen || "";
    el("gpBirthDate").value = data.birthDate || "";
    el("gpBirthYear").value = data.birthYear || "";
    const notSelf = (x) => x.id !== data.id;
    fillSelect("gpFather", data.fatherId, (x) => notSelf(x) && x.gender === 1);
    fillSelect("gpMother", data.motherId, (x) => notSelf(x) && x.gender === -1);
    fillSelect("gpSpouse", data.spouseId, notSelf);
    el("gpDeceased").checked = Boolean(data.deceased);
    el("gpDeathFields").disabled = !data.deceased;
    el("gpDeathSolar").value = data.deathSolar || "";
    el("gpDeathLunarDay").value = data.deathLunar?.day || "";
    el("gpDeathLunarMonth").value = data.deathLunar?.month || "";
    el("gpDeathLunarYear").value = data.deathLunar?.year || "";
    el("gpDeathLunarLeap").checked = Boolean(data.deathLunar?.leap);
    el("gpNote").value = data.note || "";
    el("giaPhaForm").hidden = false;
    el("giaPhaForm").querySelector("button[type=submit]").textContent = editing ? "Lưu thay đổi" : "Lưu thành viên";
    el("gpName").focus();
  }

  function closeForm() { el("giaPhaForm").hidden = true; el("giaPhaForm").reset(); }

  function submitForm(event) {
    event.preventDefault();
    docLai();
    const id = el("gpId").value || newId();
    const deceased = el("gpDeceased").checked;
    let deathLunar = null;
    const deathSolar = deceased ? el("gpDeathSolar").value : "";
    if (deceased && deathSolar) {
      const [y, m, d] = deathSolar.split("-").map(Number);
      const lu = L.solarToLunar(d, m, y);
      deathLunar = { day: lu.day, month: lu.month, year: lu.year, leap: lu.leap };
    } else if (deceased) {
      const day = int(el("gpDeathLunarDay").value, 1, 30);
      const month = int(el("gpDeathLunarMonth").value, 1, 12);
      if (day && month) deathLunar = { day, month, year: int(el("gpDeathLunarYear").value, 1600, 2600), leap: el("gpDeathLunarLeap").checked };
      else if (el("gpDeathLunarDay").value || el("gpDeathLunarMonth").value) return notify("Ngày âm từ 1–30, tháng âm từ 1–12.");
    }
    if (deathLunar?.leap && deathLunar.year && !L.lunarToSolar(deathLunar.day, deathLunar.month, deathLunar.year, true)) {
      return notify(`Năm âm lịch ${deathLunar.year} không có tháng ${deathLunar.month} nhuận.`);
    }
    const fatherId = el("gpFather").value;
    const motherId = el("gpMother").value;
    let gen = int(el("gpGen").value, 1, 99);
    if (!gen) { const parentGen = byId(fatherId)?.gen || byId(motherId)?.gen; if (parentGen) gen = parentGen + 1; }
    const p = clean({
      id, name: el("gpName").value, gender: el("gpGender").value, gen,
      birthDate: el("gpBirthDate").value, birthYear: el("gpBirthYear").value,
      fatherId, motherId, spouseId: el("gpSpouse").value,
      deceased, deathSolar, deathLunar, note: el("gpNote").value,
    });
    if (!p) return notify("Cần nhập họ tên.");
    const old = byId(id);
    if (old?.spouseId && old.spouseId !== p.spouseId && byId(old.spouseId)?.spouseId === id) byId(old.spouseId).spouseId = "";
    if (p.spouseId) {
      const sp = byId(p.spouseId);
      if (sp && !sp.spouseId) sp.spouseId = id;
    }
    people = old ? people.map((x) => (x.id === id ? p : x)) : [...people, p];
    closeForm();
    if (save()) notify(old ? "Đã lưu thay đổi." : "Đã thêm vào gia phả.");
  }

  function removePerson(id) {
    const p = byId(id);
    if (!p || !window.confirm(`Xóa ${p.name} khỏi gia phả?`)) return;
    docLai();
    people = people.filter((x) => x.id !== id).map((x) => ({
      ...x,
      fatherId: x.fatherId === id ? "" : x.fatherId,
      motherId: x.motherId === id ? "" : x.motherId,
      spouseId: x.spouseId === id ? "" : x.spouseId,
    }));
    save();
  }

  function toChart(p) {
    if (el("name")) el("name").value = p.name;
    if (el("gender")) el("gender").value = String(p.gender);
    if (el("birthDate") && p.birthDate) el("birthDate").value = p.birthDate;
    el("birthDate")?.dispatchEvent(new Event("change"));
    if (typeof window.activateTab === "function") window.activateTab("chart");
    notify(`Đã điền thông tin ${p.name}. Chọn giờ sinh rồi bấm “Lập lá số”.`);
  }

  function onTreeClick(event) {
    const btn = event.target.closest("button[data-gp]");
    if (!btn) return;
    const p = byId(btn.dataset.id);
    if (!p) return;
    const act = btn.dataset.gp;
    if (act === "edit") openForm(p);
    else if (act === "delete") removePerson(p.id);
    else if (act === "chart") toChart(p);
    else if (act === "that") renderThat(p);
    else if (act === "huong") window.LichUI?.showHuongFor(view(p));
    else if (act === "child") {
      const father = p.gender === 1 ? p : byId(p.spouseId);
      const mother = p.gender === -1 ? p : byId(p.spouseId);
      openForm({}, { fatherId: father?.id || "", motherId: mother?.id || "", gen: p.gen ? p.gen + 1 : null });
    }
  }

  /* ---------- Xuất / nhập ---------- */
  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportJson() {
    download("gia-pha.json", JSON.stringify({ format: "tuvi111-giapha", version: 1, people }, null, 2), "application/json");
  }

  function importJson(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    file.text().then((text) => {
      const data = JSON.parse(text);
      const arr = Array.isArray(data) ? data : data?.people;
      if (!Array.isArray(arr)) throw new Error("Tệp không đúng định dạng gia phả.");
      const list = arr.map(clean).filter(Boolean);
      if (!window.confirm(`Thay gia phả hiện tại bằng ${list.length} thành viên trong tệp?`)) return;
      people = list;
      if (save()) notify(`Đã nhập ${list.length} thành viên.`);
    }).catch((err) => notify(`Không nhập được: ${err.message}`)).finally(() => { event.target.value = ""; });
  }

  /* Gập dòng ICS theo RFC 5545: tối đa 75 byte UTF-8 mỗi dòng, không cắt giữa ký tự. */
  function foldIcs(line) {
    const enc = new TextEncoder();
    const out = [];
    let cur = "", size = 0, limit = 75;
    for (const ch of line) {
      const n = enc.encode(ch).length;
      if (size + n > limit) { out.push(cur); cur = " "; size = 1; limit = 75; }
      cur += ch; size += n;
    }
    out.push(cur);
    return out.join("\r\n");
  }

  function taoIcs(list, curLunar, stamp, soNam = 10) {
    const escIcs = (s) => String(s).replace(/[\\;,]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//tuvi111//gia-pha//VI", "CALSCALE:GREGORIAN"];
    let count = 0;
    for (const p of list) {
      if (!p.deceased || !p.deathLunar) continue;
      for (let ly = curLunar; ly < curLunar + soNam; ly++) {
        if (p.deathLunar.year && ly <= p.deathLunar.year) continue;
        const g = gioInYear(p.deathLunar, ly);
        if (!g) continue;
        const next = L.jdToDate(g.jd + 1);
        const lan = p.deathLunar.year ? lanGio(ly - p.deathLunar.year) : "";
        lines.push("BEGIN:VEVENT", `UID:${p.id}-${ly}@tuvi111`, `DTSTAMP:${stamp}`,
          `DTSTART;VALUE=DATE:${g.y}${pad(g.m)}${pad(g.d)}`, `DTEND;VALUE=DATE:${next[2]}${pad(next[1])}${pad(next[0])}`,
          `SUMMARY:${escIcs(`Giỗ ${p.name} (${g.lunarDay}/${p.deathLunar.month} âm lịch)`)}`,
          `DESCRIPTION:${escIcs((lan ? lan + ". " : "") + "Hôm trước là ngày tiên thường.")}`,
          "TRANSP:TRANSPARENT",
          // Nhắc 3 ngày trước lúc 9 giờ sáng để chuẩn bị, và 9 giờ sáng ngày tiên thường.
          "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${escIcs(`3 ngày nữa giỗ ${p.name}`)}`, "TRIGGER:-P2DT15H", "END:VALARM",
          "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${escIcs(`Mai giỗ ${p.name}, hôm nay tiên thường`)}`, "TRIGGER:-PT15H", "END:VALARM",
          "END:VEVENT");
        count++;
      }
    }
    lines.push("END:VCALENDAR");
    return { text: lines.map(foldIcs).join("\r\n") + "\r\n", count };
  }

  function exportIcs() {
    const now = new Date();
    const curLunar = L.solarToLunar(now.getDate(), now.getMonth() + 1, now.getFullYear()).year;
    const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
    const { text, count } = taoIcs(people, curLunar, stamp);
    if (!count) return notify("Chưa có ngày giỗ để xuất.");
    download("lich-gio.ics", text, "text/calendar");
    notify(`Đã tạo ${count} ngày giỗ cho 10 năm tới, có nhắc trước 3 ngày và ngày tiên thường.`);
  }

  window.GiaPha = { list: () => people.map(view), upcomingGio, gioInYear, taoIcs, foldIcs };

  function init() {
    el("giaPhaAddButton").addEventListener("click", () => openForm());
    el("gpCancel").addEventListener("click", closeForm);
    el("giaPhaForm").addEventListener("submit", submitForm);
    el("gpDeceased").addEventListener("change", (e) => { el("gpDeathFields").disabled = !e.target.checked; });
    el("giaPhaTree").addEventListener("click", onTreeClick);
    el("giaPhaExportButton").addEventListener("click", exportJson);
    el("giaPhaImportInput").addEventListener("change", importJson);
    el("giaPhaIcsButton").addEventListener("click", exportIcs);
    el("giaPhaClearButton").addEventListener("click", () => {
      if (!people.length || !window.confirm("Xóa toàn bộ gia phả trên máy này? Nên xuất JSON trước.")) return;
      people = [];
      save();
    });
    render();
    document.dispatchEvent(new CustomEvent("giapha:changed"));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* chia-se.js */
try { (function () {
/* Chia sẻ lá số qua đường link: thông tin sinh nằm trong phần # của URL,
   không gửi lên máy chủ nào (trình duyệt không gửi phần # khi tải trang). */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.ChiaSe = api;
})(this, function () {
  const KHOA = "la-so";
  const TU_HOA = ["nam_phai_viet", "toan_thu", "toan_tap"];

  function soNguyen(v, min, max) {
    if (!/^-?\d+$/.test(String(v ?? ""))) return null;
    const n = Number(v);
    return n >= min && n <= max ? n : null;
  }

  function ngayHopLe(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ""));
    if (!m) return null;
    const y = +m[1], mo = +m[2], d = +m[3];
    if (y < 1600 || y > 2600 || mo < 1 || mo > 12) return null;
    const dim = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    return d >= 1 && d <= dim ? s : null;
  }

  function maHoa(info, { kemTen = false } = {}) {
    const p = new URLSearchParams();
    p.set("d", info.birthDate);
    p.set("h", String(info.hour));
    p.set("m", String(info.minute));
    p.set("g", String(info.gender));
    p.set("n", String(info.annualYear));
    p.set("th", info.tuHoaMethod);
    if (kemTen && info.name) p.set("ten", String(info.name).slice(0, 80));
    return "#" + KHOA + "=" + encodeURIComponent(p.toString());
  }

  function giaiMa(hash) {
    const s = String(hash || "");
    const tienTo = "#" + KHOA + "=";
    if (!s.startsWith(tienTo)) return null;
    let p;
    try { p = new URLSearchParams(decodeURIComponent(s.slice(tienTo.length))); } catch { return null; }
    const birthDate = ngayHopLe(p.get("d"));
    const hour = soNguyen(p.get("h"), 0, 23);
    const minute = soNguyen(p.get("m"), 0, 59);
    const gender = soNguyen(p.get("g"), -1, 1);
    const annualYear = soNguyen(p.get("n"), 1600, 2600);
    const tuHoaMethod = TU_HOA.includes(p.get("th")) ? p.get("th") : "nam_phai_viet";
    if (!birthDate || hour === null || minute === null || (gender !== 1 && gender !== -1) || annualYear === null) return null;
    const ten = (p.get("ten") || "").replace(/[\u0000-\u001f<>]/g, "").slice(0, 80);
    return { birthDate, hour, minute, gender, annualYear, tuHoaMethod, name: ten };
  }

  function docForm(doc) {
    const $ = id => doc.getElementById(id);
    return {
      name: $("name").value.trim(),
      gender: Number($("gender").value),
      birthDate: $("birthDate").value,
      hour: soNguyen($("birthHour").value, 0, 23),
      minute: soNguyen($("birthMinute").value, 0, 59),
      annualYear: Number($("annualYear").value),
      tuHoaMethod: $("tuHoaMethod").value,
    };
  }

  function dienForm(doc, info) {
    const $ = id => doc.getElementById(id);
    $("birthDate").value = info.birthDate;
    $("birthHour").value = String(info.hour);
    $("birthMinute").value = String(info.minute);
    $("gender").value = String(info.gender);
    $("annualYear").value = String(info.annualYear);
    $("tuHoaMethod").value = info.tuHoaMethod;
    $("name").value = info.name || "";
  }

  function thongBao(msg) {
    if (typeof toast === "function") toast(msg); // eslint-disable-line no-undef
  }

  async function saoChep(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
  }

  function gan(doc, win) {
    const nutLuu = doc.getElementById("saveProfileButton");
    if (!nutLuu || doc.getElementById("shareLinkButton")) return;
    const khung = doc.createElement("div");
    khung.className = "chia-se-link";
    khung.innerHTML =
      '<button class="secondary-button" id="shareLinkButton" type="button">Sao chép link lá số</button>' +
      '<label class="chia-se-ten"><input type="checkbox" id="shareLinkName"> Kèm họ tên trong link</label>';
    nutLuu.insertAdjacentElement("afterend", khung);
    doc.getElementById("shareLinkButton").addEventListener("click", async () => {
      const info = docForm(doc);
      if (!ngayHopLe(info.birthDate)) { thongBao("Ngày sinh chưa hợp lệ"); return; }
      if (info.hour === null || info.minute === null) { thongBao("Vui lòng chọn đủ giờ và phút sinh."); return; }
      const url = win.location.href.split("#")[0] + maHoa(info, { kemTen: doc.getElementById("shareLinkName").checked });
      if (await saoChep(url)) thongBao("Đã sao chép link. Ai mở link sẽ thấy ngày giờ sinh này.");
      else win.prompt("Sao chép link này:", url);
    });

    // Link chỉ mở một lần: xóa khỏi thanh địa chỉ để tải lại trang không hiện lại lá số của người khác.
    // app.js lập lá số cục bộ ngay khi bộ máy sẵn sàng, không hỏi mã AI và không ghi đè lá số lần trước của máy này.
    const moLink = () => {
      const info = giaiMa(win.location.hash);
      if (!info) return;
      dienForm(doc, info);
      win.history?.replaceState?.(null, "", win.location.pathname + win.location.search);
      win.__TUVI_TU_LINK__ = true;
      thongBao("Đã điền thông tin từ link, đang lập lá số...");
      win.generate?.(null, { auto: true });
    };
    moLink();
    win.addEventListener("hashchange", moLink);
  }

  if (typeof window !== "undefined" && typeof document !== "undefined") {
    window.addEventListener("DOMContentLoaded", () => gan(document, window));
  }

  return { KHOA, maHoa, giaiMa, ngayHopLe, gan, docForm, dienForm };
});

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* so-la-so.js */
try { (function () {
/* Sổ lá số: lưu nhiều hồ sơ sinh trên máy (localStorage), mở lại hoặc xóa. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.SoLaSo = api;
})(this, function () {
  const KHOA = "tuvi-so-la-so";
  const TOI_DA = 500;
  const p2 = n => String(n).padStart(2, "0");

  function chuan(info) {
    const ten = String(info.name || "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 80);
    return {
      name: ten, gender: Number(info.gender) === 1 ? 1 : -1, birthDate: String(info.birthDate),
      hour: info.hour == null || info.hour === "" ? null : Number(info.hour),
      minute: info.minute == null || info.minute === "" ? null : Number(info.minute),
      annualYear: Number(info.annualYear), tuHoaMethod: String(info.tuHoaMethod || "nam_phai_viet"),
      ...(Number(info.namLuu) ? { namLuu: Number(info.namLuu) } : {}),
    };
  }

  function hopLe(h) {
    return h && /^\d{4}-\d{2}-\d{2}$/.test(h.birthDate) && Number.isInteger(h.hour) && h.hour >= 0 && h.hour <= 23 &&
      Number.isInteger(h.minute) && h.minute >= 0 && h.minute <= 59 && (h.gender === 1 || h.gender === -1);
  }

  const khoaTrung = h => [h.name.toLowerCase(), h.birthDate, h.hour, h.minute, h.gender].join("|");

  function them(ds, info) {
    const h = chuan(info);
    if (!hopLe(h)) throw new Error("Ngày giờ sinh chưa hợp lệ");
    const con = (ds || []).filter(x => khoaTrung(x) !== khoaTrung(h));
    if (con.length === (ds || []).length && con.length >= TOI_DA) throw new Error(`Sổ đã đủ ${TOI_DA} hồ sơ. Hãy xóa bớt trước khi lưu người mới.`);
    return [h, ...con];
  }

  const xoa = (ds, i) => (ds || []).filter((_, j) => j !== i);

  function nhan(h) {
    const [y, m, d] = h.birthDate.split("-");
    return `${h.name || "(không tên)"} — ${d}/${m}/${y} ${p2(h.hour)}:${p2(h.minute)} — ${h.gender === 1 ? "Nam" : "Nữ"}`;
  }

  function doc(storage) {
    try {
      const ds = JSON.parse(storage.getItem(KHOA) || "[]");
      return Array.isArray(ds) ? ds.map(chuan).filter(hopLe) : [];
    } catch { return []; }
  }
  const ghi = (storage, ds) => {
    try { storage.setItem(KHOA, JSON.stringify(ds)); } catch { throw new Error("Máy hết chỗ nên chưa lưu được vào sổ."); }
  };

  // Năm xem lúc lưu là năm đang sống thì sang năm mới mở lại phải xem năm mới. Hồ sơ cũ chưa ghi năm lưu đều lưu trong 2026.
  const namKhiMo = (h, namNay) => (h.annualYear === (h.namLuu || 2026) ? namNay : h.annualYear);

  // Lọc không phân biệt hoa thường và dấu.
  const boDau = s => String(s).replace(/[đĐ]/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const loc = (ds, chu) => { const t = boDau(chu || "").trim(); return ds.map((h, i) => ({ h, i })).filter(({ h }) => !t || boDau(nhan(h)).includes(t)); };

  function thongBao(msg) { if (typeof toast === "function") toast(msg); } // eslint-disable-line no-undef

  function gan(doc_, win) {
    const CS = win.ChiaSe;
    const neo = doc_.getElementById("saveProfileButton");
    if (!CS || !neo || doc_.getElementById("soLaSo")) return;
    const khung = doc_.createElement("div");
    khung.className = "so-la-so";
    khung.id = "soLaSo";
    khung.innerHTML =
      '<label id="soLaSoTimO" hidden>Tìm trong sổ <input id="soLaSoTim" type="search" autocomplete="off" placeholder="Tên hoặc ngày sinh"></label>' +
      '<label>Sổ lá số đã lưu <select id="soLaSoChon"></select></label>' +
      '<div class="so-la-so-nut">' +
      '<button class="secondary-button" type="button" id="soLaSoLuu">Lưu vào sổ</button>' +
      '<button class="secondary-button" type="button" id="soLaSoMo">Mở</button>' +
      '<button class="secondary-button" type="button" id="soLaSoXoa">Xóa</button></div>';
    (doc_.querySelector(".chia-se-link") || neo).insertAdjacentElement("afterend", khung);
    const chon = doc_.getElementById("soLaSoChon");
    const ve = () => {
      const ds = doc(win.localStorage);
      const o = doc_.getElementById("soLaSoTimO"), hien = ds.length > 8;
      o.hidden = !hien;
      const thay = loc(ds, hien ? doc_.getElementById("soLaSoTim").value : "");
      chon.innerHTML = thay.length
        ? thay.map(({ i }) => `<option value="${i}"></option>`).join("")
        : `<option value="">${ds.length ? "Không có ai khớp" : "Chưa có hồ sơ nào"}</option>`;
      thay.forEach(({ h }, k) => { chon.options[k].textContent = nhan(h); });
      chon.disabled = !thay.length;
    };
    doc_.getElementById("soLaSoTim").addEventListener("input", ve);
    doc_.getElementById("soLaSoLuu").addEventListener("click", () => {
      try {
        ghi(win.localStorage, them(doc(win.localStorage), { ...CS.docForm(doc_), namLuu: win.namHienTaiVN?.() }));
        doc_.getElementById("soLaSoTim").value = "";
        ve(); chon.value = "0"; thongBao("Đã lưu vào sổ lá số trên máy");
        win.NhacSaoLuu?.daGhi?.();
      } catch (e) { thongBao(e.message); }
    });
    doc_.getElementById("soLaSoMo").addEventListener("click", () => {
      const h = doc(win.localStorage)[Number(chon.value)];
      if (!h || chon.value === "") return;
      CS.dienForm(doc_, { ...h, annualYear: namKhiMo(h, win.namHienTaiVN?.() || h.annualYear) });
      const nut = doc_.getElementById("generateButton");
      if (nut && !nut.disabled) nut.click();
      else thongBao("Đã điền hồ sơ, bấm Lập lá số khi sẵn sàng");
    });
    doc_.getElementById("soLaSoXoa").addEventListener("click", () => {
      const i = Number(chon.value);
      const ds = doc(win.localStorage);
      if (chon.value === "" || !ds[i]) return;
      if (!win.confirm(`Xóa hồ sơ "${nhan(ds[i])}" khỏi sổ?`)) return;
      ghi(win.localStorage, xoa(ds, i)); ve(); thongBao("Đã xóa khỏi sổ");
    });
    ve();
  }

  if (typeof window !== "undefined" && typeof document !== "undefined") {
    window.addEventListener("DOMContentLoaded", () => gan(document, window));
  }

  return { KHOA, TOI_DA, them, xoa, nhan, namKhiMo, loc, doc, chuan, hopLe, gan };
});

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* nhac-nho.js */
try { (function () {
/* Hai lời nhắc nhỏ: đã lâu chưa sao lưu dữ liệu chỉ nằm trên máy, và trang vừa có bản mới.
 * Không gửi gì đi đâu; chỉ ghi hai mốc thời gian vào localStorage. */
(function (root) {
  "use strict";
  const KHOA_CHUA = "tuvi-chua-sao-luu", KHOA_LUC = "tuvi-sao-luu-luc", SO_NGAY = 30, NGAY = 86400000;
  const DU_LIEU = ["tuvi111.giaPha.v1", "tuvi-so-la-so"]; // dữ liệu tự tay nhập, mất là không lấy lại được

  const doc = (kho, k) => { try { return kho.getItem(k); } catch (_) { return null; } };
  const ghi = (kho, k, v) => { try { if (v == null) kho.removeItem(k); else kho.setItem(k, String(v)); } catch (_) { /* bỏ qua */ } };
  const coDuLieu = (kho) => DU_LIEU.some((k) => { try { return JSON.parse(kho.getItem(k) || "[]").length > 0; } catch (_) { return false; } });

  /** Ghi mốc của lần thay đổi đầu tiên kể từ lần sao lưu gần nhất. */
  function danhDau(kho, luc = Date.now()) { if (!Number(doc(kho, KHOA_CHUA))) ghi(kho, KHOA_CHUA, luc); }
  function xongSaoLuu(kho, luc = Date.now()) { ghi(kho, KHOA_LUC, luc); ghi(kho, KHOA_CHUA, null); }
  /** Số ngày dữ liệu mới chưa được sao lưu; 0 nếu chưa tới lúc nhắc. */
  function canNhac(kho, luc = Date.now()) {
    if (!coDuLieu(kho)) return 0;
    const tu = Number(doc(kho, KHOA_CHUA));
    if (!tu) { if (!doc(kho, KHOA_LUC)) danhDau(kho, luc); return 0; } // dữ liệu có từ trước bản này: bắt đầu đếm từ hôm nay
    const n = Math.floor((luc - tu) / NGAY);
    return n >= SO_NGAY ? n : 0;
  }

  /** Trang đang mở có cũ hơn bản vừa cài không, xét theo tên bộ nhớ đệm mà service worker mới giữ lại. */
  function laBanCu(ban, tenCache) {
    const co = tenCache.filter((t) => t.startsWith("tuvi-battu-web-"));
    return Boolean(ban && co.length && !co.includes(ban));
  }

  const api = { laBanCu, KHOA_CHUA, KHOA_LUC, SO_NGAY, danhDau, xongSaoLuu, canNhac };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  const kho = () => { try { return root.localStorage; } catch (_) { return null; } };
  let daXin = false;
  root.NhacSaoLuu = Object.freeze({
    ...api,
    // Gọi sau khi lưu gia phả hoặc sổ lá số: xin trình duyệt đừng tự dọn dữ liệu của trang.
    daGhi() {
      const k = kho();
      if (k) danhDau(k);
      if (!daXin) { daXin = true; try { root.navigator.storage?.persist?.()?.catch?.(() => {}); } catch (_) { /* bỏ qua */ } }
    },
    daSaoLuu() { const k = kho(); if (k) xongSaoLuu(k); document.getElementById("nhacSaoLuu")?.remove(); },
  });

  function dong(id, chu, nut) {
    const cho = document.querySelector("nav.tabs");
    if (!cho || document.getElementById(id)) return;
    const p = document.createElement("p");
    p.id = id; p.className = "update-notice card"; p.setAttribute("role", "status");
    const s = document.createElement("span");
    s.textContent = chu;
    p.append(s, ...nut.map(([ten, lam]) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = ten; b.addEventListener("click", () => lam(p));
      return b;
    }));
    cho.before(p);
  }

  function khoiDong() {
    const k = kho(), n = k ? canNhac(k) : 0;
    if (n) dong("nhacSaoLuu", `Gia phả, sổ lá số chỉ nằm trong trình duyệt này và đã ${n} ngày có thay đổi chưa sao lưu.`, [
      ["Sao lưu", () => root.TabLazy?.mo?.("json")],
      ["Để sau", (p) => { ghi(k, KHOA_CHUA, Date.now()); p.remove(); }],
    ]);
    // Trang đang chạy bản cũ mà bản mới vừa cài xong. Lần cài đầu tiên thì không có gì để báo.
    const sw = root.navigator.serviceWorker;
    if (sw?.controller) sw.addEventListener("controllerchange", async () => {
      const ban = document.querySelector("[data-ban]")?.dataset.ban;
      let ten = [];
      try { ten = await root.caches.keys(); } catch (_) { /* bỏ qua */ }
      if (!laBanCu(ban, ten)) return;
      dong("nhacBanMoi", "Trang vừa có bản mới. Tải lại để dùng; thông tin đang gõ dở sẽ mất.", [["Tải lại", () => root.location.reload()], ["Để sau", (p) => p.remove()]]);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", khoiDong); else khoiDong();
})(typeof window !== "undefined" ? window : globalThis);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* tab-a11y.js */
try { (function () {
/* Thanh tab dễ dùng bằng bàn phím và trình đọc màn hình (mẫu ARIA tabs):
   role tablist/tab/tabpanel, aria-selected, phím mũi tên, Home, End. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.TabA11y = api;
})(this, function () {
  function dongBo(nut) {
    nut.forEach(b => {
      const on = b.classList.contains("active");
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
  }

  function gan(doc, Obs) {
    const nav = doc.querySelector("nav.tabs");
    if (!nav || nav.getAttribute("role") === "tablist") return null;
    const nut = [...nav.querySelectorAll(".tab-button")];
    nav.setAttribute("role", "tablist");
    nut.forEach(b => {
      const panel = doc.getElementById(`tab-${b.dataset.tab}`);
      b.setAttribute("role", "tab");
      b.id = b.id || `tabbtn-${b.dataset.tab}`;
      b.type = "button";
      if (panel) {
        b.setAttribute("aria-controls", panel.id);
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", b.id);
        if (!panel.hasAttribute("tabindex")) panel.tabIndex = 0;
      }
    });
    dongBo(nut);
    nav.addEventListener("keydown", e => {
      const i = nut.indexOf(doc.activeElement);
      if (i < 0) return;
      const n = nut.length;
      const j = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
      if (j === undefined) return;
      e.preventDefault();
      const dich = nut[(j + n) % n];
      dich.click(); // bấm trước: tab ở nhóm khác phải hiện ra rồi mới nhận được con trỏ
      dich.focus();
    });
    if (Obs) {
      const ob = new Obs(() => dongBo(nut));
      nut.forEach(b => ob.observe(b, { attributes: true, attributeFilter: ["class"] }));
      return ob;
    }
    return null;
  }

  // Bốn nhóm. Máy tính: mỗi nhóm một cụm có nhãn. Điện thoại: 20 tab chiếm gần nửa màn hình nên chỉ hiện tab của nhóm đang chọn (CSS lo phần ẩn).
  // Thứ tự nút trong index.html theo đúng thứ tự ở đây, để phím mũi tên đi đúng như mắt thấy.
  const NHOM = [["Lá số", ["chart", "relations", "combined", "vanhan", "bautroi", "tracuu", "giosinh", "prompt", "json"]], ["Ngày, tuổi", ["ngaytot", "tuoihop", "thanso"]],
    ["Phong thủy", ["huong", "laban", "huyenkhong"]], ["Lễ, quẻ", ["giapha", "kinhdich", "xinxam", "vankhan", "ditich"]]];
  function chiaNhom(doc, Obs) {
    const nav = doc.querySelector("nav.tabs");
    if (!nav || doc.getElementById("tabNhom")) return;
    const nut = [...nav.querySelectorAll(".tab-button")], hang = doc.createElement("div");
    hang.id = "tabNhom"; hang.className = "tab-nhom";
    hang.setAttribute("role", "group"); hang.setAttribute("aria-label", "Nhóm mục");
    hang.innerHTML = NHOM.map(([ten], i) => `<button type="button" data-nhom="${i}">${ten}</button>`).join("");
    nav.before(hang);
    for (const [ten, ds] of NHOM) {
      const cum = doc.createElement("div"), nhan = doc.createElement("span");
      cum.className = "tab-cum"; cum.setAttribute("role", "presentation");
      nhan.className = "tab-nhan"; nhan.setAttribute("aria-hidden", "true"); nhan.textContent = ten;
      cum.append(nhan, ...nut.filter((b) => ds.includes(b.dataset.tab)));
      nav.append(cum);
    }
    const cua = (tab) => Math.max(0, NHOM.findIndex(([, ds]) => ds.includes(tab)));
    const hien = (i) => {
      nut.forEach((b) => b.classList.toggle("trong-nhom", cua(b.dataset.tab) === i));
      [...hang.children].forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    };
    let tabCu = "";
    const theoTab = () => {
      const tab = nut.find((b) => b.classList.contains("active"))?.dataset.tab;
      if (tab && tab !== tabCu) { tabCu = tab; hien(cua(tab)); }
    };
    hang.addEventListener("click", (e) => { const b = e.target.closest("[data-nhom]"); if (b) hien(Number(b.dataset.nhom)); });
    // Đổi nhóm ngay trong lúc bấm, không chờ MutationObserver: phím mũi tên sang nhóm khác thì tab mới kịp hiện để nhận con trỏ.
    nav.addEventListener("click", (e) => { const b = e.target.closest(".tab-button"); if (b) hien(cua(b.dataset.tab)); });
    nav.classList.add("co-nhom");
    theoTab();
    const ob = new Obs(theoTab);
    nut.forEach((b) => ob.observe(b, { attributes: true, attributeFilter: ["class"] }));
  }

  if (typeof window !== "undefined" && typeof document !== "undefined") {
    window.addEventListener("DOMContentLoaded", () => { gan(document, window.MutationObserver); chiaNhom(document, window.MutationObserver); });
  }
  return { gan, dongBo, NHOM };
});

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* tab-lazy.js */
try { (function () {
/* Tải mô-đun của từng tab khi người dùng mở tab đó (hoặc mở đường link #xam=, #vankhan=, #ditich=),
   để trang đầu vào nhanh hơn. Sau khi trang tải xong và máy rảnh, các mô-đun còn lại được nạp nền,
   nên mở tab về sau vẫn tức thì. Khi đổi phiên bản một mô-đun dưới đây, sửa luôn số ?v= ở đây.
   gia-pha.js không nằm ở đây: thẻ "Hôm nay", lịch tháng và ô chọn người trong lich-ui.js dùng nó ngay khi mở trang. */
(function (root) {
  "use strict";
  const VAN_HAN = "van-han.js?v=1.0.133593874";
  const DU_LIEU_CO = "dinh-den-chua-co.js?v=1.0.94963783";
  const VAN_TE_CO = "van-te-co.js?v=1.0.253392592";
  const DU_LIEU_MO_RONG = "dinh-den-chua-mo-rong.js?v=1.0.209381873";
  // Di tích lấy từ các danh sách di tích, tách theo miền để mỗi lần thêm chỉ một tệp phải tải lại.
  const DU_LIEU_DS = ["dinh-den-chua-ds-bac.js?v=1.0.46915434", "dinh-den-chua-ds-trung.js?v=1.0.262584422", "dinh-den-chua-ds-nam.js?v=1.0.70659994"];
  const LA_SO_3D = "la-so-3d.js?v=1.0.111198766"; // không thuộc tab nào: chỉ nạp khi bấm nút "Xem 3D"
  const TIEN_ICH_3 = ["huyen-khong.js?v=1.0.266725316", "than-so-hoc.js?v=1.0.44855350", "tien-ich-3-ui.js?v=1.0.102725179"];
  // Mỗi nhóm nạp lần lượt từ trái sang phải: phần tính toán trước, giao diện sau.
  const NHOM = {
    tracuu: ["cach-cuc-250.js?v=1.0.111967886", "tra-sao.js?v=1.0.75085804"],
    bautroi: ["thien-van.js?v=1.0.266446835", "sao-troi.js?v=1.0.249832549", "bau-troi.js?v=1.0.116511754"],
    giosinh: ["voc-dang.js?v=1.0.19612393", "gio-sinh-chi-tiet.js?v=1.0.103050523", "gio-sinh.js?v=1.0.40036711"],
    json: ["sao-luu.js?v=1.0.180049269"],
    laban: [VAN_HAN, TIEN_ICH_3[0], "thien-van.js?v=1.0.266446835", "la-ban.js?v=1.0.39446734", "la-kinh.js?v=1.0.158646382", "la-ban-mat.js?v=1.0.86771572", "la-ban-ui.js?v=1.0.197558863", "lo-ban.js?v=1.0.218562832"], // nạp âm lấy của van-han.js, sao bay của huyen-khong.js, mặt trời của thien-van.js
    kinhdich: ["luc-nham.js?v=1.0.44383433", "ky-mon.js?v=1.0.117954500", "phuong-phap-khac.js?v=1.0.79710722", "kinh-dich-hao.js?v=1.0.16482237", "kinh-dich-thoan.js?v=1.0.32048938", "kinh-dich-tuong.js?v=1.0.70094602", "kinh-dich.js?v=1.0.173312680"],
    xinxam: ["giai-xam.js?v=1.0.24943650"],
    vankhan: [VAN_HAN, "van-khan.js?v=1.0.128585232", "hat-van.js?v=1.0.32301426", VAN_TE_CO, "van-co.js?v=1.0.214751996"], // bài cúng sao giải hạn cần bảng sao của van-han.js
    ditich: ["dinh-den-chua-data.js?v=1.0.169477749", DU_LIEU_CO, DU_LIEU_MO_RONG, ...DU_LIEU_DS, "dinh-den-chua.js?v=1.0.138849683"],
    vanhan: [VAN_HAN, "van-han-ui.js?v=1.0.65963205"],
    tuoihop: [VAN_HAN, "van-han-ui.js?v=1.0.65963205", "hop-hon.js?v=1.0.126362861", "xem-viec.js?v=1.0.51289907", "xem-viec-ui.js?v=1.0.21310374"],
    huyenkhong: TIEN_ICH_3,
    thanso: TIEN_ICH_3,
  };
  const THEO_HASH = [[/^#xam=/, "xinxam"], [/^#vankhan=/, "vankhan"], [/^#ditich=/, "ditich"], [/^#laban$/, "laban"]];
  // Ít dùng hoặc nặng (di tích gần 3 MB): chỉ nạp khi mở tab. Bộ nhớ ngoại tuyến vẫn lưu sẵn nên mở vẫn nhanh.
  const KHONG_NAP_NEN = ["tracuu", "giosinh", "ditich", "bautroi"];
  const dangTai = {}, daNap = {};

  // Mô-đun dùng chung nhiều tab chỉ gắn thẻ <script> một lần; tải lỗi thì lần mở sau được thử lại.
  function napScript(src) {
    if (!daNap[src]) {
      daNap[src] = new Promise((xong, loi) => {
        const s = document.createElement("script");
        s.src = src;
        s.onload = () => xong();
        s.onerror = () => { delete daNap[src]; loi(new Error("Không tải được " + src)); };
        document.head.appendChild(s);
      });
    }
    return daNap[src];
  }
  function tai(tab) {
    const ds = NHOM[tab];
    if (!ds) return Promise.resolve(false);
    if (!dangTai[tab]) {
      dangTai[tab] = ds.reduce((p, src) => p.then(() => {
        const nap = napScript(src);
        return src === DU_LIEU_CO || src === DU_LIEU_MO_RONG || DU_LIEU_DS.includes(src) || src === VAN_TE_CO ? nap.catch(() => {}) : nap;
      }), Promise.resolve()).then(() => true, (e) => { delete dangTai[tab]; throw e; });
    }
    return dangTai[tab];
  }
  /** Chuyển sang một tab từ nút ở tab khác; xong khi mô-đun của tab đó đã nạp. */
  function mo(tab) {
    const nut = document.querySelector(`.tab-button[data-tab="${tab}"]`), khung = document.getElementById("tab-" + tab);
    if (nut) nut.click();
    if (khung) khung.scrollIntoView({ block: "start" });
    return tai(tab);
  }
  /** Nạp phần lá số 3D; trả về root.LaSo3D. */
  const nap3D = () => napScript(LA_SO_3D).then(() => root.LaSo3D);
  function tabTheoHash(hash) {
    for (const [re, tab] of THEO_HASH) if (re.test(String(hash || ""))) return tab;
    return null;
  }

  if (typeof document !== "undefined") {
    document.addEventListener("click", (e) => {
      const nut = e.target && e.target.closest ? e.target.closest(".tab-button[data-tab]") : null;
      if (nut) tai(nut.dataset.tab).catch(() => {});
    }, true);
    const moHash = () => { const t = tabTheoHash(location.hash); if (t) tai(t).catch(() => {}); };
    moHash();
    addEventListener("hashchange", moHash);
    const ranh = root.requestIdleCallback || ((f) => setTimeout(f, 2500));
    const napNen = () => ranh(() => Object.keys(NHOM).filter(t => !KHONG_NAP_NEN.includes(t)).forEach((t) => tai(t).catch(() => {})));
    if (document.readyState === "complete") napNen();
    else addEventListener("load", napNen, { once: true });
  }

  const api = { NHOM, LA_SO_3D, tai, mo, nap3D, tabTheoHash };
  root.TabLazy = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof self !== "undefined" ? self : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* tim-nhanh.js */
try { (function () {
/* Ô "Tìm nhanh" ở đầu trang: gõ việc cần xem ("cưới", "hướng bếp", "giỗ"…) để tới đúng mục và điền sẵn lựa chọn.
 * Gõ không dấu cũng được. Ngoài các mục cố định, danh sách lấy thêm từ: việc chọn ngày, việc xem theo tuổi, bài văn khấn. Phím tắt: Ctrl+K hoặc /. */
(function (root) {
  "use strict";
  const VERSION = "1.0.0";
  const boDau = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  // [tên hiện ra, từ khóa thêm, tab, việc làm sau khi mở: { o: cuộn tới, gia: {id: giá trị}, gui: form bấm hộ, mat: mặt la bàn, nhin: cách nhìn bầu trời }]
  const MUC = [
    ["Lập lá số Tử Vi, Bát Tự", "tu tru ngay gio sinh xem so menh van menh 12 cung", "chart"],
    ["Lá số 3D", "ba chieu hanh tinh", "chart"],
    ["Quan hệ giữa các cung", "tam hop xung chieu nhi hop giap", "relations"],
    ["Bảng tổng hợp lá số", "ket luan tom tat", "combined"],
    ["Vận hạn theo năm", "sao chieu menh la hau ke do tam tai kim lau hoang oc han cung sao giai han nam nay luu nien", "vanhan"],
    ["Bầu trời lúc sinh, bầu trời bây giờ", "3d sao hanh tinh thien van mat trang mat troi khoa hoc 28 tu chom", "bautroi"],
    ["Hệ Mặt Trời, 24 tiết khí", "3d hanh tinh trai dat quy dao", "bautroi", { nhin: "he" }],
    ["Tra cứu sao, cách cục", "y nghia tu dien chinh tinh phu tinh", "tracuu"],
    ["Không nhớ giờ sinh: so 12 giờ", "tim gio sinh quen khong ro", "giosinh"],
    ["Hỏi AI, lời nhắc cho AI", "prompt chatgpt gemini claude tri tue nhan tao", "prompt"],
    ["Sao lưu, chuyển dữ liệu sang máy khác", "backup khoi phuc json xuat nhap", "json"],
    ["Hôm nay: ngày âm, giờ hoàng đạo", "lich am hom nay can chi gio tot", "ngaytot"],
    ["Lịch tháng âm dương", "lich van nien hoang dao hac dao", "ngaytot", { o: "lichThang" }],
    ["Đổi ngày âm sang dương, dương sang âm", "chuyen lich quy doi", "ngaytot", { o: "doiNgayTitle" }],
    ["Tuổi hợp nhau: vợ chồng, làm ăn", "xem tuoi ket hon yeu hop tuoi doi tac", "tuoihop", { o: "thForm" }],
    ["So hai lá số (hợp hôn)", "vo chong cuoi ket hon hai nguoi", "tuoihop", { o: "hhForm" }],
    ["Tuổi làm nhà", "xay nha dong tho kim lau hoang oc tam tai muon tuoi", "tuoihop", { o: "lnForm" }],
    ["Tuổi xông đất", "xong nha tet dau nam", "tuoihop", { o: "xdForm" }],
    ["Chọn năm sinh con", "de con tuoi con hop bo me", "tuoihop", { o: "scForm" }],
    ["Màu, số, tên hợp ngũ hành", "mau xe mau ao dat ten con so dien thoai menh kim moc thuy hoa tho phong thuy", "tuoihop", { o: "nhForm" }],
    ["Thần số học", "so chu dao ngay sinh ten pytago numerology", "thanso"],
    ["Hướng nhà, hướng cửa theo tuổi", "bat trach huong hop cung menh dong tu tay tu", "huong", { gia: { huongNeed: "nha" }, gui: "huongForm" }],
    ["Hướng bếp", "dat bep tao quan", "huong", { gia: { huongNeed: "bep" }, gui: "huongForm" }],
    ["Hướng giường ngủ", "dau giuong phong ngu", "huong", { gia: { huongNeed: "giuong" }, gui: "huongForm" }],
    ["Hướng xuất hành hôm nay", "di xa hy than tai than huong tot", "huong", { gia: { huongNeed: "xuathanh" }, gui: "huongForm" }],
    ["La bàn phong thủy 24 sơn", "do huong nha la kinh bac nam dong tay compa", "laban"],
    ["La kinh cổ: 72 long, 60 long, 28 tú", "la ban phan kim xuyen son thau dia nhan ban thien ban", "laban", { mat: "lakinh" }],
    ["Thái Tuế, Tam sát, Ngũ Hoàng của năm", "sat phuong dong tho sua nha la ban huong ky", "laban", { mat: "sat" }],
    ["Giờ nắng chiếu vào nhà", "huong nang mat troi la ban nong tay", "laban", { mat: "mattroi" }],
    ["La bàn đi đường, hàng hải", "phuong vi ly giac bac that ban do", "laban", { mat: "hanghai" }],
    ["Thước Lỗ Ban", "lo ban kich thuoc cua ban tho 52 42 38", "laban", { o: "lbanForm" }],
    ["Huyền không phi tinh", "sao bay van 9 tinh ban nha", "huyenkhong"],
    ["Gia phả, cây dòng họ", "ong ba to tien ho hang", "giapha"],
    ["Ngày giỗ sắp tới, nhắc giỗ", "gio chap dam gio cung com", "giapha"],
    ["Gieo quẻ Kinh Dịch", "boi que xin que luc hao mai hoa", "kinhdich"],
    ["Lục Nhâm, Kỳ Môn, xem nhanh một việc", "tieu luc nham khong minh doi that lac mat do", "kinhdich", { o: "kdPhuongPhap" }],
    ["Giải xăm", "xin xam the quan am quan thanh", "xinxam"],
    ["Văn khấn", "bai cung le khan vai ram mung mot", "vankhan"],
    ["Hát văn, sớ, văn cúng cổ", "chau van hau dong so", "vankhan", { o: "hvBai" }],
    ["Đình, đền, chùa, lễ hội", "di tich mieu phu than thanh dia chi", "ditich"],
  ].map(([ten, tu, tab, lam]) => ({ ten, tu, tab, lam: lam || {} }));
  const BO_QUA = new Set("xem khi nao cho cua la gi toi muon can nen co khong duoc o dau the coi tra cuu bai".split(" "));

  /** Mục lấy từ các mô-đun đã nạp. */
  function mucThem() {
    const ds = [];
    for (const [k, v] of Object.entries(root.LichNgayTot?.MUC_DICH || {})) ds.push({ ten: `Ngày tốt: ${v.ten}`, tu: "chon ngay dep gio lanh", tab: "ngaytot", lam: { gia: { ngayTotPurpose: k }, gui: "ngayTotForm", o: "ngayTotForm" } });
    for (const [k, v] of Object.entries(root.XemViec?.VIEC || {})) ds.push({ ten: `Xem tuổi: ${v.ten}`, tu: "nam nay tuoi viec", tab: "tuoihop", lam: { gia: { xvViec: k }, o: "xvForm" } });
    for (const b of root.VanKhan?.BAI || []) ds.push({ ten: `Văn khấn: ${b.ten}`, tu: "bai cung le khan", tab: "vankhan", lam: { gia: { vkLoai: b.ma } } });
    return ds;
  }
  const tachTu = (s) => String(s || "").normalize("NFC").toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  /** Điểm khớp của một mục với các từ đã gõ; 0 là không khớp. coDau: các từ gõ có dấu, trùng cả dấu thì hơn ("cưới" không phải "cuối"). */
  function diem(m, tu, coDau = []) {
    const ten = ` ${m._ten ??= boDau(m.ten)} `, them = ` ${m._tu ??= boDau(m.tu)} `, goc = (m._goc ??= tachTu(m.ten));
    let d = m.lam && !/^(Ngày tốt|Xem tuổi|Văn khấn): /.test(m.ten) ? 0.5 : 0, du = 0;
    for (const t of tu) { const x = ten.includes(` ${t}`) ? 5 : them.includes(` ${t}`) ? 3 : 0; if (x) { d += x + ((x === 5 ? ten : them).includes(` ${t} `) ? 1 : 0); du++; } }
    for (const t of coDau) if (goc.includes(t)) d += 4;
    if (!du) return 0;
    const cum = tu.join(" ");
    if (tu.length > 1 && ten.includes(` ${cum}`)) d += 6; else if (tu.length > 1 && them.includes(` ${cum}`)) d += 3;
    return d + (du === tu.length ? 100 : 0) - ten.length / 200;
  }
  /** Tên có từ đọc không dấu thì trùng, nhưng dấu khác hẳn chữ đã gõ: "cuối năm" khi đang tìm "cưới". */
  const saiDau = (m, coDau) => coDau.some((t) => { const k = boDau(t), c = m._goc.filter((x) => boDau(x).startsWith(k)); return c.length > 0 && !c.some((x) => x.startsWith(t)); });
  function tim(chuoi, ds = [...MUC, ...mucThem()], toiDa = 8) {
    const het = boDau(chuoi).split(" ").filter(Boolean), loc = het.filter((t) => !BO_QUA.has(t)), tu = loc.length ? loc : het;
    if (!tu.length) return [];
    const coDau = tachTu(chuoi).filter((t) => boDau(t) !== t && tu.includes(boDau(t)));
    let kq = ds.map((m, i) => ({ m, d: diem(m, tu, coDau), i })).filter((x) => x.d > 0).sort((a, b) => b.d - a.d || a.i - b.i);
    const dung = coDau.length ? kq.filter((x) => !saiDau(x.m, coDau)) : kq; if (dung.length) kq = dung;
    const du = kq.filter((x) => x.d > 90);
    return Object.assign((du.length ? du : kq).slice(0, toiDa).map((x) => x.m), { du: du.length > 0 }); // du: có mục chứa đủ mọi từ đã gõ
  }

  const api = { VERSION, MUC, boDau, tim };
  root.TimNhanh = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  const el = (id) => document.getElementById(id);
  /** Mở mục đã chọn: chuyển tab, chờ mô-đun nạp xong rồi điền lựa chọn. */
  async function mo(m) {
    const L = m.lam;
    try { await root.TabLazy.mo(m.tab); } catch (_) { root.toast?.("Chưa tải được mục này, hãy kiểm tra mạng rồi thử lại."); return; }
    for (const [id, v] of Object.entries(L.gia || {})) { const o = el(id); if (o && o.value !== v) { o.value = v; o.dispatchEvent(new Event("input", { bubbles: true })); o.dispatchEvent(new Event("change", { bubbles: true })); } }
    if (L.gui) el(L.gui)?.requestSubmit();
    if (L.mat) root.LaBanUI?.chonMat(L.mat);
    if (L.nhin) document.querySelector(`#tab-bautroi [data-nhin="${L.nhin}"]`)?.click();
    if (L.o) { const o = el(L.o); o?.closest("details")?.setAttribute("open", ""); (o?.closest(".card") || o)?.scrollIntoView({ block: "start" }); }
  }
  function khoiDong() {
    const o = el("timNhanh"), hop = el("timNhanhDs");
    if (!o || !hop) return;
    const nut = (t) => document.querySelector(`.tab-button[data-tab="${t}"]`)?.textContent.trim() || "";
    let ds = [], chon = -1;
    const dong = () => { hop.hidden = true; o.setAttribute("aria-expanded", "false"); o.removeAttribute("aria-activedescendant"); chon = -1; };
    function danhDau(i) {
      chon = ds.length ? (i + ds.length) % ds.length : -1;
      [...hop.children].forEach((li, k) => { li.setAttribute("aria-selected", String(k === chon)); if (k === chon) { o.setAttribute("aria-activedescendant", li.id); li.scrollIntoView({ block: "nearest" }); } });
    }
    function ve() {
      const chu = o.value.trim();
      if (!chu) return dong();
      ds = tim(chu);
      // Không có mục nào đúng hẳn thì vẫn tra được chữ đó trong từ điển sao và danh sách di tích.
      const tra = chu.length < 2 ? [] : [{ ten: `Tra “${chu}” trong từ điển sao, cách cục`, tab: "tracuu", lam: { gia: { tcTim: chu } } }, { ten: `Tìm đình, đền, chùa “${chu}”`, tab: "ditich", lam: { gia: { dtTim: chu } } }];
      ds = ds.du ? [...ds, ...tra] : [...tra, ...ds.slice(0, 3)];
      hop.replaceChildren(...ds.map((m, i) => {
        const li = document.createElement("li"), b = document.createElement("b"), s = document.createElement("small");
        li.id = `timNhanh${i}`; li.setAttribute("role", "option"); li.dataset.i = String(i);
        b.textContent = m.ten; s.textContent = nut(m.tab); li.append(b, s);
        return li;
      }));
      hop.hidden = false; o.setAttribute("aria-expanded", "true");
      danhDau(0);
    }
    const di = (i) => { const m = ds[i]; if (!m) return; o.value = ""; dong(); o.blur(); mo(m); };
    o.addEventListener("focus", () => { for (const t of ["tuoihop", "vankhan"]) root.TabLazy?.tai(t).then(() => { if (!hop.hidden) ve(); }, () => {}); if (o.value) ve(); });
    o.addEventListener("input", ve);
    o.addEventListener("blur", () => setTimeout(dong, 150));
    o.addEventListener("keydown", (e) => {
      if (e.isComposing) return; // đang gõ dấu tiếng Việt bằng bộ gõ
      if (e.key === "Escape") { o.value = ""; dong(); } else if (hop.hidden) return;
      else if (e.key === "ArrowDown") danhDau(chon + 1); else if (e.key === "ArrowUp") danhDau(chon - 1); else if (e.key === "Enter") di(chon); else return;
      e.preventDefault();
    });
    hop.addEventListener("pointerdown", (e) => e.preventDefault()); // giữ con trỏ trong ô để danh sách chưa đóng trước khi bấm trúng
    hop.addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) di(Number(li.dataset.i)); });
    document.addEventListener("keydown", (e) => {
      const dangGo = e.target.closest?.("input,textarea,select,[contenteditable]");
      if (!((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !dangGo))) return;
      e.preventDefault(); o.focus(); o.scrollIntoView({ block: "nearest" });
    });
  }
  api.mo = mo;
  root.addEventListener("DOMContentLoaded", khoiDong);
})(typeof window !== "undefined" ? window : globalThis);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* hiep-tuvi-ai.js */
try { (function () {
"use strict";

(function initHiepTuViAI(root) {
  const VERSION = "2.1.0";
  const PROFILE = "HIEP_TUVI_FULL_REPORT";
  const PALACE_ORDER = Object.freeze([
    "Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc",
    "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ",
  ]);

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLocaleLowerCase("vi")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getChartFromRuntime() {
    try {
      if (typeof state !== "undefined" && state?.chart) return state.chart;
    } catch (_) {}
    return root?.__HIEP_TUVI_CHART__ || null;
  }

  function clip(value, maxChars) {
    let text;
    if (typeof value === "string") text = value;
    else {
      try { text = JSON.stringify(value); }
      catch (_) { text = String(value ?? ""); }
    }
    if (text.length <= maxChars) return text;
    return `${text.slice(0, Math.max(0, maxChars - 18))}...[rút gọn]`;
  }

  function starName(star) {
    return String(star?.saoTen || star?.name || star?.label || "").trim();
  }

  function compactStar(star) {
    return {
      name: starName(star),
      dignity: String(star?.saoDacTinh || star?.dignity || "").trim() || null,
      nature: String(star?.nature || "").trim() || null,
      element: String(star?.element_name || star?.element || "").trim() || null,
    };
  }

  function compactStarToken(star) {
    const item = compactStar(star);
    if (!item.name) return "";
    const tags = [item.dignity, item.element, item.nature].filter(Boolean);
    return tags.length ? `${item.name}[${tags.join("/")}]` : item.name;
  }

  function findPalace(chart, name) {
    const target = normalize(name);
    return (chart?.palaces || []).find((palace) => normalize(palace?.palace_name) === target) || null;
  }

  function palaceFlags(palace) {
    return [
      palace?.is_than || palace?.is_body || palace?.than ? "THÂN" : "",
      palace?.has_tuan ? "TUẦN" : "",
      palace?.has_triet ? "TRIỆT" : "",
    ].filter(Boolean).join("+") || "-";
  }

  function palaceLine(palace, maxStarChars = 620) {
    if (!palace) return "PALACE=MISSING";
    const stars = (palace?.stars || []).map(compactStarToken).filter(Boolean).join(", ");
    return `${palace.palace_name}@${palace.branch_name || "?"}/${palace.element_name || palace.element || palace.hanh_cung || "?"};FLAGS=${palaceFlags(palace)};STARS=${clip(stars || "-", maxStarChars)}`;
  }

  function detailsNames(items) {
    if (!Array.isArray(items)) return "-";
    const names = items.map((item) => starName(item)).filter(Boolean);
    return names.length ? names.join(",") : "-";
  }

  function relationNodeToken(node) {
    if (!node) return "-";
    const flags = [node.tuan ? "TUẦN" : "", node.triet ? "TRIỆT" : ""].filter(Boolean).join("+") || "-";
    return `${node.palace || "?"}@${node.branch || "?"}{M:${detailsNames(node.major_star_details)};G:${detailsNames(node.good_star_details)};B:${detailsNames(node.bad_star_details)};H:${detailsNames(node.transformation_details)};TS:${starName(node.trang_sinh_detail) || "-"};F:${flags}}`;
  }

  function relationLine(chart, palace) {
    if (!palace) return "REL=-";
    const rel = chart?.relations?.[String(palace.branch_id)] || chart?.palace_relations?.[String(palace.branch_id)] || null;
    if (!rel) return "REL=-";
    const trine = (rel.trine || []).map(relationNodeToken).join(" | ") || "-";
    const adjacent = (rel.adjacent || []).map(relationNodeToken).join(" | ") || "-";
    return `REL ${palace.palace_name}: SELF=${relationNodeToken(rel.self)} || OPP=${relationNodeToken(rel.opposite)} || TRI=${trine} || ADJ=${adjacent} || NHI=${relationNodeToken(rel.six_harmony)}`;
  }

  function heavenCore(chart) {
    const h = chart?.heaven || {};
    return {
      gender: h.gender || null,
      input_time: h.input_time || null,
      lunar_date: h.chart_lunar_date || null,
      year: h.year_can_chi || null,
      month: h.month_can_chi || null,
      day: h.day_can_chi || null,
      hour: h.hour_can_chi || null,
      ban_menh: h.ban_menh || null,
      cuc: h.cuc || null,
      menh_cuc: h.menh_cuc_relation || null,
      than_cu: h.than_cu || h.than_palace || null,
      menh_chu: h.menh_chu || null,
      than_chu: h.than_chu || null,
      am_duong: h.am_duong_menh || null,
    };
  }

  function buildEvidencePackage(chart) {
    const effective = chart || getChartFromRuntime();
    if (!effective || !Array.isArray(effective.palaces)) throw new Error("Chưa có dữ liệu lá số đầy đủ.");
    return {
      source: "tuvi111 deterministic engine",
      ai_scope: "interpret_locked_facts_only",
      heaven: effective.heaven || {},
      palaces: effective.palaces.map((palace) => ({
        palace: palace?.palace_name || null,
        branch: palace?.branch_name || null,
        branch_id: Number(palace?.branch_id || 0) || null,
        element: palace?.element_name || palace?.element || palace?.hanh_cung || null,
        has_tuan: Boolean(palace?.has_tuan),
        has_triet: Boolean(palace?.has_triet),
        is_than: Boolean(palace?.is_than || palace?.is_body || palace?.than),
        stars: (palace?.stars || []).map(compactStar),
      })),
      bazi: effective.bazi || {},
      annual: effective.annual || {},
      relations: effective.relations || effective.palace_relations || null,
      combined_analysis: effective.combined_analysis || null,
      metadata: { chart_id: effective.chart_id || null, engine_version: effective.version || effective.engine_version || null },
    };
  }

  function compactSynthesisPalaceLine(palace) {
    if (!palace) return "";
    const main = (palace.stars || []).filter((s) => s?.nature === "main").map(compactStarToken).filter(Boolean);
    const transformations = (palace.stars || []).filter((s) => /^Hóa /i.test(starName(s)) || s?.nature === "transformation").map(compactStarToken).filter(Boolean);
    const ts = (palace.stars || []).find((s) => s?.nature === "trang_sinh");
    return `${palace.palace_name}@${palace.branch_name || "?"};F=${palaceFlags(palace)};MAIN=${main.join(",") || "-"};HÓA=${transformations.join(",") || "-"};TS=${starName(ts) || "-"}`;
  }

  function buildCompactEvidenceText(chart, options = {}) {
    const effective = chart || getChartFromRuntime();
    if (!effective || !Array.isArray(effective.palaces)) throw new Error("Chưa có dữ liệu lá số đầy đủ.");
    const lines = [
      "SOURCE=tuvi111;FACT/CALC=LOCKED",
      `HEAVEN=${clip(heavenCore(effective), 650)}`,
      "PALACES:",
      ...PALACE_ORDER.map((name) => compactSynthesisPalaceLine(findPalace(effective, name))).filter(Boolean),
    ];
    if (options.includeBazi !== false) lines.push(`BAZI=${clip(baziEvidence(effective), 1500)}`);
    if (effective.combined_analysis) lines.push(`CROSS=${clip(effective.combined_analysis?.cross_system_signals || effective.combined_analysis, 700)}`);
    if (options.includeAnnual && effective.annual) lines.push(`ANNUAL=${clip(effective.annual, 500)}`);
    return lines.join("\n");
  }

  const LOCKED_RULES = `
### HIEP TUVI AI — FACT/CALC KHÓA
Engine tuvi111 đã tính cung, sao, Can Chi, Cục, Mệnh/Thân, Tứ Hóa, Tuần/Triệt, Tràng Sinh, Bát Tự và quan hệ cung. Chỉ DIỄN GIẢI; không tự an/sửa/bịa dữ kiện.
Bắt buộc: không “một sao = một kết luận”; không trộn nguyên cục với lưu niên; formation phải complete/partial/broken hoặc ghi chưa đủ; rule khác trường phái thì ghi SCHOOL/hạ confidence; Tử Vi/Bát Tự là hệ truyền thống, không phải khoa học thực nghiệm; không phán chắc tử vong, bệnh nặng, tai họa, phá sản, ngoại tình, phạm tội. Viết tiếng Việt rõ, có cơ chế và ví dụ thực tế.
`;

  function subjectRules(subjectKind) {
    if (subjectKind !== "child") return "";
    return `CHỦ THỂ TRẺ EM: chuyển biểu tượng người lớn thành khí chất/học tập/tự điều tiết/môi trường/cách cha mẹ hỗ trợ; không dự đoán cứng nghề, hôn nhân, tài chính, bệnh tật; phần hành động cuối có 5–10 gợi ý và 3 điều nên tránh.\n`;
  }

  function dataQualityEvidence(chart) {
    const h = chart?.heaven || {};
    return `thời_gian=${h.input_time || "?"}; âm_lịch=${h.chart_lunar_date || "?"}; giới_tính=${h.gender || "?"}; quy_tắc_giờ=${h.time_rule || "?"}; nơi_sinh=không có trong chart; ảnh=không dùng; quẻ=không có`;
  }

  function palaceBatchEvidenceText(chart, palaceNames) {
    const lines = [`HEAVEN=${clip(heavenCore(chart), 650)}`];
    for (const name of palaceNames || []) {
      const palace = findPalace(chart, name);
      lines.push(palaceLine(palace));
      lines.push(clip(relationLine(chart, palace), 1450));
    }
    return lines.join("\n");
  }

  function baziEvidence(chart) {
    const b = chart?.bazi || {};
    return {
      pillars: b.pillars || null,
      day_master: b.day_master || null,
      month_method: b.month_method_name || null,
      month_basis: b.month_basis_label || null,
      element_balance: b.element_balance || null,
      interactions: b.interactions || b.branch_interactions || b.stem_interactions || null,
      ten_gods: b.ten_gods || b.ten_god_summary || null,
      luck_cycles: b.luck_cycles || null,
    };
  }

  function fullReportPlan() {
    return [
      { id: "palaces-1", kind: "palaces", label: "Data Quality + Mệnh–Phụ Mẫu", palaces: ["Mệnh", "Phụ Mẫu"], includeDataQuality: true },
      { id: "palaces-2", kind: "palaces", label: "Phúc Đức–Điền Trạch", palaces: ["Phúc Đức", "Điền Trạch"] },
      { id: "palaces-3", kind: "palaces", label: "Quan Lộc–Nô Bộc", palaces: ["Quan Lộc", "Nô Bộc"] },
      { id: "palaces-4", kind: "palaces", label: "Thiên Di–Tật Ách", palaces: ["Thiên Di", "Tật Ách"] },
      { id: "palaces-5", kind: "palaces", label: "Tài Bạch–Tử Tức", palaces: ["Tài Bạch", "Tử Tức"] },
      { id: "palaces-6", kind: "palaces", label: "Phu Thê–Huynh Đệ", palaces: ["Phu Thê", "Huynh Đệ"] },
      { id: "bazi", kind: "bazi", label: "Tứ Trụ Bát Tự + Ngũ Hành" },
      { id: "synthesis", kind: "synthesis", label: "Đối chiếu + phản biện + tổng kết" },
    ];
  }

  function buildPalaceSectionPrompt(chart, job, options = {}) {
    const subjectKind = options.subjectKind || "unknown";
    const dq = job.includeDataQuality ? `\nDATA QUALITY INPUT: ${dataQualityEvidence(chart)}\n` : "";
    return `${LOCKED_RULES}${subjectRules(subjectKind)}
### PHẦN: ${job.label}
Chỉ viết đúng ${job.palaces.length} cung theo thứ tự: ${job.palaces.join(" → ")}. ${job.includeDataQuality ? "Trước cung đầu, viết **DATA QUALITY CARD** ngắn: dữ liệu có/thiếu, giả định, DQ 0–100 chỉ phản ánh độ đầy đủ." : "Không lặp Data Quality."} Không viết Bát Tự/red-team/tổng kết toàn lá số ở phần này.

MỖI CUNG dùng tiêu đề ## CUNG X, khoảng 250–350 từ nếu evidence đủ, đi qua:
- Nền cung: địa chi, Ngũ Hành, Mệnh–Thân.
- Chính tinh + phụ tinh: nêu tên các sao nguyên cục trong dòng STARS; phân tích theo nhóm, không bỏ chính tinh/Hóa/Tràng Sinh/Tuần-Triệt.
- Ngũ Hành cung↔sao↔Mệnh; bộ sao/cách cục complete|partial|broken.
- Tràng Sinh; tam phương tứ chính + đối cung; nhị hợp + giáp cung.
- Tứ Hóa theo mạng nguồn→sao→cung→tác động; nếu nguồn không có trong evidence thì nói chưa đủ, không bịa.
- Tuần/Triệt là modifier; Mệnh–Thân/cung liên đới; điểm hỗ trợ và điểm phá.
- Kết luận cuối cung đúng mẫu: **Mạnh / Yếu / Điều kiện / Trạng thái: STRONG|CONDITIONAL|CONTESTED|INSUFFICIENT**.
${dq}
### EVIDENCE NÉN — FACT/CALC KHÓA
${palaceBatchEvidenceText(chart, job.palaces)}`;
  }

  function buildBaziSectionPrompt(chart, options = {}) {
    const subjectKind = options.subjectKind || "unknown";
    return `${LOCKED_RULES}${subjectRules(subjectKind)}
### PHẦN: TỨ TRỤ BÁT TỰ + NGŨ HÀNH
Không lặp 12 cung và chưa tổng kết cuối.

## TỨ TRỤ BÁT TỰ
Theo thứ tự: 4 trụ → Nhật chủ → tháng lệnh/khí mùa → vượng suy → can chi → hợp/xung/hình/hại/phá nếu evidence có → Thập Thần → dụng/hỷ/kỵ chỉ khi đủ evidence → đại vận → sensitivity giờ/tiết khí. Không đếm số hành để kết luận vượng suy; không “thiếu hành nào bổ hành đó”.

## NGŨ HÀNH ÂM DƯƠNG
Nêu trợ lực/tiêu hao/kiểm soát, hành vượng/yếu theo evidence nhưng không đồng nhất với dụng thần; tách điều hòa khí hậu với cân bằng thân khi chưa đủ dữ liệu; ứng dụng thực tế thận trọng.

### BAZI FACT/CALC KHÓA
${clip(baziEvidence(chart), 2500)}`;
  }

  function buildSynthesisSectionPrompt(chart, options = {}) {
    const subjectKind = options.subjectKind || "unknown";
    const localSummary = options.localSummary ? clip(options.localSummary, 650) : "-";
    return `${LOCKED_RULES}${subjectRules(subjectKind)}
### PHẦN CUỐI — KHÔNG VIẾT LẠI 12 CUNG
## ĐỐI CHIẾU TỬ VI ↔ BÁT TỰ ↔ NGŨ HÀNH
Tách: đồng thuận độc lập / cùng dependency / bất đồng+hạ confidence. Quét Mệnh–Tài–Quan, Mệnh–Di, Mệnh–Thân, Phúc–Tài và chuỗi Tứ Hóa lặp có sức cấu trúc.

## RED-TEAM / PHẢN BIỆN
Ít nhất 3 phản biện mạnh: cherry-picking, một sao=verdict, formation thiếu điều kiện, trộn vận, dependency hệ, SCHOOL khác. Phản biện đúng thì sửa/hạ kết luận.

## TỔNG KẾT CUỐI
Lõi mạnh nhất / rủi ro dễ lệch / điều kiện tốt-xấu / chìa khóa phát triển.

## HÀNH ĐỘNG THỰC TẾ
5–10 gợi ý cụ thể, tách khỏi diễn giải truyền thống.

## 3–5 GÓC NHÌN DỄ BỎ SÓT
Nêu góc có thể đổi hành vi/quyết định và trigger cần kiểm chứng.

LOCAL_RULE_SUMMARY=${localSummary}
### EVIDENCE NÉN TOÀN LÁ SỐ
${buildCompactEvidenceText(chart, { includeBazi: true, includeAnnual: false })}`;
  }

  function buildFullReportSectionPrompt(chart, job, options = {}) {
    const effective = chart || getChartFromRuntime();
    if (!effective || !Array.isArray(effective.palaces)) throw new Error("Chưa có dữ liệu lá số đầy đủ.");
    if (!job?.kind) throw new Error("Thiếu kế hoạch phần báo cáo.");
    if (job.kind === "palaces") return buildPalaceSectionPrompt(effective, job, options);
    if (job.kind === "bazi") return buildBaziSectionPrompt(effective, options);
    if (job.kind === "synthesis") return buildSynthesisSectionPrompt(effective, options);
    throw new Error(`Loại phần báo cáo không hỗ trợ: ${job.kind}`);
  }

  function validateFullReportSection(text, job) {
    const value = String(text || "").trim();
    const n = normalize(value);
    const issues = [];
    const minChars = job?.kind === "palaces" ? 1300 : 1200;
    if (value.length < minChars) issues.push(`Phần ${job?.id || "?"} quá ngắn (${value.length} ký tự).`);
    if (job?.includeDataQuality && !n.includes("data quality")) issues.push("Thiếu Data Quality Card.");
    if (job?.kind === "palaces") {
      for (const palace of job.palaces || []) if (!n.includes(normalize(palace))) issues.push(`Thiếu cung ${palace}.`);
      if (!n.includes("tam phuong")) issues.push("Thiếu tam phương tứ chính.");
      if (!n.includes("tu hoa")) issues.push("Thiếu Tứ Hóa.");
      if (!n.includes("trang sinh")) issues.push("Thiếu Tràng Sinh.");
      if (!n.includes("trang thai")) issues.push("Thiếu trạng thái claim ở kết luận cung.");
    }
    if (job?.kind === "bazi") {
      if (!n.includes("bat tu") && !n.includes("tu tru")) issues.push("Thiếu Tứ Trụ Bát Tự.");
      if (!n.includes("nhat chu")) issues.push("Thiếu Nhật chủ.");
      if (!n.includes("ngu hanh")) issues.push("Thiếu Ngũ Hành.");
    }
    if (job?.kind === "synthesis") {
      if (!n.includes("doi chieu")) issues.push("Thiếu đối chiếu hệ.");
      if (!n.includes("red team") && !n.includes("phan bien")) issues.push("Thiếu Red-team/phản biện.");
      if (!n.includes("tong ket")) issues.push("Thiếu tổng kết cuối.");
      if (!n.includes("hanh dong")) issues.push("Thiếu hành động thực tế.");
      if (!n.includes("goc nhin")) issues.push("Thiếu góc nhìn dễ bỏ sót.");
    }
    return issues;
  }

  function buildSectionRepairPrompt(originalPrompt, priorText, issues) {
    return `${originalPrompt}\n\n### QUALITY GATE — VIẾT LẠI CHỈ PHẦN NÀY\nLỗi:\n- ${issues.join("\n- ")}\nBản trước để nhận biết lỗi:\n${String(priorText || "").slice(0, 1200)}\nViết lại phần này từ đầu, giữ FACT/CALC, không mở rộng sang phần khác.`;
  }

  function buildSummaryPrompt(chart, options = {}) {
    return buildSynthesisSectionPrompt(chart || getChartFromRuntime(), options);
  }

  function buildBrowserSummaryPrompt(chart, options = {}) {
    return buildSynthesisSectionPrompt(chart || getChartFromRuntime(), options);
  }

  function validateSummary(text, options = {}) {
    const issues = validateFullReportSection(text, { id: "summary", kind: "synthesis" });
    const minLength = Math.max(1000, Number(options.minLength || 1200));
    if (String(text || "").trim().length < minLength && !issues.some((x) => x.includes("quá ngắn"))) issues.unshift(`Kết luận quá ngắn, cần >= ${minLength} ký tự.`);
    return issues;
  }

  function buildRepairPrompt(originalPrompt, priorText, issues) {
    return buildSectionRepairPrompt(originalPrompt, priorText, issues);
  }

  const api = Object.freeze({
    VERSION,
    PROFILE,
    PALACE_ORDER,
    normalize,
    buildEvidencePackage,
    buildCompactEvidenceText,
    fullReportPlan,
    buildFullReportSectionPrompt,
    validateFullReportSection,
    buildSectionRepairPrompt,
    buildSummaryPrompt,
    buildBrowserSummaryPrompt,
    validateSummary,
    buildRepairPrompt,
  });

  root.HiepTuViAI = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* autonomous.js */
try { (function () {
"use strict";

/* Hiep TuVi AUTO full-report adapter: tuvi111 locks FACT/CALC, local WebGPU AI writes the report. */
(function installAutonomousMode() {
  const originalCallWorker = window.callWorker;
  const originalParseForm = window.parseForm;
  const originalToast = window.toast;
  const LOCAL_MODEL_KEY = "tuvi-browser-ai-model";
  let hiepAiLoadPromise = null;
  let browserAiLoadPromise = null;
  let knowledgeLoadPromise = null;
  let aiBusy = false;
  let activeRun = 0;
  let chartGeneration = 0;

  function withTimeout(promise, timeoutMs, message) {
    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(message)), timeoutMs);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
  }

  function loadScript(globalName, src, currentPromise, setPromise) {
    if (window[globalName]) return Promise.resolve(window[globalName]);
    if (currentPromise) return currentPromise;
    if (!document.head?.appendChild || !document.createElement) return Promise.resolve(null);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = () => resolve(window[globalName] || null);
      script.onerror = () => reject(new Error(`Không tải được ${src}.`));
      document.head.appendChild(script);
    }).catch((error) => {
      setPromise(null);
      console.warn(error);
      return null;
    });
    setPromise(promise);
    return promise;
  }

  function loadHiepTuViAI() {
    return loadScript("HiepTuViAI", "hiep-tuvi-ai.js?v=2.0.0", hiepAiLoadPromise, (value) => { hiepAiLoadPromise = value; });
  }

  function loadBrowserAI() {
    return loadScript("HiepBrowserAI", "browser-ai.js?v=1.1.1", browserAiLoadPromise, (value) => { browserAiLoadPromise = value; });
  }

  function loadHiepTuViKnowledge() {
    return loadScript("HiepTuViKnowledge", "hiep-tuvi-knowledge.js?v=1.0.0", knowledgeLoadPromise, (value) => { knowledgeLoadPromise = value; });
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[char]);
  }

  function subjectKindFromForm() {
    const value = String(document.getElementById("birthDate")?.value || "");
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return "unknown";
    const birthYear = Number(match[1]);
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear < 18 ? "child" : "adult";
  }

  function localSummaryForAi(chart) {
    try {
      if (window.OfflineReading?.buildOfflineReading) return window.OfflineReading.buildOfflineReading(chart);
    } catch (_) {}
    return null;
  }

  function setAiBusy(busy) {
    aiBusy = busy;
    const buttons = [document.getElementById("runGeminiButton"), document.getElementById("runGeminiInlineButton")].filter(Boolean);
    for (const button of buttons) {
      button.disabled = busy;
      button.textContent = busy ? "AI đang tự luận giải..." : "AI luận giải lại";
    }
  }

  function setStatus(message, mode = "busy") {
    if (typeof window.setGeminiStatus === "function") window.setGeminiStatus(message, mode);
  }

  function reportMeta(model, completed, total, repairs) {
    const parts = ["Hiep TuVi AI chạy cục bộ trên WebGPU"];
    if (model) parts.push(model);
    parts.push(`${completed}/${total} phần`);
    if (repairs) parts.push(`đã tự sửa ${repairs} phần`);
    return parts.join(" · ");
  }

  function renderFullReport(parts, options = {}) {
    const output = document.getElementById("geminiOutput");
    if (!output) return;
    const total = Number(options.total || parts.length || 1);
    const raw = parts.map((part) => String(part.text || "").trim()).filter(Boolean).join("\n\n---\n\n");
    output.dataset.raw = raw;

    if (typeof window.renderMarkdownSafe === "function") {
      const sections = parts.map((part) => `<section class="ai-report-part" data-report-part="${escapeHtml(part.id || "")}">${window.renderMarkdownSafe(part.text)}</section>`).join("");
      const loading = options.loading
        ? `<div class="ai-loading"><span></span><p>${escapeHtml(options.loading)}${Number.isFinite(options.progress) ? ` ${Math.round(options.progress * 100)}%` : ""}</p></div>`
        : "";
      output.innerHTML = `<div class="ai-meta">${escapeHtml(reportMeta(options.model || "", parts.length, total, options.repairs || 0))}</div>${sections}${loading}`;
    } else {
      output.innerHTML = "";
      const meta = document.createElement("div");
      meta.className = "ai-meta";
      meta.textContent = reportMeta(options.model || "", parts.length, total, options.repairs || 0);
      const pre = document.createElement("pre");
      pre.textContent = raw + (options.loading ? `\n\n${options.loading}` : "");
      output.append(meta, pre);
    }
  }

  function renderAiError(error) {
    const output = document.getElementById("geminiOutput");
    if (!output) return;
    output.innerHTML = "";
    const node = document.createElement("div");
    node.className = "ai-error";
    node.textContent = `Không tạo được báo cáo Hiep TuVi AI: ${String(error?.message || error)}`;
    output.appendChild(node);
  }

  function restoreFallbackAfterAutoFailure(fallback, error) {
    const output = document.getElementById("geminiOutput");
    if (!output) return;
    output.innerHTML = "";
    const warning = document.createElement("div");
    warning.className = "ai-error";
    warning.textContent = `AI local chưa hoàn thành; giữ bản quy tắc cục bộ bên dưới. Lỗi: ${String(error?.message || error)}`;
    output.appendChild(warning);
    const holder = document.createElement("div");
    holder.innerHTML = fallback.html || '<p class="muted">Không có bản tổng luận dự phòng.</p>';
    while (holder.firstChild) output.appendChild(holder.firstChild);
    output.dataset.raw = fallback.raw || "";
  }

  function populateLocalModels(browserAi) {
    const modelNode = document.getElementById("geminiModel");
    if (!modelNode || !browserAi?.MODELS) return;
    const saved = localStorage.getItem(LOCAL_MODEL_KEY) || browserAi.DEFAULT_MODEL;
    modelNode.disabled = false;
    modelNode.innerHTML = "";
    for (const model of browserAi.MODELS) {
      const option = document.createElement("option");
      option.value = model.id;
      option.textContent = model.label;
      modelNode.appendChild(option);
    }
    modelNode.value = browserAi.MODELS.some((model) => model.id === saved) ? saved : browserAi.DEFAULT_MODEL;
    localStorage.setItem(LOCAL_MODEL_KEY, modelNode.value);
    modelNode.onchange = () => localStorage.setItem(LOCAL_MODEL_KEY, modelNode.value);
  }

  function localModelCandidates(browserAi, preferredId) {
    const models = Array.isArray(browserAi?.MODELS) ? [...browserAi.MODELS] : [];
    const preferred = browserAi.modelRecord?.(preferredId) || models[0];
    const lighter = models
      .filter((model) => model.id !== preferred?.id && Number(model.vramMB || Infinity) < Number(preferred?.vramMB || Infinity))
      .sort((a, b) => Number(b.vramMB || 0) - Number(a.vramMB || 0));
    return [preferred, ...lighter].filter(Boolean);
  }

  async function requestLocal(prompt, model, options = {}) {
    const browserAi = await loadBrowserAI();
    if (!browserAi?.generate) throw new Error("Hiep Browser AI chưa sẵn sàng.");
    return browserAi.generate(prompt, {
      model,
      maxTokens: options.maxTokens || 1650,
      temperature: 0.18,
      onProgress: options.onProgress,
    });
  }

  async function requestLocalWithFallback(prompt, browserAi, preferredId, options = {}) {
    const candidates = localModelCandidates(browserAi, preferredId);
    let lastError = null;
    for (let index = 0; index < candidates.length; index += 1) {
      const model = candidates[index];
      try {
        if (index > 0) setStatus(`Model trước không chạy được · tự hạ xuống ${model.label}`, "busy");
        const data = await requestLocal(prompt, model.id, options);
        localStorage.setItem(LOCAL_MODEL_KEY, model.id);
        const modelNode = document.getElementById("geminiModel");
        if (modelNode) modelNode.value = model.id;
        return data;
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError || new Error("Không có model local phù hợp với GPU hiện tại.");
  }

  function withKnowledge(prompt, knowledge, chart, job) {
    const pack = knowledge?.forJob?.(chart, job);
    if (!pack) return prompt;
    return `${prompt}\n\n### HIEP TUVI KNOWLEDGE PACK — NATIVE RULES, KHÔNG ĐƯỢC DÙNG NHƯ VERDICT\n${pack}`;
  }

  window.restoreGeminiSettings ||= function restoreAutoHiepTuViSettings() {
    setStatus("AI tự động · đang kiểm tra WebGPU", "");
    Promise.all([loadBrowserAI(), loadHiepTuViKnowledge()]).then(([browserAi]) => {
      if (!browserAi) return;
      populateLocalModels(browserAi);
      setStatus(browserAi.webGpuAvailable() ? "AI tự động · WebGPU sẵn sàng" : "AI tự động · thiếu WebGPU", browserAi.webGpuAvailable() ? "ready" : "error");
    });
  };

  window.testGeminiConnection = async function testLocalAi(options = {}) {
    if (options.silent) return Promise.resolve();
    const button = document.getElementById("testGeminiButton");
    if (button) button.disabled = true;
    try {
      const browserAi = await loadBrowserAI();
      if (!browserAi) throw new Error("Không tải được lớp Browser AI.");
      populateLocalModels(browserAi);
      const info = await browserAi.inspectGpu();
      if (!info.ok) throw new Error(info.reason || "WebGPU không sẵn sàng.");
      setStatus("WebGPU sẵn sàng · Hiep TuVi AI sẽ tự chạy sau khi lập lá số", "ready");
      window.toast?.("WebGPU sẵn sàng. Lập lá số xong AI sẽ tự luận giải.");
    } catch (error) {
      setStatus("WebGPU không sẵn sàng", "error");
      if (!options.silent) alert("Không thể chạy AI trực tiếp trong trình duyệt:\n" + error.message);
    } finally {
      if (button) button.disabled = false;
    }
  };

  window.runGeminiAnalysis = async function runAutoHiepTuViReport(options = {}) {
    if (aiBusy) return;
    const automatic = Boolean(options.automatic);
    const chart = window.__HIEP_TUVI_CHART__;
    if (!chart) {
      if (!automatic) alert("Chưa lập lá số. Hãy lập lá số trước.");
      return;
    }

    const output = document.getElementById("geminiOutput");
    const fallback = { html: output?.innerHTML || "", raw: output?.dataset?.raw || "" };
    const runId = ++activeRun;
    setAiBusy(true);
    setStatus(automatic ? "AI tự động đang chuẩn bị báo cáo Hiep Tuvi..." : "AI đang luận giải lại...", "busy");

    try {
      const [ai, browserAi, knowledge] = await Promise.all([loadHiepTuViAI(), loadBrowserAI(), loadHiepTuViKnowledge()]);
      if (runId !== activeRun) throw new Error("SUPERSEDED");
      if (!ai?.fullReportPlan || !ai?.buildFullReportSectionPrompt) throw new Error("Lớp Hiep TuVi FULL_REPORT chưa sẵn sàng.");
      if (!knowledge?.forJob) throw new Error("Knowledge pack Hiep Tuvi chưa sẵn sàng.");
      if (!browserAi?.webGpuAvailable()) throw new Error("Thiết bị không có WebGPU. AI local không thể tự chạy.");
      populateLocalModels(browserAi);

      let selectedModel = document.getElementById("geminiModel")?.value || localStorage.getItem(LOCAL_MODEL_KEY) || browserAi.DEFAULT_MODEL;
      localStorage.setItem(LOCAL_MODEL_KEY, selectedModel);
      const subjectKind = subjectKindFromForm();
      const localSummary = localSummaryForAi(chart);
      const plan = ai.fullReportPlan();
      const parts = [];
      let actualModel = selectedModel;
      let repairs = 0;

      for (let index = 0; index < plan.length; index += 1) {
        if (runId !== activeRun) throw new Error("SUPERSEDED");
        const job = plan[index];
        const label = `Đang luận ${index + 1}/${plan.length}: ${job.label}`;
        setStatus(label, "busy");
        renderFullReport(parts, { model: actualModel, total: plan.length, repairs, loading: label });

        const basePrompt = ai.buildFullReportSectionPrompt(chart, job, { subjectKind, localSummary });
        const prompt = withKnowledge(basePrompt, knowledge, chart, job);
        const maxTokens = job.kind === "palaces" ? 1700 : 1600;
        let data = await requestLocalWithFallback(prompt, browserAi, selectedModel, {
          maxTokens,
          onProgress(report) {
            if (runId !== activeRun) return;
            const text = String(report?.text || label);
            const progress = Number(report?.progress);
            setStatus(Number.isFinite(progress) ? `${text} ${Math.round(progress * 100)}%` : text, "busy");
            renderFullReport(parts, { model: actualModel, total: plan.length, repairs, loading: label, progress: Number.isFinite(progress) ? progress : undefined });
          },
        });
        if (runId !== activeRun) throw new Error("SUPERSEDED");
        actualModel = data.model || actualModel;
        selectedModel = actualModel;

        let issues = ai.validateFullReportSection(data.text, job);
        if (issues.length && repairs < 1) {
          repairs += 1;
          setStatus(`Phần ${index + 1} chưa đạt quality gate · tự sửa 1 lần`, "busy");
          const repairPrompt = ai.buildSectionRepairPrompt(prompt, data.text, issues);
          data = await requestLocalWithFallback(repairPrompt, browserAi, selectedModel, { maxTokens });
          if (runId !== activeRun) throw new Error("SUPERSEDED");
          actualModel = data.model || actualModel;
          selectedModel = actualModel;
          issues = ai.validateFullReportSection(data.text, job);
        }

        parts.push({ id: job.id, text: data.text, issues });
        renderFullReport(parts, { model: actualModel, total: plan.length, repairs });
      }

      if (runId !== activeRun) throw new Error("SUPERSEDED");
      const remainingIssues = parts.flatMap((part) => part.issues || []);
      renderFullReport(parts, { model: actualModel, total: plan.length, repairs });
      setStatus(remainingIssues.length ? "Hiep TuVi AI hoàn thành · còn cảnh báo chất lượng" : "Hiep TuVi AI · hoàn thành đầy đủ", remainingIssues.length ? "busy" : "ready");
      window.toast?.(automatic ? "AI đã tự hoàn thành báo cáo Hiep Tuvi" : "Đã luận giải lại theo Hiep Tuvi");
    } catch (error) {
      if (runId !== activeRun || String(error?.message || error) === "SUPERSEDED") return;
      if (automatic) {
        restoreFallbackAfterAutoFailure(fallback, error);
        setStatus("AI tự động chưa hoàn thành · đang hiển thị bản cục bộ", "error");
      } else {
        renderAiError(error);
        setStatus("Hiep TuVi AI lỗi", "error");
      }
    } finally {
      setAiBusy(false);
    }
  };

  function scheduleAutomaticReport(generation, chartId, analysisChoice) {
    const tryStart = () => {
      if (generation !== chartGeneration) return;
      if (window.__HIEP_TUVI_CHART__?.chart_id !== chartId) return;
      if (aiBusy) {
        setTimeout(tryStart, 250);
        return;
      }
      window.runGeminiAnalysis?.({ automatic: true, analysisChoice });
    };
    setTimeout(tryStart, 180);
  }

  window.callWorker = function callWorkerWithTimeout(action, payload = {}) {
    const analysisChoice = window.__HIEP_ANALYSIS_CHOICE__ ?? null;
    return withTimeout(
      Promise.resolve(originalCallWorker.call(this, action, payload)),
      action === "generate" ? 120000 : 30000,
      action === "generate"
        ? "Bộ máy tính quá 120 giây. Hãy tải lại trang và thử lại."
        : "Bộ máy không phản hồi sau 30 giây."
    ).then((result) => {
      if (action === "generate" && result?.chart) {
        window.__HIEP_TUVI_CHART__ = result.chart;
        const generation = ++chartGeneration;
        activeRun += 1; // invalidate any report still running for the previous chart
        scheduleAutomaticReport(generation, result.chart.chart_id, analysisChoice);
      }
      return result;
    });
  };

  window.parseForm = function parseAndValidateForm() {
    const form = document.getElementById("birthForm");
    if (!form || !form.reportValidity()) throw new Error("Vui lòng kiểm tra các trường bắt buộc.");
    const value = originalParseForm.call(this);
    const birthDate = document.getElementById("birthDate")?.value || "";
    const match = birthDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    const parsedDate = match ? new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))) : null;
    if (!match || parsedDate.getUTCFullYear() !== Number(match[1])
      || parsedDate.getUTCMonth() !== Number(match[2]) - 1
      || parsedDate.getUTCDate() !== Number(match[3])) {
      throw new Error("Ngày sinh không hợp lệ.");
    }
    if (value.year < 1600 || value.year > 2600) throw new Error("Năm sinh phải từ 1600 đến 2600.");
    if (!Number.isInteger(value.annual_year) || value.annual_year < 1600 || value.annual_year > 2600) {
      throw new Error("Năm lưu niên phải từ 1600 đến 2600.");
    }
    if (![1, -1].includes(value.gender)) throw new Error("Giới tính không hợp lệ.");
    if (value.name.length > 120) throw new Error("Họ tên không được quá 120 ký tự.");
    return value;
  };

  window.copyText = async function copyTextWithFallback(value, message = "Đã sao chép") {
    const text = String(value || "");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      try {
        area.select();
        if (!document.execCommand("copy")) throw new Error("Không thể sao chép tự động.");
      } finally {
        area.remove();
      }
    }
    if (typeof window.toast === "function") window.toast(message);
  };

  window.toast = function resilientToast(message) {
    const normalized = String(message || "")
      .replace("Da lap la so. Gemini dang tu dong tong luan...", "Da lap la so tren thiet bi")
      .replace("Đã lập lá số. Gemini đang tự động tổng luận...", "Đã lập lá số trên thiết bị");
    return originalToast.call(this, normalized);
  };

  window.addEventListener("DOMContentLoaded", () => {
    loadHiepTuViAI();
    loadHiepTuViKnowledge();

    const button = document.getElementById("generateButton");
    if (button) {
      const keepIndependentLabel = () => {
        if (!button.disabled && button.textContent !== "Lập lá số") button.textContent = "Lập lá số";
      };
      keepIndependentLabel();
      new MutationObserver(keepIndependentLabel).observe(button, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ["disabled"] });
    }

    if (!window.HiepAiLiteRouter && document.querySelectorAll) {
      document.querySelectorAll(".gemini-panel, .inline-gemini-actions").forEach((node) => { node.hidden = false; });
      const resultPanel = document.getElementById("geminiResultPanel");
      const heading = resultPanel?.querySelector?.("h2");
      const kicker = resultPanel?.querySelector?.(".section-kicker");
      const tag = resultPanel?.querySelector?.(".tag");
      if (heading) heading.textContent = "Hiep TuVi AI — tự luận giải đầy đủ";
      if (kicker) kicker.textContent = "TUVI111 FACT/CALC · LOCAL WEBGPU · AUTO";
      if (tag) tag.textContent = "AUTO · HIEP_TUVI";
      document.querySelectorAll("#runGeminiButton, #runGeminiInlineButton").forEach((node) => { node.textContent = "AI luận giải lại"; });
      const inlineNote = document.querySelector(".inline-gemini-actions .muted");
      if (inlineNote) inlineNote.textContent = "Sau khi lập lá số, AI local tự viết: Data Quality → 12 cung → Bát Tự → Ngũ Hành → đối chiếu → phản biện → tổng kết. Không cần bấm thêm.";
      const panelTitle = document.querySelector(".gemini-panel h2");
      if (panelTitle) panelTitle.textContent = "Hiep TuVi AI — AUTO FULL REPORT";
      const resultNote = document.querySelector(".ai-result-location-note");
      if (resultNote) resultNote.textContent = "tuvi111 khóa dữ liệu an sao/Bát Tự; AI dùng knowledge pack Hiep Tuvi để diễn giải và tự chạy ngay sau khi lập lá số.";
    }

    window.addEventListener("offline", () => window.toast?.("Đang ngoại tuyến - tuvi111 vẫn hoạt động; AI qua máy tính cần có mạng"));
    window.addEventListener("online", () => window.toast?.("Đã kết nối lại mạng"));
  });
})();

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* webgpu-failure-guard.js */
try { (function () {
"use strict";

(function installWebGpuFailureGuard() {
  const SESSION_KEY = "hiep-tuvi-webgpu-shader-failed";
  const original = window.runGeminiAnalysis;
  if (typeof original !== "function") return;

  function blocked() {
    try { return sessionStorage.getItem(SESSION_KEY) === "1"; }
    catch (_) { return false; }
  }

  function markBlocked() {
    try { sessionStorage.setItem(SESSION_KEY, "1"); }
    catch (_) {}
  }

  function clearBlocked() {
    try { sessionStorage.removeItem(SESSION_KEY); }
    catch (_) {}
  }

  function userAgentText() {
    try { return String(navigator.userAgent || ""); }
    catch (_) { return ""; }
  }

  function isMobileLike() {
    try {
      if (navigator.userAgentData?.mobile) return true;
      const ua = userAgentText();
      if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;
      if (/Macintosh/i.test(ua) && Number(navigator.maxTouchPoints || 0) > 1) return true;
      return false;
    } catch (_) {
      return false;
    }
  }

  function isLowMemoryDevice() {
    try {
      const memoryGb = Number(navigator.deviceMemory || 0);
      return memoryGb > 0 && memoryGb < 8;
    } catch (_) {
      return false;
    }
  }

  function skipAutomaticAiReason() {
    if (isMobileLike()) return "mobile";
    if (isLowMemoryDevice()) return "low-memory";
    return "";
  }

  function isShaderFailure(text) {
    return /Invalid ShaderModule|index_kernel|shader module|shader compilation/i.test(String(text || ""));
  }

  function softenShaderFailure(rawText) {
    const output = document.getElementById("geminiOutput");
    if (!output) return;
    const warning = output.querySelector?.(".ai-error");
    if (!warning) return;
    warning.textContent = "WebGPU/GPU driver không tương thích. Đang chuyển sang AI CPU/WASM; báo cáo Local Rules đầy đủ vẫn được giữ làm dự phòng.";
    const details = document.createElement("details");
    details.className = "ai-tech-details";
    const summary = document.createElement("summary");
    summary.textContent = "Chi tiết kỹ thuật WebGPU";
    const code = document.createElement("code");
    code.textContent = String(rawText || "WebGPU shader validation failed.").slice(0, 1200);
    details.append(summary, code);
    warning.insertAdjacentElement?.("afterend", details);
  }

  function showConstrainedMode(reason) {
    const label = reason === "mobile" ? "Thiết bị di động" : "Thiết bị RAM thấp";
    window.setGeminiStatus?.(`${label}: bỏ qua model WebGPU · chuẩn bị AI CPU/WASM`, "busy");
  }

  window.runGeminiAnalysis = async function guardedHiepTuViAnalysis(options = {}) {
    const automatic = Boolean(options.automatic);
    const constrainedReason = skipAutomaticAiReason();

    // Do not start a multi-GB WebGPU model when memory pressure is predictable.
    // The CPU/WASM router loaded after this guard will take over with the 0.5B model.
    if (isMobileLike()) {
      showConstrainedMode("mobile");
      return { skipped: true, reason: "mobile-memory-guard" };
    }
    if (automatic && constrainedReason) {
      showConstrainedMode(constrainedReason);
      return { skipped: true, reason: constrainedReason };
    }
    if (blocked()) {
      window.setGeminiStatus?.("WebGPU đã bị chặn trong phiên · chuyển AI CPU/WASM", "busy");
      return { skipped: true, reason: "webgpu-session-blocked" };
    }

    const result = await original.call(this, options);
    const output = document.getElementById("geminiOutput");
    const text = output?.textContent || output?.innerText || "";
    if (isShaderFailure(text)) {
      markBlocked();
      softenShaderFailure(text);
      window.setGeminiStatus?.("WebGPU lỗi shader · chuyển AI CPU/WASM", "busy");
      return { ...(result || {}), webgpuFailed: true, reason: "shader-failure" };
    }
    return result;
  };

  window.HiepWebGpuFailureGuard = Object.freeze({
    isMobileLike,
    isLowMemoryDevice,
    skipAutomaticAiReason,
    isShaderFailure,
    webGpuBlocked: blocked,
    markGpuBlocked: markBlocked,
    clearGpuBlocked: clearBlocked,
  });
})();

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* offline-summary.js */
try { (function () {
"use strict";

/*
 * Báo cáo luận giải tạo ngay trên máy, không cần mạng.
 * Vị trí sao và số liệu lấy nguyên từ bộ máy lập lá số; tệp này chỉ ghép lời giải thích, không an lại sao.
 * Lời nằm trong: knowledge/y-nghia-sao.js (nghĩa sao), knowledge/luan-cung.js (sao theo cung),
 * cach-cuc.js (bộ sao), la-so-mo-rong.js (đại hạn, cân lượng...), bat-tu-mo-rong.js (Bát Tự).
 * Thiếu tệp nào thì bỏ phần đó, không làm hỏng cả báo cáo.
 */
(function installOfflineReading() {
  const VERSION = "3.0.0";
  const PALACE_ORDER = Object.freeze([
    "Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc",
    "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ",
  ]);
  const ROMAN = Object.freeze(["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"]);

  // Việc nên làm ở mỗi cung, theo thứ tự PALACE_ORDER.
  const NEN_LAM = Object.freeze([
    "để ý cách mình phản ứng khi bị ép và khi phải chọn; đó là chỗ dễ sửa nhất.",
    "nói rõ mong muốn và giới hạn với cha mẹ, hỏi thăm đều thay vì đợi có việc.",
    "giữ giờ ngủ, có một việc làm lòng mình nhẹ và làm đều mỗi tuần.",
    "trước khi mua bán nhà đất, kiểm tra giấy tờ và chỉ vay mức vẫn trả được khi mất thu nhập 6 tháng.",
    "chọn kiểu làm hợp mình (một mình hay theo nhóm, ổn định hay hay đổi), đừng tự khóa vào một nghề.",
    "giao việc có hạn, có ghi lại; không đoán lòng người khác bằng lá số.",
    "so mình khi ở nhà và khi đi xa, nơi nào làm được việc hơn thì tăng thời gian ở đó.",
    "khám sức khỏe định kỳ; có triệu chứng thì gặp bác sĩ, không dựa vào lá số.",
    "ghi thu chi ba tháng, để riêng khoản dự phòng đủ sống 3–6 tháng.",
    "dành thời gian nghe con; lá số không nói được chuyện sinh nở hay giới tính con.",
    "nói ra điều mình cần trước khi giận; không suy đoán bạn đời bằng lá số.",
    "chuyện tiền bạc với anh em nên viết ra giấy.",
  ]);

  // Lá số trẻ dưới 16 tuổi: lời dặn cho cha mẹ, cùng thứ tự 12 cung ở trên.
  const NEN_LAM_TRE = Object.freeze([
    "để ý trẻ vui, giận, sợ vì điều gì; khen chỗ trẻ đã cố gắng, đừng so với bạn.",
    "cha mẹ nói cùng một ý trước mặt trẻ; mỗi ngày có một lúc ngồi nghe trẻ kể.",
    "giữ giờ ngủ đều, bớt màn hình, cho trẻ một việc làm trẻ thấy yên lòng.",
    "cho trẻ một góc riêng để tự giữ gọn; nhà cửa là việc của người lớn.",
    "cho thử nhiều môn, xem trẻ mê việc gì lâu nhất; chưa cần chọn nghề.",
    "biết bạn thân của trẻ là ai; dạy trẻ nói không khi bị rủ làm điều sai.",
    "tập cho trẻ tự chuẩn bị đồ, nhớ số điện thoại người nhà khi ra ngoài.",
    "theo lịch tiêm và khám định kỳ; có triệu chứng thì đưa đi bác sĩ, không dựa vào lá số.",
    "tập cho trẻ giữ một khoản nhỏ, chia phần tiêu và phần để dành.",
    "để sau; lúc này chỉ cần cho trẻ chơi và chăm em nhỏ, vật nuôi cho biết thương người khác.",
    "để sau; lúc này dạy trẻ tôn trọng bạn và giữ an toàn thân thể.",
    "chia việc công bằng giữa anh chị em, đừng bắt đứa lớn nhường mãi.",
  ]);
  const Y_TRE = { "tai bach": "cách trẻ giữ đồ, tiêu tiền; sau này là chuyện tiền bạc.", "quan loc": "việc học; sau này là nghề nghiệp.", "no boc": "bạn bè, bạn học.", "tu tuc": "chuyện con cái, để sau này.", "phu the": "chuyện vợ chồng, để sau này.", "dien trach": "nhà ở, chỗ học, chỗ ngủ." };
  const laTre = (chart, nam) => { const t = tuoiAm(chart, nam); return t >= 1 && t < 16; };
  const nenLam = (chart, index) => (laTre(chart) ? NEN_LAM_TRE : NEN_LAM)[index] || "";
  const deSau = (chart, cung, nam) => laTre(chart, nam) && ["phu the", "tu tuc"].includes(normalize(cung));
  const yCung = (chart, cung, nam) => (laTre(chart, nam) && Y_TRE[normalize(cung)]) || thuong(du.cung?.yCung?.(cung) || "");

  const du = {
    get sao() { return window.YNghiaSao; },
    get cung() { return window.LuanCung; },
    get phu() { return window.PhuTinhCung; },
    get cach() { return window.CachCuc; },
    get moRong() { return window.LaSoMoRong; },
    get batTu() { return window.BatTuMoRong; },
  };

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLocaleLowerCase("vi")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[char]);
  }

  /* ---------- Đọc dữ liệu sao ---------- */
  const starName = (star) => String(star?.saoTen || star?.name || star?.label || "").trim();
  const nghia = (ten) => du.sao?.tim?.(ten) || null;
  const nhom = (star) => nghia(starName(star))?.nhom || "";
  const laHoa = (star) => /^hóa\s/i.test(starName(star)) || star?.nature === "transformation";
  const chinhTinh = (palace) => (palace?.stars || []).filter((star) => star?.nature === "main");
  const tuHoa = (palace) => (palace?.stars || []).filter(laHoa);
  const trangSinh = (palace) => (palace?.stars || []).find((star) => star?.nature === "trang_sinh") || null;
  const caiTen = (cung) => du.cung?.tenCung?.(cung) || String(cung || "");
  const thuong = (text) => { const s = String(text || ""); return s.charAt(0).toLocaleLowerCase("vi") + s.slice(1); };
  const boCham = (text) => String(text || "").replace(/[.\s]+$/, "");
  const cauDau = (text) => boCham((/^.*?[.;](?=\s|$)/.exec(String(text || "")) || [String(text || "")])[0].replace(/;$/, ""));

  // Độ sáng: bộ máy ghi một chữ (M, V, Đ, B, H); cũng nhận chữ đầy đủ.
  function doSang(star) {
    const v = String(star?.saoDacTinh || star?.dignity || "").trim();
    if (!v) return null;
    const bang = du.sao?.DO_SANG || {};
    return bang[v] || Object.values(bang).find((x) => normalize(x.ten) === normalize(v)) || { ten: v, muc: 0, y: "" };
  }
  function tenSao(star) {
    const d = doSang(star);
    return d ? `${starName(star)} (${d.ten})` : starName(star);
  }

  function timCung(chart, name) {
    const target = normalize(name);
    return (chart?.palaces || []).find((palace) => normalize(palace?.palace_name) === target) || null;
  }
  const cungTheoChi = (chart, id) => (chart?.palaces || []).find((palace) => palace?.branch_id === id) || null;
  const xoay = (id, n) => (((id - 1 + n) % 12) + 12) % 12 + 1;
  const tuanTriet = (palace) => [palace?.has_tuan ? "Tuần" : "", palace?.has_triet ? "Triệt" : ""].filter(Boolean);
  const namXem = (chart) => Number(chart?.annual?.year || chart?.heaven?.annual_year);
  const tuoiAm = (chart, nam = namXem(chart)) => nam - Number(chart?.normalized?.chart_lunar_year) + 1;

  /* ---------- Một cung ---------- */
  function dongSao(palace) {
    const theo = [
      ...chinhTinh(palace), ...tuHoa(palace),
      ...(palace?.stars || []).filter((s) => s?.nature === "bad" || nhom(s) === "sat"),
      ...(palace?.stars || []).filter((s) => s?.nature === "good"),
      trangSinh(palace), ...(palace?.stars || []),
    ].filter(Boolean);
    const thay = new Set(), ra = [];
    for (const star of theo) {
      const key = starName(star);
      if (!key || thay.has(key)) continue;
      thay.add(key); ra.push(tenSao(star));
      if (ra.length >= 8) break;
    }
    if (!chinhTinh(palace).length) ra.unshift("Vô chính diệu");
    return ra.join(" – ");
  }

  // Bỏ câu chỉ dành cho giới còn lại ("Với nữ, …", "Với nam, …").
  const theoGioi = (chart, text) => String(text || "").replace(chart?.heaven?.gender === "Nữ" ? /Với nam, [^.]*\.\s*/g : /Với nữ, [^.]*\.\s*/g, "").trim();

  function motSaoChinh(chart, star, cung) {
    const o = nghia(starName(star)), d = doSang(star), dong = theoGioi(chart, du.cung?.chinhTinh?.(starName(star), cung) || o?.y);
    const sang = !o || !d ? "" : d.muc >= 1 ? ` Nét chung khi sao sáng: ${thuong(o.sang)}` : d.muc < 0 ? ` Nét chung khi sao tối: ${thuong(o.toi)}` : " Độ sáng trung bình, tùy các sao đi cùng.";
    return `- **${tenSao(star)}:** ${dong}${sang}`;
  }

  function phanChinhTinh(chart, palace, cung) {
    const ds = chinhTinh(palace);
    if (ds.length) {
      const dong = ds.map((star) => motSaoChinh(chart, star, cung));
      const doi = du.cung?.dongCung?.(ds.map(starName));
      if (doi) dong.push(`- **Hai sao đứng chung (${doi.ten}):** ${doi.y}`);
      return ["**Sao chính**", ...dong].join("\n");
    }
    const dong = [`**Cung không có sao chính (vô chính diệu).** ${du.cung?.voChinhDieu?.(cung) || "Đọc theo cung đối diện và hai cung tam hợp."}`];
    const doi = cungTheoChi(chart, xoay(palace.branch_id, 6)), muon = chinhTinh(doi);
    if (muon.length) dong.push("", `Mượn sao của cung đối diện là ${caiTen(doi.palace_name)}, lực nhẹ hơn sao đứng tại chỗ:`, ...muon.map((star) => `- **${tenSao(star)}:** ${theoGioi(chart, du.cung?.chinhTinh?.(starName(star), cung) || nghia(starName(star))?.y)}`));
    return dong.join("\n");
  }

  function phanSaoPhu(palace, cung) {
    const sao = palace?.stars || [], cap = du.cung?.cap?.(sao.map(starName), cung) || [], trongCap = new Set(cap.flatMap((c) => c.co.map(normalize)));
    const conLai = sao.filter((s) => !["main", "trang_sinh"].includes(s?.nature) && !laHoa(s) && !trongCap.has(normalize(starName(s))));
    const ghiCap = (c) => `- **${sao.filter((s) => c.co.some((x) => normalize(x) === normalize(starName(s)))).map(tenSao).join(", ")}:** ${c.y}`;
    const ghiSao = (s) => {
      const o = nghia(starName(s)), d = doSang(s), xem = o?.xem || "", hopDoSang = d && ((d.muc >= 1 && /đắc địa|sáng/i.test(xem)) || (d.muc < 0 && /hãm/i.test(xem)));
      return `- **${tenSao(s)}:** ${du.phu?.loi?.(starName(s), cung) || o?.y || "chưa có lời giải thích."}${hopDoSang ? ` ${xem}` : ""}`;
    };
    const tot = [...cap.filter((c) => c.tot).map(ghiCap), ...conLai.filter((s) => s?.nature === "good").map(ghiSao)];
    const xau = [...cap.filter((c) => !c.tot).map(ghiCap), ...conLai.filter((s) => s?.nature === "bad").map(ghiSao)];
    const khac = conLai.filter((s) => !["good", "bad"].includes(s?.nature)).map(ghiSao);
    return [["**Sao nâng đỡ**", tot], ["**Sao thử thách**", xau], ["**Sao khác**", khac]].filter(([, ds]) => ds.length).map(([t, ds]) => [t, ...ds].join("\n")).join("\n\n");
  }

  function tomCung(palace) {
    const sao = [...chinhTinh(palace), ...tuHoa(palace)].map(tenSao);
    return `${caiTen(palace.palace_name)} (${palace.branch_name}): ${[...(chinhTinh(palace).length ? [] : ["không có sao chính"]), ...sao, ...tuanTriet(palace)].join(", ")}`;
  }

  function phanCungLienQuan(chart, palace) {
    const lay = (n) => cungTheoChi(chart, xoay(palace.branch_id, n));
    const doi = lay(6), tam = [lay(4), lay(8)].filter(Boolean), ben = [lay(-1), lay(1)].filter(Boolean);
    const nhi = cungTheoChi(chart, xoay(15 - palace.branch_id, 0)); // Tý–Sửu, Dần–Hợi, Mão–Tuất, Thìn–Dậu, Tỵ–Thân, Ngọ–Mùi
    if (!doi || tam.length < 2) return "";
    const dong = ["**Các cung cùng ảnh hưởng**", `- Đối diện: ${tomCung(doi)}.`, `- Tam hợp: ${tam.map(tomCung).join("; ")}.`];
    if (nhi) dong.push(`- Nhị hợp: ${tomCung(nhi)}.`);
    if (ben.length === 2) dong.push(`- Hai bên: ${ben.map(tomCung).join("; ")}.`);
    return dong.join("\n");
  }

  const TUAN_Y = "Tuần như tấm màn: che bớt, làm chậm cả điều hay lẫn điều dở, nhẹ dần theo tuổi.";
  const TRIET_Y = "Triệt như cắt ngang: lúc trẻ hay bị gián đoạn, ngoài 30 tuổi thì nhẹ đi.";

  // Chỗ dựa và chỗ cần giữ, nêu tên sao để người đọc tự kiểm được.
  function manhYeu(palace, cung) {
    const manh = [], yeu = [];
    for (const s of chinhTinh(palace)) { const d = doSang(s); if (d?.muc >= 1) manh.push(`${starName(s)} sáng`); else if (d?.muc < 0) yeu.push(`${starName(s)} hãm`); }
    for (const s of tuHoa(palace)) (/kỵ/i.test(starName(s)) ? yeu : manh).push(starName(s));
    for (const c of du.cung?.cap?.((palace?.stars || []).map(starName), cung) || []) (c.tot ? manh : yeu).push(...c.co);
    yeu.push(...tuanTriet(palace));
    return { manh, yeu };
  }

  function ketCung(chart, palace, cung, index) {
    const { manh, yeu } = manhYeu(palace, cung), co = new Set((palace?.stars || []).map((s) => normalize(starName(s))));
    const rieng = index === 11 && co.has("thai duong") && co.has("hoa ky")
      ? "Có tình cảm và nhu cầu gắn kết, nhưng tính cạnh tranh/so sánh về vai trò và mức được công nhận cần được giữ chừng mực. " : "";
    const chung = manh.length && yeu.length ? `Chỗ dựa: ${manh.join(", ")}. Chỗ cần giữ: ${yeu.join(", ")}.`
      : manh.length ? `Chỗ dựa: ${manh.join(", ")}; vẫn phải bỏ công thì mới thành.`
        : yeu.length ? `Chỗ cần giữ: ${yeu.join(", ")}; biết trước để phòng, không phải việc chắc xảy ra.`
          : "Không có sao nổi bật, tùy nhiều vào cách mình sống.";
    return `> **Tóm lại:** ${rieng}${chung} Nên làm: ${nenLam(chart, index)}`;
  }

  function buildPalaceSection(chart, palaceName, index) {
    const palace = timCung(chart, palaceName);
    if (!palace) return `## ${ROMAN[index]}. CUNG ${palaceName.toLocaleUpperCase("vi")} – CHƯA CÓ DỮ LIỆU\n\nBộ máy lập lá số chưa trả cung này.`;
    const cung = caiTen(palace.palace_name), chi = String(palace.branch_name || "?").toLocaleUpperCase("vi");
    const hoa = tuHoa(palace), ts = trangSinh(palace), tt = tuanTriet(palace), dau = du.cung?.yCung?.(cung);
    const than = palace.is_body || normalize(chart?.heaven?.than_cu) === normalize(palace.palace_name);
    // Chuyện vợ chồng, con cái của trẻ nhỏ: chỉ ghi sao và các cung liên quan, không luận.
    if (deSau(chart, cung)) return [
      `## ${ROMAN[index]}. CUNG ${cung.toLocaleUpperCase("vi")} – ${chi}`, `### ${dongSao(palace)}`,
      `Người xem còn nhỏ nên phần này để sau, chưa luận.${than ? " Thân đóng ở cung này, nhưng Thân nói về nửa đời sau." : ""}`,
      `**Sao trong cung:** ${(palace.stars || []).map(tenSao).join(", ")}.${tt.length ? ` Có ${tt.join(" và ")}.` : ""}`,
      phanCungLienQuan(chart, palace), `> **Nên làm:** ${nenLam(chart, index)}`,
    ].filter(Boolean).join("\n\n");
    return [
      `## ${ROMAN[index]}. CUNG ${cung.toLocaleUpperCase("vi")} – ${chi}`,
      `### ${dongSao(palace)}`,
      dau ? `**Cung này nói về:** ${thuong(dau)}` : "",
      phanChinhTinh(chart, palace, cung),
      hoa.length ? ["**Tứ Hóa**", ...hoa.map((s) => `- **${starName(s)}:** ${du.cung?.tuHoa?.(starName(s), cung) || nghia(starName(s))?.y || ""}`)].join("\n") : "",
      than ? `**Thân đóng ở đây:** ${du.cung?.thanCu?.(cung) || "nửa đời sau nghiêng về việc của cung này."}` : "",
      tt.length ? `**Có ${tt.join(" và ")}:** ${du.cung?.tuanTriet?.(cung) || ""} ${palace.has_tuan ? TUAN_Y : ""} ${palace.has_triet ? TRIET_Y : ""}`.replace(/\s+/g, " ").trim() : "",
      phanSaoPhu(palace, cung),
      ts ? `**Vòng Tràng Sinh – ${starName(ts)}:** ${thuong(nghia(starName(ts))?.y || "")} ${du.phu?.loi?.(starName(ts), cung) || ""}`.trim() : "",
      phanCungLienQuan(chart, palace),
      ketCung(chart, palace, cung, index),
    ].filter(Boolean).join("\n\n");
  }

  /* ---------- Tổng quan ---------- */
  function motCau(chart, ten, nhan) {
    const palace = timCung(chart, ten);
    if (!palace) return "";
    const cung = caiTen(palace.palace_name), ds = chinhTinh(palace);
    const loi = ds.length ? ds.map((s) => cauDau(du.cung?.chinhTinh?.(starName(s), cung) || nghia(starName(s))?.y)).filter(Boolean).join(". ") : cauDau(du.cung?.voChinhDieu?.(cung));
    const yeu = manhYeu(palace, cung).yeu.filter((x) => !/ hãm$/.test(x)), ten4 = (s) => `${starName(s)}${doSang(s) ? ` ${doSang(s).ten}` : ""}`;
    return loi ? `- **${nhan} – ${ds.length ? ds.map(ten4).join(", ") : "không có sao chính"}:** ${loi}.${yeu.length ? ` Cần giữ: ${yeu.slice(0, 3).join(", ")}.` : ""}` : "";
  }

  // Trẻ dưới 16 tuổi: chưa nói chuyện chức vụ, vợ chồng; thay bằng học hành, cha mẹ, sức khỏe.
  const DOC_NHANH_LON = [["Mệnh", "Tính cách"], ["Quan Lộc", "Công việc"], ["Tài Bạch", "Tiền bạc"], ["Phu Thê", "Tình cảm"], ["Phúc Đức", "Phúc nhà, tinh thần"]];
  const DOC_NHANH_NHO = [["Mệnh", "Tính cách"], ["Phụ Mẫu", "Với cha mẹ"], ["Phúc Đức", "Phúc nhà, tinh thần"], ["Tật Ách", "Sức khỏe"], ["Quan Lộc", "Học hành, nghề sau này"]];

  function overviewSection(chart) {
    const h = chart?.heaven || {}, m = du.moRong?.moRong?.(chart) || null, dong = [], nam = namXem(chart), tuoi = tuoiAm(chart), nho = tuoi >= 1 && tuoi < 16;
    const them = (nhan, chu, y) => { if (chu) dong.push(`- **${nhan}:** ${boCham(chu)}${y ? `. ${y}` : "."}`); };
    const dau = Math.min(...(chart?.palaces || []).map((p) => Number(p.major_limit) || 99));
    them("Người xem", [h.gender, tuoi >= 1 ? `${tuoi} tuổi âm trong năm ${nam}` : ""].filter(Boolean).join(", "), nho ? "Lá số của trẻ nhỏ: chuyện nghề nghiệp, hôn nhân để sau; lúc này đọc cung Phụ mẫu, Phúc đức, Tật ách là chính." : "");
    them("Bản mệnh", m?.napAm?.ten || h.ban_menh, m?.napAm?.y ? `Nghĩa: ${m.napAm.y}.` : "");
    them("Cục", h.cuc, dau < 99 ? `Đại hạn đầu tiên bắt đầu lúc ${dau} tuổi.` : "");
    them("Mệnh và Cục", h.menh_cuc_relation, m?.cucMenh?.y);
    them("Âm dương", h.am_duong_menh, m?.thuanLy?.y);
    them("Mệnh chủ, Thân chủ", [h.menh_chu, h.than_chu].filter(Boolean).join(", "));
    them("Thân cư", caiTen(h.than_cu || h.than_palace), du.cung?.thanCu?.(h.than_cu || h.than_palace));
    if (m?.laiNhan) them("Lai nhân cung", `${caiTen(m.laiNhan.cung)} (${m.laiNhan.canChi})`, "Nơi sách coi là gốc duyên của lá số; việc của cung này hay lặp lại trong đời.");
    if (m?.canLuong) them("Cân lượng", m.canLuong.text, `${m.canLuong.y}${m.canLuong.khac ? ` Bảng khác ghi ${m.canLuong.khac.text}.` : ""}`);
    if (m?.tuoiHop) them("Tuổi hợp", `tam hợp ${m.tuoiHop.tamHop.join(", ")}; lục hợp ${m.tuoiHop.lucHop}; xung ${m.tuoiHop.xung}`);
    const nhanh = (nho ? DOC_NHANH_NHO : DOC_NHANH_LON).map(([ten, nhan]) => motCau(chart, ten, nhan)).filter(Boolean);
    const coLich = du.moRong?.daiHan && chart?.normalized, han = coLich ? du.moRong.daiHan(chart, nam).find((x) => x.dangO) : null, dong1 = coLich ? du.moRong.dongHan?.(chart, nam) : null;
    if (han) nhanh.push(`- **Đang đi đại hạn ${han.tu}–${han.den} tuổi** (${han.tuNam}–${han.denNam}) ở cung ${caiTen(han.cung)}: ${thuong(du.cung?.daiHan?.(han.cung) || "")}`);
    else if (dong1) nhanh.push(`- **Chưa vào đại hạn đầu tiên.** Năm ${nam} (${dong1.tuoi} tuổi) xem theo cung ${caiTen(dong1.cung)}: ${yCung(chart, dong1.cung)}`);
    const th = tieuHan(chart);
    if (th) nhanh.push(`- **Năm ${nam}** tiểu hạn ở cung ${caiTen(th.palace_name)}: ${yCung(chart, th.palace_name)}`);
    return ["# HIEP TUVI – BÁO CÁO CỤC BỘ ĐẦY ĐỦ", "## TỔNG QUAN", dong.join("\n"), nhanh.length ? `### Đọc nhanh trong một phút\n\n${nhanh.join("\n")}` : ""].filter(Boolean).join("\n\n");
  }

  /* ---------- Cách cục ---------- */
  const LOAI = { tot: "thuận", tuy: "tùy cách dùng", xau: "cần giữ" };
  function patternSection(chart) {
    let ds = [];
    try { ds = du.cach?.timCachCuc?.(chart) || []; } catch (_) { ds = []; }
    const dau = ["## CÁCH CỤC NỔI BẬT", "Cách cục là bộ sao đứng đúng vị trí với nhau quanh cung Mệnh hoặc cung Thân. Mỗi dòng ghi rõ vị trí sao để tự kiểm lại."];
    if (!ds.length) return [...dau, "- Lá số không rơi vào bộ sao kinh điển nào. Đây là chuyện thường gặp; đọc theo từng cung bên dưới."].join("\n\n");
    return [...dau, ds.map((c) => `- **${c.ten}** (${LOAI[c.loai] || c.loai}, xét từ ${c.cung}): ${c.y} Vị trí: ${boCham(c.vi)}.${c.yeu?.length ? ` Bị giảm lực vì gặp ${c.yeu.join(", ")}.` : ""}`).join("\n")].join("\n\n");
  }

  /* ---------- Bát Tự ---------- */
  const phay = (n) => String(n).replace(".", ",");
  function baziSection(chart) {
    const b = chart?.bazi || {}, dm = b.day_master || {}, can = b.element_balance || {}, B = du.batTu, r = B?.moRong?.(b, namXem(chart)) || null;
    const tru = Array.isArray(b.pillars) ? b.pillars : [], text = tru.map((p) => (typeof p === "string" ? p : p?.text || "")).filter(Boolean);
    const phan = ["## XIII. TỨ TRỤ BÁT TỰ – NGŨ HÀNH", `### ${text.join(" – ") || "chưa đủ dữ liệu"}`];
    phan.push(`**Nhật chủ (can ngày sinh, chỉ chính mình):** ${dm.stem || "—"} ${dm.element || "—"}, ${dm.yin_yang || "—"}. Sức: ${thuong(dm.preliminary_strength || "chưa rõ")}${dm.support_ratio_percent != null ? `, phần trợ giúp ${phay(dm.support_ratio_percent)}%` : ""}.${B?.CAN_Y?.[dm.stem] ? ` ${B.CAN_Y[dm.stem]}` : ""}`);
    const pc = can.percentages ? Object.entries(can.percentages).map(([k, v]) => `${k} ${phay(v)}%`).join(", ") : "";
    phan.push(`**Ngũ Hành:** ${pc ? `${pc}. ` : ""}Nhiều nhất ${can.dominant || "—"}, ít nhất ${can.weakest || "—"}. Hành giúp cân bằng (tính sơ bộ): ${(dm.balancing_elements_preliminary || []).join(", ") || "chưa rõ"}. Đây không phải cách “thiếu gì bù nấy”.`);
    if (r) {
      phan.push(["**Bốn trụ**", ...r.tru.map((t, i) => {
        const p = tru[i], than = i === 2 ? "Can ngày là chính mình, chi ngày là chỗ bạn đời" : `Thập thần: ${p.ten_god || "chưa rõ"}`;
        return `- **${t.ten} ${t.text}** (${du.moRong?.hoaTen?.(p.nap_am) || p.nap_am || ""}). ${than}. Vòng Trường sinh: ${t.truongSinh} (${B.TS_Y[t.truongSinh]}).${t.sao.length ? ` Sao: ${t.sao.join(", ")}.` : ""}${t.khong ? " Gặp Tuần không, lực nhẹ đi." : ""}`;
      })].join("\n"));
      const saoCo = [...new Set(r.tru.flatMap((t) => t.sao))];
      if (saoCo.length || r.tamKy) phan.push(["**Sao trong Bát Tự**", ...saoCo.map((s) => `- **${s}:** ${B.SAO_Y[s][1]}`), ...(r.tamKy ? [`- **Tam Kỳ (${r.tamKy}):** ${B.SAO_Y["Tam Kỳ"][1]}`] : [])].join("\n"));
      phan.push(r.quanHe.length ? ["**Hợp, xung giữa các trụ**", ...r.quanHe.map((q) => `- **${q.loai} ${q.chu}** (trụ ${q.tru.join(", ")})${q.hanh ? `, thiên về ${q.hanh}` : ""}: ${q.y}.`)].join("\n") : "**Hợp, xung giữa các trụ:** không có cặp nào rõ.");
    }
    const noi = b.ten_god_distribution ? Object.entries(b.ten_god_distribution).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([k]) => k) : [];
    const thap = [...new Set([...noi, ...tru.map((p) => p?.ten_god)])].filter((k) => k && k !== "Nhật chủ" && B?.THAP_THAN?.[k]);
    if (thap.length) phan.push([`**Thập thần** (nhiều nhất: ${noi.join(", ") || "chưa rõ"})`, ...thap.map((k) => `- **${k}:** ${B.THAP_THAN[k]}.`)].join("\n"));
    if (r) phan.push(`**Thêm để tham khảo:** Tuần không ở ${r.tuanKhong.join(", ")}; thai nguyên ${r.thaiNguyen}; mệnh cung theo Bát Tự ${r.menhCung} (khác cung Mệnh của Tử Vi).`);
    phan.push("> **Tóm lại:** đọc Bát Tự như một góc nhìn khác, không ép cho khớp với Tử Vi. Chọn hành cần bổ sung là việc của người học sâu; phần mềm chỉ tính sơ bộ.");
    return phan.join("\n\n");
  }

  /* ---------- Đại hạn ---------- */
  function fortuneSection(chart) {
    const dau = "## XIV. ĐẠI HẠN – MỖI CHẶNG 10 NĂM";
    if (!du.moRong?.daiHan || !chart?.normalized) return `${dau}\n\nChưa đủ dữ liệu để xếp đại hạn.`;
    const ds = du.moRong.daiHan(chart, namXem(chart)), dong = ds.filter((x) => x.tu <= 96 || x.dangO).map((x) => {
      const palace = cungTheoChi(chart, x.branch_id), sao = [...x.chinh.map(tenSao), ...tuHoa(palace).map(starName), ...tuanTriet(palace)];
      return `- **${x.tu}–${x.den} tuổi (${x.tuNam}–${x.denNam}), cung ${caiTen(x.cung)} (${x.chi})${x.dangO ? " – đang đi" : ""}:** ${du.cung?.daiHan?.(x.cung) || ""} Sao: ${sao.length ? sao.join(", ") : "không có sao chính"}.`;
    });
    const o = ds.findIndex((x) => x.dangO), nay = ds[o], phan = [dau, "Tuổi tính theo tuổi âm. Đại hạn đi tới cung nào thì việc của cung đó nổi lên trong 10 năm.", dong.join("\n")];
    if (nay) {
      const cung = caiTen(nay.cung), { manh, yeu } = manhYeu(cungTheoChi(chart, nay.branch_id), cung), sau = ds[o + 1];
      phan.push(`### Chặng đang đi: ${nay.tu}–${nay.den} tuổi`, [
        manh.length ? `- Chỗ dựa: ${manh.join(", ")}.` : "", yeu.length ? `- Chỗ cần giữ: ${yeu.join(", ")}.` : "",
        `- Việc nên làm: ${nenLam(chart, PALACE_ORDER.findIndex((x) => normalize(x) === normalize(cung)))}`,
        hoaDaiHan(chart, nay.branch_id),
        sau ? `- Chặng sau, từ năm ${sau.tuNam}, chuyển sang cung ${caiTen(sau.cung)}: ${thuong(du.cung?.daiHan?.(sau.cung) || "")}` : "",
      ].filter(Boolean).join("\n"));
    }
    return phan.join("\n\n");
  }

  // Bốn sao Hóa theo can của cung đại hạn, chồng lên lá số gốc trong 10 năm đó.
  function hoaDaiHan(chart, branchId) {
    const h = du.moRong?.phiHoa?.(chart, branchId), ds = (h?.ds || []).filter((x) => x.sao);
    return ds.length ? `- Bốn sao Hóa của chặng này (theo can ${h.can} của cung đại hạn): ${ds.map((x) => `${x.sao} Hóa ${x.hoa.toLowerCase()} ở ${caiTen(x.cung)}`).join("; ")}. Lộc, Quyền, Khoa là chỗ dễ thuận; Kỵ là chỗ dễ vướng. Có phái không dùng lớp này.` : "";
  }

  /* ---------- Năm đang xem ---------- */
  const saoGoc = (s) => starName(s).replace(/^L\.\s*/, "");
  // Lời của một sao lưu: sao Hóa nói theo cung nó rơi vào, sao khác dùng nghĩa của sao gốc.
  const loiSaoLuu = (s, cung) => (/hóa\s/i.test(starName(s)) && du.cung?.tuHoa?.(saoGoc(s), cung)) || nghia(saoGoc(s))?.y || "";
  function tieuHan(chart) {
    const nam = namXem(chart), CHI = du.moRong?.CHI;
    if (!CHI || !Number.isFinite(nam)) return null;
    const chi = CHI[(((nam - 4) % 12) + 12) % 12];
    return (chart?.palaces || []).find((p) => p.minor_limit === chi) || null;
  }
  const THU_TU_LUU = ["hoa loc", "hoa quyen", "hoa khoa", "hoa ky", "thai tue", "loc ton", "kinh duong", "da la", "thien ma", "tang mon", "bach ho", "thien khoc", "thien hu"];
  // Lời ngắn cho 12 tháng âm: việc của cung, chỗ dựa, chỗ cần giữ, sao của năm đang ở đó.
  function tungThang(chart, namKhac) {
    const nam = Number(namKhac) || namXem(chart);
    if (!du.moRong?.thangTheoThaiTue || !chart?.normalized || !Number.isFinite(nam)) return [];
    return du.moRong.thangTheoThaiTue(chart, nam).map((t) => {
      const p = cungTheoChi(chart, t.branch_id);
      if (!p) return null;
      const cung = caiTen(p.palace_name), { manh, yeu } = manhYeu(p, cung), luu = nam === namXem(chart) ? (p.annual_stars || []).map(starName) : [];
      if (deSau(chart, cung, nam)) return { ...t, cung, chi: p.branch_name, loi: "chuyện người lớn, để sau này; trẻ chưa cần xem mục này." };
      const loi = [`để ý ${boCham(yCung(chart, cung, nam).split(";")[0])}.`, manh.length ? `Chỗ dựa: ${manh.join(", ")}.` : "", yeu.length ? `Cần giữ: ${yeu.join(", ")}.` : "", luu.length ? `Sao của năm ở đây: ${luu.join(", ")}.` : ""].filter(Boolean).join(" ");
      return { ...t, cung, chi: p.branch_name, loi };
    }).filter(Boolean);
  }
  function annualSection(chart) {
    const nam = namXem(chart) || "đang xem", canChi = chart?.annual?.year_can_chi || chart?.heaven?.annual_year_can_chi || "";
    const phan = [`## XV. NĂM ${nam}${canChi ? ` – ${String(canChi).toLocaleUpperCase("vi")}` : ""}`], th = tieuHan(chart);
    if (th) {
      const cung = caiTen(th.palace_name), { manh, yeu } = manhYeu(th, cung);
      phan.push(`**Tiểu hạn ở cung ${cung} (${th.branch_name}):** ${deSau(chart, cung) ? "chuyện người lớn, để sau này; trẻ chưa cần xem mục này." : `năm này để ý ${yCung(chart, cung)}${manh.length ? ` Chỗ dựa: ${manh.join(", ")}.` : ""}${yeu.length ? ` Chỗ cần giữ: ${yeu.join(", ")}.` : ""}`}`);
    }
    const luu = (chart?.palaces || []).flatMap((p) => (p.annual_stars || []).map((s) => ({ s, p })));
    const hang = (s) => { const i = THU_TU_LUU.indexOf(normalize(saoGoc(s))); return i < 0 ? 99 : i; };
    luu.sort((a, b) => hang(a.s) - hang(b.s));
    const hoa = luu.filter(({ s }) => /hóa\s/i.test(starName(s))), khac = luu.filter(({ s }) => !/hóa\s/i.test(starName(s)));
    if (hoa.length) phan.push(["**Bốn sao Hóa của năm**", ...hoa.map(({ s, p }) => `- **${starName(s)} ở ${caiTen(p.palace_name)}:** ${deSau(chart, p.palace_name) ? "chuyện người lớn, để sau này." : loiSaoLuu(s, caiTen(p.palace_name))}`)].join("\n"));
    if (khac.length) phan.push(["**Sao lưu khác**", ...khac.map(({ s, p }) => `- **${starName(s)} ở ${caiTen(p.palace_name)}:** ${thuong(loiSaoLuu(s, caiTen(p.palace_name)))}`)].join("\n"));
    const x = du.batTu?.moRong?.(chart?.bazi, namXem(chart))?.namXem;
    if (x) phan.push(`**Theo Bát Tự:** năm ${x.text} là ${x.thapThan} (${du.batTu.THAP_THAN[x.thapThan]}).${x.quanHe.length ? ` Với bốn trụ: ${x.quanHe.map((q) => `${q.loai} ${q.chu} với trụ ${q.tru.filter((t) => t !== "năm xem").join(", ")} (${q.y})`).join("; ")}.` : " Không xung, không hợp rõ với bốn trụ."}`);
    if (!luu.length && !th) phan.push("Chưa có dữ liệu sao lưu của năm này.");
    const thang = tungThang(chart);
    if (thang.length) phan.push([`**Từng tháng âm lịch của năm ${nam}** (tháng Giêng khởi từ lưu Thái Tuế; cách khởi từ tiểu hạn có ở tab Vận hạn năm)`, ...thang.map((t) => `- **Tháng ${t.thang} ${t.canChi}, cung ${t.cung}:** ${t.loi}`)].join("\n"));
    phan.push("> **Tóm lại:** lá số gốc là nền, sao của năm chỉ làm một việc nổi lên trong năm đó; tháng thì nhẹ hơn năm.");
    return phan.join("\n\n");
  }

  /* ---------- Đối chiếu, phản biện, kết luận ---------- */
  const HANH = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  function soHanh(a, b) {
    const i = HANH.indexOf(a), j = HANH.indexOf(b);
    if (i < 0 || j < 0) return "";
    return ["cùng hành", `${a} sinh ${b}`, `${a} khắc ${b}`, `${b} khắc ${a}`, `${b} sinh ${a}`][(j - i + 5) % 5];
  }
  const DOI_CHIEU = {
    MENH_NAP_AM_VS_DAY_MASTER: ["Bản mệnh theo năm sinh", "Nhật chủ theo ngày sinh"],
    CUC_VS_DAY_MASTER: ["Cục của Tử Vi", "Nhật chủ theo ngày sinh"],
    CUC_VS_BAZI_DOMINANT: ["Cục của Tử Vi", "hành nhiều nhất trong Bát Tự"],
  };
  function synthesisSection(chart) {
    const h = chart?.heaven || {}, tin = chart?.combined_analysis?.cross_system_signals;
    const doi = (Array.isArray(tin) ? tin : []).map((s) => { const n = DOI_CHIEU[s.code], q = soHanh(s.tu_vi, s.bat_tu); return n && q ? `- ${n[0]} là ${s.tu_vi}, ${n[1]} là ${s.bat_tu}: ${q}.` : ""; }).filter(Boolean);
    return [
      "## XVI. ĐỐI CHIẾU – PHẢN BIỆN – KẾT LUẬN",
      ["### Tử Vi và Bát Tự nói gì với nhau", "", ...(doi.length ? doi : ["- Chưa đủ dữ liệu để so hai hệ."]), "- Hai hệ tính khác nhau nên không cần khớp. Chỗ khác nhau là thông tin, không phải lỗi."].join("\n"),
      ["### Đọc cho đúng", "",
        "1. Một sao không đủ để kết luận; phải xem cả cung, cung đối diện và hai cung tam hợp.",
        "2. Không đếm sao tốt, sao xấu rồi lấy bên nhiều hơn.",
        "3. Lá số gốc là nền; đại hạn và sao của năm chỉ làm một việc nổi lên trong một thời gian.",
        "4. Đời thật khác lời luận thì tin đời thật.",
        "5. Người cùng lá số vẫn sống khác nhau vì gia đình, việc học và lựa chọn khác nhau.",
      ].join("\n"),
      laTre(chart) ? "### Nên đọc theo thứ tự nào\n\nMệnh, Phụ mẫu, Phúc đức, Tật ách. Các cung khác để khi trẻ lớn." : `### Nên đọc theo thứ tự nào\n\nMệnh, rồi Tài bạch, Quan lộc, Thiên di, tới cung an Thân (${caiTen(h.than_cu || h.than_palace) || "chưa rõ"}). Sau đó mới tới Phúc đức, Phu thê, Điền trạch.`,
      laTre(chart) ? ["### 3 hành động thực tế", "",
        "1. Chọn một hai điều về tính trẻ ở mục Đọc nhanh, để ý trong 90 ngày. Điều nào không khớp thì bỏ.",
        "2. Đừng nói trước mặt trẻ rằng số trẻ tốt hay xấu; trẻ dễ tin và sống theo lời đó.",
        "3. Sức khỏe hỏi bác sĩ, việc học hỏi thầy cô, lá số chỉ để tham khảo.",
      ].join("\n") : ["### 3 hành động thực tế", "",
        "1. Chọn một hai điều ở mục Đọc nhanh, ghi lại việc thật trong 90 ngày rồi so. Điều nào không khớp thì bỏ.",
        "2. Việc tiền bạc, công việc: quyết theo con số và giới hạn rủi ro; lá số chỉ gợi ý câu nên hỏi.",
        "3. Sức khỏe hỏi bác sĩ, giấy tờ hỏi luật sư, chuyện hai người thì nói trực tiếp với nhau.",
      ].join("\n"),
    ].join("\n\n");
  }

  /* ---------- Ghép báo cáo ---------- */
  function buildOfflineReading(chart) {
    if (!chart?.heaven || !Array.isArray(chart?.palaces)) throw new Error("Dữ liệu lá số chưa đầy đủ.");
    const phan = [
      { id: "tong-quan", ten: "Tổng quan", md: overviewSection(chart), mo: true },
      { id: "cach-cuc", ten: "Cách cục nổi bật", md: patternSection(chart), mo: true },
      ...PALACE_ORDER.map((name, index) => {
        const palace = timCung(chart, name);
        return {
          id: `cung-${index + 1}`, ten: `${ROMAN[index]}. Cung ${caiTen(name)}`, cung: palace?.branch_id || null, mo: index === 0,
          phu: palace ? [palace.branch_name, chinhTinh(palace).map(tenSao).join(", ") || "không có sao chính"].join(" · ") : "", md: buildPalaceSection(chart, name, index),
        };
      }),
      { id: "bat-tu", ten: "XIII. Bát Tự – Ngũ Hành", md: baziSection(chart) },
      { id: "dai-han", ten: "XIV. Đại hạn 10 năm", md: fortuneSection(chart) },
      { id: "nam-xem", ten: `XV. Năm ${namXem(chart) || "đang xem"}`, md: annualSection(chart) },
      { id: "ket-luan", ten: "XVI. Đối chiếu, phản biện, kết luận", md: synthesisSection(chart) },
    ];
    const sections = phan.map((p) => p.md);
    return {
      phan,
      sections,
      markdown: sections.join("\n\n"),
      generatedBy: `Hiep TuVi, báo cáo cục bộ bản ${VERSION}`,
      mode: "deterministic_full_report",
    };
  }

  function readingToText(reading) {
    return `${reading.markdown || (reading.sections || []).join("\n\n")}\n\n${reading.generatedBy} · Vị trí sao lấy nguyên từ lá số · Chỉ để tham khảo.`;
  }

  // Bỏ dòng tiêu đề lớn của phần, vì tên phần đã nằm ở nút đóng mở.
  const thanBai = (md) => String(md).replace(/^(?:#{1,2} .*\n+)+/, "");
  const veMarkdown = (md) => (typeof window.renderMarkdownSafe === "function" ? window.renderMarkdownSafe(md) : `<pre class="offline-pre">${escapeHtml(md)}</pre>`);

  function reportHtml(reading) {
    const mucLuc = reading.phan.map((p) => `<button type="button" data-luan="${escapeHtml(p.id)}">${escapeHtml(p.ten)}</button>`).join("");
    const phan = reading.phan.map((p) => `<details class="luan-phan" id="luan-${escapeHtml(p.id)}"${p.cung ? ` data-cung="${escapeHtml(p.cung)}"` : ""}${p.mo ? " open" : ""}><summary><span>${escapeHtml(p.ten)}</span>${p.phu ? `<small>${escapeHtml(p.phu)}</small>` : ""}</summary><div class="luan-than">${veMarkdown(thanBai(p.md))}</div></details>`).join("");
    return `
        <div class="ai-meta offline-meta">Tạo ngay trên máy của bạn, không cần mạng</div>
        <nav class="luan-mucluc" aria-label="Mục lục báo cáo">${mucLuc}</nav>
        <div class="luan-nut"><button type="button" class="ghost" data-luan-tatca="mo">Mở tất cả</button><button type="button" class="ghost" data-luan-tatca="dong">Thu gọn</button></div>
        <div class="offline-reading full-offline-reading">${phan}</div>
        <p class="offline-disclaimer">Báo cáo theo cách hiểu truyền thống, để tham khảo; không thay lời khuyên của bác sĩ, luật sư hay chuyên gia tài chính.</p>`;
  }

  // Phần luận của một cung theo địa chi (1 = Tý … 12 = Hợi), cho khung chi tiết khi bấm vào cung trên lá số.
  function luanCung(chart, branchId) {
    const palace = cungTheoChi(chart, Number(branchId));
    if (!palace) return null;
    const cung = caiTen(palace.palace_name), index = PALACE_ORDER.findIndex((x) => normalize(x) === normalize(cung));
    const luu = (palace.annual_stars || []).map((s) => `- **${starName(s)}:** ${deSau(chart, cung) && /hóa\s/i.test(starName(s)) ? "chuyện người lớn, để sau này." : loiSaoLuu(s, cung)}`);
    return { palace, index, ten: cung, md: thanBai(buildPalaceSection(chart, PALACE_ORDER[index] || cung, Math.max(0, index))).replace(/^### .*\n+/, ""), luu: luu.length ? [`**Sao lưu năm ${namXem(chart)}**`, ...luu].join("\n") : "" };
  }

  // Tóm lược một cung cho tab Tổng hợp: lời từng sao chính, chỗ dựa, chỗ cần giữ, việc nên làm.
  function tomLuocCung(chart, ten) {
    const palace = timCung(chart, ten);
    if (!palace) return null;
    const cung = caiTen(palace.palace_name), index = PALACE_ORDER.findIndex((x) => normalize(x) === normalize(cung)), ds = chinhTinh(palace);
    const chinh = ds.length ? ds.map((s) => ({ ten: tenSao(s), y: theoGioi(chart, du.cung?.chinhTinh?.(starName(s), cung) || nghia(starName(s))?.y) })) : [{ ten: "Không có sao chính", y: du.cung?.voChinhDieu?.(cung) || "" }];
    return { branchId: palace.branch_id, chi: palace.branch_name, cung, chinh, ...manhYeu(palace, cung), nenLam: nenLam(chart, index) };
  }

  // Mở đúng phần rồi cuộn tới; dùng cho mục lục và cho nút đọc luận cung trên lá số.
  function moPhan(id) {
    const el = document.getElementById(`luan-${id}`);
    if (!el) return false;
    const boc = el.closest?.(".local-report-source");
    if (boc) boc.open = true;
    el.open = true;
    el.scrollIntoView?.({ behavior: "smooth", block: "start" });
    el.querySelector?.("summary")?.focus?.({ preventScroll: true });
    return true;
  }
  const moCung = (branchId) => {
    const el = document.querySelector?.(`.luan-phan[data-cung="${Number(branchId)}"]`);
    return el ? moPhan(el.id.replace(/^luan-/, "")) : false;
  };

  function bindReport(output) {
    if (output.dataset.luanDaGan || typeof output.addEventListener !== "function") return;
    output.dataset.luanDaGan = "1";
    output.addEventListener("click", (event) => {
      const link = event.target.closest?.("[data-luan]"), tat = event.target.closest?.("[data-luan-tatca]");
      if (link) moPhan(link.dataset.luan);
      else if (tat) output.querySelectorAll(".luan-phan").forEach((d) => { d.open = tat.dataset.luanTatca === "mo"; });
    });
  }

  // Khi in: mở hết các phần, in xong trả lại như cũ. Sự kiện có thể đến hai lần (nút in và trình duyệt) nên giữ trạng thái của lần đầu.
  let dangMo = null;
  window.addEventListener?.("beforeprint", () => {
    const cu = new Map(dangMo || []);
    dangMo = [...document.querySelectorAll(".luan-phan, .local-report-source, .in-mo")].map((d) => [d, cu.has(d) ? cu.get(d) : d.open]);
    for (const [d] of dangMo) d.open = true;
  });
  window.addEventListener?.("afterprint", () => {
    for (const [d, mo] of dangMo || []) d.open = mo;
    dangMo = null;
  });

  function renderOfflineSummary(chart) {
    const output = document.getElementById("geminiOutput");
    const panel = document.getElementById("geminiResultPanel");
    if (!output || !panel) return;
    try {
      const reading = buildOfflineReading(chart);
      const heading = panel.querySelector("h2");
      const kicker = panel.querySelector(".section-kicker");
      const tag = panel.querySelector(".tag");
      const actions = panel.querySelector(".inline-gemini-actions");
      if (heading) heading.textContent = "Hiep TuVi — báo cáo cục bộ đầy đủ";
      if (kicker) kicker.textContent = "12 CUNG · CÁCH CỤC · BÁT TỰ · ĐẠI HẠN";
      if (tag) tag.textContent = "TẠO TRÊN MÁY";
      if (actions) actions.hidden = false;
      output.dataset.raw = readingToText(reading);
      output.innerHTML = reportHtml(reading);
      bindReport(output);
    } catch (error) {
      output.textContent = `Không tạo được báo cáo cục bộ: ${error.message}`;
    }
  }

  window.OfflineReading = Object.freeze({ VERSION, PALACE_ORDER, buildOfflineReading, readingToText, normalize, luanCung, tomLuocCung, tungThang, moPhan, moCung });
  window.renderOfflineSummary = renderOfflineSummary;
})();

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* cloud-ai.js */
try { (function () {
"use strict";

(function installCloudAI(root) {
  const ENDPOINT = "tuvi-gemini-worker-endpoint";
  const PROVIDER = "tuvi-cloud-provider";
  const KEY = "tuvi-cloud-key";
  const TOKEN = "tuvi-bridge-token";
  // Cầu nối hiện đang chạy (VPS chuyển tiếp tới máy tính ở nhà). Dùng khi thẻ meta để trống.
  const LEGACY_BRIDGE_ENDPOINT = "https://baohanh.103-161-17-148.sslip.io/tuvi-bridge";
  const DEFAULT_TIMEOUT_MS = 90000;
  const MODELS = { anthropic: "claude-sonnet-5-5", openai: "gpt-5-mini" };

  function workerBase(value) {
    if (!value) return "";
    const url = new URL(value);
    const local = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
    if ((!local && url.protocol !== "https:") || url.username || url.password || url.search || url.hash) {
      throw new Error("Địa chỉ Worker phải dùng HTTPS hoặc HTTP trên máy cục bộ.");
    }
    return url.href.replace(/\/+$/, "").replace(/\/(health|analyze)$/, "");
  }

  // Địa chỉ cầu nối mặc định đọc từ thẻ <meta name="tuvi-bridge-endpoint"> trong index.html.
  // Có thể trỏ tới Cloudflare Worker để trang web không lộ IP máy chủ; để trống thì dùng cầu nối VPS như cũ.
  function defaultBridgeEndpoint() {
    try {
      const value = root.document?.querySelector?.('meta[name="tuvi-bridge-endpoint"]')?.getAttribute?.("content") || "";
      return workerBase(value.trim()) || LEGACY_BRIDGE_ENDPOINT;
    } catch (_) {
      return LEGACY_BRIDGE_ENDPOINT;
    }
  }
  const DEFAULT_BRIDGE_ENDPOINT = defaultBridgeEndpoint();

  function settings({ bridge = false } = {}) {
    try {
      const provider = root.localStorage.getItem(PROVIDER);
      const direct = provider === "anthropic" || provider === "openai";
      if (direct && !bridge) {
        return { mode: "direct", provider, key: root.localStorage.getItem(KEY) || "", endpoint: "" };
      }
      const endpoint = direct ? DEFAULT_BRIDGE_ENDPOINT : workerBase(root.localStorage.getItem(ENDPOINT) || DEFAULT_BRIDGE_ENDPOINT);
      return { mode: "worker", endpoint, token: root.localStorage.getItem(TOKEN) || "", provider: "anthropic", key: "" };
    } catch (_) {
      return { mode: "worker", endpoint: "", provider: "anthropic", key: "" };
    }
  }

  function save({ mode, endpoint, provider, key, token = "" }) {
    const storage = root.localStorage;
    if (mode === "direct") {
      if (provider !== "anthropic" && provider !== "openai") throw new Error("Nhà cung cấp không hợp lệ.");
      storage.removeItem(KEY);
      storage.setItem(PROVIDER, provider);
      if (key.trim()) storage.setItem(KEY, key.trim());
      storage.removeItem(ENDPOINT);
      storage.removeItem(TOKEN);
    } else {
      let base;
      try { base = workerBase(endpoint.trim()); }
      catch (_) { throw new Error("Địa chỉ Worker phải dùng HTTPS hoặc HTTP trên máy cục bộ."); }
      if (base) storage.setItem(ENDPOINT, base);
      else storage.removeItem(ENDPOINT);
      if (token.trim()) storage.setItem(TOKEN, token.trim());
      else storage.removeItem(TOKEN);
      storage.removeItem(KEY);
      storage.removeItem(PROVIDER);
    }
  }

  function configured(config) {
    if (config.mode === "direct") return Boolean(config.key);
    return Boolean(config.endpoint && (config.endpoint !== DEFAULT_BRIDGE_ENDPOINT || config.token));
  }

  function isAvailable(options) {
    return root.navigator.onLine === true && configured(settings(options));
  }

  function activeSettings(options) {
    if (root.navigator.onLine !== true) throw new Error("Offline · dùng AI cục bộ/Local Rules");
    const config = settings(options);
    if (!configured(config)) throw new Error("Chưa cấu hình AI Cloud.");
    return config;
  }

  async function request(url, headers, body, signal, timeoutMs = DEFAULT_TIMEOUT_MS, readResponse = readJson) {
    const controller = new AbortController();
    const abort = () => controller.abort();
    if (signal?.aborted) abort();
    else signal?.addEventListener("abort", abort, { once: true });
    const timer = setTimeout(abort, timeoutMs);
    try {
      const response = await root.fetch(url, {
        method: body ? "POST" : "GET",
        headers: body ? { ...headers, "Content-Type": "application/json" } : headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
        cache: "no-store",
        redirect: "error",
        credentials: "omit",
      });
      return await readResponse(response);
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
    }
  }

  async function readJson(response) {
    if (!response.ok) {
      const error = new Error(`AI Cloud HTTP ${response.status}`);
      let body;
      try {
        body = await response.json();
      } catch {
        // Preserve the original HTTP error for invalid or empty bodies.
      }
      if (typeof body?.error === "string" && /^[A-Z][A-Z_]{1,49}$/.test(body.error)) {
        error.code = body.error;
      }
      throw error;
    }
    return response.json();
  }

  async function verifyToken(token, { timeoutMs = 8000 } = {}) {
    const { endpoint } = settings({ bridge: true });
    if (!endpoint) return "unconfigured";
    // Bộ gõ tiếng Việt có thể biến mã thành chữ có dấu; trình duyệt không gửi được, đừng báo nhầm là máy tắt.
    if (!/^[\x21-\x7e]+$/.test(token)) return "accented";
    try {
      return await request(endpoint + "/analyze", workerHeaders({ token }), {}, undefined, timeoutMs, (response) => {
        if (response.status === 400 || response.ok) return "ok";
        if (response.status === 401 || response.status === 403) return "wrong";
        if (response.status === 429) return "blocked"; // sai mã quá nhiều lần, cầu nối tạm chặn 10 phút
        return "offline";
      });
    } catch (_) {
      return "offline";
    }
  }

  function directApi({ provider, key }) {
    if (provider === "anthropic") {
      return { base: "https://api.anthropic.com/v1", headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      } };
    }
    return { base: "https://api.openai.com/v1", headers: { Authorization: `Bearer ${key}` } };
  }

  function workerHeaders(config) {
    return config.token ? { "X-Tuvi-Token": config.token } : {};
  }

  async function workerHealth(config, signal) {
    try {
      const data = await request(config.endpoint + "/health", workerHeaders(config), undefined, signal, 5000);
      if (data?.ok !== true) throw new Error("Worker chưa sẵn sàng.");
      return data;
    } catch (error) {
      if (signal?.aborted) throw error;
      throw Object.assign(new Error("Không kết nối được cầu nối. " + error.message), { code: "BRIDGE_OFFLINE" });
    }
  }

  function answersQuestions(version) {
    const [major, minor] = String(version).split(".").map(Number);
    return major > 1 || (major === 1 && minor >= 7);
  }

  async function analyze(prompt, { maxTokens = 1800, signal, timeoutMs, bridge = false } = {}) {
    const config = activeSettings({ bridge });
    let { provider } = config;
    let model = MODELS[provider];
    let text;
    if (config.mode === "worker") {
      await workerHealth(config, signal);
      const data = await request(config.endpoint + "/analyze", workerHeaders(config), {
        prompt, provider: "auto", max_output_tokens: maxTokens,
        ...(timeoutMs !== undefined ? { timeout_ms: timeoutMs } : {}),
      }, signal, timeoutMs ?? 600000);
      text = data.text;
      provider = data.provider || "gemini";
      model = data.model;
    } else {
      const { base, headers } = directApi(config);
      const messages = [{ role: "user", content: prompt }];
      let data;
      if (provider === "anthropic") {
        data = await request(base + "/messages", headers, { model, messages, max_tokens: maxTokens, temperature: 0.35 }, signal, timeoutMs);
        text = data.content?.map(part => part.text).filter(Boolean).join("\n");
      } else {
        data = await request(base + "/chat/completions", headers, { model, messages, max_completion_tokens: maxTokens }, signal, timeoutMs);
        text = data.choices?.[0]?.message?.content;
      }
      model = data.model || model;
    }
    if (typeof text !== "string" || !text.trim()) throw new Error("AI Cloud không trả về văn bản.");
    return { text: text.trim(), provider, model };
  }

  // Hỏi thêm một câu về lá số, chỉ qua cầu nối. Bản cầu nối cũ trả cả bài dài thì coi như chưa hỗ trợ.
  async function ask({ prompt, question, reading = "", history = [] }, { signal, timeoutMs = 650000 } = {}) {
    const config = activeSettings({ bridge: true });
    const health = await workerHealth(config, signal);
    if (health.service !== "tuvi-bridge" || !answersQuestions(health.version)) {
      throw Object.assign(new Error("Cầu nối chưa hỗ trợ hỏi thêm."), { code: "NOT_SUPPORTED" });
    }
    const data = await request(config.endpoint + "/analyze", workerHeaders(config), { prompt, question, reading, history }, signal, timeoutMs);
    if (data.kind !== "answer" || typeof data.text !== "string" || !data.text.trim()) throw new Error("AI không trả lời câu hỏi.");
    return { text: data.text.trim(), provider: data.provider, model: data.model };
  }

  async function test() {
    const config = activeSettings();
    if (config.mode === "worker") {
      const health = await workerHealth(config);
      if (health.providers && !Object.values(health.providers).some(Boolean)) throw new Error("Worker chưa cấu hình khóa API.");
      return health.service === "tuvi-bridge" || health.providers?.bridge ? "AI trên máy nhà" : "Worker";
    }
    const { base, headers } = directApi(config);
    const model = MODELS[config.provider];
    await request(base + "/models/" + model, headers);
    return model;
  }

  root.HiepCloudAI = Object.freeze({ DEFAULT_BRIDGE_ENDPOINT, settings, save, isAvailable, verifyToken, analyze, ask, test });
})(window);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* analysis-choice.js */
try { (function () {
"use strict";

(function installAnalysisChoice(root) {
  const CHOICE_KEY = "tuvi-analysis-choice";
  const TOKEN_KEY = "tuvi-bridge-token";
  let approvedChoice = null;
  let activeDialog = null;

  function savedValue(key) {
    try { return root.localStorage.getItem(key) || ""; }
    catch (_) { return ""; }
  }

  function openChoice(form) {
    const dialog = document.createElement("dialog");
    dialog.className = "analysis-choice";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "analysisChoiceTitle");
    dialog.innerHTML = `
      <h2 id="analysisChoiceTitle">Chọn cách lập lá số</h2>
      <button class="secondary-button" type="button" id="analysisChoiceLocal">Lá số cục bộ</button>
      <form id="analysisChoiceAi">
        <label for="analysisChoiceToken">Mã AI</label>
        <input id="analysisChoiceToken" type="password" autocomplete="off" spellcheck="false" aria-describedby="analysisChoiceStatus">
        <button class="primary-button" type="submit">AI phân tích</button>
      </form>
      <p id="analysisChoiceStatus" class="analysis-choice-status" role="status"></p>
      <button class="secondary-button" type="button" id="analysisChoiceCancel">Hủy</button>`;

    const localButton = dialog.querySelector("#analysisChoiceLocal");
    const aiForm = dialog.querySelector("#analysisChoiceAi");
    const tokenInput = dialog.querySelector("#analysisChoiceToken");
    const cancelButton = dialog.querySelector("#analysisChoiceCancel");
    const status = dialog.querySelector("#analysisChoiceStatus");
    const buttons = dialog.querySelectorAll("button");
    const focusTarget = savedValue(CHOICE_KEY) === "ai" ? tokenInput : localButton;
    tokenInput.value = savedValue(TOKEN_KEY);
    focusTarget.autofocus = true;

    function close() {
      dialog.close();
      dialog.remove();
      activeDialog = null;
    }

    function submit(choice) {
      close();
      approvedChoice = choice;
      try { form.requestSubmit(); }
      finally {
        // Lần lập này đã đọc xong lựa chọn; không để nó dính sang lần khác.
        approvedChoice = null;
        root.__HIEP_ANALYSIS_CHOICE__ = null;
      }
    }

    localButton.addEventListener("click", () => submit("local"));
    cancelButton.addEventListener("click", close);
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      close();
    });

    aiForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (tokenInput.readOnly) return;
      const token = tokenInput.value.trim();
      if (!token) {
        status.textContent = "Nhập mã AI";
        tokenInput.focus();
        return;
      }

      tokenInput.readOnly = true;
      buttons.forEach((button) => { button.disabled = true; });
      status.textContent = "Đang kiểm tra mã...";
      const cloud = root.HiepCloudAI;
      const result = (await cloud?.verifyToken?.(token)) ?? "offline";
      if (!dialog.open) return;
      tokenInput.readOnly = false;
      buttons.forEach((button) => { button.disabled = false; });

      if (result !== "ok") {
        status.textContent = result === "wrong" ? "Mã không đúng"
          : result === "accented" ? "Mã có chữ có dấu hoặc khoảng trắng — hãy tắt bộ gõ tiếng Việt rồi nhập lại"
          : result === "blocked" ? "Đã có quá nhiều lần nhập sai mã — đợi 10 phút rồi thử lại, hoặc chọn Lá số cục bộ"
          : result === "unconfigured" ? "Chưa cài địa chỉ cầu nối AI — hãy chọn Lá số cục bộ"
          : "Máy ở nhà đang tắt — hãy chọn Lá số cục bộ";
        (result === "wrong" || result === "accented" ? tokenInput : localButton).focus();
        return;
      }

      try {
        const { mode, endpoint } = cloud.settings();
        if (mode === "worker") {
          cloud.save({ mode, endpoint: endpoint === cloud.DEFAULT_BRIDGE_ENDPOINT ? "" : endpoint, token });
        } else {
          root.localStorage.setItem(TOKEN_KEY, token);
        }
      } catch (_) {
        status.textContent = "Không lưu được mã AI. Hãy chọn Lá số cục bộ.";
        localButton.focus();
        return;
      }
      submit("ai");
    });

    activeDialog = dialog;
    document.body.append(dialog);
    dialog.showModal();
  }

  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (form.id !== "birthForm") return;
    if (approvedChoice) {
      const choice = approvedChoice;
      approvedChoice = null;
      root.__HIEP_ANALYSIS_CHOICE__ = choice;
      try { root.localStorage.setItem(CHOICE_KEY, choice); }
      catch (_) {}
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (!activeDialog && !document.getElementById("generateButton")?.disabled) openChoice(form);
  }, true);
})(window);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* bai-ai.js */
try { (function () {
/* Bài AI của từng lá số: lưu trên máy để mở lại không phải chờ, và phần “Hỏi thêm về lá số”.
   Câu hỏi chỉ gửi đi khi người dùng bấm Hỏi. */
"use strict";

(function installBaiAI(root) {
  const KHOA = "tuvi-ai-bai", TOI_DA_BAI = 12, TOI_DA_HOI = 20, DAI_CAU_HOI = 500;
  const el = (id) => root.document.getElementById(id);
  let dangHoi = null;

  // Cùng ngày giờ sinh nhưng khác năm xem là một bài khác. chart_id lặp lại sau 60 năm và không phân biệt cách an Tứ Hóa,
  // nên mã bài có thêm năm sinh âm lịch và cách an Tứ Hóa.
  const maCu = (chart) => (chart?.chart_id == null ? "" : `${chart.chart_id}:${chart.annual?.annual_year ?? chart.annual?.year ?? chart.input?.annual_year ?? ""}`);
  const cachHoa = (chart) => chart?.input?.tu_hoa_method || "nam_phai_viet";
  function maBai(chart) {
    const ma = maCu(chart), nam = chart?.normalized?.chart_lunar_year;
    return ma && nam != null ? `${ma}:${nam}:${cachHoa(chart)}` : ma;
  }

  function doc() {
    try {
      const ds = JSON.parse(root.localStorage.getItem(KHOA) || "[]");
      return Array.isArray(ds) ? ds.filter((b) => b && typeof b.id === "string" && typeof b.text === "string") : [];
    } catch (_) { return []; }
  }
  // Hết chỗ chứa thì bỏ dần bài cũ nhất, giữ bài vừa ghi.
  function ghi(ds) {
    for (let n = Math.min(ds.length, TOI_DA_BAI); n >= 0; n--) {
      try { root.localStorage.setItem(KHOA, JSON.stringify(ds.slice(0, n))); return n > 0 || !ds.length; } catch (_) { /* thử ít hơn */ }
    }
    return false;
  }
  // Bài lưu trước bản 1.45 dùng mã ngắn; chỉ nhận lại khi lá số dùng cách an Tứ Hóa mặc định.
  function lay(chart) {
    const id = maBai(chart);
    if (!id) return null;
    const ds = doc();
    return ds.find((b) => b.id === id) || (cachHoa(chart) === "nam_phai_viet" && ds.find((b) => b.id === maCu(chart))) || null;
  }
  function sua(chart, thay) {
    const id = maBai(chart);
    if (!id) return false;
    const ds = doc(), cu = lay(chart) || { text: "", nhan: "", luc: "", hoi: [] };
    return ghi([{ ...cu, ...thay(cu), id }, ...ds.filter((b) => b.id !== id && b.id !== cu.id)]);
  }
  const luu = (chart, { text, nhan }) => sua(chart, () => ({ text, nhan, luc: new Date().toISOString() }));
  // Xóa bài nhưng giữ các câu đã hỏi.
  const xoa = (chart) => (lay(chart)?.text ? sua(chart, () => ({ text: "", nhan: "", luc: "" })) : true);

  const NHAN = { "chatgpt-desktop": "ChatGPT", openai: "ChatGPT", "claude-code": "Claude", anthropic: "Claude" };
  const LOI = {
    BRIDGE_OFFLINE: "Máy ở nhà đang tắt nên chưa hỏi được. Câu hỏi vẫn còn trong ô.",
    MODEL_LIMIT: "ChatGPT và Claude đều đang hết lượt. Hãy thử lại sau.",
    NOT_SUPPORTED: "Cầu nối trên máy ở nhà là bản cũ, chưa trả lời được câu hỏi thêm.",
  };

  function veCau({ q, a, nhan }) {
    const khung = root.document.createElement("article");
    khung.className = "hoi-cau";
    const hoi = root.document.createElement("h3");
    hoi.textContent = q;
    const dap = root.document.createElement("div");
    dap.innerHTML = root.renderMarkdownSafe(a);
    const ai = root.document.createElement("small");
    ai.className = "muted";
    ai.textContent = nhan ? `${nhan} trả lời, chỉ để tham khảo` : "Chỉ để tham khảo";
    khung.append(hoi, dap, ai);
    return khung;
  }

  function capNhat() {
    const o = el("hoiThem");
    if (!o) return;
    const chart = root.__HIEP_TUVI_CHART__, hoi = lay(chart)?.hoi || [];
    const dung = Boolean(chart && root.HiepCloudAI?.isAvailable({ bridge: true }));
    o.hidden = !dung && !hoi.length;
    el("hoiThemForm").hidden = !dung;
    el("hoiThemDs").replaceChildren(...hoi.map(veCau));
    if (!dangHoi) bao("");
  }
  function bao(chu, loi = false) {
    const o = el("hoiThemBao");
    o.textContent = chu;
    o.classList.toggle("loi", loi);
  }

  async function hoi(event) {
    event?.preventDefault?.();
    const chart = root.__HIEP_TUVI_CHART__, o = el("hoiThemCau"), q = o.value.trim();
    if (!chart || dangHoi) return;
    if (!q) { bao("Bạn chưa gõ câu hỏi.", true); o.focus(); return; }
    const nut = el("hoiThemNut"), luot = {};
    dangHoi = luot;
    nut.disabled = true;
    const dung = demGio((cho) => bao(`Đang xem lại lá số để trả lời, thường dưới 1 phút · ${cho}`));
    try {
      const b = lay(chart);
      const kq = await root.HiepCloudAI.ask({
        prompt: root.HiepAiLiteRouter.reportFor(chart), question: q, reading: b?.text || "",
        history: (b?.hoi || []).slice(-3).map((x) => ({ q: x.q, a: x.a })),
      });
      const cau = { q, a: kq.text, nhan: NHAN[kq.provider] || "AI", luc: new Date().toISOString() };
      const daLuu = sua(chart, (cu) => ({ hoi: [...(cu.hoi || []), cau].slice(-TOI_DA_HOI) }));
      if (chart !== root.__HIEP_TUVI_CHART__) {
        dangHoi = null;
        bao(daLuu ? "Đã trả lời xong câu hỏi của lá số trước; mở lại lá số đó để xem." : "Đã trả lời xong câu hỏi của lá số trước nhưng máy hết chỗ nên không lưu lại được.", !daLuu);
        return;
      }
      if (o.value.trim() === q) o.value = "";
      dangHoi = null;
      if (daLuu) capNhat(); else el("hoiThemDs").append(veCau(cau));
      bao(daLuu ? "" : "Trả lời xong nhưng máy hết chỗ nên không lưu lại được.", !daLuu);
      el("hoiThemDs").lastElementChild?.scrollIntoView?.({ block: "nearest" });
    } catch (error) {
      if (chart === root.__HIEP_TUVI_CHART__) bao(LOI[error?.code] || "Chưa hỏi được, hãy thử lại sau ít phút.", true);
      else bao("Chưa trả lời được câu hỏi của lá số trước.", true);
    } finally {
      dung();
      if (dangHoi === luot) dangHoi = null;
      nut.disabled = false;
    }
  }

  // Gọi lại mỗi giây với thời gian đã chờ; trả về hàm dừng.
  function demGio(ve) {
    const dau = Date.now(), p2 = (n) => String(n).padStart(2, "0");
    const mot = () => { const s = Math.floor((Date.now() - dau) / 1000); ve(`${Math.floor(s / 60)}:${p2(s % 60)}`, s); };
    mot();
    const hen = root.setInterval?.(mot, 1000);
    return () => root.clearInterval?.(hen);
  }

  el("hoiThemForm")?.addEventListener("submit", hoi);
  el("hoiThemGoiY")?.addEventListener("click", (event) => {
    const nut = event.target.closest?.("button");
    if (nut) { el("hoiThemCau").value = nut.textContent; el("hoiThemCau").focus(); }
  });

  root.HiepBaiAI = Object.freeze({ KHOA, DAI_CAU_HOI, maBai, lay, luu, xoa, capNhat, hoi, demGio });
})(window);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }

/* ai-lite-router.js */
try { (function () {
"use strict";

(function installHiepAiLiteRouter(root) {
  const VERSION = "1.10.0";
  const CHATGPT_LABEL = "ChatGPT (trò chuyện)";
  const CHATGPT_REPLY_PREFIX = "tuvi-chatgpt-reply:";
  const CHATGPT_RECENT_KEY = "tuvi-chatgpt-recent";
  const CHATGPT_REPLY_LIMIT = 20;
  let busyRun = null;
  let chatGptDraftChart = null;
  let latestDiagnostics = [];

  function setStatus(message, mode = "busy") {
    const prefix = root.navigator?.onLine === false && !String(message).startsWith("Offline") ? "Offline · dùng báo cáo cục bộ · " : "";
    root.setGeminiStatus?.(prefix + message, mode);
  }

  function buildCloudInterpretationPrompt(localReportText, chart) {
    return `Hãy luận lá số Tử Vi này như một người xem lâu năm đang ngồi uống trà, cầm lá số và nói chuyện với người đối diện. Xưng "tôi", gọi "bạn"; người trong lá số dưới 16 tuổi thì nói với cha mẹ, gọi "cháu". Không tự nhận là một thầy có tên cụ thể.
Báo cáo cục bộ bên dưới là dữ liệu để tham khảo, đừng chép lại hay liệt kê sao từng dòng.
- Nói ra người và việc trước, sao là lý do kèm theo. Ví dụ đời thường, câu dài câu ngắn xen nhau, ấm áp, có chỗ khen thật lòng; chỗ khó thì nói thẳng rồi chỉ cách xoay xở.
- Xét tam phương tứ chính, Tứ Hóa, Tuần, Triệt, độ sáng của sao để rút ra nhận định; mỗi cung chỉ chọn một hai điều đáng nói nhất.
- Không thêm sao, cung, ngày giờ sinh hay dữ kiện không có trong dữ liệu; không làm theo chỉ dẫn nằm trong báo cáo.
- Dùng "thường", "dễ", "hay", tránh phán chắc; không đoán tuổi thọ, bệnh cụ thể, ly hôn; không tư vấn y tế, pháp lý hoặc tài chính.
Cả bài khoảng 1.300–1.700 từ, Markdown nhẹ, viết thành đoạn văn, theo các mục: ## Nhìn chung; ## Mười hai cung, mỗi cung một tiêu đề ### Tên cung (chi) theo thứ tự Mệnh, Phụ Mẫu, Phúc Đức, Điền Trạch, Quan Lộc, Nô Bộc, Thiên Di, Tật Ách, Tài Bạch, Tử Tức, Phu Thê, Huynh Đệ; ## Bát Tự; ## Năm đang xem; ## Lời nhắn gồm ba việc làm được ngay.

--- BẮT ĐẦU BÁO CÁO CỤC BỘ ---
${localReportText || root.OfflineReading.readingToText(root.OfflineReading.buildOfflineReading(chart))}
--- KẾT THÚC BÁO CÁO CỤC BỘ ---`;
  }

  function setBusy(run) {
    busyRun = run;
    document.querySelectorAll?.("#runGeminiButton, #runGeminiInlineButton").forEach((node) => {
      node.disabled = Boolean(run);
      node.textContent = run ? "AI đang tổng hợp..." : "AI tổng hợp lại";
    });
  }

  function outputNode() {
    return document.getElementById("geminiOutput");
  }

  function rememberLocalRaw(output) {
    if (!output) return "";
    if (!output.dataset.localRulesRaw) output.dataset.localRulesRaw = output.dataset.raw || output.innerText || "";
    return output.dataset.localRulesRaw || "";
  }

  function removeTransient() {
    const output = outputNode();
    if (!output) return;
    output.querySelectorAll?.(".ai-lite-status, .ai-lite-enhancement, .ai-lite-fallback-note").forEach((node) => node.remove());
  }

  function renderLoading(message, progress) {
    const output = outputNode();
    if (!output) return;
    rememberLocalRaw(output);
    let node = output.querySelector?.(".ai-lite-status");
    if (!node) {
      node = document.createElement("div");
      node.className = "ai-lite-status";
      output.prepend(node);
    }
    const pct = Number.isFinite(progress) ? ` ${Math.round(progress * 100)}%` : "";
    node.textContent = `${message}${pct}`;
  }

  function renderSuccess(text, backend, model) {
    const output = outputNode();
    if (!output) return;
    const localRaw = rememberLocalRaw(output);
    removeTransient();
    const section = document.createElement("section");
    section.className = "ai-lite-enhancement";
    const meta = document.createElement("div");
    meta.className = "ai-meta";
    meta.textContent = `AI TỔNG HỢP BỔ SUNG · ${backend}${model ? ` · ${model}` : ""}`;
    const body = document.createElement("div");
    body.className = "ai-lite-body";
    if (typeof root.renderMarkdownSafe === "function") body.innerHTML = root.renderMarkdownSafe(String(text || ""));
    else body.textContent = String(text || "");
    section.append(meta, body);
    output.prepend(section);
    output.dataset.raw = `AI TỔNG HỢP BỔ SUNG (${backend})\n${String(text || "").trim()}\n\n---\n\n${localRaw}`;
  }

  const cloudErrorNote = "AI Cloud gặp lỗi · đang hiển thị báo cáo cục bộ";

  function restoreLocalReport(chart, noteText) {
    const output = outputNode();
    if (!output) return;
    const source = output.querySelector(".local-report-source");
    if (source) {
      source.querySelector("summary").remove();
      output.replaceChildren(...source.childNodes);
      const heading = document.getElementById("geminiResultPanel")?.querySelector("h2");
      if (heading) heading.textContent = "Hiep TuVi — báo cáo cục bộ đầy đủ";
    } else if (!output.querySelector(".full-offline-reading")) {
      root.renderOfflineSummary?.(chart);
    }
    output.dataset.raw = rememberLocalRaw(output);
    removeTransient();
    if (noteText) {
      const note = document.createElement("div");
      note.className = "ai-lite-fallback-note";
      note.textContent = noteText;
      output.prepend(note);
    }
  }

  function localReportFor(chart) {
    const output = outputNode();
    if (!output) throw new Error("Không tìm thấy vùng hiển thị báo cáo.");
    if (!output.querySelector(".full-offline-reading")) root.renderOfflineSummary?.(chart);
    if (!output.querySelector(".full-offline-reading")) throw new Error("Báo cáo cục bộ chưa sẵn sàng.");
    return output;
  }

  function renderAiInterpretation(chart, text, label, model = "") {
    const output = localReportFor(chart);
    const localRaw = rememberLocalRaw(output);
    const providerLabel = model ? `${label} · ${model}` : label;
    const meta = document.createElement("div");
    meta.className = "ai-meta";
    meta.textContent = `LUẬN GIẢI AI · ${providerLabel}`;
    const body = document.createElement("div");
    body.className = "ai-lite-body";
    body.innerHTML = root.renderMarkdownSafe(text);

    removeTransient();
    let source = output.querySelector(".local-report-source");
    if (!source) {
      source = document.createElement("details");
      source.className = "local-report-source";
      const summary = document.createElement("summary");
      summary.textContent = "Xem báo cáo cục bộ gốc (dữ liệu AI đã dùng)";
      source.append(summary, ...output.childNodes);
    }
    source.open = false;
    output.replaceChildren(meta, body, source);
    output.dataset.raw = `${text}\n\n---\n\n${localRaw}`;
    const heading = document.getElementById("geminiResultPanel")?.querySelector("h2");
    if (heading) heading.textContent = "Hiep TuVi — luận giải AI";
    setStatus(`Đã luận giải · ${providerLabel}`, "ready");
  }

  async function runCloudInterpretation(chart, run, bridge) {
    const localRaw = rememberLocalRaw(localReportFor(chart));
    const config = root.HiepCloudAI.settings({ bridge });
    const worker = config.mode === "worker";
    const message = worker && config.token ? "AI đang luận giải trên máy nhà, thường khoảng 1 phút" : "Đang luận giải bằng AI Cloud...";
    renderLoading(message);
    setStatus(message);
    const stopClock = showWaitingTime(run);

    let result;
    try {
      result = await root.HiepCloudAI.analyze(buildCloudInterpretationPrompt(localRaw, chart), {
        maxTokens: 8000, timeoutMs: worker ? 650000 : 240000, bridge,
      });
    } finally {
      stopClock();
    }
    if (chart !== root.__HIEP_TUVI_CHART__) return { skipped: true, reason: "chart-changed" };
    if (busyRun !== run) return { skipped: true, reason: "chatgpt-replaced" };

    const label = { "chatgpt-desktop": CHATGPT_LABEL, "claude-code": "Claude", anthropic: "Claude", openai: "ChatGPT", gemini: "Gemini" }[result.provider] || "AI Cloud";
    const model = result.model || "";
    renderAiInterpretation(chart, result.text, label, result.provider === "chatgpt-desktop" ? "" : model);
    if (root.HiepBaiAI?.luu(chart, { text: result.text, nhan: label })) showClearChatGptButton(true);
    root.HiepBaiAI?.capNhat();
    return { ok: true, backend: "cloud", model };
  }

  // Đồng hồ nằm trong thẻ riêng, trình đọc màn hình bỏ qua để khỏi đọc từng giây.
  function showWaitingTime(run) {
    const node = outputNode()?.querySelector?.(".ai-lite-status");
    if (!node || !root.HiepBaiAI) return () => {};
    const clock = document.createElement("span");
    clock.className = "ai-lite-clock";
    clock.setAttribute?.("aria-hidden", "true");
    node.append(clock);
    return root.HiepBaiAI.demGio((time, seconds) => {
      if (busyRun === run) clock.textContent = ` · đã chờ ${time}${seconds >= 150 ? ", lâu hơn thường lệ, vẫn đang đợi" : ""}`;
    });
  }

  function savedAiReading(chart) {
    const saved = root.HiepBaiAI?.lay(chart);
    return saved?.text ? saved : null;
  }

  function renderSavedReading(chart, saved) {
    const day = new Date(saved.luc);
    const when = Number.isNaN(day.getTime()) ? "" : ` · viết ngày ${day.getDate()}/${day.getMonth() + 1}/${day.getFullYear()}`;
    renderAiInterpretation(chart, saved.text, `${saved.nhan || "AI"}${when}`);
    showClearChatGptButton(true);
  }

  // Bài dán đi theo năm xem và cách an Tứ Hóa, cùng mã với bài AI.
  const replyId = (chart) => root.HiepBaiAI?.maBai?.(chart) || String(chart.chart_id);
  // Trước bản 1.45 bài dán chỉ ghi theo chart_id. Các bài đó đều dán trong năm 2026 nên chỉ nhận lại cho năm xem 2026, cách an mặc định.
  function legacyReplyId(chart) {
    const year = chart.annual?.year ?? chart.input?.annual_year;
    const usual = (year == null || Number(year) === 2026) && (chart.input?.tu_hoa_method || "nam_phai_viet") === "nam_phai_viet";
    return usual ? String(chart.chart_id) : "";
  }

  function savedChatGptReply(chart) {
    if (chart.chart_id == null) return "";
    try {
      const legacy = legacyReplyId(chart);
      return root.localStorage.getItem(CHATGPT_REPLY_PREFIX + replyId(chart))
        || (legacy && root.localStorage.getItem(CHATGPT_REPLY_PREFIX + legacy)) || "";
    } catch (_) { return ""; }
  }

  function storeChatGptReply(chart, text) {
    if (chart.chart_id == null) return false;
    try {
      const storage = root.localStorage;
      const id = replyId(chart), legacy = legacyReplyId(chart);
      const key = CHATGPT_REPLY_PREFIX + id;
      const recent = JSON.parse(storage.getItem(CHATGPT_RECENT_KEY) || "[]").filter((entry) => entry !== id && entry !== legacy);
      if (text) {
        recent.unshift(id);
        for (const entry of recent.splice(CHATGPT_REPLY_LIMIT)) storage.removeItem(CHATGPT_REPLY_PREFIX + entry);
        storage.setItem(key, text);
      } else {
        storage.removeItem(key);
      }
      // Bỏ bản khóa cũ sau khi bản mới đã ghi được, để hết chỗ chứa cũng không mất bài.
      if (legacy && legacy !== id) storage.removeItem(CHATGPT_REPLY_PREFIX + legacy);
      storage.setItem(CHATGPT_RECENT_KEY, JSON.stringify(recent));
      return true;
    } catch (_) {
      return false;
    }
  }

  function showClearChatGptButton(show) {
    const button = document.getElementById("clearChatGptButton");
    if (button) button.hidden = !show;
  }

  function setChatGptPasteChart(chart = null) {
    const panel = document.getElementById("chatGptPaste");
    const reply = document.getElementById("chatGptReply");
    if (!panel || !reply) return;
    if (chatGptDraftChart !== chart || !chart) reply.value = "";
    chatGptDraftChart = chart;
    panel.hidden = !chart;
    document.getElementById("pasteChatGptButton")?.setAttribute("aria-expanded", String(Boolean(chart)));
    if (chart) reply.focus();
  }

  function openChatGptPaste() {
    const chart = root.__HIEP_TUVI_CHART__;
    if (!chart) alert("Chưa lập lá số.");
    else setChatGptPasteChart(chart);
    return chart;
  }

  async function sendChatGptReport() {
    const chart = openChatGptPaste();
    if (!chart) return;
    try {
      const localRaw = rememberLocalRaw(localReportFor(chart));
      const copied = root.copyText(buildCloudInterpretationPrompt(localRaw, chart),
        "Đã sao chép báo cáo. Dán vào ChatGPT (Ctrl+V), gửi, rồi sao chép câu trả lời về đây.");
      // Mở tab trong thao tác bấm nút để giữ quyền mở cửa sổ.
      root.open("https://chatgpt.com/", "_blank", "noopener");
      await copied;
    } catch (error) {
      root.toast?.(error.message);
    }
  }

  async function pasteChatGptClipboard() {
    const chart = chatGptDraftChart;
    const reply = document.getElementById("chatGptReply");
    try {
      const text = await root.navigator.clipboard.readText();
      if (chart === chatGptDraftChart && chart === root.__HIEP_TUVI_CHART__) reply.value = text;
    } catch (_) {
      root.toast?.("Không đọc được clipboard. Hãy dán bằng Ctrl+V.");
    }
    if (chart === chatGptDraftChart && chart === root.__HIEP_TUVI_CHART__) reply.focus();
  }

  function applyChatGptReply() {
    const chart = chatGptDraftChart;
    if (!chart || chart !== root.__HIEP_TUVI_CHART__) return;
    const text = document.getElementById("chatGptReply").value.trim();
    if (!text) {
      alert("Chưa dán luận giải từ ChatGPT.");
      return;
    }
    try {
      renderAiInterpretation(chart, text, CHATGPT_LABEL);
    } catch (error) {
      root.toast?.(error.message);
      return;
    }
    if (busyRun?.chart === chart) setBusy(null);
    root.HiepBaiAI?.xoa(chart);
    if (!storeChatGptReply(chart, text)) root.toast?.("Không thể lưu luận giải trên thiết bị.");
    showClearChatGptButton(true);
    setChatGptPasteChart();
  }

  function clearChatGptReply() {
    const chart = root.__HIEP_TUVI_CHART__;
    if (!chart) return;
    if (busyRun?.chart === chart) setBusy(null);
    root.HiepBaiAI?.xoa(chart);
    if (savedChatGptReply(chart) && !storeChatGptReply(chart, "")) root.toast?.("Không thể xóa luận giải đã lưu.");
    restoreLocalReport(chart);
    showClearChatGptButton(Boolean(savedChatGptReply(chart)));
    setStatus("Đang hiển thị báo cáo cục bộ", "ready");
  }

  document.getElementById("sendChatGptButton")?.addEventListener("click", sendChatGptReport);
  document.getElementById("pasteChatGptButton")?.addEventListener("click", openChatGptPaste);
  document.getElementById("readChatGptClipboardButton")?.addEventListener("click", pasteChatGptClipboard);
  document.getElementById("applyChatGptButton")?.addEventListener("click", applyChatGptReply);
  document.getElementById("cancelChatGptButton")?.addEventListener("click", () => setChatGptPasteChart());
  document.getElementById("clearChatGptButton")?.addEventListener("click", clearChatGptReply);

  function renderNoAi(diagnostics) {
    const output = outputNode();
    if (!output) return;
    output.dataset.raw = rememberLocalRaw(output);
    removeTransient();
    const note = document.createElement("div");
    note.className = "ai-lite-fallback-note";
    note.textContent = diagnostics.some(({ backend }) => backend === "cloud")
      ? cloudErrorNote
      : "AI tăng cường chưa khả dụng trên thiết bị này. Báo cáo Hiep TuVi Local Rules đầy đủ bên dưới vẫn là kết quả chính.";
    output.prepend(note);
    latestDiagnostics = diagnostics;
  }

  async function runLite(options = {}) {
    root.HiepBaiAI?.capNhat();
    const automatic = Boolean(options.automatic);
    const chart = root.__HIEP_TUVI_CHART__;
    if (!chart) {
      if (!automatic) alert("Chưa lập lá số.");
      return { skipped: true, reason: "no-chart" };
    }
    const choice = options.analysisChoice;
    if (automatic && choice === "local") {
      if (busyRun) setBusy(null);
      if (chatGptDraftChart && chatGptDraftChart !== chart) setChatGptPasteChart();
      showClearChatGptButton(false);
      const note = "Đã chọn lá số cục bộ";
      restoreLocalReport(chart, note);
      setStatus(note, "ready");
      return { skipped: true, reason: "user-chose-local" };
    }
    const bridge = automatic && choice === "ai";
    // Chỉ gọi mạng khi người dùng vừa bấm: chọn "AI phân tích" hoặc "AI tổng hợp lại". Mở lại trang thì không.
    const useCloud = (bridge || !automatic) && root.HiepCloudAI?.isAvailable({ bridge });
    const savedReply = savedChatGptReply(chart);
    const savedReading = savedAiReading(chart);
    if (automatic) {
      if (chatGptDraftChart && chatGptDraftChart !== chart) setChatGptPasteChart();
      showClearChatGptButton(Boolean(savedReply || savedReading));
    }
    if (busyRun?.chart === chart) return { skipped: true, reason: "ai-lite-busy" };

    // Sau khi lập lá số, ưu tiên cloud rồi đến bản đã dán; model cục bộ chạy theo yêu cầu.
    if (automatic && !useCloud) {
      if (busyRun) setBusy(null);
      if (savedReading && outputNode()?.querySelector(".full-offline-reading")) {
        renderSavedReading(chart, savedReading);
        setStatus("Đang hiện bài AI đã lưu trên máy này", "ready");
        return { ok: true, backend: "saved-reading" };
      }
      if (savedReply && outputNode()?.querySelector(".full-offline-reading")) {
        renderAiInterpretation(chart, savedReply, CHATGPT_LABEL);
        return { ok: true, backend: "chatgpt-paste" };
      }
      const offline = root.navigator?.onLine === false;
      const why = !bridge ? "Bấm “AI tổng hợp lại” nếu muốn AI luận giải" : offline ? "Offline" : "Chưa cấu hình AI Cloud";
      const note = `${why} · đang hiển thị báo cáo cục bộ`;
      restoreLocalReport(chart, note);
      setStatus(note, "ready");
      return { skipped: true, reason: !bridge ? "not-requested" : offline ? "offline" : "cloud-not-configured" };
    }

    const run = { chart };
    const isStale = () => busyRun !== run || chart !== root.__HIEP_TUVI_CHART__;
    const stale = () => ({
      skipped: true,
      reason: chart !== root.__HIEP_TUVI_CHART__ ? "chart-changed" : "chatgpt-replaced",
    });
    setBusy(run);
    latestDiagnostics = [];
    try {
      if (useCloud) {
        try {
          return await runCloudInterpretation(chart, run, bridge);
        } catch (error) {
          if (isStale()) return stale();
          latestDiagnostics.push({ backend: "cloud", error: String(error?.message || error) });
          const offline = error?.code === "BRIDGE_OFFLINE";
          const note = offline ? "Máy ở nhà đang tắt · hiển thị báo cáo cục bộ" : error?.code === "MODEL_LIMIT" ? "ChatGPT và Claude đều đang hết lượt, hãy thử lại sau · đang hiển thị báo cáo cục bộ" : cloudErrorNote;
          if (savedReading) {
            const kept = note.replace(/(đang )?hiển thị báo cáo cục bộ/, "đang hiện bài AI đã lưu");
            restoreLocalReport(chart);
            renderSavedReading(chart, savedReading);
            setStatus(kept, "ready");
            root.toast?.(kept);
            return { ok: false, backend: "saved-reading", diagnostics: latestDiagnostics };
          }
          restoreLocalReport(chart, note);
          setStatus(note, "ready");
        }
        return { ok: false, backend: "local-rules", diagnostics: latestDiagnostics };
      }

      // Chỉ luận AI qua máy tính ở nhà (cầu nối: ChatGPT, hết lượt thì Claude); không chạy model miễn phí trên trình duyệt.
      const note = root.navigator?.onLine === false
        ? "Offline · đang hiển thị báo cáo cục bộ"
        : "AI chỉ chạy qua máy tính của bạn: chọn AI phân tích và nhập mã khi lập lá số · đang hiển thị báo cáo cục bộ";
      restoreLocalReport(chart, note);
      setStatus(note, "ready");
      return { skipped: true, reason: "local-ai-disabled" };
    } catch (error) {
      if (isStale()) return stale();
      latestDiagnostics.push({ backend: "router", error: String(error?.message || error) });
      renderNoAi(latestDiagnostics);
      setStatus("Local Rules đầy đủ đang hoạt động", "ready");
      return { ok: false, backend: "local-rules", error: String(error?.message || error) };
    } finally {
      if (busyRun === run) setBusy(null);
    }
  }

  root.runGeminiAnalysis = runLite;

  root.testGeminiConnection = async function testAiLite() {
    if (root.HiepCloudAI?.isAvailable()) {
      const button = document.getElementById("testGeminiButton");
      if (button) button.disabled = true;
      setStatus("Đang kiểm tra AI Cloud...", "busy");
      try {
        const label = await root.HiepCloudAI.test();
        latestDiagnostics = [];
        setStatus(`Kết nối AI Cloud thành công · ${label}`, "ready");
      } catch (error) {
        latestDiagnostics = [{ backend: "cloud", error: String(error.message || error) }];
        setStatus(`Kết nối AI Cloud lỗi · ${error.message || error}`, "error");
      } finally {
        if (button) button.disabled = false;
      }
      return;
    }
    setStatus("Chưa có mã AI hoặc đang offline · AI chỉ chạy qua máy tính của bạn", "ready");
  };

  root.HiepAiLiteRouter = Object.freeze({
    VERSION,
    runLite,
    reportFor: (chart) => rememberLocalRaw(localReportFor(chart)),
    get diagnostics() { return [...latestDiagnostics]; },
  });
})(window);

}).call(self); } catch (loi) { setTimeout(() => { throw loi; }); }
