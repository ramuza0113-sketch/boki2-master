window.BokiApp = window.BokiApp || {};
window.BokiApp.questions = window.BokiApp.questions || [];

(function () {
  function pick(arr, useShuffle) {
    if (!useShuffle) return arr[0];
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function fmt(n) {
    return Number(n).toLocaleString("ja-JP");
  }

  window.BokiApp.questions.push(
    /* ================= STAGE 3 追加 (+36問: 各単元 -3〜-6) ================= */
    // 3-1 (+4)
    {
      id: "q-3-1-3", lessonId: "3-1", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "銀行勘定調整表", "第1問対策"], prerequisiteLessons: ["3-1"], hasShuffle: true,
      accountChoices: ["当座預金", "買掛金", "売掛金", "現金", "未払金", "支払手形"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([90000, 140000, 210000], useShuffle);
        return {
          question: `買掛金支払のために小切手 ${fmt(amt)}円 を作成・記帳したが、決算日時点でまだ取引先に渡さず手元に保管していた（未渡小切手）。修正仕訳を答えなさい。`,
          debit: [{ account: "当座預金", amount: amt }],
          credit: [{ account: "買掛金", amount: amt }],
          explanation: `相手に渡していないため、振出時の仕訳（買掛金 / 当座預金）を取り消す逆仕訳を行います。`,
          commonMistake: "「未取付小切手（相手に出したが未換金）」は仕訳不要ですが、「未渡小切手」は修正仕訳が必要です！"
        };
      }
    },
    {
      id: "q-3-1-4", lessonId: "3-1", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "銀行勘定調整表"], prerequisiteLessons: ["3-1"], hasShuffle: true,
      accountChoices: ["水道光熱費", "当座預金", "現金", "未払金", "買掛金", "支払手数料"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([18000, 24000, 32000], useShuffle);
        return {
          question: `銀行口座から水道光熱費 ${fmt(amt)}円 が自動引き落としされていたが、会社に連絡未通知で未記帳であった。修正仕訳を答えなさい。`,
          debit: [{ account: "水道光熱費", amount: amt }],
          credit: [{ account: "当座預金", amount: amt }],
          explanation: `自動引落の未記帳分を追加記録します。`,
          commonMistake: "連絡未通知の項目はすべて会社側の修正仕訳が必要です。"
        };
      }
    },
    {
      id: "q-3-1-5", lessonId: "3-1", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "銀行勘定調整表"], prerequisiteLessons: ["3-1"], hasShuffle: true,
      accountChoices: ["買掛金", "当座預金", "売掛金", "現金", "雑損"],
      maxRows: 1,
      generator: function (useShuffle) {
        const [wrong, right] = pick([[54000, 45000], [72000, 27000], [83000, 38000], [64000, 46000]], useShuffle);
        const diff = wrong - right;
        return {
          question: `買掛金の支払いとして小切手 ${fmt(right)}円 を振り出した際、会社帳簿に誤って ${fmt(wrong)}円 と記帳していた。修正仕訳を答えなさい。`,
          debit: [{ account: "当座預金", amount: diff }],
          credit: [{ account: "買掛金", amount: diff }],
          explanation: `当座預金と買掛金を ${fmt(diff)}円 多めに減らしすぎていたので、逆仕訳で戻します。`,
          commonMistake: `差額の${fmt(diff)}円だけを戻すのがポイントです。`
        };
      }
    },
    {
      id: "q-3-1-6", lessonId: "3-1", stage: 3, level: 2, type: "number",
      tags: ["商業簿記", "銀行勘定調整表", "第2問対策"], prerequisiteLessons: ["3-1"], hasShuffle: true,
      generator: function (useShuffle) {
        const bank = pick([1000000, 1200000], useShuffle);
        const timeOut = 100000;
        const uncashed = 50000;
        const correct = bank + timeOut - uncashed;
        return {
          question: `銀行残高証明書の残高が ${fmt(bank)}円。時間外預入が ${fmt(timeOut)}円、未取付小切手が ${fmt(uncashed)}円 あるとき、正しい当座預金残高（B/S計上額）を求めなさい。`,
          fields: [{ label: "正しい当座預金残高", answer: correct, unit: "円" }],
          explanation: `銀行残高 ${fmt(bank)} ＋ 時間外預入 ${fmt(timeOut)} − 未取付小切手 ${fmt(uncashed)} ＝ ${fmt(correct)}円。`,
          commonMistake: "時間外預入はプラス、未取付小切手はマイナス！"
        };
      }
    },

    // 3-2 (+4)
    {
      id: "q-3-2-3", lessonId: "3-2", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "収益認識", "第1問対策"], prerequisiteLessons: ["3-2"], hasShuffle: true,
      accountChoices: ["売上", "売掛金", "仕入", "買掛金", "支払手数料", "契約負債"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([20000, 30000, 45000], useShuffle);
        return {
          question: `得意先が一定期間に大量購入したことに対する売上割戻（リベート） ${fmt(amt)}円 を、売掛金から減額した。仕訳を答えなさい。`,
          debit: [{ account: "売上", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: `売上割戻は売上の直接控除として「売上 / 売掛金」で処理します。`,
          commonMistake: "割戻を「支払手数料」などで処理しないこと。"
        };
      }
    },
    {
      id: "q-3-2-4", lessonId: "3-2", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "役務収益"], prerequisiteLessons: ["3-2"], hasShuffle: true,
      accountChoices: ["役務原価", "仕掛品", "売掛金", "役務収益", "売上", "売上原価"],
      maxRows: 2,
      generator: function (useShuffle) {
        const rev = pick([300000, 400000], useShuffle);
        const cost = pick([180000, 220000], useShuffle);
        return {
          question: `IT保守サービスが完了し、代金 ${fmt(rev)}円 は掛けとした。なお、このサービスにかかったコスト ${fmt(cost)}円 は仕掛品勘定に集計済みである。収益と原価の仕訳を答えなさい。`,
          debit: [
            { account: "売掛金", amount: rev },
            { account: "役務原価", amount: cost }
          ],
          credit: [
            { account: "役務収益", amount: rev },
            { account: "仕掛品", amount: cost }
          ],
          explanation: `サービス提供完了時に[[役務収益]]と「役務原価」をセットで計上します。`,
          commonMistake: "「売上／売上原価」とペアの対応関係はまったく同じです。"
        };
      }
    },
    {
      id: "q-3-2-5", lessonId: "3-2", stage: 3, level: 2, type: "number",
      tags: ["商業簿記", "収益認識"], prerequisiteLessons: ["3-2"], hasShuffle: true,
      generator: function (useShuffle) {
        const bundle = pick([90000, 180000], useShuffle);
        // 独立販売価格 商品80,000 : 保守20,000 = 4 : 1
        const prod = Math.round(bundle * 0.8);
        const svc = bundle - prod;
        return {
          question: `商品と1年保守サービスをセットで ${fmt(bundle)}円 で販売。独立販売価格の比率が 商品80% : 保守20% のとき、それぞれの履行義務へ配分する取引価格を求めなさい。`,
          fields: [
            { label: "商品への配分額", answer: prod, unit: "円" },
            { label: "保守サービスへの配分額", answer: svc, unit: "円" }
          ],
          explanation: `独立販売価格比で按分します。商品＝${fmt(prod)}円、保守＝${fmt(svc)}円。`,
          commonMistake: "セット割引がある場合でも独立販売価格の比率で按分します。"
        };
      }
    },
    {
      id: "q-3-2-6", lessonId: "3-2", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "収益認識"], prerequisiteLessons: ["3-2"],
      question: "「検収基準」を採用している会社が商品を発送したが、決算日時点で相手先の検収がまだ終わっていない場合、売上を計上しますか？",
      options: ["発送した時点で売上計上する", "検収が終わっていないので当期の売上には計上しない"],
      answerIndex: 1,
      explanation: "検収基準では「相手が検収を完了してOKを出した日」に収益を認識します。",
      commonMistake: "出荷基準・引渡基準・検収基準のどの基準が指定されているかを最初に読みましょう。"
    },

    // 3-3 (+4)
    {
      id: "q-3-3-3", lessonId: "3-3", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "電子記録債権", "第1問対策"], prerequisiteLessons: ["3-3"], hasShuffle: true,
      accountChoices: ["電子記録債権", "売掛金", "受取手形", "電子記録債務", "買掛金", "当座預金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([200000, 350000, 500000], useShuffle);
        return {
          question: `得意先に対する売掛金 ${fmt(amt)}円 の決済について、電子記録債権の発生記録を行った。仕訳を答えなさい。`,
          debit: [{ account: "電子記録債権", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: `紙の手形を受け取るのと同じく、売掛金を[[電子記録債権]]（資産）へ振り替えます。`,
          commonMistake: "受け取る権利が「債権」、払う義務が「債務」です。"
        };
      }
    },
    {
      id: "q-3-3-4", lessonId: "3-3", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "不渡手形", "第1問対策"], prerequisiteLessons: ["3-3"], hasShuffle: true,
      accountChoices: ["不渡手形", "受取手形", "現金", "貸倒損失", "売掛金", "支払手数料"],
      maxRows: 2,
      generator: function (useShuffle) {
        const face = pick([150000, 250000, 300000], useShuffle);
        const fee = pick([2000, 3000], useShuffle);
        return {
          question: `所有している受取手形 ${fmt(face)}円 が不渡りとなり、償還請求費用 ${fmt(fee)}円 を現金で支払った。`,
          debit: [{ account: "不渡手形", amount: face + fee }],
          credit: [
            { account: "受取手形", amount: face },
            { account: "現金", amount: fee }
          ],
          explanation: `不渡手形の金額には、額面だけでなく立替えた償還請求費用も含めます。`,
          commonMistake: "償還請求費用を「支払手数料」にせず「不渡手形」に含めるのがルールです。"
        };
      }
    },
    {
      id: "q-3-3-5", lessonId: "3-3", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "クレジット売掛金", "第1問対策"], prerequisiteLessons: ["3-3"], hasShuffle: true,
      accountChoices: ["クレジット売掛金", "支払手数料", "売上", "売掛金", "現金", "当座預金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const sale = pick([100000, 200000, 300000], useShuffle);
        const fee = Math.round(sale * 0.05);
        return {
          question: `商品 ${fmt(sale)}円 をクレジットカード決済で販売した。信販会社への手数料（販売代金の5%）は販売時に費用計上する。`,
          debit: [
            { account: "クレジット売掛金", amount: sale - fee },
            { account: "支払手数料", amount: fee }
          ],
          credit: [{ account: "売上", amount: sale }],
          explanation: `販売時に手数料5%（${fmt(fee)}円）を「支払手数料」で計上し、残額を「クレジット売掛金」にします。`,
          commonMistake: "手数料は入金時ではなく「販売時」に計上します。"
        };
      }
    },
    {
      id: "q-3-3-6", lessonId: "3-3", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "手形裏書"], prerequisiteLessons: ["3-3"], hasShuffle: true,
      accountChoices: ["買掛金", "受取手形", "支払手形", "電子記録債権", "売掛金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([120000, 180000, 240000], useShuffle);
        return {
          question: `仕入先への買掛金 ${fmt(amt)}円 の支払いとして、得意先から受け取っていた約束手形を裏書譲渡した。`,
          debit: [{ account: "買掛金", amount: amt }],
          credit: [{ account: "受取手形", amount: amt }],
          explanation: `手持ちの[[受取手形]]を譲るため、貸方を「受取手形」として資産を減らします。`,
          commonMistake: "新しく振り出したわけではないので貸方は「支払手形」ではありません。"
        };
      }
    },

    // 3-4 (+4)
    {
      id: "q-3-4-3", lessonId: "3-4", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "減価償却", "月割計算", "第1問対策"], prerequisiteLessons: ["1-5", "3-4"], hasShuffle: true,
      accountChoices: ["減価償却費", "減価償却累計額", "備品", "固定資産売却損", "修繕費"],
      maxRows: 1,
      generator: function (useShuffle) {
        const cost = pick([600000, 900000, 1200000], useShuffle);
        const annual = cost / 5; // 5年定額残存0
        const months = pick([6, 9, 3], useShuffle);
        const dep = Math.round(annual * months / 12);
        return {
          question: `当期の決算日より ${months}か月前に取得した備品（取得原価 ${fmt(cost)}円、耐用年数5年、残存価額ゼロ、定額法・間接法）の決算整理仕訳を答えなさい。`,
          debit: [{ account: "減価償却費", amount: dep }],
          credit: [{ account: "減価償却累計額", amount: dep }],
          explanation: `年間償却額 ${fmt(annual)}円 × ${months} ÷ 12 ＝ ${fmt(dep)}円。`,
          commonMistake: "月割計算を忘れずに、取得月から決算月まで数えましょう。"
        };
      }
    },
    {
      id: "q-3-4-4", lessonId: "3-4", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "減価償却", "生産高比例法"], prerequisiteLessons: ["3-4"], hasShuffle: true,
      accountChoices: ["減価償却費", "減価償却累計額", "車両運搬具", "修繕費"],
      maxRows: 1,
      generator: function (useShuffle) {
        const cost = 1000000;
        const totalKm = 100000;
        const runKm = pick([15000, 20000, 25000], useShuffle);
        const dep = Math.round(cost * runKm / totalKm);
        return {
          question: `車両（取得原価 ${fmt(cost)}円、残存価額ゼロ、総走行可能距離 ${fmt(totalKm)}km）について、生産高比例法（間接法）で減価償却を行う。当期走行距離は ${fmt(runKm)}km。`,
          debit: [{ account: "減価償却費", amount: dep }],
          credit: [{ account: "減価償却累計額", amount: dep }],
          explanation: `${fmt(cost)} × (${fmt(runKm)} ÷ ${fmt(totalKm)}) ＝ ${fmt(dep)}円。`,
          commonMistake: "総走行可能距離が分母、当期走行距離が分子です。"
        };
      }
    },
    {
      id: "q-3-4-5", lessonId: "3-4", stage: 3, level: 2, type: "number",
      tags: ["商業簿記", "200%定率法"], prerequisiteLessons: ["3-4"], hasShuffle: true,
      generator: function (useShuffle) {
        const cost = pick([800000, 1200000], useShuffle);
        // 耐用年数4年 -> 200%定率法 償却率 0.5, 期中6か月使用
        const dep = Math.round(cost * 0.5 * 6 / 12);
        return {
          question: `当期首から6か月経過した日に取得した備品（取得原価 ${fmt(cost)}円、耐用年数4年、200%定率法・償却率0.5）。当期（1年目・6か月分）の減価償却費を求めなさい。`,
          fields: [{ label: "当期の減価償却費", answer: dep, unit: "円" }],
          explanation: `1年目なので取得原価 ${fmt(cost)} × 0.5 × 6/12 ＝ ${fmt(dep)}円。`,
          commonMistake: "耐用年数4年の200%定率法償却率は (1/4)×2＝0.5 です。"
        };
      }
    },
    {
      id: "q-3-4-6", lessonId: "3-4", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "減価償却"], prerequisiteLessons: ["3-4"],
      question: "「耐用年数8年」の固定資産に対する200%定率法の償却率はいくつですか？",
      options: ["0.125", "0.200", "0.250", "0.500"],
      answerIndex: 2,
      explanation: "(1 ÷ 8) × 2 ＝ 0.250（25%）。",
      commonMistake: "定額法の償却率を2倍するだけです。"
    },

    // 3-5 (+4)
    {
      id: "q-3-5-3", lessonId: "3-5", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "固定資産売却", "第1問対策"], prerequisiteLessons: ["3-4", "3-5"], hasShuffle: true,
      accountChoices: ["減価償却累計額", "減価償却費", "当座預金", "固定資産売却益", "固定資産売却損", "備品"],
      maxRows: 3,
      generator: function (useShuffle) {
        const cost = 600000;
        const acc = 300000; // 簿価300,000, 年間償却120,000, 6か月=60,000 -> 売却時簿価240,000
        const dep = 60000;
        const gain = pick([20000, 40000], useShuffle);
        const price = cost - acc - dep + gain;
        return {
          question: `期首から6か月経過時点で備品（取得 ${fmt(cost)}円、期首累計 ${fmt(acc)}円、定額法・残存0・年額120,000円、間接法）を ${fmt(price)}円 で売却し当座預金入金。当期分の償却費も含めて仕訳しなさい。`,
          debit: [
            { account: "減価償却累計額", amount: acc },
            { account: "減価償却費", amount: dep },
            { account: "当座預金", amount: price }
          ],
          credit: [
            { account: "備品", amount: cost },
            { account: "固定資産売却益", amount: gain }
          ],
          explanation: `期首簿価300,000円−当期償却60,000円＝売却時簿価240,000円。売却額 ${fmt(price)}円 との差額 ${fmt(gain)}円 が売却益です。`,
          commonMistake: "期中売却では売却日までの「減価償却費」を忘れずに借方へ！"
        };
      }
    },
    {
      id: "q-3-5-4", lessonId: "3-5", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "圧縮記帳", "第1問対策"], prerequisiteLessons: ["3-5"], hasShuffle: true,
      accountChoices: ["固定資産圧縮損", "機械", "国庫補助金受贈益", "減価償却費", "当座預金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const sub = pick([300000, 400000, 500000], useShuffle);
        return {
          question: `国庫補助金 ${fmt(sub)}円 を受け取って機械を購入した。直接減額方式による圧縮記帳の仕訳のみを答えなさい。`,
          debit: [{ account: "固定資産圧縮損", amount: sub }],
          credit: [{ account: "機械", amount: sub }],
          explanation: `「固定資産圧縮損 / 機械」で補助金の金額だけ帳簿価額を圧縮します。`,
          commonMistake: "直接減額方式では貸方は「減価償却累計額」ではなく「機械」です。"
        };
      }
    },
    {
      id: "q-3-5-5", lessonId: "3-5", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "火災未決算"], prerequisiteLessons: ["3-5"], hasShuffle: true,
      accountChoices: ["火災未決算", "減価償却累計額", "建物", "火災損失", "保険差益"],
      maxRows: 2,
      generator: function (useShuffle) {
        const cost = 1000000, acc = pick([400000, 600000], useShuffle);
        return {
          question: `保険契約のある建物（取得 ${fmt(cost)}円、減価償却累計額 ${fmt(acc)}円、間接法）が火災で全焼した。保険金未確定時の仕訳を答えなさい。`,
          debit: [
            { account: "減価償却累計額", amount: acc },
            { account: "火災未決算", amount: cost - acc }
          ],
          credit: [{ account: "建物", amount: cost }],
          explanation: `保険金が確定するまで、帳簿価額（${fmt(cost - acc)}円）を「火災未決算」に一時的に置いておきます。`,
          commonMistake: "保険金が確定する前に火災損失にしてはいけません。"
        };
      }
    },
    {
      id: "q-3-5-6", lessonId: "3-5", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "火災未決算"], prerequisiteLessons: ["3-5"], hasShuffle: true,
      accountChoices: ["未収入金", "火災損失", "火災未決算", "保険差益", "当座預金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const unsettled = 400000;
        const insurance = pick([300000, 350000], useShuffle);
        return {
          question: `火災未決算 ${fmt(unsettled)}円 について、保険会社から保険金 ${fmt(insurance)}円 を支払う旨の連絡を受けた（未入金）。確定時の仕訳を答えなさい。`,
          debit: [
            { account: "未収入金", amount: insurance },
            { account: "火災損失", amount: unsettled - insurance }
          ],
          credit: [{ account: "火災未決算", amount: unsettled }],
          explanation: `保険金が帳簿価額より少ないため差額 ${fmt(unsettled - insurance)}円 を「火災損失」とします。`,
          commonMistake: "逆に保険金の方が多ければ貸方に「保険差益」が出ます。"
        };
      }
    },

    // 3-6 (+4)
    {
      id: "q-3-6-3", lessonId: "3-6", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "無形固定資産"], prerequisiteLessons: ["3-6"], hasShuffle: true,
      accountChoices: ["のれん償却", "のれん", "特許権償却", "減価償却費", "減価償却累計額"],
      maxRows: 1,
      generator: function (useShuffle) {
        const gw = pick([1000000, 1500000, 2000000], useShuffle);
        const dep = gw / 10;
        return {
          question: `期首に計上したのれん ${fmt(gw)}円（10年均等償却・定額法・直接法）の当期決算整理仕訳を答えなさい。`,
          debit: [{ account: "のれん償却", amount: dep }],
          credit: [{ account: "のれん", amount: dep }],
          explanation: `[[のれん]]は累計額を使わず直接法で償却します（${fmt(gw)}÷10＝${fmt(dep)}円）。`,
          commonMistake: "のれんの償却期間は20年以内の定額法です。"
        };
      }
    },
    {
      id: "q-3-6-4", lessonId: "3-6", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "ソフトウェア", "第1問対策"], prerequisiteLessons: ["3-6"], hasShuffle: true,
      accountChoices: ["ソフトウェア", "ソフトウェア仮勘定", "研究開発費", "当座預金", "ソフトウェア償却"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([500000, 800000, 1000000], useShuffle);
        return {
          question: `自社利用目的の業務システム（将来の費用削減が確実）が完成し、制作途中で支払っていたソフトウェア仮勘定 ${fmt(amt)}円 を本勘定へ振り替えた。`,
          debit: [{ account: "ソフトウェア", amount: amt }],
          credit: [{ account: "ソフトウェア仮勘定", amount: amt }],
          explanation: `完成・利用開始した時点で「ソフトウェア仮勘定」を「ソフトウェア」へ振り替えます。`,
          commonMistake: "完成する前（仮勘定の間）は償却しません。"
        };
      }
    },
    {
      id: "q-3-6-5", lessonId: "3-6", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "ソフトウェア"], prerequisiteLessons: ["3-6"], hasShuffle: true,
      accountChoices: ["ソフトウェア償却", "ソフトウェア", "減価償却費", "減価償却累計額", "研究開発費"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([500000, 750000, 1000000], useShuffle);
        const dep = amt / 5;
        return {
          question: `期首から利用開始した自社利用ソフトウェア ${fmt(amt)}円（耐用年数5年・残存価額ゼロ・直接法）の決算整理仕訳を答えなさい。`,
          debit: [{ account: "ソフトウェア償却", amount: dep }],
          credit: [{ account: "ソフトウェア", amount: dep }],
          explanation: `${fmt(amt)} ÷ 5年 ＝ ${fmt(dep)}円 を直接法で償却します。`,
          commonMistake: "貸方は「減価償却累計額」ではなく「ソフトウェア」です。"
        };
      }
    },
    {
      id: "q-3-6-6", lessonId: "3-6", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "無形固定資産"], prerequisiteLessons: ["3-6"],
      question: "「自社利用のソフトウェア」を償却する際の原則的な年数上限はどれですか？",
      options: ["3年以内", "5年以内", "10年以内", "20年以内"],
      answerIndex: 1,
      explanation: "自社利用は5年以内、市場販売目的は3年以内、のれんは20年以内です。",
      commonMistake: "3つの年数（3・5・20年）をセットで覚えましょう。"
    },

    // 3-7 (+4)
    {
      id: "q-3-7-3", lessonId: "3-7", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "リース取引", "第1問対策"], prerequisiteLessons: ["3-7"], hasShuffle: true,
      accountChoices: ["リース債務", "支払利息", "当座預金", "リース資産", "支払リース料"],
      maxRows: 2,
      generator: function (useShuffle) {
        const pay = pick([100000, 120000], useShuffle);
        const interest = pick([12000, 15000], useShuffle);
        return {
          question: `ファイナンス・リース（利子抜き法）の第1回リース料 ${fmt(pay)}円（うち利息相当額 ${fmt(interest)}円）を当座預金から支払った。`,
          debit: [
            { account: "リース債務", amount: pay - interest },
            { account: "支払利息", amount: interest }
          ],
          credit: [{ account: "当座預金", amount: pay }],
          explanation: `利子抜き法では、支払額を元本返済（リース債務）と利息（支払利息）に分けます。`,
          commonMistake: "利子込み法なら全額「リース債務」のみを減らします。"
        };
      }
    },
    {
      id: "q-3-7-4", lessonId: "3-7", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "リース取引"], prerequisiteLessons: ["3-7"], hasShuffle: true,
      accountChoices: ["支払リース料", "当座預金", "現金", "リース資産", "リース債務"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([30000, 50000, 80000], useShuffle);
        return {
          question: `解約可能なオペレーティング・リース契約の当月分リース料 ${fmt(amt)}円 を当座預金から支払った。`,
          debit: [{ account: "支払リース料", amount: amt }],
          credit: [{ account: "当座預金", amount: amt }],
          explanation: `オペレーティング・リースは通常のレンタルと同じなので、費用「支払リース料」のみ計上します。`,
          commonMistake: "オペレーティング・リースではリース資産・リース債務を計上しません。"
        };
      }
    },
    {
      id: "q-3-7-5", lessonId: "3-7", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "リース取引"], prerequisiteLessons: ["3-7"], hasShuffle: true,
      accountChoices: ["減価償却費", "減価償却累計額", "リース資産", "リース債務", "支払リース料"],
      maxRows: 1,
      generator: function (useShuffle) {
        const total = pick([500000, 600000, 800000], useShuffle);
        const dep = total / 5;
        return {
          question: `所有権移転外ファイナンス・リース資産 ${fmt(total)}円（リース期間5年、経済的耐用年数8年、残存価額ゼロ、間接法）の決算整理仕訳を答えなさい。`,
          debit: [{ account: "減価償却費", amount: dep }],
          credit: [{ account: "減価償却累計額", amount: dep }],
          explanation: `所有権移転外なので「リース期間5年」で割ります（${fmt(total)}÷5＝${fmt(dep)}円）。`,
          commonMistake: "経済的耐用年数8年の方を使わないよう注意！"
        };
      }
    },
    {
      id: "q-3-7-6", lessonId: "3-7", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "リース取引"], prerequisiteLessons: ["3-7"],
      question: "利子抜き法で契約時に計上する「リース資産・リース債務」の金額はどちらですか？",
      options: ["リース料総額", "見積現金購入価額（割引現在価値）", "1年目のリース料のみ"],
      answerIndex: 1,
      explanation: "利子抜き法は「見積現金購入価額」、利子込み法は「リース料総額」で計上します。",
      commonMistake: "利息分を含めるか除くかが利子込み法・利子抜き法の違いです。"
    },

    // 3-8 (+4)
    {
      id: "q-3-8-3", lessonId: "3-8", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "有価証券", "第1問対策"], prerequisiteLessons: ["3-8"], hasShuffle: true,
      accountChoices: ["有価証券評価損", "売買目的有価証券", "有価証券評価益", "その他有価証券", "その他有価証券評価差額金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const book = 300000;
        const mkt = pick([260000, 270000, 280000], useShuffle);
        const loss = book - mkt;
        return {
          question: `売買目的有価証券（帳簿価額 ${fmt(book)}円）の決算時時価が ${fmt(mkt)}円 であった。評価替えの仕訳を答えなさい。`,
          debit: [{ account: "有価証券評価損", amount: loss }],
          credit: [{ account: "売買目的有価証券", amount: loss }],
          explanation: `値下がり分 ${fmt(loss)}円 をP/Lの「有価証券評価損」に計上し、資産を減らします。`,
          commonMistake: "「その他有価証券評価差額金」と混同しないこと！"
        };
      }
    },
    {
      id: "q-3-8-4", lessonId: "3-8", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "有価証券", "償却原価法"], prerequisiteLessons: ["3-8"], hasShuffle: true,
      accountChoices: ["満期保有目的債券", "有価証券利息", "受取利息", "売買目的有価証券", "有価証券評価益"],
      maxRows: 1,
      generator: function (useShuffle) {
        const diff = pick([40000, 80000, 120000], useShuffle);
        const annual = diff / 4;
        return {
          question: `満期保有目的の社債（額面と取得価額の金利調整差額 ${fmt(diff)}円、残存期間4年）について、期首取得から1年目の償却原価法（定額法）の決算整理仕訳を答えなさい。`,
          debit: [{ account: "満期保有目的債券", amount: annual }],
          credit: [{ account: "有価証券利息", amount: annual }],
          explanation: `毎年 ${fmt(diff)} ÷ 4年 ＝ ${fmt(annual)}円 ずつ帳簿価額を額面に近づけ、相手科目は「有価証券利息」です。`,
          commonMistake: "「有価証券評価益」ではなく「有価証券利息」を使います。"
        };
      }
    },
    {
      id: "q-3-8-5", lessonId: "3-8", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "有価証券"], prerequisiteLessons: ["3-8"], hasShuffle: true,
      accountChoices: ["当座預金", "売買目的有価証券", "有価証券売却益", "有価証券評価益", "現金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const book = 400000;
        const gain = pick([30000, 50000, 80000], useShuffle);
        return {
          question: `売買目的有価証券（帳簿価額 ${fmt(book)}円）を ${fmt(book + gain)}円 で売却し、代金は当座預金に振り込まれた。`,
          debit: [{ account: "当座預金", amount: book + gain }],
          credit: [
            { account: "売買目的有価証券", amount: book },
            { account: "有価証券売却益", amount: gain }
          ],
          explanation: `売ったときは「評価益」ではなく「有価証券売却益」を使います。`,
          commonMistake: "決算評価＝評価損益、売却時＝売却損益！"
        };
      }
    },
    {
      id: "q-3-8-6", lessonId: "3-8", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "有価証券"], prerequisiteLessons: ["3-8"],
      question: "次のうち、決算日に時価評価を行わず「取得原価」のまま評価する有価証券はどれですか？",
      options: ["売買目的有価証券", "その他有価証券", "子会社株式・関連会社株式"],
      answerIndex: 2,
      explanation: "子会社・関連会社株式は支配や影響力の維持が目的なので、時価評価せず取得原価のままです。",
      commonMistake: "4分類それぞれの決算評価ルールを丸ごと整理しておきましょう。"
    },

    // 3-9 (+4)
    {
      id: "q-3-9-3", lessonId: "3-9", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "外貨建取引", "第1問対策"], prerequisiteLessons: ["3-9"], hasShuffle: true,
      accountChoices: ["為替差損益", "買掛金", "売掛金", "当座預金", "仕入"],
      maxRows: 1,
      generator: function (useShuffle) {
        const usd = pick([1000, 2000], useShuffle);
        const r1 = 140, r2 = pick([148, 150], useShuffle);
        const loss = usd * (r2 - r1);
        return {
          question: `米ドル建買掛金 ${fmt(usd)}ドル（発生時レート1ドル＝${r1}円）が決算日に未払である。決算日レートが1ドル＝${r2}円（円安）のときの換算替え仕訳を答えなさい。`,
          debit: [{ account: "為替差損益", amount: loss }],
          credit: [{ account: "買掛金", amount: loss }],
          explanation: `円安になると払う円の金額が増えるため損（借方：為替差損益）となり、負債である[[買掛金]]が増えます（貸方）。`,
          commonMistake: "売掛金は円安で得、買掛金は円安で損！"
        };
      }
    },
    {
      id: "q-3-9-4", lessonId: "3-9", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "外貨建取引"], prerequisiteLessons: ["3-9"], hasShuffle: true,
      accountChoices: ["買掛金", "為替差損益", "当座預金", "売掛金", "仕入"],
      maxRows: 2,
      generator: function (useShuffle) {
        const usd = 1000;
        const r1 = 150, r2 = pick([140, 145], useShuffle);
        const book = usd * r1, paid = usd * r2;
        return {
          question: `米ドル建買掛金 ${fmt(usd)}ドル（帳簿価額 ${fmt(book)}円）を決済レート1ドル＝${r2}円で当座預金から支払った。`,
          debit: [{ account: "買掛金", amount: book }],
          credit: [
            { account: "当座預金", amount: paid },
            { account: "為替差損益", amount: book - paid }
          ],
          explanation: `円高により ${fmt(book - paid)}円 安く払えたため、貸方に「為替差損益」（収益）が計上されます。`,
          commonMistake: `買掛金は帳簿価額（${fmt(book)}円）のまま全額借方で消します。`
        };
      }
    },
    {
      id: "q-3-9-5", lessonId: "3-9", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "為替予約"], prerequisiteLessons: ["3-9"], hasShuffle: true,
      accountChoices: ["仕入", "買掛金", "当座預金", "売掛金", "為替差損益"],
      maxRows: 1,
      generator: function (useShuffle) {
        const usd = 1000;
        const fwd = pick([145, 148], useShuffle);
        return {
          question: `商品を ${fmt(usd)}ドル で掛け仕入したと同時に、決済レート1ドル＝${fwd}円の為替予約（振当処理）を締結した（当日直物レート140円）。取引時の仕訳を答えなさい。`,
          debit: [{ account: "仕入", amount: usd * fwd }],
          credit: [{ account: "買掛金", amount: usd * fwd }],
          explanation: `[[為替予約]]（振当処理）を同時に付した場合は、最初から「予約レート（${fwd}円）」で仕入と買掛金を確定させます。`,
          commonMistake: `直物レート（140円）ではなく予約レート（${fwd}円）を使います！`
        };
      }
    },
    {
      id: "q-3-9-6", lessonId: "3-9", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "外貨建取引"], prerequisiteLessons: ["3-9"],
      question: "「売掛金（外貨建）」を取引と同時に為替予約（振当処理）した場合、決算日の換算替え仕訳は必要ですか？",
      options: ["必要（決算日レートで換算替えする）", "不要（予約レートで円金額がロックされているため）"],
      answerIndex: 1,
      explanation: "予約レートで将来受け取る円金額が確定しているため、決算日のレート変動による換算替えは不要です。",
      commonMistake: "「リスクを固定する契約＝為替予約」とイメージしましょう。"
    }
  );
})();
