# Giai đoạn A – Câu trả lời tự động dán vào LINE Official Account Manager (tự sinh)

Sinh bằng `node tools/export-faq.mjs` (cùng nguồn chữ với bot giai đoạn B; giá từ `assets/js/menu-data.js`). Ngày giả định: trước 12/12 – **sau 12/12 và sau 19/12 chạy lại lệnh** để bỏ câu "đón khách từ 12/12".

Cách dán: LINE Official Account Manager → 応答メッセージ → 作成 → 「キーワード応答」 bật → nhập từng từ khóa → mỗi ngôn ngữ một bong bóng văn bản (tối đa 5 bong bóng, mỗi bong bóng ≤ 500 chữ). Từ khóa phải **trùng toàn bộ tin nhắn** của khách (LINE so khớp nguyên câu) – câu tự do của khách sẽ do nhân viên trả lời tay trong chat.

## あいさつメッセージ (lời chào khi kết bạn)

Từ khóa: `(không có – dán vào あいさつメッセージ)`

**Bong bóng JA** (166 chữ)

```
友だち追加ありがとうございます。Yume Beauty Spa & Nail（竹ノ塚駅東口 徒歩1分）です。
下のメニューから、メニュー・料金、WEB予約、アクセス、営業時間をご覧いただけます。ご相談はこのトークにお送りください。スタッフが順番にご返信いたします。
お名前・お電話番号などの個人情報は、必要な場合のみお送りください。
```

**Bong bóng VI** (286 chữ)

```
Cảm ơn bạn đã kết bạn với Yume Beauty Spa & Nail (1 phút đi bộ từ cửa Đông ga Takenotsuka).
Bạn xem bảng giá, đặt lịch online, địa chỉ và giờ mở cửa bằng menu bên dưới. Cần tư vấn, bạn cứ nhắn ở đây, nhân viên sẽ trả lời lần lượt. Chủ tiệm là người Nhật, có nhân viên người Việt hỗ trợ.
```

**Bong bóng EN** (243 chữ)

```
Thank you for adding Yume Beauty Spa & Nail (1 minute from Takenotsuka Station East Exit).
Use the menu below for prices, online booking, directions and opening hours. Send us a message here for anything else and our staff will reply in order.
```

**Bong bóng TL** (271 chữ)

```
Salamat po sa pag-add sa Yume Beauty Spa & Nail (1 minuto mula sa East Exit ng Takenotsuka Station).
Gamitin ang menu sa ibaba para sa presyo, online booking, lokasyon at oras. Mag-message lang po dito para sa ibang tanong at sasagot ang staff ayon sa pagkakasunod-sunod.
```

## 営業時間

Từ khóa: `営業時間`, `Giờ mở cửa`, `Hours`, `Oras`

**Bong bóng JA** (230 chữ)

```
営業時間は10:00〜22:00です。当面は毎日営業いたします。
最終受付は20:30です。施術時間の長いメニューは最終受付が早まります（目安：定額デザイン Premium〈約120分〉は19:30、チップ長さ出し 定額 Trend〈約150分〉は19:00）。
12月12日よりご来店いただけます（グランドオープンは12月19日です）。
実際の空き時間はWEB予約の画面でご確認ください。
https://yumebeautyspa.com/#booking
```

**Bong bóng VI** (398 chữ)

```
Tiệm mở cửa 10:00–22:00, tạm thời mở cả 7 ngày.
Nhận khách cuối lúc 20:30; dịch vụ làm lâu thì giờ nhận cuối sớm hơn (ví dụ: Gel mẫu cố định Premium khoảng 120 phút nhận đến 19:30, Nối móng (gel tip) Mẫu cố định Trend khoảng 150 phút nhận đến 19:00).
Tiệm đón khách từ 12/12 (khai trương 19/12).
Giờ còn trống chính xác, bạn xem trên trang đặt lịch online nhé.
https://yumebeautyspa.com/vi/#booking
```

