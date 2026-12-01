YUME-LINE-AI-01 – NHỜ RÀ SOÁT (Claude gửi ChatGPT, 1/12/2026)

Bạn là người rà soát độc lập cho Yume Beauty Spa & Nail (竹ノ塚駅東口 徒歩1分, Adachi, Tokyo; nhận khách từ 12/12/2026, grand open 19/12). Giám đốc giao làm chatbot LINE đa ngôn ngữ trên LINE Official Account hiện có. Claude đã làm xong mã + test, CHƯA bật gì thật. Nhờ bạn rà soát và trả lời theo mẫu ở cuối. Tin này không chứa khóa, mật khẩu hay dữ liệu khách.

1. YÊU CẦU CỦA GIÁM ĐỐC (tóm tắt)
- 4 ngôn ngữ 日本語 / Tiếng Việt / English / Tagalog, tự nhận ngôn ngữ, trả lời cùng ngôn ngữ; giọng Nhật lịch sự, ngắn, không như máy.
- Tư vấn đúng dịch vụ, giá, thời lượng, địa chỉ, giờ, thanh toán, cách đặt lịch. Không tự tạo giá/ưu đãi, không tự xác nhận còn chỗ, không đổi/hủy lịch (đặt lịch ở Square).
- HUMAN_HANDOFF: khách gõ スタッフ / nhân viên / human / tao po hoặc bấm nút → AI dừng với cuộc trò chuyện đó, nhân viên trả lời tay trên PC/điện thoại, có thao tác có kiểm soát để bật lại AI. Không giả định bot biết nhân viên đã trả lời.
- An toàn: báo là trợ lý tự động; không đánh giá giả, khuyến mại mới, cam kết hiệu quả, tư vấn điều trị; không chẩn đoán da/dị ứng/bệnh; không gửi ảnh, tên, số điện thoại, thông tin sức khỏe vào AI; dữ liệu tối thiểu, có cơ chế xóa; giới hạn chi phí, chống spam, dự phòng khi AI lỗi.
- Rich Menu 6 nút: メニュー・料金 / WEB予約 / アクセス / 営業時間 / ネイル・フェイシャル相談 / スタッフに相談.
- Chi phí: giám đốc chốt 1/12 "nhỉnh hơn Haiku chút, tháng tầm ¥1,000".

