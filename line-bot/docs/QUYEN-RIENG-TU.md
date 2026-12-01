# Thông báo quyền riêng tư cho chatbot LINE – BẢN NHÁP (cần giám đốc / người hiểu luật duyệt)

Mục đích: đáp ứng chỉ thị "không gửi dữ liệu khách vào AI nếu chưa có cơ sở xử lý và thông báo quyền riêng tư phù hợp". Đăng trên website (trang riêng, mỗi ngôn ngữ một trang) và dẫn link trong あいさつメッセージ **trước khi bật AI (giai đoạn B8)**.

## Bot thực sự lưu gì (đúng với mã nguồn)

| Dữ liệu | Lưu ở đâu | Bao lâu | Ghi chú |
|---|---|---|---|
| Mã người dùng LINE (userId, chuỗi ẩn danh của LINE) | Cloudflare Durable Object | Xóa sau 30 ngày không nhắn (`DATA_RETENTION_DAYS`) | Cần để biết khách đang ở chế độ bot hay nhân viên |
| Ngôn ngữ, chế độ (bot/nhân viên), 受付番号 4 số, bộ đếm chống spam, dịch vụ vừa hỏi | như trên | như trên | Không phải nội dung tin nhắn |
| Nội dung 2 lượt hỏi–đáp gần nhất | như trên | Tự bỏ sau 30 phút (`CONTEXT_TURNS`, `CONTEXT_TTL_MIN`); đặt `CONTEXT_TURNS = "0"` để không lưu | Chỉ khi bật AI, chỉ câu không nhạy cảm |
| Mã sự kiện webhook | như trên | 48 giờ | Chống trả lời trùng |
| Log hệ thống | Cloudflare Workers Logs | theo Cloudflare (gói Free: vài ngày) | Chỉ loại sự kiện, ý định, ngôn ngữ, thời gian xử lý, mã khách đã băm. **Không ghi nội dung tin nhắn** |

Không lưu: tên hiển thị, ảnh đại diện, số điện thoại, ảnh khách gửi (bot không tải ảnh). Nút "名前を表示" ở `/admin` hỏi LINE tại chỗ rồi bỏ, không lưu.
Không gửi cho AI: tin có số điện thoại, email, câu tự giới thiệu tên, ngày sinh, nội dung sức khỏe/dị ứng/thai sản, ảnh, tệp.
Xóa: khách gửi「データ削除 / xóa dữ liệu / delete my data / burahin ang data」, hoặc chặn tài khoản (unfollow) → xóa ngay. Nhân viên xóa được trong `/admin`.
Lịch sử chat trong LINE Official Account Manager là của LINE, không do bot quản lý.

## Cơ chế đồng ý đã có trong bot (theo rà soát ChatGPT 1/12)
- `AI_CONSENT = "required"` (mặc định): lần đầu khách hỏi câu bot không trả lời cố định được, bot gửi thông báo (gửi tới Anthropic, Mỹ; không gửi thông tin cá nhân; link `PRIVACY_URL`) + nút **AIで回答する / AIを使わない / スタッフに相談**.
- Chỉ khi khách bấm đồng ý mới gọi AI (bot trả lời luôn câu vừa hỏi, câu đó chỉ giữ tạm 10 phút). Lưu thời điểm + phiên bản thông báo (`AI_CONSENT_VERSION`); đổi nội dung → tăng phiên bản → hỏi lại mọi khách.
- Khách từ chối → không bao giờ gọi AI cho khách đó (vẫn có câu trả lời cố định và nhân viên). Khách gửi 「データ削除」 → xóa cả lựa chọn này.
- `PRIVACY_URL` trống → AI không chạy dù đã bật (trang /admin báo đỏ).

