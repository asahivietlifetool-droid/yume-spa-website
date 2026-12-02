# Kiểm tra tổng thể mạng xã hội và trang web – trưa 2/12/2026

Người viết: Claude (box SNS/LINE). Giám đốc yêu cầu: kiểm lại toàn bộ, đánh giá độ chỉnh chu, đề xuất cải thiện.

Cách kiểm: đếm trực tiếp bài đang hẹn trên Business Suite, X, Threads; chạy script tự kiểm cho mọi tệp bài (từ cấm, emoji, giá so với `assets/js/menu-data.js`); mở các trang web thật; đọc lịch sử chạy của các task tự động; đối chiếu tệp bàn giao với thực tế.

## 1. Chấm điểm

| Hạng mục | Điểm | Nhận xét ngắn |
|---|---|---|
| Lịch đăng đang chạy | 9.5/10 | 6 kênh khớp báo cáo từng bài, không trùng, không thiếu ngày |
| Nội dung đúng luật, đúng giá | 8.5/10 | Kho 20–26/12 và 72 story: 0 lỗi. Lô cũ 2–19/12 còn 1 bài dùng chữ 脱毛 |
| Trang web | 9/10 | Mọi trang trả 200, trang tĩnh khớp nguồn, giờ 20:30 thống nhất |
| Task tự động | 4/10 | Chưa task nào chạy trọn một lần: đều dừng chờ hỏi quyền |
| Tệp bàn giao cho agent khác | 6 → 8/10 | Dài, có dòng cũ trái nhau; đã thêm mục "hiện trạng" lên đầu |
| Tài liệu nội bộ bị công khai | 5/10 | Repo công khai nên tệp nội bộ mở được trên yumebeautyspa.com; đã chặn Google |

## 2. Số bài đang hẹn (đếm lúc 11:50)

| Kênh | Bài | Story | Khoảng ngày |
|---|---|---|---|
| Instagram @yumebeautyspa_takenotsuka | 78 (69 ảnh + 9 Reels) | 24 (18:00) | 2 → 26/12 |
| FB 竹ノ塚 (JA) | 40 | 24 (18:00) | bài 2 → 19/12 |
| FB YUME SPA (VI) | 47 | 24 (20:00) | 2 → 26/12 |
| FB Tokyo (EN) | 47 | 24 (19:30) | 2 → 26/12 |
| X @YumeBeautySpaN | 63 | – | 2 → 26/12 |
| Threads | 25 (+38 chờ nạp) | – | 2/12 12:00 → 9/12 12:00 |

Tất cả khớp báo cáo `2026-12-02-lich-dang.md`.

## 3. Lỗi và chỗ chưa ổn

1. **Task tự động chưa chạy được lần nào.** Task kiểm 21:00 (tối 1/12) dừng ở bước mở Chrome, không ghi nhật ký; lần chạy thử task nạp Threads (sáng 2/12) dừng ở lệnh git đầu tiên. Cả hai đều chờ giám đốc bấm cho phép, và agent không được tự bấm thay. Nếu tối nay không ai bấm, task nạp Threads lại dừng. Hạn chót nạp bài là trước 19:30 ngày 9/12.
2. **Bài 05b (6/12 19:30) dùng chữ 脱毛 / triệt lông / hair removal** trên IG, 3 Trang FB, X, Threads (Google 6/12 có thể cũng có). Luật mới chỉ dùng ムダ毛ケア. Bài này soạn ngày 1/12, trước khi có luật. Chữ 脱毛 không vi phạm luật nhà nước, nhưng lệch giọng với các bài sau và dễ bị hiểu là hứa kết quả.
3. **Task 21:00 đã lỗi thời:** chưa kiểm Instagram và Threads (2 kênh mới từ 2/12) và tự dừng sau 8/12.
4. **Tài liệu nội bộ công khai:** repo GitHub để công khai, nên tệp bàn giao, báo cáo và tư vấn ChatGPT mở được ở yumebeautyspa.com/…; robots.txt trước đây cho Google lấy mọi thứ. Không có mật khẩu, khóa hay dữ liệu khách (đã quét), nhưng người lạ có thể đọc chiến lược và ghi chú nội bộ.
5. **Trang FB 竹ノ塚 không có bài feed 20–26/12** (chỉ có story); **Reels chưa lên Facebook** vì tải video bị từ chối từ 1/12.
6. **Thẻ tích điểm** có trong bài (giảm ¥500 ở ô 10 và 20, ¥1,000 ở ô 30) nhưng chưa có trên trang web hay bảng giá.

## 4. Đã sửa ngay

- `robots.txt` (dựng từ `tools/build.mjs`): chặn Google lấy `/docs/`, `/print/`, `/tools/`, `/src/`, `/staff/`, `/cham-cong`, mọi tệp `.md`. Trang cho khách không bị ảnh hưởng; sitemap không chứa đường dẫn nào trong số này.
- `BAN-GIAO-CODEX.md`: thêm mục "HIỆN TRẠNG" (số bài từng kênh, tài khoản đang dùng, task, lỗi đã biết) lên đầu phần mạng xã hội. Đánh dấu "(cũ)" các dòng trái với thực tế: IG chưa nối, chưa có portfolio, Threads chưa có tài khoản, IG cũ.
- Danh sách việc của giám đốc trong báo cáo lịch đăng: thay "bấm Run now" bằng việc có mặt lúc task chạy tối nay.

## 5. Đề xuất cải thiện (theo thứ tự)

1. **Tối nay giám đốc ở cạnh máy khoảng 21:06 và 22:54.** Khi app Claude hỏi quyền (git, Chrome), chọn cho phép luôn cho task đó. Làm một lần, các tối sau tự chạy.
2. **Sửa bài 05b trước 6/12 19:30:** thay 脱毛メニュー → ムダ毛ケアメニュー, triệt lông → chăm sóc lông (ムダ毛ケア), hair removal → hair care (ムダ毛ケア). Cần sửa 6 kênh. Agent làm được khi giám đốc đồng ý.
3. **Cập nhật task 21:00:** thêm Instagram, Threads; đối chiếu bài đã lên hôm nay với lịch; chạy tiếp sau 8/12.
4. **Tách tài liệu nội bộ sang repo riêng tư** (như `yume-staff-app`, `yume-spa-photos`). Đây là việc lớn: App quản trị đang đọc báo cáo từ yumebeautyspa.com, nên cần đổi nguồn đọc. Giám đốc quyết.
5. Giám đốc thử tải tay 1 video lên Trang FB để xem Facebook báo gì. Nếu được thì đưa 9 Reels lên Facebook.
6. Thẻ tích điểm: khi giám đốc xác nhận đã phát thẻ, thêm điều kiện thẻ vào trang menu để bài đăng và trang web khớp nhau.
