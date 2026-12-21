# Đẩy tương tác bài nhân viên đăng (từ 20/12/2026)

Giám đốc 20/12/2026: "Không đăng bài tự động lên các nền tảng nữa mà hãy giúp đẩy tương tác các bài mà nhân viên tôi sẽ đăng kể từ hôm nay."

Từ 20/12/2026:
- **Agent không tự viết và không tự đăng bài mới** trên bất kỳ kênh nào: FB 3 Trang, Instagram, Threads, X, TikTok, Google, nhóm FB, story, và cả bài 美容コラム trên website.
- **Nhân viên đăng bài** bằng ảnh và video thật của tiệm.
- **Agent hỗ trợ:** kiểm bài, trả lời bình luận thật, đo số liệu, gợi ý cho nhân viên.

Đã góp ý qua ChatGPT YUME-ENG-01 (20/12): hướng đi đúng; agent không tự bấm thích/theo dõi hàng loạt; chia sẻ story và ghim bài phải được giám đốc cho phép.

## Kiểu bài từ 21/12/2026 (giám đốc) – áp dụng cho cả nhân viên và agent
- **Dừng hẳn bài kiểu thẻ chữ, bảng giá** (nền be, khung vàng, danh sách giá). Bài phải là ảnh hoặc video thật của quán, ảnh chiếm gần hết khung.
- Tỷ lệ mỗi 10 bài: **7 da mặt, 3 móng**. Móng tạm dừng tới khi có ảnh mới: nhân viên thấy ảnh móng hiện có chưa đẹp.
- Chữ trên ảnh: tối đa 2 dòng ngắn, font không chân đậm, màu trắng thêm một chỗ hồng, một ô giá nhỏ. **Không dùng font có chân màu vàng kiểu cũ.**
- Chữ không che mặt khách. Không ảnh trước/sau, không ảnh dựng máy, không hứa kết quả.
- 7 bài da mặt 21–27/12 giám đốc giao agent đăng: `docs/sns/kho-bai/da-mat-21-27-12.json`. Ngoài các bài được giao như vậy, agent vẫn không tự viết bài mới.
- Bài FB không dán link website: mỗi tháng Facebook chỉ cho Trang đăng 8 bài có link (Trang 竹ノ塚 đã hết lượt tới 1/1/2027). Ghi "プロフィールのリンク / link ở trang cá nhân / the link on our page".

## Quyền hiện tại (giám đốc đổi bằng cách sửa dòng này)
- Chia sẻ bài nhân viên lên story của tiệm: **ĐÃ CHO PHÉP** (giám đốc 21/12/2026: "Cho phép AI tự chia sẻ story"). Cách làm ở mục "Chia sẻ story" dưới đây.
- Ghim bài tốt nhất tuần: **CHƯA CHO PHÉP**. Agent chỉ đề xuất, không tự ghim.
- Bài đã hẹn giờ từ trước 21–26/12 (Threads, FB 3 Trang, X, Google, story): **giám đốc 21/12 cho chạy nốt đến 26/12**. Tối 21/12 giám đốc bảo dừng kiểu thẻ: 15 bài thẻ FB 22–26/12 đã về bản nháp, 15 story thẻ dời sang 15/1/2027, 3 bài Google đổi sang ảnh thật. Bài chữ ở X và Threads vẫn chạy. Đây là bài cũ của agent, không tính là bài nhân viên (chữ ở `docs/sns/threads/lich-threads.json`, `docs/sns/kho-bai/da-long-19-12.json`, `docs/sns/kho-bai/tuan-20-26-12.json`, `docs/sns/story/stories-3-26-12.json`), nhưng vẫn trả lời bình luận dưới các bài này. Sau 26/12 không còn bài hẹn nào.

## Chia sẻ story (đã cho phép từ 21/12/2026)
- **Bài được chia sẻ:** bài nhân viên mới, đã qua bước kiểm, không có lỗi. Bài có lỗi thì chờ sửa xong mới chia sẻ. Không chia sẻ lại bài hẹn giờ cũ của agent (đến 26/12 đã có story hẹn sẵn).
- **Mỗi bài chia sẻ 1 lần** lên story của chính tài khoản đã đăng bài:
  - bài IG → story IG;
  - bài FB Trang nào → story Trang đó.
  - Bài tiếng Việt hoặc tiếng Anh hợp khách nước ngoài thì có thể thêm 1 lần lên story Trang YUME SPA (VI) / Tokyo (EN).
  - Threads, X, TikTok, Google: không có story để chia sẻ → bỏ qua.
