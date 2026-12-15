# Hiep TuVi AI Worker 1.2.0

Worker nhận prompt tổng hợp từ web Tử Vi và gọi cầu nối ChatGPT trên VPS, Claude, ChatGPT API hoặc Gemini. Mọi khóa, địa chỉ VPS và mã cầu nối chỉ nằm trong secret của Cloudflare, không nằm trong mã web.

## Cấu hình

Chạy Wrangler từ thư mục gốc của repo. Sao chép `worker/wrangler.toml.example` thành `wrangler.toml` và đặt `ALLOWED_ORIGIN` thành origin của web, ví dụ `https://hiep4294.github.io` (nhiều origin thì cách nhau bằng dấu phẩy). **Bắt buộc**: thiếu `ALLOWED_ORIGIN` thì Worker trả 503, origin khác danh sách thì trả 403.

`ACCESS_TOKEN` là mã truy cập người dùng nhập ở tab AI, dài tối thiểu 24 ký tự. Thiếu hoặc ngắn hơn thì `/analyze` trả 503. Web gửi mã qua header `X-Tuvi-Token`, Worker so khớp thời gian hằng.

```bash
openssl rand -hex 32            # tạo mã truy cập mạnh
npx wrangler secret put ACCESS_TOKEN
# Cầu nối ChatGPT trên VPS (tùy chọn): URL https, không chứa user/pass, query hay #
npx wrangler secret put BRIDGE_URL
npx wrangler secret put BRIDGE_TOKEN
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler secret put OPENAI_API_KEY
npx wrangler secret put GEMINI_API_KEY
```

`ANTHROPIC_MODEL` mặc định là `claude-sonnet-5-5`. `OPENAI_MODEL` mặc định là `gpt-5-mini`. Có thể đổi các biến này theo model mà tài khoản được phép dùng. Với Gemini, `DEFAULT_MODEL` và `ALLOWED_MODELS` quy định model mặc định và danh sách được phép.

Sau khi triển khai bằng `npx wrangler deploy`, ghi URL Worker vào thẻ `<meta name="tuvi-bridge-endpoint">` trong `index.html`, hoặc vào tab Prompt AI, chọn **Worker**, nhập URL HTTPS trên `workers.dev`, bấm **Lưu** rồi **Kiểm tra kết nối**. Nếu dùng tên miền Worker riêng, thêm origin đó vào `connect-src` của web. Nút **AI tổng hợp lại** gửi prompt lá số và thêm phần tổng hợp vào báo cáo Local Rules.

## API

`GET /health` (hoặc `GET /`) trả về `ok`, `service`, `version`, `default_model`, `allowed_models` và `providers`. Các cờ boolean (`bridge`, `anthropic`, `openai`, `gemini`) cho biết Worker đã có secret tương ứng hay chưa. Ví dụ `{"anthropic":true,"openai":true,"gemini":false}`. Endpoint này không gọi các API model.

`POST /analyze` nhận JSON như sau.

```json
{
  "provider": "auto",
  "prompt": "Tổng hợp từ dữ liệu lá số…",
  "max_output_tokens": 1800,
  "metadata": {}
}
```

`POST /analyze` cần header `X-Tuvi-Token`.

`auto` thử lần lượt cầu nối VPS, Anthropic, OpenAI và Gemini, bỏ qua nhà cung cấp thiếu khóa và chuyển tiếp khi gặp lỗi. Chọn `bridge`, `anthropic`, `openai` hoặc `gemini` để chỉ dùng một nhà cung cấp. Client cũ gửi `model` và bỏ qua `provider` vẫn dùng Gemini với allowlist cũ. Khi bỏ qua cả hai trường, Worker dùng `auto`.

Ví dụ phản hồi thành công.

```json
{
  "text": "Nội dung tổng hợp…",
  "provider": "openai",
  "model": "gpt-5-mini",
  "usage": {
    "prompt_token_count": 200,
    "candidates_token_count": 100,
    "total_token_count": 300
  },
  "metadata": {}
}
```

Khi hết nhà cung cấp khả dụng, Worker trả mã lỗi HTTP để web chuyển sang chuỗi dự phòng cục bộ. Với Worker công khai, có thể dùng Cloudflare rate limiting để giới hạn quota.