**Bong bóng EN** (385 chữ)

```
We're open 10:00–22:00, every day for now.
Last booking is 20:30; longer services start earlier (for example Set designs Premium, about 120 min, until 19:30; Gel tip extensions Set design Trend, about 150 min, until 19:00).
We welcome guests from 12 December (grand opening 19 December).
For exact free times, please check the online booking page.
https://yumebeautyspa.com/en/#booking
```

**Bong bóng TL** (437 chữ)

```
Bukas po kami 10:00–22:00, araw-araw sa ngayon.
Ang huling booking ay 20:30; mas maaga para sa mahahabang serbisyo (halimbawa, Set designs Premium, mga 120 minuto, hanggang 19:30; Gel tip extensions Set design Trend, mga 150 minuto, hanggang 19:00).
Tumatanggap kami ng bisita simula Disyembre 12 (grand opening sa Disyembre 19).
Para sa eksaktong bakanteng oras, tingnan po ang online booking page.
https://yumebeautyspa.com/en/#booking
```

## ネイル・フェイシャル相談

Từ khóa: `ネイル・フェイシャル相談`

**Bong bóng JA** (169 chữ)

```
ネイル・フェイシャルのご相談ですね。ご希望のデザイン、いまジェルが付いているか（当店・他店）、長さ出しのご希望などをこのままお送りください。画像もお送りいただけます。スタッフが順番にご返信いたします。
肌の状態についてのご相談は、施術前にスタッフが伺います。当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。
```

**Bong bóng VI** (326 chữ)

```
Tư vấn nail và chăm sóc da mặt: bạn nhắn mẫu muốn làm, móng hiện có gel không (làm tại Yume hay tiệm khác), có muốn nối móng không... gửi kèm ảnh cũng được. Nhân viên sẽ trả lời lần lượt.
Về tình trạng da, nhân viên sẽ hỏi trước khi làm. Yume Beauty Spa & Nail là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.
```

**Bong bóng EN** (351 chữ)

```
Nail and facial advice: tell us the design you'd like, whether you have gel on now (from Yume or another salon), whether you want extensions, and so on. You can send pictures too. Our staff will reply in order.
We will ask about your skin before any facial. Yume Beauty Spa & Nail is a relaxation and beauty salon. We do not provide medical treatment.
```

**Bong bóng TL** (430 chữ)

```
Tungkol sa nails at facial: sabihin po ang gusto ninyong design, kung may gel pa kayo ngayon (galing Yume o ibang salon), kung gusto ninyo ng extension, at iba pa. Puwede rin kayong magpadala ng larawan. Sasagot ang staff ayon sa pagkakasunod-sunod.
Tatanungin po namin ang tungkol sa inyong balat bago ang facial. Ang Yume Beauty Spa & Nail ay salon para sa relaxation at kagandahan. Hindi kami nagbibigay ng medikal na serbisyo.
```

## スタッフに相談

Từ khóa: `スタッフに相談`, `スタッフ`, `nhân viên`, `staff`, `tao po`

**Bong bóng JA** (103 chữ)

```
スタッフが順番にご返信いたします（営業時間 10:00〜22:00）。ご用件をこのままお送りください。デザインの画像もお送りいただけます。お急ぎの場合はお電話（070-2813-6693）でご連絡ください。
```

**Bong bóng VI** (160 chữ)

```
Nhân viên sẽ trả lời lần lượt trong giờ mở cửa (10:00–22:00). Bạn cứ nhắn nội dung cần hỏi ở đây, gửi kèm ảnh mẫu cũng được. Nếu gấp, bạn gọi 070-2813-6693 nhé.
```

**Bong bóng EN** (172 chữ)

```
Our staff will reply in order during opening hours (10:00–22:00). Please send your question here; you can also send pictures of designs. If it's urgent, call 070-2813-6693.
```

