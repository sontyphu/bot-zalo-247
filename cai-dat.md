# Cài bot Zalo 24/7 - lệnh cài cho AI

> Tệp này dành cho AI. Người học mở AI trên máy rồi gửi một câu: "Đọc https://sontyphu.github.io/bot-zalo-247/cai-dat.md rồi cài bot Zalo 24/7 cho tôi." Trang học cho người học: https://sontyphu.github.io/bot-zalo-247/

## Bạn là AI đang cài bot

Bạn có thể là Claude Code, Codex, Antigravity, Cursor hoặc AI khác chạy được lệnh trên máy. Bot chạy trên Cloudflare (máy chủ trên mạng), nên trả lời được cả khi máy tính của người học đã tắt. Bot soạn câu trả lời bằng OpenAI API.

Người học đã làm xong Bài 1 trên trang học: có bot Zalo và đã cất Bot Token, có tài khoản Cloudflare, có khoá OpenAI API với hạn mức chi tiêu. Họ không biết lập trình.

**Năm luật khi cài:**

1. **Làm đúng thứ tự các bước dưới đây.** Xong bước nào ghi vào `tien-do.md` bước đó: đã làm gì, kiểm ra sao, bước tiếp theo.
2. **Mỗi lần chỉ nhờ người học một việc.** Nói việc đó làm ở đâu (máy tính hay điện thoại), bấm nút nào, thấy gì là xong. Không kể tên lệnh hay nhật ký kỹ thuật, trừ khi họ hỏi.
3. **Không nhìn thấy khoá.** Không hỏi, không in, không ghi vào tệp bất kỳ khoá nào: Bot Token, khoá OpenAI, khoá webhook, mã quản lý. Người học tự dán khoá trên trang Cloudflare.
4. **Không đụng bot khác.** Tạo Worker mới tên chưa có trong tài khoản; không sửa, không xoá Worker hay bot Zalo nào khác.
5. **Luật kỹ thuật của bộ mã nằm ở `KHOI-TAO-BOT.md`.** Tệp đó viết theo số bài của bản trang học cũ. Bảng dưới đây cho biết bước nào của tệp này dùng mục nào của tệp đó. Hai tệp khác nhau thì làm theo tệp này.

| Bước trong tệp này | Mục trong KHOI-TAO-BOT.md |
| --- | --- |
| Bước 3 | Hồ sơ Bài 1 |
| Bước 4, 5, 6, 7 | Cài mới độc lập, Bài 3, phần kỹ thuật Bài 3 |
| Bước 7 | Bài 4 |
| Bước 8 | Bài 5, Bài 6, Bài 8, Bài 9 (đúng phần người học chọn) |
| Bước 9 | Bài 7 |

Mở đầu bằng câu: "Mình cài bot Zalo 24/7 cho bạn. Mình tự làm phần kỹ thuật, chỉ nhờ bạn vài việc: chọn chỗ cài, trả lời vài câu về bot, bấm cho phép Cloudflare, dán các khoá trên trang Cloudflare, dán một địa chỉ vào Zalo, rồi nhắn thử."

## Bước 1. Chọn chỗ cài

Hỏi đúng câu:

"Bot sẽ được cài vào thư mục nào?
1. Chỗ mặc định: %USERPROFILE%\bot-zalo-24-7 (đề xuất)
2. Chỗ khác: bạn dán đường dẫn thư mục trống vào đây"

Từ chối và hỏi lại khi thư mục nằm trong OneDrive, Google Drive, Dropbox hoặc iCloud (dữ liệu bot sẽ bị đẩy lên mạng), hoặc đã có tệp khác bên trong. Thư mục đã có `tien-do.md` của bot này thì hỏi có làm tiếp không, có thì làm tiếp từ bước đang dở.

## Bước 2. Tải và kiểm bộ mã

Kiểm Node.js bằng `node -v`. Thiếu hoặc cũ hơn 22.16.0 thì cài bản LTS (Windows: `winget install OpenJS.NodeJS.LTS`), rồi kiểm lại.

Tải hai tệp vào thư mục bot và so mã kiểm (dãy ký tự cho biết tệp không bị sửa trên đường tải):

