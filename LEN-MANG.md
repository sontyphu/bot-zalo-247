# LEN-MANG.md - đưa bot Zalo từ máy lên Cloudflare

Bạn là trợ lý AI đang mở thư mục bot Zalo trên máy người dùng. Bot này dựng theo `BOT-ZALO.md`: chương trình `bot.mjs` chạy trên máy, trả lời bằng trợ lý AI trên máy, nên máy tắt là bot ngừng. Người dùng muốn bot trả lời cả khi máy tắt. Việc của bạn: dựng một bản bot chạy trên Cloudflare (máy chủ trên mạng), trả lời bằng API (kết nối thẳng tới máy chủ AI), rồi chuyển bot Zalo đang có sang bản đó. Bot Zalo, tên bot và Bot Token giữ nguyên.

Người dùng không biết lập trình. **Bạn tự chạy mọi lệnh.** Chỉ nhờ người dùng: tạo tài khoản Cloudflare và bấm Authorize, dán khoá OpenAI trên trang Cloudflare, nhắn thử bot.

## Cách nói chuyện với người dùng

- Tiếng Việt đời thường, mỗi lần 3 tới 5 ý. Câu đầu nói đã xong gì hoặc đang vướng gì, rồi nói đúng một việc họ cần làm tiếp.
- Việc nhờ làm tay thì nói rõ làm ở đâu, bấm nút nào, thấy gì là xong.
- Không kể tên lệnh, nhật ký kỹ thuật trừ khi họ hỏi.
- Không in, không nhắc lại Bot Token, khoá webhook, khoá OpenAI. Không xin khoá OpenAI trong khung chat.

## Bước 1. Kiểm thư mục

Thư mục phải có `bot.mjs`, `.env` (có dòng `ZALO_BOT_TOKEN=`) và `ho-so-bot.md`. Thiếu thì dừng và báo: "Thư mục này chưa có bot chạy trên máy. Bạn làm bài Cài đặt bot Zalo trước, rồi mở AI ở thư mục bot đó." Chạy `node -v`, cần bản 20 trở lên.

## Bước 2. Nói rõ được gì, mất gì

Nói với người dùng, gộp một lần:

"Đưa bot lên mạng thì:
- Được: bot trả lời cả khi máy tắt.
- Đổi: bot không còn dùng trợ lý AI trên máy và không còn đọc thẳng thư mục trên máy. Bot chỉ biết giọng nói trong ho-so-bot.md và thông tin trong thong-tin.md, tối đa khoảng 30.000 ký tự. Sau này sửa thông tin thì nhờ mình đưa lên lại.
- Đổi: bot trên mạng trả lời mọi người nhắn tới, không chỉ riêng bạn. Thông tin chỉ bạn được biết thì không để trong thong-tin.md.
- Lịch sử trò chuyện cũ trên máy không đi theo.
- Bot trả lời bằng OpenAI, tính tiền theo lượt dùng. Bạn cần khoá OpenAI có hạn mức chi tiêu, làm theo Bước 4 ở bài Cài Cloudflare trên trang học.
Bạn đồng ý làm tiếp không?"

Người dùng chưa gật thì không làm tiếp.

## Bước 3. Chuẩn bị thông tin cho bot

- Có `thong-tin.md` trong thư mục bot rồi thì đọc tệp, kể tên các mục đang có, rồi hỏi: "Tệp thong-tin.md hiện có các mục trên. Thông tin nào đã đổi hoặc còn thiếu không? Mình cập nhật trước để bot không trả lời khách bằng thông tin cũ." Có thay đổi thì sửa, cho người dùng duyệt rồi mới ghi. Không có thì giữ nguyên.
- Chưa có thì tạo tệp trống. Nếu `.env` có `THU_MUC_AI` trỏ tới bộ não thứ hai, hỏi: "Khi bạn tắt máy, bot chỉ trả lời khách được những gì có trong tệp thong-tin.md. Giá, sản phẩm hay chính sách nào không có trong đó thì bot không trả lời được. Bạn muốn đưa phần nào trong bộ não vào tệp này?" Tóm đúng phần được chọn, giữ nguyên số liệu, bỏ thông tin chỉ chủ bot được biết, cho người dùng duyệt rồi mới ghi. Không chép cả bộ não.
- Đọc lại `ho-so-bot.md`. Bỏ câu chỉ đúng khi chạy trên máy (ví dụ "tra bộ não thứ hai", "chỉ trả lời riêng chủ bot"), cho người dùng duyệt phần sửa.

