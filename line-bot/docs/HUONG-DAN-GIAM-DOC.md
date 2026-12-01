# Hướng dẫn giám đốc – Chatbot LINE Yume (YUME-LINE-AI-01)

Mọi phần mã, dữ liệu, ảnh, test đã làm sẵn trên nhánh `claude/line-ai-01`, thư mục `line-bot/`.
Giám đốc chỉ phải làm những bước **có ô vuông ☐** dưới đây (đăng nhập, bấm đồng ý, dán khóa). Không gửi khóa/mật khẩu qua chat, email hay ChatGPT.

Thứ tự: **Giai đoạn A** (làm ngay được, không cần code, ¥0) → giám đốc duyệt báo cáo → **Giai đoạn B** (bot tự động trả lời qua Cloudflare, AI bật sau cùng).

---

## Giai đoạn A – Rich Menu, câu trả lời tự động, chat tay trên PC và điện thoại

### A1. Đăng nhập LINE Official Account Manager trên máy tính (không cần cài LINE cho PC)
☐ Mở https://manager.line.biz → **LINEアカウントでログイン** → chọn **QRコードログイン** → mở LINE trên điện thoại, quét mã → bấm đồng ý trên điện thoại.
(Nếu không quét được: đăng nhập bằng email của LINE Business ID.)
Chat trên máy tính: https://chat.line.biz (cùng tài khoản).

### A2. Ứng dụng trên điện thoại
☐ Cài app **LINE公式アカウント** (LINE Official Account) → đăng nhập cùng tài khoản → bật thông báo chat.
PC và điện thoại xem **cùng một hộp chat**; trả lời ở máy nào cũng được.

### A3. Thêm quản lý (không chia sẻ mật khẩu)
☐ 設定 → **権限管理** → メンバーを追加 → quyền **運用担当者** (nếu không cho gửi tin hàng loạt: 運用担当者（配信権限なし）) → 「URLを発行」 → gửi URL cho quản lý; quản lý tự đăng nhập bằng LINE của mình.

### A4. Cài chế độ trả lời
☐ 設定 → **応答設定**:
- チャット: **オン** (nhân viên trả lời tay)
- 応答時間: 10:00–22:00 (ngoài giờ khách vẫn nhắn được, nhân viên trả lời hôm sau)
- あいさつメッセージ: **オン** → dán bản ở `docs/GIAI-DOAN-A-tra-loi-tu-dong.md` (mục あいさつメッセージ)
- 応答メッセージ: **オン** (từ khóa ở bước A6)
- Webhook: **オフ** (giai đoạn A chưa có bot)

### A5. Rich Menu 6 nút
☐ ホーム → **リッチメニュー** → 作成 → テンプレート: **大・6分割** → 画像をアップロード: `line-bot/richmenu/richmenu-ja.png` (2500×1686) → đặt hành động:

| Ô | Chữ trên ảnh | Loại (タイプ) | Nội dung |
|---|---|---|---|
| A | 01 メニュー・料金 | リンク | https://yumebeautyspa.com/menu/ |
| B | 02 WEB予約 | リンク | https://yumebeautyspa.com/#booking |
| C | 03 アクセス | リンク | https://www.google.com/maps?cid=10276560440520517902 |
| D | 04 営業時間 | テキスト | 営業時間 |
| E | 05 ネイル・フェイシャル相談 | テキスト | ネイル・フェイシャル相談 |
| F | 06 スタッフに相談 | テキスト | スタッフに相談 |

メニューバーのテキスト: **メニュー** · 表示期間: từ hôm nay, không giới hạn · メニューのデフォルト表示: 表示する → 保存.
(Ảnh tiếng Việt/Anh/Tagalog `richmenu-vi|en|tl.png` dùng ở giai đoạn B, bot tự đổi theo ngôn ngữ khách.)

