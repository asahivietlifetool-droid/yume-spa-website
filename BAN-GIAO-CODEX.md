# Bàn giao cho đội AI agent – Yume Spa (cập nhật 30/11/2026)

**Thông tin thống nhất 30/11/2026** (giám đốc: "sửa sao cho nó thống nhất"; repo ops `yume/facts.yaml` bản 0.8 là nguồn): tên **Yume Beauty Spa & Nail** · 〒121-0813 東京都足立区竹の塚1丁目29-11 アーバンステージ (thiếu tầng) · **khai trương 19/12, nhận khách từ 12/12** · 10:00–22:00, nhận khách cuối **20:30**, cả 7 ngày · website **yumebeautyspa.com** · đặt lịch Square (một link) · 070-2813-6693 · tiền mặt, PayPay. Claude kiểm Square 30/11: tên khách thấy và địa chỉ location đã đúng. Còn lệch ở tài khoản của giám đốc: tên hồ sơ Google "Yume Spa Adachi", Facebook tiếng Việt "YUME SPA", LINE "Yume SPA".

Áp dụng cho mọi agent: Codex, Claude (phiên khác), ChatGPT (người rà soát). Người cập nhật: Claude. Chủ: giám đốc Minamoto Trường Giang. Làm việc với giám đốc bằng tiếng Việt. Nội dung cho khách: JA/VI/EN, **mỗi ngôn ngữ một trang riêng, không trộn trong một câu**.

**Đọc trước khi làm:** mục 1 (hiện trạng), mục 3 (việc đang chặn – đừng làm vượt), mục 5 (quy tắc). Báo cáo sáng 28/11 cho giám đốc: repo ops `reports/2026-11-28-yume-square-google-website.md`.

## 0. Ai làm gì
| Agent | Vai trò | Ở đâu |
|---|---|---|
| Claude (Claude Code, máy nhà giám đốc) | Kỹ sư triển khai: website, Square, hồ sơ Google, repo ops | Repo này + `asahi-vietlife-ai-ops`; Chrome của giám đốc (đã đăng nhập Square, Google `authuser=7` = email đặt lịch của quán, Tenten) |
| ChatGPT | Rà soát độc lập (menu, nhân sự, lịch, luật quảng cáo) | Box "Tư vấn website Yume Spa" trong dự án "TRUONG GIANG" trên tài khoản ChatGPT của giám đốc. Gửi báo cáo **không chứa tên nhân viên, SĐT, email cá nhân, dữ liệu khách, mật khẩu** |
| Codex | Sửa code website khi được giao | Repo này |
| Claude cloud (phiên phụ, mở từ app desktop, chạy trên cloud – không phụ thuộc máy nhà) | Trợ lý website: code, build, tên miền, tài liệu | Chỉ repo GitHub này. **Không có Chrome** → không vào Square / Google / Tenten |
Mọi agent: không coi ChatGPT đã duyệt nếu chưa có phản hồi; giám đốc là người quyết cuối.

**Phối hợp nhiều agent (từ 27/11):**
- Luôn `git pull` trước khi làm. Agent phụ làm trên nhánh riêng + PR vào `main`; không force-push. Agent máy nhà merge.
- Trạng thái mới ghi vào tài liệu này (có ngày) trong cùng commit/PR. Việc cần Square/Google/Tenten → ghi vào mục "Việc cho agent máy nhà" dưới đây, không tự làm.
- Không agent nào nhập mật khẩu/OTP, tạo tài khoản, gửi thư thay giám đốc khi chưa được cho phép rõ.

