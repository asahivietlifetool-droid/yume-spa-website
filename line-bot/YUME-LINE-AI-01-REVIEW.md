# YUME-LINE-AI-01-REVIEW — Chatbot LINE đa ngôn ngữ, Yume Beauty Spa & Nail

Ngày: 1/12/2026 · Người làm: Claude (phiên phụ) · Nhánh: `claude/line-ai-01` · Thư mục: `line-bot/`
Báo cáo này không chứa khóa API, mật khẩu, dữ liệu khách hay thông tin đăng nhập → gửi được cho ChatGPT rà soát.

**Trạng thái:** mã + dữ liệu + Rich Menu + HUMAN_HANDOFF + test đã xong và chạy đạt trên máy. **Chưa** bật gì trên LINE/Cloudflare/Anthropic (đúng quyền hạn: chưa có tài khoản thử, chưa được kích hoạt AI cho khách thật, chưa đăng ký gói trả phí). Giám đốc làm các bước ☐ ở mục 7 là chạy được.

---

## 1. Kiến trúc

```
Khách (LINE app, PC hoặc điện thoại)
   │  tin nhắn / bấm Rich Menu
   ▼
LINE Official Account @534zwthb (tài khoản hiện tại, không tạo mới)
   │  Messaging API → Webhook (POST, có chữ ký x-line-signature)
   ▼
Cloudflare Worker "yume-line-bot" (gói Free)
   1. Kiểm chữ ký HMAC-SHA256 bằng Channel secret → sai: 401
   2. Trả 200 ngay, xử lý nền (LINE không gửi lại)
   3. Durable Object (SQLite, 1 bản duy nhất → nhất quán khi PC + điện thoại cùng lúc):
      chống trùng webhookEventId · chống spam · trạng thái bot/nhân viên · hạn mức AI · số liệu chất lượng
   4. HUMAN_HANDOFF: khách đang ở chế độ nhân viên → bot im (không AI, không chen vào)
   5. Bộ định tuyến 4 ngôn ngữ (không cần AI): giá, thời gian, giờ nhận cuối, tháo gel, nối móng,
      địa chỉ, giờ, đặt lịch, thanh toán, ưu đãi lần đầu, head spa/paragel, chuyển nhân viên…
      Giá chỉ lấy từ assets/js/menu-data.js (= YumeSpa Menu.docx), sinh tự động, test kiểm khớp 100%.
   6. Lọc an toàn: số điện thoại / email / tên / sức khỏe / ảnh → KHÔNG gửi AI, trả câu cố định
   7. Câu lạ → (giai đoạn B, khi giám đốc duyệt) Claude API, có trần chi phí, hết giờ 15 giây,
      kiểm câu AI: giá/giờ/link phải có trong dữ liệu, không từ cấm, đúng ngôn ngữ → sai thì câu dự phòng
   ▼
LINE Reply API (miễn phí, không tính vào hạn mức tin) → khách
   +  /admin (PC/điện thoại): bật lại tự động, chuyển nhân viên, dừng khẩn cấp, xem chất lượng 7 ngày
```

- Không dùng Push API (tốn hạn mức) → bot chỉ trả lời khi khách nhắn. Tin quảng cáo vẫn do nhân viên gửi tay trong OA Manager.
- Khóa (Channel secret, access token, ADMIN_TOKEN, ANTHROPIC_API_KEY) chỉ nằm trong **Cloudflare Secrets**, không có trong GitHub/HTML (`wrangler.toml` chỉ có giá trị giả/để trống).
- Chế độ toàn cục: `off` (bot im, nhân viên chat tay hết) · `faq` (mặc định, không AI, ¥0) · `ai`.
- Rich Menu 6 ô × 4 ngôn ngữ; giai đoạn B bot tự gắn rich menu đúng ngôn ngữ khách.

## 2. Chi phí

