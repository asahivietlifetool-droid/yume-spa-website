# Nhật ký sale tự động

Quy trình: `docs/sns/SALE-TU-DONG.md`. Chỉ ghi tên tài khoản doanh nghiệp/trang tin; khách cá nhân ghi "khách (IG)" – repo công khai, không ghi tên, số điện thoại, nội dung riêng của khách.

## 7/12/2026
- Hộp thư: 1 tin IG chào bán "đăng báo miễn phí" (情熱サロン) → không trả lời. 2 bình luận FB là biểu tượng cảm xúc của người quen → không cần trả lời.
- Instagram: bình luận + thích + theo dõi tavetalina_01 (quán pizza/pasta 竹ノ塚), takenotsuka_takemap (竹マップ, trang ẩm thực 竹ノ塚), yoshi.zushi (sushi 南花畑); bình luận + thích + theo dõi adachi.localy (trang tin 足立区 17K).
- Nhắn IG cho adachi.localy báo tin mở tiệm (xem bảng truyền thông).
- Phát hiện: 12/12 17:00–20:00 có chợ Giáng sinh ở たけのつカー＆パーク, ngay ngày tiệm nhận khách.
- Gửi thông tin mở tiệm qua mẫu 情報提供 của たけトピ (trang tin 竹の塚, chuyên mục 開店・閉店); theo dõi @taketopi_info trên X.
- Nhóm FB "Hội Người Việt Tại ADACHI TOKYO" (vai Trang YUME SPA): đăng bài tuyển mẫu móng ¥2,990 + ảnh mm-vi-1; sau đó trả Facebook về vai Trang 竹ノ塚.
- X: tìm "竹ノ塚" phần lớn là bài pachinko → không tương tác. Đặt task `yume-sale-moi-ngay` 11:30 mỗi ngày.
- Giám đốc 7/12 tối: gấp đôi mức tương tác (10 bình luận, 30 thích, 10 theo dõi/ngày) → task đổi thành 2 lượt 11:30 + 19:30; thêm cách thu hút khách/website vào SALE-TU-DONG.md.
- Thử "bắt người đang tìm tiệm" trên X (竹ノ塚 ネイル, 足立区 ネイル おすすめ): không có ai hỏi trong 7 ngày gần đây → không trả lời gì.
- Đã dùng hôm nay: 4 bình luận, 4 thích, 5 theo dõi trên IG.
- Giám đốc 7/12: tệp khách chính Nhật – Việt – Philippines – Trung Quốc + khách du lịch → thêm bảng tệp khách vào SALE-TU-DONG.md; tìm được 4 nhóm FB Philippines + 5 nhóm người Hoa, ghi vào KE-HOACH-1-TUAN.md (chưa xin vào).
- Giám đốc 7/12: không cần trang tiếng Trung trên website → bỏ đề xuất; khách Trung dùng bản JA/EN, trả lời tin nhắn bằng tiếng Trung.
- Giám đốc 7/12: task tự tìm khách tiềm năng + quảng cáo miễn phí trước (story mỗi tối, nhóm FB 2 bài/ngày khác tệp, bài Threads/X theo dịp, Google, trang tin); quảng cáo trả phí chỉ đề xuất từ 21/12. Danh sách khách tiềm năng để trên máy, ngoài repo.
- Giám đốc 7/12: tiệm ở tầng 1 mặt tiền; thanh toán tiền mặt/thẻ/PayPay/Airペイ; ưu đãi khai trương đến hết 25/1/2027 → cập nhật website, menu và ấn phẩm in. Ấn phẩm in bỏ dòng ngôn ngữ phục vụ ("Nhân viên nói tiếng Việt", 言語) theo ý giám đốc.
- Giám đốc 7/12 tối: ấn phẩm in ghi giá "chỉ từ", ghi rõ chỉ là một phần menu, đánh mạnh soi da miễn phí, 19/12 ghi to còn 12/12 ghi nhỏ ở góc → làm bản YUME-PRINT-03 (đã qua ChatGPT YUME-PRINT-02: CONDITIONAL GO, đã sửa) và phiếu đặt in tiếng Việt `print/an-pham/00-Phieu-dat-in/00-Phieu-dat-in.pdf`.
- Giám đốc 8/12: làm cả minimo và Nailie ("cần khách biết và tới quán"). Đã soạn bộ đăng ký `docs/sns/nen-tang/minimo-nailie-bo-dang-ky.md`; chờ thợ tạo tài khoản trong app, giám đốc nhập ngân hàng Nailie.
- 8/12: giám đốc báo đã đăng ký xong 2 tài khoản (minimo + Nailie) bằng Gmail quán. Tiếp: điền hồ sơ, menu theo `docs/sns/nen-tang/minimo-nailie-bo-dang-ky.md`, ảnh thật, chờ duyệt; agent kiểm trang công khai khi được duyệt.

