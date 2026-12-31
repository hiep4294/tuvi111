/* Dấu hiệu để đối chiếu trong tab So giờ sinh. Số dòng theo bản chép
 * toanthu-1.txt và toanthu-2.txt. Chỉ ghi sắc da ở những chỗ sách có tả.
 * Mỗi nét gồm lời ngắn trên thẻ và chi tiết có thể ghép với sao đồng cung. */
(function (root) {
  "use strict";
  const sach = (viTri) => "紫微斗數全書 · " + viTri;
  const chinh = {
    "Tử vi": {
      net: ["Dáng đĩnh đạc", "Phần lưng và eo thường đầy, sắc mặt có thể hơi sẫm hoặc trắng xanh"],
      nguon: sach("I, 形性賦 64, 88 · II, 紫微 570"),
    },
    "Thiên cơ": {
      net: ["Người tầm thước", "Đường mày và đôi mắt thường khá thanh"],
      mieu: ["Dáng cao, đầy đặn", "Nét thanh ở hàng mày và đôi mắt dễ gây chú ý"],
      nguon: sach("I, 形性賦 66, 89 · II, 天机 600"),
    },
    "Thái Dương": {
      net: ["Gương mặt đầy đặn", "Đôi mắt và hàng mày thường rõ nét"],
      mieu: ["Dáng khỏe, mặt hơi vuông", "Hai má thường đầy, sắc mặt hơi sẫm và phong thái đường hoàng"],
      nguon: sach("I, 形性賦 65, 89 · II, 太阳 628"),
    },
    "Vũ khúc": {
      net: ["Vóc người nhỏ gọn", "Giọng nói thường cao và vang"],
      nguon: sach("II, 武曲 660"),
    },
    "Thiên đồng": {
      net: ["Dáng tròn đầy", "Đôi mắt thường trong, đường mày thanh"],
      nguon: sach("I, 形性賦 67, 89 · II, 天同 690"),
    },
    "Liêm trinh": {
      net: ["Dáng cao, chắc người", "Gương mặt thường rộng, lông mày đậm và mắt có thần"],
      nguon: sach("I, 形性賦 67 · II, 廉贞 718"),
    },
    "Thiên phủ": {
      net: ["Mặt vuông hơi tròn", "Nước da thường ửng hồng, vẻ mặt tươi tỉnh"],
      nguon: sach("I, 形性賦 64, 88 · II, 天府 752"),
    },
    "Thái âm": {
      net: ["Gương mặt thanh tú", "Khuôn mặt thường hơi vuông với các góc tròn, ánh mắt dịu"],
      nguon: sach("I, 形性賦 65, 89 · II, 太阴 781"),
    },
    "Tham lang": {
      net: ["Dáng khá cao", "Vóc người thường đầy đặn"],
      ham: ["Người nhỏ nhắn", "Khi trò chuyện, giọng nói thường cao và vang"],
      nguon: sach("I, 形性賦 68, 90 · II, 贪狼 811"),
    },
    "Cự môn": {
      net: ["Dáng cao, đầy đặn", "Vẻ mặt thường hiền và đôn hậu"],
      ham: ["Vóc người gọn", "Dáng thường mảnh, tay chân nhỏ"],
      nguon: sach("I, 形性賦 69 · II, 巨门 840"),
    },
    "Thiên tướng": {
      net: ["Dáng đầy đặn", "Gương mặt thường tươi tỉnh, phong thái chững chạc"],
      nguon: sach("I, 形性賦 69, 諸星問答論 326 · II, 天相 871"),
    },
    "Thiên lương": {
      net: ["Phong thái điềm đạm", "Nét mặt thường thanh và hiền, trông khá chững chạc"],
      nguon: sach("I, 諸星問答論 331–332 · II, 天梁 901"),
    },
    "Thất sát": {
      net: ["Đôi mắt to", "Ánh nhìn thường mạnh và tập trung"],
      nguon: sach("I, 形性賦 70–71 · II, 七杀 926"),
    },
    "Phá quân": {
      net: ["Dáng gọn, lưng dày", "Hàng mày thường rộng, khi ngồi hay hơi nghiêng người"],
      nguon: sach("I, 形性賦 75 · II, 破军 956"),
    },
  };

  const phu = {};
  function them(ds, net, nguon) {
    for (const ten of ds) phu[ten] = { net, nguon };
  }
  them(["Kình dương", "Đà la"], "đường nét khá góc cạnh", sach("I, 形性賦 74"));
  them(["Hỏa tinh"], "mái tóc khác biệt", sach("II, 火星 1151"));
  them(["Linh tinh"], "giọng nói trầm", sach("I, 形性賦 70–71"));
  them(["Văn xương"], "đường chân mày rõ nét", sach("I, 諸星問答論 360 · II, 文昌 987"));
  them(["Văn Khúc"], "vẻ ngoài trang nhã", sach("II, 文曲 1025, 1030"));
  them(["Thiên khôi", "Thiên việt"], "dáng vẻ đường hoàng", sach("I, 形性賦 73"));
  them(["Tả phù", "Hữu bật"], "phong thái đĩnh đạc", sach("I, 形性賦 73"));
  them(["Lộc tồn"], "nét mặt dễ gần", sach("I, 形性賦 76, 88"));
  // Hai nét về phong thái theo bảng tra tiếng Việt, không gán cho cổ thư.
  them(["Đào hoa"], "vẻ duyên dáng khi trò chuyện", "knowledge/y-nghia-sao.js · Đào hoa");
  them(["Hồng loan"], "vẻ dịu dàng", "knowledge/y-nghia-sao.js · Hồng loan");

  root.VocDang = { chinh, phu };
  if (typeof module !== "undefined" && module.exports) module.exports = root.VocDang;
})(typeof window !== "undefined" ? window : globalThis);
