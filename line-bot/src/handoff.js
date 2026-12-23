// Nhận câu "muốn nói chuyện với nhân viên" bằng 4 thứ tiếng (giám đốc 23/12/2026: nhiều khách nhắn mà bot không nhận ra).
// Ghép "người" + "việc muốn làm" thay vì liệt kê từng câu. Ba mức:
//   "staff"  = xin gặp người thật, không muốn nói với bot, chưa được trả lời → chuyển ngay, đứng trước mọi câu hỏi khác
//   "maybe"  = "có ai ở đó không", bực vì bot không hiểu, nhắc tới nhân viên → chuyển khi câu không hỏi gì bot trả lời được
//   "who"    = "bạn là bot à?", "shop ơi", "help" → câu chào (nói rõ là trả lời tự động + cách gặp nhân viên)
import { hiraToKata } from "./text.js";

// Tiếng Nhật: so trên dạng katakana, bỏ khoảng trắng → viết mẫu bằng hiragana cho dễ đọc rồi đổi một lần ở đây.
const ja = (src) => new RegExp(hiraToKata(src));
const JA_WHO = "(?:スタッフ|すたっふ|店員|担当者?|受付(?:さん|の(?:方|人|かた|スタッフ))|店長|オーナー|責任者|ネイリスト|エステティシャン|施術者|オペレーター|(?:お?店|おみせ|サロン)の?(?:方|人|かた|ひと))(?:さん|さま|様)?(?:の?(?:方|人|かた))?";
const JA_DO = "(?:話(?!題)|はな(?:し|す|せ)|喋|しゃべ|相談|そうだん|聞(?:き|く|け|いても)|ききた|質問|しつもん|問い?合わ?せ|連絡|れんらく|つな(?:が|ぎ|い|げ)|繋|代わ|替わ|変わ|かわっ|チャット|やり?取り|やりとり|呼(?:ん|び|べ)|よんで|お願い|おねがい|返信|返事|回答|対応|直接|伝え|渡し|見てもら|確認し)";
const JA_BOT = "(?:自動(?:応答|返信|回答|音声|メッセージ)|(?:チャット)?ボット|ロボット|(?<![a-z])(?:chat)?bot(?![a-z])|(?<![a-z])ai(?![a-z]))";
const JA = {
  staff: [
    ja(`${JA_WHO}.{0,8}${JA_DO}`),
    // 人と話したい（一人・二人・大人・友人・主人 は除く）
    ja(`(?<![一二三四五六七八九十0-9大友恋主個何新成名])(?:人間|人|ひと)(?:と|に|が|の).{0,4}(?:話(?!題)|はな(?:し|す|せ)|相談|そうだん|つな|繋|代わ|替わ|変わ|かわっ|対応|返信|返事|チャット|やり?取り|やりとり)`),
    // 人に聞けませんか / 人が見てます？ / 人から返事 / 人対応 / 今打ってるのって人ですか
    ja("(?<![一二三四五六七八九十0-9大友恋主個何新成名本国])(?:人間|人)(?:(?:に|へ)(?:聞|きけ|お願い|おねがい|頼|見て|変え)|が(?:見て|対応|答え|返|読)|から(?:の)?(?:返|連絡)|対応|ですか|なんですか)"),
    ja("(?:代わって|替わって|変わって|かわって|つないで|繋いで)(?:もら|くだ|下さ|ほし|欲し|いただ|くれ)"),
    ja("(?:担当|施術|対応)(?:して)?(?:くれ|くださ|下さ|いただ)[^。、]{0,4}(?:方|人|かた).{0,14}(?:渡|伝|返|連絡|見て|聞|話)"),
    ja("(?:誰か|だれか|どなたか).{0,10}(?:対応|返信|返事|返して|答え|こたえ|見て(?!もいい)|読ん|聞いて|出て|話)|中の人|手動(?:で|に|の)|やり?取りした(?:方|人)"),
    ja("^(?:人|ひと|誰か|だれか)(?:が|は)?(?:いる|います|いない|いません)"),
    ja("(?:できる|する|した|くれた)(?:方|人)(?:に|へ).{0,12}(?:渡|伝え|回し|まわし|送っ|転送)|(?:メッセージ|内容|書いたこと).{0,12}(?:伝えて|渡して|回して|転送)"),
    ja("(?:自動|定型)(?:文)?(?:の)?(?:応答|返信|返事|案内|メッセージ).{0,8}(?:抜け|なくな|じゃな|出られ|終わ)|自動じゃな"),
    ja("(?:普通に|ちゃんと|直に)(?:会話|話|やり?取り)"),
    ja("(?:話せる|はなせる|相談できる|対応できる|答えられる|返信できる|返事できる|わかる|分かる)(?:人|ひと|方|かた)"),
    ja("(?:人|ひと|人間)(?:が|の方が|のほうが)いい"),
    ja("直接.{0,5}(?:話(?!題)|はな(?:し|す|せ)|聞(?:き|く|け|いても)|ききた|相談|質問|問い?合|やり?取り|やりとり|連絡|チャット)"),
    ja("個別(?:に|で|の)(?:相談|話|質問|連絡|問い?合)"),
    ja("(?:お?店|おみせ|サロン)(?:の方)?に(?:連絡|相談|質問|問い?合|聞(?:き|く|け|いても)|伝え)"),
    ja(`${JA_BOT}(?:を|は|が|と|も)?(?:じゃ|では|で(?!す))?(?:なく|ない|無く|やめ|止め|とめ|いや|嫌|いら|要ら|不要|停止|オフ|切って|解除|話したくな|(?:との)?(?:やり?取り|やりとり|会話)?(?:を|は)?(?:終わ|抜け|出たい))`),
    ja("(?:返信|返事|連絡|回答)(?:が|は|も|を)?(?:まだ|来な|来て(?:い)?な|こな|ない(?!の)|ありませ|もらえ(?:な|ませ|ます)|くださ|下さ|くれ|ほし|欲し|待って)"),
    ja("有人|オペレーター|チャット(?:で(?:相談|話|質問|聞)|でき(?:ます|る)|したい)"),
  ],
  maybe: [
    ja("(?:誰か|だれか|どなたか).{0,8}(?:い(?:ます|る|ませ|ない)|いらっしゃ|おら|対応|返信|返事|答え|こたえ|教え|おしえ|助け|出て|話|見て|読ん|もらえ|くれ)"),
    ja("(?:お?店|おみせ|スタッフ|メッセージ|ライン|line).{0,6}届いて|一言(?:もら|くだ|いただ)|定型文|同じ(?:の|返事|返信|内容|メッセージ)(?:が|しか|ばかり|ばっかり)"),
    ja("話が(?:通じ|伝わ)|通じて(?:い)?(?:ない|ませ)|会話にな|(?:ちゃんと|きちんと|質問に)(?:答え|こたえ|返|対応)|答えになって|役に立た|そうじゃなく|そういうことじゃ"),
    ja("スタッフ|すたっふ|店員|担当(?:者|の方)|店長|オーナー|(?:お?店|おみせ)の(?:人|方|かた|ひと)"),
  ],
  who: [
    ja(`(?:これ|こちら|あなた|相手)?(?:は|って)?${JA_BOT}(?:です|なの|なん|でしょう)`),
    ja("^(?:すみません|すいません|あの|もしもし|おーい|教えてください|質問(?:が)?あ(?:り|る)(?:ます|ん)?(?:です)?|聞きたいことがあ(?:り|る)(?:ます|ん)?(?:です)?)[ー、。!?！？.…〜~]*$"),
  ],
};