## 8/12/2026 tối
- Giám đốc gửi 12 ảnh móng thật (Drive "Ảnh móng làm quảng cáo của quán") để làm tư liệu đăng bài. Đã cắt 4:5, bỏ phần mặt → `docs/sns/kho-bai/anh-that/`. Dựng 27 thẻ "12.19 GRAND OPEN" + đếm ngược (ja/vi/en) → `docs/sns/kho-bai/img/at-*.png` (`render-anh-that.mjs`).
- Lịch đăng tự động 9–17/12, 15:00 mỗi ngày, IG + FB 3 Trang + Threads + X: `docs/sns/kho-bai/anh-that-0917.json`; task `yume-anh-that-15h`.
- Kiểm 8/12: lượt sale tối 7/12 hỏng ngay khi chạy (không làm gì); nhật ký nạp Threads không có mục nào sau 2/12 dù bài 9/12 trở đi còn "cho" → cần xem task `yume-threads-nap-lich`.
- 8/12 ~23:45 – giám đốc: "làm với tất cả các nền tảng nhanh và tuyển mẫu về cho quán". Đã đăng ngay bài tuyển mẫu móng ¥2,990 (12/12–16/12, LINE "モデル希望") kèm thẻ mm-*-1 + 2 ảnh móng thật (n04, n02): IG + FB 竹ノ塚 (ja), FB YUME SPA (vi), FB EN (en), X, Threads (chủ đề 竹ノ塚ネイル). Bấm "Để sau" ở gợi ý quảng cáo. Nhóm FB chưa đăng: Facebook đang ở tài khoản cá nhân, không phải vai Trang → để lượt sale.
- Threads hiện 4 mục "Post removed" ngày 7/12 (Threads gỡ bài) – cần xem lý do trong Threads → Account → Account status.
- 8/12 khuya (lượt làm tay theo lệnh giám đốc "kéo khách về"): đăng tin (story) 2 ảnh – thẻ tuyển mẫu mm-*-1 + thẻ ảnh thật at-09 – lên IG + FB 竹ノ塚 (ja), FB YUME SPA (vi), FB EN (en); tin FB gắn link vuốt lên về website (utm_medium=story, utm_campaign=tuyen-mau). Đạt mục tiêu tuần "1 tin IG".
- Hộp thư MBS: không có tin khách; bình luận FB là sticker của người quen → không trả lời.
- Instagram: bình luận + thích + theo dõi nagasakijigemon (quán 長崎じげもん亭 mới mở 9/12, 伊興本町), chao._bake (bánh ngọt bán ở 竹ノ塚シェアぞう 10–12/12), yasaigyoza_roikunchi (餃子 mang về, mới mở ở 保木間); bình luận + thích + theo dõi share_zo (シェアぞう, không gian chung ga 竹ノ塚, 1,6K); theo dõi take_7marche (竹の塚⑦マルシェ, chợ thứ Bảy tuần 4 hằng tháng – ý tưởng: xin đặt quầy soi da/nail mini). Tiệm bánh Philippines secondkitchen.tokyo (bán ở シェアぞう) – bài mới nhất từ 2025 nên chưa tương tác.
- Lưu ý kỹ thuật IG: trong hộp xem bài, nút Follow vẫn hiện "Follow" sau khi bấm (hiển thị chậm) → kiểm ở trang hồ sơ, đừng bấm lại.
- X: tìm 竹ノ塚 + ネイル/フェイシャル/エステ/美容 (mới nhất) – không ai hỏi tìm tiệm. Thông báo X: không có khách.
- Threads – QUAN TRỌNG: 4 bài bị gỡ (7/12 21:36, 8/12 17:05, 19:33, 21:34 giờ Nhật), lý do "We don't allow people to take actions at high volume that might bother others" (spam). Bài bị gỡ là bài hẹn giờ trong lich-threads.json (vd. bài A/B フレンチ・マグネット, có 2 link web + LINE). Lịch Threads đang 2–4 bài/ngày, bài nào cũng 2 link. Đã đổi kênh Threads trong anh-that-0917.json thành bo-qua để task 15h không đăng thêm. Đề xuất giám đốc: giảm Threads còn ≤1 bài/ngày, bỏ link trong bài (để link ở hồ sơ), xóa bớt bài đang hẹn; có thể bấm "Request review" (còn 179 ngày) trong Threads → Settings → Account status.
- Đã dùng hôm nay (8/12): 4 bình luận, 4 thích, 5 theo dõi trên IG.

