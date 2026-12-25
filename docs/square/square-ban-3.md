# Square – bản 3 theo menu giám đốc duyệt 21/12/2026

Nguồn giá, tên, thời gian: `assets/js/menu-data.js`. Tệp này chỉ ghi quy tắc riêng của Square; danh sách cũ ở `square-ban-2.*`.

- Tên dịch vụ = mã menu + tên (ví dụ `B2-3 プラチナ・ハイドレーション`). Mỗi dịch vụ có 10 phút dọn sau giờ làm.
- B1, B2, B4: giá cố định, đặt online, người làm = nhóm フェイシャル. B2-2 (150 phút) nhận muộn nhất 19:00.
- C1, C2: đặt online, khách nữ / bé gái. Mô tả ghi 6回コース 12％OFF; bỏ gói 12 lần, gói 1 năm.
- C4 (nam): C4-1, C4-2 (râu, mặt) đặt online, nhân viên nữ làm. C4-3…C4-10 không đặt online vì cần xếp nhân viên nam trước.
- B3 Yume プリヴェ: không đưa lên Square cho tới khi bộ hợp đồng sửa xong.
- D (set): D-2, D-3, D-5, D-6 khách đặt online được từ 26/12/2026 (giám đốc duyệt), gán nhóm フェイシャル và nhân viên làm được cả hai. Có khách đặt set thì gọi thêm thợ móng cho phần móng. D-1, D-4 có móng chân nên không đặt online. Nhân viên làm được cả hai không nhận lịch online, nên chỉ gán người đó thì món không hiện.
- Giá lần đầu: khách đặt ở nhóm はじめての方 (mục riêng bên dưới), đúng giá quảng cáo. 先着50名様 500円引き: trừ khi thanh toán, mô tả ghi rõ.

## Mô tả dịch vụ (viết lại 21/12/2026)

- Square chỉ dùng tiếng Nhật. Khách Việt, Anh đối chiếu bằng mã món (A1-2, B1-1…); trang vi/en đã dặn ở bước 1 của cách đặt lịch.
- Trang khách chỉ hiện khoảng 2 dòng đầu, nên dòng đầu phải nói ngay món đó là gì hoặc hợp với ai.
- Móng: dòng 1 = nội dung món + 「※写真は当店の施術例です。」, sau đó là phần bao gồm, rồi dặn báo gel cũ.
- Da mặt (B1, B2, B4): 【こんな方に】→【内容】→【このコースについて】→【5回コース】→【ご確認ください】. Chữ lấy từ `pain`, `inc`, `why` trong `menu-data.js`; đổi ở đó thì đổi luôn trên Square.
- Từ 22/12: gói xây tiếp trên gói khác thì 【このコースについて】 ghi thêm "＋¥…・＋…分で" được gì (B1-2, B1-4, B2-3, B2-4, B2-5, B2-8, B4-2; B1-3 chỉ sang B2-4). Đổi giá hay phút thì phải sửa các câu này. Không nhắc chuyện nặn hay "không nặn" ở món nào.
- Lông (C1, C2, C4): giới thiệu →【料金】→【ご来店の前に】→【初めての方へ】→【お受けできない方・ご相談いただきたい方】→【ご確認ください】. Giữ đủ các câu bắt buộc.
- Không sửa giá, thời gian, tên khi đổi mô tả. Không bấm 削除.

## Ảnh nhóm mặt (thêm 21/12/2026)

Ảnh vuông 1000 px, cắt từ ảnh thật của quán. Cuối mô tả mỗi món ghi đúng ảnh chụp gì.

