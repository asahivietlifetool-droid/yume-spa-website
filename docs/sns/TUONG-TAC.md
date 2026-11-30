# Quy trình kéo tương tác cho các Trang (agent chạy hằng ngày)

Giám đốc 1/12: "Đăng xong phải tự biết đi kiếm tương tác về cho các fanpage." Đây là việc agent làm sau mỗi lượt đăng, chỉ dùng cách Meta cho phép để không bị khóa Trang.

## Lịch chạy (giờ Nhật)
12:30, 20:00, 22:00 mỗi ngày (sau các khung đăng 12:00, 19:30, 21:30).

## Agent làm
1. **Trả lời bình luận và tin nhắn** trên 3 Trang (Business Suite → Hộp thư) trong vòng 1 khung giờ:
   - Dùng mẫu trả lời đã duyệt trong `docs/sns/BAI-DANG-THANG-12.md`, viết theo skill viết-tự-nhiên, đúng ngôn ngữ của khách.
   - Giá, giờ, địa chỉ chỉ lấy từ `assets/js/menu-data.js` và web.
   - Câu nào chưa có sẵn câu trả lời (tình trạng da, dị ứng, hủy lịch, khiếu nại, giá dịch vụ mới) → không tự trả lời, mời khách nhắn LINE @534zwthb và ghi lại để giám đốc xử lý.
2. **Thả cảm xúc và trả lời** mọi bình luận trên bài của Trang (cả bình luận chọn số/chọn A–B).
3. **Mời người đã bày tỏ cảm xúc thích Trang** (nút "Mời" trong danh sách cảm xúc của bài). Theo hạn mức Meta, không mời dồn.
4. **Chia sẻ bài khuyến mại 12:00 lên Tin (Story)** của Trang.
5. **Ghi nhật ký** `docs/sns/nhat-ky-tuong-tac.md`: số bình luận, tin nhắn, lượt thích Trang mới, câu hỏi cần giám đốc trả lời.

## Agent không làm
- Không bình luận dạo, không nhắn tin hàng loạt cho người lạ, không đăng lặp một bài vào nhiều nhóm (spam theo luật Meta → khóa Trang).
- Không viết như lời khách, không đánh giá giả, không nhờ người khác khen (ステマ規制).
- Không bấm "Quảng bá", không chạy quảng cáo.
- Không hứa kết quả về da, không dùng 美白 / 永久脱毛.

## Đăng vào nhóm cộng đồng (làm tay, có duyệt)
- Mỗi tuần agent soạn sẵn 1 bài cho mỗi nhóm hợp lệ (nhóm người Việt ở Tokyo/Saitama, nhóm người Philippines ở Tokyo/Adachi, nhóm địa phương 足立区), ghi rõ là bài của tiệm, đọc luật nhóm trước.
- Nhân viên hoặc giám đốc tự đăng, hoặc agent đăng khi giám đốc duyệt từng nhóm.