## 9/12/2026 khuya
- Giám đốc duyệt sửa Threads ("ok làm thế đi"): xóa bản hẹn 08a cũ (có link); lịch còn 1 bài/ngày 9–26/12, bỏ link trong bài (ghi "ご予約はプロフィールのリンクから。LINE @534zwthb"), 21 bài khác → bo-qua; đã hẹn lại 18 bài trên Threads (kiểm trong Drafts: 18 bài, 0 link). Gửi Request review 4 bài bị gỡ – cả 4 đang "In review".
- Bài r3 (không link) cũng bị gỡ → nguyên nhân chính là đăng nhiều bài/ngày. Quy tắc mới ghi vào SALE-TU-DONG.md và threads/HEN-GIO-THREADS.md: Threads ≤1 bài/ngày, không link; lượt sale không đăng thêm Threads đến 26/12.
- Ghi nhận: Threads mới có 1 người theo dõi, 30 ngày 56 lượt xem → kênh nhỏ, ưu tiên IG/FB/Google.

## 20/12/2026 khuya – đổi cách làm (giám đốc)
- Giám đốc: "Không đăng bài tự động lên các nền tảng nữa mà hãy giúp đẩy tương tác các bài mà nhân viên tôi sẽ đăng kể từ hôm nay."
- Tạm dừng task `yume-threads-nap-lich` (nạp lịch Threads) và `yume-anh-that-15h` (đăng ảnh 15:00).
- Task `yume-sale-moi-ngay`: bỏ bước đăng bài nhóm FB, story, Threads/X theo dịp, Google 2 bài/tuần, bài 美容コラム + chia sẻ link; thêm tìm – kiểm – trả lời bình luận – đo số liệu bài nhân viên; chạy 11:30, 15:30, 21:30.
- X: không tự bấm thích nữa (ChatGPT YUME-ENG-01: luật X cấm tự động thích).
- Quy trình mới: `docs/sns/DAY-TUONG-TAC-BAI-NHAN-VIEN.md`. Chia sẻ story / ghim bài: chờ giám đốc cho phép.
- Bài đã hẹn giờ từ trước còn chạy 21–26/12 (theo nhật ký: FB 竹ノ塚 15:00 mỗi ngày, Google 22/24/26, Threads 12:00 mỗi ngày, FB VI/EN, X, story) → hỏi giám đốc hủy hay để chạy nốt.
- 21/12: giám đốc chọn "Để chạy nốt đến 26/12" → giữ nguyên các bài đã hẹn 21–26/12, không hủy; task coi đó là bài cũ của agent, không phải bài nhân viên.
- 21/12: giám đốc "Cho phép AI tự chia sẻ story" → task chia sẻ mỗi bài nhân viên (đã qua kiểm) 1 lần lên story của tài khoản đã đăng, ≤3 story/tài khoản/ngày; ghim bài vẫn chưa cho phép.

## 21/12/2026 – lượt 11:30
- **Chưa làm được phần trên Chrome:** quyền thao tác Chrome bị từ chối ở trình duyệt đang chọn; chuyển sang Chrome khác thì yêu cầu duyệt không có người bấm trong 5 phút → dừng, không thử lại.
- Vì vậy chưa kiểm: hộp thư Meta, X, Threads, TikTok, Google; bài nhân viên mới; bình luận; số liệu; người đang hỏi tiệm. Không rõ có tin khách đang chờ hay không.
- Đã trả lời: 0 bình luận, 0 tin nhắn. Story đã chia sẻ: 0. IG đã dùng: 0 bình luận, 0 thích, 0 theo dõi.
- `bai-nhan-vien.csv`: chưa có dòng nào (chưa xem được các kênh, không có nghĩa là nhân viên chưa đăng).
- Việc cần giám đốc: duyệt quyền Chrome trên máy ở nhà cho task; trong lúc chờ, nhờ nhân viên xem hộp thư FB/IG/LINE bằng điện thoại.

