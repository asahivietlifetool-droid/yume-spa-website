# Bộ đăng ký minimo + Nailie (8/12/2026)

Giám đốc 8/12: "Tôi đang cần khách biết và tới quán nên sẽ là cả 2 đi." → làm **cả minimo và Nailie**, bắt đầu càng sớm càng tốt để kịp khai trương 19/12.
Lý do và số liệu: `docs/sns/bao-cao/2026-12-08-minimo-nailie.md`.

Repo công khai: KHÔNG ghi vào đây tên thật, số điện thoại, email, mật khẩu, số tài khoản ngân hàng của nhân viên hay của tiệm (ngoài số điện thoại tiệm 070-2813-6693).

## 1. Ai làm gì

| Việc | Ai làm | Ghi chú |
|---|---|---|
| Tải app, tạo tài khoản, xác minh SMS | **Từng thợ** (hoặc giám đốc ngồi cùng) | Tài khoản là của cá nhân thợ. Agent không nhập mật khẩu, mã xác minh |
| Nailie: nhập tài khoản ngân hàng nhận tiền | **Giám đốc** | Nên dùng Nailie Salon Manager để tiền về tài khoản tiệm |
| minimo: xin dùng サロンツール (quản lý chung, miễn phí) | Giám đốc gửi form "お問い合わせ" của minimo | Cần ít nhất 1 thợ đã được đăng |
| Ảnh đại diện thợ, ảnh móng thật | Thợ chụp tại tiệm | Xem mục 5 |
| Chép nội dung giới thiệu, menu (mục 3, 4) vào app | Thợ, hoặc agent nếu giám đốc đã đăng nhập sẵn trên máy | Chép đúng chữ, đúng giá |
| Chọn khung giờ mở, khóa lịch trùng | Quản lý ca | Mục 6 |

Thứ tự đề xuất:
1. Hôm nay hoặc mai: 1–2 thợ nail đăng ký **minimo** (nhanh, không cần giấy tờ) và **Nailie** (cần thêm ngân hàng).
2. Sau đó: thêm 1 thợ facial/triệt lông trên minimo (mục エステ・リラク).
3. Mở lịch từ 12/12 (đón khách trước) và 19/12 (khai trương chính).

## 2. Thiết lập chung (cả hai)

- **Tên tiệm:** Yume Beauty Spa & Nail（ユメ ビューティー スパ アンド ネイル）
- **Địa chỉ:** 〒121-0813 東京都足立区竹の塚1-29-11 アーバンステージ1階（竹ノ塚駅 徒歩1分）, giống trên web và ấn phẩm in.
- **Giờ:** 10:00〜22:00, nhận khách cuối lúc 20:30. Hiện chưa có ngày nghỉ cố định.
- **Thanh toán:**
  - minimo: khách trả tại tiệm (現金・クレジットカード・PayPay・Airペイ).
  - Nailie: khách trả trong app (không thu thêm ở tiệm).
- **Hủy lịch:**
  - minimo: không thu phí hủy.
  - Nailie: chọn **【やさしい】** (không thu phí hủy). Lý do: quy tắc tiệm là không bật phí hủy (BAN-GIAO mục 8).
- **Không làm:**
  - Không gạch giá. Ô "通常価格" bỏ trống.
  - Không tạo menu "ミニモ限定" hay giá mới ngoài menu-data.js.
  - Không ghi 永久, 医療, 治療, 美白, 小顔, No.1, 必ず.
  - Không mời khách chuyển sang LINE hay đặt trực tiếp: cả hai nền tảng cấm, có thể bị khóa tài khoản. Khách tự hỏi thì vẫn được trả lời bình thường.
  - Không dùng ảnh mẫu trên web (Unsplash, Pexels) làm ảnh tác phẩm.

## 3. Giới thiệu (chép vào app)

### Giới thiệu tiệm (dùng chung)
```
竹ノ塚駅から徒歩1分、通り沿い1階の新しいサロンです（2026年12月19日グランドオープン）。
ネイル・フェイシャル・光のムダ毛ケアをひとつのお店でご利用いただけます。
フェイシャルの前には、専用スコープで無料のお肌チェックを行います（医療的な診断ではありません）。
落ち着いた店内で、ていねいなカウンセリングを大切にしています。
当店はリラクゼーションと美容を目的としたサロンです。医療行為は行いません。
```

