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
| A | 01 メニュー・料金 | リンク | https://yumebeautyspa.com/#menu-list (bảng menu trượt trên trang chủ; **không** dùng /menu/ – trang bản in / tải PDF, giám đốc 1/12) |
| B | 02 WEB予約 | リンク | https://yumebeautyspa.com/#booking |
| C | 03 アクセス | リンク | https://www.google.com/maps?cid=10276560440520517902 |
| D | 04 営業時間 | テキスト | 営業時間 |
| E | 05 ネイル・フェイシャル相談 | テキスト | ネイル・フェイシャル相談 |
| F | 06 スタッフに相談 | テキスト | スタッフに相談 |

メニューバーのテキスト: **メニュー** · 表示期間: từ hôm nay, không giới hạn · メニューのデフォルト表示: 表示する → 保存.
(Ảnh tiếng Việt/Anh/Tagalog `richmenu-vi|en|tl.png` dùng ở giai đoạn B, bot tự đổi theo ngôn ngữ khách.)

### A6. Câu trả lời tự động theo từ khóa
☐ 応答メッセージ → 作成 → bật キーワード応答 → nhập từ khóa và dán các bong bóng chữ. **Nguồn hiện dùng:** `docs/line/tra-loi-tu-dong.json` trong repo web (4 ngôn ngữ, khách tự chọn, đã áp dụng trên LINE 1/12; link menu = `#menu-list`). `docs/GIAI-DOAN-A-tra-loi-tu-dong.md` là bản nháp cũ, không dùng nữa.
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
Script tự: kiểm giá khớp `menu-data.js` + chạy 133 test → cài thư viện → ☐ **mở trình duyệt để giám đốc đăng nhập Cloudflare** → deploy → ☐ **hỏi Channel secret** (dán từ B1) → ☐ **hỏi Channel access token** (dán từ B2) → tự tạo mật khẩu trang `/admin` của chủ và in ra **một lần** (giám đốc lưu vào trình quản lý mật khẩu).
Kết quả: địa chỉ dạng `https://yume-line-bot.<tên>.workers.dev`.
### B4b. Khai nhân viên và kỹ năng (chia khách móng / da mặt theo ngôn ngữ)
Mỗi nhân viên có mật khẩu riêng vào `/admin` và khai mình phụ trách **chủ đề** nào và **ngôn ngữ** nào. Danh sách nằm trong secret `ADMIN_USERS` trên Cloudflare (không nằm trong GitHub).

Mỗi người một mục, các mục cách nhau bằng dấu phẩy:
```
ten:matkhau:kynang
```
- **ten**: chữ thường không dấu, số, `-` `_` (tối đa 20 ký tự), vd. `lan`, `minh`, `quanly`. Không dùng `owner`.
- **matkhau**: tự đặt, **≥ 12 ký tự**, chỉ chữ và số (không có `:` hay `,`), đưa riêng từng người.
- **kynang**: nối bằng `+`. Chủ đề `nail` (móng) / `skin` (da mặt); ngôn ngữ `ja` `vi` `en` `tl`. Không ghi chủ đề = cả hai; không ghi ngôn ngữ = cả bốn; `all` = tất cả.

Ví dụ (thay `<mk…>` bằng mật khẩu thật):
```
lan:<mk1>:nail+vi+ja,minh:<mk2>:skin+ja+en,quanly:<mk3>:all
```
= Lan: khách hỏi móng nói tiếng Việt hoặc tiếng Nhật · Minh: khách hỏi da mặt nói tiếng Nhật hoặc tiếng Anh · Quản lý: mọi khách.

Đặt (hoặc sửa) danh sách:
```powershell
npx wrangler secret put ADMIN_USERS
```
→ dán **toàn bộ** danh sách (lệnh này ghi đè, không cộng thêm) → Enter. Không cần deploy lại.

**Thêm nhân viên mới:** dán lại danh sách cũ + `,ten:matkhau:kynang` của người mới. **Cho nghỉ:** dán lại danh sách bỏ người đó – mật khẩu hết hiệu lực ngay, khách đang giao cho người đó tự về hộp chung. Danh sách đầy đủ nên lưu trong trình quản lý mật khẩu của giám đốc (Cloudflare không cho xem lại secret).