- **Tối đa 3 story mỗi tài khoản mỗi ngày**, tính cả story hẹn giờ cũ. Cách nhau ít nhất 2 giờ.
- **Cách làm, theo thứ tự ưu tiên:**
  1. Nút "Chia sẻ lên tin / Share to story" ngay trên bài.
  2. Không có nút trên web → Meta Business Suite, phần tạo tin. Dùng ảnh/video gốc của bài: tải về thư mục tạm ngoài repo, không chỉnh, không thêm chữ quảng cáo mới.
  - Có thể thêm nhãn liên kết `https://yumebeautyspa.com/?utm_source=<ig|fb>&utm_medium=story&utm_campaign=staff`.
- **Không làm được** (web không hỗ trợ, đòi đăng nhập/xác minh) → ghi "chưa chia sẻ được – nhân viên chia sẻ bằng điện thoại" vào gợi ý cuối ngày.
- **Ghi nhật ký:** mỗi story đã chia sẻ (bài nào, tài khoản nào, giờ). Cột `ghi_chu` trong CSV ghi "story <kênh> <giờ>".
- Nền tảng báo hạn chế → dừng chia sẻ story, báo giám đốc.

## Agent làm mỗi lượt (11:30, 15:30, 21:30)
1. **Tìm bài mới của nhân viên** trên FB 3 Trang (竹ノ塚 JA, YUME SPA VI, Tokyo EN), Instagram, Threads, X, TikTok và ảnh/bài mới trên hồ sơ Google.
   - Bài mới = bài đăng từ 20/12 không nằm trong lịch cũ của agent (4 tệp ở mục "Quyền hiện tại").
   - Ghi vào `docs/sns/bao-cao/bai-nhan-vien.csv`. Cột: ngày giờ đăng, kênh, link bài, loại (ảnh/video/reel), chủ đề, ngôn ngữ, lỗi kiểm, số liệu 24h/72h/7 ngày.
   - **Không ghi tên nhân viên** (repo công khai).
2. **Kiểm bài (không sửa, không xóa bài của nhân viên):**
   - Từ cấm theo `BAN-GIAO-CODEX.md`: 美白・永久脱毛・治療・改善・医療・小顔・アンチエイジング; hứa kết quả trên da.
   - Giá phải khớp `assets/js/menu-data.js`. Không gạch giá. Không ưu đãi chưa duyệt.
   - Mặt khách chưa có phiếu đồng ý. Khách khai trương 19/12 và khách làm da mặt đã đồng ý; người khác thì hỏi lại.
   - Số điện thoại, tên, thông tin riêng của khách; ảnh tiệm khác hoặc ảnh không rõ giấy phép.
   - Có lỗi → ghi "Việc cần giám đốc" trong nhật ký + tóm tắt cuối lượt (link bài, lỗi gì, gợi ý sửa).
3. **Trả lời mọi bình luận thật** dưới bài nhân viên, trong lượt kế tiếp (mục tiêu ≤4 giờ trong giờ mở cửa):
   - Trả lời bằng vai Trang/tài khoản tiệm, đúng ngôn ngữ người bình luận (JA/VI/EN/中文), theo skill `viet-tu-nhien`. Thả tim cho bình luận đó.
   - Hỏi giá hay lịch → trả lời bằng `menu-data.js` + LINE @534zwthb / website.
   - Việc ngoài quyền (tình trạng da, dị ứng, khiếu nại, hủy lịch) → mời nhắn LINE, ghi cho giám đốc.
   - Bình luận rác/quảng cáo → không trả lời, ghi lại; không tự ẩn/xóa.
4. **Hộp thư và đánh giá:** tin nhắn Meta Business Suite, X, Threads, TikTok, đánh giá và câu hỏi Google (**giám đốc 21/12: đánh giá Google trả lời bằng tiếng Nhật**, kể cả khách viết tiếng khác; です・ます, mỗi câu một khác, bám điều khách viết, không hứa kết quả, không nhắc chuyện riêng, không nhận dịch vụ tiệm không có; đánh giá của người trong tiệm hoặc nội dung không khớp ngày mở tiệm thì báo giám đốc, không trả lời) – phần còn lại như trước (`SALE-TU-DONG.md` mục "Trả lời khách").
5. **Đo số liệu** mỗi bài sau 24 giờ, 72 giờ, 7 ngày:
   - Số liệu: lượt xem/tiếp cận, thích, bình luận, lưu, chia sẻ; video thì tỷ lệ xem hết nếu Insights có.
   - Chỉ đọc Insights chính thức, ghi vào CSV.