### Giới thiệu thợ nail (mẫu, thợ sửa phần trong 【 】)
```
はじめまして、Yume Beauty Spa & Nailの【名前】です。ネイリスト歴【◯】年です。
ワンカラーやマグネットなどのシンプルなデザインから、韓国風・季節のデザインまでご相談ください。
甘皮ケアと爪の形を整えるところから、ていねいに仕上げます。
初めての方もお気軽にどうぞ。デザイン画像のお持ち込みも歓迎です。
```
Lưu ý: chỉ ghi "ジェルの持ちが◯週間" hay "フィルイン" nếu thợ thật sự làm được.

### Giới thiệu thợ facial / triệt lông (chỉ minimo, mẫu)
```
Yume Beauty Spa & Nailの【名前】です。
フェイシャルの前に、専用スコープでお肌の状態を一緒に確認します（医療的な診断ではありません）。
光のムダ毛ケアは女性のお客様のみ承っています。ムダ毛を目立ちにくくする美容ケアで、仕上がりには個人差があります。
```

## 4. Menu (lấy nguyên từ `assets/js/menu-data.js`, đã gồm thuế)

### 4a. Menu cho khách lần đầu – ưu đãi khai trương
Dùng ở cả hai nền tảng: đặt loại menu là **新規 / ご新規様限定**, hạn đến 25/1/2027. Tên menu và giá đúng như trên web.

| Tên menu (JA) | Giá | Thời gian | minimo | Nailie |
|---|---|---|---|---|
| 【初回限定】ハンド ワンカラー・ラメグラ | ¥4,500 | 60分 | ✓ | ✓ |
| 【初回限定】ハンド マグネット・フラッシュ | ¥4,980 | 70分 | ✓ | ✓ |
| 【初回限定】定額デザイン Simple | ¥5,500 | 75分 | ✓ | ✓ |
| 【初回限定】定額デザイン Trend | ¥6,600 | 90分 | ✓ | ✓ |
| 【初回限定】長さ出し10本＋ワンカラー | ¥9,900 | (hỏi thợ) | ✓ | ✓ |
| 【初回限定】フット ワンカラー | ¥5,500 | 60分 | ✓ | ✓ |
| 【初回限定】光ムダ毛ケア VIO（女性のみ・16歳以上） | ¥4,950 | 40分 | ✓ (nếu có mục) | – |

Chép dòng sau vào phần mô tả của mỗi menu lần đầu:
```
ご新規様のみ・お一人様1回限り・税込。2027年1月25日（月）まで。ご新規様のソフトジェル付替オフは無料です。
```
Giám đốc 8/12: **khách đặt qua minimo/Nailie không được giảm thêm ¥500 (先着50名様)**. Câu này đã thêm vào điều kiện trên web; mô tả menu trên nền tảng cũng ghi:
```
先着50名様の500円引きは、minimo・Nailieからのご予約には適用されません。
```

### 4b. Menu thường (khách quay lại, khách muốn dịch vụ khác)

| Tên menu | Giá | Thời gian | minimo | Nailie |
|---|---|---|---|---|
| ハンド クリアジェル | ¥4,400 | 45分 | ✓ | ✓ |
| ハンド ワンカラー | ¥5,500 | 60分 | ✓ | ✓ |
| ハンド ラメグラデーション | ¥5,500 | 60分 | ✓ | ✓ |
| ハンド マグネット・フラッシュ | ¥6,050 | 70分 | ✓ | ✓ |
| ハンド ミラー・オーロラ | ¥6,600 | 70分 | ✓ | ✓ |
| ハンド カラーグラデーション | ¥6,600 | 75分 | ✓ | ✓ |
| ハンド フレンチ | ¥7,150 | 75分 | ✓ | ✓ |
| 定額デザイン Simple（アート2本程度） | ¥6,600 | 75分 | ✓ | ✓ |
| 定額デザイン Trend（アート4〜6本程度） | ¥7,700 | 90分 | ✓ | ✓ |
| 定額デザイン Premium（アート6〜10本程度） | ¥9,900 | 120分 | ✓ | ✓ |
| フット ワンカラー | ¥6,050 | 60分 | ✓ | ✓ |
| フット 定額デザイン | ¥8,800 | 90分 | ✓ | ✓ |
| Hand & Foot Set（ハンド＋フット ワンカラー） | ¥11,000 | (hỏi thợ) | ✓ | ✓ |
| ベーシック保湿フェイシャル（無料スコープ肌チェック付き） | ¥5,500 | 40分 | ✓ | – |
| うるおいマスクコース | ¥7,700 | 60分 | ✓ | – |
| 毛穴クレンジングコース | ¥8,800 | 60分 | ✓ | – |
| 光ムダ毛ケア 両ワキ（女性のみ） | ¥1,650 | 15分 | ✓ (nếu có mục) | – |
| 光ムダ毛ケア 両ワキ＋Vライン（女性のみ） | ¥3,300 | 25分 | ✓ (nếu có mục) | – |
| 光ムダ毛ケア VIO（女性のみ・16歳以上） | ¥5,500 | 40分 | ✓ (nếu có mục) | – |
| 光ムダ毛ケア 全身（顔・VIOなし／女性のみ） | ¥14,300 | 90分 | ✓ (nếu có mục) | – |

