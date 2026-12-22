// "1 lần là xong mà, cần gì làm nhiều lần?" – câu trả lời ngắn theo hai trang giải thích trên website (guide/face/, guide/hair/).
// Giám đốc 23/12/2026: "Bổ sung thông tin cho line nữa nha". Chữ rút từ src/guide/face.mjs, hair.mjs của repo web: sửa bên đó thì sửa ở đây.
// Trả lời đủ ngay trong chat; trang web chỉ là nút khách tự bấm (YUME-LINE-UX-01). Không ghi giá (giá gói: nút 回数コース).
import { hasAny } from "./text.js";

const url = (slug) => ({
  ja: `https://yumebeautyspa.com/guide/${slug}/`,
  vi: `https://yumebeautyspa.com/vi/guide/${slug}/`,
  en: `https://yumebeautyspa.com/en/guide/${slug}/`,
  tl: `https://yumebeautyspa.com/en/guide/${slug}/`,
});
export const GUIDE_URL = { face: url("face"), hair: url("hair") };

// ---------- Nhận câu hỏi ----------
// Hỏi số lần / có mọc lại không / cách bao lâu làm một lần. So trên câu gốc (raw) và câu bỏ dấu (flat).
const ONCE = [
  /[1一]回(だけ)?(で|では|じゃ)も?\s*(終|おわ|変|かわ|効果|きれい|キレイ|綺麗|なくな|無くな|消え|済|すむ|大丈夫|いい|良い|十分|足り|ok|満足|完了|抜け|つるつる|ツルツル|実感)/,
  /[1一]回(だけ|のみ|きり)/,
  /[2-9][0-9]?回(で|受ければ|通えば|やれば)(終|おわ|なくな|十分|足り|完了|きれい|つるつる|ツルツル)/,
  /何回(くらい|ぐらい|ほど)?(で(?!も)|通|受け|行け|必要|やれば|すれば|かか|続け|から)/,
  /何度も?(通|受け|行)/,
  /(通う|受ける|続ける|来る)(頻度|間隔|ペース|回数|必要)/,
  /(どのくらい|どれくらい|どれぐらい|どのぐらい)の?(頻度|間隔|ペース)/,
  /(何週間|何日|何か月|何ヶ月|何カ月|何ヵ月)(おき|ごと|に1回|に一回|あけ|空け)/, /月に何回/, /毎月(通|行|来|受け)/,
  /(また|もう|二度と|ずっと).{0,4}(生え|はえ)/, /生えてき(ます|ませ|たり)|生えなくな/,
  / (1|mot) lan (la |thoi |co |thi )*(xong|du|het|dep|duoc|khoi|sach|hieu qua|on|thay)/, / (chi )?(lam|triet|di) (1|mot) lan (thoi|duoc|co|thi|la)/,
  / (may|bao nhieu|nhieu) (lan|buoi) /, / (cach|gian) (nhau )?(bao lau|may (tuan|thang|ngay))/, / bao lau (thi )?(lam|den|toi|di|quay lai) (lai )?(1|mot|lan)/,
  / (co |se |bi )?moc lai/, /hết hẳn/,
  /how many (visits?|sessions?|times|appointments?|facials?|treatments?)/, /how often/,
  /(one|1|single) (visit|session|time|facial) (is |be |really )?(enough|ok|okay|fine)/, /(is|will|would) (just |only )?(one|once|1|a single)( visit| session| time| facial)? (be )?(enough|do|ok|okay)/,
  /(after|in|with) (just |only )?(one|1|a single) (visit|session|facial)/, /(just|only) once/, /(grow|grows|growing|come|comes|coming) back/,
  /ilang (beses|session|sessions|bisita|balik)/, /(isang|1) (beses|session|bisita)/, /gaano kadalas/, / (tutubo|tumutubo) /,
];
// Chuẩn bị trước khi đến, kiêng gì, chăm ở nhà.
const TIPS = [
  /剃(って|っと|らず|らない|る必要|った方|ったほう|るの|り方|り残)/, /そって(い|お|き)/, /シェービング(は|して|が|しな|必要|した)/,
  /(前日|当日|来る前|行く前|受ける前|来店前|施術前).{0,12}(準備|注意|すること|しておく|気をつけ|気を付け|だめ|ダメ|メイク|化粧|必要|剃)/,
  /(メイク|化粧|すっぴん|ノーメイク|ファンデ).{0,8}(行っ|来て|まま|して|でき|落と|いい|必要)/,
  /(施術|お手入れ|フェイシャル|脱毛|ケア)(の)?(後|あと)(の|は|に|、|すぐ)/, /(受けた|終わった)(後|あと)/, /アフターケア|ホームケア|家でのお手入れ/,
  / cao (long )?(truoc|o nha|san)/, /(cần|phải|nên) cạo/, / (can|phai|nen) cao (long|truoc|san)/, / cao long (khong|chua|truoc)/, / (can |phai )?chuan bi (gi|truoc|nhung)/, / (luu y|kieng|tranh) (gi|nhung)/,
  / truoc khi (den|toi|lam|di|triet)/, / sau khi (lam|triet|cham soc)/, / (trang diem|make up|makeup|tay trang)/, / cham (soc )?(da )?(o|tai) nha/,
  /(shave|shaving) (before|first|at home|beforehand|the day)/, /(should|need to|have to|do|must) i shave/, / prepare /, /before (my|the|a)( [a-z]+){0,3} (visit|appointment|facial|session)/, /before i come/,
  /after (my|the|a)( [a-z]+){0,3} (visit|facial|session|appointment)/, / aftercare /, /(wear|wearing|with|put on|remove) (my )?(make up|makeup)/,
  / (mag )?ahit /, /bago (ako )?(pumunta|magpa)/, /pagkatapos ng/, / paghahanda /, / (naka )?(make up|makeup) /,
];
const hit = (a, list) => list.some((re) => re.test(a.raw) || re.test(a.flat));
export const asksOnce = (a) => hit(a, ONCE);
export const asksTips = (a) => hit(a, TIPS);

