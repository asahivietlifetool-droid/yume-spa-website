/* Thẻ ảnh chiến dịch "Da mặt + triệt lông" 6–12/12/2026 (bài: docs/sns/kho-bai/da-long-06-12.json, kế hoạch: docs/sns/chien-dich-da-long/KE-HOACH.md).
   Dựng: node docs/sns/kho-bai/render.mjs --f=the-da-long   (xem 1 thẻ: print/sns-tip.html?f=the-da-long&id=dl-ja-1); kiểm tràn: thêm --check
   Giá chỉ lấy từ assets/js/menu-data.js (B1 facial, B2 special, C1 light, opening). Ảnh: Pexels trong assets/img/menu (CREDITS.md), luôn có nhãn イメージ.
   KHÔNG dùng ảnh trước/sau (thư mục Drive 5/12) – xem KE-HOACH.md mục 2.
   Từ ngữ: không 治療・改善・治す・ニキビ跡が消える・美白・小顔・マッサージ・永久・効果; facial chỉ "整える・うるおいを与える"; 脱毛 dùng được (giám đốc 3/12) nhưng không hứa "không mọc lại". */
const FN = "当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。";
const HN = "医療行為ではなく、ムダ毛を目立ちにくくする美容ケアです。仕上がりには個人差があります。";
const FN_VI = "Yume là salon thư giãn và làm đẹp, không thực hiện hoạt động y tế.";
const FN_EN = "We are a relaxation and beauty salon and do not provide medical treatment.";
const PHV = { ph: "250px", h1: "54px" };                       // thẻ có ảnh
const ROWV = { ...PHV, rf: "27px", rp: "36px" };               // thẻ bảng giá