Kiểm tra: đăng nhập `/admin` bằng mật khẩu chủ → bảng **担当者 / Nhân viên và kỹ năng** liệt kê từng người và kỹ năng; mục khai sai (mật khẩu ngắn, kỹ năng lạ) hiện dòng đỏ `ADMIN_USERS: …`.
Quyền nhân viên: nhận / trả / giao khách. Chỉ chủ (`ADMIN_TOKEN`) đổi chế độ toàn bộ và xóa dữ liệu. Mọi thao tác ghi nhật ký đúng tên.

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
Script tạo 4 rich menu **cỡ nhỏ 2500×843, 6 nút 2 hàng** (giám đốc 2/12: menu lớn chiếm nhiều màn hình; ảnh `richmenu/richmenu-<lang>.png`) (ja/vi/en/tl; ô メニュー・料金 trả lời bảng giá ngay trong LINE kèm nút từng nhóm, trang web chỉ là nút cuối – giám đốc 3/12), đặt bản tiếng Nhật làm mặc định và in dòng `RICHMENU_IDS = '...'` → dán vào `wrangler.toml`, đổi `RICHMENU_PER_LANGUAGE = "true"` → `npx wrangler deploy`. Đóng cửa sổ PowerShell sau khi xong (xóa token khỏi bộ nhớ).
☐ Rồi vào OA Manager → リッチメニュー → mở "Yume メニュー小（3分割）" (rich menu giai đoạn A đang chạy từ 2/12 16:00) → 編集 → đổi ngày giờ kết thúc về lúc này → 保存 (OA Manager không có nút 終了; LINE khuyên mỗi rich menu chỉ quản lý ở một nơi).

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
   Khách bấm **tư vấn móng / da mặt** (ネイルの相談 · 肌の相談 · Tư vấn móng · Tư vấn da mặt · Nail advice · Skin advice · Tungkol sa kuko · Tungkol sa balat) → bot gửi đúng 2 bong bóng của giai đoạn A bằng ngôn ngữ của khách, rồi cũng chuyển sang nhân viên, có ghi **chủ đề**.
2. Trang `https://yume-line-bot.<tên>.workers.dev/admin` (PC hoặc điện thoại). Nhân viên mở ra là tab **自分の担当 / Khách của tôi**: khách giao cho mình + khách chưa giao có chủ đề và ngôn ngữ đúng kỹ năng của mình + khách không ai có kỹ năng phù hợp (để không sót). Tab **すべて / Tất cả** thấy hết; ô **Chủ đề / Ngôn ngữ** để lọc. Mỗi dòng ghi chủ đề (ネイル / Móng · 肌 / Da mặt · chưa rõ), ngôn ngữ và người phụ trách. Khách chờ hiện **未対応** (vàng; **đỏ** nếu chờ quá 15 phút trong giờ mở cửa).
3. Người trả lời bấm **対応開始** trước (để PC và điện thoại không cùng trả lời một khách; người bấm thành **người phụ trách**) → mở chat (PC: chat.line.biz · điện thoại: app LINE公式アカウント) → trả lời tay. Bot **không chen vào** dù khách nhắn tiếp. Khách vào từ nút tư vấn không có 受付番号 trong chat → bấm **名前を表示** để tìm đúng cuộc chat.
4. Không đúng người (vd. khách hỏi da mặt mà mình phụ trách móng): chọn tên ở ô **担当変更 / Giao** → khách sang hộp người đó, chờ người đó bấm **対応開始**. Chọn "Chưa giao" để trả về hộp chung.
5. Xong việc: `/admin` → **自動応答に戻す** (người phụ trách được giữ cho lần sau). Khách bấm nút "自動応答の再開を依頼" thì chỉ hiện **再開依頼** (xanh dương) – bot chưa tự bật lại, nhân viên xem rồi bấm. Trong lúc chờ, các nút rich menu (giá, giờ, địa chỉ…) vẫn trả lời khách.
6. Nhân viên muốn tự nhận một khách (khách không bấm gì): `/admin` → **名前を表示** để khớp tên LINE → **スタッフ対応にする**.
7. Dừng khẩn cấp toàn bộ bot (chỉ chủ): `/admin` → **停止**, hoặc OA Manager → 応答設定 → Webhook **オフ** (chat tay vẫn chạy bình thường).
8. Mọi thao tác ở `/admin` được ghi nhật ký (ai, lúc nào, làm gì, mã khách) 90 ngày.
9. **返信テンプレ / Câu mẫu** (nút trên mỗi dòng khách, giám đốc 2/12): chọn câu bot đã soạn sẵn (bảng giá, dịch vụ khách vừa hỏi, giờ nhận cuối, ưu đãi lần đầu, tháo gel, giờ mở cửa, địa chỉ, bãi xe, thanh toán, sửa móng nứt, tư vấn móng / da mặt) và **ngôn ngữ gửi**. Mặc định = ngôn ngữ của khách + câu khách vừa hỏi; chọn tiếng khác thì trang báo đỏ. Mỗi bản đúng **một** ngôn ngữ, giá lấy từ menu. Bấm **コピー / Chép** rồi dán vào chat LINE (miễn phí). Nút **LINEで送信 / Gửi cho khách** chỉ hiện khi giám đốc đặt `ADMIN_SEND = "push"` trong `wrangler.toml`: phải tích 確認, gửi qua Push API, **mỗi bong bóng tính 1 tin** vào hạn mức gói LINE (gói miễn phí 200 tin/tháng; trang hiện số đã dùng), bấm 2 lần trong 1 phút không gửi trùng. Câu AI đã trả lời trước đó không xem lại bằng tiếng khác được (phải gọi AI thêm).