// Có hỏi tiền thì trả bảng giá như cũ ("1回いくら", "làm mặt 1 lần bao nhiêu tiền"); "bao nhiêu lần" không phải hỏi tiền.
const MONEY = ["いくら", "料金", "値段", "価格", "費用", "金額", "円", "how much", "price", "prices", "cost", "costs", "fee", "gia", "magkano", "presyo", "halaga"];
export const asksMoney = (a) => !!hasAny(a, MONEY) || / bao nhieu (?!lan |buoi )/.test(a.flat);

// Nỗi lo về da khách hay gõ mà không nói "da mặt" (so chữ có dấu: "nám" ≠ "năm" ≠ "nam giới").
const FACE_WORDS = [/シミ|しみ|そばかす|くすみ|しわ|シワ|毛穴|小じわ|メイク|化粧|ファンデ|すっぴん/, /nám|(làm|chăm sóc) (da )?mặt|\blam (da )?mat\b|tàn nhang|nếp nhăn|lỗ chân lông|xỉn màu|trang điểm|tẩy trang/, /melasma|freckles?|dark spots?|wrinkles?|make-?\s?up/, /pekas|kulubot/];
const HAIR_WORDS = [/剃|シェービング|生え|はえて|ひげ|ヒゲ|髭/, /(?<!chân )lông|cạo|\bcao long\b|\bmoc lai\b|\brau\b/, /shav(e|ing)|grow(s|ing)? back|beard/, /ahit|tutubo|tumutubo|balbas/];
export const faceWord = (a) => FACE_WORDS.some((re) => re.test(a.raw));
export const hairWord = (a) => HAIR_WORDS.some((re) => re.test(a.raw) || re.test(a.flat));