// Tiếng Việt / Anh / Tagalog: so trên câu đã bỏ dấu, mỗi từ cách nhau một khoảng trắng.
const gap = (n) => `(?: [a-z0-9]+){0,${n}} `; // tối đa n từ xen giữa
const VI_WHO = "(?:nhan ?vien[gh]?|nvien|nv|staffs?|staf|stuff|tu van vien|admin|adm|ad|quan ly|ky thuat vien|ktv|le tan|tho|ban (?:nao|lam mong|tho|truc|le tan|quan ly|nhan vien|(?:o |ben |dang o )*(?:tiem|quan|shop|salon)|phu trach)|chu (?:quan|tiem|shop|salon|cua hang)|(?:chi|anh|ba|co|ong) chu|nguoi (?:that|ban|khac|o (?:quan|tiem|shop)|cua (?:quan|tiem|shop)|(?:quan|tiem|shop)|(?:dang )?o|phu trach|xu ly|truc|tu van|tra loi|ho tro|lam)|ben (?:quan|tiem|shop))";
const VI_DO = "(?:gap|noi (?:chuyen|voi|truc tiep)|tro chuyen|trao doi|chat|nhan (?:tin|voi|cho|rieng)|lien (?:he|lac)|ket noi|hoi|tu van|chuyen|ho tro|giup|tra loi|rep|reply|inbox|ib|goi)";
const EN_WHO = "(?:staffs?|staf|stuff|team|persons?|people|humans?|someone|somebody|anyone|anybody|owner|manager|boss|nail (?:tech|artist|technician)|technician|tech|artist|therapist|techs|technicians|front desk|whoevers?|one of (?:you|the [a-z]+)|you guys|representative|rep|agent|operator|receptionist|reception|employee|the (?:salon|shop|store))";
const TL_WHO = "(?:staff|tao|tauhan|may ari|owner|manager|admin|empleyado|nail tech|receptionist|operator|agent|taga ?(?:salon|shop)|may hawak)";
const TL_DO = "(?:[a-z]*ausap(?:in)?|(?:makipag|mag|makapag|pag) ?usap|(?:makipag|mag|maka) ?chat|chat|(?:mag|i|maka(?:pag)?)?tanong|patulong|tulong|(?:paki ?)?tawag(?:in)?|(?:ma)?kontak|contact|(?:pa|paki|mag)? ?(?:reply|connect|forward|assist)|sumagot|sasagot)";
const NOT_BOT = "(?:bots?|robot|chat ?bot|tu dong|auto|automated|automatic|autoreply)";

