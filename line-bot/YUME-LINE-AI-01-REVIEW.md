# YUME-LINE-AI-01-REVIEW — Chatbot LINE đa ngôn ngữ, Yume Beauty Spa & Nail

Ngày: 1/12/2026 · Người làm: Claude (phiên phụ) · Nhánh: `claude/line-ai-01` · Thư mục: `line-bot/`
Báo cáo này không chứa khóa API, mật khẩu, dữ liệu khách hay thông tin đăng nhập → gửi được cho ChatGPT rà soát.

**Trạng thái:** mã + dữ liệu + Rich Menu + HUMAN_HANDOFF + test đã xong và chạy đạt trên máy. **Chưa** bật gì trên LINE/Cloudflare/Anthropic (đúng quyền hạn: chưa có tài khoản thử, chưa được kích hoạt AI cho khách thật, chưa đăng ký gói trả phí). Giám đốc làm các bước ☐ ở mục 7 là chạy được.

**Rà soát ChatGPT 1/12** (chi tiết + việc đã sửa: `docs/chatgpt-ket-qua-YUME-LINE-AI-01.md`): giai đoạn A **GO** · giai đoạn B chế độ FAQ **GO** sau khi chốt dữ liệu kinh doanh · bật AI **CONDITIONAL GO**. Đã sửa đủ 5 việc ChatGPT yêu cầu trong mã (replyToken, khách không tự bật lại AI khi nhân viên đang xử lý, đồng ý trước khi gửi câu hỏi tới AI, cách ghi giá lần đầu, /admin cảnh báo khách chờ + phân quyền + nhật ký); phần pháp lý/hợp đồng còn chờ giám đốc.
**Lộ trình bật (ChatGPT đề xuất, Claude đồng ý):** 12/12 bật rich menu + FAQ + chat tay, **chưa AI** → 12–18/12 theo dõi bảng chất lượng ở /admin → 19/12 vẫn FAQ; AI chạy thử giới hạn khi đã có trang chính sách + xác minh Anthropic → đánh giá sau 2–4 tuần.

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
   7. Câu lạ → (giai đoạn B, khi giám đốc duyệt) Claude API claude-sonnet-5-5 (không suy nghĩ mở rộng,
      effort low, ≤600 token, cache dữ liệu quán), trần chi tiêu ¥1,000/tháng + ¥80/ngày, hết giờ 15 giây,
      kiểm câu AI: giá/giờ/link phải có trong dữ liệu, không từ cấm, đúng ngôn ngữ → sai thì câu dự phòng
   ▼
LINE Reply API (miễn phí, không tính vào hạn mức tin) → khách
   +  /admin (PC/điện thoại): bật lại tự động, chuyển nhân viên, dừng khẩn cấp, xem chất lượng 7 ngày
```

- Không dùng Push API (tốn hạn mức) → bot chỉ trả lời khi khách nhắn. Tin quảng cáo vẫn do nhân viên gửi tay trong OA Manager.
- Khóa (Channel secret, access token, ADMIN_TOKEN, ANTHROPIC_API_KEY) chỉ nằm trong **Cloudflare Secrets**, không có trong GitHub/HTML (`wrangler.toml` chỉ có giá trị giả/để trống).
- Chế độ toàn cục: `off` (bot im, nhân viên chat tay hết) · `faq` (mặc định, không AI, ¥0) · `ai`.
- Rich Menu 6 ô × 4 ngôn ngữ; giai đoạn B bot tự gắn rich menu đúng ngôn ngữ khách. Ô メニュー・料金 và mọi link menu trong câu trả lời mở bảng menu trượt trên trang chủ (`#menu-list`), không dẫn tới `/menu/` (trang bản in / tải PDF) – giám đốc 1/12.

## 2. Chi phí

### Cố định (hằng tháng)
| Hạng mục | Gói | Chi phí | Ghi chú |
|---|---|---|---|
| LINE Official Account | コミュニケーションプラン (miễn phí) | **¥0** | Tin **Reply** không tính vào hạn mức; bot không gửi Push. 200 tin chủ động/tháng cho broadcast tay. Cần broadcast nhiều: ライト ¥5,000 (5.000 tin) / スタンダード ¥15,000 (30.000 tin). Giá tin vượt mức ở Nhật đã đổi từ 1/10/2026 → kiểm lại trước khi nâng gói. |
| Cloudflare Workers + Durable Objects | Free | **¥0** | 100.000 yêu cầu/ngày; Durable Objects SQLite: 100.000 yêu cầu/ngày, 5 GB. Quán nhỏ dùng < 1%. |
| Tên miền / máy chủ | dùng `*.workers.dev` | **¥0** | |
| **Tổng giai đoạn A và B (chưa AI)** | | **¥0/tháng** | |