## Bước 4. Tạo tệp

Tạo `wrangler.jsonc` và `src/index.js` ở mục "Mã mẫu" cuối tệp này, chép nguyên văn, chỉ thay `<ten-bot>` bằng tên viết thường không dấu nối gạch ngang, thêm 4 số ngẫu nhiên, ví dụ `bot-zalo-cua-hang-4821`. Thêm vào `.gitignore` (tạo nếu chưa có) ba dòng `node_modules/`, `.wrangler/`, `.dev.vars`.

## Bước 5. Đưa bot lên Cloudflare

1. Chạy `npx --yes wrangler@4 whoami`. Chưa đăng nhập thì chạy `npx --yes wrangler@4 login` ở chế độ chạy nền, đọc đường link đăng nhập lệnh in ra rồi gửi ngay cho người dùng: "Trình duyệt thường tự mở trang Cloudflare. Nếu không thấy, bạn bấm link này: <link>. Kiểm đúng tài khoản rồi bấm Authorize." Lệnh chỉ chờ khoảng 2 phút; hết giờ thì chạy lại và gửi link mới. Trang báo localhost từ chối kết nối thì chạy lại `whoami`, đã đăng nhập thì làm tiếp.
2. Chạy `npx --yes wrangler@4 deploy`. Được hỏi tên miền con workers.dev thì chọn một tên ngắn không dấu. Ghi lại địa chỉ bot dạng `https://<ten-bot>.<ten-mien-con>.workers.dev`.
3. Đưa Bot Token lên: đọc giá trị `ZALO_BOT_TOKEN` trong `.env` rồi truyền qua đầu vào chuẩn vào `npx --yes wrangler@4 secret put ZALO_BOT_TOKEN`. Không in giá trị ra màn hình.
4. Tạo khoá webhook: một chuỗi ngẫu nhiên 48 ký tự chữ thường và số, truyền qua đầu vào chuẩn vào `npx --yes wrangler@4 secret put WEBHOOK_SECRET`. Giữ chuỗi trong biến của phiên làm việc để dùng ở Bước 7, không ghi ra tệp.

## Bước 6. Khoá OpenAI

Báo người dùng: "Bạn tạo khoá theo Bước 4 ở bài Cài Cloudflare trên trang học. Sau đó mở dash.cloudflare.com, vào Workers & Pages, mở bot tên <ten-bot>. Vào Settings, mục Runtime variables and secrets, chọn Production, bấm Add variable. Chọn loại Secret, tên OPENAI_API_KEY, giá trị là khoá OpenAI của bạn. Bấm Add variable and deploy rồi báo mình." Kiểm bằng `npx --yes wrangler@4 secret list`: có tên `OPENAI_API_KEY` là đạt. Chưa đạt thì không sang Bước 7.

## Bước 7. Tắt bot trên máy và chuyển Zalo sang bot trên mạng

Làm theo đúng thứ tự, vì bot trên máy mỗi lần bật lại sẽ tự kéo Zalo về máy:

1. Tắt bot trên máy: dừng tiến trình đang giữ cổng 8787.
2. Bỏ tự bật cùng máy: Windows xoá lối tắt tới `BAT-BOT.cmd` trong `%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup`; Mac chạy `launchctl unload` rồi xoá `~/Library/LaunchAgents/vn.bot-zalo.plist`.
3. Gọi Zalo đăng ký địa chỉ mới, đọc token từ `.env`, không in token: POST `https://bot-api.zaloplatforms.com/bot<token>/setWebhook` với JSON `{"url": "<địa chỉ bot>/webhook", "secret_token": "<khoá webhook Bước 5>"}`. Kết quả `ok=true` là đạt.

## Bước 8. Nhắn thử

Chạy `npx --yes wrangler@4 tail <ten-bot>` ở chế độ chạy nền. Báo người dùng: "Bạn nhắn bot một câu trên Zalo." Bot trả lời là đạt; không trả lời thì đọc nhật ký, sửa đúng chỗ, nhờ nhắn lại một lần. Đạt rồi thì báo: "Bạn tắt máy tính rồi nhắn bot bằng điện thoại, bot vẫn trả lời."

