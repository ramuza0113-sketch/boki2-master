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
    /* ================= 新規単元 2-9: 製造原価報告書 (6問) ================= */
    {
      id: "q-2-9-1", lessonId: "2-9", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "製造原価報告書"], prerequisiteLessons: ["2-9"],
      question: "「製造原価報告書（C/R）」の最終行で算出される金額はどれですか？",
      options: ["売上高", "当期製品製造原価", "営業利益", "期末材料棚卸高"],
      answerIndex: 1,
      explanation: "[[製造原価報告書]]（C/R）は、材料費・労務費・経費から「当期製品製造原価」を算出し、P/Lの売上原価へ引き継ぎます。",
      commonMistake: "「当月総製造費用」に期首仕掛品を足し、期末仕掛品を引いたものが「当期製品製造原価」です。"
    },
    {
      id: "q-2-9-2", lessonId: "2-9", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "原価差異"], prerequisiteLessons: ["2-9"],
      question: "予定配賦などで生じた「製造間接費配賦差異（不利差異＝借方残高）」を原則どおり売上原価に賦課すると、売上原価はどうなりますか？",
      options: ["増える（借方に売上原価を計上）", "減る（貸方に売上原価を計上）", "変わらない"],
      answerIndex: 0,
      explanation: "不利差異（実際＞予定）はコストが余計にかかった分なので、売上原価に足し算（借方：売上原価）します。",
      commonMistake: "有利差異（貸方残高）の場合は売上原価から引き算します。"
    },
    {
      id: "q-2-9-3", lessonId: "2-9", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "製造原価報告書", "第4問対策"], prerequisiteLessons: ["2-9"], hasShuffle: true,
      generator: function (useShuffle) {
        const m = pick([400000, 500000], useShuffle);
        const l = 300000;
        const e = 200000;
        const beg = 100000;
        const end = 120000;
        const totalMfg = m + l + e;
        const cgm = totalMfg + beg - end;
        return {
          question: `製造原価報告書データ：材料費 ${fmt(m)}円、労務費 ${fmt(l)}円、経費 ${fmt(e)}円、期首仕掛品 ${fmt(beg)}円、期末仕掛品 ${fmt(end)}円。当期総製造費用と当期製品製造原価を求めなさい。`,
          fields: [
            { label: "当期総製造費用", answer: totalMfg, unit: "円" },
            { label: "当期製品製造原価", answer: cgm, unit: "円" }
          ],
          explanation: `当期総製造費用＝${fmt(m)}＋${fmt(l)}＋${fmt(e)}＝${fmt(totalMfg)}円。当期製品製造原価＝${fmt(totalMfg)}＋${fmt(beg)}−${fmt(end)}＝${fmt(cgm)}円。`,
          commonMistake: "期首仕掛品は足して、期末仕掛品を引きます！"
        };
      }
    },
    {
      id: "q-2-9-4", lessonId: "2-9", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "製造原価報告書", "第4問対策"], prerequisiteLessons: ["2-9"], hasShuffle: true,
      generator: function (useShuffle) {
        const begProd = 150000;
        const cgm = pick([800000, 900000], useShuffle);
        const endProd = 180000;
        const unfav = 20000;
        return {
          question: `期首製品 ${fmt(begProd)}円、当期製品製造原価 ${fmt(cgm)}円、期末製品 ${fmt(endProd)}円、原価差異（不利差異） ${fmt(unfav)}円。P/Lの最終売上原価を求めなさい。`,
          fields: [{ label: "最終売上原価", answer: begProd + cgm - endProd + unfav, unit: "円" }],
          explanation: `${fmt(begProd)}＋${fmt(cgm)}−${fmt(endProd)}＋${fmt(unfav)}＝${fmt(begProd + cgm - endProd + unfav)}円。`,
          commonMistake: "不利差異はプラス、有利差異はマイナス！"
        };
      }
    },
    {
      id: "q-2-9-5", lessonId: "2-9", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "原価差異"], prerequisiteLessons: ["2-9"], hasShuffle: true,
      accountChoices: ["売上原価", "製造間接費配賦差異", "仕掛品", "製品", "製造間接費"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([25000, 35000, 45000], useShuffle);
        return {
          question: `決算にあたり、製造間接費配賦差異（不利差異） ${fmt(amt)}円 を売上原価へ賦課する仕訳を答えなさい。`,
          debit: [{ account: "売上原価", amount: amt }],
          credit: [{ account: "製造間接費配賦差異", amount: amt }],
          explanation: `不利差異（借方残高）を貸方に書いてゼロにし、借方で「売上原価」を増やします。`,
          commonMistake: "有利差異（貸方残高）のときは逆仕訳になります。"
        };
      }
    },
    {
      id: "q-2-9-6", lessonId: "2-9", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "原価差異"], prerequisiteLessons: ["2-9"], hasShuffle: true,
      accountChoices: ["製造間接費配賦差異", "売上原価", "製品", "仕掛品"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([15000, 20000, 30000], useShuffle);
        return {
          question: `決算にあたり、製造間接費配賦差異（有利差異） ${fmt(amt)}円 を売上原価へ賦課する仕訳を答えなさい。`,
          debit: [{ account: "製造間接費配賦差異", amount: amt }],
          credit: [{ account: "売上原価", amount: amt }],
          explanation: `有利差異（予定より安く済んだ分）なので、貸方に「売上原価」を書いて費用を減らします。`,
          commonMistake: "有利差異＝売上原価のマイナス（右）！"
        };
      }
    },

    /* ================= 新規単元 3-10: 除却・建設仮勘定・割賦購入 (6問) ================= */
    {
      id: "q-3-10-1", lessonId: "3-10", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "固定資産", "建設仮勘定"], prerequisiteLessons: ["3-10"],
      question: "「建設仮勘定」（建設途中の建物に対して払った手付金・中間金）は減価償却を行いますか？",
      options: ["行う（支払った月から月割償却）", "行わない（完成して使用を開始してから償却）"],
      answerIndex: 1,
      explanation: "[[建設仮勘定]]はまだ業務で使っていないため、減価償却は行いません。",
      commonMistake: "建物が完成して本勘定に振り替えた後から減価償却がスタートします。"
    },
    {
      id: "q-3-10-2", lessonId: "3-10", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "固定資産", "割賦購入"], prerequisiteLessons: ["3-10"],
      question: "割賦購入（利息区分法）で利息込みの分割払いで備品を買ったとき、利息相当額はどの勘定科目で処理しますか？",
      options: ["備品（取得原価に含める）", "前払利息", "未払費用", "固定資産除却損"],
      answerIndex: 1,
      explanation: "現金購入価額のみを[[備品]]とし、利息総額は[[前払利息]]として分けて記録します。",
      commonMistake: "割賦利息を取得原価に含めないように注意しましょう。"
    },
    {
      id: "q-3-10-3", lessonId: "3-10", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "建設仮勘定", "第1問対策"], prerequisiteLessons: ["3-10"], hasShuffle: true,
      accountChoices: ["建物", "建設仮勘定", "当座預金", "未払金", "減価償却費"],
      maxRows: 2,
      generator: function (useShuffle) {
        const pre = pick([2000000, 3000000], useShuffle);
        const rest = 1000000;
        return {
          question: `建設中の倉庫が完成・引渡された。これまで支払っていた建設仮勘定 ${fmt(pre)}円 を振り替え、残金 ${fmt(rest)}円 は当座預金から支払った。`,
          debit: [{ account: "建物", amount: pre + rest }],
          credit: [
            { account: "建設仮勘定", amount: pre },
            { account: "当座預金", amount: rest }
          ],
          explanation: `合計額（${fmt(pre + rest)}円）を「建物」で計上し、[[建設仮勘定]]を貸方で消します。`,
          commonMistake: "残金の支払額を建物に加算するのを忘れないように！"
        };
      }
    },
    {
      id: "q-3-10-4", lessonId: "3-10", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "固定資産除却", "第1問対策"], prerequisiteLessons: ["3-10"], hasShuffle: true,
      accountChoices: ["減価償却累計額", "貯蔵品", "固定資産除却損", "備品", "固定資産売却損"],
      maxRows: 3,
      generator: function (useShuffle) {
        const cost = 500000, acc = 350000;
        const scrap = pick([20000, 30000], useShuffle);
        const loss = cost - acc - scrap;
        return {
          question: `備品（取得 ${fmt(cost)}円、減価償却累計額 ${fmt(acc)}円、間接法）を除却した。なお、この備品の処分可能価額は ${fmt(scrap)}円 と見積もられた。`,
          debit: [
            { account: "減価償却累計額", amount: acc },
            { account: "貯蔵品", amount: scrap },
            { account: "固定資産除却損", amount: loss }
          ],
          credit: [{ account: "備品", amount: cost }],
          explanation: `簿価 ${fmt(cost - acc)}円 から[[貯蔵品]] ${fmt(scrap)}円 を引いた ${fmt(loss)}円 が[[固定資産除却損]]です。`,
          commonMistake: "売却ではなく除却なので「固定資産売却損」ではなく「固定資産除却損」を使います。"
        };
      }
    },
    {
      id: "q-3-10-5", lessonId: "3-10", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "割賦購入", "第1問対策"], prerequisiteLessons: ["3-10"], hasShuffle: true,
      accountChoices: ["備品", "前払利息", "未払金", "支払利息", "買掛金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const cashP = pick([500000, 800000], useShuffle);
        const intP = 50000;
        return {
          question: `現金購入価額 ${fmt(cashP)}円 の備品を、割賦代金総額 ${fmt(cashP + intP)}円（分割払い・利息区分法）で購入した。購入時の仕訳を答えなさい。`,
          debit: [
            { account: "備品", amount: cashP },
            { account: "前払利息", amount: intP }
          ],
          credit: [{ account: "未払金", amount: cashP + intP }],
          explanation: `[[備品]]は現金価額のみ、利息分は[[前払利息]]、商品以外の後払いなので貸方は「未払金」です。`,
          commonMistake: "貸方を「買掛金」にしないよう注意！"
        };
      }
    },
    {
      id: "q-3-10-6", lessonId: "3-10", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "割賦購入"], prerequisiteLessons: ["3-10"], hasShuffle: true,
      accountChoices: ["未払金", "支払利息", "当座預金", "前払利息"],
      maxRows: 2,
      generator: function (useShuffle) {
        const pay = pick([110000, 130000], useShuffle);
        const intP = 10000;
        return {
          question: `割賦購入の第1回代金 ${fmt(pay)}円（うち利息相当額 ${fmt(intP)}円）を当座預金から支払った（利息区分法・前払利息計上済み）。`,
          debit: [
            { account: "未払金", amount: pay },
            { account: "支払利息", amount: intP }
          ],
          credit: [
            { account: "当座預金", amount: pay },
            { account: "前払利息", amount: intP }
          ],
          explanation: `元本＋利息の支払「未払金 / 当座預金」と、利息の費用化「支払利息 / 前払利息」をセットで記録します。`,
          commonMistake: "前払利息の費用化仕訳を忘れないように！"
        };
      }
    },

    /* ================= 新規単元 3-11: 手形の更改・営業外手形・債務保証 (6問) ================= */
    {
      id: "q-3-11-1", lessonId: "3-11", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "営業外手形"], prerequisiteLessons: ["3-11"],
      question: "「商品以外（備品や車両など）」の購入代金として約束手形を振り出したときに使う勘定科目はどれですか？",
      options: ["支払手形", "営業外支払手形", "買掛金", "未払費用"],
      answerIndex: 1,
      explanation: "商品以外の代金に対する手形は[[営業外支払手形]]（受取側は営業外受取手形）を使います。",
      commonMistake: "買掛金／未払金と同じ使い分けです。"
    },
    {
      id: "q-3-11-2", lessonId: "3-11", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "債務保証"], prerequisiteLessons: ["3-11"],
      question: "他社の借金を保証し、無事その借金が完済されて保証義務が消えたときの貸方科目はどれですか？",
      options: ["保証債務費用", "保証債務取崩益", "雑損", "受取利息"],
      answerIndex: 1,
      explanation: "義務が無事消滅したときは「[[保証債務]] / 保証債務取崩益」で処理します。",
      commonMistake: "設定時は費用、無事終了時は取崩益です。"
    },
    {
      id: "q-3-11-3", lessonId: "3-11", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "手形の更改", "第1問対策"], prerequisiteLessons: ["3-11"], hasShuffle: true,
      accountChoices: ["受取手形", "受取利息", "支払利息", "当座預金", "売掛金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const oldF = pick([200000, 300000], useShuffle);
        const intF = 5000;
        return {
          question: `所有している受取手形 ${fmt(oldF)}円 の支払期日を延長（手形の更改）し、延長利息 ${fmt(intF)}円 を含めた新しい約束手形を受け取った。`,
          debit: [{ account: "受取手形", amount: oldF + intF }],
          credit: [
            { account: "受取手形", amount: oldF },
            { account: "受取利息", amount: intF }
          ],
          explanation: `旧手形（貸方）を消し、利息を上乗せした新手形（借方）と「受取利息」を計上します。`,
          commonMistake: "同一勘定「受取手形」が借方・貸方両方に出る珍しいパターンです。"
        };
      }
    },
    {
      id: "q-3-11-4", lessonId: "3-11", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "営業外手形", "第1問対策"], prerequisiteLessons: ["3-11"], hasShuffle: true,
      accountChoices: ["備品", "営業外支払手形", "支払手形", "未払金", "買掛金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([300000, 450000, 600000], useShuffle);
        return {
          question: `営業用の備品 ${fmt(amt)}円 を購入し、代金として約束手形を振り出して渡した。`,
          debit: [{ account: "備品", amount: amt }],
          credit: [{ account: "営業外支払手形", amount: amt }],
          explanation: `商品以外の手形なので[[営業外支払手形]]を使います。`,
          commonMistake: "通常の「支払手形」を選ばないよう注意！"
        };
      }
    },
    {
      id: "q-3-11-5", lessonId: "3-11", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "債務保証", "第1問対策"], prerequisiteLessons: ["3-11"], hasShuffle: true,
      accountChoices: ["保証債務費用", "保証債務", "保証債務取崩益", "保証債務見返", "支払手数料"],
      maxRows: 1,
      generator: function (useShuffle) {
        const fairVal = pick([10000, 15000, 20000], useShuffle);
        return {
          question: `得意先の借入金 1,000,000円 について連帯保証を行った。保証債務の時価は ${fmt(fairVal)}円 であった。保証時の仕訳を答えなさい。`,
          debit: [{ account: "保証債務費用", amount: fairVal }],
          credit: [{ account: "保証債務", amount: fairVal }],
          explanation: `時価評価による債務保証では「保証債務費用 / [[保証債務]]」で計上します。`,
          commonMistake: "借入金総額（1,000,000円）ではなく保証時価で計上します！"
        };
      }
    },
    {
      id: "q-3-11-6", lessonId: "3-11", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "債務保証"], prerequisiteLessons: ["3-11"], hasShuffle: true,
      accountChoices: ["保証債務", "保証債務取崩益", "保証債務費用", "借入金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const fairVal = pick([10000, 20000], useShuffle);
        return {
          question: `保証していた得意先の借入金が無事に完済されたため、計上していた保証債務 ${fmt(fairVal)}円 を取り崩した。`,
          debit: [{ account: "保証債務", amount: fairVal }],
          credit: [{ account: "保証債務取崩益", amount: fairVal }],
          explanation: `保証義務が消滅したため、借方で[[保証債務]]を消し貸方に「保証債務取崩益」を立てます。`,
          commonMistake: "完済時に現金の動きはありません。"
        };
      }
    },

    /* ================= 新規単元 4-8: その他資本剰余金配当・自己株処分・合併 (6問) ================= */
    {
      id: "q-4-8-1", lessonId: "4-8", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "純資産", "配当"], prerequisiteLessons: ["4-4", "4-8"],
      question: "「その他資本剰余金」を財源として配当するとき、積み立てる法定準備金の勘定科目はどれですか？",
      options: ["利益準備金", "資本準備金", "資本金", "繰越利益剰余金"],
      answerIndex: 1,
      explanation: "繰越利益剰余金→[[利益準備金]]、[[その他資本剰余金]]→[[資本準備金]]です。",
      commonMistake: "財源が「利益側」か「資本側」かで準備金の名前が変わります。"
    },
    {
      id: "q-4-8-2", lessonId: "4-8", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "株式交付費"], prerequisiteLessons: ["4-8"],
      question: "新株発行のために支払った印刷費・手数料などの「株式交付費」は、原則として損益計算書のどこに表示しますか？",
      options: ["売上原価", "販売費及び一般管理費", "営業外費用", "特別損失"],
      answerIndex: 2,
      explanation: "[[株式交付費]]は財務活動コストなので、原則として「営業外費用」で処理します。",
      commonMistake: "資本金から直接引き算する処理は誤りです。"
    },
    {
      id: "q-4-8-3", lessonId: "4-8", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "純資産", "その他資本剰余金"], prerequisiteLessons: ["4-8"], hasShuffle: true,
      accountChoices: ["その他資本剰余金", "未払配当金", "資本準備金", "利益準備金", "繰越利益剰余金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const div = pick([100000, 200000], useShuffle);
        const res = div / 10;
        return {
          question: `その他資本剰余金を財源とする配当 ${fmt(div)}円 と、法定額の資本準備金 ${fmt(res)}円 の積立が決議された（上限未達）。`,
          debit: [{ account: "その他資本剰余金", amount: div + res }],
          credit: [
            { account: "未払配当金", amount: div },
            { account: "資本準備金", amount: res }
          ],
          explanation: `財源が[[その他資本剰余金]]なので、積立先は[[資本準備金]]です。`,
          commonMistake: "利益準備金を選ばないよう注意！"
        };
      }
    },
    {
      id: "q-4-8-4", lessonId: "4-8", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "自己株式", "第1問対策"], prerequisiteLessons: ["4-4", "4-8"], hasShuffle: true,
      accountChoices: ["当座預金", "自己株式", "その他資本剰余金", "有価証券売却益", "資本金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const book = 200000;
        const gain = pick([30000, 50000], useShuffle);
        return {
          question: `取得原価 ${fmt(book)}円 の自己株式を ${fmt(book + gain)}円 で処分（売却）し、代金は当座預金に払い込まれた。`,
          debit: [{ account: "当座預金", amount: book + gain }],
          credit: [
            { account: "自己株式", amount: book },
            { account: "その他資本剰余金", amount: gain }
          ],
          explanation: `自己株式の処分差益はP/Lではなく純資産の「[[その他資本剰余金]]」に計上します。`,
          commonMistake: "有価証券売却益を使わないように！"
        };
      }
    },
    {
      id: "q-4-8-5", lessonId: "4-8", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "自己株式"], prerequisiteLessons: ["4-8"], hasShuffle: true,
      accountChoices: ["その他資本剰余金", "自己株式", "資本金", "利益準備金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([200000, 300000], useShuffle);
        return {
          question: `保有している自己株式 ${fmt(amt)}円 を消却した（その他資本剰余金から減額する）。`,
          debit: [{ account: "その他資本剰余金", amount: amt }],
          credit: [{ account: "自己株式", amount: amt }],
          explanation: `自己株式の消却は「[[その他資本剰余金]] / [[自己株式]]」で処理します。`,
          commonMistake: "消却しても純資産合計額は変わりません。"
        };
      }
    },
    {
      id: "q-4-8-6", lessonId: "4-8", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "吸収合併", "第1問対策"], prerequisiteLessons: ["4-8"], hasShuffle: true,
      accountChoices: ["諸資産", "のれん", "諸負債", "資本金", "負ののれん発生益"],
      maxRows: 2,
      generator: function (useShuffle) {
        const a = 1000000, l = 400000;
        const gw = pick([100000, 200000], useShuffle);
        const cap = a - l + gw;
        return {
          question: `他社（諸資産時価 ${fmt(a)}円、諸負債時価 ${fmt(l)}円）を吸収合併し、対価として新株を発行し全額を資本金（${fmt(cap)}円）とした。`,
          debit: [
            { account: "諸資産", amount: a },
            { account: "のれん", amount: gw }
          ],
          credit: [
            { account: "諸負債", amount: l },
            { account: "資本金", amount: cap }
          ],
          explanation: `受け入れた時価純資産 ${fmt(a - l)}円 より多い対価 ${fmt(cap)}円 を払ったため、差額 ${fmt(gw)}円 が[[のれん]]です。`,
          commonMistake: "資産・負債は簿価ではなく必ず「時価」で受け入れます。"
        };
      }
    },

    /* ================= 新規単元 5-7: 連結応用（評価差額・期首未実現・償却資産） (6問) ================= */
    {
      id: "q-5-7-1", lessonId: "5-7", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "評価差額"], prerequisiteLessons: ["5-1", "5-7"],
      question: "支配獲得日に子会社の土地の時価が簿価より高かった場合（税効果無視）、投資と資本の相殺消去の前に行う仕訳はどれですか？",
      options: ["土地 / 評価差額", "評価差額 / 土地", "土地 / 固定資産売却益", "のれん / 土地"],
      answerIndex: 0,
      explanation: "子会社の資産を時価に増額し、相手科目は純資産の[[評価差額]]にします。",
      commonMistake: "P/Lの固定資産売却益は使いません。"
    },
    {
      id: "q-5-7-2", lessonId: "5-7", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "期首未実現利益"], prerequisiteLessons: ["5-5", "5-7"],
      question: "前期末の未実現利益（ダウンストリーム）が当期に実現したときの連結修正仕訳はどれですか？",
      options: ["売上原価 / 商品", "利益剰余金 / 売上原価", "売上原価 / 利益剰余金", "商品 / 利益剰余金"],
      answerIndex: 1,
      explanation: "当期に売れて利益が実現するため、貸方を「売上原価」にして原価をマイナス（利益を増やす）します。",
      commonMistake: "期末未実現は借方売上原価（＋）、期首未実現は貸方売上原価（−）！"
    },
    {
      id: "q-5-7-3", lessonId: "5-7", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "評価差額", "第3問対策"], prerequisiteLessons: ["5-7"], hasShuffle: true,
      accountChoices: ["土地", "評価差額", "のれん", "利益剰余金", "固定資産売却益"],
      maxRows: 1,
      generator: function (useShuffle) {
        const book = 500000;
        const mkt = pick([650000, 700000, 800000], useShuffle);
        return {
          question: `支配獲得日に、子会社が所有する土地（簿価 ${fmt(book)}円）の時価が ${fmt(mkt)}円 と評価された（税効果無視）。連結上の時価評価仕訳を答えなさい。`,
          debit: [{ account: "土地", amount: mkt - book }],
          credit: [{ account: "評価差額", amount: mkt - book }],
          explanation: `時価との差額 ${fmt(mkt - book)}円 を「土地 / [[評価差額]]」で計上します。`,
          commonMistake: "このあと投資と資本の相殺消去で、評価差額も借方で消去します。"
        };
      }
    },
    {
      id: "q-5-7-4", lessonId: "5-7", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "期首未実現利益", "第3問対策"], prerequisiteLessons: ["5-7"], hasShuffle: true,
      accountChoices: ["利益剰余金", "売上原価", "商品", "非支配株主持分"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([20000, 30000, 40000], useShuffle);
        return {
          question: `ダウンストリーム（親→子）：前期末の子会社商品に含まれていた未実現利益 ${fmt(amt)}円 が、当期に外部へ販売され実現した。開始仕訳と振替を合体した連結修正仕訳を答えなさい。`,
          debit: [{ account: "利益剰余金", amount: amt }],
          credit: [{ account: "売上原価", amount: amt }],
          explanation: `「利益剰余金 / 売上原価」で当期の売上原価を減らし、実現した利益を復活させます。`,
          commonMistake: "ダウンストリームなので非支配株主持分への按分は不要です。"
        };
      }
    },
    {
      id: "q-5-7-5", lessonId: "5-7", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "償却資産未実現"], prerequisiteLessons: ["5-5", "5-7"], hasShuffle: true,
      accountChoices: ["固定資産売却益", "備品", "減価償却累計額", "減価償却費"],
      maxRows: 2,
      generator: function (useShuffle) {
        const profit = pick([100000, 150000], useShuffle);
        const adj = profit / 5; // 残存耐用年数5年
        return {
          question: `親会社が備品を利益 ${fmt(profit)}円 乗せて期首に子会社へ売却した（子会社は残存耐用年数5年・残存0・定額法・間接法で償却）。売却益消去と減価償却費修正の仕訳を示しなさい。`,
          debit: [
            { account: "固定資産売却益", amount: profit },
            { account: "減価償却累計額", amount: adj }
          ],
          credit: [
            { account: "備品", amount: profit },
            { account: "減価償却費", amount: adj }
          ],
          explanation: `未実現利益 ${fmt(profit)}円 を消去し、過大計上された減価償却費（${fmt(profit)}÷5＝${fmt(adj)}円）を戻します。`,
          commonMistake: "償却費の修正の左右（累計額が左、償却費が右）を間違えないように！"
        };
      }
    },
    {
      id: "q-5-7-6", lessonId: "5-7", stage: 5, level: 2, type: "number",
      tags: ["連結会計", "期首未実現利益", "第3問対策"], prerequisiteLessons: ["5-6", "5-7"], hasShuffle: true,
      generator: function (useShuffle) {
        const pC = 1000000, sC = 600000, inter = 200000;
        const begU = pick([20000, 30000], useShuffle);
        const endU = 40000;
        return {
          question: `親売上原価 ${fmt(pC)}円、子売上原価 ${fmt(sC)}円、内部売上高 ${fmt(inter)}円、期首未実現利益 ${fmt(begU)}円、期末未実現利益 ${fmt(endU)}円。連結売上原価を求めなさい。`,
          fields: [{ label: "連結売上原価", answer: pC + sC - inter - begU + endU, unit: "円" }],
          explanation: `${fmt(pC)}＋${fmt(sC)}−${fmt(inter)}−期首(${fmt(begU)})＋期末(${fmt(endU)})＝${fmt(pC + sC - inter - begU + endU)}円。`,
          commonMistake: "期首未実現は引く（−）、期末未実現は足す（＋）！"
        };
      }
    }
  );
})();