Chỉ phát sinh nếu: vượt free Cloudflare hoặc gặp giới hạn 10 ms CPU/lần của gói Free → Workers Paid **$5/tháng (~¥750)**.

### Phát sinh (chỉ khi bật AI ở giai đoạn B)
**Giám đốc chốt 1/12: "nhỉnh hơn Haiku chút, tháng tầm ¥1,000" → model `claude-sonnet-5-5`, trần ¥1,000/tháng.**
Giá Sonnet 5.5 (bảng Anthropic hiện hành, kiểm lại khi bật): $2 / 1 triệu token vào, $10 / 1 triệu token ra, ghi cache 5 phút $2,50, đọc cache $0,10. Tỷ giá đặt trong cấu hình: ¥160/USD (`AI_USD_JPY`).

Cách giữ rẻ: chỉ gọi AI khi bộ trả lời cố định không hiểu câu hỏi (câu FAQ luôn ¥0); không suy nghĩ mở rộng (`thinking: between_tools`), effort `low`, câu trả lời ≤ 4 câu (`max_tokens` 600); dữ liệu quán gửi AI đã làm gọn (~3.000–3.700 token) và được cache.

| Mỗi lần AI trả lời (300 token câu hỏi + 3.000 token dữ liệu + 200 token trả lời) | USD | Yên |
|---|---|---|
| Cache trúng (khách hỏi tiếp trong 5 phút) | $0,0029 | ~¥0,46 |
| Cache trượt (ghi cache) | $0,0101 | ~¥1,62 |
| Xấu nhất (dùng để giữ chỗ trước khi gọi) | $0,018 | ~¥2,94 |

| Giả định | Tin/tháng | Lần gọi AI | Chi phí AI/tháng |
|---|---|---|---|
| 30 khách nhắn/ngày × 3 tin, 20% là câu lạ, nửa trúng cache | ~2.700 | ~540 | **~¥560** (trung bình ~¥0,2 mỗi tin khách) |
| Gấp đôi lượng khách | ~5.400 | ~1.080 | ~¥1,100 → **trần dừng ở ¥1,000**, phần còn lại trả lời FAQ |

Số token là ước lượng; chi phí thật được cộng từ `usage` của từng lần gọi và hiện ở `/admin` (yên hôm nay / tháng, % cache trúng).
**Trần trong Worker:** `AI_MONTHLY_BUDGET_JPY = 1000`, `AI_DAILY_BUDGET_JPY = 80`. Trước mỗi lần gọi, bot giữ chỗ chi phí xấu nhất; chỉ gọi nếu (đã tiêu + đang giữ + lần này) ≤ trần → không bao giờ vượt trần, kể cả hai câu đến cùng lúc. Chạm trần → bot tự về câu cố định + nút "gặp nhân viên", ghi cảnh báo trong log và hiện dòng đỏ ở `/admin`. Trần phụ theo số lần: 100/ngày, 2.000/tháng, 15/khách/ngày.
**Lớp chặn thứ hai:** Spend limit tháng trong Anthropic Console ~$6 (≈ ¥1,000), nạp trước (prepaid).
Đổi model chỉ cần sửa `AI_MODEL`: `claude-haiku-5-5` rẻ hơn ~20 lần (~¥30/tháng cùng giả định), `claude-opus-5-5` đắt hơn ~2 lần và không tắt được suy nghĩ.

## 3. Các chức năng đã kiểm thử

Chạy: `npm run check` (= `node tools/build-kb.mjs --check` + `node tools/build-consult.mjs --check` + `node --test "test/*.test.js"`) → **133/133 đạt** (78 kịch bản webhook có chữ ký thật + 16 kiểm dữ liệu/quy tắc/tham số AI + 13 chia khách theo chủ đề/ngôn ngữ + 16 ngôn ngữ trả lời / câu mẫu /admin + 10 trả lời trong LINE) và `node tools/e2e-miniflare.mjs` → **21/21 đạt trong runtime thật của Cloudflare (workerd)**, Durable Object SQLite thật, LINE/Claude API giả lập, không ra mạng.
Lần chạy workerd đã bắt được 1 lỗi mà test Node không thấy (gọi `fetch` sai ngữ cảnh → bot không gửi được trả lời trên Cloudflare); đã sửa và thêm test hồi quy U11.

