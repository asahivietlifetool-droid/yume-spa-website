# Lễ tân video – hướng dẫn quay 4 clip (bản thử, 30/11/2026)

Theo cố vấn ChatGPT (YUME-3D-01 · *CONDITIONAL GO FOR PROTOTYPE ONLY*): dùng **video nhân viên thật** làm lễ tân trên web, thay cho nhân vật 3D. Chỉ quay khi nhân viên đã **ký phiếu đồng ý** (mẫu ở cuối tài liệu).

Xem bản thử trên web: **https://yumebeautyspa.com/?lab=receptionist** (khách bình thường không thấy; tắt: `?lab=off`).
Hiện bản thử dùng hình bóng minh họa ghi 撮影予定. Có video là thay tệp, không phải sửa code.

## 1. Bốn clip

| Tệp | Khi nào hiện | Động tác (3–4 giây) | Lời thoại (phụ đề trên web) |
|---|---|---|---|
| `greet` | Khách bấm vào ô lễ tân lần đầu | Cúi chào nhẹ, mỉm cười | Yume Beauty Spa & Nailへようこそ。ごゆっくりご覧くださいませ。 |
| `menu` | Khách cuộn tới bảng giá | Đưa bàn tay mở về phía bên trái (hướng nội dung) | ネイルとフェイシャルのメニューは、こちらからご覧いただけます。 |
| `book` | Khách tới mục ご予約 | Chỉ nhẹ xuống phía dưới (nút WEB予約) | ご予約は、こちらのWEB予約からお願いいたします。 |
| `contact` | Khách tới mục アクセス | Mỉm cười, giơ điện thoại có LINE hoặc đặt tay lên ngực | ご不明な点がございましたら、LINEからお気軽にお問い合わせください。 |

- Video **không có tiếng** trên web (chỉ phụ đề). Nhân viên vẫn nên nói lời thoại để khẩu hình tự nhiên.
- Mỗi clip **bắt đầu và kết thúc ở cùng một tư thế đứng yên** (tay khép trước bụng, nhìn camera) để chuyển clip không bị giật.
- Quay thêm **1 ảnh tĩnh** cùng tư thế đó → `poster.webp` (ảnh hiện trong ô tròn và khi video chưa tải).

## 2. Chuẩn bị

- **Người:** nhân viên tự nguyện, đã ký phiếu đồng ý. Không dùng người mẫu thuê ngoài trình bày như nhân viên quán.
- **Trang phục:** đồng phục của quán (có logo nếu có), kín đáo, gọn gàng. Tóc buộc gọn. Móng tay làm đẹp (mẫu của quán) để khoe khi đưa tay.
- **Trang điểm:** tự nhiên. Không chỉnh mặt / làm mịn da quá mức sau khi quay (景品表示法: không làm khách hiểu nhầm kết quả).
- **Không gợi cảm**, không tạo dáng như người mẫu thời trang.

## 3. Quay

- **Phông:** phông xanh lá (green screen) là tốt nhất; không có thì tường trơn một màu, **khác màu áo và màu da**, cách người ≥ 1 m.
- **Ánh sáng:** 2 đèn mềm (softbox / đèn LED có tản sáng) đặt chéo 45° trước mặt, 1 đèn chiếu phông cho đều; không để bóng người đổ lên phông.
- **Khung hình:** dọc **3:4**, từ ngực trở lên (lấy đủ hai bàn tay khi đưa tay), camera ngang tầm mắt, đặt trên chân máy.
- **Máy:** điện thoại quay 4K hoặc 1080p, 30 fps, **khóa phơi sáng và lấy nét** (nhấn giữ trên màn hình), tắt chế độ làm đẹp.
- Mỗi clip quay 3–5 lần, chọn lần tự nhiên nhất.

## 4. Tách nền và xuất tệp