const LATIN = {
  vi: [
    new RegExp(` ${VI_DO}${gap(4)}${VI_WHO} `),
    / gap (?:duoc )?(?:nguoi|chu|chi|anh|co|ban|em|ai|truc tiep) /,
    / (?:noi|noi chuyen|chat|trao doi) (?:voi )?(?:nguoi|chi|anh|chu|ben) /,
    / (?:hoi|noi(?: chuyen)?|gap|tu van|trao doi|nhan(?: tin)?|chat|lien he|lien lac)(?: [a-z0-9]+){0,3} truc tiep /,
    / truc tiep (?:hoi|noi|gap|tu van|trao doi|nhan|chat|lien he) /,
    new RegExp(` (?:khong|ko|k|hong|dung|tat|bo|ngung|ngat|chan|ghet|thoi|can gi)${gap(6)}${NOT_BOT} `),
    / (?:tat|dung dung|khong dung|khong can|khong thich|(?:noi|chat)(?: chuyen)? voi) (?:con |cai |may )?ai (?!do |khac |het |ca )/,
    / khong phai (?:la )?ai (?!cung |het |ca )/,
    / (?:tra loi|rep|reply) (?:giup |cho )?(?:em|minh|toi|tui|tin nhan|khach)(?: (?:voi|di|a|nhe|nha|giup|gium|cai))* $/,
    / (?:chua|khong|ko|sao|mai|lau)(?: [a-z]+){0,3} (?:tra loi|rep|reply|phan hoi)(?: [a-z]+){0,3} $/,
    / (?:goi|call) lai (?:cho |giup )?(?:em|minh|toi|tui) /,
    // Chat / nhắn với tiệm; nhờ người ở tiệm trả lời, xem giúp; "có người trả lời mình không"
    / (?:chat|nhan tin|trao doi|noi chuyen|lien he|lien lac|ket noi)(?: truc tiep)?(?: voi| cho| toi)? (?:tiem|quan|shop|salon|may ban|ben minh) /,
    / (?:co|nho|can|xin|bao|de|cho|ban|chi)(?: [a-z]+){0,3} (?:nguoi|ban nao|le tan|ban tho|chi nao|ben tiem|ben shop)(?: [a-z]+){0,5} (?:tra loi|rep|reply|nhan(?: tin)?|ho tro|doc|xem giup|vao chat|truc|online) /,
    / (?:nhan(?: tin)?|rep|tra loi|phan hoi) (?:lai )?(?:giup |cho )?(?:em|minh|toi|tui)(?: (?:nhe|nha|voi|di|a|duoc|khong|duoc khong))+ $/,
    / (?:nhan(?: tin)?|rep|tra loi) lai (?:giup |cho )?(?:em|minh|toi|tui|khach) /,
    / chuyen (?:giup |ho )?(?:tin|loi|cau hoi)(?: nhan)? (?:nay )?(?:cho|den|toi|qua) /,
    / nguoi (?:that|phu trach|xu ly|tu van|truc|ho tro) /, / can (?:mot |1 )?nguoi (?:xem|tra loi|tu van|ho tro|giup|doc|that) /,
    / noi (?:may )?(?:cho |giup )?(?:em|minh|toi|tui) (?:qua|voi|sang|gap|cho) /, / chuyen (?:giup |ho )?(?:[a-z]+ ){0,3}(?:cho|sang|qua) (?:nguoi|ban|nhan vien|nv|le tan|tho|chi|bo phan) /,
    / (?:noi chuyen|nhan tin|nhan|chat|trao doi) (?:truc tiep |rieng )?voi ban /,
    / nho (?:ai|tho|ban|nguoi|chi|em)(?: [a-z]+){0,4} (?:xem|tra loi|rep|giup|coi|doc) /, / co ban (?:tu van|tho|nhan vien|le tan) /,
    / (?:nhan|rep|tra loi|phan hoi) lai (?:o day|qua line) /, / (?:cam|truc) (?:line|page|may|chat) /, / (?:chat|nhan) thang /,
    / (?:quay|nhay|tra|hien|ra)(?: [a-z]+){0,2} (?:menu|may nut|nguyen mot cau|mot cau) /,
    / (?:chat|noi chuyen|nhan tin|noi)(?: tin)? voi (?:may|bot|robot|ai) (?!do |ban |em |chi |anh )/, / (?:thoat|toan) (?:[a-z]+ ){0,4}(?:bot|robot|tu dong|may tra loi) /,
  ],
  staff: [
    // --- Tiếng Anh ---
    new RegExp(` (?:someone|somebody|anyone|anybody|person|human|receptionist|reception|owner|manager|whoever|staff|techs?|salon|shop)${gap(8)}(?:reply|msg|message me|text me|ping|answer|respond|read|reading|look at|take a look|chat now|monitor|monitoring|see my|get back|msg me) `),
    / (?:have|hv|get|want|need) (?:a |an )?(?:real |actual )?(?:person|human) /, / (?:reply|answer|response|help) from (?:a |an |the |your )?(?:real )?(?:person|human|staff|salon|shop|someone) /, / real (?:reply|answer) /,
    / (?:look at|see|read|check|seen|got|get|pass) my (?:last )? (?:msg|msgs|message|messages|text|chat|photo|pic) /, / (?:monitored|connect me|pass (?:this|it|my [a-z]+) (?:on|along)) /,
    / (?:get out of|exit|escape|leave|end) (?:[a-z]+ ){0,3}(?:bots?|robot|chatbot|auto|automated|ai) /,
    / (?:operator|live agent|receptionist|reception|front desk|representative) /, / take over (?:this|the|my)? ?(?:chat|conversation) /,
    / (?:back to|stuck (?:in|on)|same) (?:the |this )?(?:menu|reply|replies|message|answer|loop) /, / way out of /, / out of (?:the )?(?:auto|automated|bot) /, / get through to /,
    / (?:someone|somebody|anyone|anybody|one of you)(?: [a-z]+){0,3} (?:sees?|seen|comes on|actually|take a look|get back) /, / (?:someone|somebody|anyone) (?:at|from) the (?:salon|shop|store) /, / get back to me /, / (?:anyone|anybody|someone) (?:is )?(?:checking|on line|on duty|working) /, / available to (?:chat|talk) /,
    new RegExp(` (?:text|dm|msg|ping|pass|forward)${gap(5)}${EN_WHO} `),
    new RegExp(` (?:talk|speak|chat|connect|transfer|put me through|reach|contact|message|ask|get me|forward me|pass me|type|run|show|get through|help from)${gap(4)}${EN_WHO} `),
    new RegExp(` (?:need|want|get|give me|gimme|prefer|require)${gap(2)}(?:staffs?|humans?(?! hair)|person|representative|agent|operator) `),
    / (?:staffs?|human|agent|person|operator|representative) (?:please|pls|plz|now|only) /,
    / (?:real|actual|live) (?:person|human|agent|chat|staff) /,
    / customer (?:service|support|care|rep) /,
    / (?:ask|talk|speak|chat|contact|message|discuss)(?: [a-z0-9]+){0,4} directly /,
    new RegExp(` (?:not|no|dont|do not|without|stop|turn off|switch off|disable|hate|tired of)${gap(6)}(?:${NOT_BOT}|ai) `),
    / (?:no one|nobody|noone) (?:is |has |have )?(?:reply|replying|replied|answer|answering|answered|responding|responded) /,
    / (?:havent|have not|didnt|did not|never|still no|no)(?: [a-z]+){0,3} (?:reply|replied|response|answer|answered|heard back) /,
    / call me (?:back|please|pls|later|when) /, / call me $/,
    // --- Tagalog ---
    new RegExp(` ${TL_DO}${gap(4)}${TL_WHO} `),
    / (?:gusto|pwede|pwde|pwdeng|pwedeng|puwede|pede|pwd|sana|pano|paano|sino)(?: [a-z]+){0,5} (?:[a-z]*ausap(?:in)?|ka ?chat|makachat) /,
    / [a-z]*ausap(?:in)? (?:[a-z]+ )?(?:sana|saglit|po) /,
    / (?:pwede|pwde|puwede|sana|pa|paki)(?: [a-z]+){0,6} (?:sumagot|sasagot|magreply|mag reply|mag ?assist) /, / (?:pa|paki) ?(?:reply|connect|forward|assist)(?: [a-z]+){0,3} (?:po|sa|lang|naman) /,
    / taga ?(?:salon|shop) /, / may hawak ng /, / in charge /, / live chat /, / i ?message (?:[a-z]+ ){0,2}gumawa /,
    / (?:may|pwede|sana|kailan) (?:[a-z]+ ){0,4}(?:magre ?reply|mag ?reply|sasagot|sumagot) /, / (?:mabasa|nabasa|nababasa|nakabasa|nakakabasa|nagbabasa) /,
    / pa ?(?:message|check|tingin|text)(?: [a-z]+){0,2} (?:po|naman|lang|sa|nung) /, / paulit ulit /,
    / (?:gusto|kailangan|need)(?: [a-z]+){0,3} (?:tao|staff) /,
    new RegExp(` (?:hindi|ayaw|ayoko|wag|huwag|itigil|patayin|tigil)${gap(5)}(?:${NOT_BOT}|ai) `),
    / tao po /, / totoong tao /,
    / (?:wala|walang|hindi|di)(?: [a-z]+){0,3} (?:reply|nagrereply|nag rereply|sumasagot|sagot) /,
  ],
  viMaybe: [
    / co ai (?:o |tra loi|rep|online|onl|truc|khong|ko|k |hong|hok|giup|ho tro|tu van|day|do )/,
    / ai (?:do )?(?:tra loi|rep|giup|ho tro|tu van) /,
    / (?:shop|quan|tiem|salon|ad|admin|page) (?:oi )?(?:tra loi|rep|reply|dau|con do|co do) /,
    / (?:bot|ban|may|shop|tro ly) (?:khong|ko|k|chua|chang|cha|deo) hieu /,
    / tra loi (?:gi|linh tinh|lung tung|ky|sai|khong dung|cha|nhu) /,
    / khong dung (?:cau|y|cai) /,
    / (?:nhan ?vien[gh]?|nv|nvien|admin|chu (?:quan|tiem|shop)|quan ly|le tan|tu van vien|ban tho) /,
    / (?:co )?ai (?:[a-z]+ ){0,2}(?:doc|thay|truc|online|nhan tin|rep|xem|cam) /, / (?:doc|thay|nhan|xem|coi) (?:duoc |het |giup )*(?:tin|tin nhan)(?: [a-z]+){0,3} (?:khong|chua|a|voi|giup) /,
    / tin (?:nhan )?(?:nay )?(?:co )?(?:toi|den) (?:tiem|quan|shop|duoc|noi) /, / (?:tin|go|nhan|viet)(?: [a-z]+){0,5} (?:toi|den) (?:tiem|quan|shop)(?: that)? (?:khong|chua|a|vay) /, / may (?:tra loi|doc) /, / (?:ban|ai|nguoi) doc /,
  ],
  maybe: [
    // --- Tiếng Anh ---
    / (?:anyone|anybody|someone|somebody|any staff)(?: from (?:the )?(?:salon|shop|store))? (?:there|here|home|online|around|alive) /,
    / (?:hello|hi|hey) (?:anyone|anybody|someone|somebody) /, /^ (?:anyone|anybody|someone|somebody)(?: please| pls)? $/,
    / (?:someone|somebody|anyone|anybody)(?: please| pls)? (?:help|reply|answer|respond|assist|contact|call|get back) /,
    / (?:you|u|bot|it|this)(?: [a-z]+)? (?:dont|do not|doesnt|cant|cannot|didnt|not)(?: [a-z]+)? (?:understand|understanding|get it|help|helping|helpful|answer|answering|work|working) /,
    / not (?:helpful|helping|what i (?:asked|want|mean|meant|need)) /, / useless /,
    / (?:staffs?|owner|manager|employees?) /,
    // --- Tagalog ---
    / may (?:tao|staff|sasagot|sumasagot|nakakausap|makakausap|nagrereply|nandyan|nandiyan) /,
    / (?:paki ?(?:reply|sagot|tulong|assist)|patulong|sagutin (?:nyo|niyo|ninyo|mo)) /,
    / (?:hindi|di) (?:mo|nyo|niyo|ninyo|nya|niya)(?: [a-z]+){0,3} (?:naiintindihan|maintindihan|naintindihan|gets|sinasagot|nasagot|masagot) /,
    / may ari /, / may (?:nagbabasa|online|naka ?online|naka ?duty|nakakabasa|nakakakita) /, / (?:nakarating|nakakarating|umaabot) (?:[a-z]+ ){0,4}(?:chat|message|msg|msgs) /, / puro (?:menu|bot|auto) /, / wala sa (?:choices|menu|options) /,
  ],
  who: [
    / (?:are you|r u|is this|am i (?:talking|chatting|speaking) (?:to|with))(?: [a-z]+){0,2} (?:bot|robot|chatbot|ai|human|real|person|automated|machine) /,
    / (?:day |ban |shop |page )?(?:la |co phai )(?:la )?(?:con |tin nhan )?(?:bot|robot|chatbot|tu dong|may tra loi) /, / (?:bot|robot|ai) (?:ha|a|phai khong|dung khong) $/,
    /(?<! may) (?:bot|robot|ai|tao) (?:lang )?(?:ka|kayo|po|ito|to)(?: po)? ba /, / (?:bot|robot|ai) ba /,
    /^ (?:da |alo |a |hi |hello |chao )*(?:shop|quan|tiem|salon|page|ad|admin|chi|em|anh|ban|yume)(?: chu)?(?: oi| a)+(?: (?:cho|em|minh|toi|tui|hoi|xin|chut|ti|ty|cai|voi|nay|nhe|nha|a|muon|can|co|viec|dieu|giup|la))* $/,
    /^ (?:da |alo )*cho (?:em|minh|toi|tui)? ?hoi(?: (?:chut|ti|ty|xiu|cai|voi|nay|nhe|nha|a|the))* $/,
    /^ (?:please |pls |can you |could you |hi |hello )*(?:help|help me|support|assist me)(?: me| please| pls| po)* $/,
    /^ (?:excuse me|i have (?:a|some) questions?|can i ask (?:you )?(?:something|a question)|question)(?: please| pls)? $/,
    /^ (?:pwede|puwede)? ?(?:po |ba )*(?:magtanong|may tanong)(?: (?:po|ako|lang|ba|sana))* $/,
  ],
};

