# Sale tự động – việc hằng ngày của agent (từ 7/12/2026)

> **Từ 20/12/2026 (giám đốc): KHÔNG đăng bài tự động nữa.** Agent không tự viết/đăng bài, story, bài nhóm FB, bài Google, bài Threads/X hay bài 美容コラム website. Việc chính: đẩy tương tác cho bài nhân viên đăng – xem `docs/sns/DAY-TUONG-TAC-BAI-NHAN-VIEN.md` (ưu tiên hơn mọi mục bên dưới). Các mục "quảng cáo miễn phí", "nhóm FB 2 bài/ngày", "bài theo dịp", "Google 2 bài/tuần", "chia sẻ bài viết", "bài 美容コラム" dưới đây **đã dừng**; trả lời khách, tìm người đang hỏi tiệm, tương tác địa phương IG (không tự thích trên X) vẫn giữ.

## Lệnh đang dùng (từ 23/12/2026)
- **Tên lệnh:** `yume-sale-1-khach-moi-ngay`, 3 lượt/ngày: **sáng 10:30, chiều 15:30, tối 21:30** (giờ Nhật), bắt đầu 24/12/2026.
- **Giám đốc giao 23/12:** "hãy tự tạo ra 1 lệnh tìm kiếm khách hàng hay booking về cho quán bằng mọi cách tối thiểu 1 ngày 1 khách."
- **Mục tiêu:** mỗi ngày ít nhất 1 khách thật (lịch đặt mới hoặc khách vào tiệm). Đo bằng khách và lịch đặt, không đo bằng số việc đã làm. Không đạt thì báo thẳng.
- **Quy trình đầy đủ và bảng quyền** nằm trên máy, ngoài repo. Tệp này chỉ là phần tham khảo; chỗ nào khác nhau thì theo quy trình của lệnh.
- Số liệu, sổ sale, danh sách người đang hỏi tiệm để trên máy, không đưa vào repo (repo công khai). Nhật ký việc đã làm: `docs/sns/nhat-ky-sale.md`.
- Lệnh trước đó `yume-sale-moi-ngay` (11:30, 15:30, 21:30) trùng việc với lệnh mới; bật hay tắt do giám đốc quyết.

Giám đốc 7/12: "Tự nghiên cứu chiến thuật marketing và đem khách hàng về, tự đặt tự chạy. Giờ bạn là nhân viên sale."

## Tệp khách chính (giám đốc 7/12) – mọi việc phải phủ đủ
| Tệp | Ngôn ngữ | Kênh chính | Ghi chú |
|---|---|---|---|
| Người Nhật | JA | IG + Threads @booking.yumespa.takenotsuka (từ 12/2026; tên cũ @yumebeautyspa_takenotsuka không còn), FB 竹ノ塚, X, Google Maps, trang tin địa phương | Hàng xóm quanh ga, vùng P0/P1 |
| Người Việt | VI | FB "YUME SPA" + nhóm người Việt (Adachi, Soka, Koshigaya, Kawaguchi) | Đã có nhóm trong KE-HOACH-1-TUAN.md |
| Người Philippines | EN (+ vài câu Tagalog lịch sự, ví dụ "Salamat po") | FB "Yume Beauty Spa & Nail Tokyo" + nhóm FB người Philippines ở Tokyo/Adachi/Saitama, IG thẻ #pinoyinjapan #filipinainjapan | 竹ノ塚 có cộng đồng Philippines lớn. Tìm nhóm, xem nội quy, xin vào bằng vai Trang EN |
| Người Trung Quốc | 简体中文 (+ 繁體 khi khách Đài/HK) | IG thẻ #东京美甲 #日本美甲 #足立区 #竹之塚, nhóm FB người Hoa ở Tokyo (cho phép quảng cáo), Google Maps (trả lời đánh giá bằng tiếng Trung) | 小红书/WeChat là kênh chính của họ nhưng cần tài khoản – giám đốc tạo. Giám đốc 7/12: không làm trang tiếng Trung trên website – khách Trung xem bản JA/EN |
| Khách du lịch | EN | Google Maps (ảnh, giờ, giá, trả lời tiếng Anh), IG thẻ #tokyonails #japanesenails #nailsalontokyo, trang EN của website | 竹ノ塚 là khu dân cư, du khách ít – ưu tiên thấp hơn 4 tệp trên |