### Cố định (hằng tháng)
| Hạng mục | Gói | Chi phí | Ghi chú |
|---|---|---|---|
| LINE Official Account | コミュニケーションプラン (miễn phí) | **¥0** | Tin **Reply** không tính vào hạn mức; bot không gửi Push. 200 tin chủ động/tháng cho broadcast tay. Cần broadcast nhiều: ライト ¥5,000 (5.000 tin) / スタンダード ¥15,000 (30.000 tin). Giá tin vượt mức ở Nhật đã đổi từ 1/10/2026 → kiểm lại trước khi nâng gói. |
| Cloudflare Workers + Durable Objects | Free | **¥0** | 100.000 yêu cầu/ngày; Durable Objects SQLite: 100.000 yêu cầu/ngày, 5 GB. Quán nhỏ dùng < 1%. |
| Tên miền / máy chủ | dùng `*.workers.dev` | **¥0** | |
| **Tổng giai đoạn A và B (chưa AI)** | | **¥0/tháng** | |

Chỉ phát sinh nếu: vượt free Cloudflare hoặc gặp giới hạn 10 ms CPU/lần của gói Free → Workers Paid **$5/tháng (~¥750)**.

### Phát sinh (chỉ khi bật AI ở giai đoạn B, sau khi giám đốc duyệt)
Ước tính (tỷ giá giả định ~¥150/USD; giá theo bảng Anthropic hiện hành – kiểm lại khi bật):

| Model | Mỗi lần AI trả lời | 540 lần/tháng (≈30 khách/ngày × 3 tin, 20% câu lạ) |
|---|---|---|
| `claude-opus-5-5` (mặc định trong mã) | ~$0,01 (cache trúng) – $0,045 (không trúng) ≈ ¥1,5–7 | ~$5–24 ≈ ¥800–3.600 |
| `claude-haiku-5-5` (đổi 1 dòng `AI_MODEL`) | ~$0,001 ≈ ¥0,2 | ~$0,5 ≈ ¥80 |

Cơ sở: lời dặn + dữ liệu menu ~5.000 token (cache 5 phút), câu trả lời + suy nghĩ ~300–800 token, effort `low`.
**Trần cứng trong bot:** `AI_MONTHLY_BUDGET_USD = 10` (~¥1.500), `AI_DAILY_LIMIT = 200`, `AI_MONTHLY_LIMIT = 3000`, `AI_PER_USER_DAILY = 20` → chạm trần là bot tự về câu cố định + mời gặp nhân viên. Thêm lớp thứ hai: giới hạn chi tiêu tháng trong Anthropic Console (nạp trước, không trả sau).
Chọn model là quyết định của giám đốc (Opus trả lời tự nhiên hơn, Haiku rẻ hơn ~40 lần).

## 3. Các chức năng đã kiểm thử

Chạy: `node --test "test/*.test.js"` → **73/73 đạt** (62 kịch bản webhook có chữ ký thật + 11 kiểm dữ liệu/quy tắc) và `node tools/e2e-miniflare.mjs` → **15/15 đạt trong runtime thật của Cloudflare (workerd)**, Durable Object SQLite thật, LINE/Claude API giả lập, không ra mạng.
Lần chạy workerd đã bắt được 1 lỗi mà test Node không thấy (gọi `fetch` sai ngữ cảnh → bot không gửi được trả lời trên Cloudflare); đã sửa và thêm test hồi quy U11.

