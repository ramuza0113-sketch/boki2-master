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
    /* ================= STAGE 4 追加 (+28問: 各単元 -3〜-6) ================= */
    // 4-1 (+4)
    {
      id: "q-4-1-3", lessonId: "4-1", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "売上原価"], prerequisiteLessons: ["4-1"], hasShuffle: true,
      accountChoices: ["仕入", "繰越商品", "売上原価", "棚卸減耗損", "商品評価損"],
      maxRows: 2,
      generator: function (useShuffle) {
        const beg = pick([100000, 150000], useShuffle);
        const end = pick([120000, 180000], useShuffle);
        return {
          question: `期首商品棚卸高 ${fmt(beg)}円、期末商品棚卸高（帳簿）${fmt(end)}円 のとき、「仕入」勘定で売上原価を算定する決算整理仕訳（し・くり・くり・し）を答えなさい。`,
          debit: [
            { account: "仕入", amount: beg },
            { account: "繰越商品", amount: end }
          ],
          credit: [
            { account: "繰越商品", amount: beg },
            { account: "仕入", amount: end }
          ],
          explanation: `期首を仕入へ振替（仕入/繰越商品）、期末を残す（繰越商品/仕入）の定型セットです。`,
          commonMistake: "金額が入れ替わらないよう「し・くり（期首）」「くり・し（期末）」と確認しましょう。"
        };
      }
    },
    {
      id: "q-4-1-4", lessonId: "4-1", stage: 4, level: 2, type: "number",
      tags: ["商業簿記", "棚卸評価", "第3問対策"], prerequisiteLessons: ["4-1"], hasShuffle: true,
      generator: function (useShuffle) {
        const bookQ = 100, realQ = pick([90, 92], useShuffle);
        const cost = 1000, mkt = pick([800, 850], useShuffle);
        const bsVal = realQ * mkt;
        return {
          question: `期末商品の帳簿数量 ${bookQ}個、実地数量 ${realQ}個、原価 @${fmt(cost)}円、正味売却価額 @${fmt(mkt)}円。B/Sに計上する「商品」の金額を求めなさい。`,
          fields: [{ label: "B/S「商品」計上額", answer: bsVal, unit: "円" }],
          explanation: `実際にある個数 ${realQ}個 × 低い方の単価 @${fmt(mkt)}円 ＝ ${fmt(bsVal)}円。`,
          commonMistake: "帳簿残高から減耗損と評価損の両方を引いた金額と一致します！"
        };
      }
    },
    {
      id: "q-4-1-5", lessonId: "4-1", stage: 4, level: 2, type: "number",
      tags: ["商業簿記", "売上原価", "第3問対策"], prerequisiteLessons: ["4-1"], hasShuffle: true,
      generator: function (useShuffle) {
        const beg = 100000, buy = pick([500000, 600000], useShuffle), endBook = 120000;
        const lossQ = 10000, lossV = 15000;
        const finalCogs = beg + buy - endBook + lossQ + lossV;
        return {
          question: `期首商品 ${fmt(beg)}円、当期仕入 ${fmt(buy)}円、期末帳簿商品 ${fmt(endBook)}円。棚卸減耗損 ${fmt(lossQ)}円 と商品評価損 ${fmt(lossV)}円 をともに売上原価に含める場合、P/Lの最終売上原価を求めなさい。`,
          fields: [{ label: "最終売上原価", answer: finalCogs, unit: "円" }],
          explanation: `基本売上原価(${fmt(beg + buy - endBook)}) ＋ 減耗損(${fmt(lossQ)}) ＋ 評価損(${fmt(lossV)}) ＝ ${fmt(finalCogs)}円。`,
          commonMistake: "減耗損・評価損を足し忘れるのが第3問の定番ミスです。"
        };
      }
    },
    {
      id: "q-4-1-6", lessonId: "4-1", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "棚卸評価"], prerequisiteLessons: ["4-1"],
      question: "「正味売却価額が取得原価より高くなった（値上がりした）」場合、期末商品の評価はどうしますか？",
      options: ["時価まで評価益を計上する", "評価益は計上せず、取得原価のままにする"],
      answerIndex: 1,
      explanation: "低価法では「下がったときだけ評価損」を計上し、値上がりしても評価益は計上しません。",
      commonMistake: "保守主義の原則から、未実現の値上がり益は計上しません。"
    },

    // 4-2 (+4)
    {
      id: "q-4-2-3", lessonId: "4-2", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "貸倒引当金", "第1問対策"], prerequisiteLessons: ["4-2"], hasShuffle: true,
      accountChoices: ["貸倒引当金", "貸倒損失", "売掛金", "貸倒引当金繰入", "受取手形"],
      maxRows: 2,
      generator: function (useShuffle) {
        const amt = pick([50000, 80000], useShuffle);
        const allow = 30000;
        return {
          question: `前期に発生した売掛金 ${fmt(amt)}円 が貸し倒れた。なお、貸倒引当金残高が ${fmt(allow)}円 ある。`,
          debit: [
            { account: "貸倒引当金", amount: allow },
            { account: "貸倒損失", amount: amt - allow }
          ],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: `前期発生分の貸倒れは、まず[[貸倒引当金]]を取り崩し、足りない分を「貸倒損失」にします。`,
          commonMistake: "逆に「当期発生分」が貸し倒れたときは引当金を使わず全額「貸倒損失」！"
        };
      }
    },
    {
      id: "q-4-2-4", lessonId: "4-2", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "貸倒損失"], prerequisiteLessons: ["4-2"], hasShuffle: true,
      accountChoices: ["貸倒損失", "貸倒引当金", "売掛金", "貸倒引当金繰入"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([40000, 70000, 90000], useShuffle);
        return {
          question: `「当期に販売した」得意先の売掛金 ${fmt(amt)}円 が貸し倒れた（貸倒引当金残高は50,000円ある）。仕訳を答えなさい。`,
          debit: [{ account: "貸倒損失", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: `当期発生の売掛金にはまだ引当金が設定されていないため、全額「貸倒損失」で処理します。`,
          commonMistake: "「前期発生」か「当期発生」か問題文を必ずチェック！"
        };
      }
    },
    {
      id: "q-4-2-5", lessonId: "4-2", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "引当金"], prerequisiteLessons: ["4-2"], hasShuffle: true,
      accountChoices: ["賞与引当金繰入", "賞与引当金", "給料", "未払費用", "修繕引当金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([150000, 200000, 300000], useShuffle);
        return {
          question: `決算にあたり、翌期に支給する賞与のうち当期負担分 ${fmt(amt)}円 について賞与引当金を設定する。`,
          debit: [{ account: "賞与引当金繰入", amount: amt }],
          credit: [{ account: "賞与引当金", amount: amt }],
          explanation: `将来のボーナス支払いに備えて当期負担分を見積計上します（賞与引当金＝負債）。`,
          commonMistake: "貸方の賞与引当金はB/Sの流動負債に表示されます。"
        };
      }
    },
    {
      id: "q-4-2-6", lessonId: "4-2", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "修繕引当金"], prerequisiteLessons: ["4-2"], hasShuffle: true,
      accountChoices: ["修繕引当金", "修繕費", "当座預金", "現金", "修繕引当金繰入"],
      maxRows: 2,
      generator: function (useShuffle) {
        const reserve = 200000;
        const pay = pick([240000, 260000], useShuffle);
        return {
          question: `修繕引当金 ${fmt(reserve)}円 がある状態で定期修繕を行い、代金 ${fmt(pay)}円 を当座預金から支払った。`,
          debit: [
            { account: "修繕引当金", amount: reserve },
            { account: "修繕費", amount: pay - reserve }
          ],
          credit: [{ account: "当座預金", amount: pay }],
          explanation: `貯めておいた修繕引当金を取り崩し、足りない ${fmt(pay - reserve)}円 だけ修繕費にします。`,
          commonMistake: "全額を修繕費にしないこと！"
        };
      }
    },

    // 4-3 (+4)
    {
      id: "q-4-3-3", lessonId: "4-3", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "経過勘定"], prerequisiteLessons: ["4-3"], hasShuffle: true,
      accountChoices: ["前払費用", "支払保険料", "未払費用", "前受収益", "未収収益"],
      maxRows: 1,
      generator: function (useShuffle) {
        const annual = pick([120000, 240000], useShuffle);
        const prepaid = annual / 2;
        return {
          question: `当期の途中で向こう1年分の保険料 ${fmt(annual)}円 を支払って費用処理していたが、決算時点で翌期分が6か月（${fmt(prepaid)}円）含まれている。繰延仕訳を答えなさい（資産科目は「前払費用」を使用）。`,
          debit: [{ account: "前払費用", amount: prepaid }],
          credit: [{ account: "支払保険料", amount: prepaid }],
          explanation: `翌期分を費用から除き、資産である[[前払費用]]へ繰り延べます。`,
          commonMistake: "前払＝資産（左）、支払保険料を減らす＝右！"
        };
      }
    },
    {
      id: "q-4-3-4", lessonId: "4-3", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "経過勘定"], prerequisiteLessons: ["4-3"], hasShuffle: true,
      accountChoices: ["支払利息", "未払費用", "前払費用", "受取利息", "未収収益"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([15000, 20000, 30000], useShuffle);
        return {
          question: `借入金に対する当期分の利息 ${fmt(amt)}円 が決算日時点で未払いである。見越仕訳を答えなさい（負債科目は「未払費用」を使用）。`,
          debit: [{ account: "支払利息", amount: amt }],
          credit: [{ account: "未払費用", amount: amt }],
          explanation: `当期分の費用「支払利息」を左に足し、負債の[[未払費用]]を右に計上します。`,
          commonMistake: "翌期払いでも「当期中に時間が経過した分」は当期の費用です。"
        };
      }
    },
    {
      id: "q-4-3-5", lessonId: "4-3", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "消費税", "第1問対策"], prerequisiteLessons: ["4-3"], hasShuffle: true,
      accountChoices: ["仮受消費税", "仮払消費税", "未払消費税", "未収還付消費税", "租税公課"],
      maxRows: 2,
      generator: function (useShuffle) {
        const recv = pick([150000, 200000], useShuffle);
        const paid = pick([90000, 110000], useShuffle);
        return {
          question: `税抜方式を採用。決算時の仮受消費税残高 ${fmt(recv)}円、仮払消費税残高 ${fmt(paid)}円 の精算仕訳を答えなさい。`,
          debit: [{ account: "仮受消費税", amount: recv }],
          credit: [
            { account: "仮払消費税", amount: paid },
            { account: "未払消費税", amount: recv - paid }
          ],
          explanation: `預かりすぎた消費税 ${fmt(recv - paid)}円 を国に納めるため「未払消費税」（負債）にします。`,
          commonMistake: "仮払＞仮受のときは借方に「未収還付消費税」（資産）が出ます。"
        };
      }
    },
    {
      id: "q-4-3-6", lessonId: "4-3", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "経過勘定"], prerequisiteLessons: ["4-3"],
      question: "「前受収益（先にもらった家賃など）」は、B/Sのどちらの区分に入りますか？",
      options: ["流動資産", "流動負債", "純資産", "収益"],
      answerIndex: 1,
      explanation: "あとで場所やサービスを提供する義務があるため「流動負債」です。",
      commonMistake: "「収益」という言葉がついていますがP/L科目ではありません！"
    },

    // 4-4 (+4)
    {
      id: "q-4-4-3", lessonId: "4-4", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "純資産", "増資"], prerequisiteLessons: ["4-4"], hasShuffle: true,
      accountChoices: ["当座預金", "資本金", "資本準備金", "利益準備金", "繰越利益剰余金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const total = pick([400000, 600000, 800000], useShuffle);
        const half = total / 2;
        return {
          question: `増資により株式を発行し、払込金額 ${fmt(total)}円 が当座預金に払い込まれた。会社法の認める最低限度額を資本金とし、残額は資本準備金とする。`,
          debit: [{ account: "当座預金", amount: total }],
          credit: [
            { account: "資本金", amount: half },
            { account: "資本準備金", amount: half }
          ],
          explanation: `会社法では払込金額の1/2以上を資本金にしなければならないため、最低限度額は半分ずつ（各 ${fmt(half)}円）になります。`,
          commonMistake: "株式発行で積む準備金は「利益準備金」ではなく「資本準備金」です。"
        };
      }
    },
    {
      id: "q-4-4-4", lessonId: "4-4", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "純資産", "利益準備金"], prerequisiteLessons: ["4-4"], hasShuffle: true,
      accountChoices: ["繰越利益剰余金", "未払配当金", "利益準備金", "資本準備金"],
      maxRows: 2,
      generator: function (useShuffle) {
        // 資本金1,000,000 -> 上限250,000, 既積立240,000 -> 残り上限10,000
        const div = pick([200000, 300000], useShuffle);
        const limit = 10000;
        return {
          question: `資本金1,000,000円（資本準備金200,000円・利益準備金40,000円）。繰越利益剰余金から配当 ${fmt(div)}円 を決議した。利益準備金を法定額積み立てる仕訳を答えなさい。`,
          debit: [{ account: "繰越利益剰余金", amount: div + limit }],
          credit: [
            { account: "未払配当金", amount: div },
            { account: "利益準備金", amount: limit }
          ],
          explanation: `①配当×1/10＝${fmt(div / 10)}円 と ②上限（資本金×1/4＝250,000円 − 準備金合計240,000円 ＝ 10,000円）の小さい方「10,000円」だけ積みます！`,
          commonMistake: "「準備金合計が資本金の1/4まで」の上限チェックを必ず忘れずに！"
        };
      }
    },
    {
      id: "q-4-4-5", lessonId: "4-4", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "自己株式"], prerequisiteLessons: ["4-4"], hasShuffle: true,
      accountChoices: ["自己株式", "当座預金", "資本金", "売買目的有価証券", "支払手数料"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([200000, 300000, 450000], useShuffle);
        return {
          question: `自社が発行した株式を ${fmt(amt)}円 で買い戻し、代金は当座預金から支払った。`,
          debit: [{ account: "自己株式", amount: amt }],
          credit: [{ account: "当座預金", amount: amt }],
          explanation: `[[自己株式]]は純資産の控除項目として借方に計上します。`,
          commonMistake: "「売買目的有価証券」にしないよう注意！"
        };
      }
    },
    {
      id: "q-4-4-6", lessonId: "4-4", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "純資産"], prerequisiteLessons: ["4-4"],
      question: "「利益準備金」の法定積立額を判定するとき、資本金の1/4と比較する対象はどれですか？",
      options: ["利益準備金だけ", "資本準備金 ＋ 利益準備金の合計", "資本金 ＋ 繰越利益剰余金"],
      answerIndex: 1,
      explanation: "会社法の上限ルールは「資本準備金 ＋ 利益準備金 ＝ 資本金の1/4」です。",
      commonMistake: "資本準備金の金額を足し忘れるのが典型的な落とし穴です。"
    },

    // 4-5 (+4)
    {
      id: "q-4-5-3", lessonId: "4-5", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "税効果会計", "第1問対策"], prerequisiteLessons: ["4-5"], hasShuffle: true,
      accountChoices: ["その他有価証券評価差額金", "繰延税金資産", "その他有価証券", "繰延税金負債", "法人税等調整額"],
      maxRows: 2,
      generator: function (useShuffle) {
        const drop = pick([100000, 200000], useShuffle);
        const tax = Math.round(drop * 0.3);
        return {
          question: `決算日に「その他有価証券」が取得原価より ${fmt(drop)}円 値下がりした（法定実効税率30%・全部純資産直入法・税効果適用）。決算整理仕訳を答えなさい。`,
          debit: [
            { account: "その他有価証券評価差額金", amount: drop - tax },
            { account: "繰延税金資産", amount: tax }
          ],
          credit: [{ account: "その他有価証券", amount: drop }],
          explanation: `値下がり時は評価益の逆パターン。借方に70%の「その他有価証券評価差額金」と30%の[[繰延税金資産]]を計上します。`,
          commonMistake: "値下がり時は繰延税金負債ではなく「繰延税金資産」が出ます。"
        };
      }
    },
    {
      id: "q-4-5-4", lessonId: "4-5", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "税効果会計"], prerequisiteLessons: ["4-5"], hasShuffle: true,
      accountChoices: ["繰延税金資産", "法人税等調整額", "繰延税金負債", "法人税等"],
      maxRows: 1,
      generator: function (useShuffle) {
        const prev = 30000;
        const endDiff = pick([150000, 200000], useShuffle);
        const endDta = Math.round(endDiff * 0.3);
        const add = endDta - prev;
        return {
          question: `前期末の繰延税金資産は ${fmt(prev)}円 であった。当期末の将来減算一時差異は ${fmt(endDiff)}円（法定実効税率30%）である。差額調整の税効果仕訳を答えなさい。`,
          debit: [{ account: "繰延税金資産", amount: add }],
          credit: [{ account: "法人税等調整額", amount: add }],
          explanation: `当期末の必要残高＝${fmt(endDiff)}×30%＝${fmt(endDta)}円。前期末 ${fmt(prev)}円 との差額 ${fmt(add)}円 だけ追加計上します。`,
          commonMistake: "差額補充法と同じく、前期末残高を引いた差額を仕訳します。"
        };
      }
    },
    {
      id: "q-4-5-5", lessonId: "4-5", stage: 4, level: 2, type: "number",
      tags: ["商業簿記", "税効果会計"], prerequisiteLessons: ["4-5"], hasShuffle: true,
      generator: function (useShuffle) {
        const d1 = pick([100000, 200000], useShuffle);
        const d2 = 100000;
        return {
          question: `当期末の将来減算一時差異は、貸倒引当金繰入超過額 ${fmt(d1)}円 と賞与引当金 ${fmt(d2)}円 の2つである（法定実効税率30%）。期末B/Sの繰延税金資産の金額を求めなさい。`,
          fields: [{ label: "期末繰延税金資産", answer: Math.round((d1 + d2) * 0.3), unit: "円" }],
          explanation: `一時差異合計 ${fmt(d1 + d2)}円 × 30% ＝ ${fmt(Math.round((d1 + d2) * 0.3))}円。`,
          commonMistake: "将来減算一時差異をすべて足してから税率を掛けます。"
        };
      }
    },
    {
      id: "q-4-5-6", lessonId: "4-5", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "税効果会計"], prerequisiteLessons: ["4-5"],
      question: "「繰延税金資産」の相手勘定（損益計算書に表示される税金調整科目）はどれですか？",
      options: ["法人税等", "未払法人税等", "法人税等調整額", "租税公課"],
      answerIndex: 2,
      explanation: "P/L上で法人税等の負担を調整するための科目が「法人税等調整額」です。",
      commonMistake: "その他有価証券の税効果のみ相手が「その他有価証券評価差額金」になります。"
    },

    // 4-6 (+4)
    {
      id: "q-4-6-3", lessonId: "4-6", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "本支店会計", "第1問対策"], prerequisiteLessons: ["4-6"], hasShuffle: true,
      accountChoices: ["本店より仕入", "本店", "支店", "支店へ売上", "仕入"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([180000, 240000, 300000], useShuffle);
        return {
          question: `本店が支店へ商品 ${fmt(amt)}円 を送付したが、決算日時点で支店に未達であった。支店側の未達事項整理仕訳を答えなさい。`,
          debit: [{ account: "本店より仕入", amount: amt }],
          credit: [{ account: "本店", amount: amt }],
          explanation: `支店側に「本店より仕入 / 本店」を追加すれば、本店の支店勘定と一致します。`,
          commonMistake: "相手科目は支店側なので「本店」です。"
        };
      }
    },
    {
      id: "q-4-6-4", lessonId: "4-6", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "本支店会計"], prerequisiteLessons: ["4-6"], hasShuffle: true,
      accountChoices: ["支店へ売上", "本店より仕入", "売上", "仕入", "本店", "支店"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([400000, 500000, 600000], useShuffle);
        return {
          question: `本店・支店の合併財務諸表を作成する際、本店へ計上されている「支店へ売上 ${fmt(amt)}円」と支店の「本店より仕入 ${fmt(amt)}円」を相殺消去する仕訳を答えなさい。`,
          debit: [{ account: "支店へ売上", amount: amt }],
          credit: [{ account: "本店より仕入", amount: amt }],
          explanation: `身内の売上と仕入は合併財務諸表では相殺してゼロにします。`,
          commonMistake: "左右をひっくり返して相殺消去します。"
        };
      }
    },
    {
      id: "q-4-6-5", lessonId: "4-6", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "本支店会計"], prerequisiteLessons: ["4-6"], hasShuffle: true,
      accountChoices: ["繰延内部利益戻入", "繰延内部利益", "損益", "仕入", "繰越商品"],
      maxRows: 1,
      generator: function (useShuffle) {
        const inv = pick([120000, 240000], useShuffle);
        const profit = Math.round(inv * 0.2 / 1.2); // 原価に20%加算
        return {
          question: `本店から支店へ原価の20%増しで送付した商品のうち、支店期末在庫として ${fmt(inv)}円（振替価格）が残っている。期末内部利益控除仕訳を答えなさい（期首内部利益ゼロ）。`,
          debit: [{ account: "繰延内部利益戻入", amount: profit }],
          credit: [{ account: "繰延内部利益", amount: profit }],
          explanation: `内部利益＝${fmt(inv)}×0.2÷1.2＝${fmt(profit)}円。これを「繰延内部利益戻入 / 繰延内部利益」で控除します。`,
          commonMistake: "×0.2ではなく、必ず「×0.2÷1.2」で計算すること！"
        };
      }
    },
    {
      id: "q-4-6-6", lessonId: "4-6", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "本支店会計"], prerequisiteLessons: ["4-6"],
      question: "「未達事項の整理」が終わったあと、本店側の『支店』勘定と支店側の『本店』勘定の残高はどうなりますか？",
      options: ["本店の金額の2倍になる", "貸借が逆で金額がピタリ一致する", "ゼロになる"],
      answerIndex: 1,
      explanation: "支店（借方）と本店（貸方）が同額で一致するため、合併時にまとめて相殺消去できます。",
      commonMistake: "一致しなければ未達事項の整理がまだ残っている合図です。"
    },

    // 4-7 (+4)
    {
      id: "q-4-7-3", lessonId: "4-7", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "財務諸表"], prerequisiteLessons: ["4-7"],
      question: "決算日の翌日から「1年以内に返済期限が来る長期借入金」は、貸借対照表のどこに表示しますか？",
      options: ["固定負債のまま", "流動負債（1年内返済予定長期借入金）", "流動資産", "純資産"],
      answerIndex: 1,
      explanation: "1年基準（ワン・イヤー・ルール）により、1年以内に返す分は流動負債に移します。",
      commonMistake: "名前が「長期」でも、返済が1年以内なら流動負債です。"
    },
    {
      id: "q-4-7-4", lessonId: "4-7", stage: 4, level: 2, type: "number",
      tags: ["商業簿記", "財務諸表"], prerequisiteLessons: ["4-7"], hasShuffle: true,
      generator: function (useShuffle) {
        const ord = pick([300000, 400000], useShuffle);
        const spGain = 50000;
        const spLoss = 30000;
        const tax = pick([100000, 120000], useShuffle);
        return {
          question: `経常利益 ${fmt(ord)}円、特別利益 ${fmt(spGain)}円、特別損失 ${fmt(spLoss)}円、法人税等 ${fmt(tax)}円 のとき、税引前当期純利益と当期純利益を求めなさい。`,
          fields: [
            { label: "税引前当期純利益", answer: ord + spGain - spLoss, unit: "円" },
            { label: "当期純利益", answer: ord + spGain - spLoss - tax, unit: "円" }
          ],
          explanation: `税引前＝${fmt(ord)}＋${fmt(spGain)}−${fmt(spLoss)}＝${fmt(ord + spGain - spLoss)}円。当期純利益＝${fmt(ord + spGain - spLoss)}−${fmt(tax)}＝${fmt(ord + spGain - spLoss - tax)}円。`,
          commonMistake: "特別損益のあとで法人税等を引きます。"
        };
      }
    },
    {
      id: "q-4-7-5", lessonId: "4-7", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "財務諸表"], prerequisiteLessons: ["4-7"],
      question: "「繰延税金資産」は日商簿記2級の貸借対照表（B/S）でどの区分に表示しますか？",
      options: ["流動資産", "有形固定資産", "投資その他の資産", "無形固定資産"],
      answerIndex: 2,
      explanation: "現在の会計基準では、繰延税金資産はすべて「投資その他の資産」（固定資産）に表示します。",
      commonMistake: "流動資産に置かないよう注意しましょう。"
    },
    {
      id: "q-4-7-6", lessonId: "4-7", stage: 4, level: 2, type: "number",
      tags: ["商業簿記", "財務諸表"], prerequisiteLessons: ["4-7"], hasShuffle: true,
      generator: function (useShuffle) {
        const sales = pick([1000000, 1500000], useShuffle);
        const cogs = 600000;
        const sga = 180000;
        return {
          question: `売上高 ${fmt(sales)}円、売上原価 ${fmt(cogs)}円、販売費及び一般管理費 ${fmt(sga)}円 のとき、売上総利益と営業利益を求めなさい。`,
          fields: [
            { label: "売上総利益", answer: sales - cogs, unit: "円" },
            { label: "営業利益", answer: sales - cogs - sga, unit: "円" }
          ],
          explanation: `売上総利益＝${fmt(sales - cogs)}円、営業利益＝${fmt(sales - cogs - sga)}円。`,
          commonMistake: "粗利＝売上総利益、本業の儲け＝営業利益！"
        };
      }
    },

    /* ================= STAGE 5 追加 (+24問: 各単元 -3〜-6) ================= */
    // 5-1 (+4)
    {
      id: "q-5-1-3", lessonId: "5-1", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "支配獲得日"], prerequisiteLessons: ["5-1"], hasShuffle: true,
      accountChoices: ["資本金", "利益剰余金", "のれん", "子会社株式", "非支配株主持分"],
      maxRows: 3,
      generator: function (useShuffle) {
        const cap = 500000, re = 100000;
        const gw = pick([80000, 120000], useShuffle);
        const inv = cap + re + gw;
        return {
          question: `親会社は子会社（資本金 ${fmt(cap)}円、利益剰余金 ${fmt(re)}円）の株式100%を ${fmt(inv)}円 で取得した。支配獲得日の相殺消去仕訳を答えなさい。`,
          debit: [
            { account: "資本金", amount: cap },
            { account: "利益剰余金", amount: re },
            { account: "のれん", amount: gw }
          ],
          credit: [{ account: "子会社株式", amount: inv }],
          explanation: `100%子会社なので[[非支配株主持分]]は発生せず、差額 ${fmt(gw)}円 が[[のれん]]になります。`,
          commonMistake: "100%取得のときは非支配株主持分ゼロ！"
        };
      }
    },
    {
      id: "q-5-1-4", lessonId: "5-1", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "負ののれん"], prerequisiteLessons: ["5-1"], hasShuffle: true,
      accountChoices: ["資本金", "利益剰余金", "子会社株式", "非支配株主持分", "負ののれん発生益", "のれん"],
      maxRows: 3,
      generator: function (useShuffle) {
        const cap = 800000, re = 200000; // total 1,000,000 -> 80%=800,000
        const bargain = pick([50000, 100000], useShuffle);
        const inv = 800000 - bargain;
        return {
          question: `子会社（資本金 ${fmt(cap)}円、利益剰余金 ${fmt(re)}円）の株式80%を ${fmt(inv)}円 で取得した（安く買えたケース）。支配獲得日の相殺消去仕訳を答えなさい。`,
          debit: [
            { account: "資本金", amount: cap },
            { account: "利益剰余金", amount: re }
          ],
          credit: [
            { account: "子会社株式", amount: inv },
            { account: "非支配株主持分", amount: 200000 },
            { account: "負ののれん発生益", amount: bargain }
          ],
          explanation: `親持分800,000円より安く買えた差額 ${fmt(bargain)}円 を貸方に「負ののれん発生益」（特別利益）で計上します。`,
          commonMistake: "負ののれん発生益は償却せず、その年に一括で利益計上します。"
        };
      }
    },
    {
      id: "q-5-1-5", lessonId: "5-1", stage: 5, level: 2, type: "number",
      tags: ["連結会計", "支配獲得日"], prerequisiteLessons: ["5-1"], hasShuffle: true,
      generator: function (useShuffle) {
        const bookEq = 1000000;
        const landUp = pick([200000, 300000], useShuffle);
        const totalEq = bookEq + landUp;
        const inv = Math.round(totalEq * 0.8) + 100000;
        return {
          question: `子会社の帳簿純資産 ${fmt(bookEq)}円（土地の時価評価差額 ＋${fmt(landUp)}円、税効果無視）。親会社が80%を ${fmt(inv)}円 で取得したときの、支配獲得日の「のれん」を求めなさい。`,
          fields: [{ label: "支配獲得日ののれん", answer: 100000, unit: "円" }],
          explanation: `時価純資産＝${fmt(totalEq)}円。親持分80%＝${fmt(totalEq * 0.8)}円。投資 ${fmt(inv)}−${fmt(totalEq * 0.8)}＝100,000円。`,
          commonMistake: "帳簿純資産ではなく、評価差額を加えた「時価純資産」を使います。"
        };
      }
    },
    {
      id: "q-5-1-6", lessonId: "5-1", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "支配獲得日"], prerequisiteLessons: ["5-1"],
      question: "「非支配株主持分」は、連結貸借対照表（連結B/S）のどの区分に表示されますか？",
      options: ["流動資産", "固定負債", "純資産の部", "営業外費用"],
      answerIndex: 2,
      explanation: "非支配株主持分は「純資産の部」に表示します。",
      commonMistake: "負債の部に入れないよう注意しましょう。"
    },

    // 5-2 (+4)
    {
      id: "q-5-2-3", lessonId: "5-2", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "のれん償却"], prerequisiteLessons: ["5-2"], hasShuffle: true,
      accountChoices: ["のれん償却", "のれん", "利益剰余金", "非支配株主持分"],
      maxRows: 1,
      generator: function (useShuffle) {
        const gw = pick([200000, 300000, 400000], useShuffle);
        const dep = gw / 10;
        return {
          question: `支配獲得日に計上したのれん ${fmt(gw)}円（10年均等償却）について、1年目末の連結修正仕訳を答えなさい。`,
          debit: [{ account: "のれん償却", amount: dep }],
          credit: [{ account: "のれん", amount: dep }],
          explanation: `1年目ののれん償却は「のれん償却 / のれん」（${fmt(dep)}円）です。`,
          commonMistake: "2年目以降の前期分（開始仕訳）は「利益剰余金 / のれん」に変わります。"
        };
      }
    },
    {
      id: "q-5-2-4", lessonId: "5-2", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "利益按分"], prerequisiteLessons: ["5-2"], hasShuffle: true,
      accountChoices: ["非支配株主に帰属する当期純利益", "非支配株主持分", "利益剰余金", "受取配当金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const ni = pick([200000, 300000, 400000], useShuffle);
        const nci = Math.round(ni * 0.2);
        return {
          question: `子会社（非支配株主持分比率20%）の当期純利益が ${fmt(ni)}円 であった。1年目末の利益按分の連結修正仕訳を答えなさい。`,
          debit: [{ account: "非支配株主に帰属する当期純利益", amount: nci }],
          credit: [{ account: "非支配株主持分", amount: nci }],
          explanation: `子会社純利益の20%（${fmt(nci)}円）を非支配株主へ振り分けます。`,
          commonMistake: "親比率80%を掛けてしまわないように！"
        };
      }
    },
    {
      id: "q-5-2-5", lessonId: "5-2", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "配当修正"], prerequisiteLessons: ["5-2"], hasShuffle: true,
      accountChoices: ["受取配当金", "利益剰余金", "非支配株主持分", "子会社株式"],
      maxRows: 1,
      generator: function (useShuffle) {
        const div = pick([60000, 100000, 120000], useShuffle);
        return {
          question: `100%子会社が親会社へ配当 ${fmt(div)}円 を支払った。連結修正仕訳を答えなさい。`,
          debit: [{ account: "受取配当金", amount: div }],
          credit: [{ account: "利益剰余金", amount: div }],
          explanation: `100%子会社なので全額「受取配当金 / 利益剰余金」で相殺消去します。`,
          commonMistake: "親会社の受取配当金だけが残ったままにならないよう消去します。"
        };
      }
    },
    {
      id: "q-5-2-6", lessonId: "5-2", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "1年目連結"], prerequisiteLessons: ["5-2"],
      question: "「のれん償却」は連結損益計算書（連結P/L）のどの区分に表示されますか？",
      options: ["売上原価", "販売費及び一般管理費", "営業外費用", "特別損失"],
      answerIndex: 1,
      explanation: "のれん償却は「販売費及び一般管理費」に表示します。",
      commonMistake: "営業利益を計算する段階で差し引かれます。"
    },

    // 5-3 (+4)
    {
      id: "q-5-3-3", lessonId: "5-3", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "開始仕訳"], prerequisiteLessons: ["5-2", "5-3"], hasShuffle: true,
      accountChoices: ["利益剰余金", "のれん", "のれん償却", "非支配株主持分"],
      maxRows: 1,
      generator: function (useShuffle) {
        const dep = pick([10000, 20000, 30000], useShuffle);
        return {
          question: `2年目の連結において、前期（1年目）に行った「のれん償却 ${fmt(dep)}円 / のれん ${fmt(dep)}円」を引き継ぐ開始仕訳を答えなさい。`,
          debit: [{ account: "利益剰余金", amount: dep }],
          credit: [{ account: "のれん", amount: dep }],
          explanation: `前期のP/L科目「のれん償却」は「利益剰余金」に置き換えます。`,
          commonMistake: "貸方は前期と同じく「のれん」のままです。"
        };
      }
    },
    {
      id: "q-5-3-4", lessonId: "5-3", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "開始仕訳"], prerequisiteLessons: ["5-2", "5-3"], hasShuffle: true,
      accountChoices: ["利益剰余金", "非支配株主持分", "非支配株主に帰属する当期純利益", "受取配当金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const nci = pick([40000, 50000, 60000], useShuffle);
        return {
          question: `2年目の開始仕訳：前期に計上した子会社利益按分（非支配株主に帰属する当期純利益 ${fmt(nci)}円 / 非支配株主持分 ${fmt(nci)}円）を引き継ぐ仕訳を答えなさい。`,
          debit: [{ account: "利益剰余金", amount: nci }],
          credit: [{ account: "非支配株主持分", amount: nci }],
          explanation: `前期のP/L科目を「利益剰余金」に置き換え、貸方は「非支配株主持分」のままにします。`,
          commonMistake: "開始仕訳ではP/L科目は一切出てきません！"
        };
      }
    },
    {
      id: "q-5-3-5", lessonId: "5-3", stage: 5, level: 2, type: "number",
      tags: ["連結会計", "非支配株主持分", "第3問対策"], prerequisiteLessons: ["5-2", "5-3"], hasShuffle: true,
      generator: function (useShuffle) {
        const sEndEq = pick([1500000, 1800000], useShuffle);
        return {
          question: `未実現利益（アップストリーム）がない場合で、2年目末の子会社の純資産合計が ${fmt(sEndEq)}円、非支配株主持分比率が20%のとき、連結B/Sの非支配株主持分残高を求めなさい。`,
          fields: [{ label: "2年目末 非支配株主持分", answer: Math.round(sEndEq * 0.2), unit: "円" }],
          explanation: `子会社純資産期末残高 ${fmt(sEndEq)} × 20% ＝ ${fmt(Math.round(sEndEq * 0.2))}円。`,
          commonMistake: "タイムテーブルの積み上げと一致する検算テクニックです！"
        };
      }
    },
    {
      id: "q-5-3-6", lessonId: "5-3", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "開始仕訳"], prerequisiteLessons: ["5-3"],
      question: "2年目の開始仕訳で「利益剰余金」に置き換えられる科目はどれですか？",
      options: ["のれん・非支配株主持分（B/S科目）", "のれん償却・受取配当金・非支配利益（P/L科目）", "資本金・子会社株式"],
      answerIndex: 1,
      explanation: "開始仕訳では、前期までのP/L科目だけが「利益剰余金」に変わります。",
      commonMistake: "B/S科目は前期と同じ科目のまま引き継ぎます。"
    },

    // 5-4 (+4)
    {
      id: "q-5-4-3", lessonId: "5-4", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "内部取引消去"], prerequisiteLessons: ["5-4"], hasShuffle: true,
      accountChoices: ["売上高", "売上原価", "仕入", "売掛金", "買掛金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([300000, 500000, 700000], useShuffle);
        return {
          question: `当期に親会社から子会社へ商品 ${fmt(amt)}円 を販売した。内部取引の相殺消去仕訳を答えなさい。`,
          debit: [{ account: "売上高", amount: amt }],
          credit: [{ account: "売上原価", amount: amt }],
          explanation: `連結P/Lの科目「売上高 / 売上原価」で相殺消去します。`,
          commonMistake: "貸方は「仕入」ではなく「売上原価」です。"
        };
      }
    },
    {
      id: "q-5-4-4", lessonId: "5-4", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "債権債務消去"], prerequisiteLessons: ["5-4"], hasShuffle: true,
      accountChoices: ["支払手形", "受取手形", "買掛金", "売掛金", "売上高"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([100000, 150000, 200000], useShuffle);
        return {
          question: `子会社に対する受取手形 ${fmt(amt)}円 と、親会社に対する支払手形 ${fmt(amt)}円 を相殺消去する連結修正仕訳を答えなさい。`,
          debit: [{ account: "支払手形", amount: amt }],
          credit: [{ account: "受取手形", amount: amt }],
          explanation: `負債の支払手形を借方、資産の受取手形を貸方に書いて相殺します。`,
          commonMistake: "左右を逆にしないようホームポジションの反対側で消します。"
        };
      }
    },
    {
      id: "q-5-4-5", lessonId: "5-4", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "債権債務消去"], prerequisiteLessons: ["5-4"], hasShuffle: true,
      accountChoices: ["借入金", "貸付金", "受取利息", "支払利息"],
      maxRows: 2,
      generator: function (useShuffle) {
        const loan = pick([500000, 800000], useShuffle);
        const interest = 10000;
        return {
          question: `親会社から子会社への貸付金 ${fmt(loan)}円 と、当期利息 ${fmt(interest)}円 の相殺消去仕訳を答えなさい。`,
          debit: [
            { account: "借入金", amount: loan },
            { account: "受取利息", amount: interest }
          ],
          credit: [
            { account: "貸付金", amount: loan },
            { account: "支払利息", amount: interest }
          ],
          explanation: `元本のペア（借入金/貸付金）と利息のペア（受取利息/支払利息）をそれぞれ逆側に書いて消します。`,
          commonMistake: "利息のペアの左右を取り違えないよう注意！"
        };
      }
    },
    {
      id: "q-5-4-6", lessonId: "5-4", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "債権債務消去"], prerequisiteLessons: ["5-4"],
      question: "親子会社間の売掛金・買掛金を相殺消去した際、その売掛金に設定していた貸倒引当金はどうしますか？",
      options: ["そのまま残す", "セットで取り消す（貸倒引当金 / 貸倒引当金繰入）", "2倍にする"],
      answerIndex: 1,
      explanation: "債権を消したのに引当金だけ残すのはおかしいので、必ずセットで調整します。",
      commonMistake: "債権債務消去と貸倒引当金調整は必ずセットで思い出しましょう。"
    },

    // 5-5 (+4)
    {
      id: "q-5-5-3", lessonId: "5-5", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "未実現利益", "ダウンストリーム"], prerequisiteLessons: ["5-5"], hasShuffle: true,
      accountChoices: ["売上原価", "商品", "非支配株主持分", "非支配株主に帰属する当期純利益", "売上高"],
      maxRows: 1,
      generator: function (useShuffle) {
        const profit = pick([20000, 35000, 50000], useShuffle);
        return {
          question: `ダウンストリーム（親→子）：子会社の期末商品に含まれる未実現利益 ${fmt(profit)}円 を消去する連結修正仕訳を答えなさい。`,
          debit: [{ account: "売上原価", amount: profit }],
          credit: [{ account: "商品", amount: profit }],
          explanation: `ダウンストリームは親会社100%負担なので「売上原価 / 商品」の1本だけで完了します。`,
          commonMistake: "非支配株主持分への按分をしないこと！"
        };
      }
    },
    {
      id: "q-5-5-4", lessonId: "5-5", stage: 5, level: 2, type: "number",
      tags: ["連結会計", "未実現利益"], prerequisiteLessons: ["5-5"], hasShuffle: true,
      generator: function (useShuffle) {
        const inv = pick([125000, 250000], useShuffle);
        const profit = Math.round(inv * 0.25 / 1.25);
        return {
          question: `親会社は原価に25%の利益を加算して子会社へ販売している。子会社の期末在庫 ${fmt(inv)}円（親会社仕入分）に含まれる未実現利益を求めなさい。`,
          fields: [{ label: "未実現利益の金額", answer: profit, unit: "円" }],
          explanation: `${fmt(inv)} × 0.25 ÷ 1.25 ＝ ${fmt(profit)}円。`,
          commonMistake: "「原価に25%加算」のときは ×0.25÷1.25（＝÷5）で計算します！"
        };
      }
    },
    {
      id: "q-5-5-5", lessonId: "5-5", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "未実現利益", "土地"], prerequisiteLessons: ["5-5"], hasShuffle: true,
      accountChoices: ["固定資産売却益", "土地", "売上原価", "利益剰余金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const cost = 500000, sell = pick([650000, 700000], useShuffle);
        const gain = sell - cost;
        return {
          question: `親会社が帳簿価額 ${fmt(cost)}円 の土地を子会社へ ${fmt(sell)}円 で売却した。当期の連結修正仕訳を答えなさい。`,
          debit: [{ account: "固定資産売却益", amount: gain }],
          credit: [{ account: "土地", amount: gain }],
          explanation: `土地の未実現利益 ${fmt(gain)}円 を消去し、土地を元の簿価に戻します。`,
          commonMistake: "土地は減価償却しないため、外へ売るまで毎期引き継ぎます。"
        };
      }
    },
    {
      id: "q-5-5-6", lessonId: "5-5", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "未実現利益"], prerequisiteLessons: ["5-5"],
      question: "「アップストリーム（子会社→親会社）」の未実現利益を消去したとき、非支配株主持分への負担按分仕訳はどれですか？",
      options: [
        "非支配株主持分 / 非支配株主に帰属する当期純利益",
        "非支配株主に帰属する当期純利益 / 非支配株主持分",
        "按分仕訳は不要である"
      ],
      answerIndex: 0,
      explanation: "子会社の利益が削られるため、通常の利益按分とは逆向き（非支配株主持分が減る側＝左）になります。",
      commonMistake: "通常の利益按分と左右が逆になる点が超頻出です。"
    },

    // 5-6 (+4)
    {
      id: "q-5-6-3", lessonId: "5-6", stage: 5, level: 2, type: "number",
      tags: ["連結会計", "連結財務諸表", "第3問対策"], prerequisiteLessons: ["5-4", "5-5", "5-6"], hasShuffle: true,
      generator: function (useShuffle) {
        const pC = pick([1000000, 1200000], useShuffle), sC = 600000, inter = 200000, endP = 25000;
        return {
          question: `親売上原価 ${fmt(pC)}円、子売上原価 ${fmt(sC)}円、内部売上高 ${fmt(inter)}円、期末商品未実現利益 ${fmt(endP)}円（期首未実現利益ゼロ）。連結売上原価を求めなさい。`,
          fields: [{ label: "連結売上原価", answer: pC + sC - inter + endP, unit: "円" }],
          explanation: `親(${fmt(pC)}) ＋ 子(${fmt(sC)}) − 内部売上(${fmt(inter)}) ＋ 期末未実現利益(${fmt(endP)}) ＝ ${fmt(pC + sC - inter + endP)}円。`,
          commonMistake: "期末未実現利益は「売上原価 / 商品」で借方に足されるため＋プラスします！"
        };
      }
    },
    {
      id: "q-5-6-4", lessonId: "5-6", stage: 5, level: 2, type: "number",
      tags: ["連結会計", "連結財務諸表"], prerequisiteLessons: ["5-2", "5-6"], hasShuffle: true,
      generator: function (useShuffle) {
        const consNi = pick([500000, 600000], useShuffle);
        const nciNi = 40000;
        return {
          question: `連結上の当期純利益が ${fmt(consNi)}円、非支配株主に帰属する当期純利益が ${fmt(nciNi)}円 のとき、親会社株主に帰属する当期純利益を求めなさい。`,
          fields: [{ label: "親会社株主に帰属する当期純利益", answer: consNi - nciNi, unit: "円" }],
          explanation: `連結P/Lの最終行＝${fmt(consNi)} − ${fmt(nciNi)} ＝ ${fmt(consNi - nciNi)}円。`,
          commonMistake: "グループ全体の利益から非支配株主の取り分を引いた残りです。"
        };
      }
    },
    {
      id: "q-5-6-5", lessonId: "5-6", stage: 5, level: 2, type: "number",
      tags: ["連結会計", "連結B/S"], prerequisiteLessons: ["5-5", "5-6"], hasShuffle: true,
      generator: function (useShuffle) {
        const pInv = pick([300000, 400000], useShuffle);
        const sInv = 200000;
        const up = 30000;
        return {
          question: `親会社の期末商品 ${fmt(pInv)}円、子会社の期末商品 ${fmt(sInv)}円、期末商品に含まれる未実現利益 ${fmt(up)}円。連結B/Sに載る「商品」の金額を求めなさい。`,
          fields: [{ label: "連結B/S「商品」", answer: pInv + sInv - up, unit: "円" }],
          explanation: `親(${fmt(pInv)})＋子(${fmt(sInv)})−未実現利益(${fmt(up)})＝${fmt(pInv + sInv - up)}円。`,
          commonMistake: "未実現利益消去で「商品」は貸方で減るためマイナスします。"
        };
      }
    },
    {
      id: "q-5-6-6", lessonId: "5-6", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "連結財務諸表"], prerequisiteLessons: ["5-6"],
      question: "「ダウンストリームの未実現利益」が期末商品に含まれていた場合、連結B/Sの「非支配株主持分」は減りますか？",
      options: ["減る", "変わらない（親会社が100%負担するため）"],
      answerIndex: 1,
      explanation: "親→子のダウンストリームは非支配株主持分に影響しません。",
      commonMistake: "非支配株主持分が減るのは「アップストリーム（子→親）」のときだけです。"
    }
  );
})();