Trả lời khách bằng đúng ngôn ngữ họ viết (JA/VI/EN/中文). Chữ tiếng Trung tự soạn phải ngắn, rõ, không quảng cáo quá đà; giá và ưu đãi giống bản JA.

## Thứ tự việc mỗi lượt (từ 23/12/2026)
1. **Đếm** lịch mới và khách trong ngày (chỉ đọc con số, không đọc tên khách).
2. **Trả lời khách đang chờ** – làm trước mọi việc tìm kiếm. Trả lời đúng ngôn ngữ khách, 2–4 câu, theo skill `viet-tu-nhien`.
   - Facebook 3 Trang: hộp thư Meta Business Suite.
   - **Instagram: hộp thư Meta không nối Instagram, phải xem ngay trên instagram.com** (tin nhắn, yêu cầu tin nhắn, thông báo).
   - X, Threads, đánh giá và câu hỏi Google (hồ sơ authuser=7). LINE Chat: bot trả lời, agent chỉ xem có ai chờ người thật.
3. **Tìm người đang hỏi tiệm** (sáng, chiều) trên X, Threads, nhóm Facebook. Trả lời công khai đúng 1 lần, đúng điều họ hỏi. Người không hỏi thì không chào hàng.
   - **Trên Facebook trả lời bằng tên Trang** (người Việt: YUME SPA): bấm ảnh nhỏ cạnh ô bình luận để chọn Trang, xong đổi về tài khoản cá nhân như cũ.
   - Facebook và Threads: không dán link. X: chỉ trả lời, không tự bấm thích.
4. **Bài nhóm Facebook** (sáng): soạn sẵn cho nhân viên dán. Agent không tự đăng khi giám đốc chưa cho phép. Bảng nhóm: `KE-HOACH-1-TUAN.md`.
5. **Bài của nhân viên** (chiều, tối): kiểm lỗi, trả lời bình luận, chia sẻ story theo `DAY-TUONG-TAC-BAI-NHAN-VIEN.md`.
6. **Giao đúng 1 việc ngoài đời cho nhân viên** (tối, cho ngày mai).
7. **Tổng kết ngày** (tối): có khách mới chưa, từ nguồn nào, rơi ở chỗ nào. Ba ngày liền không có khách thì đổi cách và ghi rõ đổi gì.

## Tìm khách tiềm năng + quảng cáo miễn phí trước (giám đốc 7/12) – phần "quảng cáo miễn phí" ĐÃ DỪNG từ 20/12
Giám đốc 7/12: "cho các tác vụ tự tìm kiếm khách tiềm năng và chạy quảng cáo theo cách free trước". Quảng cáo trả phí (Meta, Google Ads, Hot Pepper…) **chưa chạy**: sau 2 tuần có số liệu, agent chỉ soạn đề xuất (ngân sách, kênh, lý do) để giám đốc quyết và tự nhập thẻ.

