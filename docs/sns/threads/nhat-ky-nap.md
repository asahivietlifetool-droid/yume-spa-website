# Nhật ký nạp lịch Threads

Task `yume-threads-nap-lich` (22:40 mỗi tối) và người nạp tay ghi một mục mỗi lần chạy: ngày giờ, số bài đang hẹn trước/sau, id đã nạp, bài bo-qua, lỗi. Mới nhất ở cuối.

## 2/12/2026 sáng – nạp tay (Claude, box SNS/LINE)
- Trước: 0 bài hẹn. Sau: 25 bài (01a…08a, 2/12 12:00 → 9/12 12:00).
- Còn 38 bài "cho" (9/12 19:30 → 26/12 22:00).
- Giám đốc cho phép task tự động; task tạo lúc 2/12, lần chạy đầu tối 2/12.

## 9/12/2026 0:20–0:30 – sửa lịch theo giám đốc (Claude, nạp tay)
- Lý do: Threads gỡ 4 bài 7–8/12 vì spam (đăng nhiều bài/ngày, có link). Giám đốc duyệt: ≤1 bài/ngày, bỏ link.
- Trước: 1 bài hẹn (08a, còn 2 link) → đã xóa bản hẹn đó.
- lich-threads.json: giữ 18 bài (1 bài/ngày 9–26/12), bỏ link trong 11 bài; 21 bài còn lại → bo-qua.
- Đã hẹn 18 bài: 08a, 09a, 10b, 11a, 12a, 13a, 14a, 15a, 16a, 17a, 18a, th-1220…th-1226 (12:00; 10b 19:30; 11a, 18a 10:00). Sau: 18 bài hẹn, 0 link. Không còn bài "cho" → task nạp lịch tối nay sẽ ghi "đã nạp hết".
- Đã gửi Request review 4 bài bị gỡ (lý do: không vi phạm, đăng để giới thiệu tiệm) – Threads báo phản hồi trong khoảng 4 ngày.

## 18/12/2026 22:40 – task tự động
- `threads-next.mjs`: da-hen 42, bo-qua 21, cho 0.
- Đã nạp hết lịch Threads – giám đốc tắt task hoặc giao lịch mới. (Lịch đã hẹn kéo đến 26/12; không mở Threads, không nạp bài nào.)