// ---------- Câu trả lời ----------
export const ONCE_TEXT = {
  face: {
    ja: "フェイシャルは、1回だけでも受けられます。\n・1回でできること：汚れや余分な皮脂を落とし、うるおいを足すこと。角質ケアや毛穴ケアが入るかどうかは、コースによります\n・ずっとは続かない理由：肌の表面は少しずつ入れかわり、皮脂も毎日出ます\n・続けたい方は、月1回が目安です。5回コース（6か月有効）もありますが、1か月ほど肌を見てから決めて大丈夫です\nシミ・しわ・ニキビ跡を消すものではありません。感じ方には個人差があります。",
    vi: "Làm mặt 1 lần cũng được, không bắt buộc mua gói.\n- 1 lần làm được gì: làm sạch bụi bẩn, dầu thừa và thêm độ ẩm. Có chăm lớp sừng hay lỗ chân lông không là tùy gói\n- Vì sao không giữ mãi: lớp da ngoài cùng thay dần, dầu thì ngày nào cũng tiết ra\n- Muốn làm đều thì khoảng mỗi tháng 1 lần. Có gói 5 lần dùng trong 6 tháng, nhưng bạn cứ xem da khoảng 1 tháng rồi hãy quyết định\nLàm mặt không xóa được nám, nếp nhăn hay vết mụn. Cảm nhận mỗi người một khác.",
    en: "One facial on its own is absolutely fine.\n- What one visit does: cleanses away dirt and excess oil, and adds moisture. Whether exfoliating or pore care is included depends on the facial you choose\n- Why it doesn't last for good: the surface of your skin renews little by little, and oil is made every day\n- If you'd like to keep going, about once a month is a good guide. There is a 5-visit course (valid 6 months), but you can watch your skin for a month before deciding\nA facial does not remove spots, wrinkles or acne marks, and it feels different for everyone.",
    tl: "Puwede po ang isang facial lang; hindi kailangang kumuha ng course.\n- Ang nagagawa ng isang bisita: nililinis ang dumi at sobrang oil, at nadaragdagan ang moisture. Depende sa facial kung may kasamang exfoliating care o pore care\n- Bakit hindi ito nananatili: unti-unting napapalitan ang ibabaw ng balat, at araw-araw may oil\n- Kung gusto po ninyong ituloy, mga isang beses sa isang buwan ang gabay. May 5-visit course (valid nang 6 na buwan), pero puwede munang obserbahan ang balat nang isang buwan bago magpasya\nHindi po natatanggal ng facial ang dark spots, wrinkles o marka ng tagihawat. Iba-iba ang pakiramdam ng bawat tao.",
  },
  hair: {
    ja: "1回だけでも受けられますが、1回で終わるお手入れではありません。\n・光が反応しやすいのは、いま伸びている毛です。お休み中の毛は、あとから伸びてきます\n・だから間をあけて、次に伸びてきた毛にも光をあてていきます\n・6回は、コースに入っている回数です。必要な回数は、部位や人によってちがいます\n・次に来る日は、部位、毛の伸び方、お肌の様子を見てスタッフがご案内します\n毛を目立ちにくくするお手入れです。毛が生えなくなることをお約束するものではなく、仕上がりには個人差があります。",
    vi: "Làm 1 lần cũng được, nhưng 1 lần thì chưa xong.\n- Ánh sáng dễ bắt vào những sợi đang mọc. Sợi đang nghỉ sẽ mọc lên sau\n- Vì vậy phải cách quãng, đợi lứa lông tiếp theo mọc lên rồi làm tiếp\n- 6 lần là số lần có trong gói. Cần bao nhiêu lần tùy vùng và tùy người\n- Lần sau đến lúc nào: nhân viên xem vùng làm, lông mọc ra sao và tình trạng da rồi hẹn cùng bạn\nCách này giúp lông bớt lộ. Tiệm không cam kết lông sẽ không mọc lại, kết quả mỗi người một khác.",
    en: "You can have just one visit, but this kind of care isn't done in one go.\n- Hairs that are growing now respond more readily to light. Resting hairs come up later\n- That's why visits are spaced out, to reach the next hairs as they grow\n- 6 is the number of visits in our course. How many you need depends on the area and on you\n- Our staff suggest the next date after looking at the area, how your hair is growing and your skin\nThis care makes hair less noticeable. We can't promise the hair will stop growing, and results vary.",
    tl: "Puwede po ang isang bisita lang, pero hindi ito natatapos sa isang beses.\n- Mas tumutugon sa light ang balahibong tumutubo ngayon. Ang mga nagpapahinga ay lalabas pa pagkatapos\n- Kaya may pagitan ang bawat bisita, para maabot ang susunod na tutubo\n- 6 ang bilang ng bisita sa course namin. Depende sa area at sa tao kung ilang beses ang kailangan\n- Ibabatay po ng staff ang susunod na petsa sa area, sa tubo ng balahibo at sa kondisyon ng balat\nGinagawa po nitong hindi gaanong pansin ang balahibo. Hindi namin maipapangako na titigil ang pagtubo, at iba-iba ang resulta.",
  },
  both: {
    ja: "どちらも、1回だけでも受けられます。\n・フェイシャル：汚れや余分な皮脂を落とし、うるおいを足します。続けたい方は月1回が目安です\n・光ムダ毛ケア：光が反応しやすいのは、いま伸びている毛です。間をあけて、次に伸びる毛にもあてていくので、1回では終わりません\n必要な回数や感じ方には個人差があります。気になるほうを、下のボタンからお選びください。",
    vi: "Cả hai đều có thể làm 1 lần.\n- Da mặt: làm sạch bụi bẩn, dầu thừa và thêm độ ẩm. Muốn làm đều thì khoảng mỗi tháng 1 lần\n- Chăm sóc lông bằng ánh sáng: ánh sáng dễ bắt vào sợi đang mọc, phải cách quãng rồi làm tiếp nên 1 lần chưa xong\nSố lần cần làm và cảm nhận mỗi người một khác. Bạn quan tâm phần nào thì bấm nút bên dưới nhé.",
    en: "You can have a single visit for either one.\n- Facials: we cleanse away dirt and excess oil and add moisture. About once a month is a good guide if you'd like to continue\n- Light-based hair care: hairs that are growing now respond more readily to light, so visits are spaced out and it isn't done in one go\nThe number of visits and how it feels vary from person to person. Tap the one you'd like to know more about.",
    tl: "Alinman po sa dalawa, puwedeng isang bisita lang.\n- Facial: nililinis ang dumi at sobrang oil at nadaragdagan ang moisture. Mga isang beses sa isang buwan ang gabay kung gusto ninyong ituloy\n- Light-based hair removal: mas tumutugon sa light ang balahibong tumutubo ngayon, kaya may pagitan ang mga bisita at hindi ito natatapos sa isang beses\nIba-iba po ang bilang ng bisita at pakiramdam ng bawat tao. Pindutin ang gusto ninyong malaman sa ibaba.",
  },
};