// Xin số điện thoại / muốn gọi cho tiệm → số điện thoại + nút gặp nhân viên.
const PHONE_JA = ja("(?:電話|でんわ|tel)(?:番号|は(?:何番|\\?|？|$)|(?:を)?(?:したい|しても|してい|かけ)|(?:を|は)?でき(?!な|ませ)|で(?:も)?(?:話|はな|相談|質問|問い?合|聞|連絡))|^(?:お)?(?:電話|でんわ)[。?？!！]*$|通話(?:でき|したい)");
const PHONE_LATIN = [
  / (?:so|sdt|xin so|cho so) (?:dien thoai|dt|phone|hotline|lien he|lien lac|de goi)/, / (?:sdt|hotline) /, / (?:qua|bang) dien thoai /, /^ dien thoai $/,
  / (?:goi dien|muon goi(?! dau| y)|goi (?:cho|qua|den|vao) (?:quan|tiem|shop|ben|so|nhan vien|nv|chi|ad|cua hang)|goi truc tiep) /,
  / (?:phone|telephone|contact|mobile) number /, / your number /, / (?:phone call|by phone|over the phone|on the phone) /,
  / (?:can|could|may|want to|like to|prefer to|how (?:do|can) i|should|let me) (?:i )?(?:call|phone|ring)(?: (?:you|u|the|now|directly|instead|please|shop|salon|in))? /,
  / (?:numero|telepono) /, / (?:tumawag|tawagan|makatawag) /,
];

