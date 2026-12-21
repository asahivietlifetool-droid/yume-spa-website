# Square – bản 3 theo menu giám đốc duyệt 21/12/2026

Nguồn giá, tên, thời gian: `assets/js/menu-data.js`. Tệp này chỉ ghi quy tắc riêng của Square; danh sách cũ ở `square-ban-2.*`.

- Tên dịch vụ = mã menu + tên (ví dụ `B2-3 プラチナ・ハイドレーション`). Mỗi dịch vụ có 10 phút dọn sau giờ làm.
- B1, B2, B4: giá cố định, đặt online, người làm = nhóm フェイシャル. B2-2 (150 phút) nhận muộn nhất 19:00.
- C1, C2: đặt online, khách nữ / bé gái. Mô tả ghi 6回コース 12％OFF; bỏ gói 12 lần, gói 1 năm.
- C4 (nam): C4-1, C4-2 (râu, mặt) đặt online, nhân viên nữ làm. C4-3…C4-10 không đặt online vì cần xếp nhân viên nam trước.
- B3 Yume プリヴェ: không đưa lên Square cho tới khi bộ hợp đồng sửa xong.
- D (set): D-2, D-3, D-5, D-6 bật đặt online, gán cho nhân viên làm được cả móng và da mặt; D-1, D-4 có móng chân nên không đặt online. Chỉ hiện trên trang khách khi nhân viên đó mở nhận lịch online.
- Giá lần đầu và 先着50名様 500円引き: Square hiện giá thường, trừ khi thanh toán; mô tả ghi rõ điều này.

## Mô tả dịch vụ (viết lại 21/12/2026)

- Square chỉ dùng tiếng Nhật. Khách Việt, Anh đối chiếu bằng mã món (A1-2, B1-1…); trang vi/en đã dặn ở bước 1 của cách đặt lịch.
- Trang khách chỉ hiện khoảng 2 dòng đầu, nên dòng đầu phải nói ngay món đó là gì hoặc hợp với ai.
- Móng: dòng 1 = nội dung món + 「※写真は当店の施術例です。」, sau đó là phần bao gồm, rồi dặn báo gel cũ.
- Da mặt (B1, B2, B4): 【こんな方に】→【内容】→【このコースについて】→【5回コース】→【ご確認ください】. Chữ lấy từ `pain`, `inc`, `why` trong `menu-data.js`; đổi ở đó thì đổi luôn trên Square.
- Lông (C1, C2, C4): giới thiệu →【料金】→【ご来店の前に】→【初めての方へ】→【お受けできない方・ご相談いただきたい方】→【ご確認ください】. Giữ đủ các câu bắt buộc.
- Không sửa giá, thời gian, tên khi đổi mô tả. Không bấm 削除.