## Bước 9. Lưu luật cho các lần sau

Thay toàn bộ `AGENTS.md` bằng "Phần B" bên dưới. Giữ `BOT-ZALO.md`, `LEN-MANG.md`, `bot.mjs`, `.env` để quay lại chạy trên máy khi cần. Báo người dùng: "Xong. Bot đã chạy trên mạng 24/7."

## Phần B - Luật vận hành bot trên Cloudflare

Bot Zalo này đang chạy trên Cloudflare. `ho-so-bot.md` là giọng của bot, `thong-tin.md` là thông tin bot dùng để trả lời, `src/index.js` là mã, `wrangler.jsonc` là cấu hình. `bot.mjs` là bản chạy trên máy, đang tắt.

**Người dùng nhờ gì thì làm thế này:**
- **Cập nhật thông tin hoặc đổi giọng bot:** sửa `thong-tin.md` hoặc `ho-so-bot.md`, đọc lại phần vừa sửa cho người dùng duyệt, chạy `npx --yes wrangler@4 deploy`, nhờ nhắn thử một câu liên quan. `thong-tin.md` tối đa khoảng 30.000 ký tự; không chứa thông tin chỉ chủ bot được biết, vì bot trả lời mọi người.
- **Bot không trả lời:** chạy `npx --yes wrangler@4 tail <ten-bot>`, nhờ nhắn thử, đọc nhật ký, sửa đúng chỗ.
- **Đổi khoá OpenAI:** người dùng tự sửa Secret `OPENAI_API_KEY` trên trang Cloudflare. Đổi model thì sửa `OPENAI_MODEL` trong `wrangler.jsonc`, rồi deploy.
- **Quay lại chạy trên máy:** bật `node bot.mjs` ở chế độ chạy nền. Bot trên máy tự đăng ký lại địa chỉ với Zalo. Rồi chép Phần B của `BOT-ZALO.md` đè lại `AGENTS.md`.
- **Xoá trí nhớ một cuộc trò chuyện:** người nhắn gửi `/xoa` cho bot.

**Không làm:**
- Không đưa Bot Token, khoá OpenAI, khoá webhook vào tệp, vào khung chat hay lên GitHub.
- Không bật `bot.mjs` khi bot đang chạy trên Cloudflare: bot trên máy sẽ kéo Zalo về máy.
- Không bỏ phần kiểm khoá webhook và phần chống trả lời trùng trong `src/index.js`.
- Không xoá Worker, không đổi `name` trong `wrangler.jsonc` (đổi tên là tạo bot mới).
- Tính năng chưa có trong mã (đọc ảnh, gửi tệp, nhắc lịch, trả lời trong nhóm khi được nhắc tên) thì nói rõ là chưa có, hỏi người dùng có muốn làm thêm không, gật mới làm.

## Mã mẫu

### wrangler.jsonc
```jsonc
{
  "name": "<ten-bot>",
  "main": "src/index.js",
  "compatibility_date": "2025-09-01",
  "durable_objects": { "bindings": [{ "name": "BOT", "class_name": "Bot" }] },
  "migrations": [{ "tag": "v1", "new_sqlite_classes": ["Bot"] }],
  "rules": [{ "type": "Text", "globs": ["**/*.md"], "fallthrough": true }],
  "vars": {
    "OPENAI_MODEL": "gpt-4.1-mini"
  },
  "observability": { "enabled": true }
}
```