/** Câu khách sau khi bỏ những chữ trùng nghĩa khi mất dấu ("gấp" ≠ "gặp"; "gói", "gội" ≠ "gọi"). */
function latinFlat(a) {
  let f = a.flat;
  if (a.raw.includes("gấp")) f = f.replace(/ gap(?= )/g, " _");
  if (/gói|gội|gợi/.test(a.raw) && !a.raw.includes("gọi")) f = f.replace(/ goi(?= )/g, " _");
  return f;
}
/** Viết tắt tiếng Việt hay gặp trong chat. Chỉ dùng cho mẫu tiếng Việt ("ko" trong Tagalog nghĩa là "tôi"). */
const VI_SHORT = { ko: "khong", k: "khong", kg: "khong", khg: "khong", kh: "khong", hong: "khong", hok: "khong", hem: "khong", ng: "nguoi", ngta: "nguoi ta", vs: "voi", vz: "voi", mk: "minh", mik: "minh", mh: "minh", nc: "noi chuyen", nt: "nhan tin", tn: "tin nhan", mun: "muon", dc: "duoc", dk: "duoc", duoc: "duoc", ns: "noi", bn: "bao nhieu", tl: "tra loi", trl: "tra loi" };
const viFlat = (f) => f.replace(/[a-z0-9]+/g, (w) => VI_SHORT[w] || w);