1. Tách nền: CapCut (Xóa nền / Chroma key) hoặc DaVinci Resolve (3D Keyer). Cắt còn 3–4 giây.
2. Xuất bản gốc có kênh trong suốt: **ProRes 4444** (.mov) hoặc chuỗi ảnh PNG. Gửi bản này cho Claude.
3. Claude chuyển sang định dạng web (đặt vào `assets/receptionist/`):
   - **Chrome / Android:** WebM VP9 có alpha
     `ffmpeg -i greet_prores.mov -vf scale=540:-2 -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 34 -an greet.webm`
   - **iPhone / Safari:** HEVC có alpha trong .mov – **cần máy Mac**: Finder → chuột phải tệp ProRes 4444 → *Encode Selected Video Files* → HEVC 1080p, tick *Preserve Transparency*; đổi tên `greet.mov`. (Windows không có bộ mã hóa HEVC alpha.)
   - **Ảnh tĩnh:** `poster.webp` 600×800, ≤ 80 KB.
4. Ngân sách: mỗi clip **≤ 700 KB – 1 MB**; web chỉ tải clip khi khách mở ô lễ tân.

## 5. Kiểm thử trước khi đưa cho khách thật (ChatGPT yêu cầu)

- iPhone Safari (kể cả **chế độ nguồn điện thấp**), Android Chrome, máy tính; mạng chậm.
- Ô lễ tân không che nút WEB予約, menu, thanh nút dưới; nút 閉じる bấm được (44 px).
- Khách bật "giảm chuyển động" / tiết kiệm dữ liệu → chỉ thấy ảnh tĩnh.
- Gửi ảnh chụp + video quay màn hình (điện thoại và máy tính) cho giám đốc duyệt. Duyệt xong mới bật cho mọi khách (thay cô gái 3D).

---

## Mẫu phiếu đồng ý (tiếng Nhật – bản ký)

> Mẫu tham khảo. Nên nhờ 社会保険労務士 hoặc luật sư xem lại trước khi dùng.

**肖像等の利用に関する同意書**

合同会社朝日越南ライフ（Yume Beauty Spa & Nail）御中

私は、下記の内容を理解したうえで、私の肖像等を貴社が利用することに同意します。

1. 対象：撮影した私の写真・動画（顔・姿・動作。音声は含みません）。氏名は掲載しません。
2. 利用目的：Yume Beauty Spa & Nail の公式ウェブサイト（yumebeautyspa.com）、Google ビジネスプロフィール、公式 SNS（Facebook・LINE 公式アカウント等）における店舗案内。
3. 編集：背景の除去、明るさ・色味の調整、トリミング、字幕の追加。容姿を変える加工（顔・体型の修整）は行いません。
4. 期間：同意日から、私が貴社を退職した日、または同意を撤回した日まで。
5. 退職・撤回時：貴社は、申し出から 30 日以内に、ウェブサイトおよび貴社が管理する SNS から該当の写真・動画を削除します（第三者による転載・保存はこの限りではありません）。
6. 撤回：私は、いつでも書面または LINE 等のメッセージにより、この同意を撤回できます。撤回したことを理由に、不利益な取扱いを受けることはありません。
7. 対価：本件の撮影・利用は勤務時間内に行い、別途の対価は発生しません。（※有償の場合は金額を記載）

同意日：　　　　年　　月　　日
氏名（自署）：＿＿＿＿＿＿＿＿＿＿＿＿＿＿

**Tóm tắt tiếng Việt cho nhân viên:** Bạn đồng ý cho quán dùng ảnh/video có hình bạn (không có tiếng, không ghi tên) trên website, hồ sơ Google, Facebook, LINE của quán để giới thiệu quán. Quán chỉ tách nền, chỉnh sáng, thêm phụ đề; không sửa mặt hay dáng người. Khi bạn nghỉ việc hoặc muốn rút lại đồng ý (báo bằng giấy hoặc tin nhắn), quán gỡ ảnh/video trong 30 ngày. Rút lại đồng ý không ảnh hưởng gì tới công việc của bạn.