- Facial: dịch vụ ở web ghi giá "〜". Trên nền tảng ghi đúng giá gói cơ bản; thêm tùy chọn thì báo và hỏi khách tại tiệm trước khi làm (giống câu trên web).
- Triệt lông: luôn kèm câu
  ```
  ムダ毛を目立ちにくくする美容ケアです（医療行為ではありません）。仕上がりには個人差があります。
  ```

## 5. Ảnh

| Ảnh | Số lượng | Yêu cầu |
|---|---|---|
| Ảnh đại diện từng thợ | 1 | Mặt rõ, nền sáng. Thợ tự đồng ý đăng |
| Ảnh móng thật do thợ làm | Tối thiểu 5 trước khi mở lịch, mục tiêu 10–15 | Ánh sáng tự nhiên, tay mẫu là người trong tiệm hoặc khách đã đồng ý bằng lời/tin nhắn. Chưa có ảnh khách thật → chụp mẫu trên tay nhân viên, tip mẫu |
| Ảnh tiệm | 3–5 | Mặt tiền, ghế làm nail, phòng facial |

Nailie xếp hạng theo ảnh mẫu, nên mỗi mẫu "定額デザイン" nên có ảnh riêng. Có ảnh mới thì đăng thêm 2–3 tấm/tuần.

## 6. Lịch và chống trùng

- **Square là lịch chính.**
- Mỗi thợ mở trên minimo và Nailie **chỉ những giờ chưa có ai đặt trên Square**.
- Có lịch từ nền tảng → nhập ngay vào Square (ghi chú "minimo" hoặc "Nailie") và khóa giờ đó ở nơi còn lại.
- Đầu ca: mở app minimo/Nailie kiểm tra tin nhắn và yêu cầu đặt lịch. Mục tiêu trả lời trong 1 giờ: nền tảng ưu tiên thợ trả lời nhanh.

## 7. Ghi nhận khách và tiền

- Khi thu tiền trong app nội bộ, ghi **nguồn khách = minimo** hoặc **Nailie**.
- Khách Nailie đã trả trong app, nên ghi cách thanh toán **"Nailie (trong app)"**, không ghi Airペイ hay tiền mặt.
- App nội bộ (repo yume-staff-app) cần thêm hai lựa chọn này nếu chưa có.
- Sau 10 khách mỗi nền tảng: so tiền thực nhận, tỉ lệ khách quay lại, phí. Agent làm báo cáo.

## 8. Cách đăng ký (đã kiểm 8/12)

- **Tài khoản thợ chỉ tạo được trong app điện thoại**, không có trang đăng ký trên web.
  - minimo: tải app "minimo" → mở app → マイページ → 【掲載者として新規登録】 → liên kết bằng email (dùng Gmail của tiệm hoặc của thợ) hoặc SNS → điền hồ sơ, menu → chờ minimo duyệt. Không cần giấy tờ.
  - Nailie: tải app "ネイリービューティー" → chọn đăng ký làm thợ (ネイリスト) → điền hồ sơ, menu, tài khoản ngân hàng → chờ duyệt.
- **Quản lý chung trên máy tính:**
  - minimo サロンツール: miễn phí hoàn toàn. Khi một thợ đã được duyệt, xin mở サロンツール ngay trong app; sau đó tạo mã tham gia trên máy tính, các thợ khác nhập mã trong app. Form "お問い合わせ" trên web chỉ để hỏi, không bắt buộc.
  - Nailie サロンマネージャー: đăng ký qua form trên web. Đang có ưu đãi "6ヶ月間無料お試し", nghĩa là sau 6 tháng **có thể mất phí** (trang không ghi giá). Cần hỏi giá trước, giám đốc duyệt mới dùng. Lợi ích: khách đã từng đến qua Nailie đặt bất kỳ thợ nào của tiệm cũng tính là khách quay lại (phí 0%).

## 9. Còn cần giám đốc trả lời

1. Thợ nào đăng ký trước (1–2 thợ nail, 1 thợ facial/triệt lông)?