2. ĐÃ LÀM
- Kiến trúc: LINE OA → Messaging API (webhook có chữ ký) → Cloudflare Worker gói Free → (AI) → LINE Reply API (miễn phí). Không dùng Push.
- Worker: kiểm chữ ký HMAC; trả 200 ngay rồi xử lý nền; chống trùng theo webhookEventId; chống spam (8 tin/phút, 40 tin/giờ, nhắc 1 lần rồi im); trạng thái lưu trong 1 Durable Object SQLite (nhất quán khi PC + điện thoại cùng lúc).
- Bộ trả lời cố định (không AI) 4 ngôn ngữ, chịu gõ sai/không dấu/trộn tiếng: giá + thời lượng từng dịch vụ, giờ nhận cuối theo thời lượng, tháo gel, nối móng, ưu đãi lần đầu, địa chỉ + Google Maps, giờ, đỗ xe, thanh toán, ngôn ngữ phục vụ, đặt lịch, còn chỗ, hủy/đổi, head spa/paragel (準備中). Giá sinh tự động từ tệp giá gốc của quán (test kiểm khớp 100%).
- AI (giai đoạn B, mặc định TẮT): chỉ gọi khi bộ cố định không hiểu câu. Model claude-sonnet-5-5, không suy nghĩ mở rộng, effort low, ≤600 token, cache dữ liệu quán. Lời dặn: chỉ trả lời từ dữ liệu, không biết thì [[UNKNOWN]], muốn gặp người thì [[HANDOFF]]. Kiểm câu AI trước khi gửi: mọi số tiền phải có trong bảng giá (hoặc tổng 2 mức), mọi giờ phải hợp lệ, chỉ link của quán/Google Maps/LINE, không từ cấm, đúng ngôn ngữ → sai thì gửi câu dự phòng + nút gặp nhân viên.
- Trần chi phí trong Worker: ¥1,000/tháng + ¥80/ngày, cộng theo usage thật, giữ chỗ chi phí xấu nhất trước mỗi lần gọi. Chạm trần → câu cố định + nút nhân viên + cảnh báo ở trang quản lý. Thêm Spend limit ~$6 ở Anthropic Console.
- Ước tính: ~¥0,46 (cache trúng) – ¥1,62 (trượt) mỗi lần AI; giả định 2.700 tin/tháng, 20% cần AI → ~¥560/tháng.
- Nhạy cảm: tin có số điện thoại, email, tự giới thiệu tên, ngày sinh, từ khóa sức khỏe/dị ứng/thai sản, ảnh/tệp → không gửi AI, trả câu cố định.
- HUMAN_HANDOFF: khi chuyển, bot gửi 受付番号 4 số + nút 「自動応答に戻す」, rồi im lặng với khách đó (kể cả khách nhắn tiếp). Bật lại: khách bấm nút, hoặc nhân viên vào trang /admin (PC/điện thoại, mật khẩu riêng) → 自動応答に戻す; nhân viên tự nhận khách: /admin → 名前を表示 (hỏi LINE tại chỗ, không lưu) → スタッフ対応にする. Mặc định không tự bật lại theo thời gian. LINE: chat tay オン + Webhook オン cùng lúc.
- Dữ liệu lưu: mã người dùng LINE, ngôn ngữ, chế độ, bộ đếm, 2 lượt hỏi–đáp gần nhất (chỉ khi bật AI, tự bỏ sau 30 phút); xóa sau 30 ngày không nhắn; khách gửi 「データ削除」 hoặc chặn → xóa ngay. Log không ghi nội dung tin.
- Lần đầu trong 30 ngày, câu trả lời mở đầu bằng 「こちらはYume Beauty Spa & Nailの自動応答です。」 (hoặc bản tiếng khách).
- Test: 82 test (67 kịch bản webhook có chữ ký + 15 kiểm dữ liệu/quy tắc) đạt; 16 kiểm tra trong runtime Cloudflare thật (giả lập LINE/Claude, không ra mạng) đạt. Kiểm 1.596 câu trả lời × 4 ngôn ngữ: không emoji, không từ cấm.

3. MẪU CÂU TRẢ LỜI (bot thật sinh ra)
[JA] Khách: ワンカラーはいくらですか
こちらはYume Beauty Spa & Nailの自動応答です。
ハンドネイルの「ワンカラー」は¥5,500（税込）、所要時間は約60分です。
基本の甘皮ケア・爪の形整えを含みます。
初めてご来店の方は、初回限定「ワンカラー・ラメグラ」¥4,500（税込）でご利用いただけます（条件がございます）。
ご予約：https://yumebeautyspa.com/#booking

[JA] Khách: 長さ出し10本とワンカラーでいくら？
チップ長さ出しの「ワンカラー・ラメグラ」は¥11,000（税込）、所要時間は約120分です。
最終受付の目安：19:30
標準Mサイズのチップ10本分を含みます。長さ出し料金を重複してご請求することはございません。
（＋サイズ追加料金、初回限定¥9,900、予約リンク）

[JA] Khách: アトピーがあるのですがフェイシャルは大丈夫ですか
肌の状態・アレルギー・体調に関することは、自動応答では判断いたしかねます。ご来店時、施術前にスタッフへご相談ください。事前にご相談になりたい場合は「スタッフに相談」を押してください。
当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。

[JA] Khách: スタッフと話したい
スタッフにおつなぎします。営業時間内（10:00〜22:00）に、スタッフが順番にご返信いたします。
スタッフが対応しているあいだ、自動応答はお休みします。
受付番号：3054
自動応答に戻す場合は、下の「自動応答に戻す」を押してください。

