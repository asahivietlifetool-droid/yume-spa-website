/* Thẻ ảnh cho kho bài tuần 20–26/12/2026 (docs/sns/kho-bai/tuan-20-26-12.json).
   Dựng bằng print/sns-tip.html?f=the-20-26-12&id=<id>  →  PNG: node docs/sns/kho-bai/render.mjs
   Giá chỉ lấy từ assets/js/menu-data.js. Không icon/emoji. Ảnh chụp chỉ dùng tên ngắn trong PHOTO của sns-tip.html (có giấy phép, tự ghi ※写真はイメージです).
   Trường: lang, page, photos[], kicker, num, title (HTML), lead, body, items[[đậm, phụ]], rows[[tên, phụ, giá]], sw[[màu, tên, phụ, hạng]],
   boxes[[to, nhỏ]], qa[[hỏi, đáp]], opts[{n, photo|color|text, label}], cta, note, src, swipe, deco, start, vars{ph,h1,bd,rf,rp,ib,is,ig,oh}. */
const BROWN = "#7A4B35", RED = "#9B1B30", GOLD = "linear-gradient(135deg,#B8862B,#F3D78A 50%,#B8862B)", GREEN = "#3E5A43", ORANGE = "#C8692F";
const XRED = "#A3192B", PEARL = "radial-gradient(circle at 35% 30%,#FFFFFF,#F1E9DE 55%,#DCCDB9)", YUZU = "radial-gradient(circle at 35% 30%,#F8DC6A,#E8B923 60%,#C9961A)";
const SOFTGOLD = "radial-gradient(circle at 35% 30%,#FBEFD0,#E6C36A 60%,#B98A2E)";
const FACIAL_NOTE = "当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。";
const DATSUMO_LINE = "ムダ毛ケアのメニュー・料金は、LINEでお気軽にお問い合わせください。";
const SRC_MINIMO = "出典：minimo room「2026年秋冬《トレンドネイル総特集》最新の人気デザインをネイリスト100名に聞きました！」（2026年9月8日公開）";