### A6. Câu trả lời tự động theo từ khóa
☐ 応答メッセージ → 作成 → bật キーワード応答 → nhập từ khóa và dán các bong bóng chữ đúng như `docs/GIAI-DOAN-A-tra-loi-tu-dong.md` (mỗi ngôn ngữ một bong bóng, đã kiểm ≤ 500 chữ).
Lưu ý: LINE chỉ khớp khi khách gửi **đúng nguyên câu** từ khóa (vd. bấm nút D/E/F). Câu khách tự gõ → nhân viên trả lời tay.

### A7. Thử bằng tài khoản thử (không dùng khách thật)
☐ Dùng LINE cá nhân của giám đốc/quản lý: kết bạn @534zwthb → bấm đủ 6 nút → gửi "スタッフに相談" → trả lời thử từ **máy tính** rồi từ **điện thoại** → kiểm hai máy thấy cùng một cuộc trò chuyện.
Quy ước tránh trả lời trùng giữa PC và điện thoại: người nhận trả lời thì đánh dấu cuộc trò chuyện (要対応 → 対応済み, hoặc ghi chú) trước khi gõ.

---

## Giai đoạn B – Bot tự động (Cloudflare Worker) — làm sau khi giám đốc duyệt báo cáo

### B1. Bật Messaging API (KHÔNG tạo tài khoản LINE mới)
☐ LINE Official Account Manager → 設定 → **Messaging API** → **Messaging APIを利用する** → nhập tên/email nhà phát triển → **プロバイダー**: tạo mới, tên đề xuất `Yume Beauty Spa & Nail` → OK.
⚠ **Không đổi được provider sau khi chọn, và không gỡ liên kết Messaging API được** → kiểm tên kỹ trước khi bấm. Bật Messaging API **không** làm mất chat tay.
Sau bước này trang Messaging API hiện **Channel ID** và **Channel secret**.

### B2. Lấy Channel access token
☐ https://developers.line.biz/console/ → đăng nhập cùng LINE → chọn provider → kênh **Yume SPA** → tab **Messaging API設定** → **チャネルアクセストークン（長期）** → 発行.
Để mở sẵn tab này, chưa sao chép đi đâu cả.

### B3. Tài khoản Cloudflare (miễn phí)
☐ https://dash.cloudflare.com/sign-up → tạo tài khoản bằng email quán → xác minh email. Gói **Free**, không nhập thẻ.

### B4. Deploy (giám đốc hoặc Claude chạy, giám đốc chỉ đăng nhập + dán khóa)
Trên máy nhà, trong PowerShell:
```powershell
cd D:\DU_LIEU_GOC\03_CHUNG\GITHUB\yume-line-ai\line-bot
powershell -ExecutionPolicy Bypass -File tools\trien-khai.ps1
```
Script tự: kiểm giá khớp `menu-data.js` + chạy 92 test → cài thư viện → ☐ **mở trình duyệt để giám đốc đăng nhập Cloudflare** → deploy → ☐ **hỏi Channel secret** (dán từ B1) → ☐ **hỏi Channel access token** (dán từ B2) → tự tạo mật khẩu trang `/admin` của chủ và in ra **một lần** (giám đốc lưu vào trình quản lý mật khẩu).
Kết quả: địa chỉ dạng `https://yume-line-bot.<tên>.workers.dev`.
(Tùy chọn) Mật khẩu riêng cho từng nhân viên vào `/admin` – nhân viên chỉ nhận/trả khách, không đổi chế độ toàn bộ, không xóa dữ liệu, nhật ký ghi đúng tên:
```powershell
npx wrangler secret put ADMIN_USERS
```
dán dạng `quanly:<mật khẩu ≥12 ký tự>,naila:<mật khẩu>` (tự đặt, đưa riêng từng người).

