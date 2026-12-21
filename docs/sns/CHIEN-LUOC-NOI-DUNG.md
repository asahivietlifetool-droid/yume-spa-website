# Chiến lược nội dung mạng xã hội – Yume Beauty Spa & Nail 竹ノ塚

Soạn 2/12/2026 theo yêu cầu giám đốc: quản trị mọi kênh như một người làm social thật, nhiều dạng bài để hút khách, không chỉ khuyến mãi. Áp dụng từ 2/12; lịch chi tiết cho 20/12 trở đi lấy từ kho bài `docs/sns/kho-bai/`.

## 1. Mục tiêu
- Trước 12/12: người quanh 竹ノ塚・西新井・北千住・草加・谷塚 biết có tiệm mới, follow, kết bạn LINE.
- 12–19/12: lấp lịch nhận khách (WEB予約 / LINE), dùng hết suất 50 khách đầu.
- Sau 19/12: khách quay lại (thẻ tích điểm), khách mới qua bài lưu/chia sẻ.

Đo hằng tuần (thứ Bảy): lượt tiếp cận, lượt lưu, lượt chia sẻ, lượt xem trang cá nhân, lượt bấm link, số bạn LINE, số lịch đặt theo nguồn (câu hỏi 「当店を知ったきっかけ」 trên Square). Bài nào được lưu nhiều thì làm tiếp dạng đó, bài nào thấp hai tuần liền thì bỏ.

## 2. Sáu nhóm nội dung và tỷ lệ
| Nhóm | Tỷ lệ | Ví dụ |
|---|---|---|
| Mẹo hữu ích | 30% | giữ gel lâu hơn mùa đông; da tay khô khi rửa tay nhiều; móng ngắn vẫn xinh; chuẩn bị gì trước buổi làm nail; tháo gel ở nhà không nên tự bóc |
| Xu hướng / tin làm đẹp theo mùa | 15% | màu móng mùa đông, nail Giáng sinh, nail năm mới, nail 成人式, Valentine. **Chỉ dùng tin có nguồn thật**, ghi nguồn trong ghi chú nội bộ, không bịa số liệu |
| Chuyện phiếm / đời thường | 15% | tan làm 19h ở ga 竹ノ塚, trời lạnh, câu hỏi vui ("móng ngắn hay dài?"), chuyện nhân viên chọn màu |
| Mẫu & hậu trường | 15% | mẫu sample, quá trình làm (Reels), chuẩn bị dụng cụ, vệ sinh dụng cụ. Không chụp nội thất tiệm (giám đốc dặn); ảnh thật của tiệm khi có thì thay ảnh minh họa |
| Tương tác | 10% | bình chọn màu, đoán thời gian làm, hỏi đáp, "bạn chọn số mấy?" |
| Ưu đãi / đặt lịch | ≤15% | giá lần đầu, 50 khách đầu, thẻ tích điểm, giờ mở cửa |

Khuyến mãi không quá 1/6 số bài. Mỗi bài chỉ một ý chính.

### Cân đối ba mảng dịch vụ (giám đốc 2/12: "quán không chỉ có móng mà còn da mặt, triệt lông")
| Mảng | Tỷ lệ bài mỗi kênh (từ 2/12) | Dạng bài hợp nhất |
|---|---|---|
| Nail | 60% → **45% từ 13/12** | mẫu, bình chọn màu, Reels quá trình, nail công sở / Giáng sinh / năm mới / 成人式 |
| Facial | 25% → **30% từ 13/12** | mẹo da mùa đông khô lạnh, so sánh gói 40/60/90 phút, "thư giãn sau giờ làm", combo nail + facial |
| Triệt lông (ムダ毛ケア) | 15% → **25% từ 13/12** | giới thiệu nhẹ: buổi tư vấn diễn ra thế nào, chuẩn bị da trước, chăm sóc sau, hỏi đáp |