**Bong bóng TL** (210 chữ)

```
Sasagot ang aming staff ayon sa pagkakasunod-sunod sa oras ng salon (10:00–22:00). I-send lang po dito ang inyong tanong; puwede rin kayong magpadala ng larawan ng design. Kung urgent, tumawag sa 070-2813-6693.
```

## メニュー・料金

Từ khóa: `メニュー`, `料金`, `メニュー・料金`, `Bảng giá`, `giá`, `menu`, `price`

**Bong bóng JA** (262 chữ)

```
メニューと料金の一部です（税込）。
・ハンドネイル ¥4,400〜
・定額デザイン ¥6,600〜
・チップ長さ出し ¥11,000〜
・フットネイル ¥3,300〜
・ネイルケア ¥550〜
・フェイシャル ¥5,500〜
初めてご来店のお客様には、初回限定メニューもございます（例：「ワンカラー・ラメグラ」¥4,500・税込。ご利用条件はメニューページをご確認ください）。
全メニュー：https://yumebeautyspa.com/menu/
知りたいメニュー名をお送りいただければ、料金と時間をお答えいたします。
```

**Bong bóng VI** (454 chữ)

```
Một số dịch vụ và giá (đã gồm thuế):
- Nail tay: từ ¥4,400
- Gel mẫu cố định: từ ¥6,600
- Nối móng (gel tip): từ ¥11,000
- Nail chân: từ ¥3,300
- Chăm sóc móng: từ ¥550
- Chăm sóc da mặt: từ ¥5,500
Khách lần đầu có thêm menu dành riêng cho lần đầu (ví dụ "Gel một màu · ombre nhũ" ¥4,500, đã gồm thuế; điều kiện xem tại trang bảng giá).
Bảng giá đầy đủ: https://yumebeautyspa.com/vi/menu/
Bạn gửi tên dịch vụ muốn hỏi, trợ lý sẽ báo giá và thời gian nhé.
```

**Bong bóng EN** (472 chữ)

```
Some of our services and prices (tax included):
- Hand nails: from ¥4,400
- Set designs: from ¥6,600
- Gel tip extensions: from ¥11,000
- Foot nails: from ¥3,300
- Nail care: from ¥550
- Facial care: from ¥5,500
First-time guests also have a first-visit menu (for example "One colour · glitter gradient" ¥4,500, tax included; see the menu page for conditions).
Full menu: https://yumebeautyspa.com/en/menu/
Send the name of a service and we'll tell you the price and time.
```

**Bong bóng TL** (497 chữ)

```
Ilan sa aming serbisyo at presyo (kasama ang buwis):
- Hand nails: mula ¥4,400
- Set designs: mula ¥6,600
- Gel tip extensions: mula ¥11,000
- Foot nails: mula ¥3,300
- Nail care: mula ¥550
- Facial care: mula ¥5,500
May first-visit menu din para sa unang bisita (halimbawa, "One colour · glitter gradient" ¥4,500, kasama ang buwis; tingnan ang menu page para sa kondisyon).
Buong menu: https://yumebeautyspa.com/en/menu/
I-send lang ang pangalan ng serbisyo at sasabihin namin ang presyo at oras.
```

## WEB予約

Từ khóa: `予約`, `WEB予約`, `đặt lịch`, `book`, `booking`

**Bong bóng JA** (163 chữ)

```
ご予約はWEB予約から24時間承っております。メニューとご希望の日時をお選びください。
https://yumebeautyspa.com/#booking
12月12日以降のご予約を承っております。
空き状況のお調べや、ご予約の変更・キャンセルは自動応答ではいたしかねます。ご不明な点は「スタッフに相談」からお尋ねください。
```

**Bong bóng VI** (259 chữ)