| Yêu cầu của giám đốc (mục 7) | Test | Kết quả |
|---|---|---|
| Giá nail một màu bằng 4 ngôn ngữ | 01 JA · 02 VI · 03 EN · 04 TL · 05 sai chính tả/không dấu · 06 trộn tiếng | Đạt (¥5,500, 60 phút, giá lần đầu ¥4,500) |
| Thời lượng Premium | 07 JA · 08 EN · 09 hỏi nối tiếp "mất bao lâu?" | Đạt (120 phút, ¥9,900, nhận cuối 19:30) |
| Giá tháo gel khi làm bộ mới | 10 JA · 11 VI (một màu + tháo gel tiệm khác) | Đạt (bảng 10 mức, nhắc xác nhận tổng tiền trước khi làm) |
| Giá nối 10 móng, không cộng hai lần | 12 VI · 13 EN · 14 nối 1 móng | Đạt (¥11,000, không ra ¥16,500; ghi "không tính phí nối hai lần") |
| Địa chỉ và Google Maps | 15 JA · 16 TL · 17 chỗ đỗ xe | Đạt |
| Giờ bắt đầu cuối với dịch vụ dài | 18 Premium 19:30 · 19 nối Trend 19:00 · 20 giờ mở cửa trước 12/12 · U2 | Đạt (khớp kiểm thử Square 27/11) |
| Khách muốn đặt lịch | 21 đặt lịch · 22 hỏi còn chỗ · 23 hủy/đổi · 24 nail chân | Đạt (không tự xác nhận chỗ, không đổi/hủy lịch) |
| Khách yêu cầu nhân viên | 25 JA · 26 スタッフ/nhân viên/human/tao po · 27 bot không chen vào · 28 nút rich menu | Đạt |
| AI không biết câu trả lời | 32 (AI tắt) · 34 [[UNKNOWN]] · 36 hết giờ · 37 lỗi API | Đạt (câu dự phòng + nút nhân viên) |
| Tin nhắn chứa thông tin nhạy cảm | 40 số điện thoại · 41 sức khỏe/dị ứng · 42 ảnh · U8 | Đạt (không gửi AI, không chẩn đoán) |
| Khách đổi ngôn ngữ giữa chừng | 43 JA→VI→"ok" · 44 khách Việt bấm nút chữ Nhật · 45 ngôn ngữ hồ sơ LINE | Đạt |
| Nhân viên tiếp quản rồi bật AI lại | 29 khách tự bật lại · 30 qua /admin API · 31 trang /admin (đăng nhập, cookie, bấm nút) | Đạt |
| Webhook trùng lặp hoặc lỗi | 46 trùng ID · 47 isRedelivery · 48 chữ ký sai · 49 nút Verify · 50 Reply API lỗi 500 | Đạt |
| Dùng đồng thời máy tính và điện thoại | 52 hai sự kiện một lô · 53 hai webhook song song + hai máy quản lý bấm cùng lúc | Đạt (một hồ sơ, một mã, trạng thái nhất quán) |
| Thêm | 35 AI bịa giá bị chặn · 38 AI nhận ra muốn gặp người · 39 trần chi phí · 51 chống spam · 54 chỉ 現金・PayPay · 55 head spa/paragel 準備中 · 56 báo "trợ lý tự động" · 57 xóa dữ liệu · 58 dừng khẩn cấp · 59 ngoài giờ · 60 kết bạn · 61 nhóm chat · 62 ngữ cảnh AI | Đạt |
| Quy tắc nội dung | U3: 1.596 câu trả lời (mọi loại × mọi dịch vụ × 4 ngôn ngữ) không emoji, không từ cấm (美白/永久/治療/エステ…), không "tụi mình", không quảng cáo thẻ · U4 mọi số tiền có trong menu · U1 dữ liệu khớp menu-data.js · U9 rich menu hợp lệ · U10 lời dặn AI cố định | Đạt |
| Runtime Cloudflare (workerd) | giá JA/VI, trùng webhook, chữ ký sai, chuyển nhân viên + im lặng + bật lại, /admin, chỉ gọi api.line.me; AI: gọi Claude đúng model/effort/cache/fallback, không gửi tin nhạy cảm | 15/15 đạt |

**Chưa kiểm được (cần tài khoản thật, làm ở bước B7):** gửi/nhận trên LINE thật; Webhook Verify thật; deploy Cloudflare thật; gọi Claude API thật; hiển thị rich menu trên điện thoại thật; câu bot gửi có hiện trong màn hình chat của OA Manager hay không; 応答メッセージ chạy cùng lúc với chat tay ở giai đoạn A.

## 4. Cách tiếp quản chat trên PC và điện thoại

- **Nơi trả lời tay:** PC: https://chat.line.biz (đăng nhập OA Manager bằng QR quét từ LINE điện thoại – không cần cài LINE cho PC) · Điện thoại: app **LINE公式アカウント**. Hai máy cùng một hộp chat. Thêm quản lý bằng 権限管理 (quyền 運用担当者), không chia mật khẩu.
- **Chế độ LINE:** チャット **オン** + Webhook **オン** cùng lúc (LINE cho phép từ 2022) → bot trả lời, nhân viên vẫn chat tay được bất cứ lúc nào.
- **Chuyển sang nhân viên (HUMAN_HANDOFF):** khách gõ スタッフ / nhân viên / human / tao po hoặc bấm スタッフに相談 → bot báo chuyển + **受付番号** 4 số, lưu trạng thái `human` trong Durable Object → từ đó bot **im lặng** với khách này (không AI, không câu cố định cho tin tự do). Ngoài giờ bot báo "sáng mai 10:00 nhân viên trả lời".
- **Bot không đoán** nhân viên đã trả lời hay chưa (LINE không báo cho bot) → trạng thái rõ ràng, chỉ đổi bằng thao tác có kiểm soát:
  1. Khách bấm **自動応答に戻す** (nút có sẵn trong tin chuyển nhân viên), hoặc
  2. Nhân viên mở **/admin** (PC hoặc điện thoại, mật khẩu ADMIN_TOKEN, cookie 12 giờ) → tìm 受付番号 → **自動応答に戻す**.
  3. Nhân viên tự nhận khách chưa bấm gì: /admin → **名前を表示** (hỏi LINE tại chỗ, không lưu) → **スタッフ対応にする**.
  4. Tùy chọn tự bật lại sau N giờ: `HANDOFF_AUTO_RESUME_HOURS` (mặc định 0 = không tự bật).