### B5. Liên kết webhook (bước "chỉ cần liên kết là xong")
☐ LINE Developers → kênh → **Messaging API設定**:
- Webhook URL: `https://yume-line-bot.<tên>.workers.dev/webhook` → 更新 → **検証** (phải báo 成功)
- **Webhookの利用**: オン · **Webhookの再送**: オン · **エラーの統計情報**: オン
☐ LINE Official Account Manager → 応答設定:
- Webhook: **オン** · チャット: **オン** (giữ để nhân viên tiếp quản) · **応答メッセージ: オフ** (bot đã trả lời thay, để オン sẽ trả lời 2 lần) · あいさつメッセージ: giữ オン

Lúc này bot chạy chế độ **FAQ** (câu trả lời cố định, chưa có AI, ¥0).

### B6. Rich Menu theo ngôn ngữ (tùy chọn, nên làm)
```powershell
$env:LINE_CHANNEL_ACCESS_TOKEN = "<dán token B2>"
node tools/richmenu.mjs --apply
```
Script tạo 4 rich menu (ja/vi/en/tl), đặt bản tiếng Nhật làm mặc định và in dòng `RICHMENU_IDS = '...'` → dán vào `wrangler.toml`, đổi `RICHMENU_PER_LANGUAGE = "true"` → `npx wrangler deploy`. Đóng cửa sổ PowerShell sau khi xong (xóa token khỏi bộ nhớ).
☐ Rồi vào OA Manager → リッチメニュー → kết thúc (終了) rich menu tạo ở A5 (LINE khuyên mỗi rich menu chỉ quản lý ở một nơi).

### B7. Thử thật bằng tài khoản thử (trước khi cho khách dùng)
☐ Chạy bảng thử trong `YUME-LINE-AI-01-REVIEW.md` mục 3 trên LINE thật, cả PC và điện thoại. Đạt hết mới báo khách.

### B8. Bật AI (giám đốc đã chốt 1/12: `claude-sonnet-5-5`, ~¥1,000/tháng)
☐ Tạo tài khoản https://console.anthropic.com (email quán) → nạp tiền trước (prepaid, không trả sau) → **Spend limit tháng ~$6 (≈ ¥1,000)** trong mục Limits – đây là lớp chặn thứ hai, phòng khi bot có lỗi → tạo API key.
Rồi:
```powershell
npx wrangler secret put ANTHROPIC_API_KEY
```
Sửa `wrangler.toml`: `AI_PROVIDER = "anthropic"`, `BOT_MODE = "ai"` → `npx wrangler deploy`. Model và trần đã đặt sẵn:
- `AI_MODEL = "claude-sonnet-5-5"`, không suy nghĩ mở rộng, câu trả lời ngắn (≤ 600 token), cache dữ liệu quán.
- **Trần trong bot (lớp chặn thứ nhất):** `AI_MONTHLY_BUDGET_JPY = "1000"`, `AI_DAILY_BUDGET_JPY = "80"`, tỷ giá `AI_USD_JPY = "160"`. Bot cộng chi phí thật từng lần gọi; chạm trần là tự về câu trả lời cố định + nút gặp nhân viên, `/admin` hiện dòng cảnh báo đỏ. Hết tháng (hoặc qua ngày) tự chạy lại.
- Câu hỏi bot trả lời cố định được (giá, giờ, địa chỉ, đặt lịch…) **không** gọi AI → ¥0.
- Ước tính ~¥560/tháng với ~2.700 tin khách (~540 lần cần AI). Đổi model: sửa `AI_MODEL` (`claude-haiku-5-5` rẻ hơn ~20 lần).
- Tuần đầu: xem `/admin` mục chi phí (yên hôm nay / tháng, % cache trúng) để so với ước tính.
- **Quyền riêng tư (bắt buộc, theo rà soát ChatGPT 1/12):** ☐ đăng trang chính sách quyền riêng tư 4 ngôn ngữ trên website (nháp: `docs/QUYEN-RIENG-TU.md`; nhờ người hiểu luật xem) → điền link vào `PRIVACY_URL` trong `wrangler.toml`. **Chưa có `PRIVACY_URL` thì AI không chạy** (trang `/admin` báo đỏ). Khi có: lần đầu khách hỏi câu lạ, bot gửi thông báo "dùng AI thì tin nhắn gửi tới Anthropic (Mỹ)" kèm 2 nút **AIで回答する / AIを使わない**; chỉ khách bấm đồng ý mới được AI trả lời (bot trả lời luôn câu vừa hỏi). Đổi nội dung thông báo → tăng `AI_CONSENT_VERSION` để hỏi lại.
- ☐ Kiểm trong Anthropic Console: Spend limit là giới hạn cứng hay chỉ cảnh báo; thời gian lưu dữ liệu API (thường tới 30 ngày; Zero Data Retention phải xin riêng) → ghi vào trang chính sách.
- Lộ trình ChatGPT đề xuất: 12/12 chỉ FAQ + rich menu + chat tay → 12–18/12 theo dõi → 19/12 vẫn FAQ; AI chạy thử giới hạn khi đủ điều kiện → đánh giá sau 2–4 tuần.

