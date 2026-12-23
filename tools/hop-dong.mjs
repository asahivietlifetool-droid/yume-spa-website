#!/usr/bin/env node
// Mẫu hợp đồng CHUNG cho mọi gói nhiều buổi (21/12/2026, bản chuẩn 23/12/2026): facial 5回, 光ムダ毛ケア 6回, Yume プリヴェ.
// Một nguồn → 3 bản in: ja, ja-vi (Nhật chính + Việt nhỏ), ja-en (Nhật chính + Anh nhỏ).
// Giá, số buổi, thời hạn, 契約単価 lấy từ assets/js/menu-data.js – không gõ tay.
// Chạy: node tools/hop-dong.mjs  → docs/hop-dong/hop-dong-*.html + .pdf
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawn } from "node:child_process";
import os from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "docs/hop-dong");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/menu-data.js"), "utf8"), ctx);
const M = ctx.window.YUME_MENU;
const byCode = (c) => { const [no, k] = c.split("-"), x = M.cats.find((y) => y.no === no); if (!x?.items[k - 1]) throw new Error("Không có mã " + c); return x.items[k - 1]; };
const yen = (n) => "¥" + n.toLocaleString("en-US");
const range = (nos, key) => { const v = nos.flatMap((no) => M.cats.find((c) => c.no === no).items).map((i) => i[key]).filter((x) => x > 0); return [Math.min(...v), Math.max(...v)]; };
const A = range(["B1", "B4"], "five"), B = range(["C1", "C2", "C4"], "six");

// Privé: 契約単価 = giá lẻ × giá gói ÷ tổng giá lẻ, bỏ lẻ dưới ¥1; phần lẻ còn lại tính vào buổi cuối.
const PRIVE = M.cats.find((c) => c.no === "B3").items.map((it, i) => {
  const st = it.steps.map((s) => ({ x: s.x, ref: s.ref, it: byCode(s.ref) }));
  const n = st.reduce((a, s) => a + s.x, 0), sum = st.reduce((a, s) => a + s.x * s.it.price, 0);
  st.forEach((s) => { s.unit = Math.floor((s.it.price * it.price) / sum); });
  const first = Math.round(it.price * 0.35);
  const months = Number(it.n.ja.match(/(\d+)か月/)[1]);
  return { no: `C-${i + 1}`, it, st, n, sum, first, rest: it.price - first, months, odd: it.price - st.reduce((a, s) => a + s.x * s.unit, 0) };
});

const CO = "合同会社朝日越南ライフ（Asahi VietLife LLC）", SHOP = "Yume Beauty Spa &amp; Nail";
const ADDR = "〒121-0813 東京都足立区竹の塚1丁目29-11 アーバンステージ1階", TEL = "070-2813-6693", MAIL = "booking.yumespa.takenotsuka@gmail.com";