## Điểm pháp lý cần giám đốc xác nhận trước khi bật AI
1. **Gửi câu hỏi của khách tới Anthropic (Mỹ)** để tạo câu trả lời = cung cấp/ủy thác cho bên thứ ba ở nước ngoài theo 個人情報保護法 (Điều 28) → cần thông báo (và có thể cần đồng ý) kèm thông tin về nước nhận và chế độ bảo vệ dữ liệu. Kiểm điều khoản dữ liệu API hiện hành của Anthropic (lưu bao lâu, có dùng để huấn luyện hay không) trước khi viết vào thông báo.
2. Mã userId của LINE có thể là thông tin cá nhân khi đối chiếu được → nêu mục đích sử dụng.
3. Tin quảng cáo: bot không gửi tin chủ động (chỉ trả lời). Tin hàng loạt do nhân viên gửi trong OA Manager → chỉ gửi cho người đã kết bạn, có cách dừng nhận (chặn), không dùng nội dung cấm (美白, 永久, 治療…).

## Bản nháp thông báo (mỗi ngôn ngữ một trang)

### 日本語
**LINE公式アカウントにおける個人情報の取り扱い（自動応答）**
Yume Beauty Spa & NailのLINE公式アカウントでは、ご質問に自動でお答えするため、LINEのユーザー識別子、ご利用の言語、やりとりの状態（自動応答／スタッフ対応）を保存します。最後のご利用から30日で自動的に削除します。
お名前・お電話番号・メールアドレス・画像・健康に関する内容は、自動応答（AI）には送信しません。
［AI導入後に追記］自動応答で答えられないご質問は、回答作成のため、文章を米国のAnthropic社が提供するサービスに送信します。（送信先の国・保存期間・学習利用の有無は導入前に確認して記載）
「データ削除」と送信いただくと、自動応答に保存した情報を削除します。
お問い合わせ：Yume Beauty Spa & Nail　070-2813-6693

### Tiếng Việt
**Cách Yume xử lý thông tin trên LINE (trả lời tự động)**
Để trả lời tự động, tài khoản LINE của Yume Beauty Spa & Nail lưu mã người dùng LINE, ngôn ngữ bạn dùng và trạng thái trò chuyện (tự động / nhân viên). Thông tin tự xóa sau 30 ngày kể từ lần nhắn cuối.
Tên, số điện thoại, email, hình ảnh và thông tin sức khỏe không được gửi cho trợ lý tự động (AI).
[Thêm khi bật AI] Câu hỏi trợ lý tự động chưa trả lời được sẽ được gửi tới dịch vụ của công ty Anthropic (Mỹ) để soạn câu trả lời. (Ghi rõ nước nhận, thời gian lưu, có dùng để huấn luyện hay không sau khi kiểm tra.)
Nhắn "xóa dữ liệu" để xóa thông tin trợ lý tự động đã lưu.
Liên hệ: Yume Beauty Spa & Nail 070-2813-6693

### English
**How we handle your information on LINE (automated replies)**
To answer your questions automatically, Yume Beauty Spa & Nail's LINE account stores your LINE user ID, the language you use and the chat status (automated or staff). This is deleted automatically 30 days after your last message.
Names, phone numbers, email addresses, images and health information are not sent to the automated assistant (AI).
[Add when AI is enabled] Questions the assistant cannot answer are sent to a service provided by Anthropic (USA) to write a reply. (State the country, retention period and whether data is used for training after checking.)
Send "delete my data" to delete what the automated assistant has stored.
Contact: Yume Beauty Spa & Nail, 070-2813-6693

### Tagalog
**Paano namin hinahawakan ang inyong impormasyon sa LINE (automated na sagot)**
Para awtomatikong masagot ang inyong tanong, sine-save ng LINE account ng Yume Beauty Spa & Nail ang inyong LINE user ID, ang wikang ginagamit ninyo at ang status ng chat (automated o staff). Awtomatiko itong binubura 30 araw pagkatapos ng huli ninyong mensahe.
Hindi ipinapadala sa automated assistant (AI) ang pangalan, numero ng telepono, email, larawan at impormasyon tungkol sa kalusugan.
[Idagdag kapag naka-on ang AI] Ang mga tanong na hindi masagot ng assistant ay ipinapadala sa serbisyo ng Anthropic (USA) para gumawa ng sagot. (Isulat ang bansa, tagal ng pag-iimbak at kung ginagamit sa training pagkatapos suriin.)
I-send ang "burahin ang data" para burahin ang naka-save sa automated assistant.
Contact: Yume Beauty Spa & Nail, 070-2813-6693