## 21/12/2026 tối – đổi kiểu bài, 7 bài da mặt (giám đốc giao)
- Giám đốc: dừng kiểu bài thẻ chữ và giá, đẩy bài bằng ảnh làm mặt thật, 10 bài gồm 7 mặt 3 móng; bỏ font quê; học fanpage tiệm đẹp Việt ở Nhật. Sau đó: ảnh móng tạm bỏ qua.
- Đã xem các Trang tiệm Việt đông người theo dõi: ảnh mặt và tay nghề thật to, chữ ngắn không chân, một màu nhấn, logo nhỏ, video có chữ lớn. Không học theo ảnh trước/sau và lời hứa hết mụn.
- Bài 1 (da khô vì máy sưởi, アクアヴェール): đăng FB 3 Trang 21:41–21:45, Instagram, X. Instagram đăng thêm bài 3 và 5.
- Đã hẹn FB 3 Trang 22–27/12: video xông hơi, lần đầu 40 phút, video tay thợ, sau giờ làm 60 phút, làm sạch lỗ chân lông, ghé soi da. Đọc lại lịch cả 3 Trang: đủ.
- Google 22, 24, 26/12 10:00: thay ảnh thẻ bằng ảnh thật, viết lại chữ theo menu bản 3.
- Dừng, không xóa: 15 bài thẻ FB về bản nháp; 15 story thẻ dời sang 15/1/2027.
- Trả lời 3 bình luận FB 竹ノ塚 và 1 đánh giá Google mới. Hộp thư FB, IG, X, Threads, LINE: không có khách đang chờ.
- Instagram và Threads đang dùng: @booking.yumespa.takenotsuka. Chưa nối với Trang FB nên Business Suite không hẹn giờ cho Instagram được.
- Bài nhân viên mới trên Instagram: 2 bài cần giám đốc xem lại nội dung và ảnh (ghi trong bai-nhan-vien.csv, agent không sửa, không ẩn).
- Không mua quảng cáo.
- Giám đốc cho ẩn bài ngoài menu của ngày 21/12: đã lưu trữ (không xóa) trên Instagram và Threads, kiểm lại không còn hiện.
- Kiểm lại theo yêu cầu giám đốc: bài và ảnh cũ trên FB 3 Trang, Instagram, Threads, X, Google còn nguyên. Quy tắc: "tạm dừng ảnh móng" là không đăng mới, giữ nguyên bài cũ.

## 23/12/2026 sáng – bộ 3 ảnh móng cuối năm (giám đốc giao đăng)
- Giám đốc: ba ảnh đều là móng quán làm; ảnh có hình nhân vật dán thì chỉ xóa hình dán; đăng lên các nền tảng, viết hay, có địa chỉ.
- Đã đăng, mỗi nơi 3 ảnh: Instagram (p/DhRaC98H2CI), Threads (post/DhRanbdGKbf), FB 竹ノ塚 (Nhật), FB YUME SPA (Việt), FB Tokyo (Anh), X (status/2135542653903348030), Google (nút Tìm hiểu thêm → /menu/, utm_campaign=nail_yearend2026).
- TikTok: 3 ảnh, có khai báo quảng bá thương hiệu của quán; TikTok đã duyệt, hiện công khai.
- Chưa đăng: LINE.
- Chữ: mở bằng câu "chọn bộ nào", tả từng bộ, mời gửi ảnh qua LINE để đặt, giá アート入り ¥6,600〜, khối tên quán + ga + địa chỉ + giờ. X dùng địa chỉ rút gọn.
- Bài FB không dán link website (hết lượt link tháng này). Threads tắt tự chia sẻ sang story Instagram cho riêng bài này.
- Không ghi tên nhân vật trong chữ. Không mua quảng cáo.
- Trưa: thêm 3 ảnh này vào mục Ảnh của hồ sơ Google (trang ảnh: `…/promote/photos/mediatool?authuser=7` → Thêm ảnh). Google nhận đủ 3 ảnh, trạng thái lúc tải lên: đang chờ xử lý.