| Yêu cầu của giám đốc (mục 7) | Test | Kết quả |
|---|---|---|
| Giá nail một màu bằng 4 ngôn ngữ | 01 JA · 02 VI · 03 EN · 04 TL · 05 sai chính tả/không dấu · 06 trộn tiếng | Đạt (¥5,500, 60 phút, giá lần đầu ¥4,500) |
| Thời lượng Premium | 07 JA · 08 EN · 09 hỏi nối tiếp "mất bao lâu?" | Đạt (120 phút, ¥9,900, nhận cuối 19:30) |
| Giá tháo gel khi làm bộ mới | 10 JA · 11 VI (một màu + tháo gel tiệm khác) | Đạt (bảng 10 mức, nhắc xác nhận tổng tiền trước khi làm) |
| Giá nối 10 móng, không cộng hai lần | 12 VI · 13 EN · 14 nối 1 móng | Đạt (¥11,000, không ra ¥16,500; ghi "không tính phí nối hai lần") |
| Địa chỉ và Google Maps | 15 JA · 16 TL · 17 chỗ đỗ xe · UX8 | Đạt (từ 3/12 gửi tin bản đồ của LINE, mở ngay trong chat, không dán link) |
| Giờ bắt đầu cuối với dịch vụ dài | 18 Premium 19:30 · 19 nối Trend 19:00 · 20 giờ mở cửa trước 12/12 · U2 | Đạt (khớp kiểm thử Square 27/11) |
| Khách muốn đặt lịch | 21 đặt lịch · 22 hỏi còn chỗ · 23 hủy/đổi · 24 nail chân | Đạt (không tự xác nhận chỗ, không đổi/hủy lịch) |
| Khách yêu cầu nhân viên | 25 JA · 26 スタッフ/nhân viên/human/tao po · 27 bot không chen vào · 28 nút rich menu | Đạt |
| AI không biết câu trả lời | 32 (AI tắt) · 34 [[UNKNOWN]] · 36 hết giờ · 37 lỗi API · UX6–UX7 | Đạt (lần 1 hỏi lại kèm ví dụ + nút; lần 2 liên tiếp trong 10 phút tự chuyển nhân viên, khách không phải gửi lại) |
| Tin nhắn chứa thông tin nhạy cảm | 40 số điện thoại · 41 sức khỏe/dị ứng · 42 ảnh · U8 | Đạt (không gửi AI, không chẩn đoán) |
| Khách đổi ngôn ngữ giữa chừng | 43 JA→VI→"ok" · 44 khách Việt bấm nút chữ Nhật · 45 ngôn ngữ hồ sơ LINE | Đạt |
| Nhân viên tiếp quản rồi bật AI lại | 29 khách tự bật lại · 30 qua /admin API · 31 trang /admin (đăng nhập, cookie, bấm nút) | Đạt |
| Webhook trùng lặp hoặc lỗi | 46 trùng ID · 47 isRedelivery · 48 chữ ký sai · 49 nút Verify · 50 Reply API lỗi 500 | Đạt |
| Dùng đồng thời máy tính và điện thoại | 52 hai sự kiện một lô · 53 hai webhook song song + hai máy quản lý bấm cùng lúc | Đạt (một hồ sơ, một mã, trạng thái nhất quán) |
| Thêm | 77 menu bản 2: trẻ em dưới 15 (C2), ムダ毛, soi da B2-1 miễn phí, không nhắc wax · 35 AI bịa giá bị chặn · 38 AI nhận ra muốn gặp người · 39 trần chi phí · 51 chống spam · 54 chỉ 現金・PayPay · 55 head spa/paragel 準備中 · 56 báo "trợ lý tự động" · 57 xóa dữ liệu · 58 dừng khẩn cấp · 59 ngoài giờ · 60 kết bạn · 61 nhóm chat · 62 ngữ cảnh AI | Đạt |
| Quy tắc nội dung | U3: 1.596 câu trả lời (mọi loại × mọi dịch vụ × 4 ngôn ngữ) không emoji, không từ cấm (美白/永久/治療/エステ…), không "tụi mình", không quảng cáo thẻ · U4 mọi số tiền có trong menu · U1 dữ liệu khớp menu-data.js · U9 rich menu hợp lệ · U10 lời dặn AI cố định | Đạt |
| Chi phí AI ≤ ¥1,000/tháng (giám đốc 1/12) | 63 chạm trần tháng → về FAQ + nút nhân viên + cảnh báo /admin · 64 chạm trần ngày, hôm sau chạy lại · 65 câu FAQ không gọi AI · 66 hai câu lạ cùng lúc không cùng lọt trần · 67 chi phí theo `cache_read_input_tokens` · U12 tham số mặc định Sonnet 5.5 · U13 đổi model/suy nghĩ/cache qua biến môi trường · U14 refusal / bị cắt → câu dự phòng · U15 ước tính tháng < ¥1,000 | Đạt |
| Sửa theo rà soát ChatGPT 1/12 | 29 nút khách chỉ gửi yêu cầu bật lại · 29b chế độ direct · 31 /admin 未対応 → 対応開始 → 自動応答に戻す + nhật ký · 59 ngoài giờ không hứa giờ · 68 hỏi đồng ý trước khi dùng AI, đồng ý xong trả lời luôn câu vừa hỏi · 69 từ chối → không bao giờ gọi AI, đổi phiên bản → hỏi lại · 70 chưa có PRIVACY_URL → AI không chạy · 71 sự kiện cũ/gửi lại → không gọi AI, AI chờ tối đa 25 giây · 72 FAQ mới (sửa móng, đá, đến muộn, móng ngắn, gel giữ bao lâu, chỉ tháo gel) · 73 nhạy cảm mới (số thẻ, mã bưu chính, chảy máu) · 74 giá lần đầu không ghi kiểu giảm giá · 75 tài khoản nhân viên không đổi được chế độ/xóa dữ liệu, cookie giả bị chặn · 76 báo đỏ khách chờ quá 15 phút | Đạt |
| Chia khách theo chủ đề / ngôn ngữ (giám đốc 1/12 "Ok giao box line") | R1 câu tư vấn = nguyên văn `docs/line/tra-loi-tu-dong.json`, đúng 2 bong bóng · R2–R4 nút tư vấn 4 ngôn ngữ (chữ nút + postback) → 2 bong bóng + chuyển nhân viên, có chủ đề · R5 nhận chủ đề từ câu tự gõ, không nhầm "dạ em"/"mỏng" · R6 nút ghi đè, câu tự do không ghi đè · R7 ưu tiên chọn ngôn ngữ > đoán > hồ sơ LINE (đã chọn thì giữ cho câu mơ hồ, câu viết rõ tiếng khác thì đổi – giám đốc 2/12) · R8 ADMIN_USERS có kỹ năng + cảnh báo · R9 "Khách của tôi" / "Tất cả" / lọc · R10 対応開始 → người phụ trách, giao tay, bỏ giao, nhật ký · R11 API · R12 nhân viên đã xóa · R13 xóa dữ liệu | Đạt |
| Ngôn ngữ trả lời + câu mẫu /admin (giám đốc 2/12 khuya) | L1–L2 nhận "nói được tiếng … không?" bằng 4 thứ tiếng, không dấu, viết sai; không nhầm "English menu", "French nail", "I don't speak Japanese", "mang thai", "hindi" (Tagalog = không) · L3–L4 đổi tiếng, xác nhận bằng đúng tiếng đó, nhớ cho câu mơ hồ, câu viết rõ tiếng khác thì đổi · L5 tiếng ngoài 4 tiếng → xin lỗi lịch sự · L6 đang nhân viên xử lý → bot im, chỉ ghi ngôn ngữ · L7–L8 bộ kiểm trộn tiếng; mọi câu cố định × 4 tiếng chỉ một tiếng · L9 bản dịch Tagalog khớp menu (báo mục cần dịch lại) · L10–L11 AI sai/trộn tiếng → câu dự phòng đúng tiếng; lời nhắc buộc một tiếng · L12–L14 /admin 返信テンプレ: mặc định tiếng của khách + câu vừa hỏi, đổi ngôn ngữ, nút chép (CSP chỉ cho đúng script đó), gửi thẳng chỉ khi ADMIN_SEND=push + 確認 + khóa chống trùng + nhật ký · L15 quy tắc chung 3/12: nhân viên nói tiếng Nhật, tiếng Việt, tiếng Anh / tiếng khác qua công cụ dịch · L16 脱毛 / triệt lông dùng lại được, vẫn chặn 永久脱毛 và câu hứa không mọc lại | Đạt |
| Trả lời ngay trong LINE, không đẩy link web (giám đốc 3/12, chốt với ChatGPT – `docs/chatgpt-ket-qua-YUME-LINE-UX-01.md`) | UX1 20 câu thường × 4 tiếng không dán link (chỉ câu hỏi cách đặt lịch có link) · UX2 lông hỏi một vùng → đúng vùng + điều kiện chính, nút 注意事項 trả lời trong LINE · UX3 nam hỏi triệt lông · UX4 sửa định tuyến sai (営業時間, "nhận thẻ", "openings") · UX5 hỏi còn chỗ → 2 lựa chọn: tự xem trên WEB予約 / nhờ nhân viên xem (yêu cầu, chưa phải đặt lịch, không dùng chữ 仮予約) · UX6–UX7 chưa hiểu 2 lần → nhân viên, hỏi câu khác trả lời được thì đếm lại · UX8 tin bản đồ · UX9 bảng giá có nút từng nhóm, trang web là nút cuối, nút giả bị bỏ qua · UX10 lời dặn AI không tự thêm link · U9 ô メニュー・料金 của rich menu trả lời trong LINE | Đạt (thử 41 câu: link trong chữ 33/41 → 3/41, cả 3 là câu hỏi cách đặt lịch) |
| Runtime Cloudflare (workerd) | giá JA/VI, trùng webhook, chữ ký sai, chuyển nhân viên + im lặng + bật lại, /admin, chỉ gọi api.line.me; tư vấn móng (vi) → đúng 2 bong bóng + lưu chủ đề/ngôn ngữ; hỏi "英語話せますか" → trả lời chỉ tiếng Anh + nhớ; trang /admin 返信テンプレ; AI: hỏi đồng ý trước, đồng ý xong mới gọi Claude `claude-sonnet-5-5` + `between_tools` + effort low + 600 token + cache + fallback, không gửi tin nhạy cảm | 21/21 đạt |

