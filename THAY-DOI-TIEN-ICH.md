# Bản nâng cấp tiện ích tuvi111 (nhánh feature/tien-ich-lich)

Mọi tính năng mới chạy hoàn toàn trên trình duyệt. Dữ liệu (gia phả, sổ lá số) chỉ lưu trên máy người dùng.

## Tab mới
- **Ngày tốt**: chấm điểm theo Hoàng đạo, 12 Trực, 28 sao, ngày kỵ và xung tuổi (đối chiếu được hai tuổi). Có lịch tháng âm dương, lọc riêng thứ Bảy, Chủ nhật.
- **Hướng hợp**: hướng nhà, hướng mộ (Bát trạch), hướng xuất hành theo ngày, hướng dẫn đo hướng bằng la bàn điện thoại.
- **Gia phả & ngày giỗ**: cây gia phả, ngày giỗ âm lịch đổi ra dương lịch. Xuất lịch giỗ .ics cho 10 năm, có nhắc trước 3 ngày và ngày tiên thường.
- **Kinh Dịch**: 64 quẻ, lập quẻ Mai Hoa theo thời gian hoặc theo số, gieo 3 đồng xu; có quẻ chủ, quẻ hỗ, quẻ biến và Thể/Dụng.
- **Vận hạn năm**: sao Cửu Diệu, hạn, Tam tai, Kim lâu, Hoang ốc; năm cưới, năm làm nhà.
- **Tuổi hợp & ngũ hành**: nạp âm, can chi, cung phi; màu, số, tên hợp mệnh.
- **Huyền không phi tinh**: 24 sơn, vận 1–9, thế quái cho nhà kiêm hướng, niên tinh, nguyệt tinh.
- **Thần số học**: số chủ đạo, số tên, biểu đồ ngày sinh, mũi tên, đỉnh cao, năm và tháng cá nhân.

## Tiện ích chung
- Nút **Sao chép link lá số**: mở link là tự lập lá số. Họ tên chỉ kèm khi người dùng chọn.
- **Sổ lá số**: lưu tối đa 100 hồ sơ, mở lại hoặc xóa.
- **In / Lưu PDF** cho từng tab; giao diện điện thoại; dùng được bằng bàn phím và trình đọc màn hình; chạy offline.

## Sửa lỗi bộ máy lá số
- An sao Hỏa/Linh nhóm Tỵ Dậu Sửu và Khôi/Việt các can Đinh, Mậu, Canh, Nhâm (lá số có các sao này sẽ đổi vị trí; app hiện thông báo).
- Hiện tháng nhuận âm lịch; kiểm tra năm sinh hợp lệ.

## Luận AI qua máy tính
- Chỉ còn luận AI qua máy tính ở nhà (cầu nối ChatGPT), chạy như bản cũ: không cần làm thêm gì sau khi merge.
- Đã bỏ luận AI miễn phí trên trình duyệt (Hiep TuVi 0.6B / Qwen, WebGPU, CPU). Khi máy tính tắt hoặc chưa nhập mã, app hiện báo cáo cục bộ.
- Tùy chọn, muốn ẩn IP VPS: dựng Cloudflare Worker (secret `ACCESS_TOKEN` từ 24 ký tự, `BRIDGE_URL`, `BRIDGE_TOKEN`, biến `ALLOWED_ORIGIN`), rồi điền địa chỉ Worker vào thẻ `<meta name="tuvi-bridge-endpoint">` trong index.html. Chi tiết ở `worker/README.md`.

## Kiểm thử
`npm run test:syntax && npm test`. Âm lịch khớp bộ máy Python mọi ngày 1900–2100, can chi ngày khớp Bát tự, Huyền không khớp bảng cục vận 8, lá số cũ không đổi ngoài các sao đã sửa ở trên.