## 23/12/2026 trưa – bộ ảnh da mặt, thay logo sai (giám đốc giao)
- Giám đốc gửi 5 ảnh mặt có logo do ChatGPT gắn sai, giao sửa logo, đưa lên website, đăng bài da mặt và Google; chữ không hứa kết quả, không nói điều trị.
- Dùng được 1 ảnh: ảnh 4 mặt nạ, dựng lại với logo thật, luôn ghi イメージ / minh họa. Kèm 3 ảnh thật chụp tại quán (mặt nạ đỏ, mặt nạ trắng, da sau buổi).
- Không đăng 3 ảnh trước/sau (nửa "sau" bị làm mịn quá mức, không có thông tin gói, số lần, thời gian) và 1 ảnh vùng mắt sau laser (không có trong menu, thuộc phạm vi y tế).
- Website: ô thứ 4 khối フェイシャルケア trên trang chủ và dải ảnh B1 trong menu, đủ 3 tiếng (commit 32ede6d).
- Đã đăng: Instagram (p/DhRmKgYn9SO), FB 竹ノ塚 (Nhật), FB YUME SPA (Việt), FB Tokyo (Anh), X (status/2135569368209875207), TikTok (3 ảnh thật, khai báo quảng bá thương hiệu của quán, đã duyệt, công khai), Google (2 ảnh thật, nút Tìm hiểu thêm → trang chủ #facial, utm_campaign=facial_dec2026, đã hiện).
- Mục Ảnh trên hồ sơ Google: thêm mặt nạ trắng (đang chờ xử lý) và da sau buổi (đã duyệt).
- Không đăng Threads (đã dùng lượt trong ngày) và LINE. Không mua quảng cáo.
- Kiểu mở bài: nêu 3 lúc da khó chịu trong ngày → soi da cùng nhau → gói hợp với từng loại da kèm giá → nói trước điều làm được và không làm được → địa chỉ, giờ mở.

## 23/12/2026 chiều – đổi kiểu đăng bài da mặt trên Facebook (giám đốc yêu cầu)
- Giám đốc: "Không rõ toàn ảnh không làm nổi bật được các gói. Thay đổi phong cách đăng". Lý do: ba ảnh dọc bị Facebook cắt, giá các gói nằm trong chữ phải bấm "Xem thêm" mới thấy.
- Kiểu mới: 4 ảnh vuông 1080×1080, mỗi ảnh một gói. Phía trên là ảnh thật chụp tại quán; phía dưới nền trắng: nhu cầu của khách, tên gói thật to, bước chính, giá đã gồm thuế, thời gian. Chừa 60 px trên và dưới phòng khi bị cắt mép (khung xem trước có cắt nhẹ); trên trang thật cả 4 ảnh hiện đủ, không bị cắt.
- Đã sửa thẳng trong bài đăng sáng nay (không xóa, không đăng trùng) trên 3 Trang: 竹ノ塚 (Nhật), YUME SPA (Việt), Tokyo (Anh). Chữ kèm bài viết lại: mỗi gói một đoạn, nói rõ khác gói kia ở đâu.
- Bỏ chữ 引き締め trên ảnh gói クリスタル (nghe như hứa se lỗ chân lông), chỉ ghi 毛穴クレンジング＋パック. Giá, thời gian, tên gói lấy đúng theo menu.
- Chưa đổi: Instagram, X, TikTok (không thay ảnh được trong bài đã đăng) và Google.
- Không mua quảng cáo.

## 23/12/2026 chiều – thêm mẫu French nhũ bạc đính đá (giám đốc gửi ảnh)
- Ảnh: chỉ chỉnh sáng, cân màu, dịu bóng da rất nhẹ, cắt khung bỏ chữ dán. Không nắn dáng tay, không đổi màu sơn.
- Website: đầu dải 当店施術例 trang chủ, đầu ảnh mục A3 (3 tiếng), PDF menu dựng lại. Ảnh フレンチ×ストーン chuyển xuống thứ 4 của A3 trên web; bản PDF chỉ có 3 ảnh nên không còn ảnh này.
- Google: thêm vào mục Ảnh (đang chờ xử lý) và một bài đăng tiếng Nhật, nút Tìm hiểu thêm → /menu/#custom, utm_campaign=nail_silver_french.
- Chưa đăng Facebook, Instagram, X, TikTok, LINE.

## 23/12/2026 tối – sửa hồ sơ các kênh sau đợt đánh giá (giám đốc duyệt "Sửa luôn")
- Instagram: bỏ 女性向け光脱毛, ghi 光脱毛（メンズあり）, thêm dòng WEB予約. Ô liên kết website chỉ sửa được trong app điện thoại.
- Threads: bỏ 女性向け光脱毛 và 12/19オープン.
- X: bỏ 12/12受付開始・12/19 GRAND OPEN, ghi hạn 1/25 cho ưu đãi; ghim bài móng cuối năm (status/2135542653903348030) thay bài 1/12. Bài cũ vẫn còn, không xóa.
- Facebook 3 trang (Nhật, Anh, Việt): bỏ chữ trước ngày khai trương. Trang Anh bỏ câu "English & Vietnamese spoken" vì web ghi tiếng Anh dùng công cụ dịch. Cả 3 trang không có bài ghim.
- Website: commit aedef05 (câu đầu trang, mô tả Việt/Anh, khai báo đủ kênh). Search Console: gửi lại sitemap, 36 trang.
- Square: đã thêm câu ưu đãi vào A1-2, A1-3, B1-3 sau khi giám đốc đăng nhập lại (nhóm lông của nữ đã có sẵn); đã xem lại trên trang đặt lịch công khai, hiện đúng. Câu dùng: 先着50名様（12/12以降のご来店順）は、さらに500円引き（minimo・Nailieからのご予約は対象外）。
- Website: câu thông tin cá nhân ở cuối trang (3 tiếng) ghi thêm việc phân tích lịch sử đặt lịch, ghé tiệm, vì app nội bộ bản 56 bắt đầu lưu lịch sử đặt từ Square (giám đốc duyệt "Làm cả hai"; commit 06210f2). Chưa có luật sư xem.
- App nội bộ: ở 会計 có nút giảm ¥500 khách lần đầu, tự hết hiệu lực sau 25/1/2027.
- Sau 25/1/2027: gỡ phần ưu đãi trong tiểu sử X, trang Facebook Việt và Square.

## 23/12/2026 đêm – lượt sale đầu của lệnh mới (giám đốc giao "tối thiểu 1 ngày 1 khách")
- Lệnh mới `yume-sale-1-khach-moi-ngay`: 10:30, 15:30, 21:30 mỗi ngày, từ 24/12. Thứ tự việc ghi ở `SALE-TU-DONG.md`.
- Đã xem hộp thư và bình luận: Facebook 3 Trang, Instagram, X (thông báo), Threads, đánh giá Google. Chưa xem được LINE Chat (đòi đăng nhập) và tin nhắn riêng trên X.
- Đã trả lời: tin nhắn Instagram của một tài khoản giới thiệu quán trong vùng (cảm ơn, hỏi điều kiện và phí, chưa nhận lời); bình luận khen dưới bài móng cuối năm; tin nhắn hỏi học nail trên Trang Tokyo (hỏi thêm nhu cầu, chưa báo giá mới).
- Tìm người đang hỏi tiệm: đã trả lời công khai một bài trong nhóm người Việt ở Adachi (bằng Trang YUME SPA) và một bài trên Threads tìm tiệm làm móng マグネット trong năm nay.
- Cụm tìm chưa ra ai: X 竹ノ塚 脱毛, 足立区 フェイシャル, 草加 ネイル おすすめ; Threads tiệm nail Tokyo, 北千住 ネイル, 草加 ネイル, 葛飾区 ネイル, 足立区 エステ; nhóm Facebook Soka, Koshigaya và nhóm Adachi thứ hai với làm nail, triệt lông, da mặt.
- Mẹo: tìm trong nhóm Facebook phải bật "Mới đây nhất", không thì ra bài cũ hàng tháng. Threads đang có người hỏi tiệm nhiều hơn X.
- Soạn sẵn một bài cho nhóm người Việt ở Adachi (móng + da mặt trong một buổi, giá khách lần đầu) để nhân viên dán ngày 24/12. Agent không tự đăng.
- Quy trình của lệnh thêm hai điều: Instagram xem trên instagram.com; trả lời Facebook bằng tên Trang rồi đổi về tài khoản cá nhân.
- Không đăng bài mới, không mua quảng cáo.

## 24/12/2026 – lượt 11:30 của lệnh cũ `yume-sale-moi-ngay` (chạy lúc 12:06)
- **Chưa làm được phần trên trình duyệt:** mở được trang hộp thư của 2 Trang (Tokyo, YUME SPA) nhưng chưa đọc; các trang tiếp theo (hộp thư 竹ノ塚, Instagram, Threads, X, Google, TikTok) bị từ chối quyền → dừng, không thử lại.
- Vì vậy lượt này chưa kiểm: tin nhắn, bình luận, đánh giá Google, bài nhân viên mới, số liệu, người đang hỏi tiệm. Không rõ có khách đang chờ hay không.
- Đã trả lời: 0 bình luận, 0 tin nhắn. Story đã chia sẻ: 0. Instagram đã dùng: 0 bình luận, 0 thích, 0 theo dõi.
- `bai-nhan-vien.csv`: không đổi (chưa xem được các kênh, không có nghĩa là nhân viên chưa đăng).
- Việc cần giám đốc: chọn cho lệnh cũ này mở các kênh trên Edge, hoặc tắt nó vì trùng việc với `yume-sale-1-khach-moi-ngay`.