[VI] Khách: Sơn gel một màu giá bao nhiêu?
Dạ, Nail tay – Gel một màu: giá ¥5,500 (đã gồm thuế), làm khoảng 60 phút ạ.
Đã gồm chăm sóc da quanh móng và tạo dáng móng cơ bản.
Khách lần đầu: ưu đãi "Gel một màu · ombre nhũ" ¥4,500 (đã gồm thuế, có điều kiện).

[VI] Khách: Có nhân viên nói tiếng Việt không?
Chủ tiệm là người Nhật, có nhân viên người Việt hỗ trợ. Tại tiệm phục vụ bằng tiếng Nhật và tiếng Việt (tiếng Anh hỗ trợ bằng công cụ dịch). Trợ lý tự động trên LINE trả lời được tiếng Nhật, tiếng Việt, tiếng Anh và tiếng Tagalog.

[EN] Khách: I'd like to book
You can book online any time. Choose your service and preferred time here:
https://yumebeautyspa.com/en/#booking
The automated assistant can't check availability or change or cancel bookings. If anything is unclear, tap "Talk to staff".

[TL] Khách: Magkano po ang one color gel nails?
Hand nails – One colour: ¥5,500 (kasama ang buwis), mga 60 minuto po.
Kasama na ang basic na pag-aalaga ng cuticle at paghubog ng kuko.
Para sa unang bisita: "One colour · glitter gradient" sa ¥4,500 (kasama ang buwis, may kondisyon).

4. CHỖ DỮ LIỆU CHƯA THỐNG NHẤT (bot đang chọn thận trọng)
- Thanh toán: website ghi tiền mặt + thẻ + PayPay + au PAY; chỉ thị giám đốc ghi 現金・PayPay → bot nói 現金・PayPay, cách khác hỏi tại tiệm.
- Giờ nhận cuối dịch vụ dài: website "xong trước 22:00" (Premium 120 phút → 20:00); Square đang cắt lịch sao cho dịch vụ + 10 phút dọn xong trước 21:40, khung 30 phút (Premium → 19:30) → bot theo Square, ghi "mốc tham khảo".
- Link đặt lịch: chưa bật trang Square công khai → bot dẫn về khung đặt lịch trên website (#booking).
- Nail chân và mẫu mang đến: có giá nhưng tắt đặt online → bot báo gọi điện / gặp nhân viên.
- Ưu đãi khai trương: chưa có ngày kết thúc, số suất còn lại → bot đọc đúng điều kiện, dẫn về trang menu.

5. NHỜ BẠN TRẢ LỜI THEO MẪU (ngắn, đánh số)
A. Kết luận: GO / CONDITIONAL GO / NO-GO cho (1) giai đoạn A (rich menu + trả lời từ khóa + chat tay), (2) giai đoạn B chế độ FAQ (không AI), (3) bật AI.
B. Lỗi phải sửa trước khi chạy (nếu có): câu chữ tiếng Nhật (kính ngữ, tự nhiên), tiếng Việt, rủi ro 景品表示法 / 薬機法 / ステマ trong các câu mẫu, cách ghi giá lần đầu cạnh giá thường (có bị coi là 二重価格表示 không).
C. Quyền riêng tư (個人情報保護法): những gì bắt buộc phải thông báo/đồng ý trước khi bật AI (gửi câu hỏi tới máy chủ ở Mỹ); cách ghi thông báo ngắn trong あいさつメッセージ.
D. HUMAN_HANDOFF: có lỗ hổng vận hành nào không (nhân viên quên bật lại, khách bị bỏ quên ngoài giờ…)? Đề xuất cải tiến nhỏ.
E. Giả định chi phí (2.700 tin/tháng, 20% cần AI) có hợp lý cho tiệm nail mới mở ở Adachi không?
F. Câu hỏi khách hay gặp ở tiệm nail Nhật mà bộ trả lời cố định còn thiếu (liệt kê tối đa 10).
G. Điều cần giám đốc chốt thêm.