| Ảnh | Món | Câu cuối mô tả |
|---|---|---|
| Chăm mặt có hơi nước | B1-1 (ảnh phòng giữ làm ảnh phụ), B2-4, B2-10 | フェイシャルケアの様子 |
| Tay chăm da mặt | B1-7, B2-7 | フェイシャルケアの様子 |
| Mặt sau khi dưỡng ẩm | B1-4 (ảnh phòng giữ làm ảnh phụ), B2-5 | フェイシャルケアの様子 |
| Đắp mặt nạ | B1-2 (có từ trước), B2-3 | フェイシャルケアの様子 |
| Nhân viên đang làm | B1-6, B2-9 | 施術の様子 |
| Máy soi da | B1-3 (ảnh phòng giữ làm ảnh phụ), B2-1, B4-2 | 肌チェック機器 |
| Phòng, giường | B2-2, B2-6, B2-8, B4-1, B4-3 | 施術ルーム |

Món nam dùng ảnh phòng và máy vì quán chưa có ảnh khách nam. Nhóm C (ムダ毛ケア) chưa có ảnh thật nên để ô chữ, không dùng ảnh mẫu.

## Ảnh nhóm móng (đổi 24/12/2026)

17 món móng đổi ảnh chính sang mẫu mới, ảnh cũ giữ lại làm ảnh thứ hai (không bấm 削除). Ảnh vuông 1000 px. Mẫu của thợ thì mô tả ghi 「※写真は当店ネイリストの作品です。」, không ghi 当店の施術例, vì có bộ làm trước khi về Yume.

| Món | Mẫu trên web |
|---|---|
| A1-3 / A1-4 / A1-5 / A1-6 / A1-7 | nude-glitter / magnet-brown (当店の施術例) / opal / ocean / short-pastel |
| A2-1 / A2-2 / A2-3 | clear-stone / navy-star / pearl-stone |
| A3-1 / A3-2 | lace-ribbon / brown-gold |
| A4-2 / A4-5 / A4-6 | green-ribbon / dot-ribbon / black-french |
| A10-1 / A10-2 / A10-3 / A10-4 | white-star / pastel-french / leopard / flower-3d |

Chưa đổi vì chưa có mẫu mới đúng loại: A1-1 クリアジェル, A1-2 ワンカラー, A1-8 メンズ (đang dùng ảnh イメージ), A4-1, A5.

Đặt online: A3-1, A3-2 mở từ 25/12/2026 (giám đốc duyệt sau khi xem mẫu của thợ), gán nhóm thợ móng giống A2. A5 và A10-5 vẫn không đặt online.

## Nhóm はじめての方 (thêm 26/12/2026, giám đốc duyệt)

Đứng đầu trang đặt lịch. Giá lấy từ mục `opening` của `menu-data.js`, hết 25/1/2027. Tên không thêm mã đầu, vì app nhân viên ghép theo tên.

| Tên | Giá | Phút | Người làm |
|---|---|---|---|
| 初回 ワンカラー・ラメグラデーション | ¥4,500 | 60 | nhóm móng |
| 初回 マグネット・フラッシュ | ¥4,980 | 70 | nhóm móng |
| 初回 定額 Simple | ¥5,500 | 75 | nhóm móng |
| 初回 定額 Trend | ¥6,600 | 90 | nhóm móng |
| 初回 長さ出し10本＋ワンカラー | ¥9,900 | 120 | nhóm móng |
| 初回 ワンカラー＋フェイシャル40分 | ¥8,800 | 100 | nhóm フェイシャル, có khách thì gọi thêm thợ móng |
| 初回 毛穴クレンジングフェイシャル60分 | ¥7,700 | 60 | nhóm フェイシャル |

- 初回 フットワンカラー không đưa lên vì móng chân chưa nhận đặt online.
- A1-2, A1-3, B1-3 đổi câu "giá thường hiện trên màn đặt lịch" thành lời mời đặt ở nhóm はじめての方. Sau 25/1/2027 tắt đặt online cả nhóm và sửa lại 3 câu này.
- Thứ tự nhóm trên trang khách chỉnh ở Appointments > Online booking > Channels > Edit service display, không phải ở trang Categories.
- 2 câu khảo sát lúc đặt lịch đã ẩn ở Customers > Settings > Configure profiles, không xóa.
- Mỗi ảnh chỉ dùng cho một món. Đổi ảnh chính: tải ảnh mới, bấm vào ảnh, bật "Use as the primary image".