function render(second) {
  const S = second;
  // T(ja, vi, en): chữ Nhật, kèm dòng nhỏ tiếng thứ hai (≥ 8pt)
  const T = (ja, vi, en) => ja + (S ? `<span class="l2" lang="${S}">${S === "vi" ? vi : en}</span>` : "");
  const I = (ja, vi, en) => ja + (S ? ` <span class="i2" lang="${S}">${S === "vi" ? vi : en}</span>` : "");
  const name = (it) => it.n.ja.replace(/（\d+か月）/, "") + (S ? ` <span class="i2" lang="${S}">${(it.n[S]).replace(/ ?\(\d+ (tháng|months)\)/, "")}</span>` : "");
  const f = (c = "") => `<span class="f ${c}"></span>`, cb = '<span class="cb"></span>';
  const ymd = `${f("s")}年${f("s")}月${f("s")}日`;
  const h2 = (n, ja, vi, en) => `<h2>${n}．${I(ja, vi, en)}</h2>`;

  const company = `<table class="kv"><colgroup><col style="width:15%"><col><col style="width:11%"><col style="width:25%"></colgroup>
    <tr><th>${I("名称", "Tên", "Name")}</th><td colspan="3">${CO}　${I("店舗名", "Tên tiệm", "Shop")}：${SHOP}</td></tr>
    <tr><th>${I("住所", "Địa chỉ", "Address")}</th><td colspan="3">${ADDR}<br>${I("登記上の本店が異なる場合", "Trụ sở đăng ký nếu khác", "Registered office if different")}：${f("l")}</td></tr>
    <tr><th>${I("電話・メール", "Điện thoại · email", "Phone · email")}</th><td class="nw">${TEL}・${MAIL}</td><th>${I("代表者", "Đại diện", "Rep.")}</th><td>代表社員 ${f("m")}</td></tr></table>`;

  const priveContent = (p) => p.st.map((s) => `${s.it.n.ja} ${s.it.min}分×${s.x}回`).join("、");

  // Giám đốc 21/12/2026: hủy 8 ngày CHỈ cho gói luật bắt buộc. Ghi theo số tiền, không theo tên gói: gói bán chung bị cộng tiền
  // (消費者庁 逐条解説 第41条), khách bị chặn ngoài đường dẫn về tiệm thì gói nhỏ cũng được hủy (第2条1項2号).
  const coolingOff = `<p><b>${T("対象は、提供期間が1か月を超え、契約総額（税込）が5万円を超えるエステ契約です。一体として契約する複数のコースは合計額で判断します。5万円以下の契約は対象外です（訪問販売など、法令で認められる場合を除きます）。",
      "Áp dụng cho hợp đồng dài hơn 1 tháng và tổng tiền trên ¥50,000 (gồm thuế). Nhiều gói ký chung thì tính tổng. Từ ¥50,000 trở xuống không áp dụng, trừ khi luật cho phép.",
      "Applies to contracts over 1 month and over ¥50,000 in total (tax included). Courses contracted together count as one total. It does not apply to ¥50,000 or less, except where the law allows it.")}</b></p>
  <ol>
    <li>${T("ご契約者は、契約書面（法第42条第2項の書面）を受け取った日から起算して8日を経過するまで（受け取った日を1日目として8日以内）は、書面または電磁的記録（電子メール等）により、理由を問わずこの契約を解除（クーリング・オフ）できます。例：1月10日に受け取った場合は1月17日まで。",
      "Trong 8 ngày (ngày nhận 契約書面 là ngày 1), khách được hủy hợp đồng bằng giấy hoặc email, không cần lý do. Ví dụ nhận ngày 10/1 thì hủy được đến hết 17/1.",
      "Within 8 days (the day you receive the contract document is day 1) you may cancel in writing or by email, for any reason. Example: received on 10 January, you may cancel until 17 January.")}</li>
    <li>${T("当店がクーリング・オフについて事実と違うことを告げたためにご契約者が誤認し、または当店が威迫したためにご契約者が困惑して、クーリング・オフをしなかった場合は、当店が改めて交付する書面（法第48条第1項の書面）を受け取った日から起算して8日を経過するまで、書面または電磁的記録によりクーリング・オフできます。",
      "Nếu tiệm nói sai hoặc gây áp lực khiến khách không hủy, khách có thêm 8 ngày kể từ ngày nhận giấy mới do tiệm giao lại.",
      "If we gave wrong information or put pressure on you and you did not cancel for that reason, you have 8 days from the day you receive a new document from us.")}</li>
    <li>${T("クーリング・オフは、書面または電磁的記録による通知を発した時に効力を生じます。", "Việc hủy có hiệu lực ngay lúc khách gửi thông báo.", "Cancellation takes effect when you send the notice.")}</li>
    <li>${T("クーリング・オフがあった場合、当店は損害賠償または違約金を請求できません。すでに施術が行われていても、その対価その他の金銭を請求できません。", "Khi khách hủy, tiệm không được đòi bồi thường, tiền phạt, hay tiền các buổi đã làm.", "We may not claim damages, a penalty, or payment for any visits already given.")}</li>
    <li>${T("この契約に関連して当店が受け取った金銭は、速やかに全額を返還します（返金の費用は当店が負担します）。", "Tiệm hoàn lại toàn bộ tiền đã nhận, sớm nhất có thể; phí chuyển tiệm chịu.", "We promptly refund everything we have received, at our cost.")}</li>
    <li>${T("当店は、この契約に関連する商品の販売・その代理・媒介を行っていません。", "Tiệm không bán kèm sản phẩm nào theo hợp đồng này.", "We do not sell or arrange any goods under this contract.")}</li></ol>
    <p>${T(`通知の送り先：${ADDR}　合同会社朝日越南ライフ（${SHOP}）宛／電子メールの場合は ${MAIL}`, "Gửi thông báo tới địa chỉ hoặc email trên.", "Send the notice to the address or email above.")}</p>`;

  const cancel = `<ol>
    <li>${T("すべてのコースは、有効期間内であれば、理由を問わず、将来に向かって解除（中途解約）できます（クーリング・オフの対象となる契約は、その期間が過ぎた後）。お申し出は店頭・電話・電子メールで承ります。", "Gói nào cũng được dừng cho các buổi còn lại khi còn hạn, không cần lý do (gói được hủy 8 ngày: sau khi hết 8 ngày). Báo tại tiệm, qua điện thoại hoặc email.", "You may end any course for the remaining visits within the term, for any reason (for contracts with cooling-off, after that period). Tell us at the shop, by phone or by email.")}</li>
    <li>${T("<b>法令上の上限</b>：特定商取引法の対象となる契約について、当店が請求できる額の上限（これに法定利率による遅延損害金を加えた額）は、施術開始前は2万円、施術開始後は「提供済みの施術の対価」と「2万円または契約残額の10％のいずれか低い額」の合計です。", "<b>Mức trần theo luật</b>: tiệm được thu tối đa (cộng tiền lãi chậm trả theo luật): chưa làm buổi nào thì ¥20,000; đã làm thì tiền các buổi đã làm cộng số thấp hơn giữa ¥20,000 và 10% phần còn lại.", "<b>Legal limit</b>: the most we may charge (plus statutory late interest): ¥20,000 before the first visit; after that, the price of visits received plus the lower of ¥20,000 or 10% of the remaining contract value.")}</li>
    <li>${T("<b>当店の解約手数料（特約）</b>：A・Bのコースは解約手数料をいただきません。Cのプログラムは、第4回の施術開始前まで解約手数料をいただきません。第4回の施術開始後は、「2万円」と「契約残額の10％」のいずれか低い額（1円未満切捨て）を解約手数料とします。法令によりこれを下回る上限が適用されるときは、その額を上限とします。", "<b>Phí hủy của tiệm</b>: gói A, B không thu phí hủy. Gói C không thu phí nếu dừng trước khi bắt đầu lần thứ 4; từ lần thứ 4 thu số thấp hơn giữa ¥20,000 và 10% phần còn lại. Nếu luật quy định mức trần thấp hơn thì theo mức đó.", "<b>Our cancellation fee</b>: no cancellation fee for A and B. For C, no fee if you stop before the 4th visit begins; after that, the lower of ¥20,000 or 10% of the remaining contract value. If the law sets a lower limit, that limit applies.")}</li>
    <li>${T("精算：「提供済みの施術の対価」は、契約書面に記載した各施術の契約単価を、実際に提供した施術の分だけ合計した額です。「契約残額」は、コース代金から提供済みの施術の対価を引いた額です。お支払い済みの額から、提供済みの施術の対価と解約手数料を引いた額を、解約のお申し出を受けた日から速やかに、遅くとも14日以内にご返金します（現金・振込、またはご利用の決済の取消し。費用は当店負担）。不足するときは、差額だけをお支払いいただきます（Cの残金を一括でお支払いいただくことはありません）。", "Quyết toán: tiền các buổi đã làm = cộng đơn giá ghi trong hợp đồng của từng buổi đã làm. Tiệm hoàn số tiền đã nhận trừ tiền các buổi đã làm và phí hủy (nếu có), sớm nhất có thể, chậm nhất 14 ngày kể từ ngày khách báo dừng. Nếu chưa đủ, khách chỉ trả phần thiếu (gói C không phải trả hết phần còn lại).", "Settlement: visits received are the sum of the contract unit prices of the visits actually given. We refund promptly, and within 14 days of your request at the latest, what you have paid, less visits received and the fee (if any). If the amount paid is not enough, you pay only the difference (for C, not the whole balance).")}</li></ol>`;

  const terms = `<ol class="terms">
    <li>${T("<b>ご利用</b>：コースは、施術を受ける方ご本人のみ、1日1回ご利用いただけます。譲渡・貸与はできません。", "<b>Người dùng</b>: chỉ người đứng tên, mỗi ngày 1 lần, không chuyển nhượng.", "<b>Use</b>: for the named person only, once a day. Not transferable.")}</li>
    <li>${T("<b>有効期間</b>：契約書面に記載した満了日までです。お客様のご都合で満了したときは、原則として未利用分のご利用・ご返金はできません。満了前にお申し出いただいた中途解約の精算と、法令で認められた権利は、満了後も失われません。", "<b>Thời hạn</b>: đến hết ngày ghi trong hợp đồng. Khách để quá hạn vì lý do riêng thì về nguyên tắc không dùng tiếp, không hoàn tiền. Khách đã báo dừng trước ngày hết hạn vẫn được quyết toán; quyền theo luật vẫn giữ nguyên.", "<b>Term</b>: until the end date in the contract. If it ends for your own reasons, in principle unused visits can no longer be used or refunded. Cancellations requested before the end date are still settled, and your legal rights remain.")}</li>
    <li>${T("<b>延長</b>：妊娠・病気・けが・転勤などで通うことが難しいときは、事情に応じて期間を延長します。それ以外は、満了前のお申し出により1回限り、1か月延長します。延長後の満了日は書面に記入します。", "<b>Gia hạn</b>: mang thai, bệnh, bị thương, chuyển công tác…: gia hạn tùy tình hình. Lý do khác: báo trước ngày hết hạn, được gia hạn 1 lần, 1 tháng. Ngày mới ghi vào giấy.", "<b>Extension</b>: pregnancy, illness, injury, job transfer and similar: we extend to suit. Otherwise one extension of 1 month if you ask before the end date. The new date is written in.")}</li>
    <li>${T("<b>当店の都合・災害など</b>：期間内に施術を提供できないときは、日程の振替または期間の延長を行います。合意に至らないとき、当店が営業を終えるときは、未提供分を返金します。", "<b>Do tiệm, thiên tai</b>: không làm được trong thời hạn thì đổi ngày hoặc gia hạn. Không thỏa thuận được, hoặc tiệm ngừng kinh doanh, tiệm hoàn tiền phần chưa làm.", "<b>Our reasons, disasters</b>: if we cannot give a visit within the term, we offer another date or an extension. If we cannot agree, or if we close the business, we refund the visits not given.")}</li>
    <li>${T("<b>遅刻・無断キャンセル</b>：ご予約の開始時刻から30分を過ぎてもご来店がないときは、当日のご予約を取り消し、別の日をご案内します。施術を行わなかった回は利用回数に数えず、キャンセル料もいただきませんが、有効期間は延びません。ご連絡なくご来店がなかったときは、以後のご予約を1件ずつ承ります（急病・災害・交通機関の遅れなど、やむを得ない事情を除きます）。", "<b>Đến trễ, không đến</b>: quá giờ hẹn 30 phút chưa đến thì lịch hôm đó bị hủy, tiệm xếp ngày khác. Buổi chưa làm không bị trừ, không thu phí hủy, nhưng thời hạn không kéo dài. Không báo mà không đến: từ đó mỗi lần chỉ nhận 1 lịch hẹn (trừ bệnh gấp, thiên tai, tàu trễ và lý do bất khả kháng).", "<b>Late arrival, no-show</b>: if you have not arrived 30 minutes after the start time, that day's booking is cancelled and we offer another day. A visit not given is not counted as used and there is no fee, but the term is not extended. After a no-show without notice we take one booking at a time (except illness, disaster, transport delays and other unavoidable reasons).")}</li>
    <li>${T("<b>Cの残金</b>：第3回の施術後、第4回の施術前までにお支払いください。ご入金の確認をもって第4回以降のご予約を確定します。", "<b>Phần còn lại của gói C</b>: trả sau lần 3, trước lần 4. Lịch từ lần 4 được chốt khi tiệm nhận tiền.", "<b>Balance for C</b>: pay after the 3rd and before the 4th visit. Bookings from the 4th visit are confirmed on payment.")}</li>
    <li>${T("<b>年齢</b>：施術を受ける方が18歳未満のときは、親権者または未成年後見人の方がご契約者となります。15歳未満の方は、毎回の同伴もお願いします。光ムダ毛ケアは7歳以上、VIOは16歳以上の方が対象です。", "<b>Tuổi</b>: dưới 18 tuổi thì cha mẹ hoặc người giám hộ đứng tên hợp đồng; dưới 15 tuổi lần nào cũng phải đi cùng. Triệt lông từ 7 tuổi, vùng VIO từ 16 tuổi.", "<b>Age</b>: under 18, a parent or legal guardian is the contracting party; under 15, they must also come to every visit. Light hair care from age 7, VIO from age 16.")}</li>
    <li>${T("<b>健康状態</b>：既往歴・服薬・アレルギー・妊娠・日焼け・お肌の変化は、毎回の施術前にお知らせください。光ムダ毛ケアは事前に問診とパッチテストを行い、妊娠中・授乳中の方はご利用いただけません。安全のため施術を見合わせるときは、理由をご説明し、日程の振替または未提供分の精算をご案内します。お知らせがなかったこと、または事実と違うお申し出によって生じた損害は、当店に故意または過失がないかぎり、当店は責任を負いません（当店にも過失があるときは、法令に従って責任を負います）。", "<b>Sức khỏe</b>: trước mỗi lần làm, báo cho tiệm biết bệnh từng có, thuốc đang dùng, dị ứng, mang thai, cháy nắng, thay đổi trên da. Triệt lông: hỏi sức khỏe và thử trên vùng da nhỏ trước; không nhận khách đang mang thai, cho con bú. Nếu phải hoãn vì an toàn, tiệm nói rõ lý do, đổi ngày hoặc quyết toán phần chưa làm. Thiệt hại do khách không báo hoặc báo sai: tiệm không chịu trách nhiệm, trừ khi tiệm cố ý hoặc có lỗi (tiệm cũng có lỗi thì chịu trách nhiệm theo luật).", "<b>Health</b>: before every visit, tell us about medical history, medication, allergies, pregnancy, sunburn and any change in your skin. Light hair care: a health check sheet and patch test come first; not available during pregnancy or breastfeeding. If we postpone for safety, we explain why and offer another date or a settlement. We are not liable for harm caused by information you did not give or gave incorrectly, unless we acted intentionally or negligently, in which case we are liable as the law provides.")}</li>
    <li>${T("<b>施術の性質</b>：当店の施術は美容を目的としたもので、医療行為ではありません。感じ方・仕上がりには個人差があり、特定の結果を保証するものではありません。施術後に強い痛みや水ぶくれなどが出たときは、速やかに医療機関を受診し、当店にもご連絡ください。", "<b>Tính chất dịch vụ</b>: đây là dịch vụ làm đẹp, không phải y tế. Cảm nhận và kết quả mỗi người mỗi khác, tiệm không bảo đảm kết quả cụ thể. Sau khi làm nếu đau nhiều, phồng rộp… hãy đi khám ngay và báo tiệm.", "<b>Nature of the service</b>: for beauty, not medical care. Results and how it feels differ from person to person, and no particular result is guaranteed. If you have strong pain or blisters after a visit, see a doctor promptly and let us know.")}</li>
    <li>${T("<b>当店からの解除</b>：暴力・脅迫・性的な言動など安全を害する重大な行為があったとき、または暴力団その他の反社会的勢力に当たることが分かったときは、当店は施術を中止し、契約を解除できます。未提供分は、法令とこの契約にもとづいて精算します。", "<b>Tiệm chấm dứt</b>: nếu có bạo lực, đe dọa, lời nói hay hành vi tình dục, hoặc phát hiện thuộc tổ chức tội phạm, tiệm được dừng làm và chấm dứt hợp đồng. Phần chưa làm quyết toán theo luật và hợp đồng này.", "<b>Termination by us</b>: in case of violence, threats, sexual behaviour or other serious conduct that endangers safety, or links to organised crime, we may stop the service and end the contract. Visits not given are settled under the law and this contract.")}</li>
    <li>${T("<b>個人情報・写真</b>：お預かりした情報は、契約・予約の管理、施術の安全確保、精算、お問い合わせへの対応だけに使います。写真の広告・SNSへの掲載は、別に同意をいただいた場合に限ります。同意は任意で、料金は変わりません。", "<b>Thông tin cá nhân, ảnh</b>: chỉ dùng để quản lý hợp đồng, lịch hẹn, an toàn khi làm, quyết toán và trả lời khách. Chỉ đăng ảnh khi khách đồng ý riêng; đồng ý hay không là tùy khách, giá không đổi.", "<b>Personal information, photos</b>: used only to manage the contract and bookings, for safety, settlement and answering you. Photos are published only with your separate consent, which is optional and does not change the price.")}</li></ol>`;

  const hozen = T("<b>前受金の保全措置：なし。</b>お預かりしたコース代金について、銀行保証・信託などの措置は講じていません。", "<b>Biện pháp bảo đảm tiền trả trước: không có</b> (không có bảo lãnh ngân hàng hay ủy thác).", "<b>Protection of advance payments: none</b> (no bank guarantee or trust).");
  const kanren = T("<b>購入が必要な商品（関連商品）：なし。</b>", "<b>Sản phẩm bắt buộc mua: không có.</b>", "<b>Goods you must buy: none.</b>");

  // Airペイ加盟店規約 第29条・QR決済特約 (đọc 21/12/2026): gói > ¥50,000 không quẹt thẻ; gói nhỏ quẹt thẻ được vì ≤ 1 năm, có điều khoản dừng và hoàn đủ khi chưa làm; QR không dùng cho gói nhiều buổi.
  const pays = T("A・B：ご契約時に全額。契約総額5万円以下は現金・銀行振込・クレジットカード（一括払いのみ）、5万円を超える場合は現金・銀行振込。分割払い・リボ払い・電子マネー・QRコード決済はご利用いただけません。<br>C：ご契約時に35％、第3回の施術後・第4回の施術前までに残りの65％。現金・銀行振込。",
    "A, B: trả hết khi ký. Tổng từ ¥50,000 trở xuống: tiền mặt, chuyển khoản, thẻ tín dụng (trả 1 lần); trên ¥50,000: tiền mặt, chuyển khoản. Không nhận trả góp, tiền điện tử, mã QR. C: 35% khi ký, 65% sau lần 3 trước lần 4, tiền mặt hoặc chuyển khoản.",
    "A, B: in full at signing. Up to ¥50,000: cash, bank transfer or credit card (one payment); over ¥50,000: cash or bank transfer. No installments, e-money or QR payment. C: 35% at signing, 65% after the 3rd and before the 4th visit, by cash or bank transfer.");

  const readRed = (ja, vi, en) => `<div class="red read"><b>${T(ja, vi, en)}</b></div>`;
  const ref = S ? `<p class="note" lang="${S}">${S === "vi" ? "Bản tiếng Nhật là bản chính; chữ tiếng Việt để tham khảo." : "The Japanese text is the official version; the English is for reference."}</p>` : "";

  const gaiyo = `<section class="doc gaiyo">
  <div class="topline"><span>${I("交付日", "Ngày giao", "Date given")}：${ymd}</span><span>${I("お客様", "Khách", "Customer")}：${f("m")}様</span><span>${I("説明担当者", "Người giải thích", "Explained by")}：${f("m")}</span></div>
  <h1>${I("コース契約の概要書面", "Bản tóm tắt trước khi ký", "Summary before signing")}</h1>
  <p class="sub">ご契約の前にお渡しします。特定継続的役務提供契約に当たる場合は、特定商取引法第42条第1項にもとづく書面です。</p>
  ${readRed("ご契約の前に、この書面の内容を十分にお読みください。", "Hãy đọc kỹ giấy này trước khi ký.", "Please read this document carefully before you sign.")}
  <p>${T("期間が1か月を超え、総額が5万円を超えるコースは、特定商取引法の「特定継続的役務提供（エステティック）」に当たり、クーリング・オフの対象です。中途解約はすべてのコースでできます。", "Gói dài hơn 1 tháng và trên ¥50,000 thuộc Luật giao dịch thương mại đặc định. Quyền hủy trong 8 ngày chỉ dành cho các gói này; dừng giữa chừng thì gói nào cũng được.", "Courses over 1 month and over ¥50,000 fall under the Act on Specified Commercial Transactions. Cooling-off applies to these courses; any course can be ended early.")}</p>
  ${ref}
  ${h2(1, "事業者", "Bên cung cấp", "Service provider")}${company}
  ${h2(2, "役務の内容・提供期間・金額（税込）", "Dịch vụ · thời hạn · giá (đã gồm thuế)", "Services, term and price (tax included)")}
  <table class="courses"><colgroup><col style="width:27%"><col><col style="width:12%"><col style="width:17%"></colgroup>
    <tr><th>${I("コース", "Gói", "Course")}</th><th>${I("内容", "Nội dung", "Contents")}</th><th>${I("有効期間", "Thời hạn", "Valid")}</th><th>${I("コース代金", "Giá gói", "Price")}</th></tr>
    <tr><td><b>A</b> ${I("フェイシャル5回コース", "Da mặt 5 lần", "Facial, 5 visits")}</td><td>${T("選んだフェイシャルを5回。同じメニュー5回分の単品料金の合計から12％OFF", "5 lần cùng một món đã chọn, giảm 12% so với giá lẻ × 5", "The facial you choose, 5 visits, 12% off the single price")}</td><td>6か月</td><td>${yen(A[0])}〜${yen(A[1])}</td></tr>
    <tr><td><b>B</b> ${I("光ムダ毛ケア6回コース", "Triệt lông 6 lần", "Light hair care, 6 visits")}</td><td>${T("選んだ部位を6回（大人・キッズ・メンズ）。同じ部位6回分の単品料金の合計から12％OFF", "6 lần cho vùng đã chọn (người lớn, bé gái, nam), giảm 12% so với giá lẻ × 6", "The area you choose, 6 visits (adult, kids, men), 12% off the single price")}</td><td>12か月</td><td>${yen(B[0])}〜${yen(B[1])}</td></tr>
    ${PRIVE.map((p) => `<tr><td><b>${p.no}</b> ${name(p.it)}</td><td>${priveContent(p)}（全${p.n}回）</td><td>${p.months}か月</td><td>${yen(p.it.price)}<br><small>${yen(p.first)}＋${yen(p.rest)}</small></td></tr>`).join("\n    ")}
  </table>
  <p>${T("有効期間はご契約日から数えます。施術は当店で、ご予約のうえスタッフが行います。フェイシャルはクレンジング・保湿・パック・ハンドトリートメント、光ムダ毛ケアは光を用いた美容機器でムダ毛を目立ちにくくするケアです。", "Thời hạn tính từ ngày ký. Làm tại tiệm theo lịch hẹn. Da mặt: làm sạch, cấp ẩm, mặt nạ, thư giãn bằng tay; triệt lông: dùng máy ánh sáng làm đẹp cho lông mờ đi.", "The term runs from the contract date. Visits take place at our shop by appointment. Facials: cleansing, moisture, masks, hand treatment. Light hair care: a beauty light device that makes hair less noticeable.")}</p>
  ${h2(3, "ご検討中のコースと概算額", "Gói đang cân nhắc và số tiền dự tính", "The course you are considering")}
  <table><tr><td class="h">${cb}A ${cb}B ${cb}C-1 ${cb}C-2 ${cb}C-3　${I("メニュー・部位", "Món · vùng", "Menu / area")}：${f("l")}　${I("回数", "Số lần", "Visits")}：${f("s")}回<br>${I("概算額（税込）", "Dự tính (gồm thuế)", "Estimate (tax incl.)")}：¥${f("m")}　${I("入会金・年会費・その他の費用", "Phí nhập hội, phí năm, phí khác", "Joining, annual or other fees")}：¥0<br>${I("一体として契約するほかのコース", "Gói khác bán chung", "Courses sold together")}：${f("m")}　${I("合計の概算額", "Tổng dự tính", "Estimated total")}：¥${f("m")}</td></tr></table>
  ${h2(4, "お支払いの時期・方法", "Khi nào trả, trả bằng gì", "When and how to pay")}<p>${pays}</p>
  ${h2(5, "関連商品・前受金の保全", "Sản phẩm kèm · tiền trả trước", "Goods and advance payments")}<p>${kanren}${S ? "</p><p>" : "　"}${hozen}</p>
  ${h2(6, "特約", "Điều khoản riêng", "Special terms")}${terms}
  <div class="red"><h2>7．${I("クーリング・オフ（特定商取引法第48条）", "Hủy trong 8 ngày", "Cooling-off, 8 days")}</h2>${coolingOff}</div>
  ${h2(8, "中途解約（特定商取引法第49条）", "Dừng giữa chừng", "Ending the course early")}${cancel}
  </section>`;

  const priveUnits = (p) => p.st.map((s) => `<li><span>${name(s.it)} ${s.it.min}分 ×${s.x}回</span><span>${yen(s.unit)}</span></li>`).join("");
  // Ví dụ quyết toán, tính bằng số thật của gói C-1 và gói B toàn thân
  const c1 = PRIVE[0], u = c1.st[0].unit, r5 = c1.it.price - u * 5, fee = Math.min(20000, Math.floor(r5 * 0.1));
  const body = byCode("C1-19"), bu = Math.floor(body.six / 6);
  const ex = `<table class="ex"><colgroup><col><col style="width:14%"><col style="width:14%"><col style="width:12%"><col style="width:14%"></colgroup>
    <tr><th>${I("精算の例", "Ví dụ quyết toán", "Example")}</th><th>${I("お支払い済み", "Đã trả", "Paid")}</th><th>${I("施術の対価", "Đã làm", "Received")}</th><th>${I("手数料", "Phí hủy", "Fee")}</th><th>${I("ご返金", "Hoàn lại", "Refund")}</th></tr>
    <tr><td>B ${name(body)}・${I("2回後", "sau 2 lần", "after 2 visits")}</td><td class="num">${yen(body.six)}</td><td class="num">${yen(bu * 2)}</td><td class="num">¥0</td><td class="num">${yen(body.six - bu * 2)}</td></tr>
    <tr><td>C-1 ${name(c1.st[0].it)}・${I("3回後", "sau 3 lần", "after 3")}</td><td class="num">${yen(c1.first)}</td><td class="num">${yen(u * 3)}</td><td class="num">¥0</td><td class="num">${yen(c1.first - u * 3)}</td></tr>
    <tr><td>C-1 ${name(c1.st[0].it)}・${I("5回後", "sau 5 lần", "after 5")}</td><td class="num">${yen(c1.it.price)}</td><td class="num">${yen(u * 5)}</td><td class="num">${yen(fee)}</td><td class="num">${yen(r5 - fee)}</td></tr></table>`;

  const keiyaku = `<section class="doc keiyaku">
  <div class="topline"><span>${cb}${I("お客様控え", "Bản của khách", "Customer copy")}　${cb}${I("店舗控え", "Bản của tiệm", "Shop copy")}</span><span>${I("契約番号", "Số hợp đồng", "Contract no.")}：${f("m")}</span></div>
  <h1>${I("コース契約書（契約書面）", "Hợp đồng gói dịch vụ", "Course contract")}</h1>
  <p class="sub">ご契約の締結後、遅滞なくお渡しします。特定継続的役務提供契約に当たる場合は、特定商取引法第42条第2項にもとづく書面です。</p>
  ${readRed("この書面の内容を十分にお読みください。", "Hãy đọc kỹ giấy này.", "Please read this document carefully.")}
  ${ref}
  ${h2(1, "契約日・担当者", "Ngày ký · người phụ trách", "Contract date and staff")}
  <table class="kv"><colgroup><col style="width:19%"><col style="width:31%"><col style="width:22%"><col></colgroup>
    <tr><th>${I("契約締結日", "Ngày ký", "Contract date")}</th><td class="h">${ymd}</td><th>${I("契約を担当した者の氏名", "Nhân viên ký", "Staff in charge")}</th><td></td></tr>
    <tr><th>${I("概要書面の交付日", "Ngày giao bản tóm tắt", "Summary given on")}</th><td class="h">${ymd}</td><th>${I("本書面の交付日", "Ngày giao giấy này", "This document given on")}</th><td>${ymd}</td></tr></table>
  ${h2(2, "事業者", "Bên cung cấp", "Service provider")}${company}
  ${h2(3, "ご契約者・施術を受ける方", "Người ký · người làm dịch vụ", "Contracting party and client")}
  <table class="kv"><colgroup><col style="width:19%"><col style="width:35%"><col style="width:15%"><col></colgroup>
    <tr><th>${I("施術を受ける方（フリガナ）", "Người làm dịch vụ", "Client")}</th><td class="h2r"></td><th>${I("生年月日", "Ngày sinh", "Date of birth")}</th><td>${ymd}（${f("s")}歳）</td></tr>
    <tr><th>${I("住所", "Địa chỉ", "Address")}</th><td class="h">〒</td><th>${I("電話番号", "Điện thoại", "Phone")}</th><td></td></tr>
    <tr><th>${T("18歳未満のとき：ご契約者（親権者・未成年後見人）", "Dưới 18 tuổi: cha mẹ, người giám hộ ký", "Under 18: parent or guardian signs")}</th><td class="h2r">${I("氏名", "Tên", "Name")}：<br>${I("続柄", "Quan hệ", "Relationship")}：</td><th>${I("住所・電話番号", "Địa chỉ · điện thoại", "Address · phone")}</th><td>${cb}${I("上と同じ", "như trên", "same as above")}</td></tr>
    <tr><td colspan="4">${cb}${T("【18歳未満のとき】施術の内容・リスク・回数・金額の説明を受け、本人が希望していることを確かめたうえで、施術を受けることに同意します。", "[Dưới 18 tuổi] Tôi đã nghe giải thích nội dung, rủi ro, số lần, số tiền, đã hỏi và chính người làm muốn làm; tôi đồng ý.", "[Under 18] I have been told about the contents, risks, number of visits and price, have confirmed that the client wants this, and I consent.")}</td></tr></table>
  ${h2(4, "役務の種類・内容・回数・金額（税込）", "Dịch vụ · số lần · số tiền (gồm thuế)", "Services, visits and price (tax included)")}
  <table class="courses"><colgroup><col><col style="width:8%"><col style="width:23%"><col style="width:22%"></colgroup>
    <tr><th>${I("コース（1枚に1コース✓）", "Gói (mỗi tờ 1 gói)", "Course (one per sheet)")}</th><th>${I("回数", "Số lần", "Visits")}</th><th>${I("コース代金", "Giá gói", "Price")}</th><th>${I("契約単価（1回・精算の基準）", "Đơn giá mỗi lần", "Unit price")}</th></tr>
    <tr><td>${cb}<b>A</b> ${I("フェイシャル5回コース", "Da mặt 5 lần", "Facial, 5 visits")}<br>${I("メニュー", "Món", "Menu")}：${f("m")}　${I("1回約", "mỗi lần", "each")}${f("s")}分</td><td>5回</td><td>¥${f("m")}</td><td>¥${f()}（÷5）</td></tr>
    <tr><td>${cb}<b>B</b> ${I("光ムダ毛ケア6回コース", "Triệt lông 6 lần", "Light hair care, 6 visits")}　${cb}${I("大人", "người lớn", "adult")} ${cb}${I("キッズ", "bé gái", "kids")} ${cb}${I("メンズ", "nam", "men")}<br>${I("部位", "Vùng", "Area")}：${f("m")}　${I("1回約", "mỗi lần", "each")}${f("s")}分</td><td>6回</td><td>¥${f("m")}</td><td>¥${f()}（÷6）</td></tr>
    ${PRIVE.map((p) => `<tr><td colspan="4" class="pv"><div><b>${cb}${p.no} ${name(p.it)}</b><span>${p.n}回</span><b>${yen(p.it.price)}</b><small>${I("契約時", "khi ký", "at signing")} ${yen(p.first)}／${I("3回目のあと", "sau lần 3", "after 3rd")} ${yen(p.rest)}</small></div><ul>${priveUnits(p)}</ul></td></tr>`).join("\n    ")}
  </table>
  <table class="kv"><colgroup><col style="width:19%"><col></colgroup>
    <tr><th>${I("お支払いいただく額の明細と合計", "Chi tiết và tổng phải trả", "Itemised total")}</th><td>${I("コース代金", "giá gói", "course")} ¥${f()} ＋ ${I("入会金", "phí nhập hội", "joining")} ¥0 ＋ ${I("年会費", "phí năm", "annual")} ¥0 ＋ ${I("関連商品代", "sản phẩm", "goods")} ¥0 ＋ ${I("その他", "khác", "other")} ¥0 ＝ <span class="nw"><b>${I("合計", "Tổng", "Total")} ¥</b>${f()}</span></td></tr>
    <tr><th>${I("一体として契約するほかのコース", "Gói khác bán chung", "Courses sold together")}</th><td>${cb}${I("なし", "không", "none")}　${cb}${I("あり", "có", "yes")}：${f("m")}　${I("契約番号", "số hợp đồng", "contract no.")} ${f("m")}　${I("合計", "tổng", "total")} ¥${f("m")}<br>${T("合わせて提供期間が1か月を超え、契約総額が5万円を超えるときは、その契約全体がクーリング・オフの対象です。", "Cộng lại dài hơn 1 tháng và trên ¥50,000 thì cả giao dịch được hủy trong 8 ngày.", "If together they run over 1 month and over ¥50,000, cooling-off applies to the whole deal.")}</td></tr></table>
  <p class="note">${T("契約単価は1円未満を切り捨てます。A・Bはコース代金÷回数、Cは単品料金×コース代金÷単品合計です。切り捨てた端数は最終回の対価に含みます。提供の方法：当店での対面による施術（予約制）。施術を行う者の資格等に関する特約はありません。", "Đơn giá bỏ phần lẻ dưới ¥1 (phần lẻ tính vào buổi cuối). A, B: giá gói ÷ số lần. C: giá lẻ × giá gói ÷ tổng giá lẻ. Cách cung cấp: làm trực tiếp tại tiệm, theo lịch hẹn. Không có thỏa thuận riêng về bằng cấp người làm.", "Unit prices are rounded down to ¥1; the remainder is included in the last visit. A, B: price ÷ visits. C: single price × course price ÷ total of single prices. Provided in person at our shop, by appointment. No special agreement on staff qualifications.")}</p>
  ${h2(5, "お支払いの時期・方法", "Khi nào trả, trả bằng gì", "Payment")}
  <table class="kv"><colgroup><col style="width:19%"><col><col style="width:37%"></colgroup>
    <tr><th>${I("ご契約時", "Khi ký", "At signing")}</th><td class="h">¥${f("m")}（${ymd}）</td><td>${cb}${I("現金", "tiền mặt", "cash")} ${cb}${I("銀行振込", "chuyển khoản", "transfer")} ${cb}${I("クレジットカード", "thẻ", "card")}（${I("一括払いのみ。契約総額5万円以下のA・B", "trả 1 lần, chỉ A, B tổng ≤ ¥50,000", "one payment, A, B up to ¥50,000 in total")}）</td></tr>
    <tr><th>${I("Cの残金", "Phần còn lại (C)", "Balance (C)")}</th><td class="h">¥${f("m")}（${I("第3回の施術後・第4回の施術前まで", "sau lần 3, trước lần 4", "after 3rd, before 4th visit")}）</td><td>${cb}${I("現金", "tiền mặt", "cash")} ${cb}${I("銀行振込", "chuyển khoản", "transfer")}　${I("受領日", "ngày nhận", "received")} ${f("s")}/${f("s")}</td></tr></table>
  ${h2(6, "提供期間（有効期間）", "Thời hạn", "Term")}
  <table class="kv"><colgroup><col style="width:19%"><col></colgroup>
    <tr><th>${I("期間", "Từ – đến", "From – to")}</th><td class="h">${ymd} 〜 ${ymd}　<small>A 6か月／B 12か月／${PRIVE.map((p) => `${p.no} ${p.months}か月`).join("／")}</small></td></tr>
    <tr><th>${I("延長したとき", "Nếu gia hạn", "If extended")}</th><td class="h">${I("新しい満了日", "Ngày mới", "New end date")} ${ymd}　${I("理由", "Lý do", "Reason")} ${f("m")}　${I("担当", "Phụ trách", "Staff")} ${f()}</td></tr></table>
  <div class="red"><h2>7．${I("クーリング・オフ（特定商取引法第48条）", "Hủy trong 8 ngày", "Cooling-off, 8 days")}</h2>${coolingOff}</div>
  ${h2(8, "中途解約（特定商取引法第49条）", "Dừng giữa chừng", "Ending the course early")}${cancel}${ex}
  ${h2(9, "関連商品・前受金の保全", "Sản phẩm kèm · tiền trả trước", "Goods and advance payments")}<p>${kanren}${S ? "</p><p>" : "　"}${hozen}</p>
  ${h2(10, "特約", "Điều khoản riêng", "Special terms")}${terms}
  <div class="keep">${h2(11, "署名", "Chữ ký", "Signatures")}
  <p>${T("上記の内容で契約を締結しました。本書を2通作成し、それぞれ1通を保管します。", "Hai bên đồng ý nội dung trên. Lập 2 bản, mỗi bên giữ 1 bản.", "Both parties agree to the above. Two copies are made; each party keeps one.")}</p>
  <table class="sign"><colgroup><col style="width:17%"><col style="width:33%"><col style="width:17%"><col></colgroup>
    <tr><th>${I("ご契約者", "Người ký", "Contracting party")}</th><td><span class="seal">印</span></td><th>${I("事業者", "Bên tiệm", "Provider")}</th><td>合同会社朝日越南ライフ<br>代表社員<span class="seal">印</span></td></tr>
    <tr><th>${T("概要書面の受領", "Đã nhận bản tóm tắt", "Summary received")}</th><td colspan="3">${I("契約締結の前に、概要書面を受け取りました。", "Tôi đã nhận bản tóm tắt trước khi ký.", "I received the summary before signing.")}　${ymd} ${f("s")}時${f("s")}分　${I("署名", "Ký", "Signature")} ${f("m")}</td></tr>
    <tr><th>${T("契約書面の受領", "Đã nhận hợp đồng", "Contract received")}</th><td colspan="3">${I("この契約書面を受け取りました。", "Tôi đã nhận hợp đồng này.", "I have received this contract.")}　${ymd}　${I("署名", "Ký", "Signature")} ${f("m")}</td></tr></table></div>
  </section>`;

  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>コース契約書（概要書面・契約書面）</title>
<!-- Tệp dựng tự động: sửa tools/hop-dong.mjs rồi chạy lại, không sửa tay -->
<style>
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;background:#fff;color:#111;font-family:"Yu Gothic","YuGothic","Meiryo",sans-serif;font-weight:500;font-size:8.3pt;line-height:1.3}
[lang="vi"],[lang="en"]{font-family:"Segoe UI","Noto Sans",sans-serif}
@page{size:A4 portrait;margin:7mm 10mm 10mm;
  @bottom-left{content:"Yume Beauty Spa & Nail";font-family:"Yu Gothic","Meiryo",sans-serif;font-size:8.1pt;color:#333}
  @bottom-right{content:counter(page) " / " counter(pages);font-family:"Yu Gothic","Meiryo",sans-serif;font-size:8.1pt;color:#333}}
@page gaiyo{@bottom-center{content:"概要書面";font-family:"Yu Gothic","Meiryo",sans-serif;font-size:8.1pt;color:#333}}
@page keiyaku{@bottom-center{content:"契約書面";font-family:"Yu Gothic","Meiryo",sans-serif;font-size:8.1pt;color:#333}}
.doc{padding-right:.5mm}.gaiyo{page:gaiyo}.keiyaku{page:keiyaku;break-before:page}
@media screen{body{background:#d9d9d9}.doc{background:#fff;width:210mm;max-width:100%;margin:8mm auto;padding:10mm 12mm}}
.topline{display:flex;justify-content:space-between;gap:2mm 4mm;flex-wrap:wrap;margin:0 0 1.5mm}
h1{font-size:13.5pt;text-align:center;margin:0 0 .5mm;letter-spacing:.04em}
.sub{text-align:center;margin:0 0 1.8mm;font-size:8.2pt}
h2{font-size:9.2pt;margin:1.3mm 0 .6mm;padding:.35mm 2mm;background:#f0ebe7;border-left:3pt solid #8a6a5c;break-after:avoid}
p{margin:0 0 .9mm}
ol{margin:0 0 .6mm;padding-left:5mm}li{margin:0 0 .2mm}
table{width:100%;border-collapse:collapse;table-layout:fixed;margin:0 0 1.2mm;break-inside:avoid}
th,td{border:.6pt solid #555;padding:.45mm 1.4mm;vertical-align:top;text-align:left;overflow-wrap:anywhere}
th{background:#f7f4f1;font-weight:700}
small{font-size:8.1pt}
td.h{height:6.2mm;vertical-align:middle}td.h2r{height:9mm}
.nw{white-space:nowrap}
.pv div{display:flex;flex-wrap:wrap;gap:0 4mm;align-items:baseline}.pv ul{list-style:none;margin:0;padding:0 0 0 5mm;display:grid;grid-template-columns:1fr 1fr;gap:0 6mm}.pv li span:last-child{white-space:nowrap}.pv li{display:flex;justify-content:space-between;gap:2mm;margin:0;border-bottom:.4pt dotted #999}.two .pv ul{grid-template-columns:1fr}
.num{text-align:right;white-space:nowrap}
.l2{display:block;font-size:8.1pt;line-height:1.24;color:#444;font-weight:400}
.i2{font-size:8.1pt;color:#444;font-weight:400;letter-spacing:0}
h1 .i2{font-size:10pt}
.red{border:1.4pt solid #c00;color:#c00;padding:1.2mm 2.2mm;margin:1.5mm 0;break-inside:avoid}
.red h2{background:none;border:0;color:#c00;padding:0;margin:0 0 .6mm}
.red .l2,.red .i2{color:#c00}
.red ol,.red p{margin-bottom:.3mm}
.read{text-align:center;font-size:9.4pt}
.f{display:inline-block;min-width:17mm;border-bottom:.6pt solid #000;height:1.15em;vertical-align:-.2em}
.f.s{min-width:7.5mm}.f.m{min-width:27mm}.f.l{min-width:58mm}
.cb{display:inline-block;width:3mm;height:3mm;border:.7pt solid #000;vertical-align:-.35mm;margin:0 .8mm 0 .3mm}
.seal{float:right;width:11mm;height:11mm;border:.6pt dashed #777;border-radius:50%;text-align:center;line-height:11mm;font-size:8.1pt;color:#777}
.sign td{height:12mm;vertical-align:middle}
.note{font-size:8.1pt;color:#333}
.keep{break-inside:avoid}
body:not(.two) .keiyaku{font-size:8.15pt;line-height:1.2}body:not(.two) .keiyaku h2{margin:.8mm 0 .4mm;font-size:8.8pt}body:not(.two) .keiyaku td.h{height:7.4mm}body:not(.two) .keiyaku td.h2r{height:10.5mm}body:not(.two) .keiyaku .courses tr:nth-child(2) td,body:not(.two) .keiyaku .courses tr:nth-child(3) td{padding-top:1.4mm;padding-bottom:1.2mm;line-height:1.55}body:not(.two) .keiyaku table{margin-bottom:.8mm}body:not(.two) .keiyaku .red{margin:1mm 0;padding:.8mm 2mm}body:not(.two) .keiyaku li{margin:0}
.two{font-size:8.15pt;line-height:1.2}.two .l2{font-size:8.05pt;line-height:1.14}.two .i2{font-size:8.05pt}.two h2{margin:.8mm 0 .4mm;font-size:8.8pt}.two .red{margin:1mm 0;padding:.8mm 2mm}.two li{margin:0}.two table{margin-bottom:.8mm}.two td.h{height:5.4mm}
@media screen and (max-width:600px){.doc{padding:14px;margin:0 0 12px}}
</style></head><body class="${S ? "two" : "one"}">
${gaiyo}
${keiyaku}
</body></html>
`;
}

const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find((p) => fs.existsSync(p));
const jobs = [["ja", null], ["ja-vi", "vi"], ["ja-en", "en"]].map(([k, s]) => {
  const html = path.join(OUT, `hop-dong-${k}.html`);
  fs.writeFileSync(html, render(s));
  if (!CHROME || process.argv.includes("--html")) return Promise.resolve(k);
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "hopdong-"));
  return new Promise((ok, ng) => {
    const c = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${prof}`, "--no-pdf-header-footer", `--print-to-pdf=${path.join(OUT, `hop-dong-${k}.pdf`)}`, pathToFileURL(html).href], { stdio: "ignore" });
    c.on("exit", (code) => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch {} code ? ng(new Error(k + " " + code)) : ok(k); });
  });
});
console.log("Đã xuất", (await Promise.all(jobs)).join(", "), "| Privé phần lẻ:", PRIVE.map((p) => `${p.no} ¥${p.odd}`).join(" "));