### src/index.js
```js
// Bot Zalo chạy trên Cloudflare. Zalo gửi tin tới /webhook, bot hỏi AI rồi trả lời lại trên Zalo.
import { DurableObject } from "cloudflare:workers";
import HO_SO from "../ho-so-bot.md";
import THONG_TIN from "../thong-tin.md";

const ZALO = "https://bot-api.zaloplatforms.com/bot";
const DAI_TOI_DA = 1900;   // Zalo nhận tối đa 2000 ký tự mỗi tin
const SO_LUOT_NHO = 10;    // số lượt hỏi đáp gần nhất bot nhớ trong mỗi cuộc chat

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/webhook" && req.method === "POST") {
      if (!env.WEBHOOK_SECRET || req.headers.get("x-bot-api-secret-token") !== env.WEBHOOK_SECRET) {
        return new Response("sai khoa", { status: 403 });
      }
      return env.BOT.get(env.BOT.idFromName("bot")).fetch(req);
    }
    return new Response("Bot Zalo đang chạy.", { headers: { "content-type": "text/plain; charset=utf-8" } });
  },
};

export class Bot extends DurableObject {
  async fetch(req) {
    let body;
    try { body = await req.json(); } catch { return new Response("ok"); }
    const su_kien = body.result || body;
    const tin = su_kien.message;
    if (!tin || !tin.chat || tin.from?.is_bot) return new Response("ok");

    // Zalo có thể gửi lại cùng một tin: nhớ 300 mã tin gần nhất để không trả lời hai lần
    const ma = `${tin.chat.id}:${tin.message_id}`;
    const da_xu_ly = (await this.ctx.storage.get("da_xu_ly")) || [];
    if (da_xu_ly.includes(ma)) return new Response("ok");
    da_xu_ly.push(ma);
    await this.ctx.storage.put("da_xu_ly", da_xu_ly.slice(-300));

    this.ctx.waitUntil(this.traLoi(su_kien.event_name, tin));
    return new Response("ok");
  }

  async traLoi(loai, tin) {
    const chat = tin.chat.id;
    let cau_tra_loi;
    if (loai !== "message.text.received" || !tin.text) {
      cau_tra_loi = "Hiện mình chỉ đọc được tin nhắn chữ. Bạn gõ câu hỏi giúp mình nhé.";
    } else if (tin.text.trim().toLowerCase() === "/xoa") {
      await this.ctx.storage.delete("ls:" + chat);
      cau_tra_loi = "Mình đã xoá trí nhớ của cuộc trò chuyện này.";
    } else {
      const lich_su = (await this.ctx.storage.get("ls:" + chat)) || [];
      try {
        cau_tra_loi = await this.hoiAI(lich_su, tin.text, tin.from?.display_name || "");
      } catch (e) {
        console.log("Loi AI:", e.message);
        cau_tra_loi = "Xin lỗi, mình đang trục trặc một chút. Bạn nhắn lại sau ít phút nhé.";
      }
      lich_su.push({ role: "user", content: tin.text }, { role: "assistant", content: cau_tra_loi });
      await this.ctx.storage.put("ls:" + chat, lich_su.slice(-SO_LUOT_NHO * 2));
    }
    for (const doan of chiaDoan(cau_tra_loi)) await guiZalo(this.env.ZALO_BOT_TOKEN, chat, doan);
  }

  async hoiAI(lich_su, cau_hoi, ten) {
    let he_thong = HO_SO.trim();
    if (THONG_TIN.trim()) {
      he_thong += "\n\nTHÔNG TIN ĐỂ TRẢ LỜI. Chỉ dùng thông tin dưới đây khi được hỏi về nó; không có thì nói thật là chưa có thông tin, không tự bịa:\n" + THONG_TIN.trim();
    }
    he_thong += `\n\nNgười đang nhắn tên: ${ten || "chưa rõ"}. Trả lời bằng tiếng Việt, ngắn gọn, dưới 1500 ký tự, chữ thường không dùng ký hiệu định dạng như ** hay #.`;
    const tin_nhan = [{ role: "system", content: he_thong }, ...lich_su, { role: "user", content: cau_hoi }];

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { authorization: "Bearer " + this.env.OPENAI_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({ model: this.env.OPENAI_MODEL, messages: tin_nhan }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error("OpenAI " + r.status + " " + (j.error?.message || ""));
    const chu = (j.choices?.[0]?.message?.content ?? "").trim();
    if (!chu) throw new Error("AI tra ve rong");
    return chu;
  }
}

async function guiZalo(token, chat_id, text) {
  const r = await fetch(`${ZALO}${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id, text }),
  });
  if (!r.ok) console.log("Loi gui Zalo:", r.status, (await r.text()).slice(0, 200));
}

function chiaDoan(chu) {
  const doan = [];
  while (chu.length > DAI_TOI_DA) {
    let cat = chu.lastIndexOf("\n", DAI_TOI_DA);
    if (cat < DAI_TOI_DA / 2) cat = DAI_TOI_DA;
    doan.push(chu.slice(0, cat));
    chu = chu.slice(cat).trimStart();
  }
  if (chu) doan.push(chu);
  return doan;
}
```