### Ngôn ngữ trả lời (giám đốc 2/12 khuya)
- **Mỗi câu trả lời tự động chỉ một ngôn ngữ**, đúng tiếng khách nhắn: 日本語 · Tiếng Việt · English · Tagalog, không kèm bản dịch. Được giữ nguyên: tên dịch vụ tiếng Nhật đúng như menu, mã dịch vụ, giá, giờ, link, tên riêng (PayPay, Google Maps…); câu Tagalog giữ tên dịch vụ tiếng Anh. Câu AI viết được kiểm từng câu trước khi gửi: sai tiếng hoặc trộn tiếng → **không gửi**, thay bằng câu "chưa trả lời được, mời gặp nhân viên" đúng tiếng của khách.
- **Khách nhắn tiếng khác 4 tiếng** (Hàn, Trung…): bot dùng tiếng đang dùng với khách đó; khách mới → ngôn ngữ cài trong LINE của khách nếu là ja / vi / tl, còn lại tiếng Anh; không có → tiếng Nhật. Chữ Hán đứng một mình được tính là tiếng Nhật.
- **Khách hỏi "nói được tiếng … không?"** (英語話せますか · Do you speak Japanese? · Nói tiếng Việt được không / noi tieng viet dc ko · Marunong ba kayo mag-Tagalog? – nhận cả không dấu, viết sai): bot đổi sang tiếng đó, xác nhận bằng chính tiếng đó (tại tiệm phục vụ tiếng Nhật, tiếng Việt; tiếng Anh qua công cụ dịch) và **nhớ** cho các tin sau. Câu mơ hồ ("ok", tên dịch vụ katakana, "Premium?") giữ tiếng đã chọn; khách **viết rõ cả câu bằng tiếng khác** thì đổi theo câu đó. Câu kể ("I don't speak Japanese", "日本語わかりません") không làm đổi tiếng. Hỏi tiếng ngoài 4 tiếng → xin lỗi lịch sự, báo hỗ trợ 4 tiếng (bằng tiếng khách đang viết; viết bằng chữ Hàn / Trung / Thái → tiếng Anh). Đang nhân viên xử lý thì bot vẫn im, chỉ ghi ngôn ngữ mới lên `/admin`.
- Nút chọn ngôn ngữ trong lời chào vẫn như cũ (khách bấm = chọn, bot nhớ). `/admin` ghi nguồn ngôn ngữ: khách tự chọn / khách hỏi đổi tiếng / theo tin khách viết / theo hồ sơ LINE / mặc định.
- Câu tiếng Tagalog do Claude dịch, **chưa có người bản xứ duyệt**. Menu đổi câu tiếng Anh thì phần đó tự dùng câu Tagalog chung cho tới khi dịch lại (`npm test` in ra mục cần dịch lại).

