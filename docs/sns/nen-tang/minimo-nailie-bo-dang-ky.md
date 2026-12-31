# minimo + Nailie: nội dung và cách vận hành (cập nhật 24/12/2026)

Giám đốc 8/12: "Tôi đang cần khách biết và tới quán nên sẽ là cả 2 đi." → làm cả minimo và Nailie.
Chép vào app: mở `docs/sns/nen-tang/chep-minimo-nailie.html` trên điện thoại. Số liệu lúc chọn nền tảng: `docs/sns/bao-cao/2026-12-08-minimo-nailie.md`.

Repo công khai: KHÔNG ghi tên thật, email, mật khẩu, ID tài khoản, số tài khoản ngân hàng, tiền còn lại sau phí. Số điện thoại duy nhất được ghi là số tiệm 070-2813-6693. Phần nội bộ để ở `16_Ban_hang/minimo/` trên máy.

## 1. minimo đang ra sao (24/12/2026)

- Trang đầu tiên của tiệm đã được duyệt và công khai. Đã thay theo tài liệu này: 97 menu khớp website, 3 ảnh móng mới, chữ giới thiệu mới. Tên và địa chỉ mới của tiệm đã được minimo duyệt sáng 24/12.
- **Đã mở giờ từ 24/12 09:50: 10:00–22:00 mọi ngày, khách bấm là chốt ngay** (mục 5). Trang của nhân viên chỉ mở giờ chính người đó có mặt.
- Chưa có đánh giá. Còn thiếu ít nhất 2 ảnh móng để đủ 5.
- Nhân viên làm móng sẽ tự đăng ký trang riêng (giám đốc đồng ý 24/12). Trang chép chia hai phần: dùng chung cho mọi trang, và riêng của từng người.
- Sửa hồ sơ, menu, ảnh, giờ, tin nhắn đều ở app. サロンツール trên máy tính chỉ dùng được sau khi xin và được cấp.

## 2. Luật minimo dễ phạm (đọc từ trang trợ giúp và ガイドライン)

| Luật | Nghĩa là với Yume |
|---|---|
| Mỗi người một trang, chính người đó làm cho khách, không dùng chung, kể cả trang của chủ tiệm | Mỗi thợ làm móng tự đăng ký trên điện thoại của mình, tiệm không lập hộ. Trên trang không ghi người khác có thể làm thay. Có từ hai trang được duyệt thì xin サロンツール (miễn phí) để xem chung |
| Chỉ đăng ảnh mẫu mà người đứng tên làm được, có quyền dùng ảnh | Bỏ ảnh nào người đứng tên không làm được |
| Giá trên menu phải là giá thật, đã gồm phí bắt buộc | Không ghi "hỏi giá sau", không thu phí chỉ định |
| すぐ予約 là chốt ngay | Chỉ mở giờ khi ca làm đã chốt |
| 予約リクエスト phải trả lời trong 48 giờ, quá hạn tự hủy | Bỏ quên nhiều lần có thể bị ẩn trang. Tỉ lệ trả lời ảnh hưởng thứ hạng |
| Không dẫn khách sang LINE, SNS, điện thoại | Trả lời hết trong app |
| Không tự đặt lịch, không nhờ hay trả tiền để có đánh giá | Chỉ mời khách thật viết, không đọc cho khách viết gì |
| Menu hết hạn phải gỡ | Gỡ menu 初回 ngày 26/1/2027, menu ネイルモデル ngày 19/2/2027 |

Khách hủy thì không mất phí, **tiệm hủy vẫn mất phí**. Bảng phí để ở tài liệu nội bộ.

## 3. Menu (tên, giá, phút trùng với website, giá đã gồm thuế)

Giám đốc 23/12: "Menu trên đó nó phải khớp với website các thứ đấy nhé". Web đổi tên món, giá hay phút thì sửa trang chép và app minimo, Nailie trong cùng ngày. Nguồn: `assets/js/menu-data.js`.

施術種類 chọn ít nhất nhưng đủ và đúng với món.