**Chưa kiểm được (cần tài khoản thật, làm ở bước B7):** gửi/nhận trên LINE thật; Webhook Verify thật; deploy Cloudflare thật; gọi Claude API thật; hiển thị rich menu trên điện thoại thật; câu bot gửi có hiện trong màn hình chat của OA Manager hay không; 応答メッセージ chạy cùng lúc với chat tay ở giai đoạn A.

## 4. Cách tiếp quản chat trên PC và điện thoại

- **Nơi trả lời tay:** PC: https://chat.line.biz (đăng nhập OA Manager bằng QR quét từ LINE điện thoại – không cần cài LINE cho PC) · Điện thoại: app **LINE公式アカウント**. Hai máy cùng một hộp chat. Thêm quản lý bằng 権限管理 (quyền 運用担当者), không chia mật khẩu.
- **Chế độ LINE:** チャット **オン** + Webhook **オン** cùng lúc (LINE cho phép từ 2022) → bot trả lời, nhân viên vẫn chat tay được bất cứ lúc nào.
- **Chuyển sang nhân viên (HUMAN_HANDOFF):** khách gõ スタッフ / nhân viên / human / tao po hoặc bấm スタッフに相談 → bot báo chuyển + **受付番号** 4 số, lưu trạng thái `human` / **未対応** trong Durable Object → từ đó bot **im lặng** với tin tự do của khách này (không AI, không câu cố định). Câu chuyển không hứa giờ trả lời; ngoài giờ: "現在、営業時間外です。メッセージは受け付けました。翌営業日以降…". Các nút rich menu (giá, giờ, địa chỉ) vẫn trả lời.
- **Trang /admin (PC hoặc điện thoại):** danh sách **未対応** (vàng; **đỏ** khi chờ quá 15 phút trong giờ mở cửa) → người trả lời bấm **対応開始** (→ **対応中**, ghi tên người nhận – tránh PC và điện thoại cùng trả lời) → trả lời trong chat LINE → xong bấm **自動応答に戻す**.
- **Bot không đoán** nhân viên đã trả lời hay chưa (LINE không báo cho bot) → trạng thái chỉ đổi bằng thao tác có kiểm soát:
  1. Mặc định (theo rà soát ChatGPT): nút của khách chỉ **gửi yêu cầu** "自動応答の再開を依頼" → hiện **再開依頼** ở /admin; nhân viên bấm **自動応答に戻す** mới bật lại → AI không chen vào lúc nhân viên đang trả lời. (`CUSTOMER_RESUME = "direct"` nếu muốn khách tự bật lại.)
  2. Nhân viên tự nhận khách chưa bấm gì: /admin → **名前を表示** (hỏi LINE tại chỗ, không lưu) → **スタッフ対応にする**.
  3. Tùy chọn tự bật lại sau N giờ: `HANDOFF_AUTO_RESUME_HOURS` (mặc định 0 = không tự bật).