**Tìm khách tiềm năng (mỗi lượt):**
- Nguồn: (a) người hỏi tìm tiệm/giới thiệu tiệm (câu tìm ở mục dưới); (b) người mới chuyển đến 足立区/草加/川口 hỏi chuyện sinh hoạt trong nhóm FB Việt/Philippines/người Hoa; (c) người nói sắp có dịp cần làm đẹp (cưới, 成人式 11/1/2027, Tết, Giáng sinh, tiệc cuối năm, du lịch) trong bài công khai ở vùng P0/P1; (d) người bình luận hỏi về nail/da/lông dưới bài của trang tin địa phương.
- Cách tiếp cận: trả lời công khai 1 lần, ngắn, có ích trước (trả lời đúng câu họ hỏi), sau đó mới giới thiệu tiệm + LINE @534zwthb hoặc link website có UTM. Nhắn riêng chỉ khi chính họ hỏi công khai và nền tảng cho phép: tối đa 3 tin nhắn riêng/ngày. **Không nhắn riêng người chưa hỏi gì**, không gắn thẻ người lạ, không bình luận vào tài khoản trẻ vị thành niên.
- Theo dõi lại: họ trả lời mà chưa đặt → tối đa 1 lần nhắc sau ≥3 ngày, rồi thôi.
- Danh sách khách tiềm năng để **trên máy, ngoài repo**: `%USERPROFILE%\YumeSale\khach-tiem-nang.csv` (cột: ngày, nền tảng, link bài, tệp khách, nhu cầu, đã làm gì, trạng thái). Không ghi số điện thoại/email. Repo chỉ ghi số lượng trong nhật ký.

**Quảng cáo miễn phí (agent tự làm bằng tài khoản sẵn có):**
- **Story mỗi ngày** (lượt tối, qua Meta Business Suite): 1 story IG + FB 竹ノ塚 dùng lại ảnh đã duyệt trong `docs/sns/kho-bai/` hoặc chia sẻ bài mới nhất; Trang EN/VI 1 story mỗi 2 ngày. Không cần chữ mới.
- **Ảnh móng thật của quán** (giám đốc gửi 8/12): `docs/sns/kho-bai/anh-that/n01–n12.jpg` (4:5, đã bỏ phần mặt) – ưu tiên hơn ảnh minh họa cho story, nhóm FB, Google Maps; ảnh thật thì không ghi 「※写真はイメージです」. Thẻ có chữ "12.19 GRAND OPEN" + đếm ngược: `docs/sns/kho-bai/img/at-*.png`. Bài đăng 15:00 mỗi ngày 9–17/12 do task `yume-anh-that-15h` lo (`anh-that-0917.json`) – lượt sale không đăng lại các bài đó.
- **Nhóm FB 2 bài/ngày**: lượt sáng 1 nhóm, lượt tối 1 nhóm của **tệp khác** (Nhật / Việt / Philippines / người Hoa xoay vòng), mỗi nhóm cách ≥7 ngày, đúng nội quy.
- **Threads từ 9/12/2026 (giám đốc duyệt):** tối đa **1 bài/ngày**, **không để link trong bài** (ghi "ご予約はプロフィールのリンクから。LINE @534zwthb"). 7–8/12 Threads gỡ 4 bài vì spam ("actions at high volume") khi lịch có 3–4 bài/ngày kèm 2 link; cả bài không link cũng bị gỡ → số lượng là nguyên nhân chính. Đã gửi Request review cả 4 bài ngày 9/12. Lịch Threads đã hẹn 1 bài/ngày đến 26/12 → lượt sale KHÔNG đăng thêm bài Threads đến hết 26/12.
- **Bài miễn phí theo dịp** (khi không có bài hẹn sẵn hôm đó trên kênh): Threads/X 1 bài ngắn/ngày từ ưu đãi thật đang chạy (**ネイルモデル (A10) tạm ngừng nhận từ 28/12/2026 đến hết 5/1/2027 theo giám đốc: không đăng, không mời, không nhận; mở lại 6/1/2027**; khai trương 19/12; sau đó 年末年始ネイル, 成人式, Tết – chỉ giá trong menu-data.js), thẻ địa phương + thẻ của tệp khách. Viết theo skill `viet-tu-nhien`, đúng từ cấm trong BAN-GIAO; không gạch giá; ảnh chỉ lấy từ kho-bai hoặc ảnh thật nhân viên gửi.
- **Google Maps**: bài "Ưu đãi"/"Cập nhật" miễn phí (theo lịch ở mục ưu tiên 5); hỏi đáp tự đặt câu hỏi thường gặp (giờ, giá từ, tiếng Việt/Anh/Trung) nếu Google còn cho.
- **Trang tin/lịch sự kiện địa phương** có mẫu gửi miễn phí: mỗi tuần 1 nơi mới (mục việc tuần).
- **Hợp tác miễn phí**: tiệm hàng xóm chia sẻ story qua lại (mục dưới).