**Thẻ của quán trong danh sách chỉ hiện 5 menu, menu có ít 施術種類 hơn đứng trước** ([minimo](https://help.chatplus.jp/support-minimo/article/371); đo lại 25/12, tag con như ジェルネイル, 顔, 定額メニュー cũng tính). Tối 24/12 thẻ hiện món phụ không ảnh (フットケア, 足裏角質, 爪の長さ). 25/12 đã bỏ tag con ở 7 menu nên thẻ nail hiện 初回ワンカラー, 初回マグネット, 初回長さ出し, 初回フットワンカラー, フレンチ; thẻ エステ hiện hai menu da mặt trước. Khi thêm hay sửa menu: món muốn khách thấy chỉ để một 施術種類, không tick tag con; không thêm tag con lại cho 7 menu này.

### 3a. minimo: 10 menu mới, để trên cùng theo thứ tự này
| 対象 新規, đến 25/1/2027 | Giá | Phút |
|---|---|---|
| 【初回限定】ワンカラー・ラメグラデーション | ¥4,500 | 60分 |
| 【初回限定】マグネット・フラッシュ | ¥4,980 | 70分 |
| 【初回限定】定額 Simple | ¥5,500 | 75分 |
| 【初回限定】定額 Trend | ¥6,600 | 90分 |
| 【初回限定】長さ出し10本＋ワンカラー | ¥9,900 | 120分 |
| 【初回限定】フットワンカラー | ¥5,500 | 60分 |

| 対象 全員 | Giá | Phút |
|---|---|---|
| カラーグラデーション | ¥6,600 | 75分 |
| フレンチ | ¥7,150 | 75分 |
| 定額デザイン Premium | ¥9,900 | 120分 |
| メンズジェルネイル | ¥5,500 | 60分 |

### 3b. minimo: 4 menu người mẫu, để cuối, chỉ nhận ngày thường, giờ bắt đầu 10:00–12:00

| 対象 全員, đến 18/2/2027 | Giá | Phút |
|---|---|---|
| 【ネイルモデル】シンプルデザイン | ¥2,500〜 | 210分 |
| 【ネイルモデル】フレンチ・グラデーション | ¥3,500〜 | 210分 |
| 【ネイルモデル】ジェルのせ放題（チップ代別） | ¥5,500〜 | 150分 |
| 【ネイルモデル】持ち込みデザイン | ¥6,500〜 | 210分 |

### 3c. minimo: menu cho khách quay lại
| 対象 リピーター | Giá | Phút |
|---|---|---|
| ワンカラー | ¥5,500 | 60分 |
| マグネット・フラッシュ | ¥6,050 | 70分 |
| 定額デザイン Simple | ¥6,600 | 75分 |
| 定額デザイン Trend | ¥7,700 | 90分 |

### 3d. minimo: da mặt, triệt lông
| Menu | Giá | Phút |
|---|---|---|
| 【初回限定】毛穴クレンジングフェイシャル60分 | ¥7,700 | 60分 |
| うるおいベーシックフェイシャル | ¥5,500 | 40分 |
| アクアヴェール 集中保湿フェイシャル | ¥7,700 | 60分 |
| 光ムダ毛ケア 両ワキ＋Vライン（女性のみ） | ¥3,380 | 25分 (lần đầu +15) |
| 光ムダ毛ケア VIO（女性のみ・16歳以上） | ¥4,950 | 40分 (lần đầu +15) |
| 光ムダ毛ケア 全身（顔・VIO除く）（女性のみ） | ¥12,100 | 90分 (lần đầu +15) |

### 3e. minimo: các menu còn lại của quán (giám đốc 24/12: "Phải cho minimo full hết được menu quán đấy nhé")
| Menu | Giá | Phút |
|---|---|---|
| クリアジェル | ¥4,400 | 45分 |
| ラメグラデーション | ¥5,500 | 60分 |
| ミラー・オーロラ | ¥6,600 | 70分 |
| 持ち込みデザイン アート2本 | ¥6,600 | 75分 |
| 持ち込みデザイン アート4本 | ¥7,700 | 90分 |
| 持ち込みデザイン アート6本 | ¥8,800 | 105分 |
| 持ち込みデザイン アート10本 | ¥11,000 | 120分 |
| 持ち込みデザイン プレミアムアート | ¥13,200 | 150分 |
| チップ長さ出し ワンカラー・ラメグラデーション | ¥11,000 | 120分 |
| チップ長さ出し マグネット・フラッシュ | ¥11,550 | 130分 |
| チップ長さ出し カラーグラデーション | ¥12,100 | 135分 |
| チップ長さ出し フレンチ | ¥12,650 | 135分 |
| チップ長さ出し 定額 Simple | ¥12,100 | 135分 |
| チップ長さ出し 定額 Trend | ¥13,200 | 150分 |
| チップ長さ出し アート6本 | ¥14,300 | 165分 |
| チップ長さ出し フルアート | ¥16,500 | 180分 |
| フットワンカラー | ¥6,600 | 60分 |
| フット ラメグラデーション | ¥6,600 | 60分 |
| フット マグネット・フラッシュ | ¥7,700 | 75分 |
| フット 親指2本アート | ¥7,700 | 75分 |
| フット 定額デザイン | ¥8,800 | 90分 |
| フット フルアート | ¥9,900 | 120分 |
| フットケア（ジェルなし） | ¥4,400 | 45分 |
| 足裏角質ケア | ¥3,300 | 30分 |
| フット ワンカラー＋角質ケア | ¥8,800 | 90分 |
| 爪の長さ・形整え | ¥1,100 | 10分 |
| ハンドネイルケアセット | ¥3,300 | 30分 |
| 【初回限定】ワンカラー＋フェイシャル40分 | ¥8,800 | 100分 |
| Hand & Foot Set（ハンド＋フット ワンカラー） | ¥11,000 | 120分 |
| Beauty Set（ハンドワンカラー＋フェイシャル） | ¥9,900 | 100分 |
| Luxury Set（定額Trend＋フェイシャル） | ¥13,750 | 150分 |
| Yume Special Set（ハンド＋フット＋フェイシャル） | ¥15,400 | 160分 |
| Petit Set（フェイシャル＋爪の形整え） | ¥5,980 | 50分 |
| Hand Care Set（フェイシャル＋ハンドネイルケア） | ¥7,700 | 70分 |
| クリスタル 毛穴クレンジングフェイシャル | ¥8,800 | 60分 |
| ルミエール ハリツヤ贅沢フェイシャル | ¥11,000 | 90分 |
| アロマリラックス フェイス＆首肩ケア | ¥8,000 | 60分 |
| プレステージ 毛穴＆アロマ トータルフェイシャル | ¥16,000 | 120分 |
| Yume シグネチャー・リチュアル | ¥24,200 | 150分 |
| プラチナ・ハイドレーション | ¥11,550 | 90分 |
| ダイヤモンド・ポアクリア | ¥12,650 | 90分 |
| グレース・ハリツヤリチュアル | ¥18,700 | 120分 |
| シルク・デコルテ＆バック | ¥7,700 | 60分 |
| ブライダル・グロウリチュアル | ¥20,900 | 120分 |
| ジェントルマン・プレミアムフェイシャル | ¥13,200 | 90分 |
| ルミナス・ブライトリチュアル | ¥13,750 | 90分 |
| クリアテクスチャー・リチュアル | ¥14,850 | 90分 |
| メンズ ベーシックフェイシャル | ¥6,050 | 40分 |
| メンズ 毛穴ディープクレンジング | ¥9,350 | 60分 |
| メンズ リラックス フェイス＆首肩ケア | ¥8,550 | 60分 |
| 光ムダ毛ケア 両ワキ＋VIO（女性のみ・16歳以上） | ¥5,800 | 50分 |
| 光ムダ毛ケア 両手足（全腕＋全脚）（女性のみ） | ¥8,710 | 60分 |
| 光ムダ毛ケア 顔1か所（女性のみ） | ¥2,200 | 15分 |
| 光ムダ毛ケア 顔全体（女性のみ） | ¥4,400 | 30分 |
| 光ムダ毛ケア 両ワキ（女性のみ） | ¥1,650 | 15分 |
| 光ムダ毛ケア Vライン（女性のみ・16歳以上） | ¥2,200 | 15分 |
| 光ムダ毛ケア Iライン（女性のみ・16歳以上） | ¥2,200 | 15分 |
| 光ムダ毛ケア Oライン（女性のみ・16歳以上） | ¥2,200 | 15分 |
| 光ムダ毛ケア ひじ下（女性のみ） | ¥2,750 | 20分 |
| 光ムダ毛ケア 全腕（女性のみ） | ¥4,400 | 25分 |
| 光ムダ毛ケア ひざ下（女性のみ） | ¥3,300 | 20分 |
| 光ムダ毛ケア 全脚（女性のみ） | ¥5,500 | 35分 |
| 光ムダ毛ケア うなじ（女性のみ） | ¥2,200 | 15分 |
| 光ムダ毛ケア 胸・お腹（女性のみ） | ¥3,300 | 20分 |
| 光ムダ毛ケア 背中（上・下）（女性のみ） | ¥4,400 | 25分 |
| 光ムダ毛ケア お尻（女性のみ） | ¥3,300 | 15分 |
| 光ムダ毛ケア 全身（顔・VIO込み）（女性のみ・16歳以上） | ¥15,400 | 120分 |
| 光ムダ毛ケア 両ワキ＋ひじ下＋ひざ下（女性のみ） | ¥6,770 | 55分 |
| キッズ光ムダ毛ケア 全腕（7〜14歳の女の子） | ¥2,900 | 20分 |
| キッズ光ムダ毛ケア 全脚（7〜14歳の女の子） | ¥4,000 | 30分 |
| キッズ光ムダ毛ケア 胸・お腹（7〜14歳の女の子） | ¥1,800 | 15分 |
| メンズ光ムダ毛ケア ヒゲ・顔 1か所 | ¥2,750 | 15分 |
| メンズ光ムダ毛ケア 顔全体（ヒゲを含む） | ¥4,950 | 30分 |

Quy định minimo khi đưa menu lên: tối đa 99 menu; cấm gộp nhiều món vào một menu (trừ set làm cùng lúc); cấm để món phụ không đặt riêng được thành menu; chỉ để món người đứng tên tự làm.

Chưa đưa lên minimo và lý do:
- オプション (A7) và 付け替えオフ (A8): là món phụ. Phần cần báo trước đã ghi trong 補足説明 và 注意事項.
- オフのみ (A9), 甘皮ケア, メンズネイルケア: website chưa có số phút, mà minimo bắt buộc điền. 保湿パック và オフ後のネイルケア追加 là món phụ.
- メンズ光ムダ毛ケア phần thân: website ghi do nhân viên nam làm, nên để ở trang của người đó.
- Yume プリヴェ và gói nhiều lần: không đăng trên minimo.

爪の長さ・形整え (10 phút) và ハンドネイルケアセット (30 phút) tính từ số phút của Petit Set và Hand Care Set trên website.

### 3f. Nailie: 6 menu lần đầu ở 3a, cộng các menu thường sau
| Menu | Giá | Phút |
|---|---|---|
| ハンド クリアジェル | ¥4,400 | 45分 |
| ハンド ワンカラー | ¥5,500 | 60分 |
| ハンド ラメグラデーション | ¥5,500 | 60分 |
| ハンド マグネット・フラッシュ | ¥6,050 | 70分 |
| ハンド ミラー・オーロラ | ¥6,600 | 70分 |
| ハンド カラーグラデーション | ¥6,600 | 75分 |
| ハンド フレンチ | ¥7,150 | 75分 |
| 定額デザイン Simple（アート2本程度） | ¥6,600 | 75分 |
| 定額デザイン Trend（アート4〜6本程度） | ¥7,700 | 90分 |
| 定額デザイン Premium（アート6〜10本程度） | ¥9,900 | 120分 |
| フットワンカラー | ¥6,600 | 60分 |
| フット 定額デザイン | ¥8,800 | 90分 |
| Hand & Foot Set（ハンド＋フット ワンカラー） | ¥11,000 | 120分 |

Điều kiện chung: không gạch giá (ô 通常価格 để trống), không tạo "ミニモ限定" hay giá riêng. Khách minimo, Nailie **không được giảm thêm ¥500 (先着50名様)**; câu này ghi một lần trong 注意事項 của minimo và trong mô tả menu Nailie. Giảm 15% cho học sinh chưa quyết có áp dụng cho khách minimo, Nailie hay không, nên không ghi vào menu ở đó.

## 4. Ảnh

Bộ ảnh nằm ở `16_Ban_hang/minimo/anh/` trên máy (đã bỏ thông tin vị trí, không có mặt khách).

| Ảnh | Mẫu | Dùng ở đâu |
|---|---|---|
| M1 | French trắng, nhũ bạc | Trang đầu: ảnh bìa (掲載画像), スナップフォト, menu 持ち込みデザイン プレミアムアート |
| M2 | French đính đá | スナップフォト, menu チップ長さ出し フレンチ |
| M3 | Hồng, thánh giá 3D | スナップフォト |
| S8, S5, S6 | Toàn cảnh 4 giường có máy soi da và bằng cấp (đứng đầu, giám đốc chọn 27/12), góc móng, nhân viên trước cửa ngày khai trương; đều chụp rộng | サロンの内観・外観 (minimo cho tối đa 3 ảnh) |

- **Ảnh móng cũ của quán: được dùng lại trên minimo** (giám đốc 24/12: "Ảnh cũ dùng cũng được"). Menu lấy ảnh từ kho スナップフォト. 26–27/12 thêm ảnh cắt sát, kho có 118 ảnh, 12 ảnh ghim ở 固定表示設定 (tối đa 12).
- **Ảnh phải làm khách muốn đặt** (giám đốc 26/12: ảnh cũ quá xấu, "đừng có điền bừa"): móng chiếm gần hết khung, da sáng, nền gọn. Không dùng ảnh tay che mặt khách, nền gỗ tối, bảng màu chụp xa. Ảnh đắp mặt nạ chỉ dùng tấm sáng, nét, cắt sát mặt. Chưa có ảnh đẹp thì để trống.
- **Mỗi ảnh chỉ gắn cho một menu** (giám đốc 25/12: ảnh trùng giữa các menu là không hợp lý). Menu chưa có ảnh riêng thì để trống. 27/12 có 46 menu có ảnh, 46 ảnh khác nhau. Gắn ảnh vào menu xong phải xem lại 対応するメニュー của ảnh đó: minimo tự nối ảnh với menu gắn sau cùng.
- Mẫu móng biển xanh có hình nhân vật trên móng thật: dùng được ở web, nhưng minimo cấm ảnh nhân vật nên không đăng ở đây.
- Ảnh mới chụp thì thêm vào スナップフォト; ưu tiên một màu, mắt mèo, móng chân. Đủ sáng, thấy cả bàn tay, không dán hình hay chữ, khách đồng ý.
- Không ghép ảnh trước–sau, không dùng ảnh do AI tạo ra. Ảnh mạng chỉ dùng cho menu chưa có ảnh, có giấy phép, ghi "写真はイメージです。", không dùng cho mẫu móng gel (giám đốc 27/12).
- Ảnh không gian quán: chụp rộng, sáng. Không dùng ảnh hoa đặt trên giường trắng (giám đốc 27/12: trông như nhà tang lễ).
- Ảnh người mẫu váy trắng ngày khai trương: không dùng trên minimo (giám đốc 27/12), kể cả ảnh người này mặc đồng phục.
- Ảnh làm da mặt: không thấy rõ mặt khách (cắt dưới mắt, hoặc tay, khăn, mặt nạ che), không thấy mặt nhân viên kể cả đeo khẩu trang (giám đốc 27/12).
- Ảnh mặt nạ (menu フェイシャル) là ảnh minh họa: mô tả menu có câu "写真はイメージです。". Đổi sang ảnh chụp đúng dịch vụ thì bỏ câu này ở cả trang chép và minimo.
- Logo đúng là con bướm "Yume Beauty Spa & Nail". Ảnh có logo hoa sen vàng "YuMe beauty spa" thì cắt bỏ logo hoặc không dùng.
- minimo cấm ảnh do người khác làm ([他者が施術した画像](https://guide.minimodel.jp/artist/image-cautions/)). Mẫu móng của thợ dùng được trên trang quán từ 26/12 (giám đốc cho dùng ảnh đẹp nhất trong kho); lời ghi là 当店ネイリストの作品, không ghi 当店で施術. minimo nhắn yêu cầu sửa thì báo giám đốc.
- Ảnh gắn vào menu phải là ảnh chụp thật, không thay nền, không làm mịn da: [hướng dẫn của minimo](https://guide.minimodel.jp/artist/publication-guideline/menu/) ghi "過度な加工や装飾はしていない画像を設定しましょう" (đọc 24/12). Mẫu mắt mèo nâu × be đang có nền trang trí nên chỉ để ở スナップフォト; có ảnh chụp thật thì gắn vào menu マグネット・フラッシュ.

## 5. Giờ nhận khách (trang chủ quán mở từ 24/12/2026)

Giám đốc 24/12: chủ quán có mặt cả ngày, mọi ngày, "cứ từ 10h-22h lịch làm quán". Quy tắc "có khách là nhận rồi gọi thêm người" không áp dụng ở minimo, vì người khác không được làm thay. Trang của nhân viên chỉ mở giờ chính người đó có mặt.

| Mục trong app | Đang đặt |
|---|---|
| シフト設定 | 10:00–22:00 cả 7 thứ và 祝, tự lặp mỗi tuần từ 25/12 |
| 予約受付期間 | 30 ngày (サロンツール: スケジュール → bánh răng → 受付時間 → 30日先まで). Tối 24/12 mục này bị về "当日まで", khách không đặt được và quán biến mất khỏi ô tìm; đã sửa 23:38. Mỗi sáng xem lại |
| 当日予約枠の締切 | 2 giờ trước |
| 予約リクエスト | Tắt, vì giờ làm đã mở hết thành ô すぐ予約 |

- Món 60 phút đặt muộn nhất 21:00, món 90 phút 20:30, món 150 phút 19:30: luôn xong trước 22:00.
- Ô mở là khách chốt ngay. Trang chủ quán để mở hết, không đóng ô (giám đốc 24/12: "không cần đóng cứ mở hết"), trừ 31/12/2026, 1/1 và 2/1/2027 quán nghỉ (giám đốc sáng 30/12, thay lệnh 28/12), mở lại 3/1; khách từ nơi khác cùng giờ thì giao thợ khác.
- 注目の新着 (người mới nổi bật): **đang chạy 24/12/2026–7/1/2027**, chỉ có một lần.
- 特集 miễn phí trang đang có mặt (xem 24/12): 美容ケア (đến 4/1), シンプル・オフィスネイル, 長さだしネイル, 平日限定, メンズメニュー (bấm 特集に参加 ở menu メンズジェルネイル; ミニモ限定 và ミニモ学割 đòi giá riêng hoặc giảm giá nên không vào). Kiểm từ khóa tìm: gõ `竹ノ塚 ネイル`, `Yume Beauty Spa` trên minimodel.jp.

Từ 28/12/2026 trang phải cho thấy cả da mặt lẫn móng:

- 12 ảnh ghim xếp xen kẽ, ảnh đầu là da mặt. Ảnh ghim hiện trên thẻ quán ở cả mục ネイル lẫn エステ.
- **Trang quán (khách vào từ nút đặt online ở Google Maps) và mục フォト trên web KHÔNG theo ảnh ghim: ảnh đăng mới nhất đứng đầu, dải ở trang quán có 12 ảnh** (giám đốc 28/12: thấy toàn gấu bông, tất, áo, "họ lại tưởng quán bán quần áo gấu bông"). Ảnh đăng sau cùng luôn phải là móng, da mặt hoặc quán. Đăng ảnh minh họa cho menu xong thì đăng tiếp 12 ảnh đẹp của quán, rồi mở trang quán xem lại.
- Không dùng ảnh đồ vật không liên quan tới dịch vụ (đồ chơi, quần áo, hoa) cho menu nào. Ba menu キッズ và Hand Care Set dùng ảnh thật của quán. Đổi ảnh menu làm ở メニュー画像 trong trang sửa menu; chọn 対応するメニュー ở trang ảnh không đổi ảnh menu.
- Menu muốn hiện trên thẻ ở mục エステ thì chỉ tích "エステ", KHÔNG tích ô con "顔". Bốn menu đang để vậy: da mặt 5.900 yên, うるおいベーシック, メンズ ベーシック, アクアヴェール.
- 得意な施術: sửa trên app điện thoại (được 10 nhãn), không sửa trên サロンツール (chỉ được 3, lưu là mất các nhãn còn lại).

Từ 29/12/2026 (chuẩn bị 成人式, tới 11/1/2027):

- Đầu trang từ 31/12: 【初回限定】ワンカラー・ラメグラデーション 4.500 yên, da mặt 5.900 yên, 【初回限定】定額 Simple (ảnh hồng trắng), 【初回限定】定額 Trend (ảnh móng đỏ hợp 振袖), 【初回限定】ワンカラー＋フェイシャル40分, 【初回限定】長さ出し10本＋ワンカラー, 【初回限定】マグネット・フラッシュ. Tiếp theo: triệt lông nách + V, móng chân. Chỉ kéo thứ tự và hoán đổi ảnh; giá, phút, tên giữ nguyên.
- Quà 3/1–10/1 (mọi kênh, không ghi ミニモ限定): 4 viên đá nhỏ hoặc nhũ 2 móng cho móng tay 成人式・前撮り・後撮り, người nhà cũng có.
- Thẻ #成人式ネイル #振袖ネイル #前撮りネイル #竹ノ塚ネイル dưới 5 ảnh móng (31/12); sáng 11/1 gỡ. minimo không có 特集 成人式 cho móng.
- Menu 定額 Trend lần đầu chỉ tích "ハンドネイル" để lọt vào 5 món trên thẻ quán ở danh sách ga (thẻ ưu tiên menu ít nhãn).
- アピールポイント và 掲載内容 sửa là hiện ngay, không phải chờ duyệt (kiểm 29/12).
- 特集 (từ tối 30/12): 長さだし 9 menu, 美容ケア 31 menu, シンプル・オフィス 1, 平日限定 4, ミニモ限定 1 (da mặt 5.900), メンズ 6. マグネット không bấm tham gia được, minimo tự chọn. Menu 4.000 đã ẩn nên không còn ở オフ込み4,000円以下.

Dòng đầu アピールポイント đổi theo lịch:

| Từ ngày | Câu |
|---|---|
| 30/12–2/1 (quán nghỉ 31/12, 1/1, 2/1) | 竹ノ塚駅東口徒歩1分｜夜22時まで（最終受付20:30）｜12/31〜1/2休業｜成人式前のネイル・フェイシャル｜毛穴ケア60分5,900円（先着5名）・初回ワンカラー4,500円｜当日予約OK｜脱毛 |
| Sáng 3/1 (trước 10:00) tới 10/1 | 竹ノ塚駅東口から徒歩1分｜夜22時まで（最終受付20:30）｜成人式ネイルは10日までストーン4粒無料｜毛穴フェイシャル60分5,900円（先着5名様）・初回ワンカラー4,500円｜当日予約OK｜脱毛 |
| Từ 11/1 | 竹ノ塚駅東口から徒歩1分｜夜22時まで（最終受付20:30）｜毛穴ケアのフェイシャル60分5,900円（先着5名様）・初回ワンカラー4,500円｜当日予約OK｜ネイル・フェイシャル・脱毛 |

Sáng 26/1/2027 thay "初回ワンカラー4,500円" ở dòng trên bằng "初回ソフトジェルオフ無料", vì giá khách mới hết ngày 25/1. **Đủ 5 khách da mặt 5.900 yên, hoặc sáng 1/2/2027:** thay "毛穴ケアのフェイシャル60分5,900円（先着5名様）" bằng "フェイシャル40分5,500円から" trong cùng ngày. "当日予約OK" chỉ để khi còn nhận khách trong ngày (hạn 2 tiếng trước).

Chữ giới thiệu đang chạy trên trang chủ quán từ 25/12/2026 (thay Bản A ở trang này, Bản A, B, C vẫn dùng cho trang nhân viên). Sửa đúng hạn:

| Khi nào | Sửa gì trong 掲載内容 |
|---|---|
| Sáng 11/1 | Bỏ câu "成人式の振袖に合わせるネイルや、式の前のフェイシャルもご相談ください。" (thêm 29/12) |
| 31/12 | Thêm câu quà ngay sau câu 成人式: "1/3〜1/10、成人式・前撮り・後撮りのハンドネイルに、小さなストーン4粒、またはラメ2本を無料でお付けします。ご家族も対象です。" Sáng 11/1 bỏ cùng lúc |
| Sáng 3/1 (trước 10:00) | Bỏ câu "年末年始は12月31日（木）から1月2日（土）までお休みし、1月3日（日）から通常どおり営業します。"; giữ câu trước nó "竹ノ塚駅東口から徒歩1分、朝10時から夜22時まで（最終受付20:30）営業しています。"; xóa ghi chú nghỉ ở 営業時間 → 補足説明 (đổi 30/12) |
| Sáng 26/1 | Bỏ câu "ネイルが初めての方は、ワンカラー・ラメグラデーション4,500円、マグネット・フラッシュ4,980円です…"; giữ câu tháo gel mềm miễn phí |
| Đủ 5 khách da mặt 5.900 yên, hoặc sáng 1/2 | Bỏ câu "フェイシャルが初めての方は、毛穴ケア中心の60分を5,900円でご案内します…"; giữ câu "小鼻の黒ずみ、昼のテカリ、乾燥が気になる方へ。" và "フェイシャルは40分5,500円から。" |
| Sáng 19/2 | Bỏ câu ネイルモデル |

minimo **không bán quảng cáo hay chỗ hiển thị**; chỉ thu phí mỗi lượt đặt ([FAQ](https://minimodel.jp/info/faq)). Muốn nhiều người thấy hơn thì dùng việc miễn phí: ảnh, 特集, đánh giá thật, trả lời nhanh, giờ trống. Link trang chủ quán để dán vào bài X: https://minimodel.jp/r/0601KEj (tự hiện ảnh bìa; ảnh không đúng món đang nói thì ghi "※写真は別のデザイン").

## 6. Việc hằng ngày trên minimo

**Người làm:** người đứng tên tài khoản, vì app không được dùng chung. Bật thông báo của app.

| Lúc | Việc |
|---|---|
| 9:45 | Xem tin nhắn, 予約リクエスト, khách hôm nay. So lại với Square |
| 14:00 và 18:00 | Xem tin nhắn, trả lời |
| 21:45 | Nhắn nhắc khách ngày mai. Mở ô cho 7 ngày tới theo ca đã chốt |

- Trả lời bằng đúng ngôn ngữ của khách, mỗi tin một ngôn ngữ. Trong giờ mở cửa trả lời trong 1 giờ. Tin đến sau 22:00 thì trả lời trước 10:00 sáng hôm sau.
- **Có khách minimo:** nhập ngay vào Square đúng món, đúng thợ, đúng giờ, ghi chú "minimo". Chừa thêm 30 phút nếu khách cần tháo gel.
- **Có khách từ Square, LINE, điện thoại cùng giờ:** vẫn nhận, giao thợ khác. Khách đòi đúng người đứng tên thì tắt ô minimo giờ đó trước rồi mới nhận. Square là lịch chính, minimo không tự nối với Square.
- Khách hủy hay đổi giờ thì ô trên minimo tự mở lại: kiểm và đóng nếu giờ đó đã bận.
- **Làm xong: gửi tin cảm ơn trước, rồi mới bấm 施術済み**, vì bấm xong là không nhắn được nữa. Khách móng chân: đổi câu cuối thành "当店のフットジェルは、6週間以内の付け替えならオフが無料です。"
- Không nhận 予約リクエスト khi chưa chắc có người làm. Không chốt sang giờ khác với giờ khách xin.
- Khách không đến hoặc hủy trong ngày: bấm お客様当日キャンセル hoặc お客様無断キャンセル **trong 72 giờ**, quá hạn vẫn bị tính phí.
- Trễ quá 30 phút chưa đến: hủy lịch theo quy định. Khách đã đến tiệm thì không báo hủy qua tin nhắn.
- Thu tiền trong app nội bộ: ghi nguồn khách **minimo**, không bấm giảm ¥500.

### Câu trả lời mẫu (sửa phần trong 【 】)
**Khách vừa đặt**
```
ご予約ありがとうございます。Yume Beauty Spa & Nailの【名前】です。
【○月○日（○）○時】にお待ちしております。
いま、ジェルやチップはついていますか？ついている場合は種類を教えていただけると、当日ご案内がスムーズです。
```
**Không nhận được giờ khách xin**
```
リクエストをありがとうございます。申し訳ございません、ご希望のお時間はご案内が難しい状況です。
【○月○日（○）○時】か【○月○日（○）○時】でしたらご案内できます。ご都合が合いましたら、もう一度お申し込みください。
```
**Nhắc trước một ngày**
```
明日【○時】のご予約、ありがとうございます。
竹ノ塚駅の東口から徒歩1分、1階のガラス扉のお店です。気をつけてお越しください。
```
**Khách báo trễ**
```
ご連絡ありがとうございます。気をつけてお越しください。
恐れ入りますが、ご予約時間を30分過ぎてもご来店がない場合は、キャンセルとさせていただいております。その場合は、別の日にあらためてご予約をお願いいたします。
```
**Khách hỏi phí tháo gel**
```
ご新規様は、ソフトジェルの付け替えオフが無料です。
ハードジェル・スカルプは3,300円、チップの長さ出しは2,200円を、メニュー料金とは別にいただきます（税込）。
```
**Cảm ơn (gửi trước, rồi mới bấm 施術済み)**
```
本日はご来店いただき、ありがとうございました。
ネイルが浮いたり、気になるところがありましたら、ご来店日から3日以内にこちらのメッセージでお知らせください。
後ほどミニモから口コミのご案内が届きます。よろしければ、率直なご感想をお聞かせください（アプリから投稿できます）。
当店のハンドジェルは、4週間以内の付け替えならオフが無料です。次回もミニモからご予約いただけます。
```
**Trả lời đánh giá**
```
ご来店と口コミをありがとうございます。
【お客様が書いてくださったこと】とのお言葉、うれしく拝見しました。
またお会いできるのを楽しみにしております。
```

## 7. Đề xuất lệnh kiểm tự động (chưa tạo, chờ giám đốc đồng ý)

Hiện máy tính không đọc được lịch và tin nhắn minimo. Khi có サロンツール, và giám đốc tự đăng nhập một lần trên Chrome, có thể đặt lệnh 3 lần mỗi ngày: chỉ đọc tin nhắn, lịch mới, so với Square rồi báo việc cần làm. Lệnh không tự trả lời, không tự nhận hay hủy lịch.

## 8. Nailie (thông tin đã xem 8/12/2026)

- Khách trả trong app, không thu thêm ở tiệm. Khi ghi tiền trong app nội bộ, chọn **"Nailie (trong app)"**.
- Phí hủy: chọn 【やさしい】 (không thu phí hủy).
- Đăng ký: app "ネイリービューティー" → làm thợ (ネイリスト) → hồ sơ, menu, tài khoản ngân hàng → chờ duyệt. Tài khoản ngân hàng, mật khẩu, mã xác minh do giám đốc hoặc thợ tự nhập.
- サロンマネージャー ghi dùng thử miễn phí 6 tháng, chưa rõ giá sau đó. Hỏi giá trước khi đăng ký.
- Nailie xếp hạng theo ảnh mẫu, nên mỗi menu 定額デザイン cần ảnh riêng, chụp mới theo mục 4.

## 9. Đã bàn với ChatGPT, đã tự kiểm (23/12/2026)

| ChatGPT nói | Tự kiểm |
|---|---|
| Mở giờ và đăng ảnh trước, đừng giảm giá | Đúng. Lúc xem 23/12: 0 ô mở, 0 ảnh |
| Menu khách lần đầu lên đầu, menu mẫu xuống cuối | Dùng. Kèm menu thường để đủ 10 menu nail |
| Chừa 15 phút giữa hai khách | Không làm được: ô chỉ có bước 30 phút |
| Mở lịch 21 ngày, đóng trước 2 tiếng | Kế hoạch 24/12 chọn 30 ngày và 2 tiếng. Con số là ý kiến, chưa có số liệu |
| Dòng đầu hiện 44 chữ | Chưa tìm được nguồn chính thức. Viết 32–35 chữ cho chắc |
| minimo không tự chặn khách cũ đặt menu 新規 | Đúng theo trang trợ giúp: phải hỏi khách |
| 3–5 khách, 2–3 đánh giá đến 10/1 | Là mục tiêu, không phải dự báo |

## 10. Còn chờ

1. Ngày giờ người đứng tên trang đầu có mặt, để mở giờ ở mục 5.
2. Người làm các ảnh móng đang đăng: giám đốc đã trả lời 24/12, ghi ở sổ nội bộ.
3. Nhân viên đăng ký trang riêng: mỗi người gửi 5 ảnh móng tự làm và giờ đi làm hai tuần tới.
4. Thợ nào đăng ký Nailie trước.