window.KHO_THE = {
  /* ===== Tiếng Nhật (IG + FB 竹ノ塚 + X + Google) ===== */
  "dl-ja-1": { photos: ["facial-glow"], vars: { ...PHV, ph: "200px", ib: "27px", is: "20px", h1: "50px", ig: "10px" }, kicker: "FREE SKIN CHECK",
    title: "肌の状態を、<br><em>画面で一緒に</em>", items: [
      ["拡大スコープでお肌を画面に映します", "毛穴・乾燥・肌荒れなど"],
      ["気になるところを一緒に確認", "スタッフがひとつずつご説明します"],
      ["お手入れ方法とメニューをご提案", "その日に決めなくて大丈夫。チェックだけでもどうぞ"]],
    cta: "肌チェック＆カウンセリング 20分 無料", note: FN },

  "dl-ja-2": { kicker: "WINTER SKIN TIPS", vars: { ib: "33px", is: "24px", h1: "58px" },
    title: "ニキビが気になる冬に、<br><em>やめたい3つのこと</em>", items: [
      ["熱いお湯でゴシゴシ洗う", "ぬるま湯で、泡をのせるように洗うのがおすすめです"],
      ["乾燥しているのに保湿を省く", "皮脂が気になる肌でも、冬は保湿をていねいに"],
      ["指でさわる・つぶす", "マスクの中でつい触りがち。気づいたら手をおひざへ"]],
    note: "赤み・痛みが続くときは皮膚科へご相談ください。\n毛穴クレンジングコース 60分 ¥8,800〜（税込）\n" + FN },

  "dl-ja-3": { photos: ["hair-underarm", "hair-face"], vars: { ...ROWV, ph: "215px", h1: "50px" }, kicker: "LIGHT HAIR CARE",
    title: "光脱毛は<br><em>両ワキ ¥1,650〜</em>", rows: [
      ["両ワキ", "15分", "¥1,650"], ["顔1か所", "鼻下・あごなど", "¥2,200"], ["両ワキ＋Vライン", "25分", "¥3,300"],
      ["顔全体", "30分", "¥4,400"], ["VIO 初回限定", "ご新規様1回", "¥4,950"]],
    note: "税込・女性のお客様のみ。" + HN },

  "dl-ja-4": { kicker: "WHY WINTER", vars: { ib: "32px", is: "23px", h1: "58px" },
    title: "ムダ毛ケアを<br><em>冬に始める</em>人が多い理由", items: [
      ["日焼けしにくい季節", "日焼け直後は施術をお休みするため、冬は予定を組みやすいです"],
      ["夏までに回数を重ねやすい", "6回コースは6回を5回分の料金（12か月有効）"],
      ["準備は前日のシェービングだけ", "背中・うなじは無料でお手伝いします"]],
    note: "女性のお客様のみ。" + HN },

  "dl-ja-5": { photos: ["facial-mask"], vars: ROWV, kicker: "AFTER WORK FACIAL",
    title: "お仕事帰りに、<br><em>40分のフェイシャル</em>", rows: [
      ["ベーシック保湿", "40分", "¥5,500〜"], ["うるおいマスク", "60分", "¥7,700〜"],
      ["毛穴クレンジング", "60分", "¥8,800〜"], ["プレミアム", "90分", "¥11,000〜"]],
    note: "税込・基本コースの料金。最終受付 20:30。\n" + FN },

  "dl-ja-6": { kicker: "Q&A", vars: { h1: "56px" },
    title: "光脱毛、<br><em>よくいただくご質問</em>", qa: [
      ["痛みはありますか？", "感じ方には個人差があります。お声を確認しながら強さを調整します。"],
      ["何回くらい通えばいいですか？", "毛の量や部位で変わるため、初回にご相談ください。6回・12回コースもあります。"],
      ["男性も受けられますか？", "ムダ毛ケアは現在、女性のお客様のみです。"]],
    note: HN },

  "dl-ja-7": { kicker: "QUESTION", vars: { oh: "250px" },
    title: "いま、いちばん<br><em>気になるのはどれ？</em>", lead: "コメントで番号を教えてください。\n多かったテーマから、お手入れのコツを投稿します。",
    opts: [{ n: "1", text: "乾燥" }, { n: "2", text: "毛穴" }, { n: "3", text: "ニキビ\n肌荒れ" }, { n: "4", text: "ムダ毛" }],
    note: "ご来店時のスコープ肌チェック（20分）は無料です。" },

  /* ===== Tiếng Việt (FB YUME SPA) ===== */
  "dl-vi-1": { lang: "vi", photos: ["facial-glow"], vars: { ...PHV, ph: "200px", h1: "50px", ib: "27px", is: "21px", ig: "10px" }, kicker: "SOI DA MIỄN PHÍ",
    title: "Soi da trên màn hình,<br><em>xem cùng nhân viên</em>", items: [
      ["Kính phóng đại chiếu da lên màn hình", "Lỗ chân lông, chỗ khô, chỗ mụn mà soi gương khó thấy"],
      ["Nhân viên giải thích từng chỗ", "Hỏi bằng tiếng Việt thoải mái"],
      ["Gợi ý cách chăm sóc hợp da", "Không cần quyết trong ngày, soi rồi về cũng được"]],
    cta: "Soi da + tư vấn 20 phút: miễn phí", note: FN_VI },

  "dl-vi-3": { lang: "vi", photos: ["hair-underarm", "hair-face"], vars: ROWV, kicker: "TRIỆT LÔNG BẰNG ÁNH SÁNG",
    title: "Triệt lông<br><em>chỉ từ ¥1,650</em>", rows: [
      ["Hai nách", "15 phút", "¥1,650"], ["Mặt 1 vùng", "mép, cằm…", "¥2,200"], ["Nách + viền bikini", "25 phút", "¥3,300"],
      ["Toàn mặt", "30 phút", "¥4,400"], ["VIO giá lần đầu", "khách mới", "¥4,950"]],
    note: "Đã gồm thuế. Chỉ nhận khách nữ. Không phải hoạt động y tế; kết quả mỗi người một khác." },

  "dl-vi-5": { lang: "vi", photos: ["facial-mask"], vars: ROWV, kicker: "CHĂM SÓC DA MẶT",
    title: "Tan ca ghé làm da,<br><em>40 phút là xong</em>", rows: [
      ["Dưỡng ẩm cơ bản", "40 phút", "¥5,500〜"], ["Mặt nạ dưỡng ẩm", "60 phút", "¥7,700〜"],
      ["Làm sạch lỗ chân lông", "60 phút", "¥8,800〜"], ["Facial cao cấp", "90 phút", "¥11,000〜"]],
    note: "Giá gói cơ bản, đã gồm thuế. Nhận khách cuối 20:30.\n" + FN_VI },

  "dl-vi-6": { lang: "vi", kicker: "HỎI ĐÁP", vars: { h1: "52px" },
    title: "Triệt lông ở Yume:<br><em>mấy câu hay được hỏi</em>", qa: [
      ["Có đau không?", "Mỗi người cảm nhận khác nhau. Nhân viên vừa làm vừa hỏi, chỉnh mức máy theo bạn."],
      ["Phải đi mấy lần?", "Tùy vùng và lượng lông, buổi đầu tư vấn rồi tính. Có gói 6 lần và 12 lần."],
      ["Nam làm được không?", "Triệt lông hiện chỉ nhận khách nữ."]],
    note: "Không phải hoạt động y tế; kết quả mỗi người một khác." },

  /* ===== English (FB Tokyo) ===== */
  "dl-en-1": { lang: "en", photos: ["facial-glow"], vars: { ...PHV, ph: "200px", ib: "27px", is: "21px", ig: "10px" }, kicker: "FREE SKIN CHECK",
    title: "See your skin<br><em>on screen, with us</em>", items: [
      ["A magnifying scope shows your skin on screen", "Pores, dry patches, breakouts a mirror hides"],
      ["We go through it together", "English via a translation tool"],
      ["Care tips and menu suggestions", "No need to decide on the day"]],
    cta: "Skin check & counselling, 20 min: free", note: FN_EN },

  "dl-en-3": { lang: "en", photos: ["hair-underarm", "hair-face"], vars: ROWV, kicker: "LIGHT HAIR REMOVAL",
    title: "Hair removal<br><em>from ¥1,650</em>", rows: [
      ["Both underarms", "15 min", "¥1,650"], ["Face, one area", "upper lip, chin…", "¥2,200"], ["Underarms + bikini line", "25 min", "¥3,300"],
      ["Full face", "30 min", "¥4,400"], ["VIO, first visit", "new guests", "¥4,950"]],
    note: "Tax included. Women only for now. Not medical treatment; results vary." },

  "dl-en-5": { lang: "en", photos: ["facial-mask"], vars: ROWV, kicker: "FACIAL CARE",
    title: "After work?<br><em>A 40-minute facial</em>", rows: [
      ["Basic moisturising", "40 min", "¥5,500〜"], ["Hydrating mask", "60 min", "¥7,700〜"],
      ["Pore cleansing", "60 min", "¥8,800〜"], ["Premium facial", "90 min", "¥11,000〜"]],
    note: "Basic course prices, tax included. Last booking 20:30.\n" + FN_EN },

  "dl-en-6": { lang: "en", kicker: "Q&A", vars: { h1: "54px" },
    title: "Hair removal at Yume:<br><em>your questions</em>", qa: [
      ["Does it hurt?", "Everyone feels it differently. We ask you as we go and adjust the setting."],
      ["How many visits?", "It depends on the area and your hair; we plan it at your first visit. 6- and 12-visit courses available."],
      ["Can men book?", "Hair removal is for women only for now."]],
    note: "Not medical treatment; results vary." },

  /* Đợt 2 (18/12/2026, KE-HOACH-2.md): thẻ 'bậc giá' tuần khai trương – soi da miễn phí + giá thấp nhất mỗi mảng. Không ngày tháng trên thẻ để dùng lại. */
  "dl-ja-8": { photos: ["facial-scope"], vars: ROWV, kicker: "FREE SKIN CHECK",
    title: "肌チェックは<br><em>20分・無料</em>", rows: [
      ["スコープ肌チェック", "20分", "無料"], ["ベーシック保湿フェイシャル", "40分", "¥5,500〜"],
      ["毛穴クレンジング", "60分", "¥8,800〜"], ["光脱毛 両ワキ（女性のみ）", "15分", "¥1,650"]],
    note: "税込・基本コースの料金。肌チェックだけのご来店も大歓迎です（お申し込み不要）。\n光脱毛の仕上がりには個人差があります。" + FN },

  "dl-vi-8": { lang: "vi", lq: "Đặt lịch · tư vấn", photos: ["facial-scope"], vars: ROWV, kicker: "SOI DA MIỄN PHÍ",
    title: "Soi da 20 phút,<br><em>miễn phí</em>", rows: [
      ["Soi da + tư vấn", "20 phút", "Miễn phí"], ["Facial dưỡng ẩm cơ bản", "40 phút", "¥5,500〜"],
      ["Làm sạch lỗ chân lông", "60 phút", "¥8,800〜"], ["Triệt lông hai nách (nữ)", "15 phút", "¥1,650"]],
    note: "Giá gói cơ bản, đã gồm thuế. Chỉ soi da, không cần mua dịch vụ cũng được.\nTriệt lông: kết quả mỗi người một khác.\n" + FN_VI },

  "dl-en-8": { lang: "en", photos: ["facial-scope"], vars: ROWV, kicker: "FREE SKIN CHECK",
    title: "Skin check,<br><em>20 min, free</em>", rows: [
      ["Scope skin check", "20 min", "Free"], ["Basic moisturising facial", "40 min", "¥5,500〜"],
      ["Pore cleansing", "60 min", "¥8,800〜"], ["Underarm hair removal (women)", "15 min", "¥1,650"]],
    note: "Basic course prices, tax included. Come just for the check; no purchase needed.\nHair removal results vary.\n" + FN_EN }
};
