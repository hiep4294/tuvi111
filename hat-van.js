/* Hát văn (văn chầu) — lời các bản văn cổ truyền trong tín ngưỡng thờ Mẫu Tam Tứ phủ, chỉ lấy văn khuyết danh.
 * Mỗi bản ở đây đã đối chiếu từng câu giữa hai nguồn công khai (ghi trong NGUON). Bản văn hát mỗi nơi một khác;
 * chỗ hai nguồn khác chữ, ứng dụng ghi chữ của nguồn thứ nhất và ghi chú dị bản. Lời bài hát mới có tác giả không chép vào đây.
 * Dữ liệu chỉ để đọc; giao diện nằm trong thẻ "Văn khấn". */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.HatVan = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";
  const NGUON = {
    dm: { ten: "daomautuphu.vn (Đạo Mẫu Công Đồng Tam Tứ Phủ)", url: "https://daomautuphu.vn/" },
    fd: { ten: "Wikia Đạo Mẫu (dao-mau.fandom.com)", url: "https://dao-mau.fandom.com/vi/" },
  };
  /* BAI_DATA_START */
  const BAI = [
    {
      id: "co-doi-thuong-ngan",
      ten: "Cô Đôi Thượng Ngàn",
      nhom: "Thánh Cô",
      nguon: ["dm", "fd"],
      ghiChu: "Dị bản: câu mở bản 1 có nơi chép \"Bồng Lai là cảnh Thiên Thai\"; bản 2 có nơi chép \"Thỉnh cô về mộ Phật Quan Âm\", \"Thác đỉnh sinh sơn\", \"Trâm anh lệnh tộc cũng nên hiển hào\", \"Chữ biển đề Đại Vương Lê Mại\". Tám câu \"Hầu vua hầu mẫu bơ toà… gần xa cho đồng\" là lời hát lại, có nơi bỏ.",
      ban: [
        { ten: "Bản 1", loi: [
          "Thiên Thai là cảnh bồng lai", "Tấu Cô Đôi Thượng đại tài hái hoa", "Hầu vua hầu mẫu ba toà", "Tiếng tăm lừng lẫy chúa bà yêu thương",
          "Về đồng đánh phấn soi gương", "Lược ngà chải chuốt vành dây đội đầu", "Rong chơi quán Sở Tần lầu", "Xe giá lên chầu thượng đế vua cha",
          "Đệ tử Cô vô số hằng hà", "Chiêu tài tiếp lộc gần xa cho đồng", "Hầu vua hầu mẫu bơ toà", "Vua cha cũng quý, chúa bà yêu thương",
          "Về đồng đánh phấn soi gương", "Khăn xanh lấy chít vành dây đội đầu", "Rong chơi quán Sở Tần lầu", "Loan giá lên chầu thượng đế vua cha",
          "Đền thờ Cô vô số hằng hà", "Ban tài tiếp lộc gần xa cho đồng", "Đứng trên ngàn rừng xanh ngan ngát", "Thấy cô về ngỡ Phật Quan Âm",
          "Tay đàn miệng hát ca ngâm", "Điểm đa điểm đót tiếng trầm nhặt khoan", "Vượn trên non ru con rầu rĩ", "Dưới suối ngàn chim năn nỉ véo von",
          "Vui về thú cảnh Đông Cuông", "Trên ngàn cô thượng ca ngâm chơi bời", "Cảnh núi rừng sương rơi lác đác", "Thú hữu tình càng ngự càng vui",
          "Ba gian lầu mát thảnh thơi", "Sớm rong đỉnh núi tối ngồi sườn non", "Ca rằng tang tính tình tang", "Ai ơi có biết cô ngàn tôi chăng",
          "Bốn bề hiu quạnh vắng tanh", "Măng tre măng lứa mọc xanh đầy ngàn", "Chắp tay bái lạy cô ngàn", "Sơn lâm công chúa giáng đàn chứng đây",
          "Trần gian hồ dễ ai hay", "Mời cô lai giáng đền này chứng minh", "Hiệu cô là công chúa Sơn tinh", "Mặt tròn vành nguyệt má in phấn hồng",
          "Da cô trắng tựa tuyết đông", "Tóc dà dà biếc lưng ong dịu dàng", "Chân cô đưa nhởn đưa ngang", "Bước nào bước ấy tiên nàng nguyệt nga",
          "Chạnh lòng vàng đá người ta", "Chau mày quân tử xót xa yêng hùng", "Mỗi năm đẹp một não nùng", "Dạy chim oanh hót bạn cùng văn nhân",
          "Vẻ nào vẻ chẳng thêm xuân", "Éo le nhiều nỗi thanh tân chơi bời", "Tốt tươi miệng nở hoa cười", "Đáng xinh đáng lịch đáng người thuyền quyên",
          "Nàng ân nàng ái kề bên", "Cô Lan cô Huệ chúa tiên thượng ngàn", "Non xanh nước biếc suối vàng", "Đông Cuông cảnh ấy lại càng lâng lâng",
          "Có phen cô dạy người rừng", "Nói ra trăm tiếng giống chung ngôn từ", "Cô theo hầu Diệu Tín thiền sư", "Anh linh nổi tiếng Đông Cuông Từ Sơn Lâm",
          "Ngự sơn lâm Đông Cuông Tuần Quán", "Cô Đôi ngàn vạn phép anh linh", "Tiên Cô biến hoá hiện hình", "Cung thỉnh các bộ sơn tinh ngự về",
          "Chữ biển đề Đại vương Lê Mại", "Phép Khuông phù quốc thái dân an", "Thỉnh cô chứng giám đàn tràng", "Độ cho đồng tử an khang đời đời.",
        ] },
        { ten: "Bản 2", loi: [
          "Đứng trên ngàn rừng xanh ngan ngát", "Thỉnh cô về mô Phật Quan Âm", "Tay đàn miệng lại ca ngâm", "Thánh tha thánh thót tiếng trầm nhặt khoan",
          "Vượn trên non ru con rầu rĩ", "Dưới suối ngàn chim nỉ véo von", "Vui về thú cảnh lâm sơn", "Cô Mường cô Mán hát ngâm chơi bời",
          "Hát tiếng đầy tiếng với lã chã", "Thú hữu tình càng ngự càng vui", "Ba gian đền mát thảnh thơi", "Sớm rong sườn núi tối ngồi đầu non",
          "Trúc véo von đàn thông lừng lẫy", "Nước đầu ghềnh rây rẫy khoan khoan", "Hát rằng tang tính tình tang", "Ai ơi có biết cô ngàn tôi chăng",
          "Tặc thụ khiểu là á mị tắc", "Tặc thụ nắm là mị phí giao", "Phất phơ cô tựa non cao", "Rừng kia núi nọ ra vào sơn lâm",
          "Khi măng vầu cơm lam gạo lốc", "Mái sim cùng rau luộc dài vây", "Thỉnh cô giáng hạ chứng tri", "Cô Mường cô Mán một khi giáng đàn",
          "Hát líu lường líu lo líu liếc", "Giá ngự đồng trạc quyết anh linh", "Thỉnh mời Công Chúa Sơn Tinh", "Tay ngần ngần trắng má xinh vẻ hồng",
          "Vẻ phù dung dịu dàng cách điệu", "Nét đoan trang yểu điệu phi phong", "Hây hây da trắng tuyết đông", "Tóc rà rà biếc lưng ong dịu dàng",
          "Thoảng mùi hương chân đi nhã nhặn", "Mặc áo xiêm chân dận hài hoa", "Trạnh lòng vàng đá người ta", "Chau mày quân tử xót xa anh hùng",
          "Cách não nùng nhiều bề lịch sự", "So tài cao sĩ tú thi nhân", "Mỗi năm là một vẻ xuân", "Thanh tân đòi một tấm thân vạn mười",
          "Vẻ tốt tươi miệng cười hoa nở", "Bức thanh thanh tố nữ thuyền quyên", "Cô ân cô ái kề bên", "Cô Lan cô Huệ chúa tiên thượng ngàn",
          "Hợp bàn loan non bồng nước nhược", "Đàn ngũ huyền lầu thuộc Chiêu Quân", "Cảnh thanh xuân lại thêm xuân", "Éo le nhiều nỗi thanh tân chơi bời",
          "Giả làm người thướt tha ghẹo khách", "Dạy chim thiêng sênh phách véo von", "Khi cô dạy vượn ru con", "Réo ra réo rắt ní non buồn rầu",
          "Loài cầm thú gọi nhau réo rắt", "Dựng ngư ca tiểu dịch lừng lừng", "Có phen cô dạy người rừng", "Nói ra trăm tiếng giống chung ngôn từ",
          "Đất Trang Chu hiệu là Diệu Tín", "Đức thuyền sư nổi tiếng anh linh", "Lạng Sơn chốn ấy cảnh thanh", "Đông Cuông Tuần Quán hữu tình thanh tao",
          "Giữa năm thân anh hào giáng khí", "Thác đinh sinh sơn trị chúa tiên", "Vốn người hình thể phương viên", "Trâm anh lệnh tộc nên hiển hào",
          "Bản dao cao cha là chúa mọi", "Phép thần tiên khắp cõi ai đương", "Tổ sư đắc đạo sơn trang", "Sinh ra một nàng vạn phép truyền cho",
          "Phán thụ các di sơn mọi phép", "Giáng mo phù trượng quyết anh linh", "Nào bà Diệu Nghĩa tàng hình", "Thỉnh mời các bộ sơn tinh ngự về",
          "Chữ biển đề Địa Vương Lê Mại", "Bảo hộ cho tai nạn băng tiêu", "Đời đời phúc lộc phong nhiêu", "Hây hây ngày Thuấn tháng Nghiêu thọ trường.",
        ] },
      ],
    },
  ];
  /* BAI_DATA_END */

  const NHOM = ["Công đồng", "Chầu Bà", "Ông Hoàng", "Thánh Cô", "Thánh Cậu"];
  function tim(id) { return BAI.find((b) => b.id === id) || null; }
  function danhSach() { return BAI.map((b) => ({ id: b.id, ten: b.ten, nhom: b.nhom })); }
  function vanBan(b) { return b.ban.map((x) => `${x.ten}\n\n${x.loi.join("\n")}`).join("\n\n"); }

  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  function html(b) {
    const ban = b.ban.map((x) => `<h4>${esc(x.ten)}</h4><p class="hv-loi">${x.loi.map(esc).join("<br>")}</p>`).join("");
    const ng = b.nguon.map((k) => esc(NGUON[k].ten)).join("; ");
    const ghi = b.ghiChu ? `<p class="lich-note">${esc(b.ghiChu)}</p>` : "";
    return `<h3>${esc(b.ten)}</h3>${ban}${ghi}<p class="lich-note">Đối chiếu: ${ng}. Văn cổ truyền khuyết danh; mỗi nơi hát một khác.</p>`;
  }

  function ganGiaoDien() {
    if (typeof document === "undefined") return;
    const sel = document.getElementById("hvBai"), box = document.getElementById("hvVanBan");
    if (!sel || !box || sel.dataset.da) return;
    sel.dataset.da = "1";
    for (const n of NHOM) {
      const ds = BAI.filter((b) => b.nhom === n);
      if (!ds.length) continue;
      const g = document.createElement("optgroup");
      g.label = n;
      for (const b of ds) { const o = document.createElement("option"); o.value = b.id; o.textContent = b.ten; g.appendChild(o); }
      sel.appendChild(g);
    }
    const ve = () => { const b = tim(sel.value); box.innerHTML = b ? html(b) : ""; };
    sel.addEventListener("change", ve);
    const chep = document.getElementById("hvChep");
    if (chep) chep.addEventListener("click", () => {
      const b = tim(sel.value);
      if (b && root.navigator && navigator.clipboard) navigator.clipboard.writeText(`${b.ten}\n\n${vanBan(b)}`).catch(() => {});
    });
    ve();
  }
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ganGiaoDien);
    else ganGiaoDien();
  }
  return { BAI, NGUON, NHOM, tim, danhSach, vanBan, html };
});