- Triệt lông: **giá theo menu bản 3 (giám đốc duyệt 21/12/2026)**, luôn lấy từ `assets/js/menu-data.js` (nhóm light / kids / menlight), không chép giá từ bài cũ. Ví dụ 光 両ワキ ¥1,650, VIO ¥4,950, 全身 ¥12,100 / ¥15,400; 6回コース 12％OFF. Có cho nam từ ¥2,200 (râu/mặt nhân viên nữ, vùng khác nhân viên nam đặt trước, không VIO/toàn thân). Không còn gói 12 lần, gói 1 năm. Bài về trẻ em: chỉ ghi điều kiện (phụ huynh đi cùng, bé tự muốn), không dùng ảnh trẻ em. Bài có giá thì: lấy đúng menu-data, ghi 税込, kèm 「仕上がりには個人差があります」 và 「医療行為ではありません」, không so sánh "通常→", không %OFF. Bài và story 3–26/12 soạn trước 2/12 vẫn không có giá (đúng lúc soạn); script kiem-tra.mjs của hai lô đó vẫn chặn giá ムダ毛ケア – lô mới thì sửa luật trong script.
- Facial: ghi giá từng món theo menu bản 3 (¥5,500〜; メンズ ¥6,050〜; combo với nail ¥5,980〜). 5回コース 12％OFF. Yume プリヴェ: chưa quảng bá cho tới khi bộ hợp đồng được sửa xong.
- Pháp lý: ở Nhật, làm hỏng nang lông bằng năng lượng (laser…) là hành vi y tế. Giám đốc 3/12/2026: chữ 脱毛 (光脱毛, triệt lông, hair removal) vẫn dùng được như các salon エステ khác; tên chính trong menu vẫn là ムダ毛ケア. Không 永久 / triệt vĩnh viễn, không 脱毛効果, không tên thiết bị, không hứa "không mọc lại" ([Bộ Y tế 厚生労働省](https://www.mhlw.go.jp/)).
- ChatGPT (YUME-GROWTH-02) khuyên tháng đầu 70/25/5 để khách nhớ Yume là tiệm nail trước; giám đốc muốn cân đối → chốt 60/25/15, xem số liệu sau 2 tuần rồi chỉnh. **Giám đốc 5/12: da + triệt lông dự kiến 50–60% doanh thu → từ 13/12 dùng 45/30/25 (nail/facial/triệt lông); chiến dịch riêng 6–12/12 ở `docs/sns/chien-dich-da-long/`.**

### Mốc địa phương
- **光の祭典2026** (足立区): khu chính 元渕江公園 28/11–25/12; đèn ở 竹ノ塚駅東口 và 竹の塚けやき大通り đến 11/1/2027 ([adachikanko.net](https://www.adachikanko.net/5event_2026)). Làm "nail lên hình đẹp dưới đèn mùa đông", không tự nhận là nhà tài trợ, không ghi giờ thắp đèn khi chưa xác nhận.
- **成人の日 11/1/2027**: quảng bá 成人式ネイル từ 12/12, nhận lịch trước từ 20/12, cao điểm 4–10/1.

## 3. Vai trò từng kênh và nhịp đăng
| Kênh | Vai trò | Nhịp | Giờ |
|---|---|---|---|
| Instagram @yumebeautyspa_takenotsuka (JA) | kênh chính khách Nhật: ảnh mẫu, cẩm nang dạng nhiều trang (carousel), Reels | ≥3 bài/ngày đến 19/12, sau đó 2–3 bài/ngày (1 mẹo/xu hướng, 1 mẫu/hậu trường hoặc chuyện phiếm, 1 tương tác hoặc ưu đãi), Reels 2–3/tuần | 12:00 · 16:00–17:30 · 19:30–21:30 |
| Story Instagram/Facebook | bình chọn, đố vui, nhắc giờ trống trong ngày | mỗi ngày 1–3 | trưa, chiều |
| Facebook 竹ノ塚 (JA) | như Instagram + thông báo, nhóm địa phương | 1–2/ngày | 12:00, 20:00 |
| Facebook YUME SPA (VI) | cộng đồng người Việt: mẹo làm đẹp khi đi làm ở Nhật, ưu đãi | 1–2/ngày | 21:00 |
| Facebook Tokyo (EN) | người nước ngoài: cách đặt lịch, mẫu, giá rõ ràng | 1/ngày | 19:00 |
| X @YumeBeautySpaN | tin nhanh, mẹo một câu, trả lời | 2–3/ngày | 8:00, 12:30, 21:00 |
| Threads | chuyện phiếm, câu hỏi mở, hậu trường | 2/ngày | 12:00, 22:00 |
| Google | bài cập nhật: ưu đãi, giờ, mẫu mới | 1–2/tuần | |
| LINE @534zwthb | tin gửi bạn bè: ưu đãi, giờ còn trống | tối đa 2 tin/tháng (gói miễn phí giới hạn số tin) | |

## 4. Lịch tuần mẫu (từ 20/12)
| Thứ | 12:00 | 16:00–17:30 | 19:30–21:30 |
|---|---|---|---|
| Hai | Mẹo (carousel) | Chuyện phiếm | Mẫu |
| Ba | Xu hướng | Mẫu / hậu trường | Hỏi đáp |
| Tư | Mẹo | Reels quá trình | Bình chọn |
| Năm | Mẫu | Chuyện phiếm | Mẹo |
| Sáu | Ưu đãi cuối tuần | Reels | Chuyện phiếm |
| Bảy | Xu hướng | Mẫu | Bình chọn |
| CN | Mẹo | Hậu trường | Ưu đãi / nhắc thẻ tích điểm |

Mốc tháng 12–1: Giáng sinh 25/12, tiệc cuối năm (忘年会), năm mới (正月ネイル), 成人式 ngày 11/1/2027, Valentine (đặt lịch từ cuối tháng 1).

## 5. Cách làm mỗi tuần
1. Thứ Năm: soạn bài tuần sau theo bảng trên (JA trước, rồi VI/EN viết lại cho người đọc của kênh đó, không dịch máy).
2. Gửi ChatGPT lọc chéo (trò chuyện tạm thời, không ghi đè nháp, dặn "không emoji"), rồi tự kiểm: giá đúng `assets/js/menu-data.js`, điều kiện ưu đãi, 景品表示法, từ cấm (治療・改善・美白・小顔・永久脱毛…), không icon.
3. Thứ Sáu: hẹn giờ trong Business Suite (IG + FB), X, Google; Threads đăng tay.
4. Hằng ngày: trả lời bình luận/tin nhắn trong giờ mở cửa, lâu nhất 2 giờ. Không bình luận dạo, không giả làm khách, bài nhờ khách đăng có thưởng phải ghi 広告/#PR.
5. Thứ Bảy: xem số liệu (mục 1), ghi vào `docs/sns/nhat-ky-tang-truong.md`, chỉnh tỷ lệ.

## 6. Quy tắc giữ nguyên
- Giọng: cô gái trẻ mê làm đẹp, tươi, dí dỏm; câu ngắn; từ khóa lồng tự nhiên (xem `docs/sns/KE-HOACH-1-TUAN.md`).
- Không emoji/icon. Giữ ①②③ và ※.
- Ảnh minh họa ghi 「※写真はイメージです」. Không ảnh nội thất. Không dịch vụ エステ thân.
- Instagram tối đa 5 hashtag/bài; link ghi "プロフィールのリンクから".
- Giờ: 10:00–22:00, nhận khách cuối 20:30.
- "Chủ tiệm là người Nhật, có nhân viên người Việt hỗ trợ" (bài VI).
