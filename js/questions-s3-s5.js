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
    /* ================= STAGE 3: 商業簿記① 日常取引 (9単元) ================= */
    {
      id: "q-3-1-1", lessonId: "3-1", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "銀行勘定調整表"], prerequisiteLessons: ["3-1"],
      question: "次のうち、決算で会社側の「修正仕訳が必要なもの」はどれですか？",
      options: ["未取立小切手", "時間外預入", "振込入金があったが会社に連絡未通知だったもの", "銀行側の記帳ミス"],
      answerIndex: 2,
      explanation: "[[銀行勘定調整表]]で修正仕訳が必要なのは「会社側の調整項目」だけです。未取立小切手・時間外預入・銀行ミスは銀行側の問題なので仕訳不要です。",
      commonMistake: "「未取立小切手」はよく仕訳ありのひっかけに出ます。銀行側調整なので仕訳不要！"
    },
    {
      id: "q-3-1-2", lessonId: "3-1", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "銀行勘定調整表", "第1問対策"], prerequisiteLessons: ["1-2", "1-3", "3-1"],
      hasShuffle: true,
      accountChoices: ["当座預金", "現金", "売掛金", "買掛金", "未払金", "受取手形", "支払手数料"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([120000, 180000, 240000], useShuffle);
        return {
          question: `決算にあたり銀行勘定調整表を作成したところ、得意先から売掛金 ${fmt(amt)}円 が当座預金口座に振り込まれていたが、会社に連絡未通知のため未記帳であることが判明した。修正仕訳を答えなさい。`,
          debit: [{ account: "当座預金", amount: amt }],
          credit: [{ account: "売掛金", amount: amt }],
          explanation: `連絡未通知の振込入金は会社側がまだ記帳していないため、[[当座預金]]（資産）を増やし[[売掛金]]（資産）を減らす仕訳を追加します。`,
          commonMistake: "現金ではなく「当座預金」で処理すること。"
        };
      }
    },
    {
      id: "q-3-2-1", lessonId: "3-2", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "収益認識"], prerequisiteLessons: ["3-2"],
      question: "商品の引き渡し前に受け取った手付金（前受金）を表す新収益認識基準の勘定科目「契約負債」は、5要素のどれですか？",
      options: ["資産", "負債", "純資産", "収益"],
      answerIndex: 1,
      explanation: "[[契約負債]]は「将来、商品やサービスを引き渡す義務」なので負債です。実際に引き渡したときに借方に書いて取り崩し、貸方で売上にします。",
      commonMistake: "お金をもらった瞬間に売上計上してしまわないこと。"
    },
    {
      id: "q-3-2-2", lessonId: "3-2", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "収益認識", "第1問対策"], prerequisiteLessons: ["1-3", "3-2"],
      hasShuffle: true,
      accountChoices: ["契約負債", "売掛金", "売上", "当座預金", "役務収益", "買掛金", "未払金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const total = pick([200000, 300000, 400000], useShuffle);
        const adv = pick([50000, 80000], useShuffle);
        const rest = total - adv;
        return {
          question: `商品 ${fmt(total)}円 を販売し引き渡した。なお、先に受け取っていた手付金 ${fmt(adv)}円（契約負債計上済み）を相殺し、残額は掛けとした。`,
          debit: [
            { account: "契約負債", amount: adv },
            { account: "売掛金", amount: rest }
          ],
          credit: [{ account: "売上", amount: total }],
          explanation: `義務を果たしたので[[契約負債]]（負債）を左に書いて減らし、残りを[[売掛金]]、合計 ${fmt(total)}円 を売上に計上します。`,
          commonMistake: "手付金だけ先に売上にしていないか、残額計算が合っているか確認しましょう。"
        };
      }
    },
    {
      id: "q-3-3-1", lessonId: "3-3", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "手形・電子記録"], prerequisiteLessons: ["3-3"],
      question: "受取手形を満期日前に銀行で割り引いたとき、差し引かれる割引料の勘定科目はどれですか？",
      options: ["支払利息", "支払手数料", "手形売却損", "雑損"],
      answerIndex: 2,
      explanation: "手形割引の割引料は「手形売却損」（営業外費用）を使います。電子記録債権を譲渡割引したときは「電子記録債権売却損」です。",
      commonMistake: "「支払利息」と答えてしまうのが典型的なひっかけパターンです。"
    },
    {
      id: "q-3-3-2", lessonId: "3-3", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "手形割引", "第1問対策"], prerequisiteLessons: ["1-2", "3-3"],
      hasShuffle: true,
      accountChoices: ["当座預金", "手形売却損", "受取手形", "支払利息", "売掛金", "電子記録債権", "支払手数料"],
      maxRows: 2,
      generator: function (useShuffle) {
        const face = pick([300000, 400000, 500000], useShuffle);
        const disc = pick([6000, 8000, 10000], useShuffle);
        return {
          question: `所有している受取手形 ${fmt(face)}円 を銀行で割り引き、割引料 ${fmt(disc)}円 を差し引いた残額が当座預金に振り込まれた。`,
          debit: [
            { account: "当座預金", amount: face - disc },
            { account: "手形売却損", amount: disc }
          ],
          credit: [{ account: "受取手形", amount: face }],
          explanation: `[[受取手形]]（資産）が減るので右に ${fmt(face)}円。入金額を当座預金、割引料を「手形売却損」で左に計上します。`,
          commonMistake: "手形の額面から割引料を引いた額が当座預金に入ります。"
        };
      }
    },
    {
      id: "q-3-4-1", lessonId: "3-4", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "減価償却"], prerequisiteLessons: ["3-4"],
      question: "「200%定率法」で2年目の減価償却費を計算するとき、償却率を掛ける対象はどれですか？",
      options: ["取得原価", "期首帳簿価額（取得原価 − 期首減価償却累計額）", "残存価額", "当期売上高"],
      answerIndex: 1,
      explanation: "定率法は必ず「期首帳簿価額 × 償却率」で計算します。1年目の償却額を引かずに取得原価へ掛けると計算ミスになります。",
      commonMistake: "償却率は `(1 ÷ 耐用年数) × 2` です。5年なら0.4、4年なら0.5、10年なら0.2！"
    },
    {
      id: "q-3-4-2", lessonId: "3-4", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "減価償却", "200%定率法", "第1問対策"], prerequisiteLessons: ["1-2", "1-5", "3-4"],
      hasShuffle: true,
      accountChoices: ["減価償却費", "減価償却累計額", "備品", "固定資産売却損", "修繕費", "現金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const cost = pick([1000000, 1200000, 1500000], useShuffle);
        // 耐用年数5年 -> 200%定率法 償却率 0.4
        const acc = Math.round(cost * 0.4); // 1年目終了時累計額
        const bookVal = cost - acc;
        const dep = Math.round(bookVal * 0.4); // 2年目償却額
        return {
          question: `前期首に取得した備品（取得原価 ${fmt(cost)}円、耐用年数5年、200%定率法・償却率0.4、間接法）の2年目の決算整理仕訳を答えなさい。`,
          debit: [{ account: "減価償却費", amount: dep }],
          credit: [{ account: "減価償却累計額", amount: dep }],
          explanation: `1年目累計額は ${fmt(cost)} × 0.4 ＝ ${fmt(acc)}円。2年目の期首帳簿価額は ${fmt(cost)} − ${fmt(acc)} ＝ ${fmt(bookVal)}円。よって当期償却額は ${fmt(bookVal)} × 0.4 ＝ ${fmt(dep)}円 です。`,
          commonMistake: `取得原価 ${fmt(cost)} にそのまま0.4を掛けないよう注意！必ず1年目の累計額を引きます。`
        };
      }
    },
    {
      id: "q-3-5-1", lessonId: "3-5", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "固定資産", "圧縮記帳"], prerequisiteLessons: ["3-4", "3-5"],
      question: "国庫補助金を使って機械を購入し、「直接減額方式」で圧縮記帳を行うときの借方科目はどれですか？",
      options: ["減価償却費", "固定資産圧縮損", "固定資産売却損", "国庫補助金受贈益"],
      answerIndex: 1,
      explanation: "[[圧縮記帳]]（直接減額方式）は「固定資産圧縮損 / 機械」の仕訳で帳簿価額を減らします。",
      commonMistake: "貸方は「減価償却累計額」ではなく固定資産そのもの（機械）を減らします。"
    },
    {
      id: "q-3-5-2", lessonId: "3-5", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "固定資産売却", "第1問対策"], prerequisiteLessons: ["3-4", "3-5"],
      hasShuffle: true,
      accountChoices: ["減価償却累計額", "未収入金", "固定資産売却損", "固定資産売却益", "備品", "当座預金", "減価償却費"],
      maxRows: 3,
      generator: function (useShuffle) {
        const cost = pick([500000, 600000], useShuffle);
        const acc = pick([300000, 350000], useShuffle);
        const bookVal = cost - acc;
        const salePrice = bookVal - 30000;
        return {
          question: `期首に備品（取得原価 ${fmt(cost)}円、減価償却累計額 ${fmt(acc)}円、間接法）を ${fmt(salePrice)}円 で売却し、代金は翌月受け取ることとした。`,
          debit: [
            { account: "減価償却累計額", amount: acc },
            { account: "未収入金", amount: salePrice },
            { account: "固定資産売却損", amount: 30000 }
          ],
          credit: [{ account: "備品", amount: cost }],
          explanation: `帳簿価額 ${fmt(bookVal)}円 に対して売却額 ${fmt(salePrice)}円 なので、30,000円の売却損（借方）。商品以外の未回収代金は「未収入金」です。`,
          commonMistake: "「売掛金」ではなく「未収入金」を使います。"
        };
      }
    },
    {
      id: "q-3-6-1", lessonId: "3-6", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "ソフトウェア"], prerequisiteLessons: ["3-6"],
      question: "「研究開発目的」で支出したシステム開発費はどのように処理しますか？",
      options: ["ソフトウェア（資産）で計上する", "研究開発費（費用）で計上する", "繰延資産にする", "のれんに含める"],
      answerIndex: 1,
      explanation: "研究開発段階の支出は、将来の収益が確実とは言えないため全額「研究開発費」（費用）として計上します。",
      commonMistake: "自社利用で将来の費用削減が確実なシステムは「ソフトウェア」（資産・5年以内償却）です。"
    },
    {
      id: "q-3-6-2", lessonId: "3-6", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "無形固定資産", "第1問対策"], prerequisiteLessons: ["1-5", "3-6"],
      hasShuffle: true,
      accountChoices: ["特許権償却", "特許権", "減価償却費", "減価償却累計額", "のれん償却", "研究開発費"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([500000, 800000, 1000000], useShuffle);
        const dep = amt / 5;
        return {
          question: `期首に取得した特許権 ${fmt(amt)}円（耐用年数5年、残存価額ゼロ、定額法・直接法）の決算整理仕訳を答えなさい。`,
          debit: [{ account: "特許権償却", amount: dep }],
          credit: [{ account: "特許権", amount: dep }],
          explanation: `無形固定資産は累計額を使わず直接法で減らします。${fmt(amt)} ÷ 5年 ＝ ${fmt(dep)}円。`,
          commonMistake: "貸方は「減価償却累計額」ではなく直接「特許権」を減らします。"
        };
      }
    },
    {
      id: "q-3-7-1", lessonId: "3-7", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "リース取引"], prerequisiteLessons: ["3-7"],
      question: "「所有権移転外ファイナンス・リース取引」でリース資産を減価償却する場合、耐用年数と残存価額はどうなりますか？",
      options: ["経済的耐用年数・残存10%", "リース期間・残存価額ゼロ", "経済的耐用年数・残存価額ゼロ", "法定耐用年数・残存1円"],
      answerIndex: 1,
      explanation: "所有権が移らない（最後に返す）ため、リース期間を耐用年数とし、残存価額ゼロで定額法償却します。",
      commonMistake: "リース期間と経済的耐用年数のうち、所有権移転外なら「リース期間」を使います。"
    },
    {
      id: "q-3-7-2", lessonId: "3-7", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "リース取引", "第1問対策"], prerequisiteLessons: ["1-2", "3-7"],
      hasShuffle: true,
      accountChoices: ["リース資産", "リース債務", "支払リース料", "当座預金", "備品", "未払金", "支払利息"],
      maxRows: 1,
      generator: function (useShuffle) {
        const total = pick([500000, 600000, 750000], useShuffle);
        return {
          question: `ファイナンス・リース契約を締結した（利子込み法）。リース料総額は ${fmt(total)}円 である。契約時の仕訳を答えなさい。`,
          debit: [{ account: "リース資産", amount: total }],
          credit: [{ account: "リース債務", amount: total }],
          explanation: `[[ファイナンス・リース]]（利子込み法）では契約時にリース料総額をそのまま「リース資産 / リース債務」で計上します。`,
          commonMistake: "「支払リース料」はオペレーティング・リースのときに使います。"
        };
      }
    },
    {
      id: "q-3-8-1", lessonId: "3-8", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "有価証券"], prerequisiteLessons: ["3-8"],
      question: "「その他有価証券」の決算日の時価評価差額（税効果を考慮しない場合）は、どこに計上しますか？",
      options: ["損益計算書の営業外収益", "貸借対照表の純資産の部（その他有価証券評価差額金）", "貸借対照表の負債の部", "損益計算書の特別利益"],
      answerIndex: 1,
      explanation: "[[その他有価証券]]はすぐ売らない長期保有目的なので、評価差額をP/Lに入れず純資産の「その他有価証券評価差額金」に計上します。",
      commonMistake: "「売買目的有価証券」だけがP/Lの有価証券評価損益になります。"
    },
    {
      id: "q-3-8-2", lessonId: "3-8", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "有価証券", "端数利息", "第1問対策"], prerequisiteLessons: ["1-2", "3-8"],
      hasShuffle: true,
      accountChoices: ["売買目的有価証券", "有価証券利息", "現金", "当座預金", "支払利息", "受取利息", "満期保有目的債券"],
      maxRows: 2,
      generator: function (useShuffle) {
        const price = pick([98000, 196000, 294000], useShuffle);
        const interest = pick([1000, 2000], useShuffle);
        return {
          question: `売買目的で社債を ${fmt(price)}円 で購入し、前回の利払日翌日からの端数利息 ${fmt(interest)}円 とあわせて現金で支払った。`,
          debit: [
            { account: "売買目的有価証券", amount: price },
            { account: "有価証券利息", amount: interest }
          ],
          credit: [{ account: "現金", amount: price + interest }],
          explanation: `[[端数利息]]は取得原価に含めず、借方に「有価証券利息」として計上します。次の利払日に受け取る利息と相殺されます。`,
          commonMistake: "端数利息を「支払利息」にしたり、有価証券の取得原価に足したりしないよう注意！"
        };
      }
    },
    {
      id: "q-3-9-1", lessonId: "3-9", stage: 3, level: 1, type: "choice",
      tags: ["商業簿記", "外貨建取引"], prerequisiteLessons: ["3-9"],
      question: "ドル建ての「売掛金」を持っているとき、決算日に「円安（1ドル140円→150円）」になると会社にとってどうなりますか？",
      options: ["得をする（為替差益・貸方）", "損をする（為替差損・借方）", "影響はない"],
      answerIndex: 0,
      explanation: "もらえるドルを円に換えたときにもらえる金額が増えるため「為替差益（貸方）」が発生します。",
      commonMistake: "逆に「買掛金」（払う義務）のときは円安で払う円が増えるため「為替差損（借方）」になります。"
    },
    {
      id: "q-3-9-2", lessonId: "3-9", stage: 3, level: 2, type: "journal",
      tags: ["商業簿記", "外貨建取引", "第1問対策"], prerequisiteLessons: ["1-2", "3-9"],
      hasShuffle: true,
      accountChoices: ["売掛金", "為替差損益", "買掛金", "当座預金", "売上", "仕入"],
      maxRows: 1,
      generator: function (useShuffle) {
        const usd = pick([1000, 2000, 3000], useShuffle);
        const r1 = 140;
        const r2 = pick([150, 145], useShuffle);
        const gain = usd * (r2 - r1);
        return {
          question: `米ドル建売掛金 ${fmt(usd)}ドル（発生時レート1ドル＝${r1}円）が決算日に未回収である。決算日レートが1ドル＝${r2}円のときの決算整理仕訳を答えなさい。`,
          debit: [{ account: "売掛金", amount: gain }],
          credit: [{ account: "為替差損益", amount: gain }],
          explanation: `円安により (${r2}−${r1})円 × ${fmt(usd)}ドル ＝ ${fmt(gain)}円 だけ受取額が増加するため、[[売掛金]]を増やして貸方に「為替差損益」を計上します。`,
          commonMistake: "勘定科目は「為替差益」ではなく「為替差損益」を使う問題が多いので指定に注意！"
        };
      }
    },

    /* ================= STAGE 4: 商業簿記② 決算・税効果・純資産 (7単元) ================= */
    {
      id: "q-4-1-1", lessonId: "4-1", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "棚卸評価"], prerequisiteLessons: ["4-1"],
      question: "「商品評価損」を計算するとき、単価の低下額（原価 − 時価）に掛ける数量はどちらですか？",
      options: ["帳簿棚卸数量", "実地棚卸数量", "期首商品数量", "当期仕入数量"],
      answerIndex: 1,
      explanation: "[[商品評価損]]は「実際にお店にある商品」が値下がりした損なので、必ず実地棚卸数量を使います。",
      commonMistake: "帳簿棚卸数量を掛けると、すでになくなっている商品（[[棚卸減耗損]]）と二重に引かれてしまいます。"
    },
    {
      id: "q-4-1-2", lessonId: "4-1", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "棚卸評価", "第3問対策"], prerequisiteLessons: ["1-5", "4-1"],
      hasShuffle: true,
      accountChoices: ["棚卸減耗損", "商品評価損", "繰越商品", "仕入", "売上原価", "貸倒引当金繰入"],
      maxRows: 2,
      generator: function (useShuffle) {
        const bookQ = 100;
        const realQ = pick([90, 95], useShuffle);
        const cost = 1000;
        const mkt = pick([800, 900], useShuffle);
        const lossQty = (bookQ - realQ) * cost;
        const lossVal = (cost - mkt) * realQ;
        return {
          question: `期末商品の帳簿数量 ${bookQ}個、実地数量 ${realQ}個、取得原価 @${fmt(cost)}円、正味売却価額 @${fmt(mkt)}円。棚卸減耗損と商品評価損を計上する仕訳を答えなさい。`,
          debit: [
            { account: "棚卸減耗損", amount: lossQty },
            { account: "商品評価損", amount: lossVal }
          ],
          credit: [{ account: "繰越商品", amount: lossQty + lossVal }],
          explanation: `棚卸減耗損＝(${bookQ}−${realQ})個×@${fmt(cost)}＝${fmt(lossQty)}円。商品評価損＝(${fmt(cost)}−${fmt(mkt)})円×${realQ}個＝${fmt(lossVal)}円。貸方で[[繰越商品]]を減らします。`,
          commonMistake: "商品評価損に帳簿数量(${bookQ}個)を掛けてしまうミスに要注意！"
        };
      }
    },
    {
      id: "q-4-2-1", lessonId: "4-2", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "引当金"], prerequisiteLessons: ["4-2"],
      question: "次の引当金のうち、貸借対照表で「負債の部」に表示されるものはどれですか？",
      options: ["貸倒引当金", "賞与引当金・修繕引当金", "減価償却累計額", "自己株式"],
      answerIndex: 1,
      explanation: "[[貸倒引当金]]は資産（売掛金等）のマイナスですが、賞与引当金・修繕引当金・退職給付引当金・商品保証引当金はすべて負債の部に載ります。",
      commonMistake: "貸倒引当金とそれ以外の引当金でB/Sの表示場所が違う点に注意しましょう。"
    },
    {
      id: "q-4-2-2", lessonId: "4-2", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "貸倒引当金", "第3問対策"], prerequisiteLessons: ["1-5", "4-2"],
      hasShuffle: true,
      accountChoices: ["貸倒引当金繰入", "貸倒引当金", "貸倒損失", "売掛金", "修繕引当金繰入", "修繕引当金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const ar = pick([1000000, 1500000, 2000000], useShuffle);
        const need = Math.round(ar * 0.02);
        const existing = pick([5000, 8000], useShuffle);
        const add = need - existing;
        return {
          question: `決算にあたり、売掛金期末残高 ${fmt(ar)}円 に対して2%の貸倒引当金を差額補充法で設定する（決算整理前残高 ${fmt(existing)}円）。`,
          debit: [{ account: "貸倒引当金繰入", amount: add }],
          credit: [{ account: "貸倒引当金", amount: add }],
          explanation: `必要設定額は ${fmt(ar)}×2%＝${fmt(need)}円。整理前残高 ${fmt(existing)}円 を引いた差額 ${fmt(add)}円 だけ繰り入れます。`,
          commonMistake: `必要額 ${fmt(need)}円 をそのまま仕訳しないこと！差額補充法なので残高を引きます。`
        };
      }
    },
    {
      id: "q-4-3-1", lessonId: "4-3", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "経過勘定"], prerequisiteLessons: ["4-3"],
      question: "「前払費用」と「未収収益」は、5つの箱（5要素）のどちらに属しますか？",
      options: ["どちらも資産（左）", "どちらも負債（右）", "前払は資産、未収は負債", "前払は負債、未収は資産"],
      answerIndex: 0,
      explanation: "[[前払費用]]（あとでサービスを受けられる権利）も未収収益（あとでお金をもらえる権利）も、どちらも「資産」です。",
      commonMistake: "覚え方は「前払・未収＝資産（左）」「未払・前受＝負債（右）」！"
    },
    {
      id: "q-4-3-2", lessonId: "4-3", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "法人税等", "第1問対策"], prerequisiteLessons: ["1-5", "4-3"],
      hasShuffle: true,
      accountChoices: ["法人税等", "仮払法人税等", "未払法人税等", "法人税等調整額", "繰延税金資産", "当座預金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const total = pick([200000, 350000, 500000], useShuffle);
        const interim = pick([80000, 100000], useShuffle);
        return {
          question: `決算にあたり、法人税・住民税及び事業税の年税額が ${fmt(total)}円 と確定した。なお、中間納付額 ${fmt(interim)}円（仮払法人税等）がある。`,
          debit: [{ account: "法人税等", amount: total }],
          credit: [
            { account: "仮払法人税等", amount: interim },
            { account: "未払法人税等", amount: total - interim }
          ],
          explanation: `確定した年税額 ${fmt(total)}円 を左に「法人税等」、右に中間納付分と差額の「未払法人税等」を計上します。`,
          commonMistake: "中間納付分を引き忘れて全額を未払法人税等にしないよう注意！"
        };
      }
    },
    {
      id: "q-4-4-1", lessonId: "4-4", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "純資産"], prerequisiteLessons: ["4-4"],
      question: "「自己株式」（買い戻した自社の株式）は、貸借対照表のどこに表示されますか？",
      options: ["流動資産", "投資その他の資産", "純資産の部（控除項目・マイナス表示）", "固定負債"],
      answerIndex: 2,
      explanation: "[[自己株式]]は資産ではなく、純資産の部の合計からマイナスする控除項目です。",
      commonMistake: "株式だからといって「有価証券（資産）」と勘違いしないようにしましょう。"
    },
    {
      id: "q-4-4-2", lessonId: "4-4", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "純資産", "配当", "第2問対策"], prerequisiteLessons: ["1-2", "4-4"],
      hasShuffle: true,
      accountChoices: ["繰越利益剰余金", "未払配当金", "利益準備金", "資本準備金", "当座預金", "資本金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const div = pick([100000, 200000, 300000], useShuffle);
        const reserve = Math.round(div / 10);
        return {
          question: `株主総会で、繰越利益剰余金を財源とする剰余金の配当 ${fmt(div)}円 と、これに伴う利益準備金 ${fmt(reserve)}円 の積立が決議された（資本金の1/4の上限には達していない）。`,
          debit: [{ account: "繰越利益剰余金", amount: div + reserve }],
          credit: [
            { account: "未払配当金", amount: div },
            { account: "利益準備金", amount: reserve }
          ],
          explanation: `配当額 ${fmt(div)}円＋[[利益準備金]] ${fmt(reserve)}円（配当の1/10）の合計 ${fmt(div + reserve)}円 を繰越利益剰余金から減らします。`,
          commonMistake: "まだ支払う前の決議時点なので、貸方は現金ではなく「未払配当金」（負債）です。"
        };
      }
    },
    {
      id: "q-4-5-1", lessonId: "4-5", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "税効果会計"], prerequisiteLessons: ["4-3", "4-5"],
      question: "「その他有価証券」が時価評価で100,000円値上がりしたとき（法定実効税率30%）、貸方に計上される組み合わせはどれですか？",
      options: [
        "繰延税金負債 30,000 ／ 法人税等調整額 70,000",
        "繰延税金負債 30,000 ／ その他有価証券評価差額金 70,000",
        "繰延税金資産 30,000 ／ その他有価証券評価差額金 70,000",
        "有価証券評価益 100,000"
      ],
      answerIndex: 1,
      explanation: "値上がり益100%のうち、30%が将来の税金義務（[[繰延税金負債]]）、残り70%が純資産の「その他有価証券評価差額金」になります。",
      commonMistake: "その他有価証券の税効果には「法人税等調整額」を使いません！"
    },
    {
      id: "q-4-5-2", lessonId: "4-5", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "税効果会計", "第1問対策"], prerequisiteLessons: ["1-5", "4-3", "4-5"],
      hasShuffle: true,
      accountChoices: ["繰延税金資産", "法人税等調整額", "繰延税金負債", "法人税等", "未払法人税等", "貸倒引当金"],
      maxRows: 1,
      generator: function (useShuffle) {
        const tempDiff = pick([100000, 200000, 300000], useShuffle);
        const tax = Math.round(tempDiff * 0.3);
        return {
          question: `決算にあたり、将来減算一時差異（貸倒引当金繰入超過額）が ${fmt(tempDiff)}円 生じた（前期末一時差異ゼロ・法定実効税率30%）。税効果会計の仕訳を答えなさい。`,
          debit: [{ account: "繰延税金資産", amount: tax }],
          credit: [{ account: "法人税等調整額", amount: tax }],
          explanation: `${fmt(tempDiff)}円 × 30% ＝ ${fmt(tax)}円。将来税金を減らせる権利なので左に[[繰延税金資産]]、右に「法人税等調整額」を計上します。`,
          commonMistake: "借方・貸方を逆にしないよう「繰延税金資産は資産だから増えたら左」と思い出しましょう。"
        };
      }
    },
    {
      id: "q-4-6-1", lessonId: "4-6", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "本支店会計"], prerequisiteLessons: ["4-6"],
      question: "本店から支店へ「原価の20%増し」で商品を送ったとき、支店の期末在庫（振替価格120,000円）に含まれる内部利益はいくらですか？",
      options: ["24,000円", "20,000円", "12,000円", "10,000円"],
      answerIndex: 1,
      explanation: "振替価格は原価の1.2倍なので、内部利益＝120,000 × 0.2 ÷ 1.2 ＝ 20,000円 です。",
      commonMistake: "120,000 × 0.2 ＝ 24,000円 と掛けてしまうのが超定番の計算ミス！"
    },
    {
      id: "q-4-6-2", lessonId: "4-6", stage: 4, level: 2, type: "journal",
      tags: ["商業簿記", "本支店会計", "第1問対策"], prerequisiteLessons: ["1-2", "4-6"],
      hasShuffle: true,
      accountChoices: ["現金", "本店", "支店", "当座預金", "売上", "仕入"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([100000, 150000, 200000], useShuffle);
        return {
          question: `本店が支店に現金 ${fmt(amt)}円 を送金したが、決算日時点で支店に未達であった。支店側で行う未達事項の整理仕訳を答えなさい。`,
          debit: [{ account: "現金", amount: amt }],
          credit: [{ account: "本店", amount: amt }],
          explanation: `[[未達事項]]は届いていない側（支店側）に通常の受取仕訳を追加します。支店の相手勘定は「本店」です。`,
          commonMistake: "支店側では「支店」ではなく必ず「本店」を使います。"
        };
      }
    },
    {
      id: "q-4-7-1", lessonId: "4-7", stage: 4, level: 1, type: "choice",
      tags: ["商業簿記", "財務諸表"], prerequisiteLessons: ["1-1", "4-7"],
      question: "報告式損益計算書（P/L）で「売上総利益 − 販売費及び一般管理費」で求められる利益はどれですか？",
      options: ["営業利益", "経常利益", "税引前当期純利益", "当期純利益"],
      answerIndex: 0,
      explanation: "本業の儲けを表すのが「営業利益」です。営業外収益・費用を足し引きすると「経常利益」になります。",
      commonMistake: "売上総利益 → 営業利益 → 経常利益 → 税引前 → 当期純利益の順番を覚えましょう。"
    },
    {
      id: "q-4-7-2", lessonId: "4-7", stage: 4, level: 2, type: "number",
      tags: ["商業簿記", "財務諸表", "第3問対策"], prerequisiteLessons: ["4-7"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const sales = pick([1000000, 1200000], useShuffle);
        const cogs = 600000;
        const sga = 200000;
        const nonOpRev = 50000;
        const nonOpExp = 30000;
        const opProfit = sales - cogs - sga;
        const ordProfit = opProfit + nonOpRev - nonOpExp;
        return {
          question: `売上高 ${fmt(sales)}円、売上原価 ${fmt(cogs)}円、販管費 ${fmt(sga)}円、営業外収益 ${fmt(nonOpRev)}円、営業外費用 ${fmt(nonOpExp)}円 のとき、営業利益と経常利益を求めなさい。`,
          fields: [
            { label: "営業利益", answer: opProfit, unit: "円" },
            { label: "経常利益", answer: ordProfit, unit: "円" }
          ],
          explanation: `営業利益＝${fmt(sales)}−${fmt(cogs)}−${fmt(sga)}＝${fmt(opProfit)}円。経常利益＝${fmt(opProfit)}＋${fmt(nonOpRev)}−${fmt(nonOpExp)}＝${fmt(ordProfit)}円。`,
          commonMistake: "営業外収益・費用は営業利益の「あと」に加減します。"
        };
      }
    },

    /* ================= STAGE 5: 連結会計 (6単元) ================= */
    {
      id: "q-5-1-1", lessonId: "5-1", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "支配獲得日"], prerequisiteLessons: ["5-1"],
      question: "子会社の純資産（時価）が1,000,000円。親会社がその80%を900,000円で取得したとき、「のれん」と「非支配株主持分」はいくらですか？",
      options: ["のれん 100,000円・非支配 200,000円", "のれん 200,000円・非支配 100,000円", "のれん 100,000円・非支配 800,000円", "のれん 0円・非支配 200,000円"],
      answerIndex: 0,
      explanation: "親持分＝1,000,000×80%＝800,000円。投資額900,000円との差額100,000円が[[のれん]]、残り20%（200,000円）が[[非支配株主持分]]です。",
      commonMistake: "のれんは「純資産全体」ではなく「親会社持分」と投資額を比べて出します。"
    },
    {
      id: "q-5-1-2", lessonId: "5-1", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "支配獲得日", "第3問対策"], prerequisiteLessons: ["1-2", "5-1"],
      hasShuffle: true,
      accountChoices: ["資本金", "利益剰余金", "のれん", "子会社株式", "非支配株主持分", "負ののれん発生益"],
      maxRows: 3,
      generator: function (useShuffle) {
        const cap = 800000;
        const re = 200000;
        const total = cap + re;
        const gw = pick([100000, 150000, 200000], useShuffle);
        const inv = total * 0.8 + gw;
        const nci = total * 0.2;
        return {
          question: `親会社は子会社（資本金 ${fmt(cap)}円、利益剰余金 ${fmt(re)}円）の株式80%を ${fmt(inv)}円 で取得し支配を獲得した。支配獲得日の投資と資本の相殺消去仕訳を答えなさい。`,
          debit: [
            { account: "資本金", amount: cap },
            { account: "利益剰余金", amount: re },
            { account: "のれん", amount: gw }
          ],
          credit: [
            { account: "子会社株式", amount: inv },
            { account: "非支配株主持分", amount: nci }
          ],
          explanation: `子会社純資産 ${fmt(total)}円 を左で消去し、右に子会社株式 ${fmt(inv)}円 と[[非支配株主持分]] ${fmt(nci)}円。差額 ${fmt(gw)}円 が[[のれん]]です。`,
          commonMistake: "借方合計と貸方合計が必ず一致することを確認しましょう。"
        };
      }
    },
    {
      id: "q-5-2-1", lessonId: "5-2", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "1年目連結"], prerequisiteLessons: ["5-1", "5-2"],
      question: "子会社の当期純利益が200,000円（非支配株主持分比率20%）のとき、連結修正仕訳で増やす「非支配株主持分」はいくらですか？",
      options: ["200,000円", "160,000円", "40,000円", "20,000円"],
      answerIndex: 2,
      explanation: "200,000円 × 20% ＝ 40,000円。「非支配株主に帰属する当期純利益 40,000 / 非支配株主持分 40,000」となります。",
      commonMistake: "親会社比率（80%）と掛け間違えないように！"
    },
    {
      id: "q-5-2-2", lessonId: "5-2", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "配当修正", "第3問対策"], prerequisiteLessons: ["5-1", "5-2"],
      hasShuffle: true,
      accountChoices: ["受取配当金", "非支配株主持分", "利益剰余金", "子会社株式", "のれん償却", "のれん"],
      maxRows: 2,
      generator: function (useShuffle) {
        const div = pick([50000, 100000, 150000], useShuffle);
        const parent = Math.round(div * 0.8);
        const nci = div - parent;
        return {
          question: `子会社（親会社持分80%・非支配20%）が当期に剰余金の配当 ${fmt(div)}円 を支払った。連結修正仕訳を答えなさい。`,
          debit: [
            { account: "受取配当金", amount: parent },
            { account: "非支配株主持分", amount: nci }
          ],
          credit: [{ account: "利益剰余金", amount: div }],
          explanation: `配当総額 ${fmt(div)}円 を貸方「利益剰余金」で戻し、借方に親受取分（受取配当金 ${fmt(parent)}円）と非支配分（[[非支配株主持分]] ${fmt(nci)}円）を記入します。`,
          commonMistake: "親会社が受け取った配当金だけを消すのではなく、非支配株主分も忘れずに！"
        };
      }
    },
    {
      id: "q-5-3-1", lessonId: "5-3", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "開始仕訳"], prerequisiteLessons: ["5-2", "5-3"],
      question: "2年目以降の「開始仕訳」では、前期に行った「のれん償却（P/L科目）」をどの勘定科目に置き換えますか？",
      options: ["のれん", "利益剰余金（当期首残高）", "資本金", "非支配株主持分"],
      answerIndex: 1,
      explanation: "[[開始仕訳]]では、前期までのP/L科目はすべて「利益剰余金」に置き換えて引き継ぎます。",
      commonMistake: "貸方は前期と同じ「のれん」のままです。変わるのはP/L科目側だけ！"
    },
    {
      id: "q-5-3-2", lessonId: "5-3", stage: 5, level: 2, type: "number",
      tags: ["連結会計", "のれん残高", "第3問対策"], prerequisiteLessons: ["5-1", "5-2", "5-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const gw = pick([1000000, 800000, 1200000], useShuffle);
        const years = pick([2, 3], useShuffle);
        const annual = gw / 10;
        const remain = gw - annual * years;
        return {
          question: `支配獲得日に計上したのれん ${fmt(gw)}円 を10年間で均等償却する。支配獲得後 ${years}年目末の連結B/Sに載る「のれん」の金額を求めなさい。`,
          fields: [{ label: "当期末のれん残高", answer: remain, unit: "円" }],
          explanation: `年間償却額＝${fmt(gw)} ÷ 10 ＝ ${fmt(annual)}円。${years}年経過後なので、${fmt(gw)} − (${fmt(annual)}×${years}) ＝ ${fmt(remain)}円。`,
          commonMistake: "「年間償却額」と「当期末残高」の問い違いに注意しましょう。"
        };
      }
    },
    {
      id: "q-5-4-1", lessonId: "5-4", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "債権債務消去"], prerequisiteLessons: ["5-4"],
      question: "連結修正仕訳で、グループ内の「売上と仕入」を相殺消去するときの正しい勘定科目ペアはどれですか？",
      options: ["売上高 / 仕入", "売上高 / 売上原価", "売掛金 / 買掛金", "商品 / 売上原価"],
      answerIndex: 1,
      explanation: "連結P/Lの科目を使うため、借方「売上高」／貸方「売上原価」で相殺消去します。",
      commonMistake: "「仕入」ではなく「売上原価」を使う点に注意しましょう。"
    },
    {
      id: "q-5-4-2", lessonId: "5-4", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "債権債務消去", "貸倒引当金", "第3問対策"], prerequisiteLessons: ["4-2", "5-4"],
      hasShuffle: true,
      accountChoices: ["貸倒引当金", "貸倒引当金繰入", "買掛金", "売掛金", "売上高", "売上原価"],
      maxRows: 1,
      generator: function (useShuffle) {
        const ar = pick([100000, 200000, 300000], useShuffle);
        const allow = Math.round(ar * 0.02);
        return {
          question: `相殺消去した子会社向け売掛金 ${fmt(ar)}円 に対して設定されていた貸倒引当金（2%）を調整する連結修正仕訳を答えなさい。`,
          debit: [{ account: "貸倒引当金", amount: allow }],
          credit: [{ account: "貸倒引当金繰入", amount: allow }],
          explanation: `相殺した身内債権 ${fmt(ar)}円 に設定していた[[貸倒引当金]] ${fmt(allow)}円 もセットで消去します。`,
          commonMistake: "通常の引当金設定仕訳（繰入／引当金）とは借方・貸方が逆になります。"
        };
      }
    },
    {
      id: "q-5-5-1", lessonId: "5-5", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "未実現利益"], prerequisiteLessons: ["5-5"],
      question: "「ダウンストリーム（親会社→子会社）」で期末商品に含まれる未実現利益を消去するとき、非支配株主持分への負担按分は必要ですか？",
      options: ["必要である", "不要である（親会社が100%負担）"],
      answerIndex: 1,
      explanation: "[[ダウンストリーム]]は親会社の利益を削るだけなので按分不要。按分が必要なのは[[アップストリーム]]（子会社→親会社）です。",
      commonMistake: "矢印の向き（親→子か、子→親か）を最初に必ず丸で囲みましょう。"
    },
    {
      id: "q-5-5-2", lessonId: "5-5", stage: 5, level: 2, type: "journal",
      tags: ["連結会計", "未実現利益", "アップストリーム", "第3問対策"], prerequisiteLessons: ["5-2", "5-5"],
      hasShuffle: true,
      accountChoices: ["売上原価", "商品", "非支配株主持分", "非支配株主に帰属する当期純利益", "売上高", "利益剰余金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const profit = pick([20000, 30000, 40000], useShuffle);
        const nci = Math.round(profit * 0.2);
        return {
          question: `アップストリーム（子→親、非支配株主持分20%）：親会社の期末商品に含まれる未実現利益 ${fmt(profit)}円 の消去および非支配株主持分への按分仕訳を示しなさい。`,
          debit: [
            { account: "売上原価", amount: profit },
            { account: "非支配株主持分", amount: nci }
          ],
          credit: [
            { account: "商品", amount: profit },
            { account: "非支配株主に帰属する当期純利益", amount: nci }
          ],
          explanation: `未実現利益 ${fmt(profit)}円 を「売上原価 / 商品」で消去し、20%（${fmt(nci)}円）を[[非支配株主持分]]に負担させます。`,
          commonMistake: "按分仕訳の左右は、通常の利益按分（非支配利益 / 非支配持分）の逆になります。"
        };
      }
    },
    {
      id: "q-5-6-1", lessonId: "5-6", stage: 5, level: 1, type: "choice",
      tags: ["連結会計", "連結財務諸表"], prerequisiteLessons: ["5-4", "5-6"],
      question: "連結損益計算書（連結P/L）の「売上高」の計算式はどれですか？",
      options: ["親売上 ＋ 子売上", "親売上 ＋ 子売上 − 親子間内部売上高", "親売上 ＋ 子売上×持分比率", "親売上 − 子売上"],
      answerIndex: 1,
      explanation: "連結はまず100%単純合算し、その後に内部取引（身内売上高）を全額差し引きます。",
      commonMistake: "持分比率（80%）で売上を掛けるのは誤り！連結では100%足してから内部取引を引きます。"
    },
    {
      id: "q-5-6-2", lessonId: "5-6", stage: 5, level: 2, type: "number",
      tags: ["連結会計", "連結財務諸表", "第3問対策"], prerequisiteLessons: ["5-1", "5-4", "5-5", "5-6"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const pSales = pick([1000000, 1500000], useShuffle);
        const sSales = 600000;
        const internal = 200000;
        const sEndEquity = pick([1200000, 1400000], useShuffle);
        const upProfit = 50000;
        const nciEnd = Math.round((sEndEquity - upProfit) * 0.2);
        return {
          question: `親売上 ${fmt(pSales)}円、子売上 ${fmt(sSales)}円、うち親→子の内部売上 ${fmt(internal)}円。また子会社の期末純資産は ${fmt(sEndEquity)}円（うち当期アップストリーム未実現利益 ${fmt(upProfit)}円あり、非支配比率20%）。連結売上高と非支配株主持分期末残高を求めなさい。`,
          fields: [
            { label: "連結売上高", answer: pSales + sSales - internal, unit: "円" },
            { label: "非支配株主持分（期末残高）", answer: nciEnd, unit: "円" }
          ],
          explanation: `連結売上高＝${fmt(pSales)}＋${fmt(sSales)}−${fmt(internal)}＝${fmt(pSales + sSales - internal)}円。非支配株主持分＝(${fmt(sEndEquity)}−${fmt(upProfit)})×20%＝${fmt(nciEnd)}円。`,
          commonMistake: "アップストリームの未実現利益は子会社期末純資産から引いてから20%を掛けます。"
        };
      }
    }
  );
})();
