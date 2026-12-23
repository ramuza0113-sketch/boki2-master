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
    /* ================= STAGE 1: 超入門 (5単元) ================= */
    {
      id: "q-1-1-1", lessonId: "1-1", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "B/S・P/L"], prerequisiteLessons: ["1-1"],
      question: "「1年間でいくら稼いで、いくら費用を使い、いくら儲かったか」を表す決算書はどれですか？",
      options: ["貸借対照表（B/S）", "損益計算書（P/L）", "銀行勘定調整表", "試算表"],
      answerIndex: 1,
      explanation: "1年間の成績表（収益−費用＝利益）は[[損益計算書]]（P/L）です。決算日時点の財産・借金・元手の一覧表が[[貸借対照表]]（B/S）です。",
      commonMistake: "B/SとP/Lを逆に覚えがち。「P/L＝Profit & Loss（儲けと損）」で覚えましょう。"
    },
    {
      id: "q-1-1-2", lessonId: "1-1", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "試験構成"], prerequisiteLessons: ["1-1"],
      question: "日商簿記2級の合格基準と、工業簿記（第4・5問）の配点はどれですか？",
      options: ["60点以上合格・工業簿記20点", "70点以上合格・工業簿記40点", "75点以上合格・工業簿記50点", "80点以上合格・工業簿記30点"],
      answerIndex: 1,
      explanation: "日商簿記2級は90分・100点満点中「70点以上」で合格です。工業簿記が40点（40%）を占めるため、早期に固めると合格が一気に近づきます。",
      commonMistake: "商業簿記だけで消耗せず、工業簿記を安定した得点源にするのが最短ルートです。"
    },
    {
      id: "q-1-2-1", lessonId: "1-2", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "5要素ルール"], prerequisiteLessons: ["1-2"],
      question: "「資産」が増えたとき、そして「費用」が発生したとき、仕訳のどちら側に書きますか？",
      options: ["左（借方）", "右（貸方）"],
      answerIndex: 0,
      explanation: "ホームポジションは「[[資産]]・[[費用]]＝左（借方）」「[[負債]]・[[純資産]]・[[収益]]＝右（貸方）」です。増えたときはホーム側に書きます。",
      commonMistake: "借方・貸方の漢字の意味で悩む必要はありません。「左＝資産・費用」と位置で覚えましょう。"
    },
    {
      id: "q-1-2-2", lessonId: "1-2", stage: 1, level: 2, type: "journal",
      tags: ["超入門", "仕訳基本"], prerequisiteLessons: ["1-2"],
      hasShuffle: true,
      accountChoices: ["現金", "当座預金", "借入金", "売掛金", "買掛金", "資本金", "売上", "仕入"],
      maxRows: 1,
      generator: function (useShuffle) {
        const amt = pick([100000, 250000, 500000, 800000], useShuffle);
        return {
          question: `銀行から現金 ${fmt(amt)}円 を借り入れた。仕訳を答えなさい。`,
          debit: [{ account: "現金", amount: amt }],
          credit: [{ account: "借入金", amount: amt }],
          explanation: `[[現金]]（資産）が増えたので左（借方）、[[借入金]]（負債）が増えたので右（貸方）に ${fmt(amt)}円 を記入します。`,
          commonMistake: "借りたお金も手元の現金が増えるので、現金は必ず左（借方）になります。"
        };
      }
    },
    {
      id: "q-1-3-1", lessonId: "1-3", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "売掛金・買掛金"], prerequisiteLessons: ["1-2", "1-3"],
      question: "商品をツケ（掛け）で売り上げたときに使う勘定科目「売掛金」は、5つの箱のどれですか？",
      options: ["資産（増→左）", "負債（増→右）", "純資産（増→右）", "費用（発生→左）"],
      answerIndex: 0,
      explanation: "[[売掛金]]は「あとでお金をもらえる権利」なので[[資産]]です。増えたら左（借方）、回収したら右（貸方）に書いて減らします。",
      commonMistake: "「売上」と混同しないこと。売上＝収益（右）、売掛金＝資産（左）です。"
    },
    {
      id: "q-1-3-2", lessonId: "1-3", stage: 1, level: 2, type: "journal",
      tags: ["超入門", "仕訳基本"], prerequisiteLessons: ["1-2", "1-3"],
      hasShuffle: true,
      accountChoices: ["備品", "現金", "当座預金", "買掛金", "未払金", "売掛金", "仕入", "支払手数料"],
      maxRows: 2,
      generator: function (useShuffle) {
        const total = pick([300000, 450000, 600000], useShuffle);
        const cash = pick([100000, 150000], useShuffle);
        const rest = total - cash;
        return {
          question: `事務用のパソコン（備品）${fmt(total)}円を購入し、${fmt(cash)}円を現金で支払い、残額は翌月払いとした。`,
          debit: [{ account: "備品", amount: total }],
          credit: [
            { account: "現金", amount: cash },
            { account: "未払金", amount: rest }
          ],
          explanation: `[[備品]]（資産）の増加を左に ${fmt(total)}円。現金支払分を右に、商品以外のツケは「買掛金」ではなく「未払金」（負債）で右に ${fmt(rest)}円 を書きます。`,
          commonMistake: "商品以外の後払い（備品・車両など）は「買掛金」ではなく「未払金」を使います。"
        };
      }
    },
    {
      id: "q-1-4-1", lessonId: "1-4", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "試算表"], prerequisiteLessons: ["1-2", "1-4"],
      question: "「現金」勘定（資産）の左側合計が250,000円、右側合計が80,000円のとき、現金の期末残高はいくらですか？",
      options: ["借方残高 170,000円", "貸方残高 170,000円", "借方残高 330,000円", "貸方残高 80,000円"],
      answerIndex: 0,
      explanation: "資産である現金は左（借方）が増える側です。左250,000円 − 右80,000円 ＝ 借方残高 170,000円 となります。",
      commonMistake: "左右を足してしまうのではなく、差額（大きい方から小さい方を引く）を求めます。"
    },
    {
      id: "q-1-4-2", lessonId: "1-4", stage: 1, level: 2, type: "number",
      tags: ["超入門", "T字勘定"], prerequisiteLessons: ["1-4"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const beg = pick([100000, 200000, 150000], useShuffle);
        const inc = pick([120000, 180000], useShuffle);
        const dec = pick([70000, 90000], useShuffle);
        return {
          question: `当座預金勘定（資産）の期首残高は ${fmt(beg)}円、当期入金合計は ${fmt(inc)}円、当期出金合計は ${fmt(dec)}円 であった。期末残高を求めなさい。`,
          fields: [{ label: "当座預金の期末残高", answer: beg + inc - dec, unit: "円" }],
          explanation: `期首 ${fmt(beg)}円 ＋ 入金 ${fmt(inc)}円 − 出金 ${fmt(dec)}円 ＝ ${fmt(beg + inc - dec)}円。`,
          commonMistake: "資産の残高は「期首＋増加−減少」で計算します。"
        };
      }
    },
    {
      id: "q-1-5-1", lessonId: "1-5", stage: 1, level: 1, type: "choice",
      tags: ["超入門", "決算整理"], prerequisiteLessons: ["1-1", "1-5"],
      question: "年末に「決算整理仕訳」を行う一番の目的はどれですか？",
      options: [
        "税金をごまかして減らすため",
        "当期に属する正しい収益と費用を対応させて儲けを計算するため",
        "すべての資産を現金に変えるため",
        "過去の仕訳を全部削除するため"
      ],
      answerIndex: 1,
      explanation: "決算整理は、在庫のズレ・価値の目減り（減価償却）・期間のズレ（前払・未払など）を調整し、正しい当期純利益と財産残高を確定する作業です。",
      commonMistake: "仕訳のルールを丸暗記する前に「なぜ当期分に直すのか」を意識すると応用問題に強くなります。"
    },
    {
      id: "q-1-5-2", lessonId: "1-5", stage: 1, level: 2, type: "journal",
      tags: ["超入門", "決算整理", "減価償却"], prerequisiteLessons: ["1-2", "1-5"],
      hasShuffle: true,
      accountChoices: ["減価償却費", "減価償却累計額", "備品", "現金", "売上原価", "修繕費"],
      maxRows: 1,
      generator: function (useShuffle) {
        const dep = pick([100000, 120000, 150000], useShuffle);
        return {
          question: `決算にあたり、備品の当期減価償却費 ${fmt(dep)}円 を間接法で計上しなさい。`,
          debit: [{ account: "減価償却費", amount: dep }],
          credit: [{ account: "減価償却累計額", amount: dep }],
          explanation: `費用である減価償却費を左（借方）に、間接法では備品を減らさず右（貸方）に[[減価償却累計額]]を計上します。`,
          commonMistake: "間接法と指定されたら貸方は「備品」ではなく「減価償却累計額」です。"
        };
      }
    },

    /* ================= STAGE 2: 工業簿記 (8単元) ================= */
    {
      id: "q-2-1-1", lessonId: "2-1", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "原価の3要素"], prerequisiteLessons: ["2-1"],
      question: "次のうち「間接費（製造間接費に集めるコスト）」に該当するものはどれですか？",
      options: ["製品A専用の特注部品代", "製品Aの加工だけにかかった工員の賃金", "工場全体の電気代・工場長の給料", "製品Aだけのために外注した加工賃"],
      answerIndex: 2,
      explanation: "どの製品にいくら使ったか直接特定できないコスト（工場長の給料・工場全体の電気代など）は間接費として[[製造間接費]]に集めます。",
      commonMistake: "特定の製品にひもづくものは直接費（仕掛品へ直行）、共通コストは間接費です。"
    },
    {
      id: "q-2-1-2", lessonId: "2-1", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "原価の3要素"], prerequisiteLessons: ["2-1"],
      question: "「本社営業部の広告宣伝費」は工業簿記の製品原価に含めますか？",
      options: ["含める（製造間接費にする）", "含めない（販売費及び一般管理費にする）"],
      answerIndex: 1,
      explanation: "製品原価に入るのは「工場（製造）」でかかったコストだけです。本社の営業費や広告宣伝費は販売費及び一般管理費（期間費用）になります。",
      commonMistake: "「工場の建物減価償却費＝製造間接費」「本社の建物減価償却費＝販管費」の区別は頻出です。"
    },
    {
      id: "q-2-2-1", lessonId: "2-2", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "勘定連絡図"], prerequisiteLessons: ["2-1", "2-2"],
      question: "工業簿記の勘定連絡図で、正しいモノの流れの順番はどれですか？",
      options: [
        "材料 → 製品 → 仕掛品 → 売上原価",
        "材料 → 仕掛品 → 製品 → 売上原価",
        "仕掛品 → 材料 → 製品 → 売上原価",
        "材料 → 売上原価 → 仕掛品 → 製品"
      ],
      answerIndex: 1,
      explanation: "倉庫の[[材料]] → 工場の[[仕掛品]]（加工中） → 完成して「製品」 → 売れて「売上原価」の順番で金額が引っ越しします。",
      commonMistake: "「仕掛品」は作りかけ、「製品」は完成品です。順番を逆にしないよう注意しましょう。"
    },
    {
      id: "q-2-2-2", lessonId: "2-2", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "勘定連絡図", "第4問対策"], prerequisiteLessons: ["1-2", "2-2"],
      hasShuffle: true,
      accountChoices: ["仕掛品", "製造間接費", "材料", "製品", "売上原価", "賃金", "現金"],
      maxRows: 2,
      generator: function (useShuffle) {
        const direct = pick([300000, 420000, 500000], useShuffle);
        const indirect = pick([50000, 80000], useShuffle);
        return {
          question: `工場で直接材料 ${fmt(direct)}円 と間接材料 ${fmt(indirect)}円 を消費した。仕訳を答えなさい。`,
          debit: [
            { account: "仕掛品", amount: direct },
            { account: "製造間接費", amount: indirect }
          ],
          credit: [{ account: "材料", amount: direct + indirect }],
          explanation: `[[材料]]（資産）が減るので右に合計 ${fmt(direct + indirect)}円。直接分は[[仕掛品]]、間接分は[[製造間接費]]の左に振り替えます。`,
          commonMistake: "直接材料費と間接材料費をまとめて仕掛品に入れてしまわないよう注意！"
        };
      }
    },
    {
      id: "q-2-3-1", lessonId: "2-3", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "費目別計算"], prerequisiteLessons: ["2-1", "2-3"],
      question: "材料の消費額を「予定価格」で計算したとき、予定消費額が実際消費額より大きかった場合、その差額はどちらですか？",
      options: ["有利差異（貸方差異）", "不利差異（借方差異）"],
      answerIndex: 0,
      explanation: "予定（見積）より安く済んだので「有利差異（貸方差異）」になります。材料勘定の貸方に予定、借方に実際が入るため貸方残高として発生します。",
      commonMistake: "必ず「予定（標準）− 実際」で計算し、プラスなら有利（貸方）、マイナスなら不利（借方）！"
    },
    {
      id: "q-2-3-2", lessonId: "2-3", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "労務費", "第4問対策"], prerequisiteLessons: ["2-3"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const paid = pick([600000, 750000, 800000], useShuffle);
        const prev = pick([100000, 120000], useShuffle);
        const curr = pick([150000, 180000], useShuffle);
        return {
          question: `直接工賃金の当月支払額は ${fmt(paid)}円、前月未払額は ${fmt(prev)}円、当月未払額は ${fmt(curr)}円 であった。当月の要支払額（消費額）を求めなさい。`,
          fields: [{ label: "当月賃金消費額（要支払額）", answer: paid - prev + curr, unit: "円" }],
          explanation: `「当月支払額 ${fmt(paid)} − 前月未払 ${fmt(prev)} ＋ 当月未払 ${fmt(curr)} ＝ ${fmt(paid - prev + curr)}円」。先月働いた分を引き、今月働いた未払分を足します。`,
          commonMistake: "前月未払と当月未払のプラス・マイナスを逆にしないようT字勘定で確認しましょう。"
        };
      }
    },
    {
      id: "q-2-4-1", lessonId: "2-4", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "個別原価計算"], prerequisiteLessons: ["2-2", "2-4"],
      question: "部門別計算の「直接配賦法」で、補助部門費を製造部門へ配賦するとき、比率の分母に含めるのはどれですか？",
      options: ["製造部門の数値だけ", "製造部門と他補助部門の両方", "全社売上高"],
      answerIndex: 0,
      explanation: "直接配賦法では補助部門どうしのやり取りを無視するため、製造部門（切削・組立など）の数値だけを分母にして配賦します。",
      commonMistake: "補助部門への配賦割合まで分母に足してしまうと計算が合いません。"
    },
    {
      id: "q-2-4-2", lessonId: "2-4", stage: 2, level: 2, type: "journal",
      tags: ["工業簿記", "予定配賦", "第4問対策"], prerequisiteLessons: ["2-2", "2-4"],
      hasShuffle: true,
      accountChoices: ["製造間接費配賦差異", "製造間接費", "仕掛品", "製品", "売上原価", "材料"],
      maxRows: 1,
      generator: function (useShuffle) {
        const applied = pick([400000, 520000, 600000], useShuffle);
        const diff = pick([20000, 35000, 45000], useShuffle);
        const actual = applied + diff;
        return {
          question: `製造間接費の実際発生額は ${fmt(actual)}円、予定配賦額は ${fmt(applied)}円 であった。この配賦差異を振り替える仕訳を答えなさい。`,
          debit: [{ account: "製造間接費配賦差異", amount: diff }],
          credit: [{ account: "製造間接費", amount: diff }],
          explanation: `予定 ${fmt(applied)} − 実際 ${fmt(actual)} ＝ −${fmt(diff)}円（不利差異）。借方に「製造間接費配賦差異」を計上し、貸方の[[製造間接費]]残高をゼロにします。`,
          commonMistake: "実際の方が高い＝損＝不利差異は「左（借方）」です。"
        };
      }
    },
    {
      id: "q-2-5-1", lessonId: "2-5", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "総合原価計算"], prerequisiteLessons: ["2-5"],
      question: "「進捗度50%の月末仕掛品が120個」あるとき、加工費の計算で使う完成品換算量は何個ですか？",
      options: ["120個", "60個", "180個", "240個"],
      answerIndex: 1,
      explanation: "[[完成品換算量]] ＝ 120個 × 50% ＝ 60個。材料が工程の最初に100%投入されていれば、材料費は120個のまま計算します。",
      commonMistake: "直接材料費と加工費のボックスを混ぜないこと。進捗度を掛けるのは原則「加工費」だけです。"
    },
    {
      id: "q-2-5-2", lessonId: "2-5", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "総合原価計算", "第4問対策"], prerequisiteLessons: ["2-5"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const unitCost = pick([500, 600, 800], useShuffle);
        const begQty = 100;
        const endQty = 100;
        const finishQty = pick([300, 400], useShuffle);
        const inputQty = finishQty + endQty - begQty; // = finishQty
        const begCost = begQty * (unitCost - 100);
        const inputCost = inputQty * unitCost;
        const fifoEnd = endQty * unitCost;
        const fifoFinish = begCost + inputCost - fifoEnd;
        return {
          question: `直接材料費（始点投入・先入先出法）：月初仕掛品 ${begQty}個（${fmt(begCost)}円）、当月投入 ${inputQty}個（${fmt(inputCost)}円）、完成品 ${finishQty}個、月末仕掛品 ${endQty}個。月末仕掛品原価と完成品原価（材料費）を求めなさい。`,
          fields: [
            { label: "月末仕掛品原価（材料費）", answer: fifoEnd, unit: "円" },
            { label: "完成品原価（材料費）", answer: fifoFinish, unit: "円" }
          ],
          explanation: `先入先出法は「当月単価＝${fmt(inputCost)} ÷ ${inputQty} ＝ @${unitCost}円」だけを使います。月末＝${endQty}個×@${unitCost}＝${fmt(fifoEnd)}円。完成品＝左合計(${fmt(begCost + inputCost)}円)−${fmt(fifoEnd)}円＝${fmt(fifoFinish)}円。`,
          commonMistake: "先入先出法で月初金額を単価計算に混ぜないよう注意しましょう。"
        };
      }
    },
    {
      id: "q-2-6-1", lessonId: "2-6", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "総合原価計算"], prerequisiteLessons: ["2-5", "2-6"],
      question: "正常仕損が「進捗度80%」の時点で発生し、月末仕掛品の進捗度が「50%」のとき、仕損費は誰が負担しますか？",
      options: ["完成品のみ", "月末仕掛品のみ", "完成品と月末仕掛品の両方"],
      answerIndex: 0,
      explanation: "月末仕掛品（50%）はまだ検査ポイント（80%）を通り過ぎていないため、完成品のみが仕損費を全額負担します。",
      commonMistake: "「月末進捗 ＜ 発生点 → 完成品のみ負担」「月末進捗 ≧ 発生点 → 両方で負担」です。"
    },
    {
      id: "q-2-6-2", lessonId: "2-6", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "等級別総合原価計算", "第4問対策"], prerequisiteLessons: ["2-5", "2-6"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const unit = pick([1000, 2000, 1500], useShuffle);
        const qtyA = 200; // 等価係数 1.0 -> 200
        const qtyB = 200; // 等価係数 0.5 -> 100
        const total = (qtyA * 1 + qtyB * 0.5) * unit;
        return {
          question: `等級別総合原価計算：当月の完成品総合原価は ${fmt(total)}円。A等級（完成 ${qtyA}個・等価係数 1.0）とB等級（完成 ${qtyB}個・等価係数 0.5）に按分したときの、A等級・B等級それぞれの完成品原価を求めなさい。`,
          fields: [
            { label: "A等級の完成品原価", answer: 200 * unit, unit: "円" },
            { label: "B等級の完成品原価", answer: 100 * unit, unit: "円" }
          ],
          explanation: `積数は A: ${qtyA}×1.0＝200、B: ${qtyB}×0.5＝100（合計300）。1積数あたり ${fmt(unit)}円 なので、A＝${fmt(200 * unit)}円、B＝${fmt(100 * unit)}円。`,
          commonMistake: "単純な個数比（1:1）ではなく、必ず「個数×等価係数」の積数比で按分します。"
        };
      }
    },
    {
      id: "q-2-7-1", lessonId: "2-7", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "標準原価計算"], prerequisiteLessons: ["2-7"],
      question: "標準原価計算の差異分析で「価格差異 ＝（標準価格 − 実際価格）× 実際消費量」がマイナスになったとき、これはどちらの差異ですか？",
      options: ["有利差異（貸方）", "不利差異（借方）"],
      answerIndex: 1,
      explanation: "[[標準原価差異]]で「標準 − 実際 ＜ 0」なら、目標より高く買ってしまったので「不利差異（借方）」になります。",
      commonMistake: "[[シュラッター図]]でも「実際が上（外側）なら不利、下（内側）なら有利」です。"
    },
    {
      id: "q-2-7-2", lessonId: "2-7", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "標準原価計算", "第4問対策"], prerequisiteLessons: ["2-7"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const stdP = 100;
        const actP = pick([105, 110, 95], useShuffle);
        const actQ = pick([1000, 1200], useShuffle);
        const stdQ = 1000;
        const priceDiff = (stdP - actP) * actQ; // positive = favorable, negative = unfavorable
        const qtyDiff = (stdQ - actQ) * stdP;
        return {
          question: `直接材料費の標準単価 ${stdP}円/kg、標準消費量 ${fmt(stdQ)}kg。実際単価 ${actP}円/kg、実際消費量 ${fmt(actQ)}kg であった。価格差異と数量差異を求めなさい（有利差異は正、不利差異はマイナスで入力）。`,
          fields: [
            { label: "価格差異（不利は−）", answer: priceDiff, unit: "円" },
            { label: "数量差異（不利は−）", answer: qtyDiff, unit: "円" }
          ],
          explanation: `価格差異＝(${stdP}−${actP})×${fmt(actQ)}＝${fmt(priceDiff)}円。数量差異＝(${fmt(stdQ)}−${fmt(actQ)})×${stdP}＝${fmt(qtyDiff)}円。`,
          commonMistake: "価格差異には「実際消費量」、数量差異には「標準単価」を掛けます。"
        };
      }
    },
    {
      id: "q-2-8-1", lessonId: "2-8", stage: 2, level: 1, type: "choice",
      tags: ["工業簿記", "CVP分析"], prerequisiteLessons: ["2-8"],
      question: "CVP分析で「損益分岐点売上高（営業利益が0円になる売上高）」を求める正しい公式はどれですか？",
      options: ["固定費 ÷ 変動費率", "固定費 ÷ 貢献利益率", "変動費 ÷ 貢献利益率", "営業利益 ÷ 固定費"],
      answerIndex: 1,
      explanation: "[[損益分岐点]]売上高 ＝ 固定費 ÷ [[貢献利益]]率（＝ 1 − 変動費率）です。",
      commonMistake: "変動費率で割らないこと。必ず「1 − 変動費率 ＝ 貢献利益率」で割ります。"
    },
    {
      id: "q-2-8-2", lessonId: "2-8", stage: 2, level: 2, type: "number",
      tags: ["工業簿記", "CVP分析", "第5問対策"], prerequisiteLessons: ["2-8"],
      hasShuffle: true,
      generator: function (useShuffle) {
        const fixed = pick([600000, 800000, 1000000], useShuffle);
        const marginRate = pick([0.4, 0.5], useShuffle);
        const sales = Math.round((fixed / marginRate) * 1.25);
        const bep = Math.round(fixed / marginRate);
        const safety = Math.round(((sales - bep) / sales) * 100);
        return {
          question: `直接原価計算データ：固定費 ${fmt(fixed)}円、変動費率 ${(1 - marginRate) * 100}%（貢献利益率 ${marginRate * 100}%）、当期売上高 ${fmt(sales)}円。損益分岐点売上高と安全余裕率を求めなさい。`,
          fields: [
            { label: "損益分岐点売上高", answer: bep, unit: "円" },
            { label: "安全余裕率", answer: safety, unit: "%" }
          ],
          explanation: `損益分岐点売上高＝${fmt(fixed)} ÷ ${marginRate}＝${fmt(bep)}円。安全余裕率＝(${fmt(sales)}−${fmt(bep)}) ÷ ${fmt(sales)}＝${safety}%。`,
          commonMistake: "安全余裕率の分母は「損益分岐点売上高」ではなく「実際売上高」です。"
        };
      }
    }
  );
})();