- **Tránh trả lời trùng PC/điện thoại:** người nhận đánh dấu cuộc trò chuyện (要対応 → 対応済み / ghi chú) trước khi gõ.
- **Dừng khẩn cấp:** /admin → 停止 (bot im toàn bộ) hoặc OA Manager → 応答設定 → Webhook オフ.

## 5. Kết quả thử bốn ngôn ngữ

Toàn văn câu trả lời: [`docs/ket-qua-thu-4-ngon-ngu.md`](docs/ket-qua-thu-4-ngon-ngu.md) (tự sinh từ bot).

| Tình huống | 日本語 | Tiếng Việt | English | Tagalog |
|---|---|---|---|---|
| Giá một màu ¥5,500 / 60 phút | Đạt | Đạt (cả không dấu) | Đạt (cả gõ sai "colur") | Đạt |
| Premium 120 phút, nhận cuối 19:30 | Đạt | Đạt | Đạt | Đạt |
| Tháo gel (10 mức) | Đạt | Đạt | Đạt | Đạt (tên mục tiếng Anh) |
| Nối 10 móng + một màu ¥11,000 | Đạt | Đạt | Đạt | Đạt |
| Địa chỉ + Google Maps | Đạt | Đạt | Đạt | Đạt |
| Giờ + nhận cuối dịch vụ dài | Đạt | Đạt | Đạt | Đạt |
| Đặt lịch / còn chỗ / hủy | Đạt | Đạt | Đạt | Đạt |
| Thanh toán (現金・PayPay) | Đạt | Đạt | Đạt | Đạt |
| Chuyển nhân viên + bật lại | Đạt | Đạt | Đạt | Đạt |
| Nhạy cảm (sức khỏe/điện thoại) | Đạt | Đạt | Đạt | Đạt |

Giọng văn: tiếng Nhật kính ngữ ngắn (「〜は¥5,500（税込）、所要時間は約60分です。」); tiếng Việt "Dạ… ạ", xưng "bạn"/"Yume"; không emoji/icon; không hứa hiệu quả; có câu 「当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。」 ở mục da mặt/sức khỏe; câu tiếng Việt về ngôn ngữ dùng đúng mẫu "Chủ tiệm là người Nhật, có nhân viên người Việt hỗ trợ."
Tagalog: câu khung do AI dịch, tên dịch vụ để tiếng Anh (menu-data.js không có tiếng Tagalog) → **cần người bản xứ đọc lại**.

## 6. Rủi ro còn tồn tại