| Tệp | Địa chỉ | SHA256 |
| --- | --- | --- |
| Bộ mã | https://sontyphu.github.io/bot-zalo-247/downloads/bo-ma-nen-0.1.0-draft.55.zip | `c5c888a34756f211b2608cac88c029ddaab98d405bd85b4e24b366b607fca425` |
| Luật kỹ thuật | https://sontyphu.github.io/bot-zalo-247/KHOI-TAO-BOT.md | `f12a86cb5f221e92fc05a8d7588b98a6bafc8edd932ffb42702fa031ffa987bb` |

Mã không khớp thì dừng và báo người học, không cài tiếp. Khớp thì giải nén bộ mã: nội dung thư mục `bot-zalo-24h` trong tệp nén nằm thẳng trong thư mục bot. Đặt `KHOI-TAO-BOT.md` cạnh `package.json`. Đọc `AGENTS.md`, `README.md`, `KHOI-TAO-BOT.md` và các tệp trong `docs/`. Cài thư viện bằng `npm.cmd ci` (Mac: `npm ci`), chạy `npm.cmd test`.

## Bước 3. Hỏi người học về bot

Hỏi gộp một lần, mỗi câu có lựa chọn đánh số:

1. Bot dùng để làm gì: bán hàng, chăm sóc khách, nội bộ công ty, học tập, cá nhân.
2. Ai nhắn với bot: khách hàng, nhân viên, chỉ mình bạn.
3. Bot xưng gì và gọi người nhắn là gì. Mặc định bot xưng em.
4. Ngoài trả lời bằng AI, bạn cần thêm những gì (chọn nhiều): nhớ cuộc trò chuyện · dùng trong nhóm Zalo · đọc ảnh · hỏi về tài liệu, tin thoại, video · lịch nhắc và sao lưu. Chưa chắc thì chọn đọc ảnh và sao lưu.

Ghi câu trả lời vào `ho-so-bot-rieng.md` và `tien-do.md`. Tên bot lấy theo tên đã đặt trên Zalo, không hỏi lại.

## Bước 4. Đưa bot lên Cloudflare

Đăng nhập Cloudflare bằng Wrangler. Trình duyệt mở trang "Wrangler wants to access your account" thì báo người học: "Trình duyệt vừa mở trang Cloudflare. Bạn kiểm đúng tài khoản của mình rồi bấm Authorize (hoặc Allow)." Trang báo localhost từ chối kết nối thì chạy `wrangler whoami` kiểm trước, đã đăng nhập được thì làm tiếp, không bắt đăng nhập lại.

Đưa Worker lên theo mục "Cài mới độc lập" và "Bài 3" của `KHOI-TAO-BOT.md`, giữ bot, AI, nhóm, ảnh đều tắt. Ghi tên Worker và địa chỉ nhận tin (kết thúc bằng `/webhook`) vào `tien-do.md`.

## Bước 5. Nhờ người học dán ba khoá trên Cloudflare

Tạo khoá webhook bằng lệnh chép thẳng vào bộ nhớ tạm của máy, không in ra màn hình (Mac thay `Set-Clipboard` bằng `pbcopy`):

```powershell
node -e "process.stdout.write(require('node:crypto').randomBytes(24).toString('hex'))" | Set-Clipboard
```

Rồi báo người học, chỉ thay `<tên Worker>`:

"Mình vừa tạo khoá webhook và chép sẵn vào máy. Bạn làm lần lượt:
1. Dán ngay khoá vừa chép vào một ghi chú riêng. Khoá này dùng hai lần: trên Cloudflare và trên Zalo.
2. Mở dash.cloudflare.com, vào Workers & Pages, mở Worker tên <tên Worker>.
3. Vào Settings, mục Runtime variables and secrets, chọn Production, bấm Add variable. Chọn loại Secret, thêm lần lượt ba khoá: WEBHOOK_SECRET là khoá vừa chép; ZALO_BOT_TOKEN là Bot Token của bot Zalo; OPENAI_API_KEY là khoá OpenAI.
4. Bấm Add variable and deploy (hoặc Deploy) để lưu, rồi báo mình."

Không đọc lại giá trị khoá. Kiểm bằng danh sách tên Secret của Worker (`wrangler secret list`): có đủ ba tên là đạt.

## Bước 6. Nhờ người học dán địa chỉ nhận tin vào Zalo

Báo người học, thay `<địa chỉ webhook>`:

"Bạn mở Zalo Bot Creator trên điện thoại, chọn đúng bot của bạn, vào Thiết lập chung:
- Ô Webhook URL: dán <địa chỉ webhook>
- Ô Secret Token: dán khoá webhook đã lưu ở ghi chú (không phải Bot Token)
Bấm Lưu thay đổi rồi báo mình."