export const TIPS_TEXT = {
  face: {
    ja: "フェイシャルの前とあとのご案内です。\n【ご来店の日】\n・メイクのままで大丈夫です。クレンジングから始めます\n・アレルギー、しみた化粧品、日焼けや傷、通院中のことは、先にスタッフへお知らせください\n【その日の夜】\n・こすらず、寝る前に保湿を。熱いお風呂、サウナ、お酒はひかえめに\n・メイクは、赤みやヒリつきがなければできます\n【次の日から】\n・ぬるま湯でやさしく洗い、肌がしめっているうちに保湿。出かける前に日焼け止めを\n強い赤み、かゆみ、痛みが出たときは、原因と思われる化粧品をやめ、皮膚科を受診してください。当店にもお知らせください。",
    vi: "Trước và sau khi làm mặt, bạn lưu ý mấy điều này nhé.\n[Hôm đến tiệm]\n- Cứ để mặt trang điểm mà đến, tiệm bắt đầu bằng bước làm sạch\n- Dị ứng, mỹ phẩm từng bị rát, da cháy nắng hay xước, đang khám da liễu: báo nhân viên trước\n[Tối hôm đó]\n- Không chà mặt, dưỡng ẩm trước khi ngủ. Bớt tắm nóng, xông hơi, rượu bia\n- Da không đỏ, không rát thì trang điểm lại được\n[Từ hôm sau]\n- Rửa nhẹ bằng nước hơi ấm, dưỡng ẩm khi da còn ẩm, ra ngoài thì bôi chống nắng\nNếu đỏ nhiều, ngứa hoặc đau: ngưng món mỹ phẩm bạn nghi là gây ra, đi khám da liễu và báo tiệm biết.",
    en: "Here is what helps before and after a facial.\n[On the day]\n- Make-up is fine: we start with cleansing\n- Please tell our staff first about allergies, products that stung, sunburn or cuts, or if you are seeing a dermatologist\n[That evening]\n- Don't rub, and moisturise before bed. Go easy on hot baths, sauna and alcohol\n- You can put make-up on again if your skin isn't pink or stinging\n[From the next day]\n- Wash gently with lukewarm water, moisturise while your skin is damp, and use sunscreen before going out\nIf you notice strong redness, itching or pain, stop using the product you suspect and see a dermatologist. Please let us know too.",
    tl: "Ito po ang makakatulong bago at pagkatapos ng facial.\n[Sa araw ng bisita]\n- Okay lang po na naka-makeup: cleansing ang unang hakbang\n- Sabihin po muna sa staff kung may allergy, produktong humapdi, sunburn o sugat, o kung nagpapatingin sa dermatologist\n[Sa gabing iyon]\n- Huwag kuskusin ang mukha, at mag-moisturizer bago matulog. Bawasan ang mainit na ligo, sauna at alak\n- Puwedeng mag-makeup ulit kung hindi namumula o mahapdi ang balat\n[Mula kinabukasan]\n- Dahan-dahang maghilamos gamit ang maligamgam na tubig, mag-moisturizer habang mamasa-masa pa ang balat, at mag-sunscreen bago lumabas\nKung matindi ang pamumula, pangangati o pananakit, itigil ang produktong pinaghihinalaan ninyo at magpatingin sa dermatologist. Ipaalam din po sa amin.",
  },
  hair: {
    ja: "光ムダ毛ケアの前とあとのご案内です。\n【前日まで】\n・電気シェーバーで剃ってください。背中など手が届かない所は、お手伝いします\n・毛抜き、ワックス、日焼けは避けてください\n【当日】\n・お手入れする部位には、制汗剤、香水、クリームをつけずに\n・日焼け、傷、飲んでいるお薬は、先にスタッフへお知らせください\n・妊娠中、授乳中の方はご利用いただけません\n【あとの数日】\n・冷やして、やさしく保湿。外に出る日は日焼け止めを\n・熱いお風呂、サウナ、お酒、激しい運動はひかえめに\n・毛抜きは使わないでください\n強い赤みや痛み、水ぶくれが出たときは、すぐに皮膚科を受診してください。当店にもお知らせください。",
    vi: "Trước và sau khi chăm sóc lông bằng ánh sáng, bạn lưu ý mấy điều này nhé.\n[Đến hôm trước]\n- Cạo bằng máy cạo điện. Chỗ khó với tới như lưng thì tiệm phụ bạn\n- Đừng nhổ, đừng wax, tránh cháy nắng\n[Hôm làm]\n- Vùng sắp làm không bôi lăn khử mùi, nước hoa, kem\n- Da cháy nắng, bị xước, đang uống thuốc: báo nhân viên trước\n- Tiệm không nhận khách đang mang thai hoặc cho con bú\n[Vài ngày sau]\n- Chườm mát, dưỡng ẩm nhẹ tay, ra ngoài thì bôi chống nắng\n- Bớt tắm nóng, xông hơi, rượu bia, vận động mạnh\n- Đừng dùng nhíp nhổ lông\nNếu đỏ nhiều, đau nhiều hoặc phồng rộp: đi khám da liễu ngay, rồi báo tiệm biết.",
    en: "Here is what helps before and after light-based hair care.\n[By the day before]\n- Shave with an electric shaver. We can help with places you can't reach, such as your back\n- No tweezers or wax, and avoid sunburn\n[On the day]\n- Keep the area free of deodorant, perfume and cream\n- Please tell our staff first about sunburn, cuts or any medicine you take\n- We can't offer this care during pregnancy or breastfeeding\n[The days after]\n- Cool the area, moisturise gently, and use sunscreen outdoors\n- Go easy on hot baths, sauna, alcohol and hard exercise\n- Please don't use tweezers on the hairs\nIf there is strong redness or pain, or blisters, see a dermatologist right away. Please let us know too.",
    tl: "Ito po ang makakatulong bago at pagkatapos ng light-based hair removal.\n[Bago ang araw ng appointment]\n- Mag-ahit gamit ang electric shaver. Tutulungan po namin kayo sa hindi maabot, tulad ng likod\n- Huwag pong magbunot o mag-wax, at iwasang masunog sa araw\n[Sa araw ng bisita]\n- Huwag pong maglagay ng deodorant, pabango o cream sa area na gagawin\n- Sabihin po muna sa staff kung may sunburn, sugat o iniinom na gamot\n- Hindi po ito puwede sa buntis o nagpapasuso\n[Sa mga susunod na araw]\n- Palamigin ang balat, mag-moisturizer nang dahan-dahan, at mag-sunscreen kapag lalabas\n- Bawasan ang mainit na ligo, sauna, alak at mabigat na ehersisyo\n- Huwag po munang bunutin ang balahibo\nKung matindi ang pamumula o pananakit, o may paltos, magpatingin agad sa dermatologist. Ipaalam din po sa amin.",
  },
  both: {
    ja: "ご来店前の準備と、あとのお手入れをご案内します。\nフェイシャルとムダ毛ケアで内容がちがいます。下のボタンからお選びください。",
    vi: "Yume sẽ chỉ bạn cách chuẩn bị trước khi đến và chăm sóc sau khi làm.\nDa mặt và chăm sóc lông có điểm khác nhau, bạn chọn nút bên dưới nhé.",
    en: "Here is how to prepare and what to do afterwards.\nIt's different for facials and light-based hair care, so please pick one below.",
    tl: "Ituturo po namin kung paano maghanda at ano ang gagawin pagkatapos.\nMagkaiba po ito para sa facial at sa light-based hair removal; pumili po sa ibaba.",
  },
};

/** Nhóm dịch vụ (kb) → chủ đề hướng dẫn. */
export const guideTopic = (cat) => (["light", "menlight", "kids"].includes(cat) ? "hair" : ["facial", "special", "program", "mens"].includes(cat) ? "face" : "both");