1. **Bật Messaging API không đảo ngược được:** không đổi provider, không gỡ liên kết. Chọn tên provider kỹ (B1).
2. **Pháp lý khi bật AI:** câu hỏi của khách gửi tới Anthropic (Mỹ) = cung cấp/ủy thác ra nước ngoài theo 個人情報保護法 → phải đăng thông báo quyền riêng tư (nháp ở `docs/QUYEN-RIENG-TU.md`) và kiểm điều khoản dữ liệu API trước khi bật. Giai đoạn A và chế độ FAQ không gửi dữ liệu ra ngoài LINE/Cloudflare.
3. **AI vẫn có thể nói sai điều không phải giá** (vd. tiện ích quán): bộ kiểm chỉ chặn giá/giờ/link/từ cấm/ngôn ngữ. Giảm rủi ro: lời dặn "chỉ trả lời từ dữ liệu, không biết thì [[UNKNOWN]]", effort thấp, chỉ dùng AI cho câu bộ định tuyến không hiểu, bắt đầu bằng tài khoản thử, nhân viên đọc mẫu chat hằng tuần.
4. **Bộ định tuyến từ khóa có chỗ hở:** câu lạ khi chưa bật AI → câu "chưa trả lời được + gặp nhân viên". Theo dõi tỷ lệ "không hiểu" ở /admin để thêm từ khóa.
5. **Reply token có hạn:** AI chậm → hết giờ 15 giây → câu dự phòng; nếu LINE đã hết hạn token thì khách không nhận gì (log ghi `reply_error`, bảng /admin có cột "Lỗi gửi").
6. **Gói Free Cloudflare giới hạn 10 ms CPU/lần** (thời gian chờ mạng không tính): xử lý của bot nhẹ (không có vòng lặp nặng, chữ ký HMAC dùng Web Crypto), nhưng **chưa đo CPU trên Cloudflare thật**; nếu log báo vượt CPU thì cần Workers Paid $5/tháng.
7. **Nhân viên quên bật lại tự động** → khách đó không được bot trả lời (tin vẫn hiện trong chat cho nhân viên). Có nút cho khách, /admin, và tùy chọn tự bật lại sau N giờ.
8. **Chưa kiểm trên LINE thật** (mục 3 cuối): cần chạy lại bảng thử bằng tài khoản thử ở B7.
9. **Tagalog chưa có người bản xứ duyệt**; trong tiệm không có nhân viên nói Tagalog → bot nói rõ ngôn ngữ phục vụ tại tiệm.
10. **Dữ liệu chưa thống nhất** (xem bảng dưới) – bot đang chọn phương án thận trọng.
11. **GitHub Pages công khai mọi thứ trên `main`:** merge nhánh này vào `main` thì `line-bot/` (mã + báo cáo, không có khóa) xem được tại yumebeautyspa.com/line-bot/ → nên tách repo riêng tư trước khi merge.
12. Giá API và tên model lấy theo tài liệu Anthropic hiện hành; kiểm lại khi bật. Giá tin LINE vượt mức đổi từ 1/10/2026.

### Đối chiếu dữ liệu ↔ website (không tự suy đoán – bot chọn cách thận trọng, chờ giám đốc chốt)
| Mục | Website hiện tại | Nguồn khác | Bot đang trả lời |
|---|---|---|---|
| Thanh toán | 現金・クレジットカード(VISA/Master/JCB/AMEX)・PayPay・au PAY | Chỉ thị này: 現金・PayPay, không quảng cáo thẻ · BAN-GIAO 1/12: thu bằng Airペイ, chờ danh sách | 現金・PayPay; cách khác "hỏi tại tiệm" |
| Giờ nhận cuối dịch vụ dài | "xong trước 22:00" (Premium → 20:00) | Square đang cắt lịch: dịch vụ + 10 phút dọn xong trước 21:40, khung 30 phút (Premium → 19:30, kiểm 27/11) | Theo Square (19:30), ghi "mốc tham khảo, xem WEB予約" |
| Link đặt lịch | Khung Square nhúng ở #booking | AGENTS.md: chưa bật trang Square công khai | https://yumebeautyspa.com/#booking (đổi 1 dòng `BOOKING_URL` khi có link chính thức) |
| Nail chân, mẫu mang đến | Có giá trên menu | Square: tắt đặt online | Báo giá + "gọi 070-2813-6693 hoặc gặp nhân viên" |
| Combo Beauty/Luxury/Special | 店頭でご案内 | – | "tư vấn tại tiệm", không tự ra giá |
| Ưu đãi khai trương | Chưa có ngày kết thúc, số suất còn lại | – | Đọc đúng điều kiện trong menu-data.js, dẫn về trang menu |
| Paragel | Phụ phí ¥1,100 "(導入後)" | BAN-GIAO: chỉ 準備中 | "chưa làm được", không báo giá |
| Ngôn ngữ | JA/VI (EN qua công cụ dịch) | Chỉ thị: bot 4 ngôn ngữ | Bot trả lời 4 thứ tiếng, nói rõ tại tiệm chỉ JA/VI |
| Tên LINE OA | – | Tên hiển thị "Yume SPA" ≠ tên chính thức | Bot dùng "Yume Beauty Spa & Nail" (nên đổi tên hiển thị) |
| Địa chỉ | thiếu tầng/phòng | – | Đúng như website |

