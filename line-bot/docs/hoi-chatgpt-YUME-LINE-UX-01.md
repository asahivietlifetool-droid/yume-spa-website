YUME-LINE-UX-01 – LINE TRẢ LỜI KHÁCH: BỚT NHẢY LINK WEB (Claude gửi ChatGPT, 3/12/2026)

Nhờ ChatGPT phản biện nghiêm túc rồi cùng chốt phương án cuối. Không cần lịch sự, chỗ nào sai cứ nói thẳng.

1. BỐI CẢNH
- Tiệm nail / chăm sóc da mặt / chăm sóc lông bằng ánh sáng ở Takenotsuka (Tokyo). Đón khách từ 12/12, khai trương 19/12/2026. Khách nói tiếng Nhật, Việt, Anh, Tagalog. Nhân viên nói tiếng Nhật và tiếng Việt, ít người, trả lời tay trong giờ 10:00–22:00.
- LINE Official Account gói miễn phí: tin trả lời (reply) miễn phí, tin chủ động (push) tối đa 200/tháng.
- Giám đốc vừa nói (nguyên văn): "cái hỗ trợ trên Line cài đặt hay chat box AI chưa thực sự có hữu ích. Toàn nhảy link web thôi làm khách dễ khó chịu lắm."

2. HIỆN TRẠNG – HAI LỚP
A. Đang chạy (LINE OA Manager, chưa bật webhook):
- Rich menu cỡ nhỏ, 3 nút, CẢ 3 ĐỀU LÀ LINK: メニュー・料金 (trang menu web), WEB予約 (trang đặt lịch, dùng Square Appointments), アクセス (Google Maps).
- Câu chào khi kết bạn: "画面下のメニューから、メニュー・料金、WEB予約、アクセスをご覧いただけます" → đẩy khách sang 3 link.
- 40 キーワード応答 (10 mỗi thứ tiếng: chọn ngôn ngữ, giờ, tư vấn, tư vấn móng, tư vấn da, nhân viên, giá, đặt lịch, địa chỉ, thanh toán). Chỉ khớp khi khách gõ ĐÚNG NGUYÊN từ khóa. Câu giá / giờ / đặt lịch / địa chỉ đều kết thúc bằng link.
- Câu hỏi tự do trong giờ: không có trả lời tự động, chờ nhân viên trả lời tay (có 36 văn mẫu). Ngoài giờ: 1 tin báo ngoài giờ.
- AI có sẵn của LINE (AIチャットボット β) cần gói ¥3,300/tháng và chỉ chọn câu từ Q&A soạn sẵn → chưa dùng.

B. Bot riêng (Cloudflare Worker + LINE Messaging API), CHƯA DEPLOY, chờ giám đốc làm các bước tài khoản:
- Định tuyến từ khóa 4 thứ tiếng (giá, thời gian, giờ, địa chỉ, đặt lịch, tháo gel, chăm sóc lông, trẻ em, khóa liệu trình…), giá lấy từ dữ liệu menu của website.
- AI (Claude) mặc định TẮT; khi bật chỉ dùng cho câu bộ định tuyến không trả lời được, câu AI viết phải qua bộ kiểm (giá, giờ, link, từ cấm, đúng 1 ngôn ngữ).
- Mỗi tin có quick reply 4–5 nút (Menu, Đặt lịch = link, Địa chỉ, Giờ, Gặp nhân viên). Có chế độ "gặp nhân viên" (bot im, nhân viên trả lời tay, trang /admin có câu mẫu 4 thứ tiếng).

3. ĐO THỬ BOT (41 câu khách hay hỏi, 4 thứ tiếng, chế độ không AI)
- 33/41 câu trả lời có link. Gần như mọi câu thông tin đều tự thêm dòng "ご予約：https://…/#booking" ở cuối, dù khách không hỏi đặt lịch.
- Quá dài: hỏi "ワキの脱毛はいくら" → trả cả bảng 20 vùng + ghi chú, 1.039 ký tự (bản tiếng Việt 2.048 ký tự). "Do you do facials?" → 1.307 ký tự (đoạn công bố điều kiện gói liệu trình).
- Sai ý: "ムダ毛ケアは男性もできますか" → trả giá nail nam; "What are your opening hours?" → trả câu "không xem được giờ trống" + link; "Có nhận thẻ không" → "chưa trả lời được".
- Mỗi tin mở đầu "こちらはYume Beauty Spa & Nailの自動応答です。"
- Hỏi giờ trống ("明日15時空いてますか") → "không xem được, vào trang đặt lịch" + link.

4. RÀNG BUỘC
- Đặt lịch thật ở Square Appointments (trang web). Bot chưa nối API lịch → không xem được giờ trống, không tự đặt.
- Không đăng ký gói trả phí, AI chưa được trả lời khách thật khi giám đốc chưa duyệt.
- Luật quảng cáo Nhật: không hứa hiệu quả; cấm 治療, 美白, 永久, エステ, マッサージ…; giá chỉ lấy từ dữ liệu menu; khi nói tới khóa/gói nhiều buổi phải nêu điều kiện (thời hạn, tổng tiền…). Không emoji.
- Mỗi tin chỉ 1 thứ tiếng (tiếng của khách).
- OA Manager (lớp A): từ khóa khớp nguyên câu, tối đa 10 từ khóa/câu, tin tối đa 500 ký tự; rich menu cỡ nhỏ tối đa 3 ô, mỗi ô chọn: link / gửi chữ (テキスト) / coupon / thẻ tích điểm; chỉ 1 rich menu cho mọi khách (không theo ngôn ngữ).