// "đến tiệm hỏi trực tiếp được không" là hỏi ghé tiệm, không phải xin nhắn với nhân viên
const VISIT = /(?:đến|tới|ghé|qua|come|visit|walk in|drop by|来店|行って)/;

const LANG_JA_REQUEST = ja(`(?:${JA_WHO}|わかる(?:方|人)|話せる(?:方|人|スタッフ)|できる(?:方|人|スタッフ))(?:と|に|へ)(?:直接)?(?:お)?(?:話(?!題)|はな(?:し|す)|相談|連絡|つな|繋|代わ|替わ|変わ|かわっ)`);
const VERB_FIRST = [new RegExp(` ${VI_DO}${gap(4)}${VI_WHO} `), new RegExp(` (?:talk|speak|chat|connect|transfer|contact|ask)${gap(3)}${EN_WHO} `), new RegExp(` ${TL_DO}${gap(4)}${TL_WHO} `)];

/**
 * @param {object} a kết quả analyze()
 * @param {{lang?: boolean}} [o] lang = câu có nhắc tới ngôn ngữ ("nhân viên nói tiếng Việt không?") → chỉ nhận khi xin gặp rõ ràng
 * @returns {"staff"|"maybe"|"who"|null}
 */
export function staffRequest(a, { lang = false } = {}) {
  const f = latinFlat(a);
  const v = viFlat(f);
  if (lang) {
    if (LANG_JA_REQUEST.test(a.kana)) return "staff";
    return !/ speak (?:japanese|english|vietnamese|tagalog|filipino)/.test(f) && (VERB_FIRST.some((re) => re.test(f) || re.test(v)) || / connect me /.test(f)) ? "staff" : null;
  }
  const who = LATIN.who.some((re) => re.test(f) || re.test(v)) || JA.who.some((re) => re.test(a.kana));
  // "Bạn là bot à?" / "are you a real person?" → nói thật là trả lời tự động, kèm cách gặp nhân viên
  if (who && !/ (?:want|need|muon|gap|gusto|talk|speak) /.test(f) && !JA.staff.some((re) => re.test(a.kana))) return "who";
  const visit = VISIT.test(a.raw) && /直接|trực tiếp|truc tiep|directly/.test(a.raw);
  if (!visit && (JA.staff.some((re) => re.test(a.kana)) || LATIN.staff.some((re) => re.test(f)) || LATIN.vi.some((re) => re.test(v)))) return "staff";
  if (JA.maybe.some((re) => re.test(a.kana)) || LATIN.maybe.some((re) => re.test(f)) || LATIN.viMaybe.some((re) => re.test(v))) return "maybe";
  return null;
}

/** Khách hỏi số điện thoại hoặc muốn gọi cho tiệm. */
export function asksPhone(a) {
  const f = latinFlat(a);
  // "giờ không tiện gọi", "di ako makatawag", "text someone than call" → không phải muốn gọi
  if (/ (?:khong|ko|k|di|hindi|cant|cannot|dont|than|instead of|not)(?: [a-z]+){0,3} (?:goi|call|makatawag|tumawag|phone) /.test(f) || /電話(じゃ|では|は|が)?(なく|でき?ない|できませ|苦手|無理)/.test(a.raw)) return false;
  return PHONE_JA.test(a.kana) || PHONE_LATIN.some((re) => re.test(f));
}