## Cách thêm để khách biết tiệm và vào website (agent tự làm)
Hằng ngày (trong 2 lượt):
- **Xoay vòng tệp khách:** mỗi lượt dành ít nhất 1 bình luận/tương tác cho tệp Philippines hoặc Trung Quốc (thẻ, nhóm ở bảng trên), không chỉ người Nhật.
- **Bắt người đang tìm tiệm:** thêm câu tìm "nail salon Takenotsuka", "nail salon Adachi", "Pinoy nail Tokyo", 「竹之塚 美甲」「足立区 美甲」「东京 美甲 推荐」. Tìm trên X, Threads, Instagram, nhóm FB người Việt các câu như 「竹ノ塚 ネイル」「西新井 ネイル」「足立区 ネイル おすすめ」「草加 ネイル」「竹ノ塚 脱毛」「竹ノ塚 フェイシャル」, "tìm tiệm nail Adachi/Saitama/Soka", "nail Takenotsuka". Ai đang hỏi tìm tiệm trong 7 ngày → trả lời 1 lần, ngắn, giới thiệu tiệm + link website (UTM). Không trả lời bài không hỏi.
- **Tiệm hàng xóm:** sau khi đã bình luận 1 lần, nhắn 1 tiệm/quán khác ngành gần ga (quán ăn, cà phê, tiệm bánh, phòng gym) đề nghị chia sẻ story qua lại / để thẻ của nhau ở quầy. Tối đa 1 tin/ngày, không hứa tiền.
- **Nhóm Philippines/người Hoa (mới 7/12):** mỗi lượt sáng xin vào tối đa 2 nhóm trong bảng `KE-HOACH-1-TUAN.md` bằng vai Trang EN (trả lời câu hỏi vào nhóm bằng thông tin thật của tiệm, không đồng ý điều khoản trả phí), đọc nội quy rồi ghi lại; chỉ đăng khi nội quy cho phép.
- **Nhóm FB:** xoay vòng các nhóm trong `KE-HOACH-1-TUAN.md`, mỗi nhóm cách nhau ≥7 ngày; xem nội quy trước với nhóm Nhật "Chưa xem" (足立区いいねっ!!, 女性で繋がる…) rồi ghi lại.
Mỗi tuần (lượt sáng thứ Tư):
- **Website:** thêm 1 bài 美容コラム 3 thứ tiếng vào `src/news.json` nhắm tìm kiếm địa phương (ví dụ: 竹ノ塚でジェルネイル初めての方へ / 西新井・草加から竹ノ塚へのアクセス / 冬のハンドケア / 光のムダ毛ケアの流れ), giá dùng mã từ menu-data.js, theo từ cấm trong BAN-GIAO; `node tools/build.mjs` + `--check`; commit, push; rồi vào Search Console (authuser=7) yêu cầu lập chỉ mục trang mới.
- **Chia sẻ bài viết:** đăng link bài mới lên X, FB 3 Trang (Threads: không đăng thêm nếu ngày đó đã có bài hẹn; nếu đăng thì không link) (chữ ngắn, link có `?utm_source=<kênh>&utm_campaign=column`).
- **Google Maps:** kiểm phần Sản phẩm/Dịch vụ của hồ sơ có đủ các nhóm menu chính với giá "〜" từ menu-data.js và link website có UTM; thiếu thì thêm (khung soạn của Google không tải ảnh được thì để trống ảnh). Thêm sự kiện khai trương 19/12 nếu chưa có.
- **Trang tin/lịch sự kiện địa phương:** gửi 1 nơi mới mỗi tuần (ví dụ: lịch sự kiện của たけトピ cho ngày khai trương 19/12, trang tin 足立区 khác) qua mẫu công khai của họ; chỉ thông tin công khai của tiệm, không email cá nhân.
- **Kiểm link có UTM:** tiểu sử IG/Threads/X/FB/Google dẫn về website phải có UTM riêng từng kênh để đo; thiếu thì sửa.