---

## 7. Việc giám đốc cần tự bấm (chi tiết từng màn hình: `docs/HUONG-DAN-GIAM-DOC.md`)

**Giai đoạn A (làm ngay, ¥0, không cần code):**
- ☐ A1 Đăng nhập manager.line.biz trên PC bằng **QR quét từ LINE điện thoại**
- ☐ A2 Cài app LINE公式アカウント, bật thông báo
- ☐ A3 Mời quản lý qua 権限管理 (quyền 運用担当者)
- ☐ A4 応答設定: チャット オン, あいさつメッセージ (dán sẵn), 応答メッセージ オン, Webhook オフ
- ☐ A5 Tạo Rich Menu 6 ô: tải `richmenu/richmenu-ja.png`, đặt 6 hành động theo bảng
- ☐ A6 Dán câu trả lời từ khóa từ `docs/GIAI-DOAN-A-tra-loi-tu-dong.md`
- ☐ A7 Thử bằng LINE cá nhân trên PC và điện thoại

**Quyết định cần giám đốc chốt:**
- ☐ Phương thức thanh toán chính thức (để sửa website hoặc bot cho khớp)
- ☐ Quy tắc giờ nhận cuối (theo Square 21:40 hay "xong trước 22:00")
- ☐ Duyệt giai đoạn B; nếu bật AI: chọn model (Opus 5.5 / Haiku 5.5) và trần chi phí tháng
- ☐ Thông báo quyền riêng tư (nhờ người hiểu luật xem trước khi bật AI)
- ☐ Người nói Tagalog đọc lại câu chữ (hoặc tạm chỉ bật 3 ngôn ngữ)
- ☐ Tách `line-bot/` sang repo riêng tư hay giữ nhánh này (không merge vào `main` khi chưa quyết)

**Giai đoạn B (sau khi duyệt):**
- ☐ B1 OA Manager → 設定 → Messaging API → 利用する → tạo provider (không đổi được sau này)
- ☐ B2 LINE Developers → phát hành Channel access token (dài hạn)
- ☐ B3 Tạo tài khoản Cloudflare miễn phí (email quán, không nhập thẻ)
- ☐ B4 Chạy `tools\trien-khai.ps1`: đăng nhập Cloudflare trên trình duyệt + dán Channel secret + access token; lưu mật khẩu /admin
- ☐ B5 Dán Webhook URL `…workers.dev/webhook` → 検証 → bật Webhook, 再送, エラー統計; OA Manager: Webhook オン, チャット オン, 応答メッセージ オフ
- ☐ B6 (nên làm) Rich Menu 4 ngôn ngữ: `node tools/richmenu.mjs --apply`, rồi kết thúc rich menu tạo ở A5
- ☐ B7 Chạy lại bảng thử mục 3 trên LINE thật (tài khoản thử, PC + điện thoại)
- ☐ B8 (chỉ khi duyệt AI) Anthropic Console: nạp trước + đặt giới hạn tháng + tạo key → `wrangler secret put ANTHROPIC_API_KEY` → `AI_PROVIDER=anthropic`, `BOT_MODE=ai` → deploy

Nguồn tra cứu (1/12/2026): LINE Developers – [Messaging API pricing](https://developers.line.biz/en/docs/messaging-api/pricing/), [Receive messages (webhook)](https://developers.line.biz/en/docs/messaging-api/receiving-messages/), [Stop using the Messaging API](https://developers.line.biz/en/docs/messaging-api/stop-using-messaging-api/), [Rich menus overview](https://developers.line.biz/en/docs/messaging-api/rich-menus-overview/), [Use quick replies](https://developers.line.biz/en/docs/messaging-api/using-quick-reply/); LINE for Business – [Messaging API設定](https://www.lycbiz.com/jp/manual/OfficialAccountManager/account-settings_messaging_api); Classmethod – [手動チャットと Webhook の併用](https://dev.classmethod.jp/articles/line-chat-webhook); Cloudflare – [Workers limits](https://developers.cloudflare.com/workers/platform/limits), [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing), [Durable Objects free tier](https://developers.cloudflare.com/changelog/2025-04-07-durable-objects-free-tier).