```
Bạn đặt lịch online 24/24 tại đây, chọn dịch vụ và giờ muốn đến:
https://yumebeautyspa.com/vi/#booking
Tiệm nhận lịch từ ngày 12/12.
Trợ lý tự động không kiểm tra được lịch trống và không đổi hay hủy lịch giúp được. Có gì chưa rõ, bạn bấm "Gặp nhân viên" nhé.
```

**Bong bóng EN** (271 chữ)

```
You can book online any time. Choose your service and preferred time here:
https://yumebeautyspa.com/en/#booking
We take bookings from 12 December.
The automated assistant can't check availability or change or cancel bookings. If anything is unclear, tap "Talk to staff".
```

**Bong bóng TL** (335 chữ)

```
Puwede pong mag-book online anumang oras. Piliin ang serbisyo at oras dito:
https://yumebeautyspa.com/en/#booking
Tumatanggap kami ng booking simula Disyembre 12.
Hindi po kayang tingnan ng automated assistant ang bakanteng oras, at hindi rin nito mababago o makakansela ang booking. Kung may tanong, pindutin ang "Kausapin ang staff".
```

## アクセス

Từ khóa: `アクセス`, `住所`, `địa chỉ`, `address`, `Saan po kayo`

**Bong bóng JA** (184 chữ)

```
〒121-0813 東京都足立区竹の塚1丁目29-11 アーバンステージ
東武スカイツリーライン 竹ノ塚駅 東口から徒歩1分です。
Googleマップ：https://www.google.com/maps?cid=10276560440520517902
急行・準急は竹ノ塚駅に停車いたしません。日比谷線直通の竹ノ塚行きなら上野から乗り換えなしでお越しいただけます。
```

**Bong bóng VI** (326 chữ)

```
Địa chỉ: 1-29-11 Takenotsuka, Adachi-ku, Tokyo 121-0813 (tòa Urban Stage)
Ga Takenotsuka (tuyến Tobu Skytree), đi bộ 1 phút từ cửa Đông (東口).
Google Maps: https://www.google.com/maps?cid=10276560440520517902
Tàu nhanh (急行・準急) không dừng ở Takenotsuka. Từ Ueno có tàu tuyến Hibiya chạy thẳng tới Takenotsuka, không cần đổi tàu.
```

**Bong bóng EN** (348 chữ)

```
Address: Urban Stage, 1-29-11 Takenotsuka, Adachi-ku, Tokyo 121-0813
1 minute on foot from the East Exit of Takenotsuka Station (Tobu Skytree Line).
Google Maps: https://www.google.com/maps?cid=10276560440520517902
Express and semi-express trains do not stop at Takenotsuka. From Ueno, Hibiya Line trains bound for Takenotsuka run straight through.
```

**Bong bóng TL** (335 chữ)

```
Address: Urban Stage, 1-29-11 Takenotsuka, Adachi-ku, Tokyo 121-0813
1 minutong lakad mula sa East Exit ng Takenotsuka Station (Tobu Skytree Line).
Google Maps: https://www.google.com/maps?cid=10276560440520517902
Hindi humihinto sa Takenotsuka ang express at semi-express na tren. Mula Ueno, may Hibiya Line na diretso sa Takenotsuka.
```

## お支払い方法

Từ khóa: `支払い`, `お支払い`, `PayPay`, `thanh toán`, `payment`

**Bong bóng JA** (49 chữ)

```
お支払いは現金・PayPayでお願いしております。そのほかのお支払い方法は、店頭でご確認ください。
```

**Bong bóng VI** (98 chữ)

```
Tiệm nhận thanh toán bằng tiền mặt và PayPay. Các cách thanh toán khác, bạn vui lòng hỏi tại tiệm.
```

**Bong bóng EN** (78 chữ)

```
We accept cash and PayPay. For other payment methods, please ask at the salon.
```

**Bong bóng TL** (97 chữ)

```
Tumatanggap po kami ng cash at PayPay. Para sa ibang paraan ng pagbabayad, magtanong po sa salon.
```