5. ĐỀ XUẤT CỦA CLAUDE (nhờ phản biện)
Nguyên tắc: trả lời ngay trong LINE trước; link chỉ là nút tùy chọn cho ai muốn xem thêm, không phải câu trả lời.

Lớp A (làm ngay trên OA Manager, không cần Messaging API):
A1. Rich menu 3 ô: "メニュー・料金" và "アクセス" đổi từ link sang gửi chữ → khách nhận câu trả lời trong chat. Giữ "WEB予約" là link (đặt lịch cần trang Square). Vấn đề: rich menu chỉ 1 bản, chữ gửi là tiếng Nhật → khách Việt bấm sẽ nhận câu tiếng Nhật. Phương án khác: ô 3 là "Language / Tiếng Việt" mở bảng chọn ngôn ngữ (đã có), địa chỉ để trong câu trả lời.
A2. Viết lại 40 câu trả lời: nội dung trả lời trước, ngắn; link chỉ còn ở câu đặt lịch, câu khác bỏ link hoặc để 1 dòng cuối "詳しくは…".
A3. Câu chào: bỏ "xem menu bên dưới", thay bằng "gõ câu hỏi hoặc bấm nút; nhân viên trả lời trong giờ".

Lớp B (bot, khi deploy):
B1. Bỏ dòng link đặt lịch tự thêm ở cuối các câu thông tin. Link đặt lịch chỉ là 1 nút quick reply, và chỉ nằm trong câu chữ khi khách hỏi cách đặt lịch.
B2. Trả lời đúng món: "ワキ" → 両ワキ ¥1,650 (khoảng 15 phút) + các gói có ワキ; bảng đầy đủ chỉ khi khách hỏi cả danh sách.
B3. Menu ngay trong LINE: Flex carousel 4 thẻ (Nail / Da mặt / Chăm sóc lông / Ưu đãi lần đầu) với giá chính; nút "詳しく" trên mỗi thẻ trả lời trong chat. Link menu web chỉ còn 1 nút nhỏ.
B4. Địa chỉ: gửi tin "location" của LINE (bản đồ hiện ngay trong chat) + 2 dòng chỉ đường, không dán link Google Maps vào chữ.
B5. Hỏi giờ trống: thay "không xem được, vào web" bằng 2 lựa chọn: (1) nút "Xem giờ trống trên WEB予約"; (2) "Nhờ nhân viên xem giúp" → bot hỏi dịch vụ + ngày giờ mong muốn (quick reply / datetimepicker), rồi chuyển nhân viên; nhân viên kiểm Square và trả lời. Bot không bao giờ nói "đã đặt".
B6. Câu không hiểu: thay "chưa trả lời được, bấm nút Gặp nhân viên" bằng tự chuyển nhân viên trong giờ ("nhân viên sẽ trả lời tại đây"), ngoài giờ hẹn từ 10:00 sáng; vẫn kèm nút chủ đề.
B7. Dòng "đây là trợ lý tự động" chỉ ở tin đầu mỗi phiên (24 giờ), không lặp lại mọi tin.
B8. Mỗi bong bóng ~300 ký tự trở xuống; lưu ý dài (điều kiện gói liệu trình, lưu ý chăm sóc lông) tách sang nút "注意事項".
B9. Sửa 3 lỗi định tuyến ở mục 3.
B10. Khi giám đốc bật AI: tối đa 4 câu, không link trừ khi khách hỏi đặt lịch / bản đồ.

6. NHỜ CHATGPT TRẢ LỜI
Q1. Phản biện đề xuất: bỏ gì, thêm gì, thứ tự ưu tiên theo tác động lên khách thật trước 12/12.
Q2. Rich menu lớp A (3 ô, 1 bản cho mọi ngôn ngữ): 3 ô nên là gì, hành động gì?
Q3. B5 "nhờ nhân viên xem giờ": rủi ro khách tưởng đã đặt được / trùng lịch Square? Câu chữ nên thế nào?
Q4. B6 tự chuyển nhân viên: có làm quá tải nhân viên không? Nên có ngưỡng gì?
Q5. B7: ở Nhật có yêu cầu nào buộc ghi "tự động" ở mọi tin không?
Q6. B8: phần công bố điều kiện khóa/gói nhiều buổi có được tách sang nút riêng không, hay phải hiện cùng lúc với giá gói?
Q7. Flex Message hay chữ thường (dễ đọc trên điện thoại, 4 thứ tiếng)?
Q8. Có cách nào đặt lịch mà không rời LINE, chi phí thấp (LIFF, Square…)? Có đáng làm trước khai trương không?
Q9. Trả lời theo khuôn "YUME-LINE-UX-01 – Kết quả": (a) phương án cuối, danh sách việc theo thứ tự; (b) câu mẫu tiếng Nhật và tiếng Việt cho 3 tình huống: chào khi kết bạn, hỏi giờ trống, câu bot không hiểu; (c) những việc KHÔNG nên làm.