window.KHO_THE = {
  /* ===== 20/12 (日) ===== */
  "ig-1220-a-1": { page: "1/4", photos: ["clear"], vars: { ph: "470px" }, kicker: "YEAR-END NAIL CARE", title: "大掃除の前に<br><em>指先ガード</em>", lead: "ジェルネイルと指先を守る\n3つの習慣", swipe: true },
  "ig-1220-a-2": { page: "2/4", num: "01", vars: { bd: "34px" }, deco: SOFTGOLD, kicker: "POINT 1", title: "洗剤を使うときは<br><em>ゴム手袋</em>", body: "お風呂やキッチンの洗剤、続く水仕事。\nこの時期の指先は、とても乾きやすくなります。\n\n手袋の下に薄手の綿手袋を重ねると、\n蒸れにくくて快適です。" },
  "ig-1220-a-3": { page: "3/4", num: "02", vars: { bd: "34px" }, deco: SOFTGOLD, kicker: "POINT 2", title: "爪を<br><em>道具にしない</em>", body: "シールはがし、段ボールのテープ、缶のプルタブ。\nつい爪先でカリッとやりがちですが、\nジェルの欠けや浮きのきっかけになります。\n\nヘラやスプーンの柄を使いましょう。" },
  "ig-1220-a-4": { page: "4/4", num: "03", vars: { bd: "34px" }, kicker: "POINT 3", title: "終わったら<br><em>保湿まで</em>がセット", body: "手を洗ったらハンドクリーム。\n寝る前は、爪の根元に\nキューティクルオイルを1滴。\nジェルの上から塗っても大丈夫です。", note: "浮きや欠けが気になるときは、自分で剥がさずにご相談ください。" },
  "ig-1220-b": { photos: ["facial-items"], vars: { ph: "380px", h1: "56px", bd: "28px" }, kicker: "FACIAL CARE", title: "フェイシャルの料金、<br><em>先にお伝えします</em>",
    body: "表示価格は、基本コースの税込料金。\nオプションなしでも、その料金でご利用いただけます。\n\nオプションを追加するときは、施術前に\n内容と料金をご説明し、ご同意をいただいてから。",
    note: "ベーシック保湿フェイシャル 40分 ¥5,500〜（税込）\n" + FACIAL_NOTE },
  "ig-1220-c": { kicker: "STAMP CARD", vars: { h1: "56px" }, title: "通うたびに、<em>ちょっとうれしい</em>", body: "ご来店1回につきスタンプ1個。\nカードは店頭でお渡ししています。",
    boxes: [["10", "個目\n500円引き"], ["20", "個目\n500円引き"], ["30", "個目\n1,000円引き"]], dots: 30, note: "割引は次回のお会計で・税込・他の割引との併用はできません。" },

  /* ===== 21/12 (月) ===== */
  "ig-1221-a-1": { page: "1/5", photos: ["gel-one"], vars: { ph: "470px" }, kicker: "NAIL CARE", title: "浮いてきたジェル、<br><em>剥がしちゃダメ</em>な理由", lead: "年末年始の前に知っておきたい\nオフと付け替えの話", swipe: true },
  "ig-1221-a-2": { page: "2/5", num: "01", vars: { bd: "34px" }, deco: SOFTGOLD, kicker: "WHY", title: "爪の表面ごと<br><em>剥がれる</em>ことも", body: "ジェルは爪の表面にしっかり密着しています。\n\n無理に剥がすと、爪の表面まで一緒に剥がれて、\n薄くなってしまうことがあります。\n\n浮いた部分を指でいじるのも、がまんです。" },
  "ig-1221-a-3": { page: "3/5", kicker: "WHAT TO DO", title: "浮いたり欠けたりしたら、<br><em>こうする</em>", vars: { h1: "56px" },
    items: [["爪切りで深く切らない", "引っかかる部分は、やすりで表面をなでる程度に"], ["接着剤でとめない", "あとのオフや付け替えがしにくくなります"], ["早めにサロンへ", "付け替えか、オフのみか、状態を見て一緒に決めます"]] },
  "ig-1221-a-4": { page: "4/5", kicker: "PRICE", title: "Yumeの<em>オフ料金</em>", vars: { rf: "27px", rp: "36px" },
    rows: [["Yumeのハンドジェル", "4週間以内の付け替え", "無料"], ["Yumeのハンドジェル", "4週間を過ぎた付け替え", "¥1,100"], ["ご新規様のソフトジェル", "付け替え", "無料"], ["他店のソフトジェル", "付け替え", "¥1,650"], ["オフのみ", "Yumeのソフトジェル", "¥2,750"], ["オフのみ", "他店のソフトジェル", "¥3,850"]],
    note: "税込。付け替え＝オフのあとに新しくジェルをする場合です。\nチップ・ハードジェル・スカルプなどのオフは別料金です。" },
  "ig-1221-a-5": { page: "5/5", kicker: "BOOKING", title: "年末年始の前に、<br><em>付け替えの予約</em>を", body: "他店のジェルが付いている方は、\nLINEでひとことお知らせください。\nオフの時間も見込んでご案内します。\n\n欠けや亀裂には、オプションの亀裂補修\n（1本 ¥550・税込）もあります。", deco: SOFTGOLD },
  "ig-1221-b": { kicker: "12.22 冬至", title: "明日は冬至。<br><em>ゆず湯</em>、入りますか？", body: "一年でいちばん昼が短い日。\n\nお風呂上がりは、顔も手も\n乾きやすいタイミング。\nタオルで押さえたら、すぐ保湿を。", note: "ゆず湯は家で派？銭湯派？\nコメントで教えてください。", deco: YUZU },
  "ig-1221-c": { photos: ["french"], vars: { ph: "430px" }, kicker: "FRENCH", title: "年末年始は<br><em>上品フレンチ</em>", body: "指先だけに色をのせる、きちんと感のあるデザイン。", rows: [["フレンチ", "75分", "¥7,150"]], note: "税込。基本の甘皮ケア・爪の形整えを含みます。" },

  /* ===== 22/12 (火) ===== */
  "ig-1222-a-1": { page: "1/4", photos: ["magnet", "premium"], vars: { ph: "460px" }, kicker: "TREND 2026 A/W", title: "ネイリスト100名に聞いた<br><em>今季のトレンド</em>", lead: "デザインとカラーの上位をまとめました", src: SRC_MINIMO, swipe: true },
  "ig-1222-a-2": { page: "2/4", kicker: "DESIGN TOP 3", title: "人気の<em>デザイン</em>",
    items: [["マグネットネイル", "2年連続の1位"], ["チェック・ツイードネイル", "冬の服のような、あたたかみのある柄"], ["ニュアンスネイル", "色のにじみや重なりを楽しむデザイン"]], src: "出典：minimo room 現役ネイリスト100名への独自調査（2026年9月8日公開）" },
  "ig-1222-a-3": { page: "3/4", kicker: "COLOR TOP 5", title: "人気の<em>カラー</em>", body: "ブラウン、レッド、ゴールドが上位に。",
    sw: [[BROWN, "ブラウン", "", "1位"], [RED, "レッド", "", "2位"], [GOLD, "ゴールド", "", "3位"], [GREEN, "グリーン", "", "4位"], [ORANGE, "オレンジ", "", "5位"]],
    note: "※色見本はイメージです。", src: "出典：minimo room 現役ネイリスト100名への独自調査（2026年9月8日公開）" },
  "ig-1222-a-4": { page: "4/4", kicker: "AT YUME", title: "Yumeで<br><em>取り入れるなら</em>", rows: [["マグネット・フラッシュ", "70分", "¥6,050"], ["ワンカラー", "60分", "¥5,500"], ["定額デザイン Trend", "90分", "¥7,700"]],
    note: "税込。ご新規様のオープン記念価格は、WEBのメニューページでご確認ください。" },
  "ig-1222-b": { photos: ["facial"], vars: { ph: "280px", h1: "56px", rf: "27px", rp: "34px" }, kicker: "FACIAL MENU", title: "フェイシャルは<br><em>4つのコース</em>から",
    rows: [["ベーシック保湿フェイシャル", "40分", "¥5,500〜"], ["うるおいマスクコース", "60分", "¥7,700〜"], ["毛穴クレンジングコース", "60分", "¥8,800〜"], ["プレミアムフェイシャル", "90分", "¥11,000〜"]],
    note: "税込・基本コースの料金です。オプションは施術前にご案内し、ご同意をいただいてから。\n" + FACIAL_NOTE },
  "ig-1222-c": { kicker: "Q&A", title: "ムダ毛ケアの<em>Q&amp;A</em>",
    qa: [["メニューや料金は？", "部位やご希望によってご案内が変わるので、LINEでお気軽にお問い合わせください。"],
         ["相談だけでも大丈夫？", "もちろんです。気になる部位を教えていただければ、内容と料金をご案内します。"],
         ["冬に始めるのってどう？", "肌を出す機会が少ない冬は、予定を気にせずゆっくり相談しやすい季節です。"]],
    note: DATSUMO_LINE + "\n" + FACIAL_NOTE },

  /* ===== 23/12 (水) ===== */
  "ig-1223-a": { kicker: "SELF CARE", title: "冬のムダ毛の自己処理、<br><em>3つのこと</em>",
    items: [["乾いた肌にカミソリを当てない", "シェービングフォームやジェルで、すべりをよくしてから"], ["毛の流れに沿って、やさしく", "同じところを何度もなぞらないように"], ["終わったらすぐ保湿", "冬は特に乾きやすいので、クリームやローションで"]],
    note: "毛抜きで抜くのは控えめに。\n" + DATSUMO_LINE },
  "ig-1223-b": { photos: ["magnet", "mirror"], vars: { ph: "520px" }, kicker: "REEL", title: "光がすっと動く<br><em>マグネットの瞬間</em>", rows: [["マグネット・フラッシュ", "70分", "¥6,050"]], note: "税込。光の向きで表情が変わるネイルです。" },
  "ig-1223-c": { kicker: "VOTE", title: "フェイシャル、<br>選ぶなら<em>何分コース</em>？", vars: { oh: "320px" },
    opts: [{ n: "1", text: "40分\nベーシック\n保湿", label: "¥5,500〜" }, { n: "2", text: "60分\nうるおい\nマスク", label: "¥7,700〜" }, { n: "3", text: "90分\nプレミアム", label: "¥11,000〜" }],
    cta: "コメントで番号を教えてください", note: "税込・基本コースの料金です。" },

  /* ===== 24/12 (木) ===== */
  "ig-1224-a": { photos: ["trend"], vars: { ph: "500px" }, kicker: "SET DESIGN", title: "迷ったら<br><em>定額デザイン Trend</em>", rows: [["Trend", "アート4〜6本程度・90分", "¥7,700"]],
    note: "税込。韓国ネイル・季節限定のサンプルからお選びいただけます。\nカラー変更は無料、規定外のパーツは別料金です。" },
  "ig-1224-b": { kicker: "12.24", title: "イブの竹ノ塚と<br><em>光の祭典</em>", body: "竹ノ塚駅東口から、けやき大通りを通って\n元渕江公園へ続くイルミネーション。\n元渕江公園の光の祭典2026は、明日25日まで。\n\n写真を撮るなら、指先もきらっと。",
    rows: [["ラメグラデーション", "60分", "¥5,500"], ["マグネット・フラッシュ", "70分", "¥6,050"]], note: "税込。" },
  "ig-1224-c-1": { page: "1/3", photos: ["one", "glitter"], vars: { ph: "460px" }, kicker: "BEFORE YOUR VISIT", title: "初めてのネイルサロン、<br><em>前日にすること</em>", lead: "知っておくと、当日がもっとスムーズ", swipe: true },
  "ig-1224-c-2": { page: "2/3", kicker: "POINT", title: "前日にやっておく<em>4つのこと</em>", vars: { ib: "32px", is: "24px", ig: "18px" },
    items: [["爪は短く切らずにそのままで", "長さと形は、サロンで整えます"], ["直前のハンドクリームは控えめに", "油分が残っていると、ジェルがなじみにくいことがあります。保湿はお帰りのあとにたっぷりと"],
            ["なりたいイメージをスマホに", "写真があると、色やデザインの相談がスムーズ。LINEで先に送っていただいてもOKです"], ["他店のジェルは、ひとこと", "付いている方はLINEでお知らせください。オフの時間も見込んでご案内します"]] },
  "ig-1224-c-3": { page: "3/3", kicker: "ON THE DAY", title: "当日は<br><em>ご予約の5分前</em>に", body: "竹ノ塚駅東口から徒歩1分。\nお仕事帰りの方も、最終受付は20:30です。\n\nわからないことは、その場で\nなんでも聞いてくださいね。", deco: SOFTGOLD },

  /* ===== 25/12 (金) ===== */
  "ig-1225-a": { photos: ["one", "magnet", "simple"], vars: { ph: "220px", h1: "56px", rf: "26px", rp: "34px" }, kicker: "OPENING OFFER", title: "ご新規様の<em>初回限定価格</em>",
    rows: [["ワンカラー・ラメグラ", "", "¥4,500"], ["マグネット・フラッシュ", "", "¥4,980"], ["定額 Simple", "", "¥5,500"], ["定額 Trend", "", "¥6,600"], ["長さ出し10本＋ワンカラー", "", "¥9,900"], ["フットワンカラー", "LINEでご予約", "¥5,500"]],
    note: "税込・ご新規様のみ・お一人様1回限り・オープン記念期間中。\n先着50名様の500円引きは定員になり次第終了。最新の状況はWEBでご確認ください。" },
  "ig-1225-b": { photos: ["nail2", "one"], vars: { ph: "420px" }, kicker: "REEL", title: "ワンカラーが<br><em>できるまでの60分</em>", body: "甘皮ケア、形を整える、ベース、カラー、トップ。\nひとつずつ固めながら重ねていきます。", rows: [["ワンカラー", "60分", "¥5,500"]], note: "税込。基本の甘皮ケア・爪の形整えを含みます。" },
  "ig-1225-c": { kicker: "12.25", title: "メリークリスマス。<br>来年<em>はじめたいこと</em>は？", body: "ツリーが片付いて、門松が出てくる。\n日本の年末の切り替えは、あっという間。\n\n「来年こそ」のリストに、\nムダ毛ケアは入っていますか？", note: DATSUMO_LINE },

  /* ===== 26/12 (土) ===== */
  "ig-1226-a-1": { page: "1/4", photos: ["premium", "french"], vars: { ph: "460px" }, kicker: "1.11 二十歳の集い", title: "成人式ネイル、<br><em>いつ予約する？</em>", lead: "足立区の「二十歳の集い」は\n2027年1月11日（月・祝）", swipe: true },
  "ig-1226-a-2": { page: "2/4", kicker: "ADACHI 2027", title: "足立区<br><em>「二十歳の集い」</em>", vars: { rp: "34px" },
    rows: [["日にち", "", "1月11日（月・祝）"], ["時間", "", "11:00〜12:30"], ["会場", "", "東京武道館（綾瀬）"]], note: "受付は10:00から。区外にお住まいの方も参加できます。",
    src: "出典：足立区ホームページ「令和９年足立区『二十歳の集い（成人式）』を開催します」。最新の情報は区のホームページでご確認ください。" },
  "ig-1226-a-3": { page: "3/4", kicker: "POINT", title: "ネイル準備の<br><em>3つのポイント</em>",
    items: [["振袖の色が決まったら、写真をLINEで", "色合わせを一緒に考えます"], ["年末年始をはさむので、早めの予約を", "直前の週末は、ご希望が集中しやすい時期です"], ["前撮りがある方は、その日にちも", "前撮りと当日、どちらに合わせるか一緒に決めましょう"]] },
  "ig-1226-a-4": { page: "4/4", kicker: "MENU", title: "成人式に<br><em>おすすめのメニュー</em>", rows: [["定額デザイン Premium", "アート6〜10本程度・120分", "¥9,900"], ["定額デザイン Trend", "アート4〜6本程度・90分", "¥7,700"], ["マグネット・フラッシュ", "70分", "¥6,050"]],
    note: "税込。デザインは店頭のサンプルからお選びいただけます。" },
  "ig-1226-b": { kicker: "FACIAL", title: "年末年始の前に<br><em>うるおいの時間</em>", body: "忘年会、帰省、お正月の集まり。\n予定が続く前に、\nゆっくりお肌のお手入れを。",
    rows: [["うるおいマスクコース", "60分", "¥7,700〜"], ["プレミアムフェイシャル", "90分", "¥11,000〜"]], note: "税込・基本コースの料金です。オプションは施術前にご案内し、ご同意をいただいてから。\n" + FACIAL_NOTE },
  "ig-1226-c": { kicker: "A or B", title: "ネイルの付け替え、<br><em>どっち派？</em>", vars: { oh: "360px" },
    opts: [{ n: "A", text: "年内に替えて\nきれいな指先で\n新年を迎える派" }, { n: "B", text: "年明けに替えて\n新しい気分で\nスタートする派" }], cta: "コメントで A か B を教えてください", note: "年内のご予約は、WEB予約で空き状況をご確認いただけます。" },

  /* ===== Facebook YUME SPA (VI) 21:00 ===== */
  "vi-1220": { lang: "vi", kicker: "MẸO NHỎ", title: "4 mẹo cho<br><em>móng gel mùa đông</em>",
    items: [["Đeo găng tay cao su", "khi rửa bát, lau dọn có dùng nước tẩy rửa"], ["Không dùng móng làm dụng cụ", "cạy nắp lon, bóc băng dính, bóc nhãn dán"], ["Dưỡng ẩm mỗi ngày", "kem dưỡng tay sau khi rửa, dầu dưỡng chân móng trước khi ngủ"], ["Gel hở thì đừng tự bóc", "dễ kéo theo lớp mặt móng; hãy ghé tiệm để tháo"]] },
  "vi-1221": { lang: "vi", kicker: "CUỐI NĂM Ở NHẬT", title: "Năm mới này<br><em>ở Nhật hay về quê?</em>", body: "忘年会, 大掃除, tăng ca...\nNgồi phòng máy sưởi cả ngày,\nra đường lại gió lạnh.\n\nComment cho Yume biết nha.",
    rows: [["Facial dưỡng ẩm cơ bản", "40 phút", "từ ¥5,500"]], note: "Giá gói cơ bản, đã gồm thuế.\nYume là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.", deco: SOFTGOLD },
  "vi-1222": { lang: "vi", kicker: "XU HƯỚNG", title: "Nail thu đông 2026,<br><em>thợ Nhật chọn gì?</em>", vars: { bd: "28px" }, body: "Mẫu được chọn nhiều nhất: mắt mèo (マグネット),\nđứng đầu 2 năm liền.\nMàu được chọn nhiều nhất:",
    sw: [[BROWN, "Nâu", "", "1"], [RED, "Đỏ", "", "2"], [GOLD, "Vàng gold", "", "3"], [GREEN, "Xanh lá", "", "4"], [ORANGE, "Cam", "", "5"]],
    note: "Màu trên ảnh chỉ để minh họa.", src: "Nguồn: minimo room, khảo sát 100 thợ nail đang làm nghề ở Nhật (đăng 8/9/2026)" },
  "vi-1223": { lang: "vi", photos: ["facial"], vars: { ph: "280px", h1: "54px", rf: "26px", rp: "32px" }, kicker: "CHĂM SÓC DA MẶT", title: "Facial ở Yume,<br><em>giá ghi rõ từ đầu</em>",
    rows: [["Facial dưỡng ẩm cơ bản", "40 phút", "từ ¥5,500"], ["Facial mặt nạ dưỡng ẩm", "60 phút", "từ ¥7,700"], ["Facial làm sạch lỗ chân lông", "60 phút", "từ ¥8,800"], ["Facial cao cấp", "90 phút", "từ ¥11,000"]],
    note: "Giá gói cơ bản, đã gồm thuế. Thêm tùy chọn: báo nội dung và phụ phí trước, bạn đồng ý mới làm.\nYume là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế." },
  "vi-1224": { lang: "vi", kicker: "HỎI ĐÁP", title: "Hỏi đáp <em>chăm sóc lông</em>",
    qa: [["Giá và menu thế nào?", "Tùy vùng và mong muốn của bạn. Nhắn LINE, Yume báo nội dung và giá cụ thể."],
         ["Chỉ hỏi thôi có được không?", "Được chứ. Cho Yume biết vùng bạn quan tâm và ngày giờ tiện cho bạn."],
         ["Mùa đông có nên bắt đầu không?", "Mùa đông ít mặc đồ hở, thong thả tìm hiểu và trao đổi trước là vừa đẹp."]],
    note: "Chăm sóc lông (ムダ毛ケア): hỏi menu và giá qua LINE @534zwthb.\nYume là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế." },
  "vi-1225": { lang: "vi", photos: ["one", "magnet", "simple"], vars: { ph: "220px", h1: "54px", rf: "26px", rp: "34px" }, kicker: "ƯU ĐÃI KHAI TRƯƠNG", title: "Giá cho <em>khách lần đầu</em>",
    rows: [["Gel một màu · ombre nhũ", "", "¥4,500"], ["Mắt mèo · flash", "", "¥4,980"], ["Mẫu cố định Simple", "", "¥5,500"], ["Mẫu cố định Trend", "", "¥6,600"], ["Nối 10 móng + gel một màu", "", "¥9,900"], ["Gel chân một màu", "đặt qua LINE", "¥5,500"]],
    note: "Đã gồm thuế · chỉ khách mới · mỗi người 1 lần · trong thời gian khai trương.\nSuất giảm thêm ¥500 cho 50 khách đầu hết khi đủ người, xem tình trạng mới nhất trên web." },
  "vi-1226": { lang: "vi", kicker: "LẦN ĐẦU LÀM NAIL Ở NHẬT", title: "Chuẩn bị gì<br><em>trước khi đến tiệm?</em>", vars: { ib: "28px", is: "22px", ig: "12px" },
    items: [["Đừng cắt móng quá ngắn", "tiệm sẽ tạo dáng giúp bạn"], ["Hạn chế thoa kem dưỡng tay ngay trước khi đến", "dầu còn trên móng có thể làm gel khó bám"], ["Lưu sẵn ảnh mẫu bạn thích", "hoặc gửi trước cho Yume qua LINE"], ["Đang có gel của tiệm khác?", "nhắn trước để Yume tính thời gian tháo"], ["Đến trước giờ hẹn khoảng 5 phút", ""]] },

  /* ===== Facebook Tokyo (EN) 19:00 ===== */
  "en-1220": { lang: "en", kicker: "YEAR-END CLEANING", title: "Big clean season?<br><em>Protect your nails</em>",
    items: [["Wear rubber gloves", "whenever you use detergent"], ["Don't use your nails as tools", "no peeling stickers, opening cans or taping boxes"], ["Moisturise", "hand cream after washing, cuticle oil before bed"], ["Lifting gel? Don't peel it", "it can take the top layer of your nail with it"]] },
  "en-1221": { lang: "en", photos: ["facial"], vars: { ph: "280px", h1: "56px", rf: "27px", rp: "34px" }, kicker: "FACIAL CARE", title: "Facial prices,<br><em>no surprises</em>",
    rows: [["Basic moisturising facial", "40 min", "from ¥5,500"], ["Hydrating mask course", "60 min", "from ¥7,700"], ["Pore cleansing course", "60 min", "from ¥8,800"], ["Premium facial", "90 min", "from ¥11,000"]],
    note: "Basic course prices, tax incl. Add-ons are explained and priced before we start, and only if you agree.\nWe are a relaxation and beauty salon. We do not provide medical treatment." },
  "en-1222": { lang: "en", kicker: "TRENDING IN JAPAN", title: "What nail artists<br><em>love this winter</em>", vars: { bd: "28px" }, body: "Top design: magnet (cat-eye) nails,\nnumber one for the second year in a row.\nTop colours:",
    sw: [[BROWN, "Brown", "", "1"], [RED, "Red", "", "2"], [GOLD, "Gold", "", "3"], [GREEN, "Green", "", "4"], [ORANGE, "Orange", "", "5"]],
    note: "Colour swatches are for illustration.", src: "Source: minimo room survey of 100 working nail artists in Japan (published 8 Sep 2026)" },
  "en-1223": { lang: "en", kicker: "NOCHE BUENA NAILS", title: "Which one<br><em>would you pick?</em>", vars: { oh: "380px" },
    opts: [{ n: "1", color: XRED, label: "Classic red" }, { n: "2", color: GOLD, label: "Gold glitter" }, { n: "3", color: PEARL, label: "Pearl white" }], cta: "Comment your number", note: "Colour swatches are for illustration." },
  "en-1224": { lang: "en", kicker: "24 DEC", title: "Christmas Eve<br><em>in Japan</em>", body: "Not a public holiday.\nFried chicken and strawberry shortcake.\nNew Year is the big family holiday.\n\nHow are you spending tonight?",
    rows: [["Basic moisturising facial", "40 min", "from ¥5,500"]], note: "Basic course price, tax incl. Last booking 20:30.\nWe are a relaxation and beauty salon. We do not provide medical treatment." },
  "en-1225": { lang: "en", photos: ["one", "magnet", "simple"], vars: { ph: "170px", h1: "56px", rf: "26px", rp: "34px" }, kicker: "OPENING OFFER", title: "<em>First visit</em> prices",
    rows: [["One colour · glitter gradient", "", "¥4,500"], ["Magnet · flash", "", "¥4,980"], ["Set design Simple", "", "¥5,500"], ["Set design Trend", "", "¥6,600"], ["10 extensions + one colour", "", "¥9,900"], ["Foot, one colour", "book via LINE", "¥5,500"]],
    note: "Tax incl. · new guests only · once per person · during our opening period.\nThe extra ¥500 off for our first 50 guests ends once all places are taken. Check our website for the latest." },
  "en-1226": { lang: "en", kicker: "WINTER SELF-CARE", title: "Shaving less<br><em>in winter?</em>",
    items: [["Never shave dry skin", "use shaving foam or gel"], ["Go with the hair growth", "and don't go over the same spot again and again"], ["Moisturise right after", "winter air is dry"]],
    note: "Go easy on tweezers.\nAsk us about body hair care (ムダ毛ケア) on LINE for the menu and prices.\nWe are a relaxation and beauty salon. We do not provide medical treatment." }
};
