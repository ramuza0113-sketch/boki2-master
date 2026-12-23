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
    /* ================= STAGE 1 追加 (+20問: 各単元 -3〜-6) ================= */
    // 1-1 (+4)
    {
      id: "q-1-1-3", lessonId: "1-1", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "B/S・P/L"], prerequisiteLessons: ["1-1"],
      question: "損益計算書（P/L）で計算された「当期純利益」は、最終的に貸借対照表（B/S）のどこに合算されますか？",
      options: ["資産の部（現金）", "負債の部（借入金）", "純資産の部（繰越利益剰余金）", "資産の部（商品）"],
      answerIndex: 2,
      explanation: "1年間の儲け（当期純利益）は、会社に蓄えられる正味の財産として[[純資産]]の部（繰越利益剰余金）に合算されます。",
      commonMistake: "利益＝現金の増加とは限りません（売掛金などの形で増えることもあります）。"
    },
    {
      id: "q-1-1-4", lessonId: "1-1", stage: 1, level: 2, type: "number",
      tags: ["超入門", "B/S"], prerequisiteLessons: ["1-1"], hasShuffle: true,
      generator: function (useShuffle) {
        const asset = pick([1500000, 2000000, 3200000], useShuffle);
        const liab = pick([600000, 800000], useShuffle);
        return {
          question: `決算日の資産合計が ${fmt(asset)}円、負債合計が ${fmt(liab)}円 であるとき、純資産の合計額を求めなさい。`,
          fields: [{ label: "純資産合計", answer: asset - liab, unit: "円" }],
          explanation: `貸借対照表の等式より「資産 − 負債 ＝ 純資産」です。${fmt(asset)} − ${fmt(liab)} ＝ ${fmt(asset - liab)}円。`,
          commonMistake: "資産と負債を足さないこと！左（資産）＝右（負債＋純資産）です。"
        };
      }
    },
    {
      id: "q-1-1-5", lessonId: "1-1", stage: 1, level: 2, type: "number",
      tags: ["超入門", "P/L"], prerequisiteLessons: ["1-1"], hasShuffle: true,
      generator: function (useShuffle) {
        const rev = pick([1200000, 1800000, 2500000], useShuffle);
        const exp = pick([900000, 1050000], useShuffle);
        return {
          question: `当期の収益合計が ${fmt(rev)}円、費用合計が ${fmt(exp)}円 であった。当期純利益を求めなさい。`,
          fields: [{ label: "当期純利益", answer: rev - exp, unit: "円" }],
          explanation: `損益計算書の等式より「収益 − 費用 ＝ 当期純利益」です。${fmt(rev)} − ${fmt(exp)} ＝ ${fmt(rev - exp)}円。`,
          commonMistake: "売上高（収益）がそのまま利益になるわけではありません。"
        };
      }
    },
    {
      id: "q-1-1-6", lessonId: "1-1", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "B/S・P/L"], prerequisiteLessons: ["1-1"],
      question: "次のうち、貸借対照表（B/S）ではなく損益計算書（P/L）に載る勘定科目はどれですか？",
      options: ["売掛金", "買掛金", "減価償却費", "減価償却累計額"],
      answerIndex: 2,
      explanation: "減価償却費は「費用」なのでP/Lに載ります。一方、[[減価償却累計額]]は資産のマイナスとしてB/Sに載ります。",
      commonMistake: "「〜費」とつけば基本はP/L、「〜累計額」「〜引当金」はB/Sと区別しましょう。"
    },

    // 1-2 (+4)
    {
      id: "q-1-2-3", lessonId: "1-2", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "5要素ルール"], prerequisiteLessons: ["1-2"],
      question: "「借入金（負債）」を返済して負債が減ったとき、借入金は仕訳のどちら側に書きますか？",
      options: ["左（借方）", "右（貸方）"],
      answerIndex: 0,
      explanation: "負債のホームポジションは右（貸方）なので、減ったときは反対の「左（借方）」に書いて消します。",
      commonMistake: "「増えたらホーム側、減ったら反対側」の原則を常に使いましょう。"
    },
    {
      id: "q-1-2-4", lessonId: "1-2", stage: 1, level: 2, type: "journal",
      tags: ["超入門", "5要素ルール"], prerequisiteLessons: ["1-2"], hasShuffle: true,
      accountChoices: ["借入金", "当座預金", "現金", "支払利息", "買掛金", "資本金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([200000, 300000, 500000], useShuffle);
        return {
          question: `銀行からの借入金 ${fmt(amt)}円 を当座預金口座から返済した（利息は考慮しない）。`,
          debit: [{ account: "借入金", amount: amt }],
          credit: [{ account: "当座預金", amount: amt }],
          explanation: `負債の[[借入金]]が減るので左、資産の[[当座預金]]が減るので右に記入します。`,
          commonMistake: "借入金を右のままにしないこと。負債の減少は左（借方）です。"
        };
      }
    },
    {
      id: "q-1-2-5", lessonId: "1-2", stage: 1, level: 2, type: "journal",
      tags: ["超入門", "小切手"], prerequisiteLessons: ["1-2"], hasShuffle: true,
      accountChoices: ["現金", "当座預金", "売掛金", "買掛金", "売上", "仕入"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([80000, 120000, 150000], useShuffle);
        return {
          question: `得意先に対する売掛金 ${fmt(amt)}円 の回収として、得意先振出の小切手を受け取った（直ちに銀行に預け入れていない）。`,
          debit: [{ account: "現金", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: "他人振出の小切手はいつでも銀行で現金に換えられるため、簿記では「現金」として処理します。",
          commonMistake: "自分が小切手を振り出したときは「当座預金」減、他人からもらったときは「現金」増！"
        };
      }
    },
    {
      id: "q-1-2-6", lessonId: "1-2", stage: 1, level: 2, type: "journal",
      tags: ["超入門", "小切手"], prerequisiteLessons: ["1-2"], hasShuffle: true,
      accountChoices: ["買掛金", "当座預金", "現金", "売掛金", "仕入", "支払手形"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([90000, 140000, 210000], useShuffle);
        return {
          question: `仕入先への買掛金 ${fmt(amt)}円 の支払いとして、小切手を振り出して渡した。`,
          debit: [{ account: "買掛金", amount: amt }],
          credit: [{ account: "当座預金", amount: amt }],
          explanation: "自社振出の小切手は[[当座預金]]から引き落とされるため、貸方を「当座預金」にします。",
          commonMistake: "受け取ったとき（現金）と振り出したとき（当座預金）の違いは超頻出！"
        };
      }
    },

    // 1-3 (+4)
    {
      id: "q-1-3-3", lessonId: "1-3", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "仕訳基本"], prerequisiteLessons: ["1-2", "1-3"],
      question: "「商品以外のモノ（古いパソコン等）」を売却して代金が翌月払いになったとき、使う勘定科目はどれですか？",
      options: ["売掛金", "未収入金", "買掛金", "未払金"],
      answerIndex: 1,
      explanation: "本業の商品＝売掛金／買掛金、商品以外のモノ（固定資産など）＝未収入金／未払金と使い分けます。",
      commonMistake: "受け取る側が「未収入金」、支払う側が「未払金」です。"
    },
    {
      id: "q-1-3-4", lessonId: "1-3", stage: 1, level: 2, type: "journal",
      tags: ["超入門", "掛取引"], prerequisiteLessons: ["1-2", "1-3"], hasShuffle: true,
      accountChoices: ["買掛金", "売掛金", "仕入", "売上", "現金", "当座預金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([30000, 45000, 60000], useShuffle);
        return {
          question: `掛けで仕入れた商品のうち、品違いのため ${fmt(amt)}円 分を返品（仕入戻し）した。`,
          debit: [{ account: "買掛金", amount: amt }],
          credit: [{ account: "仕入", amount: amt }],
          explanation: "返品したときは、仕入時の逆仕訳（買掛金 / 仕入）を行って買掛金と仕入を両方減らします。",
          commonMistake: "仕入の取消なので貸方は「商品」ではなく「仕入」です。"
        };
      }
    },
    {
      id: "q-1-3-5", lessonId: "1-3", stage: 1, level: 2, type: "journal",
      tags: ["超入門", "掛取引"], prerequisiteLessons: ["1-2", "1-3"], hasShuffle: true,
      accountChoices: ["当座預金", "売掛金", "現金", "売上", "買掛金", "支払手数料"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([180000, 240000, 320000], useShuffle);
        return {
          question: `得意先に対する売掛金 ${fmt(amt)}円 が当座預金口座に振り込まれた。`,
          debit: [{ account: "当座預金", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: "振込入金により[[当座預金]]（資産）が増え、[[売掛金]]（資産）が回収されて減ります。",
          commonMistake: "貸方を「売上」にしないこと！売上は販売時にすでに計上済みです。"
        };
      }
    },
    {
      id: "q-1-3-6", lessonId: "1-3", stage: 1, level: 2, type: "journal",
      tags: ["超入門", "掛取引"], prerequisiteLessons: ["1-2", "1-3"], hasShuffle: true,
      accountChoices: ["仕入", "買掛金", "現金", "当座預金", "未払金", "売上"],
      maxRows: 2,
      generator: function (useShuffle) {
        const total = pick([200000, 300000, 400000], useShuffle);
        const cash = 50000;
        return {
          question: `商品 ${fmt(total)}円 を仕入れ、代金のうち ${fmt(cash)}円 は現金で支払い、残額は掛けとした。`,
          debit: [{ account: "仕入", amount: total }],
          credit: [
            { account: "現金", amount: cash },
            { account: "買掛金", amount: total - cash }
          ],
          explanation: `費用である仕入 ${fmt(total)}円 を借方に計上し、貸方に現金支払分と残りの[[買掛金]]を分けます。`,
          commonMistake: "商品仕入の掛けは「未払金」ではなく「買掛金」です。"
        };
      }
    },

    // 1-4 (+4)
    {
      id: "q-1-4-3", lessonId: "1-4", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "試算表"], prerequisiteLessons: ["1-4"],
      question: "「試算表」で必ず成り立つチェックルールはどれですか？",
      options: ["現金残高と売上高が一致する", "借方合計と貸方合計が一致する", "資産と費用が一致する", "負債と純資産が一致する"],
      answerIndex: 1,
      explanation: "すべての仕訳で借方と貸方が同じ金額なので、集計表である[[試算表]]の左右合計も必ず一致します。",
      commonMistake: "左右合計が合わないときは、転記漏れや片側の金額ミスが起きています。"
    },
    {
      id: "q-1-4-4", lessonId: "1-4", stage: 1, level: 2, type: "number",
      tags: ["超入門", "T字勘定"], prerequisiteLessons: ["1-4"], hasShuffle: true,
      generator: function (useShuffle) {
        const beg = pick([300000, 400000, 500000], useShuffle);
        const buy = pick([200000, 250000], useShuffle);
        const pay = pick([150000, 180000], useShuffle);
        return {
          question: `買掛金勘定（負債）の期首残高 ${fmt(beg)}円、当期の掛仕入高 ${fmt(buy)}円、当期の買掛金支払額 ${fmt(pay)}円。期末残高（貸方残高）を求めなさい。`,
          fields: [{ label: "買掛金の期末残高", answer: beg + buy - pay, unit: "円" }],
          explanation: `負債の残高は「期首(${fmt(beg)}) ＋ 増加(${fmt(buy)}) − 減少(${fmt(pay)}) ＝ ${fmt(beg + buy - pay)}円」。`,
          commonMistake: "負債は右（貸方）が増える側、左（借方）が減る側です。"
        };
      }
    },
    {
      id: "q-1-4-5", lessonId: "1-4", stage: 1, level: 2, type: "number",
      tags: ["超入門", "試算表"], prerequisiteLessons: ["1-4"], hasShuffle: true,
      generator: function (useShuffle) {
        const cash = 200000;
        const ar = pick([300000, 400000], useShuffle);
        const ap = 150000;
        const cap = cash + ar - ap;
        return {
          question: `次の残高試算表で、資本金の金額を逆算して求めなさい。\n現金 ${fmt(cash)}円、売掛金 ${fmt(ar)}円、買掛金 ${fmt(ap)}円、資本金 [ ？ ]円。`,
          fields: [{ label: "資本金の金額", answer: cap, unit: "円" }],
          explanation: `借方合計（現金＋売掛金＝${fmt(cash + ar)}円）＝貸方合計（買掛金＋資本金）。よって資本金＝${fmt(cash + ar)}−${fmt(ap)}＝${fmt(cap)}円。`,
          commonMistake: "左右の合計を一致させるだけで簡単に逆算できます。"
        };
      }
    },
    {
      id: "q-1-4-6", lessonId: "1-4", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "試算表"], prerequisiteLessons: ["1-4"],
      question: "「決算整理前残高試算表」と「決算整理後残高試算表」の関係として正しいものはどれですか？",
      options: [
        "決算整理前T/BがそのままB/S・P/Lになる",
        "決算整理前T/B ＋ 決算整理仕訳 ＝ 決算整理後T/B",
        "決算整理後T/Bは翌年の取引だけをまとめた表である"
      ],
      answerIndex: 1,
      explanation: "決算整理前残高試算表に決算整理仕訳を反映したものが、B/S・P/Lのもとになる決算整理後残高試算表です。",
      commonMistake: "第3問で「前T/Bの金額」をそのままB/Sに書かないよう注意！"
    },

    // 1-5 (+4)
    {
      id: "q-1-5-3", lessonId: "1-5", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "決算整理"], prerequisiteLessons: ["1-5"],
      question: "次のうち、通常「決算整理仕訳」として年末にまとめて行うものはどれですか？",
      options: ["現金で商品を仕入れた", "得意先から売掛金が振り込まれた", "減価償却費や貸倒引当金繰入を計上した", "従業員を新しく採用した"],
      answerIndex: 2,
      explanation: "減価償却や引当金、在庫評価、経過勘定などは決算日にまとめて調整する決算整理仕訳です。",
      commonMistake: "日々の売買・入金は日常仕訳、期間や価値の微調整は決算整理仕訳です。"
    },
    {
      id: "q-1-5-4", lessonId: "1-5", stage: 1, level: 2, type: "number",
      tags: ["超入門", "決算整理"], prerequisiteLessons: ["1-4", "1-5"], hasShuffle: true,
      generator: function (useShuffle) {
        const pre = pick([200000, 350000, 500000], useShuffle);
        const add = pick([50000, 80000], useShuffle);
        return {
          question: `決算整理前残高試算表の「減価償却累計額」は ${fmt(pre)}円 であった。当期の減価償却費 ${fmt(add)}円（間接法）を計上したあとの減価償却累計額残高を求めなさい。`,
          fields: [{ label: "決算整理後の減価償却累計額", answer: pre + add, unit: "円" }],
          explanation: `前期までの累計 ${fmt(pre)}円 に当期分 ${fmt(add)}円 を足して ${fmt(pre + add)}円 になります。`,
          commonMistake: "当期分だけでなく、前T/Bの残高に足し算するのを忘れずに！"
        };
      }
    },
    {
      id: "q-1-5-5", lessonId: "1-5", stage: 1, level: 2, type: "number",
      tags: ["超入門", "決算整理"], prerequisiteLessons: ["1-5"], hasShuffle: true,
      generator: function (useShuffle) {
        const preRent = pick([120000, 140000, 150000], useShuffle);
        const prepaid = pick([10000, 20000], useShuffle);
        return {
          question: `決算整理前残高試算表の「支払家賃」は ${fmt(preRent)}円 であったが、このうち翌期分が ${fmt(prepaid)}円 含まれている。当期の正しい支払家賃（P/L計上額）を求めなさい。`,
          fields: [{ label: "当期の支払家賃", answer: preRent - prepaid, unit: "円" }],
          explanation: `翌期分 ${fmt(prepaid)}円 を差し引いた ${fmt(preRent - prepaid)}円 が当期の正しい費用です。`,
          commonMistake: "翌期分は「前払費用」に振り替えて当期の費用から引きます。"
        };
      }
    },
    {
      id: "q-1-5-6", lessonId: "1-5", stage: 1, level: 2, type: "journal",
      tags: ["超入門", "決算整理"], prerequisiteLessons: ["1-2", "1-5"], hasShuffle: true,
      accountChoices: ["給料", "未払費用", "前払費用", "現金", "当座預金", "買掛金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([80000, 120000, 160000], useShuffle);
        return {
          question: `決算において、当期分の給料 ${fmt(amt)}円 が未払いであった。見越計上の決算整理仕訳を答えなさい（相手科目は「未払費用」を使用）。`,
          debit: [{ account: "給料", amount: amt }],
          credit: [{ account: "未払費用", amount: amt }],
          explanation: `当期の費用である給料を左に ${fmt(amt)}円 足し、あとで払う義務（[[未払費用]]＝負債）を右に計上します。`,
          commonMistake: "未払＝負債（右）、前払＝資産（左）！"
        };
      }
    },

    /* ================= STAGE 2 追加 (+32問: 各単元 -3〜-6) ================= */
    // 2-1 (+4)
    {
      id: "q-2-1-3", lessonId: "2-1", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "原価の3要素"], prerequisiteLessons: ["2-1"], hasShuffle: true,
      generator: function (useShuffle) {
        const dm = pick([300000, 400000], useShuffle);
        const dl = pick([200000, 250000], useShuffle);
        const ovh = pick([150000, 180000], useShuffle);
        const sga = 100000;
        return {
          question: `直接材料費 ${fmt(dm)}円、直接労務費 ${fmt(dl)}円、製造間接費 ${fmt(ovh)}円、本社営業費 ${fmt(sga)}円 が発生した。当月の製造原価合計と加工費（直接労務費＋製造間接費）を求めなさい。`,
          fields: [
            { label: "当月製造原価合計", answer: dm + dl + ovh, unit: "円" },
            { label: "加工費", answer: dl + ovh, unit: "円" }
          ],
          explanation: `製造原価＝${fmt(dm)}＋${fmt(dl)}＋${fmt(ovh)}＝${fmt(dm + dl + ovh)}円（本社営業費は非原価で除く）。加工費＝${fmt(dl)}＋${fmt(ovh)}＝${fmt(dl + ovh)}円。`,
          commonMistake: "本社営業費（販管費）を製造原価に足してしまうのが定番ミス！"
        };
      }
    },
    {
      id: "q-2-1-4", lessonId: "2-1", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "原価の3要素"], prerequisiteLessons: ["2-1"], hasShuffle: true,
      generator: function (useShuffle) {
        const dm = pick([250000, 350000], useShuffle);
        const dl = pick([150000, 200000], useShuffle);
        const de = 50000;
        return {
          question: `直接材料費 ${fmt(dm)}円、直接労務費 ${fmt(dl)}円、直接経費 ${fmt(de)}円 のとき、素価（直接原価合計）を求めなさい。`,
          fields: [{ label: "素価（直接原価合計）", answer: dm + dl + de, unit: "円" }],
          explanation: `素価＝直接材料費＋直接労務費＋直接経費＝${fmt(dm + dl + de)}円。`,
          commonMistake: "間接費は素価には含めません。"
        };
      }
    },
    {
      id: "q-2-1-5", lessonId: "2-1", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "原価の3要素"], prerequisiteLessons: ["2-1"],
      question: "「直接材料費以外のすべての製造原価（直接労務費・直接経費・製造間接費）」をまとめた呼び方はどれですか？",
      options: ["素価", "加工費", "販管費", "売上原価"],
      answerIndex: 1,
      explanation: "総合原価計算でボックスを2つに分けるときの「加工費」は、直接材料費以外の製造原価すべてをまとめたものです。",
      commonMistake: "直接材料費＝素材そのもの、加工費＝加工するためのコスト全部！"
    },
    {
      id: "q-2-1-6", lessonId: "2-1", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "原価の3要素"], prerequisiteLessons: ["2-1"],
      question: "次のうち「非原価項目（製品原価にも販管費にも入れない）」はどれですか？",
      options: ["工場機械の減価償却費", "直接工の賃金", "銀行借入金の支払利息", "工場の水道光熱費"],
      answerIndex: 2,
      explanation: "支払利息や法人税等、異常な災害損失などは財務活動等の項目であり、製品原価に含めません。",
      commonMistake: "「支払利息」は営業外費用なので工業簿記の原価計算から外します。"
    },

    // 2-2 (+4)
    {
      id: "q-2-2-3", lessonId: "2-2", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "勘定連絡図", "第4問対策"], prerequisiteLessons: ["2-2"], hasShuffle: true,
      accountChoices: ["仕掛品", "製造間接費", "賃金", "材料", "製品", "現金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const direct = pick([280000, 350000, 420000], useShuffle);
        const indirect = pick([70000, 90000], useShuffle);
        return {
          question: `当月の賃金消費額のうち、直接作業分が ${fmt(direct)}円、間接作業・手待時間分が ${fmt(indirect)}円 であった。仕訳を答えなさい。`,
          debit: [
            { account: "仕掛品", amount: direct },
            { account: "製造間接費", amount: indirect }
          ],
          credit: [{ account: "賃金", amount: direct + indirect }],
          explanation: `直接作業分は[[仕掛品]]、間接作業・手待時間分は[[製造間接費]]へ振り替えます。`,
          commonMistake: "手待時間も製品ごとに特定できないため「製造間接費」に入れます。"
        };
      }
    },
    {
      id: "q-2-2-4", lessonId: "2-2", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "勘定連絡図", "第4問対策"], prerequisiteLessons: ["2-2"], hasShuffle: true,
      accountChoices: ["仕掛品", "製造間接費", "製品", "売上原価", "材料", "賃金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([320000, 480000, 600000], useShuffle);
        return {
          question: `製造間接費 ${fmt(amt)}円 を各製品の仕掛品勘定へ予定配賦した。仕訳を答えなさい。`,
          debit: [{ account: "仕掛品", amount: amt }],
          credit: [{ account: "製造間接費", amount: amt }],
          explanation: `[[製造間接費]]に集めたコストを工場の[[仕掛品]]へ引っ越しさせる仕訳です。`,
          commonMistake: "左右を逆にしないこと。製造間接費の貸方から仕掛品の借方へ移動します。"
        };
      }
    },
    {
      id: "q-2-2-5", lessonId: "2-2", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "勘定連絡図", "第4問対策"], prerequisiteLessons: ["2-2"], hasShuffle: true,
      accountChoices: ["売上原価", "製品", "仕掛品", "売上", "売掛金", "製造間接費"],
      maxRows: 1,
      generator: function (useShuffle) {
        const cost = pick([450000, 550000, 700000], useShuffle);
        return {
          question: `製造原価 ${fmt(cost)}円 の製品が販売され、顧客に引き渡された。売上原価への振替仕訳のみを答えなさい。`,
          debit: [{ account: "売上原価", amount: cost }],
          credit: [{ account: "製品", amount: cost }],
          explanation: `倉庫から製品が減るため貸方に「製品」、費用化されるため借方に「売上原価」を計上します。`,
          commonMistake: "売上原価に振り替える金額は「売価」ではなく「製造原価」です。"
        };
      }
    },
    {
      id: "q-2-2-6", lessonId: "2-2", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "勘定連絡図"], prerequisiteLessons: ["2-2"],
      question: "「製品」勘定の月末残高（B/Sに載る金額）は何を表していますか？",
      options: ["作りかけの製品原価", "完成して倉庫にまだ残っている製品原価", "当月に売れた製品原価", "工場の電気代合計"],
      answerIndex: 1,
      explanation: "作りかけ＝[[仕掛品]]、完成して在庫にあるもの＝製品、売れたもの＝売上原価です。",
      commonMistake: "「仕掛品」と「製品」の意味を取り違えないよう注意しましょう。"
    },

    // 2-3 (+4)
    {
      id: "q-2-3-3", lessonId: "2-3", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "費目別計算", "第4問対策"], prerequisiteLessons: ["2-3"], hasShuffle: true,
      accountChoices: ["材料", "買掛金", "現金", "仕掛品", "製造間接費", "支払運賃"],
      maxRows: 2,
      generator: function (useShuffle) {
        const price = pick([200000, 300000, 400000], useShuffle);
        const ship = pick([10000, 15000, 20000], useShuffle);
        return {
          question: `材料 ${fmt(price)}円 を掛けで購入し、引取運賃 ${fmt(ship)}円 を現金で支払った。材料の購入仕訳を答えなさい。`,
          debit: [{ account: "材料", amount: price + ship }],
          credit: [
            { account: "買掛金", amount: price },
            { account: "現金", amount: ship }
          ],
          explanation: `引取運賃などの付随費用（材料副費）は[[材料]]の取得原価に足し算します（${fmt(price + ship)}円）。`,
          commonMistake: "引取運賃を「支払運賃」で費用処理しないよう注意！"
        };
      }
    },
    {
      id: "q-2-3-4", lessonId: "2-3", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "材料費", "第4問対策"], prerequisiteLessons: ["2-3"], hasShuffle: true,
      accountChoices: ["材料", "材料消費価格差異", "仕掛品", "製造間接費", "製品", "売上原価"],
      maxRows: 1,
      generator: function (useShuffle) {
        const diff = pick([12000, 18000, 25000], useShuffle);
        return {
          question: `予定価格で材料を消費していたところ、当月の予定消費額が実際消費額より ${fmt(diff)}円 大きかった（有利差異）。差異の振替仕訳を答えなさい。`,
          debit: [{ account: "材料", amount: diff }],
          credit: [{ account: "材料消費価格差異", amount: diff }],
          explanation: `有利差異（予定＞実際）は貸方に「材料消費価格差異」を計上します。`,
          commonMistake: "有利差異＝貸方（右）、不利差異＝借方（左）！"
        };
      }
    },
    {
      id: "q-2-3-5", lessonId: "2-3", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "材料費"], prerequisiteLessons: ["2-3"], hasShuffle: true,
      generator: function (useShuffle) {
        const q1 = 100, p1 = pick([500, 600], useShuffle);
        const q2 = 100, p2 = p1 + 200;
        const avg = (p1 + p2) / 2;
        const useQ = 120;
        return {
          question: `材料の移動平均法：月初 ${q1}kg（@${p1}円）、当月購入 ${q2}kg（@${p2}円）のあと、${useQ}kg を消費した。消費単価と消費金額を求めなさい。`,
          fields: [
            { label: "消費単価", answer: avg, unit: "円" },
            { label: "消費金額", answer: avg * useQ, unit: "円" }
          ],
          explanation: `平均単価＝(${q1}×${p1}＋${q2}×${p2})÷(${q1}＋${q2})＝@${avg}円。消費額＝${useQ}×${avg}＝${fmt(avg * useQ)}円。`,
          commonMistake: "購入のたびに平均単価を計算し直すのが移動平均法です。"
        };
      }
    },
    {
      id: "q-2-3-6", lessonId: "2-3", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "経費"], prerequisiteLessons: ["2-3"],
      question: "工場の「特定製品のためだけにかかる外注加工賃」はどの勘定科目に集計しますか？",
      options: ["仕掛品（直接経費）", "製造間接費（間接経費）", "販管費", "材料"],
      answerIndex: 0,
      explanation: "特定の製品にひもづく外注加工賃や特許権使用料は直接経費として[[仕掛品]]に直行します。",
      commonMistake: "経費であっても直接費は仕掛品、間接費は製造間接費です。"
    },

    // 2-4 (+4)
    {
      id: "q-2-4-3", lessonId: "2-4", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "予定配賦", "第4問対策"], prerequisiteLessons: ["2-4"], hasShuffle: true,
      generator: function (useShuffle) {
        const budget = pick([1200000, 1800000, 2400000], useShuffle);
        const stdHrs = 600;
        const rate = budget / stdHrs;
        const actHrs = pick([45, 50, 60], useShuffle);
        return {
          question: `年間製造間接費予算 ${fmt(budget)}円、年間基準操業度 ${stdHrs}時間。当月の実際直接作業時間が ${actHrs}時間のとき、予定配賦率と当月予定配賦額を求めなさい。`,
          fields: [
            { label: "予定配賦率（1時間あたり）", answer: rate, unit: "円" },
            { label: "当月の予定配賦額", answer: rate * actHrs, unit: "円" }
          ],
          explanation: `予定配賦率＝${fmt(budget)}÷${stdHrs}＝@${fmt(rate)}円。当月配賦額＝${fmt(rate)}×${actHrs}＝${fmt(rate * actHrs)}円。`,
          commonMistake: "実際作業時間に予定配賦率を掛けるのが予定配賦額です。"
        };
      }
    },
    {
      id: "q-2-4-4", lessonId: "2-4", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "部門別計算", "第4問対策"], prerequisiteLessons: ["2-4"], hasShuffle: true,
      generator: function (useShuffle) {
        const auxCost = pick([100000, 150000, 200000], useShuffle);
        // 切削 3 : 組立 2 (補助部門用役は無視)
        const cut = Math.round(auxCost * 3 / 5);
        const asm = auxCost - cut;
        return {
          question: `部門別計算（直接配賦法）：修繕部門費 ${fmt(auxCost)}円 を、修繕回数（切削部門30回、組立部門20回、動力部門10回）を基準に製造部門へ配賦する。切削部門と組立部門への配賦額を求めなさい。`,
          fields: [
            { label: "切削部門への配賦額", answer: cut, unit: "円" },
            { label: "組立部門への配賦額", answer: asm, unit: "円" }
          ],
          explanation: `直接配賦法では動力部門（補助部門）の10回を無視します。分母＝30＋20＝50回。切削＝${fmt(auxCost)}×30/50＝${fmt(cut)}円、組立＝${fmt(asm)}円。`,
          commonMistake: "分母を60回（補助部門込み）にしてしまうミスが非常に多いので要注意！"
        };
      }
    },
    {
      id: "q-2-4-5", lessonId: "2-4", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "部門別計算"], prerequisiteLessons: ["2-4"],
      question: "「補助部門どうしの用役授受」も計算に反映させる部門別配賦法はどれですか？",
      options: ["直接配賦法", "相互配賦法", "定額法", "先入先出法"],
      answerIndex: 1,
      explanation: "相互配賦法（簡便法）は、第1次で補助部門間も配賦し合い、第2次で製造部門へ直接配賦します。",
      commonMistake: "直接配賦法は簡便ですが、補助部門間のやり取りは無視します。"
    },
    {
      id: "q-2-4-6", lessonId: "2-4", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "予定配賦", "第4問対策"], prerequisiteLessons: ["2-4"], hasShuffle: true,
      accountChoices: ["製造間接費", "製造間接費配賦差異", "仕掛品", "製品", "売上原価"],
      maxRows: 1,
      generator: function (useShuffle) {
        const diff = pick([15000, 25000, 40000], useShuffle);
        return {
          question: `製造間接費の予定配賦額が実際発生額を ${fmt(diff)}円 上回った（有利差異）。配賦差異を振り替える仕訳を答えなさい。`,
          debit: [{ account: "製造間接費", amount: diff }],
          credit: [{ account: "製造間接費配賦差異", amount: diff }],
          explanation: `予定＞実際なので有利差異（貸方）となります。`,
          commonMistake: "不利差異（実際＞予定）は借方、有利差異（予定＞実際）は貸方！"
        };
      }
    },

    // 2-5 (+4)
    {
      id: "q-2-5-3", lessonId: "2-5", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "総合原価計算", "第4問対策"], prerequisiteLessons: ["2-5"], hasShuffle: true,
      generator: function (useShuffle) {
        const unit = pick([1000, 1200, 1500], useShuffle);
        // 月初100 + 投入400 = 500, 完成400, 月末100
        const begC = 80 * unit;
        const inpC = 420 * unit;
        const avg = (begC + inpC) / 500;
        const endC = avg * 100;
        const finC = begC + inpC - endC;
        return {
          question: `直接材料費（始点投入・平均法）：月初仕掛品100個（${fmt(begC)}円）、当月投入400個（${fmt(inpC)}円）、完成品400個、月末仕掛品100個。月末仕掛品原価と完成品原価を求めなさい。`,
          fields: [
            { label: "月末仕掛品原価", answer: endC, unit: "円" },
            { label: "完成品原価", answer: finC, unit: "円" }
          ],
          explanation: `平均単価＝(${fmt(begC)}＋${fmt(inpC)})÷500＝@${fmt(avg)}円。月末＝100×${fmt(avg)}＝${fmt(endC)}円。完成品＝左合計−月末＝${fmt(finC)}円。`,
          commonMistake: "平均法は月初も当月も全部混ぜて単価を出します。"
        };
      }
    },
    {
      id: "q-2-5-4", lessonId: "2-5", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "総合原価計算", "第4問対策"], prerequisiteLessons: ["2-5"], hasShuffle: true,
      generator: function (useShuffle) {
        const unit = pick([400, 500, 600], useShuffle);
        // 加工費換算量: 月初100(50%->50), 完成400, 月末100(40%->40) => 当月投入 = 400+40-50 = 390
        const begC = 50 * (unit - 50);
        const inpC = 390 * unit;
        const endC = 40 * unit;
        const finC = begC + inpC - endC;
        return {
          question: `加工費（先入先出法）：月初100個・進捗50%（${fmt(begC)}円）、完成品400個、月末100個・進捗40%。当月投入加工費は ${fmt(inpC)}円。加工費の月末仕掛品原価と完成品原価を求めなさい。`,
          fields: [
            { label: "加工費の月末仕掛品原価", answer: endC, unit: "円" },
            { label: "加工費の完成品原価", answer: finC, unit: "円" }
          ],
          explanation: `換算量は月初50個、完成400個、月末40個 → 当月投入換算量＝400＋40−50＝390個。当月単価＝${fmt(inpC)}÷390＝@${unit}円。月末＝40×${unit}＝${fmt(endC)}円。完成品＝${fmt(finC)}円。`,
          commonMistake: "加工費の当月投入量は必ず「完成＋月末換算−月初換算」で求めます。"
        };
      }
    },
    {
      id: "q-2-5-5", lessonId: "2-5", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "総合原価計算"], prerequisiteLessons: ["2-5"],
      question: "「先入先出法」で月末仕掛品原価を計算するとき、分子と分母に使うデータはどれですか？",
      options: ["月初投入分だけ", "当月投入分だけ", "月初と当月の合計", "完成品数量だけ"],
      answerIndex: 1,
      explanation: "先入先出法では「古い（月初）分から完成し、月末に残るのは新しい（当月）投入分だけ」と考えるため、当月データのみ使います。",
      commonMistake: "月初を混ぜてしまうのは「平均法」のやり方です。"
    },
    {
      id: "q-2-5-6", lessonId: "2-5", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "総合原価計算"], prerequisiteLessons: ["2-5"],
      question: "月末仕掛品原価を求めた後、完成品原価を最もミスなく出す方法はどれですか？",
      options: ["ボックスの左側金額合計 − 月末仕掛品原価", "月初仕掛品原価だけを使う", "売上高から逆算する"],
      answerIndex: 0,
      explanation: "ボックス図の鉄則「左合計＝右合計」より、差額で出すのが最も速く端数誤差も出ません。",
      commonMistake: "完成品原価を直接単価掛けして端数ズレを起こさないよう注意！"
    },

    // 2-6 (+4)
    {
      id: "q-2-6-3", lessonId: "2-6", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "総合原価計算"], prerequisiteLessons: ["2-5", "2-6"], hasShuffle: true,
      generator: function (useShuffle) {
        const unit = pick([1000, 1200], useShuffle);
        // 終点発生仕損20個 -> 月末100個は未通過なので完成品のみ負担
        // 当月投入500個 (500*unit), 完成380, 仕損20, 月末100
        const tot = 500 * unit;
        const endC = 100 * unit;
        const finC = tot - endC;
        return {
          question: `直接材料費（始点投入・度外視法・月初なし）：当月投入500個（${fmt(tot)}円）、完成品380個、月末仕掛品100個（進捗60%）、正常仕損20個（終点発生）。月末仕掛品原価と完成品原価を求めなさい。`,
          fields: [
            { label: "月末仕掛品原価", answer: endC, unit: "円" },
            { label: "完成品原価（仕損費込み）", answer: finC, unit: "円" }
          ],
          explanation: `仕損は終点発生（月末未通過）なので完成品のみ負担。単価＝${fmt(tot)}÷500＝@${fmt(unit)}円。月末＝100×${fmt(unit)}＝${fmt(endC)}円。完成品＝${fmt(tot)}−${fmt(endC)}＝${fmt(finC)}円。`,
          commonMistake: "月末が未通過のときは、分母に仕損を含めたまま計算します！"
        };
      }
    },
    {
      id: "q-2-6-4", lessonId: "2-6", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "工程別総合原価計算"], prerequisiteLessons: ["2-5", "2-6"], hasShuffle: true,
      generator: function (useShuffle) {
        const p1Fin = pick([600000, 800000], useShuffle);
        const p2Conv = pick([300000, 400000], useShuffle);
        return {
          question: `工程別総合原価計算（月初・月末仕掛品なし）：第1工程の完成品原価が ${fmt(p1Fin)}円（全量第2工程へ振替）、第2工程の加工費が ${fmt(p2Conv)}円 であった。第2工程の完成品原価を求めなさい。`,
          fields: [{ label: "第2工程の完成品原価", answer: p1Fin + p2Conv, unit: "円" }],
          explanation: `第1工程の完成品原価が第2工程の「前工程費」になります。${fmt(p1Fin)}＋${fmt(p2Conv)}＝${fmt(p1Fin + p2Conv)}円。`,
          commonMistake: "前工程費は第2工程の始点投入材料と同じ扱いです。"
        };
      }
    },
    {
      id: "q-2-6-5", lessonId: "2-6", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "組別総合原価計算"], prerequisiteLessons: ["2-6"], hasShuffle: true,
      generator: function (useShuffle) {
        const common = pick([300000, 450000], useShuffle);
        // 作業時間 A=200h, B=100h -> 2:1
        const aCost = Math.round(common * 2 / 3);
        const bCost = common - aCost;
        return {
          question: `組別総合原価計算：共通の組間接費 ${fmt(common)}円 を直接作業時間（A組200時間、B組100時間）で配賦する。A組・B組それぞれの配賦額を求めなさい。`,
          fields: [
            { label: "A組への配賦額", answer: aCost, unit: "円" },
            { label: "B組への配賦額", answer: bCost, unit: "円" }
          ],
          explanation: `合計300時間のうちA組200/300＝${fmt(aCost)}円、B組100/300＝${fmt(bCost)}円。`,
          commonMistake: "組直接費はそれぞれの製品に直課し、組間接費だけ配賦します。"
        };
      }
    },
    {
      id: "q-2-6-6", lessonId: "2-6", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "工程別総合原価計算"], prerequisiteLessons: ["2-6"],
      question: "工程別総合原価計算において、第2工程で計算する「前工程費」は加工進捗度を掛けますか？",
      options: ["掛ける（加工費と同じ）", "掛けない（始点投入の直接材料費と同じ）"],
      answerIndex: 1,
      explanation: "第1工程で完成したものが第2工程のスタート地点（0%）に投入されるため、前工程費には進捗度を掛けません。",
      commonMistake: "前工程費＝始点投入材料と同じ！これさえ押さえれば簡単です。"
    },

    // 2-7 (+4)
    {
      id: "q-2-7-3", lessonId: "2-7", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "標準原価計算", "第4問対策"], prerequisiteLessons: ["2-7"], hasShuffle: true,
      generator: function (useShuffle) {
        const stdR = 1000;
        const actR = pick([1050, 960, 1100], useShuffle);
        const stdH = 200;
        const actH = pick([210, 190], useShuffle);
        const rateDiff = (stdR - actR) * actH;
        const effDiff = (stdH - actH) * stdR;
        return {
          question: `直接労務費の標準賃率 ${fmt(stdR)}円/h、標準作業時間 ${stdH}h。実際賃率 ${fmt(actR)}円/h、実際作業時間 ${actH}h。賃率差異と作業時間差異を求めなさい（有利は正、不利は−）。`,
          fields: [
            { label: "賃率差異（不利は−）", answer: rateDiff, unit: "円" },
            { label: "作業時間差異（不利は−）", answer: effDiff, unit: "円" }
          ],
          explanation: `賃率差異＝(${stdR}−${actR})×${actH}＝${fmt(rateDiff)}円。時間差異＝(${stdH}−${actH})×${stdR}＝${fmt(effDiff)}円。`,
          commonMistake: "賃率差異には「実際時間」、時間差異には「標準賃率」を掛けます。"
        };
      }
    },
    {
      id: "q-2-7-4", lessonId: "2-7", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "シュラッター図", "第4問対策"], prerequisiteLessons: ["2-7"], hasShuffle: true,
      generator: function (useShuffle) {
        // varRate=200, fixBudget=400000, normalH=1000 => fixRate=400
        const varRate = 200;
        const fixBudget = 400000;
        const normalH = 1000;
        const fixRate = fixBudget / normalH; // 400
        const actH = pick([900, 950], useShuffle);
        const actual = pick([620000, 600000], useShuffle);
        const allowBudget = varRate * actH + fixBudget;
        const budgetDiff = allowBudget - actual; // pos=favorable
        const capDiff = (actH - normalH) * fixRate; // neg=unfavorable
        return {
          question: `製造間接費（シュラッター図）：変動費率 ${varRate}円/h、固定費予算 ${fmt(fixBudget)}円、基準操業度 ${fmt(normalH)}h。実際操業度 ${actH}h、実際発生額 ${fmt(actual)}円。予算差異と操業度差異を求めなさい（不利は−）。`,
          fields: [
            { label: "予算差異（不利は−）", answer: budgetDiff, unit: "円" },
            { label: "操業度差異（不利は−）", answer: capDiff, unit: "円" }
          ],
          explanation: `予算許容額＝${varRate}×${actH}＋${fmt(fixBudget)}＝${fmt(allowBudget)}円。予算差異＝${fmt(allowBudget)}−${fmt(actual)}＝${fmt(budgetDiff)}円。操業度差異＝(${actH}−${normalH})×${fixRate}＝${fmt(capDiff)}円。`,
          commonMistake: "操業度差異は「(実際時間−基準操業度)×固定費率」です。"
        };
      }
    },
    {
      id: "q-2-7-5", lessonId: "2-7", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "標準原価計算"], prerequisiteLessons: ["2-7"], hasShuffle: true,
      accountChoices: ["直接材料費差異", "仕掛品", "材料", "売上原価", "製造間接費"],
      maxRows: 1,
      generator: function (useShuffle) {
        const diff = pick([10000, 15000, 22000], useShuffle);
        return {
          question: `パーシャル・プランで、直接材料費の不利差異 ${fmt(diff)}円 を仕掛品勘定から切り離す仕訳を答えなさい。`,
          debit: [{ account: "直接材料費差異", amount: diff }],
          credit: [{ account: "仕掛品", amount: diff }],
          explanation: `不利差異は借方に「直接材料費差異」を立て、仕掛品勘定（貸方）から切り離します。`,
          commonMistake: "有利差異なら左右が逆（仕掛品 / 直接材料費差異）になります。"
        };
      }
    },
    {
      id: "q-2-7-6", lessonId: "2-7", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "標準原価計算"], prerequisiteLessons: ["2-7"],
      question: "「仕掛品勘定の借方も貸方もすべて標準原価」で記帳する標準原価計算の方法はどれですか？",
      options: ["パーシャル・プラン", "シングル・プラン", "平均法", "先入先出法"],
      answerIndex: 1,
      explanation: "シングル・プランでは、仕掛品に入る前（材料・賃金・製造間接費の段階）で原価差異を把握します。",
      commonMistake: "借方が実際原価・貸方が標準原価なら「パーシャル・プラン」です。"
    },

    // 2-8 (+4)
    {
      id: "q-2-8-3", lessonId: "2-8", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "高低点法", "第5問対策"], prerequisiteLessons: ["2-8"], hasShuffle: true,
      generator: function (useShuffle) {
        const vUnit = pick([300, 400, 500], useShuffle);
        const fix = 200000;
        const lowQ = 1000, highQ = 1500;
        const lowC = vUnit * lowQ + fix;
        const highC = vUnit * highQ + fix;
        return {
          question: `高低点法：最小操業度 ${fmt(lowQ)}個（原価 ${fmt(lowC)}円）、最大操業度 ${fmt(highQ)}個（原価 ${fmt(highC)}円）。1個あたり変動費率と月間固定費を求めなさい。`,
          fields: [
            { label: "1個あたり変動費率", answer: vUnit, unit: "円" },
            { label: "月間固定費", answer: fix, unit: "円" }
          ],
          explanation: `変動費率＝(${fmt(highC)}−${fmt(lowC)})÷(${fmt(highQ)}−${fmt(lowQ)})＝${vUnit}円/個。固定費＝${fmt(highC)}−${vUnit}×${fmt(highQ)}＝${fmt(fix)}円。`,
          commonMistake: "高低点法では必ず最大と最小の2点だけを使います。"
        };
      }
    },
    {
      id: "q-2-8-4", lessonId: "2-8", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "CVP分析", "第5問対策"], prerequisiteLessons: ["2-8"], hasShuffle: true,
      generator: function (useShuffle) {
        const fix = pick([600000, 800000], useShuffle);
        const target = pick([200000, 400000], useShuffle);
        const rate = 0.4;
        return {
          question: `固定費 ${fmt(fix)}円、貢献利益率40%のとき、目標営業利益 ${fmt(target)}円 を達成するための売上高を求めなさい。`,
          fields: [{ label: "目標利益達成売上高", answer: (fix + target) / rate, unit: "円" }],
          explanation: `(${fmt(fix)}＋${fmt(target)})÷0.4＝${fmt((fix + target) / rate)}円。`,
          commonMistake: "目標営業利益は「固定費に足して」貢献利益率で割ります。"
        };
      }
    },
    {
      id: "q-2-8-5", lessonId: "2-8", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "本社工場会計"], prerequisiteLessons: ["2-8"], hasShuffle: true,
      accountChoices: ["本社", "工場", "製品", "仕掛品", "材料", "売上原価"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([350000, 500000, 650000], useShuffle);
        return {
          question: `本社工場会計：工場で製品 ${fmt(amt)}円 が完成し、直ちに本社へ送付した（工場では製品勘定を設けていない）。工場側の仕訳を答えなさい。`,
          debit: [{ account: "本社", amount: amt }],
          credit: [{ account: "仕掛品", amount: amt }],
          explanation: `工場に製品勘定がないため、完成した分は直接[[仕掛品]]から「本社」勘定へ振り替えます。`,
          commonMistake: "工場側が使う相手勘定は「工場」ではなく「本社」です。"
        };
      }
    },
    {
      id: "q-2-8-6", lessonId: "2-8", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "直接原価計算"], prerequisiteLessons: ["2-8"],
      question: "「直接原価計算」で貢献利益から差し引いて営業利益を求める項目はどれですか？",
      options: ["変動製造原価", "変動販売費", "固定費（固定製造原価＋固定販管費）", "売上高"],
      answerIndex: 2,
      explanation: "貢献利益（売上高 − 変動費）から固定費すべてを引くと営業利益が出ます。",
      commonMistake: "直接原価計算では固定製造原価も製品に含めず全額期間費用として引きます。"
    }
  );
})();