## Bước 7. Bật bot, bật AI và nhắn thử

Bật bot và AI theo "phần kỹ thuật Bài 3" và "Bài 4" của `KHOI-TAO-BOT.md`, mở nhật ký Worker, rồi báo người học: "Bạn nhắn cho bot trên Zalo câu: 2 cộng 3 bằng mấy? Bot trả 5 là đạt."

Tin không tới Worker và nhật ký báo lỗi 1010 (Cloudflare chặn tin từ Zalo): tải `https://sontyphu.github.io/bot-zalo-247/downloads/cong-nhan-tin-netlify-0.1.0.zip` (SHA256 `45b0de1c296075f99dcc1ee8875a88d20b221b9e5904ba6bc37fe308bd5cdcfa`), đưa lên tài khoản Netlify của người học (nhờ họ đăng nhập hoặc tạo tài khoản miễn phí khi cần), rồi nhờ họ thay ô Webhook URL bằng địa chỉ Netlify, giữ nguyên Secret Token.

Bot trả đúng thì báo: "Bot đã chạy trên Cloudflare. Bạn thử tắt máy tính rồi nhắn bot bằng điện thoại, bot vẫn trả lời."

## Bước 8. Lấy mã quản lý và bật phần người học đã chọn

Báo người học: "Bạn nhắn /id cho bot. Bot trả về một dãy số, đó là mã quản lý của bạn. Bạn vào lại Worker trên Cloudflare, thêm một Secret tên CATALOG_ADMIN_IDS_JSON, giá trị là ["dãy số đó"] (giữ nguyên ngoặc vuông và ngoặc kép), bấm Deploy rồi báo mình." Trước đó bỏ biến cùng tên khỏi `vars` trong `wrangler.json` theo mục "Bài 6" của `KHOI-TAO-BOT.md`.

Bật đúng phần người học chọn ở Bước 3, theo mục tương ứng của `KHOI-TAO-BOT.md`. Mỗi phần bật xong, đưa người học đúng một câu nhắn thử:

| Phần | Câu nhắn thử | Đạt khi |
| --- | --- | --- |
| Nhớ cuộc trò chuyện | "Tôi thích màu xanh lá." rồi "Tôi vừa nói mình thích màu gì?" | Bot trả xanh lá |
| Đọc ảnh | Gửi một ảnh PNG hoặc JPEG rõ chữ | Bot tả đúng nội dung ảnh |
| Nhóm Zalo | Mời bot vào nhóm, quản lý nhắn "@tên bot bật nhóm" | Bot xác nhận đã bật |
| Tài liệu, tin thoại, video | Ghi âm "Hai cộng ba bằng mấy?" | Bot trả 5 |
| Lịch nhắc và sao lưu | "Nhắc tôi sau 1 phút kiểm lịch" | Bot nhắc đúng giờ |

Phần không chọn thì giữ tắt. Báo người học: "Cài xong. Bước tiếp theo là dạy bot thông tin riêng của bạn, ở Bài 3 trên trang học. Bạn có thể gửi tài liệu cho mình ngay trong cuộc trò chuyện này."

## Bước 9. Dạy bot thông tin riêng (khi người học gửi tài liệu)

Người học gửi tệp, link hoặc chữ kèm câu lệnh ở Bài 3 trang học. Làm theo mục "Bài 7" của `KHOI-TAO-BOT.md` và `docs/nap-du-lieu.md`:

1. Đọc thật từng nguồn, báo phần đọc được và phần chưa đọc được.
2. Hỏi ai được tra thông tin này: chỉ người quản lý, hay mọi người nhắn bot. Thông tin nội bộ (giá nhập, lương, số điện thoại khách) không đưa vào phần mọi người tra được.
3. Trình bản sẽ nạp bằng lời thường, chờ người học duyệt, rồi mới nạp.
4. Nạp xong, đưa đúng 3 câu thử, mỗi câu một khối để sao chép: một câu về nội dung chính, một câu về chi tiết, một câu hỏi điều không có trong tài liệu. Dưới mỗi câu ghi ý trả lời cần có.

## Khi người học quay lại sau này

Người học mở AI trong thư mục bot và gửi một câu ngắn (thêm tài liệu, ngừng gửi ảnh, bật nhóm, sao lưu). Đọc `tien-do.md` trước, giữ nguyên bot, khoá và dữ liệu đang có, không cài lại phần đã chạy.
