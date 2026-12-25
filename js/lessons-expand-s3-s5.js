window.BokiApp = window.BokiApp || {};

(function () {
  function appendSlides(lessonId, newSlides, insertBeforeLast) {
    const lesson = window.BokiApp.lessons.find((l) => l.id === lessonId);
    if (!lesson) return;
    if (insertBeforeLast && lesson.slides.length > 0) {
      const last = lesson.slides.pop();
      lesson.slides.push(...newSlides, last);
    } else {
      lesson.slides.push(...newSlides);
    }
    lesson.estimatedMinutes = Math.max(lesson.estimatedMinutes || 5, 6);
  }

  /* ===== Stage 3 肉付け (各3枚→5枚) ===== */
  appendSlides("3-1", [
    {
      title: "当座借越の決算振替（マイナス残高は借金として表示）",
      diagram: {
        type: "journal_example",
        caption: "決算時に当座預金が△80,000円（貸方残高）になっていたときの振替",
        debit: [{ account: "当座預金", cat: "asset", badge: "残高を0に戻す", amount: 80000 }],
        credit: [{ account: "当座借越", cat: "liability", badge: "流動負債で表示", amount: 80000 }]
      },
      body: "[[当座借越]]契約があれば預金残高を超えて小切手を振り出せますが、決算日のB/Sに資産をマイナスで載せることはできません。負債の「当座借越」（または短期借入金）へ振り替えます。",
      keyPoint: "当座預金の貸方残高は決算で「当座借越（流動負債）」へ振り替える！"
    },
    {
      title: "現金過不足の決算処理（原因不明なら雑損・雑益）",
      diagram: {
        type: "compare_cards",
        caption: "帳簿残高と実際有高のズレが決算日までに判明しなかったら？",
        left: {
          badge: "現金が足りなかった",
          title: "雑損（営業外費用）",
          items: ["仕訳：雑損 / 現金過不足", "現金過不足がなければ直接「雑損 / 現金」"]
        },
        right: {
          badge: "現金が多かった",
          title: "雑益（営業外収益）",
          items: ["仕訳：現金過不足 / 雑益", "B/Sの現金は必ず「実際有高」に合わせる！"]
        }
      },
      body: "現金過不足は期中の仮勘定なので、決算日に必ずゼロにして「雑損」または「雑益」へ振り替えます。",
      keyPoint: "決算後の現金残高＝金庫にある「実際有高」と一致させる！"
    }
  ]);

  appendSlides("3-2", [
    {
      title: "売上割戻（リベート）は売上の直接控除で処理",
      diagram: {
        type: "journal_example",
        caption: "大量購入してくれた得意先へ売上割戻30,000円を売掛金から減額した",
        debit: [{ account: "売上", cat: "revenue", badge: "売上から引く", amount: 30000 }],
        credit: [{ account: "売掛金", cat: "asset", badge: "資産−", amount: 30000 }]
      },
      body: "[[売上割戻]]は販売代金の一部を割り戻す取引なので、費用ではなく収益である「売上」を直接減らします。",
      keyPoint: "「売上割戻」＝「売上 / 売掛金」（逆仕訳のイメージ）！"
    },
    {
      title: "セット販売（複数の履行義務）の価格按分計算",
      diagram: {
        type: "flow_steps",
        caption: "商品と1年保守サービスをセットで90,000円販売（独立販売価格比 8:2）",
        steps: [
          { title: "① 独立価格の比率", sub: "商品 80% ： 保守 20%" },
          { title: "② 商品へ配分", sub: "90,000×80%＝72,000円(売上)" },
          { title: "③ 保守へ配分", sub: "90,000×20%＝18,000円(契約負債)" }
        ]
      },
      body: "セット割引で売った場合でも、それぞれの単独売価（独立販売価格）の比率で取引価格を按分します。保守サービス分はいったん[[契約負債]]にして期間経過で[[役務収益]]に振替えます。",
      keyPoint: "セット販売は「独立販売価格の比率」で按分するのが新収益認識基準の鉄則！"
    }
  ]);

  appendSlides("3-3", [
    {
      title: "約束手形の裏書譲渡と電子記録債権の譲渡記録",
      diagram: {
        type: "journal_example",
        caption: "買掛金120,000円の支払いに、手持ちの約束手形を裏書譲渡した",
        debit: [{ account: "買掛金", cat: "liability", badge: "負債−", amount: 120000 }],
        credit: [{ account: "受取手形", cat: "asset", badge: "資産−", amount: 120000 }]
      },
      body: "手持ちの[[受取手形]]を仕入先へ譲るときは、貸方に受取手形を書きます。デジタル版の[[電子記録債権]]の譲渡記録もまったく同じ形です。",
      keyPoint: "自分で振り出す手形は「支払手形」、人からもらった手形を譲るのは「受取手形」の減少！"
    },
    {
      title: "売掛債権の譲渡（ファクタリング）",
      diagram: {
        type: "journal_example",
        caption: "売掛金200,000円を銀行等へ譲渡し、手数料5,000円を引かれて当座預金入金",
        debit: [
          { account: "当座預金", cat: "asset", badge: "手取り額", amount: 195000 },
          { account: "債権売却損", cat: "expense", badge: "譲渡手数料", amount: 5000 }
        ],
        credit: [{ account: "売掛金", cat: "asset", badge: "資産−", amount: 200000 }]
      },
      body: "手形だけでなく、売掛金を早めに現金化するために金融機関へ売る（ファクタリング）こともできます。引かれた手数料は「債権売却損」（営業外費用）です。",
      keyPoint: "手形割引→「手形売却損」、売掛金譲渡→「債権売却損」！"
    }
  ]);

  appendSlides("3-4", [
    {
      title: "生産高比例法の計算仕訳（車両・鉱山などの実稼働比例）",
      diagram: {
        type: "journal_example",
        caption: "車両1,000,000円（残存0・総走行100,000km）、当期走行20,000km",
        debit: [{ account: "減価償却費", cat: "expense", badge: "費用＋", amount: 200000 }],
        credit: [{ account: "減価償却累計額", cat: "asset", badge: "資産−", amount: 200000 }]
      },
      body: "使った距離や生産量に比例して減価償却するのが生産高比例法です。`1,000,000 × (20,000 ÷ 100,000) ＝ 200,000円` となります。",
      keyPoint: "「総利用可能量が分母、当期利用量が分子」。月割計算は不要（実績で割るため）！"
    },
    {
      title: "200%定率法の「期中取得（1年目）」の計算チェック",
      diagram: {
        type: "flow_steps",
        caption: "例：取得800,000円・耐用年数4年（償却率0.5）・期中6か月使用",
        steps: [
          { title: "① 年間償却率を出す", sub: "(1 ÷ 4) × 2 ＝ 0.500" },
          { title: "② 1年分の計算", sub: "800,000 × 0.5 ＝ 400,000円" },
          { title: "③ 月割6か月分", sub: "400,000 × 6/12 ＝ 200,000円" }
        ]
      },
      body: "期中に買った場合は1年目の定率法でも月割計算が必要です。2年目は `800,000 − 200,000 ＝ 600,000円` に0.5を掛けて300,000円となります。",
      keyPoint: "「耐用年数4年→0.5、5年→0.4、8年→0.25、10年→0.2」は暗記すると爆速！"
    }
  ]);

  appendSlides("3-5", [
    {
      title: "期中売却の完全仕訳（当期償却費もセットで計上！）",
      diagram: {
        type: "journal_example",
        caption: "期首簿価300,000円(取得600,000/累計300,000)・6か月後償却60,000・売却260,000",
        debit: [
          { account: "減価償却累計額", cat: "asset", badge: "累計を消す", amount: 300000 },
          { account: "減価償却費", cat: "expense", badge: "当期6か月分", amount: 60000 },
          { account: "当座預金", cat: "asset", badge: "売却額", amount: 260000 }
        ],
        credit: [
          { account: "備品", cat: "asset", badge: "取得原価消去", amount: 600000 },
          { account: "固定資産売却益", cat: "revenue", badge: "差額2万円益", amount: 20000 }
        ]
      },
      body: "期中に売却したら、期首から売却日までの「減価償却費」を借方に足すのを絶対に忘れないでください。売却時簿価は `300,000 − 60,000 ＝ 240,000円` なので、260,000円で売れば20,000円の売却益です。",
      keyPoint: "「累計額＋当期償却＋売却額」と「取得原価」の差が売却損益！"
    },
    {
      title: "圧縮記帳の2方式（直接減額方式 vs 積立金方式）",
      diagram: {
        type: "compare_cards",
        caption: "2級の定番は「直接減額方式」",
        left: {
          badge: "よく出る王道",
          title: "直接減額方式",
          items: ["固定資産圧縮損 / 機械", "翌期からの減価償却は「圧縮後の金額」で計算", "B/Sの機械の金額が直接小さくなる"]
        },
        right: {
          badge: "発展（純資産に積立）",
          title: "積立金方式",
          items: ["固定資産の帳簿価額はそのまま", "剰余金の処分で「圧縮積立金」を積み立てる"]
        }
      },
      body: "[[圧縮記帳]]では「直接減額方式」が圧倒的に多く出題されます。補助金をもらったときの「国庫補助金受贈益」を「固定資産圧縮損」で相殺する流れを覚えましょう。",
      keyPoint: "直接減額方式＝「固定資産圧縮損 / 固定資産」の1本！"
    }
  ]);

  appendSlides("3-6", [
    {
      title: "ソフトウェア3区分と無形固定資産の償却年数まとめ",
      diagram: {
        type: "flow_steps",
        caption: "テスト前に見直すだけで点になる年数一覧",
        steps: [
          { title: "研究開発目的", sub: "資産にせず即時「研究開発費」" },
          { title: "市場販売目的", sub: "コピー元完成後・3年以内償却" },
          { title: "自社利用目的", sub: "利用開始後・5年以内償却" },
          { title: "のれん", sub: "企業買収・20年以内償却" }
        ]
      },
      body: "すべて「残存価額ゼロ・直接法」です。何年償却するか（3年・5年・20年）を問題文の指示と合わせて確認しましょう。",
      keyPoint: "無形固定資産は累計額を使わない！「○○償却 / ○○」！"
    },
    {
      title: "繰延資産（創立費・開業費・株式交付費）の処理",
      diagram: {
        type: "journal_example",
        caption: "新株発行のために印刷費・手数料50,000円を当座預金で支払った",
        debit: [{ account: "株式交付費", cat: "expense", badge: "原則・営業外費用", amount: 50000 }],
        credit: [{ account: "当座預金", cat: "asset", badge: "資産−", amount: 50000 }]
      },
      body: "会社設立の「創立費」、開業準備の「開業費」、新株発行の「[[株式交付費]]」は、原則として支出した期に全額費用（営業外費用）として処理します。",
      keyPoint: "株式交付費は「資本金」から引かず、原則「営業外費用」で処理する！"
    }
  ]);

  appendSlides("3-7", [
    {
      title: "利子抜き法の契約時と支払時の仕訳",
      diagram: {
        type: "journal_example",
        caption: "利子抜き法：第1回リース料100,000円（うち利息12,000円）を当座預金で支払",
        debit: [
          { account: "リース債務", cat: "liability", badge: "元本返済分", amount: 88000 },
          { account: "支払利息", cat: "expense", badge: "利息相当額", amount: 12000 }
        ],
        credit: [{ account: "当座預金", cat: "asset", badge: "資産−", amount: 100000 }]
      },
      body: "利子抜き法では契約時に「見積現金購入価額」でリース資産・リース債務を計上し、支払うたびに元本返済（リース債務）と利息（支払利息）に分けます。",
      keyPoint: "利子込み法なら全額リース債務、利子抜き法なら「リース債務＋支払利息」！"
    },
    {
      title: "リース期間満了時の「リース資産・累計額」の相殺",
      diagram: {
        type: "journal_example",
        caption: "5年のリース期間が満了し、リース資産500,000円（累計500,000円）を返却",
        debit: [{ account: "減価償却累計額", cat: "asset", badge: "累計額を消す", amount: 500000 }],
        credit: [{ account: "リース資産", cat: "asset", badge: "資産を消す", amount: 500000 }]
      },
      body: "所有権移転外のリースは残存価額ゼロで償却するため、満了時には帳簿価額がちょうど0円になります。返却時は累計額とリース資産を相殺して帳簿から消します。",
      keyPoint: "返却時の損益はゼロ！累計額と資産を左右で相殺して完了！"
    }
  ]);

  appendSlides("3-8", [
    {
      title: "株式の買い増し（移動平均法）と売却損益",
      diagram: {
        type: "journal_example",
        caption: "帳簿価額400,000円の売買目的有価証券を450,000円で売却（当座預金入金）",
        debit: [{ account: "当座預金", cat: "asset", badge: "売却代金", amount: 450000 }],
        credit: [
          { account: "売買目的有価証券", cat: "asset", badge: "帳簿価額を消す", amount: 400000 },
          { account: "有価証券売却益", cat: "revenue", badge: "差額5万円益", amount: 50000 }
        ]
      },
      body: "同じ会社の株を追加購入したときは、移動平均法で1株あたりの帳簿価額を平均し直します。売ったときは「評価益」ではなく「有価証券売却益」を使います。",
      keyPoint: "決算評価＝評価損益／売却時＝売却損益。この2文字の差に注意！"
    },
    {
      title: "その他有価証券の翌期首「洗替法（再振替仕訳）」",
      diagram: {
        type: "journal_example",
        caption: "前期末に計上した評価益100,000円（税効果なし）を翌期首に元へ戻す",
        debit: [{ account: "その他有価証券評価差額金", cat: "equity", badge: "逆仕訳", amount: 100000 }],
        credit: [{ account: "その他有価証券", cat: "asset", badge: "取得原価へ戻す", amount: 100000 }]
      },
      body: "[[その他有価証券]]は「洗替法」が原則です。決算で時価評価したあと、翌期首に逆仕訳を行って帳簿価額を取得原価へ戻します。",
      keyPoint: "その他有価証券＝翌期首に洗替（逆仕訳）！売買目的は「切放法」なので戻さない！"
    }
  ]);

  appendSlides("3-9", [
    {
      title: "売掛金 vs 買掛金「円安・円高」損益マトリクス",
      diagram: {
        type: "compare_cards",
        caption: "これ1枚で為替差損益の向きが100%迷わなくなる！",
        left: {
          badge: "円安（例：140円→150円）",
          title: "ドルの円価値が上がる！",
          items: ["売掛金（もらえる）：為替差益（貸方）", "買掛金（払う）：為替差損（借方）"]
        },
        right: {
          badge: "円高（例：150円→140円）",
          title: "ドルの円価値が下がる！",
          items: ["売掛金（もらえる）：為替差損（借方）", "買掛金（払う）：為替差益（貸方）"]
        }
      },
      body: "円安・円高で混乱したら「もらう権利（売掛金）は円安で得、払う義務（買掛金）は円安で損」と声に出して確認しましょう。",
      keyPoint: "決済時・決算時とも「帳簿価額と新レート換算額の差」が為替差損益！"
    },
    {
      title: "取引「後」に為替予約（振当処理）を付けたときの処理",
      diagram: {
        type: "flow_steps",
        caption: "例：140円時に発生した売掛金を、後日146円で予約した",
        steps: [
          { title: "予約時", sub: "146−140＝6円×ドルを為替差益" },
          { title: "決算日", sub: "すでに固定済み → 換算替え不要！" },
          { title: "決済日", sub: "146円のままで当座預金へ入金" }
        ]
      },
      body: "取引と同時に予約した場合は最初から予約レートで計上します。取引後に予約した場合は、予約した日に「取引レートと予約レートの差額」を為替差損益として処理します。",
      keyPoint: "予約レートが決まった瞬間から為替リスクはゼロ（以後レートが動いても無視）！"
    }
  ]);

  /* ===== Stage 4 肉付け (各3枚→5枚) ===== */
  appendSlides("4-1", [
    {
      title: "「売上原価」勘定を使う決算整理のやり方",
      diagram: {
        type: "journal_example",
        caption: "期首100,000円・期末120,000円（「売上原価」勘定を使う方法）",
        debit: [
          { account: "売上原価", cat: "expense", badge: "期首を足す", amount: 100000 },
          { account: "繰越商品", cat: "asset", badge: "期末を残す", amount: 120000 }
        ],
        credit: [
          { account: "繰越商品", cat: "asset", badge: "期首を消す", amount: 100000 },
          { account: "売上原価", cat: "expense", badge: "期末を引く", amount: 120000 }
        ]
      },
      body: "いつもの「し・くり・くり・し」の『仕入』の部分を『売上原価』に置き換えるだけの方法（う・くり・う・し・くり・う）も第3問で出題されます。",
      keyPoint: "問題文の「売上原価の行（仕入勘定か売上原価勘定か）」を最初にチェック！"
    },
    {
      title: "棚卸減耗損・商品評価損のP/L表示区分",
      diagram: {
        type: "compare_cards",
        caption: "原価性があるかどうかで表示場所が変わる！",
        left: {
          badge: "定番（原価性あり）",
          title: "売上原価の内訳として加算",
          items: ["商品評価損は原則として売上原価に含める", "原価性のある棚卸減耗損も売上原価へ加算"]
        },
        right: {
          badge: "原価性なし（異常なロス）",
          title: "営業外費用 または 特別損失",
          items: ["売上原価には含めない", "P/Lの販管費より下の区分に表示する"]
        }
      },
      body: "問題文に「原価性があるため売上原価に含める」と書かれていたら、売上原価の金額に減耗損・評価損を足し算します。",
      keyPoint: "B/Sの「商品」は常に「実地数量 × 正味売却価額（取得原価より低いとき）」！"
    }
  ]);

  appendSlides("4-2", [
    {
      title: "前期発生の貸倒れ vs 当期発生の貸倒れ（超重要！）",
      diagram: {
        type: "compare_cards",
        caption: "貸倒引当金を使っていいのは「前期発生」の債権だけ！",
        left: {
          badge: "前期発生分が貸倒れ",
          title: "まず引当金を取り崩す",
          items: ["借方：貸倒引当金（残高まで）", "足りない分だけ「貸倒損失」", "貸方：売掛金"]
        },
        right: {
          badge: "当期発生分が貸倒れ",
          title: "引当金を使わず全額「貸倒損失」",
          items: ["まだ引当金が設定されていないため", "仕訳：貸倒損失 / 売掛金", "第1問の超頻出ひっかけ！"]
        }
      },
      body: "「当期に販売した得意先が倒産した」のに前期の[[貸倒引当金]]を取り崩してしまうミスが多発しています。発生時期を必ず確認しましょう。",
      keyPoint: "前期発生＝引当金から崩す／当期発生＝全額「貸倒損失」！"
    },
    {
      title: "償却債権取立益（貸し倒れたお金が奇跡的に回収！）",
      diagram: {
        type: "journal_example",
        caption: "前期に貸倒処理済みの売掛金50,000円が現金で回収できた",
        debit: [{ account: "現金", cat: "asset", badge: "資産＋", amount: 50000 }],
        credit: [{ account: "償却債権取立益", cat: "revenue", badge: "収益＋", amount: 50000 }]
      },
      body: "前期以前に貸倒損失や引当金で落とした売掛金が後から回収できたら、[[償却債権取立益]]（収益）で処理します。当期に落とした分が回収できたときは「貸倒損失」の取消です。",
      keyPoint: "前期以前の回収＝「償却債権取立益」／当期分の回収＝「貸倒損失」の貸方！"
    }
  ]);

  appendSlides("4-3", [
    {
      title: "前受収益と未収収益の具体的な仕訳例",
      diagram: {
        type: "journal_example",
        caption: "翌期分の受取家賃60,000円を繰延（左）／当期分の受取利息20,000円を見越（右）",
        debit: [
          { account: "受取家賃", cat: "revenue", badge: "翌期分を引く", amount: 60000 },
          { account: "未収収益", cat: "asset", badge: "資産＋", amount: 20000 }
        ],
        credit: [
          { account: "前受収益", cat: "liability", badge: "負債＋", amount: 60000 },
          { account: "受取利息", cat: "revenue", badge: "当期分を足す", amount: 20000 }
        ]
      },
      body: "[[前受収益]]（負債）は翌期分の収益を減らすとき、[[未収収益]]（資産）は当期分の収益を増やすときに使います。",
      keyPoint: "前払・未収＝資産（左）、未払・前受＝負債（右）。4パターンすべてこれで完璧！"
    },
    {
      title: "翌期首の再振替仕訳と消費税還付",
      diagram: {
        type: "compare_cards",
        caption: "決算整理のあとに起こること",
        left: {
          badge: "翌期首のルーティン",
          title: "再振替仕訳",
          items: ["決算整理の経過勘定仕訳を翌期首に逆仕訳する", "例：支払保険料 / 前払費用", "これで翌期の帳簿が自動で正しくなる！"]
        },
        right: {
          badge: "仮払＞仮受のケース",
          title: "未収還付消費税",
          items: ["大型設備購入などで払いすぎたとき", "借方に「未収還付消費税」（流動資産）", "税務署から戻ってくる権利"]
        }
      },
      body: "消費税は通常「仮受＞仮払＝未払消費税（負債）」ですが、赤字や設備投資の年は「仮払＞仮受＝未収還付消費税（資産）」になります。",
      keyPoint: "「経過勘定は翌期首に逆仕訳で戻す」と知っておくと第3問の期間計算が楽になる！"
    }
  ]);

  appendSlides("4-4", [
    {
      title: "増資と会社法の最低限度額ルール（資本金と資本準備金）",
      diagram: {
        type: "journal_example",
        caption: "払込金額600,000円（会社法の最低限度額を資本金・残額を資本準備金）",
        debit: [{ account: "当座預金", cat: "asset", badge: "払込総額", amount: 600000 }],
        credit: [
          { account: "資本金", cat: "equity", badge: "1/2＝最低額", amount: 300000 },
          { account: "資本準備金", cat: "equity", badge: "残りの1/2", amount: 300000 }
        ]
      },
      body: "新株発行でお金が払い込まれたときは、原則全額を資本金にします。問題文に「会社法の最低限度額」とあれば、半分を資本金、残り半分を[[資本準備金]]にします。",
      keyPoint: "増資で積むのは「資本準備金」、利益配当で積むのは「利益準備金」！"
    },
    {
      title: "利益準備金の上限計算（ひっかけ実例で確認！）",
      diagram: {
        type: "flow_steps",
        caption: "資本金100万・資本準備金20万・利益準備金4万・配当20万のケース",
        steps: [
          { title: "① 配当×1/10", sub: "20万 × 1/10 ＝ 2万円" },
          { title: "② 資本金の1/4残枠", sub: "25万 − (20万＋4万) ＝ 1万円" },
          { title: "③ 小さい方を積立！", sub: "利益準備金は「1万円」！" }
        ]
      },
      body: "①配当の1/10 と ②（資本金×1/4 − 資本準備金 − 利益準備金）を必ず両方計算し、**どちらか小さい方**を積み立てます。",
      keyPoint: "上限チェックで資本準備金を足し忘れるのが定番ミスなので要注意！"
    }
  ]);

  appendSlides("4-5", [
    {
      title: "前期末にも繰延税金資産があるときの「差額調整」",
      diagram: {
        type: "flow_steps",
        caption: "前期末DTA 30,000円、当期末の一時差異200,000円（税率30%）",
        steps: [
          { title: "① 当期末の必要残高", sub: "200,000 × 30% ＝ 60,000円" },
          { title: "② 前期末との差額", sub: "60,000 − 30,000 ＝ 30,000円" },
          { title: "③ 差額だけ仕訳！", sub: "繰延税金資産 / 法人税等調整額" }
        ]
      },
      body: "[[繰延税金資産]]は差額補充法と同じく、期末に欲しい残高と前期末残高（前T/B残高）の差額だけを追加計上または取り崩します。",
      keyPoint: "前T/Bに繰延税金資産があったら、必ず差額計算する！"
    },
    {
      title: "その他有価証券が「値下がり」したときの税効果",
      diagram: {
        type: "journal_example",
        caption: "その他有価証券が100,000円値下がり（法定実効税率30%・全部純資産直入法）",
        debit: [
          { account: "その他有価証券評価差額金", cat: "equity", badge: "70%純資産減", amount: 70000 },
          { account: "繰延税金資産", cat: "asset", badge: "30%資産＋", amount: 30000 }
        ],
        credit: [{ account: "その他有価証券", cat: "asset", badge: "時価評価減", amount: 100000 }]
      },
      body: "値下がり時は値上がりの逆パターンです。30%は[[繰延税金資産]]、70%は「その他有価証券評価差額金」（借方＝マイナス）になります。",
      keyPoint: "値上がり＝繰延税金負債30%＋差額金70%(右)／値下がり＝繰延税金資産30%＋差額金70%(左)！"
    }
  ]);

  appendSlides("4-6", [
    {
      title: "合併時の「支店へ売上／本店より仕入」相殺消去",
      diagram: {
        type: "journal_example",
        caption: "内部売上500,000円と、支店・本店勘定を合併時に相殺する仕訳",
        debit: [{ account: "支店へ売上", cat: "revenue", badge: "内部売上消去", amount: 500000 }],
        credit: [{ account: "本店より仕入", cat: "expense", badge: "内部仕入消去", amount: 500000 }]
      },
      body: "本店と支店を合体して1つの会社として決算書を作るときは、内部の売上・仕入と、本店・支店勘定を左右逆にして相殺消去します。",
      keyPoint: "未達事項の整理が終わってから、最後に内部取引を相殺する！"
    },
    {
      title: "期首内部利益の戻入と期末内部利益の控除",
      diagram: {
        type: "compare_cards",
        caption: "繰延内部利益（内部利益の調整）は期首と期末の2本セット",
        left: {
          badge: "期首在庫の内部利益（実現！）",
          title: "繰延内部利益の戻入",
          items: ["仕訳：繰延内部利益 / 繰延内部利益戻入", "前年に繰り延べた利益を当期に戻す"]
        },
        right: {
          badge: "期末在庫の内部利益（未実現！）",
          title: "繰延内部利益の控除",
          items: ["仕訳：繰延内部利益戻入 / 繰延内部利益", "金額＝振替価格 × 利益率 ÷ (1＋利益率)"]
        }
      },
      body: "期首に繰り越された内部利益は当期に売れたと見て戻し入れ、期末に残った分の内部利益を新しく控除します。",
      keyPoint: "原価に20%加算なら「×0.2÷1.2」。割り算を忘れないこと！"
    }
  ]);

  appendSlides("4-7", [
    {
      title: "B/Sの間接控除表示（累計額・貸倒引当金）",
      diagram: {
        type: "t_box",
        caption: "資産の金額のすぐ下にマイナス（△）で並べて差額を示す",
        title: "B/Sの表示イメージ（間接法）",
        tl: { label: "売掛金", val: "1,000,000", sub: "債権総額", accent: "blue" },
        tr: { label: "備品", val: "2,000,000", sub: "取得原価", accent: "blue" },
        bl: { label: "貸倒引当金", val: "△20,000", sub: "正味 980,000", accent: "orange" },
        br: { label: "減価償却累計額", val: "△800,000", sub: "正味 1,200,000", accent: "orange" }
      },
      body: "[[貸倒引当金]]と[[減価償却累計額]]は、負債ではなく資産の部でマイナス表示します。このルールを知っていればB/Sの読み取り問題で迷いません。",
      keyPoint: "資産の直下にある「△」の項目はすべて控除評価勘定！"
    },
    {
      title: "営業外損益と特別損益の区分早見表",
      diagram: {
        type: "compare_cards",
        caption: "P/Lのどの段に入るか迷いやすい科目を整理",
        left: {
          badge: "毎年発生する財務など（経常利益）",
          title: "営業外収益・営業外費用",
          items: ["受取利息・受取配当金・有価証券評価益・償却債権取立益", "支払利息・手形売却損・為替差損益・株式交付費"]
        },
        right: {
          badge: "臨時・異常な出来事（税引前利益）",
          title: "特別利益・特別損失",
          items: ["固定資産売却益・保険差益", "固定資産売却損・固定資産除却損・火災損失・圧縮損"]
        }
      },
      body: "「毎年起こり得る財務取引＝営業外」「たまにしか起きない大きな損益＝特別」と区分すれば、P/Lの各利益（営業利益・経常利益・税引前当期純利益）が正確に計算できます。",
      keyPoint: "固定資産の売却・除却・火災はすべて「特別損益」！"
    }
  ]);

  /* ===== Stage 5 肉付け (既存単元→各5枚) ===== */
  appendSlides("5-1", [
    {
      title: "100%子会社取得と80%子会社取得の比較",
      diagram: {
        type: "compare_cards",
        caption: "支配獲得日の相殺消去で「非支配株主持分」が出るか？",
        left: {
          badge: "100%取得",
          title: "非支配株主持分はゼロ！",
          items: ["子会社の純資産すべてが親会社のもの", "差額は全額「のれん」（または負ののれん）"]
        },
        right: {
          badge: "80%など一部取得",
          title: "残り20%が非支配株主持分",
          items: ["子会社純資産×20%を貸方「非支配株主持分」へ", "投資額−(純資産×80%)＝のれん"]
        }
      },
      body: "パーセンテージが100%のときはシンプルに純資産と子会社株式をぶつけて差額を[[のれん]]にするだけです。80%などのときだけ[[非支配株主持分]]が登場します。",
      keyPoint: "投資と資本の相殺は「子会社純資産＝資本金・資本剰余金・利益剰余金」をすべて左で消す！"
    },
    {
      title: "負ののれん発生益（安く買えたケース）",
      diagram: {
        type: "journal_example",
        caption: "子会社純資産1,000,000円の80%を700,000円で取得（100,000円安く購入）",
        debit: [
          { account: "資本金", cat: "equity", badge: "子純資産", amount: 800000 },
          { account: "利益剰余金", cat: "equity", badge: "子純資産", amount: 200000 }
        ],
        credit: [
          { account: "子会社株式", cat: "asset", badge: "投資額", amount: 700000 },
          { account: "非支配株主持分", cat: "equity", badge: "20%", amount: 200000 },
          { account: "負ののれん発生益", cat: "revenue", badge: "特別利益", amount: 100000 }
        ]
      },
      body: "親会社持分80万円より10万円安く買えたときは、貸方に[[負ののれん発生益]]（特別利益）を計上します。これは償却せず、支配獲得日の利益として一括計上します。",
      keyPoint: "のれん＝借方・毎年償却／負ののれん発生益＝貸方・一括特別利益！"
    }
  ]);

  appendSlides("5-2", [
    {
      title: "子会社が赤字（当期純損失）だった場合の利益按分",
      diagram: {
        type: "journal_example",
        caption: "子会社（非支配20%）が当期純損失100,000円 → 20,000円を非支配側へ按分",
        debit: [{ account: "非支配株主持分", cat: "equity", badge: "持分が減る", amount: 20000 }],
        credit: [{ account: "非支配株主に帰属する当期純損失", cat: "expense", badge: "損失負担", amount: 20000 }]
      },
      body: "子会社が黒字なら[[非支配株主持分]]が増えますが、赤字なら逆仕訳で非支配株主持分が減ります。",
      keyPoint: "黒字と赤字で左右がひっくり返るだけ！"
    },
    {
      title: "100%子会社からの受取配当金は全額消去",
      diagram: {
        type: "journal_example",
        caption: "100%子会社が親会社へ配当100,000円を支払った",
        debit: [{ account: "受取配当金", cat: "revenue", badge: "親の収益消去", amount: 100000 }],
        credit: [{ account: "利益剰余金", cat: "equity", badge: "子の配当戻し", amount: 100000 }]
      },
      body: "100%子会社からの配当はすべてグループ内の資金移動なので、非支配株主持分は出てこず全額「受取配当金 / 利益剰余金」で消えます。",
      keyPoint: "配当修正は「貸方：利益剰余金（配当総額）」をまず書くと迷わない！"
    }
  ]);

  appendSlides("5-3", [
    {
      title: "2年目の開始仕訳：3本まとめて確認しよう",
      diagram: {
        type: "journal_example",
        caption: "前期：のれん償却10,000・利益按分40,000・配当(非支配10,000)の開始仕訳",
        debit: [{ account: "利益剰余金", cat: "equity", badge: "P/L置換＋配当", amount: 40000 }],
        credit: [
          { account: "のれん", cat: "asset", badge: "前期償却", amount: 10000 },
          { account: "非支配株主持分", cat: "equity", badge: "40k−10k", amount: 30000 }
        ]
      },
      body: "[[開始仕訳]]では、投資と資本の相殺消去に加えて、前期までののれん償却・利益按分・配当修正をすべて「利益剰余金（当期首残高）」にまとめて引き継ぎます。",
      keyPoint: "B/S科目はそのまま、P/L科目はすべて「利益剰余金」に置き換え！"
    },
    {
      title: "2年目末の連結作業フロー（これだけで第3問完了）",
      diagram: {
        type: "flow_steps",
        caption: "毎年同じ順番で回せばミスしない",
        steps: [
          { title: "① 開始仕訳", sub: "前期末までの修正を期首へ" },
          { title: "② 当期のれん償却", sub: "のれん償却 / のれん" },
          { title: "③ 当期利益・配当", sub: "非支配按分＋受取配当消去" },
          { title: "④ 内部取引・未実現", sub: "売上/原価・債権/債務・在庫" }
        ]
      },
      body: "3年目以降も同じ流れです。開始仕訳ののれん償却が2年分になり、当期分を1年分足すだけなので構造はまったく変わりません。",
      keyPoint: "「①開始 ②のれん ③利益配当 ④取引未実現」の4ステップを毎回指差し確認！"
    }
  ]);

  appendSlides("5-4", [
    {
      title: "貸付金・借入金と利息の相殺消去",
      diagram: {
        type: "journal_example",
        caption: "親→子の貸付金500,000円と当期利息10,000円を相殺消去",
        debit: [
          { account: "借入金", cat: "liability", badge: "負債消去", amount: 500000 },
          { account: "受取利息", cat: "revenue", badge: "収益消去", amount: 10000 }
        ],
        credit: [
          { account: "貸付金", cat: "asset", badge: "資産消去", amount: 500000 },
          { account: "支払利息", cat: "expense", badge: "費用消去", amount: 10000 }
        ]
      },
      body: "売掛金・買掛金だけでなく、グループ内の貸付金・借入金や、それに伴う受取利息・支払利息もペアで相殺消去します。",
      keyPoint: "「借入金/貸付金」「受取利息/支払利息」のペアを逆側に書くだけ！"
    },
    {
      title: "前期末の貸倒引当金調整の開始仕訳（2年目）",
      diagram: {
        type: "journal_example",
        caption: "前期末に売掛金消去に伴い貸倒引当金2,000円を消していた場合の開始仕訳",
        debit: [{ account: "貸倒引当金", cat: "asset", badge: "引当金消去", amount: 2000 }],
        credit: [{ account: "利益剰余金", cat: "equity", badge: "前期繰入置換", amount: 2000 }]
      },
      body: "2年目では、まず前期末の引当金調整を開始仕訳（`貸倒引当金 / 利益剰余金`）で引き継ぎ、当期末の増減額だけを「貸倒引当金 / 貸倒引当金繰入」で調整します。",
      keyPoint: "差額補充法なので「当期末必要額 − 前期末調整額」が当期の繰入調整額！"
    }
  ]);

  appendSlides("5-5", [
    {
      title: "「原価加算（付加率）」と「売価利益率」の決定的な違い",
      diagram: {
        type: "compare_cards",
        caption: "期末在庫125,000円から未実現利益を出すときの超重要チェック！",
        left: {
          badge: "原価に25%加算（割り算！）",
          title: "利益付加率（原価基準）",
          items: ["売価は原価の1.25倍になっている", "未実現利益 ＝ 125,000 × 0.25 ÷ 1.25 ＝ 25,000円"]
        },
        right: {
          badge: "売価の20%が利益（掛け算！）",
          title: "売上高利益率（売価基準）",
          items: ["売価にそのまま利益率を掛ける", "未実現利益 ＝ 125,000 × 0.20 ＝ 25,000円"]
        }
      },
      body: "問題文の「原価の〜%増し（加算）」か「売価の〜%（利益率）」かで計算式がまったく変わります。ここを読み飛ばさないだけで正答率が劇的に上がります。",
      keyPoint: "「原価に＋r%」→ × r ÷ (1+r) ／「売価のr%」→ × r！"
    },
    {
      title: "土地の未実現利益：2年目以降の開始仕訳",
      diagram: {
        type: "journal_example",
        caption: "前期に親→子へ土地売却（未実現利益150,000円）があった場合の2年目開始仕訳",
        debit: [{ account: "利益剰余金", cat: "equity", badge: "P/L置換", amount: 150000 }],
        credit: [{ account: "土地", cat: "asset", badge: "簿価を戻す", amount: 150000 }]
      },
      body: "子会社が土地をグループ外へ売却するまでは、毎年「利益剰余金 / 土地」の開始仕訳で未実現利益を消し続けます。",
      keyPoint: "「土地が外へ売られた年」に、初めてその利益が実現する！"
    }
  ]);

  appendSlides("5-6", [
    {
      title: "連結売上原価の黄金公式（第3問で超頻出！）",
      diagram: {
        type: "flow_steps",
        caption: "仕訳から符号を導き出せば絶対に間違えない",
        steps: [
          { title: "親原価 ＋ 子原価", sub: "まずは100%単純合算" },
          { title: "− 内部売上高", sub: "貸方「売上原価」で引く" },
          { title: "− 期首未実現", sub: "貸方「売上原価」で引く" },
          { title: "＋ 期末未実現", sub: "借方「売上原価」で足す" }
        ]
      },
      body: "期首に消していた未実現利益が今年売れたら売上原価が減り（−）、期末に残った未実現利益を消すと売上原価が増えます（＋）。",
      keyPoint: "「期首は引く（−）、期末は足す（＋）」！"
    },
    {
      title: "親会社株主に帰属する当期純利益の計算式",
      diagram: {
        type: "flow_steps",
        caption: "連結P/Lのいちばん下の行を求める公式",
        steps: [
          { title: "連結当期純利益", sub: "収益合計 − 費用合計" },
          { title: "− 非支配帰属利益", sub: "子会社の利益×非支配比率" },
          { title: "＝ 親会社株主帰属利益", sub: "これがグループの最終利益！" }
        ]
      },
      body: "連結P/Lのボトムラインは「当期純利益」から「非支配株主に帰属する当期純利益」を差し引いた「親会社株主に帰属する当期純利益」です。",
      keyPoint: "この金額が、連結株主資本等変動計算書の「利益剰余金」を増やす！"
    },
    {
      title: "連結B/S「商品」の合算と未実現利益控除",
      diagram: {
        type: "journal_example",
        caption: "親商品350,000円＋子商品200,000円−期末未実現利益50,000円＝連結商品500,000円",
        debit: [{ account: "売上原価", cat: "expense", badge: "費用＋", amount: 50000 }],
        credit: [{ account: "商品", cat: "asset", badge: "在庫から控除", amount: 50000 }]
      },
      body: "連結B/Sに載る「商品」は、親と子の期末商品残高を足してから、期末商品に含まれる[[未実現利益]]（ダウン・アップ両方）を引いて算出します。",
      keyPoint: "連結B/S商品 ＝ 親商品 ＋ 子商品 − 期末未実現利益合計！"
    }
  ], true);

  /* ===== 新規4単元 (各5スライド) ===== */
  window.BokiApp.lessons.push(
    {
      id: "3-10",
      stage: 3,
      title: "有形固定資産③ 除却・建設仮勘定・割賦購入",
      subtitle: "固定資産の周辺論点（貯蔵品・前払利息）を完全カバー",
      estimatedMinutes: 5,
      slides: [
        {
          title: "建設仮勘定＝建物が完成する前に払った手付金・中間金",
          diagram: {
            type: "journal_example",
            caption: "建設中の倉庫が完成・引渡され、建設仮勘定2,000,000円を建物へ振替",
            debit: [{ account: "建物", cat: "asset", badge: "本勘定へ", amount: 2000000 }],
            credit: [{ account: "建設仮勘定", cat: "asset", badge: "仮勘定を消す", amount: 2000000 }]
          },
          body: "建物や機械が完成する前に支払った代金は[[建設仮勘定]]（資産）に一時保管し、完成したタイミングで本勘定へ振り替えます。",
          keyPoint: "建設仮勘定の間は使用していないので「減価償却」をしない！"
        },
        {
          title: "固定資産の除却＝使うのをやめて帳簿から外す",
          diagram: {
            type: "journal_example",
            caption: "取得500,000円・累計350,000円（簿価150,000円）を除却、処分価値20,000円",
            debit: [
              { account: "減価償却累計額", cat: "asset", badge: "累計消去", amount: 350000 },
              { account: "貯蔵品", cat: "asset", badge: "スクラップ価値", amount: 20000 },
              { account: "固定資産除却損", cat: "expense", badge: "差額13万円損", amount: 130000 }
            ],
            credit: [{ account: "備品", cat: "asset", badge: "資産消去", amount: 500000 }]
          },
          body: "古くなって業務で使わなくなった資産を除却するとき、スクラップなどで売れる見込み額は[[貯蔵品]]（資産）に残し、残りを[[固定資産除却損]]（特別損失）にします。",
          keyPoint: "除却損 ＝ 帳簿価額 − 処分可能価額（貯蔵品）！"
        },
        {
          title: "固定資産の廃棄（処分価値ゼロ＋廃棄費用支払い）",
          diagram: {
            type: "journal_example",
            caption: "簿価100,000円（取得400k/累計300k）を廃棄し、処分費用10,000円を現金払い",
            debit: [
              { account: "減価償却累計額", cat: "asset", badge: "累計消去", amount: 300000 },
              { account: "固定資産廃棄損", cat: "expense", badge: "簿価＋費用", amount: 110000 }
            ],
            credit: [
              { account: "備品", cat: "asset", badge: "資産消去", amount: 400000 },
              { account: "現金", cat: "asset", badge: "処分費用", amount: 10000 }
            ]
          },
          body: "処分価値がなく廃棄業者にお金を払った場合は、残った帳簿価額と処分費用の合計を「固定資産廃棄損」にします。",
          keyPoint: "「廃棄＝処分価値ゼロ」なので貯蔵品は出てこない！"
        },
        {
          title: "割賦購入（利息区分法）の購入時仕訳",
          diagram: {
            type: "journal_example",
            caption: "現金価額500,000円の備品を割賦総額550,000円（5回払い・利息50,000円）で購入",
            debit: [
              { account: "備品", cat: "asset", badge: "現金価額のみ", amount: 500000 },
              { account: "前払利息", cat: "asset", badge: "将来の利息合計", amount: 50000 }
            ],
            credit: [{ account: "未払金", cat: "liability", badge: "支払総額", amount: 550000 }]
          },
          body: "[[割賦購入]]（分割払い）で利息が区別されている場合、資産は現金購入価額だけで計上し、利息分は[[前払利息]]として分けて記録します。",
          keyPoint: "割賦の利息分は取得原価に入れず「前払利息」に分ける！"
        },
        {
          title: "割賦購入の分割代金支払時の仕訳",
          diagram: {
            type: "journal_example",
            caption: "第1回支払110,000円（元本100,000円＋利息10,000円）を当座預金で支払",
            debit: [
              { account: "未払金", cat: "liability", badge: "負債−", amount: 110000 },
              { account: "支払利息", cat: "expense", badge: "当期利息費用化", amount: 10000 }
            ],
            credit: [
              { account: "当座預金", cat: "asset", badge: "支払額", amount: 110000 },
              { account: "前払利息", cat: "asset", badge: "前払分を消す", amount: 10000 }
            ]
          },
          body: "分割代金を払うたびに「未払金 / 当座預金」と同時に、今回の利息分を「支払利息 / 前払利息」で費用化します。",
          keyPoint: "「支払時の利息振替」をセットで忘れずに行おう！"
        }
      ]
    },
    {
      id: "3-11",
      stage: 3,
      title: "手形の更改・営業外手形・債務保証",
      subtitle: "第1問で不意打ちされやすい手形・偶発債務の3論点",
      estimatedMinutes: 5,
      slides: [
        {
          title: "手形の更改＝支払期日を延ばすための書き換え",
          diagram: {
            type: "journal_example",
            caption: "受取手形200,000円の期日を延長し、利息4,000円を上乗せした新手形を受取",
            debit: [{ account: "受取手形", cat: "asset", badge: "新手形(利息込)", amount: 204000 }],
            credit: [
              { account: "受取手形", cat: "asset", badge: "旧手形を消す", amount: 200000 },
              { account: "受取利息", cat: "revenue", badge: "延長利息", amount: 4000 }
            ]
          },
          body: "[[手形の更改]]では、古い手形を取り消して新しい手形に差し替えます。延長期間の利息を手形金額に含める場合は「受取利息／支払利息」を同時計上します。",
          keyPoint: "「旧手形を消す → 利息を上乗せした新手形にする」と順番に考えよう！"
        },
        {
          title: "営業外支払手形・営業外受取手形（商品以外の手形）",
          diagram: {
            type: "journal_example",
            caption: "営業用の備品300,000円を購入し、代金として約束手形を振り出した",
            debit: [{ account: "備品", cat: "asset", badge: "商品以外", amount: 300000 }],
            credit: [{ account: "営業外支払手形", cat: "liability", badge: "通常の支払手形と区別", amount: 300000 }]
          },
          body: "商品の売買以外の取引（備品購入など）で振り出した手形は[[営業外支払手形]]、受け取った手形は「営業外受取手形」を使います。",
          keyPoint: "買掛金vs未払金と同じく、商品＝支払手形／商品以外＝営業外支払手形！"
        },
        {
          title: "債務保証＝他社の借金の保証人になったときの処理",
          diagram: {
            type: "journal_example",
            caption: "得意先の借入金1,000,000円を保証した（保証債務の時価10,000円）",
            debit: [{ account: "保証債務費用", cat: "expense", badge: "費用＋", amount: 10000 }],
            credit: [{ account: "保証債務", cat: "liability", badge: "負債＋", amount: 10000 }]
          },
          body: "2級の新しい基準では、保証をしたときに保証の時価で「保証債務費用 / [[保証債務]]」を計上します。問題文の指示に応じて対照勘定（保証債務見返 / 保証債務）を使う場合もあります。",
          keyPoint: "無事に借金が完済されたら「保証債務 / 保証債務取崩益」で負債を消す！"
        },
        {
          title: "保証していた借金が無事に完済されたとき",
          diagram: {
            type: "journal_example",
            caption: "保証債務10,000円が消滅した（得意先が銀行へ無事完済）",
            debit: [{ account: "保証債務", cat: "liability", badge: "負債消滅", amount: 10000 }],
            credit: [{ account: "保証債務取崩益", cat: "revenue", badge: "収益＋", amount: 10000 }]
          },
          body: "保証先が問題なく完済すれば、肩代わりするリスクは消えるため[[保証債務]]を取り崩して「保証債務取崩益」（収益）とします。",
          keyPoint: "設定時は「費用/債務」、無事終了時は「債務/取崩益」！"
        },
        {
          title: "第1問で手形・債務保証のひっかけを見抜くコツ",
          diagram: {
            type: "compare_cards",
            caption: "問題文のキーワードで勘定科目を即判定",
            left: {
              badge: "手形の種類",
              title: "商品か？固定資産か？",
              items: ["商品の代金 → 受取手形／支払手形", "備品などの代金 → 営業外受取手形／営業外支払手形"]
            },
            right: {
              badge: "保証の2パターン",
              title: "時価評価か？対照勘定か？",
              items: ["「保証時価」の指示あり → 保証債務費用／保証債務", "「対照勘定」の指示あり → 保証債務見返／保証債務"]
            }
          },
          body: "どれも1行だけのシンプルな仕訳なので、勘定科目の指定さえ落ち着いて読めば確実に4点満点が取れます。",
          keyPoint: "第1問の選択肢（勘定科目リスト）を見れば、どの方式かもすぐ判断できる！"
        }
      ]
    },
    {
      id: "4-8",
      stage: 4,
      title: "その他資本剰余金配当・自己株式処分・合併",
      subtitle: "純資産と企業結合（吸収合併）の仕上げ論点",
      estimatedMinutes: 5,
      slides: [
        {
          title: "その他資本剰余金を財源にする配当は「資本準備金」を積む",
          diagram: {
            type: "journal_example",
            caption: "その他資本剰余金から配当100,000円、資本準備金10,000円を積立",
            debit: [{ account: "その他資本剰余金", cat: "equity", badge: "財源が資本側", amount: 110000 }],
            credit: [
              { account: "未払配当金", cat: "liability", badge: "負債＋", amount: 100000 },
              { account: "資本準備金", cat: "equity", badge: "資本側で積立", amount: 10000 }
            ]
          },
          body: "[[その他資本剰余金]]を財源にして配当するときは、利益準備金ではなく「[[資本準備金]]」に積み立てます（1/10ルール・上限1/4ルールは同じ）。",
          keyPoint: "繰越利益剰余金→利益準備金／その他資本剰余金→資本準備金！"
        },
        {
          title: "自己株式を高く売ったとき（処分差益）",
          diagram: {
            type: "journal_example",
            caption: "取得原価200,000円の自己株式を230,000円で売却（当座預金入金）",
            debit: [{ account: "当座預金", cat: "asset", badge: "入金額", amount: 230000 }],
            credit: [
              { account: "自己株式", cat: "equity", badge: "取得原価消去", amount: 200000 },
              { account: "その他資本剰余金", cat: "equity", badge: "処分差益", amount: 30000 }
            ]
          },
          body: "[[自己株式]]を買い戻し価格より高く売ったときの差額は、P/Lの利益ではなく純資産の「[[その他資本剰余金]]」に計上します。",
          keyPoint: "自社株の売買は損益取引ではなく資本取引！差額はその他資本剰余金へ！"
        },
        {
          title: "自己株式の消却（自社株を破棄して消す）",
          diagram: {
            type: "journal_example",
            caption: "自己株式200,000円を消却した（その他資本剰余金から減額）",
            debit: [{ account: "その他資本剰余金", cat: "equity", badge: "純資産−", amount: 200000 }],
            credit: [{ account: "自己株式", cat: "equity", badge: "自己株消滅", amount: 200000 }]
          },
          body: "自己株式を消却したときは、貸方に[[自己株式]]、借方に「[[その他資本剰余金]]」を書いて純資産の合計額を変えずに整理します。",
          keyPoint: "自己株式の処分も消却も、相手科目は「その他資本剰余金」！"
        },
        {
          title: "企業結合（吸収合併）の基本仕訳",
          diagram: {
            type: "journal_example",
            caption: "諸資産1,000,000・諸負債400,000の会社を合併し、新株(資本金)700,000で対価支払",
            debit: [
              { account: "諸資産", cat: "asset", badge: "時価で受入", amount: 1000000 },
              { account: "のれん", cat: "asset", badge: "差額ブランド", amount: 100000 }
            ],
            credit: [
              { account: "諸負債", cat: "liability", badge: "時価で受入", amount: 400000 },
              { account: "資本金", cat: "equity", badge: "交付した新株", amount: 700000 }
            ]
          },
          body: "[[吸収合併]]では、相手会社の資産・負債を時価で丸ごと受け入れます。正味財産（60万円）より高く（70万円で）買収した差額10万円が[[のれん]]になります。",
          keyPoint: "合併仕訳も「受け入れた時価純資産 ＜ 対価 → 借方にのれん」で連結と同じ！"
        },
        {
          title: "株式交付費と純資産のまとめチェック",
          diagram: {
            type: "compare_cards",
            caption: "純資産でよく出る「財源と相手科目」の対応",
            left: {
              badge: "配当財源と積立準備金",
              title: "2つのペアを必ず暗記",
              items: ["繰越利益剰余金 → 利益準備金", "その他資本剰余金 → 資本準備金"]
            },
            right: {
              badge: "増資・合併の手数料",
              title: "株式交付費",
              items: ["資本金や準備金から引かない", "原則「株式交付費」（営業外費用）"]
            }
          },
          body: "これで純資産・株主資本等変動計算書・合併まで、商業簿記の資本まわりは完璧に網羅できました！",
          keyPoint: "準備金積立の「1/10」と「1/4上限」は配当のたびにチェック！"
        }
      ]
    },
    {
      id: "5-7",
      stage: 5,
      title: "連結会計の応用（評価差額・期首未実現・償却資産）",
      subtitle: "第3問の難所パターンまで完全攻略して合格盤石へ",
      estimatedMinutes: 6,
      slides: [
        {
          title: "支配獲得日の土地時価評価（評価差額の計上）",
          diagram: {
            type: "journal_example",
            caption: "子会社の土地（簿価500,000円・時価700,000円）に評価差額200,000円（税効果無視）",
            debit: [{ account: "土地", cat: "asset", badge: "時価へ増額", amount: 200000 }],
            credit: [{ account: "評価差額", cat: "equity", badge: "純資産へ加算", amount: 200000 }]
          },
          body: "支配獲得日に子会社の土地などの時価が簿価と違うときは、投資と資本の相殺消去の前に[[評価差額]]を計上して時価に直します。",
          keyPoint: "相殺消去では「資本金・利益剰余金・評価差額」の3つを借方で消す！"
        },
        {
          title: "2年目の期首商品未実現利益（開始仕訳＝実現！）",
          diagram: {
            type: "journal_example",
            caption: "前期末のダウンストリーム未実現利益20,000円が当期に実現したときの仕訳",
            debit: [{ account: "利益剰余金", cat: "equity", badge: "期首残高減", amount: 20000 }],
            credit: [{ account: "売上原価", cat: "expense", badge: "原価をマイナス", amount: 20000 }]
          },
          body: "前期末に消去していた[[未実現利益]]は、当期にはグループ外へ売れて「実現」したとみなします。だから貸方を「売上原価」にして当期の利益を増やします。",
          keyPoint: "「①開始仕訳：利益剰余金/商品 → ②振替：商品/売上原価」を合体すると「利益剰余金/売上原価」！"
        },
        {
          title: "期首未実現利益（アップストリーム）の非支配按分",
          diagram: {
            type: "journal_example",
            caption: "期首アップストリーム未実現利益20,000円（非支配20%＝4,000円）の実現",
            debit: [{ account: "非支配株主に帰属する当期純利益", cat: "expense", badge: "当期利益＋按分", amount: 4000 }],
            credit: [{ account: "利益剰余金", cat: "equity", badge: "期首非支配調整", amount: 4000 }]
          },
          body: "子→親の期首未実現利益が実現するときは、前期に削っていた非支配株主持分を戻し、当期の非支配株主利益を増やす按分仕訳もセットで行います。",
          keyPoint: "ダウンストリームは按分なし／アップストリームは常に20%などの按分を忘れずに！"
        },
        {
          title: "償却性固定資産（備品など）の未実現利益と償却費修正",
          diagram: {
            type: "journal_example",
            caption: "親が備品を利益100,000円乗せて子へ売却（5年定額償却 → 過大償却20,000円を修正）",
            debit: [
              { account: "固定資産売却益", cat: "revenue", badge: "売却益消去", amount: 100000 },
              { account: "減価償却累計額", cat: "asset", badge: "過大累計戻し", amount: 20000 }
            ],
            credit: [
              { account: "備品", cat: "asset", badge: "簿価戻し", amount: 100000 },
              { account: "減価償却費", cat: "expense", badge: "過大費用戻し", amount: 20000 }
            ]
          },
          body: "土地と違って「備品や建物」を高く売り買いすると、買った子会社の減価償却費が毎年多く計算されすぎてしまいます。そのため未実現利益消去に加えて、余分な減価償却費（`100,000 ÷ 5年 ＝ 20,000円`）を戻します。",
          keyPoint: "「①売却益を消す」＋「②未実現利益 ÷ 残存耐用年数 を減価償却費から戻す」！"
        },
        {
          title: "おめでとう！全40単元・200図解スライド完全制覇へ",
          diagram: {
            type: "flow_steps",
            caption: "あとはアウトプット演習と復習ボックスを回すだけ！",
            steps: [
              { title: "全40単元（完了！）", sub: "2級出題範囲を完全網羅" },
              { title: "240問＆6種道場", sub: "数字シャッフルで定着" },
              { title: "CBT模試 全3回", sub: "90分で70点以上を安定化" }
            ]
          },
          body: "これで知識ゼロから日商簿記2級の隅々まで学べる全40単元・200枚の図解講義が揃いました。わからない単元が出てきたら、いつでも「↩ 土台さかのぼり確認」で戻ってきましょう！",
          keyPoint: "知識は完璧！あとは「テスト・道場」と「CBT本番模試」で合格点を固めよう！"
        }
      ]
    }
  );

  // Update stage badges
  const stageBadges = { 3: "第1・2問・11単元", 4: "第2・3問・8単元", 5: "ボス攻略・7単元" };
  Object.entries(stageBadges).forEach(([id, badge]) => {
    const s = window.BokiApp.stages.find((x) => x.id === Number(id));
    if (s) s.badge = badge;
  });

  // Sort lessons cleanly by stage then unit number (1-1..1-5, 2-1..2-9, 3-1..3-11, 4-1..4-8, 5-1..5-7)
  window.BokiApp.lessons.sort((a, b) => {
    if (a.stage !== b.stage) return a.stage - b.stage;
    const na = parseInt(a.id.split("-")[1], 10);
    const nb = parseInt(b.id.split("-")[1], 10);
    return na - nb;
  });
})();