---

## Vận hành hằng ngày: tiếp quản chat (PC và điện thoại)

1. Khách gõ **スタッフ / nhân viên / human / tao po** hoặc bấm **スタッフに相談** → bot báo "đã chuyển nhân viên" kèm **受付番号** 4 số (không hứa giờ trả lời; ngoài giờ báo "đã nhận tin, ngày làm việc tiếp theo") và **ngừng trả lời khách đó**.
2. Trang `https://yume-line-bot.<tên>.workers.dev/admin` (PC hoặc điện thoại) hiện khách ở trạng thái **未対応** (vàng; **đỏ** nếu chờ quá 15 phút trong giờ mở cửa).
3. Người trả lời bấm **対応開始** trước (để PC và điện thoại không cùng trả lời một khách) → mở chat (PC: chat.line.biz · điện thoại: app LINE公式アカウント) → trả lời tay. Bot **không chen vào** dù khách nhắn tiếp.
4. Xong việc: `/admin` → **自動応答に戻す**. Khách bấm nút "自動応答の再開を依頼" thì chỉ hiện **再開依頼** (xanh dương) – bot chưa tự bật lại, nhân viên xem rồi bấm. Trong lúc chờ, các nút rich menu (giá, giờ, địa chỉ…) vẫn trả lời khách.
5. Nhân viên muốn tự nhận một khách (khách không bấm gì): `/admin` → **名前を表示** để khớp tên LINE → **スタッフ対応にする**.
6. Dừng khẩn cấp toàn bộ bot (chỉ chủ): `/admin` → **停止**, hoặc OA Manager → 応答設定 → Webhook **オフ** (chat tay vẫn chạy bình thường).
7. Mọi thao tác ở `/admin` được ghi nhật ký (ai, lúc nào, làm gì, mã khách) 90 ngày.

Bot **không** tự biết nhân viên đã trả lời trong LINE (LINE không báo cho bot) → trạng thái tiếp quản luôn rõ ràng qua 受付番号 và trang `/admin`. Mặc định không tự bật lại AI theo thời gian (`HANDOFF_AUTO_RESUME_HOURS = "0"`). Muốn khách tự bật lại ngay như trước: `CUSTOMER_RESUME = "direct"`.

## Khi đổi giá / thông tin
- Giá: sửa `assets/js/menu-data.js` (nguồn duy nhất) → `node line-bot/tools/build-kb.mjs` → `cd line-bot; npm test` → `npx wrangler deploy`.
- Địa chỉ, giờ, thanh toán, link đặt lịch: `line-bot/src/facts.js` (hoặc `BOOKING_URL` trong `wrangler.toml` khi có link Square chính thức).
- Câu trả lời giai đoạn A: `node line-bot/tools/export-faq.mjs` rồi dán lại vào 応答メッセージ.