**Việc cho agent máy nhà:** (agent phụ ghi thêm vào đây)
- 29/11 LINE公式アカウント 「Yume SPA」 đã tạo (giám đốc). **30/11: LINE @534zwthb (https://line.me/R/ti/p/@534zwthb) đã gắn lên website** (giám đốc gửi link + QR): `links.line` trong i18n.js; build.mjs đưa nút LINE vào sẵn HTML và ẩn nút điện thoại ở hero / dải đặt lịch / thanh dưới (số điện thoại vẫn ở mục ご予約); hộp LINE ở mục ご予約 có QR (`assets/img/line-qr.jpg`, chỉ hiện trên máy tính); trang menu/ có dòng LINE; cô gái linh vật mời nhắn LINE. **Còn lại (agent có Chrome):** thêm LINE vào Google (mạng xã hội), Square, 2 trang Facebook; xuất lại PDF menu (`node tools/menu-pdf.mjs`) để PDF có dòng LINE. Chrome máy nhà CHƯA đăng nhập LINE Business ID.
- 30/11 trang chủ (giám đốc yêu cầu): đoạn Concept JA theo lời văn giám đốc (giữ nguyên từng chữ – **không tự sửa câu chữ của giám đốc**), VI/EN dịch theo; logo to hơn; chữ 夢・魔法 vàng lấp lánh + bụi tiên (`assets/js/fairy.js`); nền cánh hoa anh đào (`soft-bg.js`); nhạc nền 琴/オルゴール tự sinh bằng Web Audio, nút BGM (`ambient.js`, không có tệp nhạc → không vướng bản quyền); cô gái linh vật dẫn khách tới menu / đặt lịch / LINE (`mascot.js` = hình 2.5D dự phòng, `mascot3d.js` = 3D thật bằng three.js r170 nạp từ cdn.jsdelivr.net; không có WebGL hoặc CDN lỗi thì giữ 2.5D). Mọi hiệu ứng tắt khi khách bật "giảm chuyển động".
- 30/11 tối (giám đốc): nền đổi từ cánh hoa sang **đàn bướm nhỏ nhiều màu** (`soft-bg.js`); nhạc bản 2 **nhẹ mà vui tươi** (Fa trưởng 100 BPM, vòng 王道進行, kalimba + piano điện + bass + trống rất nhẹ); **toàn bộ chữ tiếng Nhật chuẩn kính ngữ** (i18n.js, menu-data.js, lời cô gái; trừ lời văn Concept của giám đốc – giữ nguyên); three.js r170 lưu trong `assets/js/vendor/three.module.min.js` (MIT, không phụ thuộc CDN); PDF menu xuất lại bằng Chrome headless (máy không có Playwright): `chrome --headless=new --no-pdf-header-footer --print-to-pdf=assets/menu/yume-spa-menu-ja.pdf file:///…/menu/index.html` (PNG menu chưa xuất lại). Cô gái "giống người thật": **ChatGPT YUME-3D-01 = CONDITIONAL GO FOR PROTOTYPE ONLY** – chọn A (video nhân viên thật đóng vai lễ tân, nền trong suốt HEVC alpha + WebM alpha, ảnh tĩnh dự phòng, phiếu đồng ý 肖像権 trước khi quay), D (chibi hiện tại) chỉ là dự phòng; chưa duyệt B (video AI) và C (3D chân thực glTF 5–20MB). Mobile: không tự nhảy / đuổi chuột, chỉ phát khi khách chạm; clip đầu ≤700KB–1MB; lời thoại 4 clip ở box ChatGPT. Chờ giám đốc chọn người quay + ký đồng ý. **Bản thử đã có (30/11):** `assets/js/receptionist.js`, chỉ bật với `https://yumebeautyspa.com/?lab=receptionist` (tắt `?lab=off`; khi bật thì cô gái 3D không chạy); ô tròn ご案内 → thẻ video + phụ đề kính ngữ + nút メニュー/WEB予約/LINE, clip đổi theo mục; hiện dùng hình bóng `assets/receptionist/poster-placeholder.svg` (撮影予定). Có video: đặt `greet|menu|book|contact`.webm (VP9 alpha) + .mov (HEVC alpha, cần Mac) + `poster.webp` vào `assets/receptionist/`. Hướng dẫn quay + mẫu 同意書: `docs/le-tan-video/HUONG-DAN-QUAY.md`. Duyệt xong mới bật cho mọi khách.
- 1/12 (giám đốc): giữ cô gái 3D; nhạc bản 3 bossa nova (Sol trưởng 90 BPM, sáo + guitar nylon + contrabass + chổi trống), âm lượng 0,09; **bảng menu trượt** trên trang chủ (`assets/js/menu-sheet.js`: mọi liên kết tới menu/ mở bảng có thanh nhóm, ảnh mẫu, lọc ¥6,000以下/60分以内, nút WEB予約 + LINE; Ctrl+bấm vẫn mở trang menu/; PDF là liên kết phụ); **mọi chữ "LINE" trên trang tự thành liên kết** (`main.js › YUME_LINKIFY`), mã QR và cả hộp LINE bấm được; schema `NailSalon` + sameAs (2 FB, LINE, YouTube, Google Maps) + ReserveAction (Square) + OfferCatalog 32 dịch vụ có giá (build.mjs sinh từ menu-data.js).
- 1/12 Search Console (tài khoản Google của quán, authuser=7): thuộc tính `https://yumebeautyspa.com/` **đã xác minh bằng tệp `google4d55b227b85ad9ce.html` ở gốc repo – KHÔNG XÓA tệp này**; đã gửi `sitemap.xml` (lúc gửi báo "Không thể tìm nạp" – bình thường với thuộc tính mới, sitemap trên web hợp lệ, kiểm lại sau 1–2 ngày); trang chủ đã có trong chỉ mục Google, đã bấm yêu cầu lập chỉ mục lại. Apple Business (Apple Maps, trước là Business Connect) và Bing Webmaster: cần giám đốc đăng nhập Apple Account / tài khoản Microsoft.
- 1/12 Apple Business (giám đốc tạo tài khoản bằng email quán, tổ chức "YumeBeautySpa&Nail"): đang thêm địa điểm Apple Maps – đã điền tên Yume Beauty Spa & Nail, 〒121-0813 Tokyo 足立区竹の塚1丁目 29-11 アーバンステージ, tọa độ 35.7929113, 139.7912284, danh mục Nail Salon, trạng thái Opening Soon (mở 12/12/2026 – Apple chỉ đăng lên bản đồ từ ngày này), +81 70 2813 6693, website, giờ 10:00–22:00 cả tuần, brand website. **Bước 5 – xác minh tổ chức (2 phương thức):** (1) Domain Validation: bản ghi DNS **TXT `@` = `apple-domain-verification=6RYoYRwZBcNm88Dv`** **ĐÃ THÊM ở Tenten 1/12** (giữ nguyên 4 A + CNAME GitHub; đã thấy trên ns-a1.tenten.vn và 8.8.8.8) – KHÔNG XÓA; **Domain Validation ĐÃ VERIFIED (1/12)**; Google ↔ Apple đã khớp tên, danh mục, địa chỉ, giờ, điện thoại, website; **ngày khai trương trên cả hai = 12/12/2026** (giám đốc chọn 1/12: ngày bắt đầu đón khách; Google đổi từ 19/12, chờ Google duyệt; lễ khai trương 19/12 vẫn quảng bá bằng bài đăng); (2) giám đốc tự tải hợp đồng thuê (Lease Agreement) và bấm **Send for Review 30/11 → trạng thái In Review (Apple: tối đa 5 ngày; đăng lên bản đồ ngày 12/12)**. Sau đó Claude: chọn lại Prefecture = Tokyo (bị trống); thêm About tiếng Nhật (kính ngữ). **Việc sau khi Apple duyệt:** (a) địa chỉ trên thẻ Apple tự hiện thêm "Machiya" (Apple gắn theo tọa độ, không sửa được trong form) → báo lỗi bản đồ cho Apple; (b) thêm logo (sửa logo lúc đang duyệt sẽ bắt duyệt lại thương hiệu nên chưa thêm) – cần PNG vuông, nên xuất bản 1024px từ icon-gold.svg; (c) ảnh thật của quán, nút đặt lịch (Actions – đang khóa tới khi duyệt), LINE. Giấy tờ: Claude không giữ bản nào (ứng dụng chặn chép hợp đồng vào thư mục website – đúng quy tắc).
- 1/12 quảng bá theo vùng (ChatGPT **YUME-MKT-02 CONDITIONAL GO**: vùng P0 = 竹の塚・伊興・保木間・六月・島根 + 谷塚・西新井; P1 = bus 花畑・舎人・入谷, hành lang 草加・獨協大学前・五反野・梅島; P2 新田・北千住; P3 上野・川口・越谷 chỉ qua cộng đồng; 竹ノ塚 chỉ tàu thường dừng; không ghi "22時まで予約OK"; giới thiệu bạn bè phải thiết kế theo 消費者庁 FAQ Q31 trước khi chạy). Đã làm: mục **近隣駅からのアクセス** trên web; `print/poster-a3.pdf` (tờ dán cửa kính), `print/card-91x55.pdf` + `print/card-a4-10up.pdf` (danh thiếp); QR tạo bằng `tools/qr.py`, **đã giải mã thử bằng ZXing – đúng**; QR đặt lịch có `utm_source=poster|card` để đo. Còn: câu hỏi "どこで知りましたか／最寄駅" trong Square (cần đăng nhập), gửi tin 号外NET 足立区 (giám đốc duyệt nội dung trước khi gửi), thử 300–500 tờ rơi.
- 30/11 tối, Chrome máy nhà: **LINE đã thêm vào 2 trang Facebook** (YUME SPA: "LINE – Đặt lịch & tư vấn"; Yume Beauty Spa & Nail Tokyo: "LINE – Book & ask us"), không đăng bài; Facebook đã chuyển về trang cá nhân. **Google**: không có ô LINE trong mạng xã hội (chỉ YouTube/Instagram/LinkedIn/Pinterest/TikTok/X) → không sửa; tên "Yume Beauty Spa & Nail", website và menu yumebeautyspa.com đã được Google duyệt. **Square**: bị đăng xuất → chờ giám đốc đăng nhập. Phát hiện cần giám đốc xem: trang FB "YUME SPA" ghi "Lashes" trong giới thiệu (nối mi chưa được làm) và ảnh bìa còn 2 số điện thoại cũ + email contact@asahivietlife.com.
- ~~Gắn link đặt lịch Square lên Google + website~~ – XONG 28/11 (giám đốc đồng ý): website có nút WEB予約 (hero, thanh cố định mobile, mục ご予約); Google: 予約リンク = trang Square, website = https://yumebeautyspa.com/, menu = /menu/ (2 link này chờ Google duyệt).
- ~~Square: ghi website vào hồ sơ location~~ – XONG 29/11: website, SĐT 070-2813-6693, Facebook YUME SPA. Website nhúng lịch Square ngay mục ご予約 (widget square.site/appointments/buyer/widget/69awg5w0exe62m/LK15VJNH9TBDG.js); mọi nút WEB予約 trên trang cuộn tới #booking. Ảnh 19 dịch vụ online trên Square đã thay 29/11 bằng ảnh Unsplash thật (bản vuông 1000px trong _square-img/v2, không đưa lên git; nguồn ở assets/img/photos/CREDITS.md), ảnh AI cũ đã xóa khỏi từng dịch vụ. 7 dịch vụ tắt online (5 フット, 2 持ち込み) và "ヘアカット（サービス例）" chưa có ảnh. 29/11 (giám đốc chọn): bật "Hide team member selection" – khách chỉ chọn dịch vụ + giờ, hệ thống tự xếp thợ rảnh; sau 12/12 khi có ảnh thật sẽ đổi sang tên gọi nghề (ビジネスネーム) + giới thiệu thợ.
- 28/11 da mặt (lần 2, giám đốc): web ghi giá cơ bản ¥5,500〜/¥7,700〜/¥8,800〜/¥11,000〜 + câu "gói cơ bản đúng giá, phụ phí báo trước" (ChatGPT YUME-MKT-01). Combo có da mặt vẫn 「店頭でご案内」. Chờ giám đốc gửi danh sách phụ phí da mặt.
- 28/11 đã tạo Facebook Page tiếng Anh "Yume Beauty Spa & Nail Tokyo" (id 61597175632646; logo, ảnh bìa, địa chỉ, SĐT, email chính, giờ 10–22, nút liên hệ → Square). Trang VI "YUME SPA" (id 61586956555272) đã sửa 28/11 (giám đốc đồng ý): địa chỉ Adachi, SĐT quán, email quán, giờ 10–22, link /vi/. Kênh YouTube @yume.takenotsuka (UCGQHOh9X6qIPsl7CZGnrvAQ) tạo 28/11 bằng Google quán. Danh sách tài khoản: Downloads\Yume-Spa-bao-cao\TAI-KHOAN-MANG-XA-HOI-28-11-2026.md. Instagram/TikTok/LINE/WhatsApp/Zalo: web bắt mật khẩu hoặc popup đăng nhập → giám đốc tạo trên app điện thoại.
- Kênh tìm khách: kế hoạch ở Downloads\Yume-Spa-bao-cao\KE-HOACH-KENH-TIM-KHACH-28-11-2026.md. KHÔNG tạo tài khoản ảo/ステマ. Giám đốc tự tạo tài khoản (IG, LINE公式, WhatsApp Business, Zalo OA); agent viết bài + lên lịch.
- Hồ sơ Google có trang Facebook (profile.php?id=61586956555272) – có thể gắn vào website (links.facebook trong i18n.js) nếu giám đốc xác nhận đó là trang chính thức.

**Tên miền chính thức: yumebeautyspa.com – ĐÃ GẮN (27/11/2026, lệnh L-023).** Giám đốc thêm DNS ở Tenten (4 A `@` + CNAME `www`), repo có tệp `CNAME`, `BASE` trong `tools/build.mjs` = `https://yumebeautyspa.com/`. Địa chỉ github.io tự chuyển sang tên miền mới. Việc còn lại: (1) ~~GitHub Settings → Pages: bật "Enforce HTTPS"~~ – XONG 30/11 (giám đốc tick; kiểm 11:55: http, www và github.io đều chuyển 301 sang https://yumebeautyspa.com/); (2) agent có Chrome đổi link website trên hồ sơ Google và Square sang https://yumebeautyspa.com/; (3) giám đốc quyết bỏ hay giữ yumespaadachi.com.

## 1. Hiện trạng (kiểm 28/11/2026)
| Hạng mục | Trạng thái |
|---|---|
| Website | https://asahivietlifetool-droid.github.io/yume-spa-website/ – 6 trang (`/`, `/vi/`, `/en/`, `/menu/`, `/vi/menu/`, `/en/menu/`) trả 200. Có địa chỉ thật + bản đồ Google, 徒歩1分, giờ nhận khách cuối **20:30** (đổi 27/11 theo chỉ thị giám đốc), ngôn ngữ đúng quy tắc 5 |
| Tên miền yumespaadachi.com | **CHƯA CHẠY** – Tenten `client hold`. Xác thực email: giám đốc đã bấm nhưng Tenten chưa ghi nhận. eKYC: bị từ chối vì hồ sơ tên miền ghi số **hộ chiếu**, giám đốc chụp **CCCD**; chụp hộ chiếu thì bị báo mờ. Cách gỡ: gọi Tenten 02471 097 222 nhờ sửa số giấy tờ, hoặc chụp lại trang hộ chiếu (ngang, rõ 2 dòng mã cuối). AI không làm eKYC, không giữ giấy tờ |
| Địa chỉ quán | 〒121-0813 東京都足立区竹の塚1丁目29-11 アーバンステージ (theo hồ sơ Google đã xác minh). Thiếu tầng/phòng. `yume/facts.yaml` chưa ghi (đề xuất đã nằm trong `facts-proposals.md`) |
| Menu, giá | **Nguồn giá duy nhất: `YumeSpa Menu.docx`** (giám đốc chốt; bản sao `ネイルコース.docx` cùng nội dung) = `assets/js/menu-data.js`. Không lấy phần nội bộ (経営方針, so sánh PONO), không dùng 3 ảnh tiệm khác trong tệp |
| Hồ sơ Google "Yume Spa Adachi" | Danh mục ネイルサロン (chính), フェイシャル スパ, エステティック サロン. Mô tả JA mới. Website + link menu = `yumespaadachi.com` (**giám đốc muốn giữ tên miền, không đổi sang github.io**). 17 dịch vụ có giá. 1 bài khai trương – **nội dung trên Google đang ghi 12/12/2026, mọi nơi khác 19/12: chờ giám đốc xác nhận ngày, chưa sửa**. Logo/ảnh bìa: giám đốc tự tải (trình duyệt tự động không chọn được tệp) từ `Downloads\Yume-Spa-anh-Google`. Ảnh đại diện đang là Street View tiệm hoa cũ (không xóa được, chỉ đẩy xuống bằng ảnh thật) |
| Đặt lịch | **Square 予約** (giám đốc đổi từ USEN sang Square 27/11). Xem mục 2 |
| Ảnh | Toàn bộ là ảnh AI có nhãn イメージ. Danh sách ảnh cần chụp: `ANH-CAN-CHUP.md` |
| LINE, fanpage | **LINE @534zwthb gắn web 30/11** (kênh liên hệ chính, có QR). Facebook YUME SPA đã gắn |

## 2. Square 予約 – trạng thái
- Gói: **Plus dùng thử, hết hạn 27/12/2026**, chưa có thẻ → tự về **Free**. Chỉ dùng tính năng có trong Free (giám đốc cấm nâng gói). Free không có: 対応時間の設定, 複数スタッフ対象の予約, 自動予約確認, 1日上限. Free có: lịch theo nhân viên, nhắc lịch, trang đặt lịch, liên kết Google.
- **Đã tạo 6 category, 26 dịch vụ** đúng tệp giá gốc, giá 税込 cố định, mỗi dịch vụ +10 phút "Block extra time after appointment":
  - 01 ハンドネイル: クリアジェル 45p ¥4,400 · ワンカラー 60p ¥5,500 · ラメグラデーション 60p ¥5,500 · マグネット・フラッシュ 70p ¥6,050 · ミラー・オーロラ 70p ¥6,600 · カラーグラデーション 75p ¥6,600 · フレンチ 75p ¥7,150 · メンズジェルネイル 60p ¥5,500
  - 02 定額デザイン: 定額 Simple 75p ¥6,600 · Trend 90p ¥7,700 · Premium 120p ¥9,900
  - 03 持ち込みデザイン: アート2本 75p ¥6,600〜 · アート4本 90p ¥7,700〜 (**tắt đặt online** tới khi xác minh tay nghề)
  - 04 チップ長さ出し: ワンカラー・ラメグラ 120p ¥11,000 · マグネット・フラッシュ 130p ¥11,550 · 定額 Simple 135p ¥12,100 · 定額 Trend 150p ¥13,200 (M10本込み)
  - 05 フットネイル: フットワンカラー 60p · フット ラメグラデーション 60p ¥6,600 · フット マグネット・フラッシュ 75p · フット 親指2本アート 75p ¥7,700 · フット 定額デザイン 90p ¥8,800
  - 06 フェイシャル: ベーシック保湿 40p ¥5,500 · うるおいマスク 60p ¥7,700 · 毛穴クレンジング 60p ¥8,800 · プレミアム 90p ¥11,000
- Chưa tạo: Off, Care, Add-on, Combo, ưu đãi khai trương (thiếu thời lượng / điều kiện). Dịch vụ mẫu "ヘアカット（サービス例）": đã tắt đặt online.
- Giờ cửa hàng (location): 10:00–22:00 cả 7 ngày.
- **Câu hỏi khi đặt lịch (1/12, kế hoạch YUME-MKT-02 để đo khách đến từ đâu):** 2 trường khách hàng kiểu Selection (một lựa chọn), tạo ở Customers → Settings → Configure profiles, gắn ở Online booking → Settings → "When clients book an appointment". Đã thấy cả 2 ở bước Checkout của trang đặt lịch (dừng ở đó, không đặt thật):
  1. 「当店を知ったきっかけ / Biết Yume qua đâu / How did you find us」: Google（検索・マップ）· Instagram · LINE · Facebook · 店頭・ポスター / Thấy tiệm · ショップカード・チラシ / Tờ rơi · ご紹介 / Bạn bè giới thiệu · その他 / Khác.
  2. 「最寄駅 / Ga gần nhà / Nearest station」: 竹ノ塚（徒歩・自転車）· 西新井 · 谷塚 · 草加・獨協大学前・新田 · 花畑・保木間（バス）· 舎人・入谷 · 北千住・五反野・梅島 · 上野・都心方面（日比谷線）· その他 / Khác.
  - Câu trả lời lưu vào hồ sơ khách (Customers) → xuất CSV mỗi tháng để đếm theo vùng P0/P1/P2. Đổi lựa chọn thì sửa ở Configure profiles, không xóa trường (mất dữ liệu cũ).
- **Chưa bật trang đặt lịch công khai.** ChatGPT rà soát CONFIG-01: *CONDITIONAL GO*.
- Cách cắt giờ nhận cuối trên Free (đã thống nhất với ChatGPT, **chưa kiểm thử**): khung đặt 30 phút; giờ nhận lịch của nhân viên ca cuối kết thúc 21:40. Phải thử Facial 40 phút không có khung 21:00; nếu có → hạ về 21:30.
- Tham chiếu chỉ thị đầy đủ: tin nhắn giám đốc "YUME SPA | SQUARE 予約 FREE — TRIỂN KHAI NHẬN LỊCH THẬT" (13 tình huống kiểm thử ở mục H) – bản gốc nằm trong box ChatGPT nói trên.

## 3. Việc đang chặn – chờ giám đốc (không làm vượt)
1. **Ca làm** (giám đốc trả lời 28/11): 10–16h 2 thợ nail; 16h–đóng cửa **1 thợ nail** (cùng một người cho 16–18h và 18h–cuối); 1 KTV da mặt full time cả ngày, **nghỉ 12:00–12:30**; 1 quản lý không nhận lịch; **chưa có ngày nghỉ** (làm cả 7 ngày). **Nail chân: tay nghề còn non → 5 dịch vụ 05 フットネイル đã tắt đặt online (28/11)**, khách hỏi thì nhận qua điện thoại. **ĐÃ TẠO TRÊN SQUARE 28/11** (tên theo vai trò, giám đốc duyệt; email = alias `booking.yumespa.takenotsuka+nail-a|nail-b|nail-c|facial@gmail.com`, thư mời và thông báo đều về hộp thư chính; quyền "Team Permissions" miễn phí – không có quyền xem lịch trong app, nhận lịch qua email):
   - ネイリスト A, ネイリスト B: **10:00–17:00** cả 7 ngày (ca chính 10–16h, giám đốc 27/11: có lịch thì tăng ca đến 17h), không nghỉ trưa; 17 dịch vụ (8 tay + 3 定額 + 2 持ち込み + 4 長さ出し), không chân, không da mặt.
   - ネイリスト C: 16:00–21:40 cả 7 ngày; cùng 17 dịch vụ.
   - フェイシャル担当: 10:00–12:00 + 12:30–21:40 cả 7 ngày; 4 dịch vụ da mặt.
   - Mỗi người: thông báo email BẬT, "Notify owner" BẬT. 木伏里奈 (事業主, chỉ quản lý): **tắt Bookable online** (28/11), email chủ = hộp thư chính.
   - 21:40 là mốc để khách cuối + 10 phút dọn xong trước 22:00 và giữ last order 20:30 cho dịch vụ ≤60 phút – **chưa kiểm thử**.
   - Ai làm nối móng/Premium: đang cho cả 3 thợ.
   - **Ảnh dịch vụ (27/11):** 19 dịch vụ online có ảnh minh họa AI của repo (`assets/img/menu/*-720.webp` → JPG có nhãn イメージ; dùng chung: 長さ出し = tips, フェイシャル = facial). Ảnh thu nhỏ vuông cắt mất nhãn nên mỗi mô tả bắt đầu bằng 「※写真はイメージです。」. Booking site: bật "Show categories" + "Show service images". Khi có ảnh thật của quán thì thay ảnh và có thể bỏ câu イメージ.
   - **Online booking ĐÃ BẬT 27/11** (giám đốc cho phép thử). Trang: https://book.squareup.com/appointments/69awg5w0exe62m/location/LK15VJNH9TBDG/services – **chưa gắn lên Google/website**, "Search engine visibility" TẮT. Cài đặt: chờ quán xác nhận (auto-accept TẮT), 1 dịch vụ/lần, khóa giờ JST, khung 30 phút, 19 dịch vụ hiện online.
   - Ngày: **khai trương chính thức 19/12, nhận khách từ 12/12** (giám đốc 27/11). Chặn trước 12/12 bằng Personal event "開店準備（12/12から予約受付）" cả ngày 27/11–11/12 cho cả 4 nhân viên. Trang đặt lịch báo "No availability until Saturday, December 12" ✓.
   - Kết quả kiểm thử 27/11 (xem giờ trống, không tạo lịch khách): ワンカラー cuối 20:30, không 21:00 ✓; 定額 Premium cuối 19:30, không 20:30 ✓ (19:50 không có vì khung 30 phút); 長さ出し Trend cuối 19:00, không 20:00 ✓; Facial 40p cuối 20:30, nghỉ 12:00–12:30 ✓; dịch vụ nail không hiện フェイシャル担当 ✓; giờ đã có lịch bận bị ẩn ✓ (đã thử bằng personal event rồi đổi nó thành khối chặn); 持ち込み ¥6,600〜 không đặt online ✓; mô tả 長さ出し ghi không tính phí nối 2 lần ✓; Square tính cả 10 phút dọn vào giờ làm.
   - Ca sáng đã nới đến 17:00 → 12/12 trống liên tục 10:00–20:30 cho ワンカラー ✓ (16–17h có thể 3 thợ cùng nhận nếu đủ khách).
   - Chưa đạt/chưa thử: khách có gel cần tháo – chỉ ghi chú trong mô tả, chưa cộng thời gian tự động; chưa đặt thử tới bước xác nhận (bước thanh toán bắt số điện thoại và tự tạo tài khoản Square cho khách – không làm); chưa xem trên điện thoại; chưa gửi CONFIG-02 cho ChatGPT. → Có rồi mới tạo **hồ sơ từng nhân viên thật** (không tạo theo vai), gán ca + dịch vụ, chạy 13 kiểm thử, gửi CONFIG-02 cho ChatGPT, rồi mới bật đặt lịch và lấy **URL thật** gắn vào Google (予約リンク) + website.
2. ~~Địa chỉ location Square~~ **ĐÃ XONG 28/11** (giám đốc cho phép): 〒121-0813 東京都足立区竹の塚1-29-11 アーバンステージ; tên hiển thị trên Square = "Yume Beauty Spa & Nail" (katakana ユメビューティースパアンドネイル); nickname nội bộ giữ 合同会社朝日越南ライフ. Thanh toán Square: thẻ "3 of 7 under review", E-Money và QR **Not Applied**.
3. ~~Ngày khai trương 12/12 hay 19/12~~ – đã thống nhất 30/11: khai trương 19/12, nhận khách từ 12/12.
4. **Tên quán ĐÃ CHỐT 28/11: "Yume Beauty Spa & Nail"** (kana ユメ ビューティースパ＆ネイル). Đã đổi: website (tiêu đề, header, JSON-LD, chân trang, menu/PDF), Square location, Google (đang chờ Google duyệt; mô tả Google chưa lưu được tên mới – thử lại khi tên duyệt xong). Biển hiệu phải khớp tên này.
5. **Dịch vụ da mặt mới** (mụn, căng da, mát xa mặt, trắng da, nâng cơ): chưa có giá/thời lượng → không tạo. Khi có, đặt tên dạng "hỗ trợ/chăm sóc": クリアスキンケア, ハリ・ツヤケア, フェイシャルトリートメント, 透明感ケア – không dùng ニキビ改善, リフトアップ効果, 小顔, マッサージ, 美白.
6. **Tên miền**: xem mục 1; các bước gắn tên miền ở mục 4.

## 4. Gắn tên miền khi Tenten mở khóa
1. `curl -s https://rdap.verisign.com/com/v1/domain/yumespaadachi.com` → `status` hết `client hold`.
2. DNS ở Tenten (id.tenten.vn → Quản lý dịch vụ → Tên miền → bánh răng → Cài đặt DNS): 4 bản ghi A `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; CNAME `www` → `asahivietlifetool-droid.github.io`.
3. Chờ `dig +short yumespaadachi.com` ra đủ 4 IP. **Chưa ra thì dừng** (bật custom domain sớm làm sập cả github.io).
4. GitHub Pages → Custom domain `yumespaadachi.com`; sửa `BASE` trong `tools/build.mjs`; build + check + PDF; commit; push; bật Enforce HTTPS; kiểm 6 trang.
5. Ghi đề xuất `contact.website` vào `yume/facts-proposals.md` (repo ops); cập nhật mục Yume trong CLAUDE.md repo ops.

## 5. Lệnh
```
node tools/build.mjs
node tools/build.mjs --check      # phải in "Trang tĩnh khớp với i18n.js và template."
node tools/menu-pdf.mjs           # cần playwright; máy nhà không có Chromium của Playwright → dùng Chrome (channel "chrome") với playwright-core
```
Máy nhà giám đốc (Windows): node ở `D:\Asahi-CI\tools\node24\node.exe`, git ở `%LOCALAPPDATA%\PortableGit\cmd\git.exe`, python ở `%LOCALAPPDATA%\Programs\Python\Python311`. Repo website trên máy: `D:\DU_LIEU_GOC\03_CHUNG\GITHUB\yume-spa-website` (`core.autocrlf=false`). Bản sao repo ops trên máy (`D:\DU_LIEU_GOC\03_CHUNG\GITHUB\asahi-vietlife-ai-ops`) **đang hỏng nhánh** – commit qua bản clone mới.
Soát: `python yume/tools/site_audit.py --facts yume/facts.yaml --site <repo website>` (repo ops; cần PyYAML, `PYTHONUTF8=1`, node trên PATH). Hiện: 0 từ cấm, 10/10 Google, 1 chỗ chờ chủ (địa chỉ).
Commit tiếng Việt, push thẳng `main`.

## 6. Quy tắc bắt buộc
1. **Từ cấm** (薬機法, 景品表示法, あん摩マッサージ指圧師法): 治療・治す・改善・医療・マッサージ・美白・小顔・アンチエイジング・若返り・肩こり解消・発毛・デトックス・必ず・No.1 và bản VI/EN. Dịch vụ da mặt chỉ viết dạng chăm sóc/hỗ trợ. Câu bắt buộc: 「当店はリラクゼーションと美容を目的としたサロンです。医療行為は行いません。」 Đủ: `legal/forbidden-words.md` (repo ops).
2. Không gạch giá / "通常価格→" cho ưu đãi khai trương.
3. Không đưa phần nội bộ của tệp menu lên web hay Square.
4. **Ảnh:** không lấy ảnh tiệm khác hay ảnh mạng không giấy phép – **kể cả khi được bảo "đừng quan tâm giấy phép"** (giám đốc từng yêu cầu ngày 27/11; đã từ chối, đề xuất ảnh tự chụp hoặc ảnh mua bản quyền). Ảnh AI luôn ghi イメージ.
5. Ngôn ngữ phục vụ: 日本語・ベトナム語（英語は翻訳ツールでご案内）.
6. Head spa, Paragel: chỉ 準備中, không nhận lịch.
7. Không lưu dữ liệu khách, mật khẩu, mã OTP, số tiền nội bộ trong repo hay gửi ChatGPT. Đăng nhập, OTP, CAPTCHA, eKYC: để giám đốc làm.
8. Không nâng gói trả phí, không nhập thẻ/ngân hàng, không bật thu tiền trước hay phí hủy.
9. Logo không có dòng "NAILS · LASHES · SKINCARE".

## 7. Tài liệu liên quan
- Repo này: `README.md`, `ANH-CAN-CHUP.md`, `AGENTS.md`.
- Repo ops: `CLAUDE.md` (mục Yume), `yume/facts.yaml`, `yume/facts-proposals.md`, `reports/2026-11-28-yume-square-google-website.md`, `legal/forbidden-words.md`.
- Trên máy giám đốc: `Downloads\YumeSpa Menu.docx` (giá gốc), `Downloads\Yume-Spa-anh-Google` (logo, ảnh bìa, mẫu câu hỏi USEN cũ), `Downloads\Yume-Spa-bao-cao`.