Chủ đề: nút tư vấn ghi chắc chắn; câu khách tự gõ (gel, ネイル, 肌, da mặt, skin, kuko…) chỉ ghi khi khách chưa có chủ đề.

Bot **không** tự biết nhân viên đã trả lời trong LINE (LINE không báo cho bot) → trạng thái tiếp quản luôn rõ ràng qua 受付番号 và trang `/admin`. Mặc định không tự bật lại AI theo thời gian (`HANDOFF_AUTO_RESUME_HOURS = "0"`). Muốn khách tự bật lại ngay như trước: `CUSTOMER_RESUME = "direct"`.

### Trả lời ngay trong LINE (giám đốc 3/12: "toàn nhảy link web")
Chốt với ChatGPT (`docs/chatgpt-ket-qua-YUME-LINE-UX-01.md`): **LINE để hỏi đáp, Square để đặt lịch, nhân viên lo phần bot không chắc.**
- Bot trả lời thẳng câu khách hỏi; **không tự gắn link** web vào câu trả lời. Link chỉ nằm ở nút khách tự chọn (WEB予約, xem menu trên web là nút cuối). Câu hỏi cách đặt lịch vẫn có link đặt lịch.
- Hỏi giá một vùng lông (ワキ, VIO, chân…) → chỉ trả vùng đó + điều kiện chính (chỉ nhận nữ, không phải y tế, kết quả tùy người, cạo trước, VIO từ 16 tuổi); đầy đủ ở nút **注意事項 / Lưu ý**. Nam hỏi triệt lông → báo chỉ nhận nữ, mời nail / facial.
- Địa chỉ, bãi xe → kèm **tin bản đồ của LINE** (mở ngay trong chat), không dán link Google Maps.
- Hỏi còn chỗ → 2 nút: **WEB予約で空きを見る** (khách tự xem) hoặc **スタッフに確認** (chuyển nhân viên, `/admin` ghi `availability`). Bot nói rõ đây là **yêu cầu xem chỗ, chưa phải đặt lịch**; không dùng chữ 仮予約.
- Bot chưa hiểu: lần 1 hỏi lại kèm ví dụ + nút; **lần 2 liên tiếp trong 10 phút → tự chuyển nhân viên** (`/admin` ghi `unknown`), khách không phải gửi lại. Hỏi câu khác bot trả lời được thì đếm lại từ đầu.
- Rich menu giai đoạn A (OA Manager, không có bot) phải sửa tay theo cùng hướng: ô メニュー・料金 và お問い合わせ đổi sang テキスト, viết lại câu trả lời tự động bỏ link – phần này phiên chính làm trên `docs/line/tra-loi-tu-dong.json` của repo web.

## Khi đổi giá / thông tin
- Giá: sửa `assets/js/menu-data.js` (nguồn duy nhất) → `node line-bot/tools/build-kb.mjs` → `cd line-bot; npm test` → `npx wrangler deploy`.
- Địa chỉ, giờ, thanh toán, link đặt lịch: `line-bot/src/facts.js` (hoặc `BOOKING_URL` trong `wrangler.toml` khi có link Square chính thức).
- Câu trả lời giai đoạn A: `node line-bot/tools/export-faq.mjs` rồi dán lại vào 応答メッセージ.
- Câu tư vấn móng / da mặt và câu chọn ngôn ngữ của bot = nguyên văn `docs/line/tra-loi-tu-dong.json` (repo web). Sửa JSON đó → `cd line-bot; node tools/build-consult.mjs` (tự lấy `docs/line/tra-loi-tu-dong.json` khi có trong cùng repo; nhánh chưa có thì thêm `--from <đường dẫn tệp JSON>`) → `npm run check` → `npx wrangler deploy`. `npm run check` báo lỗi nếu bot lệch với JSON.