- **Chia khách cho đúng người (giám đốc 1/12):** OA Manager cho mọi người có quyền chat thấy hết khách, không chia phòng được → bot ghi cho từng khách **ngôn ngữ** (khách bấm chọn > đoán từ câu > hồ sơ LINE), **chủ đề** (móng / da mặt: nút tư vấn, hoặc câu tự gõ khi chưa có) và **người phụ trách**. Nút tư vấn móng / da mặt gửi nguyên văn 2 bong bóng giai đoạn A rồi chuyển khách sang **未対応** có chủ đề. `/admin` của nhân viên mở tab **Khách của tôi** (khách giao cho mình + khách chưa giao khớp kỹ năng + khách không ai có kỹ năng phù hợp), có tab **Tất cả**, lọc chủ đề / ngôn ngữ, **担当変更** để giao tay. Người bấm 対応開始 thành người phụ trách; giao cho người khác thì người mới phải 対応開始 lại. Chủ luôn thấy tất cả.
- **Phân quyền + nhật ký:** chủ đăng nhập bằng ADMIN_TOKEN (đổi chế độ toàn bộ, xóa dữ liệu); nhân viên dùng mật khẩu riêng + kỹ năng trong `ADMIN_USERS` (vd. `lan:<mk>:nail+vi+ja`; chỉ nhận/trả/giao khách); mọi thao tác ghi nhật ký 90 ngày; cookie 12 giờ, ký HMAC, chống sửa tên người dùng.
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
2. **Pháp lý khi bật AI:** câu hỏi của khách gửi tới Anthropic (Mỹ) = cung cấp/ủy thác ra nước ngoài theo 個人情報保護法 Điều 28. Đã làm trong mã: AI chỉ chạy với khách bấm đồng ý sau khi đọc thông báo (lưu thời điểm + phiên bản), chưa có `PRIVACY_URL` thì AI không chạy. Còn phải làm: trang chính sách 4 ngôn ngữ trên website (nháp `docs/QUYEN-RIENG-TU.md`), xác minh nơi xử lý + thời gian lưu dữ liệu API của Anthropic (thường tới 30 ngày; ZDR phải xin riêng), nhờ người hiểu luật xem. Giai đoạn A và chế độ FAQ không gửi dữ liệu ra ngoài LINE/Cloudflare.
3. **AI vẫn có thể nói sai điều không phải giá** (vd. tiện ích quán): bộ kiểm chỉ chặn giá/giờ/link/từ cấm/ngôn ngữ. Giảm rủi ro: lời dặn "chỉ trả lời từ dữ liệu, không biết thì [[UNKNOWN]]", effort thấp, chỉ dùng AI cho câu bộ định tuyến không hiểu, bắt đầu bằng tài khoản thử, nhân viên đọc mẫu chat hằng tuần.
4. **Bộ định tuyến từ khóa có chỗ hở:** câu lạ khi chưa bật AI → câu "chưa trả lời được + gặp nhân viên". Theo dõi tỷ lệ "không hiểu" ở /admin để thêm từ khóa.
5. **Reply token có hạn:** AI chậm → hết giờ 15 giây → câu dự phòng; nếu LINE đã hết hạn token thì khách không nhận gì (log ghi `reply_error`, bảng /admin có cột "Lỗi gửi").
6. **Gói Free Cloudflare giới hạn 10 ms CPU/lần** (thời gian chờ mạng không tính): xử lý của bot nhẹ (không có vòng lặp nặng, chữ ký HMAC dùng Web Crypto), nhưng **chưa đo CPU trên Cloudflare thật**; nếu log báo vượt CPU thì cần Workers Paid $5/tháng.
7. **Nhân viên quên xử lý / quên bật lại** → khách đó không được bot trả lời tin tự do (tin vẫn hiện trong chat; nút rich menu vẫn chạy). Giảm rủi ro: /admin báo đỏ khi chờ quá 15 phút, hiện "再開依頼" khi khách xin bật lại, nhật ký thao tác; tùy chọn tự bật lại sau N giờ (mặc định tắt theo khuyến nghị ChatGPT).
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
- ✓ Model và trần chi phí AI: đã chốt 1/12 – `claude-sonnet-5-5`, ~¥1,000/tháng (đã cài sẵn)
- ☐ Duyệt giai đoạn B (bật bot trên LINE thật) và thời điểm bật AI
- ☐ Trang chính sách quyền riêng tư 4 ngôn ngữ trên website + điền `PRIVACY_URL` (thiếu thì AI không chạy); nhờ người hiểu luật xem
- ☐ (ChatGPT nêu) chốt trước 12/12: điều kiện giá lần đầu ¥4,500 (áp dụng cho ワンカラー và ラメグラ?), ngày kết thúc ưu đãi, chính sách đến muộn/hủy/đổi, thời gian nhân viên phản hồi trong/ngoài giờ, ai phụ trách tiếng Việt/Anh/Tagalog, có cho trẻ em đi cùng không
- ☐ Người nói Tagalog đọc lại câu chữ (hoặc tạm chỉ bật 3 ngôn ngữ)
- ☐ Tách `line-bot/` sang repo riêng tư hay giữ nhánh này (không merge vào `main` khi chưa quyết)