## Nền tảng chưa có tài khoản (cần giám đốc tạo – agent không nhập mật khẩu/mã xác minh)
- ジモティー (gói miễn phí): bài tuyển mẫu/ưu đãi. (エキテン: giám đốc dặn 2/12 tạm bỏ qua.)
- minimo (ứng dụng tìm mẫu nail/mi lớn nhất Nhật): tuyển mẫu móng – **ネイルモデル (A10) tạm ngừng nhận từ 28/12/2026 đến hết 5/1/2027 theo giám đốc: không đăng, không mời, không nhận; mở lại 6/1/2027**. Đợt ¥2,990 cũ đã kết thúc 16/12.
- Yahoo!プレイス, Bing Places: hồ sơ tiệm miễn phí (cần ID Yahoo/Microsoft của quán).
- Pinterest (tài khoản doanh nghiệp): ghim mẫu móng dẫn về website.
- 小红书 (Xiaohongshu/RED): kênh số 1 của người Trung Quốc ở Nhật để tìm tiệm làm đẹp – rất nên có.
- TripAdvisor / Klook / KKday: cho khách du lịch (Klook/KKday thu hoa hồng – giám đốc quyết).
- TikTok: video tay làm móng khi có video thật.
- LINE公式: tin nhắn hàng loạt chỉ gửi khi giám đốc đồng ý (gói miễn phí có giới hạn số tin/tháng).
Khi giám đốc tạo xong và đăng nhập sẵn trên Chrome, agent đưa vào việc hằng ngày.

## Trả lời khách – được nói gì
- Giá: chỉ lấy từ `assets/js/menu-data.js` (ghi "〜から / chỉ từ" khi có nhiều mức). Không tự đặt giảm giá.
- **ネイルモデル (A10) tạm ngừng nhận từ 28/12/2026 đến hết 5/1/2027 theo giám đốc: không đăng, không mời, không nhận; mở lại 6/1/2027**. Từ 6/1/2027 nhắc lại được: 期間限定 ネイルモデル募集 (ngày làm đến 18/2/2027; シンプル ¥2,500〜 / フレンチ・グラデーション ¥3,500〜 / 持ち込み ¥6,500〜 / ジェルのせ放題 ¥5,500〜 チップ代別; giá, thời gian, điều kiện lấy từ `assets/js/menu-data.js` cat "model" – là giá mẫu, KHÔNG viết như giảm giá, không 通常価格/%OFF, không 研修中/新人; đặt qua LINE; từ 19/2/2027 không nhắc nữa).
- Ưu đãi đang chạy được phép nhắc: thẻ tích điểm; ưu đãi khai trương trong `BAN-GIAO-CODEX.md`. Đợt tuyển mẫu ¥2,990 (7/12, 12–16/12) đã KẾT THÚC – không đăng lại.
- Đặt lịch: LINE @534zwthb, website yumebeautyspa.com (Square), điện thoại của tiệm (số in trên ảnh bìa/website).
- Nhận khách từ 12/12, khai trương 19/12, 10:00–22:00 (nhận cuối 20:30), cửa Đông ga 竹ノ塚 đi bộ 1 phút.
- Không trả lời tin chào bán dịch vụ (đăng báo "miễn phí", SEO, quảng cáo…): ghi vào nhật ký, không bấm link.
- Câu hỏi y tế, khiếu nại, yêu cầu giảm giá riêng, tuyển dụng → không tự quyết; trả lời "tiệm sẽ liên hệ lại" và ghi cho giám đốc.