6. **Gợi ý cho nhân viên** (lượt 21:30):
   - Bài nào cần trả lời thêm; bài nào nên chia sẻ lên story; giờ đăng ngày mai; 1 ý tưởng bài từ việc thật trong tiệm (không viết sẵn bài).
   - Chủ nhật: top 3 bài tuần, đề xuất bài để ghim, 3 điều chỉnh cho tuần sau.
7. **Ghi nhật ký** `docs/sns/nhat-ky-sale.md`, commit, push.

## Agent không làm
- Không tự viết/đăng bài, story, bài nhóm, bài Google, bài website mới.
- Không tự ghim (chưa cho phép). Story chỉ chia sẻ theo mục "Chia sẻ story".
- Không sửa, xóa, ẩn bài hay bình luận.
- Không bình luận giả làm khách; không dùng tài khoản cá nhân giả khách; không nhóm đổi like; không mua like/follow; không gắn thẻ người lạ; không nhắn tin riêng hàng loạt.
- X: không tự bấm thích (luật X cấm tự động thích ngoài API).
- Không bấm "Quảng bá"/"Boost", không chạy quảng cáo trả phí.
- Nền tảng nào cảnh báo hạn chế → dừng thao tác đó ngay, báo giám đốc.

## Giờ đăng gợi ý cho nhân viên (thử 30 ngày, giờ Nhật)
| Kênh | Giờ chính | Giờ phụ |
|---|---|---|
| Instagram | 19:00–22:00 | 12:00–13:00 |
| TikTok | 20:00–23:00 | 17:00–19:00 |
| FB 竹ノ塚 (JA) | 19:00–21:00 | 12:00–13:00 |
| FB YUME SPA (VI) | 20:00–23:00 | 12:00–13:00 |
| FB Tokyo (EN) | 19:00–22:00 | 12:00–14:00 |
| Threads | 20:00–22:00 | 12:00–13:00 (≤1 bài/ngày, không link) |
| X | 07:00–09:00 | 19:00–22:00 |
| Google | 10:00–12:00 | 17:00–19:00 |

Công sức 30 ngày đầu (ChatGPT gợi ý): Instagram 35% · Google 30% · FB 3 Trang 20% · TikTok 10% · Threads + X 5%.

## Checklist nhân viên trước khi bấm đăng
1. Ảnh/video thật của Yume.
2. Khách trong ảnh đã đồng ý (không thì chỉ chụp tay/móng, không lộ mặt).
3. Không lộ thông tin riêng của khách (tên, mặt chưa đồng ý, phiếu, màn hình điện thoại).
4. Không dùng từ cấm (美白・永久脱毛・治療・改善・小顔…), không hứa kết quả.
5. Giá đúng bảng giá, ghi 税込, ghi rõ điều kiện ưu đãi.
6. Không gạch giá.
7. Đúng chính tả, mỗi bài một ngôn ngữ.
8. Có vị trí 竹ノ塚 / 足立区 và 2–5 thẻ hợp (#竹ノ塚ネイル #足立区ネイル …).
9. Có cách đặt lịch (LINE @534zwthb hoặc link ở hồ sơ).
10. Đăng xong 1 giờ đầu: nhân viên ở lại trả lời bình luận nếu đang rảnh.

## Chỉ số và ngưỡng (KPI nội bộ, ChatGPT YUME-ENG-01)
| Chỉ số | Mục tiêu | Xem lại khi |
|---|---|---|
| Bình luận cần trả lời đã trả lời | ≥95% | <90% |
| Thời gian trả lời (giờ mở cửa) | ≤4 giờ | >8 giờ |
| Tương tác / tiếp cận | ≥3% | <1% |
| (Lưu + chia sẻ) / tiếp cận | ≥1% | <0,5% |
| Xem hết video 15–30 giây | ≥30% | <15% |
| Cảnh báo vi phạm nền tảng | 0 | 1 cảnh báo → dừng thao tác đó |

Chỉ kết luận khi có 10–15 bài cùng loại; không kết luận từ một bài.