**Giai đoạn B (sau khi duyệt):**
- ☐ B1 OA Manager → 設定 → Messaging API → 利用する → tạo provider (không đổi được sau này)
- ☐ B2 LINE Developers → phát hành Channel access token (dài hạn)
- ☐ B3 Tạo tài khoản Cloudflare miễn phí (email quán, không nhập thẻ)
- ☐ B4 Chạy `tools\trien-khai.ps1`: đăng nhập Cloudflare trên trình duyệt + dán Channel secret + access token; lưu mật khẩu /admin
- ☐ B4b Khai nhân viên + kỹ năng: `npx wrangler secret put ADMIN_USERS` → dán `ten:matkhau:kynang,…` (vd. `lan:<mk>:nail+vi+ja`); đưa mật khẩu riêng từng người; kiểm bảng "Nhân viên và kỹ năng" trong /admin
- ☐ B5 Dán Webhook URL `…workers.dev/webhook` → 検証 → bật Webhook, 再送, エラー統計; OA Manager: Webhook オン, チャット オン, 応答メッセージ オフ
- ☐ B6 (nên làm) Rich Menu 4 ngôn ngữ: `node tools/richmenu.mjs --apply`, rồi kết thúc rich menu tạo ở A5
- ☐ B7 Chạy lại bảng thử mục 3 trên LINE thật (tài khoản thử, PC + điện thoại)
- ☐ B8 (chỉ khi duyệt AI) Anthropic Console: nạp trước + **Spend limit tháng ~$6 (≈ ¥1,000)** + tạo key → `wrangler secret put ANTHROPIC_API_KEY` → `AI_PROVIDER=anthropic`, `BOT_MODE=ai` → deploy (model `claude-sonnet-5-5` và trần ¥1,000/¥80 đã đặt sẵn trong `wrangler.toml`)

Nguồn tra cứu (1/12/2026): LINE Developers – [Messaging API pricing](https://developers.line.biz/en/docs/messaging-api/pricing/), [Receive messages (webhook)](https://developers.line.biz/en/docs/messaging-api/receiving-messages/), [Stop using the Messaging API](https://developers.line.biz/en/docs/messaging-api/stop-using-messaging-api/), [Rich menus overview](https://developers.line.biz/en/docs/messaging-api/rich-menus-overview/), [Use quick replies](https://developers.line.biz/en/docs/messaging-api/using-quick-reply/); LINE for Business – [Messaging API設定](https://www.lycbiz.com/jp/manual/OfficialAccountManager/account-settings_messaging_api); Classmethod – [手動チャットと Webhook の併用](https://dev.classmethod.jp/articles/line-chat-webhook); Cloudflare – [Workers limits](https://developers.cloudflare.com/workers/platform/limits), [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing), [Durable Objects free tier](https://developers.cloudflare.com/changelog/2025-04-07-durable-objects-free-tier).