## Tương tác Instagram – giới hạn để không bị coi là spam
- Mỗi ngày tối đa (giám đốc 7/12): **10 bình luận, 30 lượt thích, 10 lượt theo dõi**, chia đều 2 lượt (mỗi lượt ≤5 bình luận, ≤15 thích, ≤5 theo dõi), giữa hai thao tác nghỉ vài giây, không làm dồn một lúc.
- Từ 2 tuần trở đi nếu không có cảnh báo: được dùng hết mức; có cảnh báo một lần → quay về một nửa.
- Nguồn: thẻ #竹ノ塚 #竹ノ塚グルメ #竹ノ塚ランチ #竹ノ塚カフェ #足立区グルメ #足立区 #西新井 #西新井グルメ #谷塚 #草加グルメ #梅島 #六町 #北千住グルメ (vùng P0/P1 trong BAN-GIAO); ưu tiên bài trong 48 giờ. Được thích/trả lời bài của người dân (không phải trẻ vị thành niên) nói về đời sống quanh ga, nhưng không chào hàng.
- Chỉ tương tác với tiệm/quán địa phương không cùng ngành và trang tin địa phương. **Không** bình luận ở tiệm nail, mi, esthe, spa khác; không bình luận vào tài khoản cá nhân trẻ vị thành niên.
- Bình luận: tiếng Nhật, 1–2 câu, nói đúng chi tiết trong bài, giọng hàng xóm. Không link, không giá, không "フォローお願いします", không chèn quảng cáo. Có thể nói mình là tiệm mới ở 竹ノ塚 tối đa 1 lần/tài khoản.
- Không bình luận cùng một tài khoản quá 1 lần trong 7 ngày; không lặp lại câu đã dùng.
- Instagram hiện cảnh báo "hạn chế hoạt động", hoặc bắt đăng nhập lại → dừng phần tương tác 48 giờ, ghi nhật ký.
- Không dùng công cụ tự theo dõi/bỏ theo dõi, không mua người theo dõi, không bỏ theo dõi hàng loạt.

## Truyền thông địa phương đã liên hệ
| Ngày | Tài khoản | Kênh | Nội dung | Trạng thái |
|---|---|---|---|---|
| 7/12 | adachi.localy (足立区ローカリー, 17K, đăng tin mở tiệm) | IG DM | Báo tin nhận khách 12/12, khai trương 19/12, xin được giới thiệu | Chờ trả lời |
| 7/12 | たけトピ (takenotsuka-topic.com, @taketopi_info, tin địa phương 竹の塚) | Mẫu 情報提供 trên website (loại 開店情報; liên hệ: điện thoại tiệm + IG DM, không ghi email) | Thông tin mở tiệm + tuyển mẫu móng | Đã gửi, chờ họ liên lạc. X DM cần tạo passcode → không dùng |

Nếu họ trả lời có phí: không đồng ý, ghi lại giá và điều kiện cho giám đốc quyết.

## Việc cần giám đốc / nhân viên (agent không làm được)
- Tấm QR Instagram + LINE ở quầy, ưu đãi nhỏ khi theo dõi (giám đốc chọn mức).
- Chụp ảnh tay khách thật và video 10 giây khi làm từ 12/12 (khách đồng ý) → gửi agent để đăng.
- 12/12 17:00–20:00 có クリスマスマーケット ở たけのつカー＆パーク (gần ga, theo adachi.localy): cơ hội phát tờ rơi/thẻ LINE nếu có người rảnh.
- Quảng cáo Meta: chỉ chạy khi giám đốc xác nhận tổng tiền và tự nhập thẻ.
- Thẻ nhỏ "Viết đánh giá Google" (QR) đưa khách sau khi làm. Không được tặng quà đổi đánh giá (Google cấm).
- Ưu đãi khi kết bạn LINE (phiếu giảm nhỏ lần đầu) – giám đốc chọn mức; agent soạn tin chào mừng.
- Tờ rơi dán ở bảng tin chung cư / nhà văn hóa gần ga, giới thiệu bạn bè (thiết kế theo 消費者庁 FAQ Q31 trước khi chạy).
