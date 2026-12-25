window.BokiApp = window.BokiApp || {};

window.BokiApp.dojos = [
  {
    id: "dojo-q1",
    title: "第1問特訓：商業簿記仕訳道場",
    badge: "商簿仕訳・シャッフル",
    desc: "Stage 3〜5のLv.2仕訳問題からランダム出題。毎回数字が変わるので丸暗記を防げます。",
    filter: function (q) { return q.stage >= 3 && q.level === 2 && q.type === "journal"; }
  },
  {
    id: "dojo-ind",
    title: "第4・5問特訓：工業簿記スピード道場",
    badge: "配点40点集中",
    desc: "Stage 2の工業簿記（仕訳・費目別・総合・標準・CVP）のLv.2問題を集中特訓します。",
    filter: function (q) { return q.stage === 2 && q.level === 2; }
  },
  {
    id: "dojo-consol",
    title: "難所攻略：決算・税効果・連結道場",
    badge: "Stage 4〜5 Lv.2",
    desc: "差がつきやすい税効果会計・純資産・本支店・連結会計のLv.2問題を集中トレーニング。",
    filter: function (q) { return (q.stage === 4 || q.stage === 5) && q.level === 2; }
  },
  {
    id: "dojo-lv1",
    title: "基礎固め：Lv.1 感覚スピードクイズ",
    badge: "全範囲・選択式",
    desc: "スキマ時間でサクサク解けるLv.1クイズを全ステージから出題。判断スピードを上げます。",
    filter: function (q) { return q.level === 1; }
  },
  {
    id: "dojo-calc",
    title: "計算特訓：原価・財務・CVP数値道場",
    badge: "数値入力のみ",
    desc: "総合原価計算・シュラッター図・高低点法・連結残高など、計算力を鍛える数値問題のみ出題。",
    filter: function (q) { return q.type === "number"; }
  },
  {
    id: "dojo-all",
    title: "全範囲ミックス：実戦ランダム総合道場",
    badge: "全ステージ Lv.2",
    desc: "商業簿記・工業簿記・連結すべてのLv.2実践問題をシャッフルして実戦演習します。",
    filter: function (q) { return q.level === 2; }
  }
];

window.BokiApp.mockExams = [
  /* ===================== 第1回（王道バランス編） ===================== */
  {
    id: "mock-cbt-01",
    title: "第1回 CBT本番模試（王道バランス編）",
    themeBadge: "標準・王道",
    summary: "頻出仕訳5題・株主資本等変動計算書・連結1年目・総合/標準原価・CVP分析のバランス型フル模試。",
    durationSeconds: 90 * 60,
    totalPoints: 100,
    passingScore: 70,
    sections: [
      {
        id: "sec1",
        tabLabel: "第1問（20点）",
        title: "第1問：商業簿記 仕訳問題（各4点 × 5問 ＝ 20点）",
        intro: "次の各取引について、もっとも適切な仕訳を勘定科目プルダウン選択と金額入力で答えなさい。",
        items: [
          {
            id: "m1-1", points: 4, type: "journal", prerequisiteLessons: ["3-1"],
            question: "（1）決算にあたり銀行勘定調整表を作成したところ、得意先から売掛金 150,000円 が当座預金口座に振り込まれていたが、会社に連絡未通知で未記帳であることが判明した。修正仕訳を答えなさい。",
            accountChoices: ["当座預金", "現金", "売掛金", "買掛金", "未払金", "受取手形"],
            maxRows: 1,
            debit: [{ account: "当座預金", amount: 150000 }],
            credit: [{ account: "売掛金", amount: 150000 }],
            explanation: "連絡未通知の振込入金は会社側がまだ知らなかった取引のため、当座預金増加・売掛金減少の仕訳を追加します。"
          },
          {
            id: "m1-2", points: 4, type: "journal", prerequisiteLessons: ["3-4"],
            question: "（2）前期首に取得した備品（取得原価 1,000,000円、耐用年数5年、200%定率法・償却率0.4、期首減価償却累計額 400,000円、間接法）について、2年目の決算整理仕訳を答えなさい。",
            accountChoices: ["減価償却費", "減価償却累計額", "備品", "修繕費", "固定資産売却損"],
            maxRows: 1,
            debit: [{ account: "減価償却費", amount: 240000 }],
            credit: [{ account: "減価償却累計額", amount: 240000 }],
            explanation: "期首帳簿価額 600,000円（1,000,000 − 400,000）× 償却率 0.4 ＝ 240,000円。"
          },
          {
            id: "m1-3", points: 4, type: "journal", prerequisiteLessons: ["3-8"],
            question: "（3）売買目的で社債を 196,000円 で購入し、前回の利払日翌日からの端数利息 2,000円 と合わせて当座預金口座から支払った。",
            accountChoices: ["売買目的有価証券", "有価証券利息", "当座預金", "現金", "支払利息", "受取利息"],
            maxRows: 2,
            debit: [
              { account: "売買目的有価証券", amount: 196000 },
              { account: "有価証券利息", amount: 2000 }
            ],
            credit: [{ account: "当座預金", amount: 198000 }],
            explanation: "端数利息は取得原価に含めず、借方に「有価証券利息」で計上します。"
          },
          {
            id: "m1-4", points: 4, type: "journal", prerequisiteLessons: ["3-9"],
            question: "（4）決算日において未回収の米ドル建売掛金 2,000ドル（発生時レート 1ドル＝140円）がある。決算日レートが 1ドル＝150円 のときの換算替え仕訳を答えなさい。",
            accountChoices: ["売掛金", "為替差損益", "買掛金", "当座預金", "売上"],
            maxRows: 1,
            debit: [{ account: "売掛金", amount: 20000 }],
            credit: [{ account: "為替差損益", amount: 20000 }],
            explanation: "円安により 2,000ドル × (150 − 140) ＝ 20,000円 の為替差益が発生します。"
          },
          {
            id: "m1-5", points: 4, type: "journal", prerequisiteLessons: ["4-5"],
            question: "（5）決算日に「その他有価証券」の時価が取得原価より 100,000円 値上がりした（法定実効税率30%・税効果会計適用）。決算整理仕訳を答えなさい。",
            accountChoices: ["その他有価証券", "繰延税金負債", "その他有価証券評価差額金", "繰延税金資産", "法人税等調整額", "有価証券評価益"],
            maxRows: 2,
            debit: [{ account: "その他有価証券", amount: 100000 }],
            credit: [
              { account: "繰延税金負債", amount: 30000 },
              { account: "その他有価証券評価差額金", amount: 70000 }
            ],
            explanation: "評価益100,000円のうち30%（30,000円）を繰延税金負債、70%（70,000円）を純資産のその他有価証券評価差額金へ計上します。"
          }
        ]
      },
      {
        id: "sec2",
        tabLabel: "第2問（20点）",
        title: "第2問：株主資本等変動計算書（各4点 × 5箇所 ＝ 20点）",
        intro: "次の資料から、株主資本等変動計算書の空欄に入る金額を答えなさい（マイナス記号不要・正の金額で入力）。",
        referenceHtml: `
          <table class="exam-data-table">
            <thead>
              <tr>
                <th>項目</th>
                <th class="num">資本金</th>
                <th class="num">利益準備金</th>
                <th class="num">繰越利益剰余金</th>
                <th class="num">自己株式</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>当期首残高</td>
                <td class="num">1,000,000</td>
                <td class="num">100,000</td>
                <td class="num">400,000</td>
                <td class="num">0</td>
              </tr>
              <tr>
                <td>剰余金の配当（現金配当100,000・法定準備金積立）</td>
                <td class="num">―</td>
                <td class="num">+10,000</td>
                <td class="num">△110,000</td>
                <td class="num">―</td>
              </tr>
              <tr>
                <td>当期純利益</td>
                <td class="num">―</td>
                <td class="num">―</td>
                <td class="num"><strong>[ A ]</strong></td>
                <td class="num">―</td>
              </tr>
              <tr>
                <td>自己株式の取得</td>
                <td class="num">―</td>
                <td class="num">―</td>
                <td class="num">―</td>
                <td class="num">△80,000</td>
              </tr>
              <tr>
                <td><strong>当期末残高</strong></td>
                <td class="num">1,000,000</td>
                <td class="num"><strong>[ B ]</strong></td>
                <td class="num"><strong>[ C ]</strong></td>
                <td class="num"><strong>△[ D ]</strong></td>
              </tr>
            </tbody>
          </table>
          <p class="muted-text">※ 当期純利益は 250,000円 である。なお、資本準備金はゼロ、資本金の1/4の上限（250,000円）には達していない。<strong>[ E ]</strong> ＝ 当期末の「株主資本合計」を求めなさい。</p>
        `,
        items: [
          {
            id: "m2-1", points: 4, type: "number", prerequisiteLessons: ["4-4"],
            question: "株主資本等変動計算書の空欄 [A]〜[E] に当てはまる金額を答えなさい。",
            fields: [
              { label: "[A] 当期純利益", answer: 250000, unit: "円" },
              { label: "[B] 利益準備金 当期末残高", answer: 110000, unit: "円" },
              { label: "[C] 繰越利益剰余金 当期末残高", answer: 540000, unit: "円" },
              { label: "[D] 自己株式 当期末残高（正の数）", answer: 80000, unit: "円" },
              { label: "[E] 当期末 株主資本合計", answer: 1570000, unit: "円" }
            ],
            explanation: "利益準備金＝100,000＋10,000＝110,000円。繰越利益剰余金＝400,000−110,000＋250,000＝540,000円。株主資本合計＝1,000,000＋110,000＋540,000−80,000＝1,570,000円。"
          }
        ]
      },
      {
        id: "sec3",
        tabLabel: "第3問（20点）",
        title: "第3問：連結財務諸表 主要項目の算定（各4点 × 5箇所 ＝ 20点）",
        intro: "次の連結資料をもとに、X1年度（支配獲得1年目）末の連結財務諸表に載る各金額を求めなさい。",
        referenceHtml: `
          <table class="exam-data-table">
            <tbody>
              <tr><th>支配獲得日</th><td>X1年4月1日（親会社P社が子会社S社の発行済株式の <strong>80%</strong> を <strong>1,160,000円</strong> で取得）</td></tr>
              <tr><th>獲得日のS社純資産</th><td>資本金 1,000,000円、利益剰余金 200,000円（合計 1,200,000円、評価差額なし）</td></tr>
              <tr><th>のれんの償却</th><td>10年間・定額法（残存価額ゼロ、当期から償却開始）</td></tr>
              <tr><th>X1年度の損益・配当</th><td>P社売上高 2,000,000円、S社売上高 1,000,000円（うちP→S内部売上高 300,000円）<br/>S社当期純利益 150,000円、S社剰余金配当 50,000円</td></tr>
            </tbody>
          </table>
        `,
        items: [
          {
            id: "m3-1", points: 4, type: "number", prerequisiteLessons: ["5-1", "5-2", "5-4", "5-6"],
            question: "以下の連結会計の主要金額5つを求めなさい。",
            fields: [
              { label: "① 支配獲得日の「のれん」当初計上額", answer: 200000, unit: "円" },
              { label: "② X1年度末の「のれん」連結B/S残高", answer: 180000, unit: "円" },
              { label: "③ 連結P/L「売上高」", answer: 2700000, unit: "円" },
              { label: "④ 非支配株主に帰属する当期純利益", answer: 30000, unit: "円" },
              { label: "⑤ 非支配株主持分（X1年度末B/S残高）", answer: 260000, unit: "円" }
            ],
            explanation: "①のれん＝1,160,000−(1,200,000×80%)＝200,000円。②当期末のれん＝200,000−20,000＝180,000円。③連結売上高＝2,000,000＋1,000,000−300,000＝2,700,000円。④非支配利益＝150,000×20%＝30,000円。⑤非支配持分期末＝240,000＋30,000−10,000＝260,000円。"
          }
        ]
      },
      {
        id: "sec4",
        tabLabel: "第4問（28点）",
        title: "第4問：工業簿記 仕訳（12点）＆ 総合・標準原価計算（16点）",
        intro: "（1）〜（3）は仕訳、（4）は総合原価計算・標準原価計算の数値を答えなさい。",
        items: [
          {
            id: "m4-1", points: 4, type: "journal", prerequisiteLessons: ["2-2"],
            question: "（1）当月、直接材料 400,000円 と間接材料 60,000円 を工場で消費した。",
            accountChoices: ["仕掛品", "製造間接費", "材料", "製品", "売上原価"],
            maxRows: 2,
            debit: [
              { account: "仕掛品", amount: 400000 },
              { account: "製造間接費", amount: 60000 }
            ],
            credit: [{ account: "材料", amount: 460000 }],
            explanation: "直接分は仕掛品、間接分は製造間接費へ振り替えます。"
          },
          {
            id: "m4-2", points: 4, type: "journal", prerequisiteLessons: ["2-4"],
            question: "（2）製造間接費の予定配賦額は 500,000円、実際発生額は 530,000円 であった。差異を振り替える仕訳を答えなさい。",
            accountChoices: ["製造間接費配賦差異", "製造間接費", "仕掛品", "製品", "売上原価"],
            maxRows: 1,
            debit: [{ account: "製造間接費配賦差異", amount: 30000 }],
            credit: [{ account: "製造間接費", amount: 30000 }],
            explanation: "実際が予定より30,000円多いため不利差異（借方）となります。"
          },
          {
            id: "m4-3", points: 4, type: "journal", prerequisiteLessons: ["2-2"],
            question: "（3）当月に製造原価 600,000円 の製品が完成し、製品倉庫へ引き渡した。",
            accountChoices: ["製品", "仕掛品", "売上原価", "材料", "製造間接費"],
            maxRows: 1,
            debit: [{ account: "製品", amount: 600000 }],
            credit: [{ account: "仕掛品", amount: 600000 }],
            explanation: "完成した金額を仕掛品（貸方）から製品（借方）へ振り替えます。"
          },
          {
            id: "m4-4", points: 4, type: "number", prerequisiteLessons: ["2-5", "2-7"],
            question: "（4）以下の計算結果4つを求めなさい。\n【総合原価計算・直接材料費（平均法）】月初仕掛品100個（100,000円）、当月投入400個（450,000円）、完成品400個、月末仕掛品100個。\n【標準原価計算・直接材料費】標準単価200円/kg、標準消費量500kg、実際単価210円/kg、実際消費量520kg（不利差異はマイナスで入力）。",
            fields: [
              { label: "総合原価：月末仕掛品原価", answer: 110000, unit: "円" },
              { label: "総合原価：完成品原価", answer: 440000, unit: "円" },
              { label: "標準原価：価格差異（不利は−）", answer: -5200, unit: "円" },
              { label: "標準原価：数量差異（不利は−）", answer: -4000, unit: "円" }
            ],
            explanation: "平均単価＝(100,000＋450,000)÷500＝1,100円。月末＝110,000円、完成品＝440,000円。価格差異＝(200−210)×520＝−5,200円。数量差異＝(500−520)×200＝−4,000円。"
          }
        ]
      },
      {
        id: "sec5",
        tabLabel: "第5問（12点）",
        title: "第5問：直接原価計算とCVP分析（各3点 × 4箇所 ＝ 12点）",
        intro: "当期の損益データ（売上高 2,000,000円、変動費 1,200,000円、固定費 480,000円）をもとに、以下の4項目を求めなさい。",
        items: [
          {
            id: "m5-1", points: 3, type: "number", prerequisiteLessons: ["2-8"],
            question: "CVP分析の4つの指標を計算しなさい。",
            fields: [
              { label: "① 貢献利益率", answer: 40, unit: "%" },
              { label: "② 損益分岐点売上高", answer: 1200000, unit: "円" },
              { label: "③ 目標営業利益200,000円 達成売上高", answer: 1700000, unit: "円" },
              { label: "④ 安全余裕率", answer: 40, unit: "%" }
            ],
            explanation: "貢献利益＝2,000,000−1,200,000＝800,000円 → 貢献利益率40%。損益分岐点＝480,000÷0.4＝1,200,000円。目標売上高＝(480,000＋200,000)÷0.4＝1,700,000円。安全余裕率＝(2,000,000−1,200,000)÷2,000,000＝40%。"
          }
        ]
      }
    ]
  },

  /* ===================== 第2回（個別決算＆部門別・高低点法編） ===================== */
  {
    id: "mock-cbt-02",
    title: "第2回 CBT本番模試（個別決算＆部門別・高低点法編）",
    themeBadge: "個別・部門別",
    summary: "圧縮記帳・リース利子抜き・固定資産総合計算・P/L決算整理・直接配賦法・高低点法CVPを網羅。",
    durationSeconds: 90 * 60,
    totalPoints: 100,
    passingScore: 70,
    sections: [
      {
        id: "sec1",
        tabLabel: "第1問（20点）",
        title: "第1問：商業簿記 仕訳問題（各4点 × 5問 ＝ 20点）",
        intro: "次の各取引について、もっとも適切な仕訳を答えなさい。",
        items: [
          {
            id: "m2-1-1", points: 4, type: "journal", prerequisiteLessons: ["3-1"],
            question: "（1）買掛金支払のために小切手 120,000円 を振り出し記帳したが、決算日時点でまだ取引先に渡さず手元に保管していた（未渡小切手）。修正仕訳を答えなさい。",
            accountChoices: ["当座預金", "買掛金", "売掛金", "現金", "未払金"],
            maxRows: 1,
            debit: [{ account: "当座預金", amount: 120000 }],
            credit: [{ account: "買掛金", amount: 120000 }],
            explanation: "未渡小切手は相手に渡していないため、振出時の仕訳を取り消します。"
          },
          {
            id: "m2-1-2", points: 4, type: "journal", prerequisiteLessons: ["3-3"],
            question: "（2）商品 200,000円 をクレジットカード決済で販売した。信販会社への手数料（5%）は販売時に費用計上する。",
            accountChoices: ["クレジット売掛金", "支払手数料", "売上", "売掛金", "当座預金"],
            maxRows: 2,
            debit: [
              { account: "クレジット売掛金", amount: 190000 },
              { account: "支払手数料", amount: 10000 }
            ],
            credit: [{ account: "売上", amount: 200000 }],
            explanation: "手数料 200,000×5%＝10,000円 を販売時に計上します。"
          },
          {
            id: "m2-1-3", points: 4, type: "journal", prerequisiteLessons: ["3-5"],
            question: "（3）国庫補助金 400,000円 を受け取って購入した機械について、直接減額方式による圧縮記帳の仕訳のみを答えなさい。",
            accountChoices: ["固定資産圧縮損", "機械", "減価償却累計額", "減価償却費", "当座預金"],
            maxRows: 1,
            debit: [{ account: "固定資産圧縮損", amount: 400000 }],
            credit: [{ account: "機械", amount: 400000 }],
            explanation: "直接減額方式は「固定資産圧縮損 / 機械」で帳簿価額を引き下げます。"
          },
          {
            id: "m2-1-4", points: 4, type: "journal", prerequisiteLessons: ["3-7"],
            question: "（4）ファイナンス・リース（利子抜き法）の第1回リース料 100,000円（うち利息相当額 12,000円）を当座預金から支払った。",
            accountChoices: ["リース債務", "支払利息", "当座預金", "リース資産", "支払リース料"],
            maxRows: 2,
            debit: [
              { account: "リース債務", amount: 88000 },
              { account: "支払利息", amount: 12000 }
            ],
            credit: [{ account: "当座預金", amount: 100000 }],
            explanation: "利子抜き法では元本返済（リース債務）と利息（支払利息）に分けます。"
          },
          {
            id: "m2-1-5", points: 4, type: "journal", prerequisiteLessons: ["3-9"],
            question: "（5）決算日において未払の米ドル建買掛金 2,000ドル（発生時1ドル＝140円）がある。決算日レート1ドル＝148円の換算替え仕訳を答えなさい。",
            accountChoices: ["為替差損益", "買掛金", "売掛金", "当座預金", "仕入"],
            maxRows: 1,
            debit: [{ account: "為替差損益", amount: 16000 }],
            credit: [{ account: "買掛金", amount: 16000 }],
            explanation: "買掛金は円安で支払額が増えるため、為替差損（借方）16,000円となります。"
          }
        ]
      },
      {
        id: "sec2",
        tabLabel: "第2問（20点）",
        title: "第2問：有形固定資産の減価償却総合計算（各4点 × 5箇所 ＝ 20点）",
        intro: "次の4つの有形固定資産の当期減価償却費および合計額を求めなさい（すべて残存価額ゼロ・間接法）。",
        referenceHtml: `
          <table class="exam-data-table">
            <thead><tr><th>資産</th><th class="num">取得原価</th><th>償却方法・条件</th></tr></thead>
            <tbody>
              <tr><td>建物</td><td class="num">4,000,000円</td><td>定額法・耐用年数20年（期首保有）</td></tr>
              <tr><td>備品</td><td class="num">1,000,000円</td><td>200%定率法・耐用年数5年（償却率0.4・期首累計額400,000円）</td></tr>
              <tr><td>車両</td><td class="num">1,000,000円</td><td>生産高比例法・総走行100,000km・当期走行16,000km</td></tr>
              <tr><td>機械</td><td class="num">600,000円</td><td>定額法・耐用年数5年・決算日より<strong>6か月前</strong>に新規取得</td></tr>
            </tbody>
          </table>
        `,
        items: [
          {
            id: "m2-2-1", points: 4, type: "number", prerequisiteLessons: ["3-4"],
            question: "各資産の当期減価償却費と合計額を入力しなさい。",
            fields: [
              { label: "① 建物", answer: 200000, unit: "円" },
              { label: "② 備品", answer: 240000, unit: "円" },
              { label: "③ 車両", answer: 160000, unit: "円" },
              { label: "④ 機械（月割6か月）", answer: 60000, unit: "円" },
              { label: "⑤ 当期減価償却費 合計", answer: 660000, unit: "円" }
            ],
            explanation: "建物＝4,000,000÷20＝200,000円。備品＝(1,000,000−400,000)×0.4＝240,000円。車両＝1,000,000×16,000÷100,000＝160,000円。機械＝(600,000÷5)×6/12＝60,000円。合計＝660,000円。"
          }
        ]
      },
      {
        id: "sec3",
        tabLabel: "第3問（20点）",
        title: "第3問：個別損益計算書の決算整理算定（各4点 × 5箇所 ＝ 20点）",
        intro: "次の決算整理前データと資料から、損益計算書に計上する各金額を求めなさい（棚卸減耗損・商品評価損はともに売上原価に含める）。",
        referenceHtml: `
          <table class="exam-data-table">
            <tbody>
              <tr><th>売上高</th><td>3,000,000円</td></tr>
              <tr><th>商品データ</th><td>期首商品 200,000円 ／ 当期仕入 1,800,000円<br/>期末帳簿棚卸 300個（@1,000円）／ 実地棚卸 280個 ／ 正味売却価額 @900円</td></tr>
              <tr><th>売掛金・貸倒引当金</th><td>売掛金期末残高 1,500,000円（2%差額補充法）、整理前貸倒引当金残高 12,000円</td></tr>
              <tr><th>その他販管費</th><td>482,000円（貸倒引当金繰入額を除く）</td></tr>
            </tbody>
          </table>
        `,
        items: [
          {
            id: "m2-3-1", points: 4, type: "number", prerequisiteLessons: ["4-1", "4-2", "4-7"],
            question: "決算整理後の各金額5つを求めなさい。",
            fields: [
              { label: "① 棚卸減耗損", answer: 20000, unit: "円" },
              { label: "② 商品評価損", answer: 28000, unit: "円" },
              { label: "③ 最終売上原価（減耗・評価損込み）", answer: 1748000, unit: "円" },
              { label: "④ 貸倒引当金繰入額", answer: 18000, unit: "円" },
              { label: "⑤ 営業利益", answer: 752000, unit: "円" }
            ],
            explanation: "減耗損＝20個×@1,000＝20,000円。評価損＝280個×@100＝28,000円。最終売上原価＝(200,000＋1,800,000−300,000)＋20,000＋28,000＝1,748,000円。貸倒繰入＝(1,500,000×2%)−12,000＝18,000円。営業利益＝3,000,000−1,748,000−(482,000＋18,000)＝752,000円。"
          }
        ]
      },
      {
        id: "sec4",
        tabLabel: "第4問（28点）",
        title: "第4問：工業簿記 仕訳（12点）＆ 部門別・総合原価計算（16点）",
        intro: "（1）〜（3）は仕訳、（4）は直接配賦法と先入先出法加工費の計算結果を答えなさい。",
        items: [
          {
            id: "m2-4-1", points: 4, type: "journal", prerequisiteLessons: ["2-3"],
            question: "（1）材料 300,000円 を掛けで購入し、引取運賃 15,000円 を現金で支払った。",
            accountChoices: ["材料", "買掛金", "現金", "支払運賃", "製造間接費"],
            maxRows: 2,
            debit: [{ account: "材料", amount: 315000 }],
            credit: [
              { account: "買掛金", amount: 300000 },
              { account: "現金", amount: 15000 }
            ],
            explanation: "引取運賃などの付随費用は材料の取得原価に含めます。"
          },
          {
            id: "m2-4-2", points: 4, type: "journal", prerequisiteLessons: ["2-2", "2-3"],
            question: "（2）直接工賃金消費額 300,000円 のうち、直接作業分が 260,000円、間接作業分が 40,000円 であった。",
            accountChoices: ["仕掛品", "製造間接費", "賃金", "材料", "製品"],
            maxRows: 2,
            debit: [
              { account: "仕掛品", amount: 260000 },
              { account: "製造間接費", amount: 40000 }
            ],
            credit: [{ account: "賃金", amount: 300000 }],
            explanation: "直接作業分は仕掛品、間接作業分は製造間接費へ振り替えます。"
          },
          {
            id: "m2-4-3", points: 4, type: "journal", prerequisiteLessons: ["2-8"],
            question: "（3）本社工場会計：工場で製品 400,000円 が完成し直ちに本社へ送付した（工場に製品勘定なし）。工場側の仕訳を答えなさい。",
            accountChoices: ["本社", "仕掛品", "工場", "製品", "売上原価"],
            maxRows: 1,
            debit: [{ account: "本社", amount: 400000 }],
            credit: [{ account: "仕掛品", amount: 400000 }],
            explanation: "工場側からは相手勘定「本社」を使って振り替えます。"
          },
          {
            id: "m2-4-4", points: 4, type: "number", prerequisiteLessons: ["2-4", "2-5"],
            question: "（4）以下の計算結果4つを求めなさい。\n【部門別（直接配賦法）】修繕部門費 200,000円（修繕回数：切削60回、組立40回、動力20回）。\n【総合原価・加工費（先入先出法）】月初100個・進捗50%（20,000円）、完成品400個、月末100個・進捗40%、当月投入加工費 195,000円。",
            fields: [
              { label: "切削部門への配賦額", answer: 120000, unit: "円" },
              { label: "組立部門への配賦額", answer: 80000, unit: "円" },
              { label: "加工費：月末仕掛品原価", answer: 20000, unit: "円" },
              { label: "加工費：完成品原価", answer: 195000, unit: "円" }
            ],
            explanation: "直接配賦法は分母＝60＋40＝100回（動力無視）。切削120,000円・組立80,000円。加工費当月投入換算量＝400＋40−50＝390個 → 単価500円。月末＝40×500＝20,000円。完成品＝(20,000＋195,000)−20,000＝195,000円。"
          }
        ]
      },
      {
        id: "sec5",
        tabLabel: "第5問（12点）",
        title: "第5問：高低点法とCVP分析（各3点 × 4箇所 ＝ 12点）",
        intro: "高低点法データ（最小1,000個・原価900,000円／最大1,500個・原価1,200,000円）および販売単価1,000円/個から、以下の4項目を求めなさい。",
        items: [
          {
            id: "m2-5-1", points: 3, type: "number", prerequisiteLessons: ["2-8"],
            question: "高低点法とCVP分析の指標4つを計算しなさい。",
            fields: [
              { label: "① 1個あたり変動費率", answer: 600, unit: "円" },
              { label: "② 月間固定費", answer: 300000, unit: "円" },
              { label: "③ 損益分岐点売上高", answer: 750000, unit: "円" },
              { label: "④ 目標利益100,000円 達成売上高", answer: 1000000, unit: "円" }
            ],
            explanation: "変動費率＝300,000÷500＝600円/個。固定費＝1,200,000−(600×1,500)＝300,000円（または900,000−600×1,000＝300,000円）。貢献利益率＝(1,000−600)÷1,000＝0.4。損益分岐点＝300,000÷0.4＝750,000円。目標売上＝400,000÷0.4＝1,000,000円。"
          }
        ]
      }
    ]
  },

  /* ===================== 第3回（連結2年目＆シュラッター図・直接vs全部編） ===================== */
  {
    id: "mock-cbt-03",
    title: "第3回 CBT本番模試（連結2年目＆シュラッター図・直接vs全部編）",
    themeBadge: "応用・仕上げ",
    summary: "収益認識・不渡手形・有価証券と税効果・連結2年目アップストリーム・シュラッター図・直接vs全部原価の仕上げ模試。",
    durationSeconds: 90 * 60,
    totalPoints: 100,
    passingScore: 70,
    sections: [
      {
        id: "sec1",
        tabLabel: "第1問（20点）",
        title: "第1問：商業簿記 仕訳問題（各4点 × 5問 ＝ 20点）",
        intro: "次の各取引について、もっとも適切な仕訳を答えなさい。",
        items: [
          {
            id: "m3-1-1", points: 4, type: "journal", prerequisiteLessons: ["3-2"],
            question: "（1）商品 300,000円 を販売し引き渡した。受け取り済みの手付金 80,000円（契約負債）を相殺し、残額は掛けとした。",
            accountChoices: ["契約負債", "売掛金", "売上", "当座預金", "買掛金"],
            maxRows: 2,
            debit: [
              { account: "契約負債", amount: 80000 },
              { account: "売掛金", amount: 220000 }
            ],
            credit: [{ account: "売上", amount: 300000 }],
            explanation: "引渡完了時に契約負債を取り崩し、残額を売掛金として計上します。"
          },
          {
            id: "m3-1-2", points: 4, type: "journal", prerequisiteLessons: ["3-3"],
            question: "（2）所有する受取手形 200,000円 が不渡りとなり、償還請求費用 3,000円 を現金で支払った。",
            accountChoices: ["不渡手形", "受取手形", "現金", "貸倒損失", "支払手数料"],
            maxRows: 2,
            debit: [{ account: "不渡手形", amount: 203000 }],
            credit: [
              { account: "受取手形", amount: 200000 },
              { account: "現金", amount: 3000 }
            ],
            explanation: "償還請求費用は不渡手形の金額に含めます。"
          },
          {
            id: "m3-1-3", points: 4, type: "journal", prerequisiteLessons: ["3-6"],
            question: "（3）期首に取得した自社利用ソフトウェア 600,000円（耐用年数5年・残存価額ゼロ・直接法）の決算整理仕訳を答えなさい。",
            accountChoices: ["ソフトウェア償却", "ソフトウェア", "減価償却費", "減価償却累計額", "研究開発費"],
            maxRows: 1,
            debit: [{ account: "ソフトウェア償却", amount: 120000 }],
            credit: [{ account: "ソフトウェア", amount: 120000 }],
            explanation: "600,000 ÷ 5年 ＝ 120,000円 を直接法で償却します。"
          },
          {
            id: "m3-1-4", points: 4, type: "journal", prerequisiteLessons: ["4-4"],
            question: "（4）資本金1,000,000円（資本準備金200,000円・利益準備金35,000円）。繰越利益剰余金から配当 200,000円 と法定額の利益準備金積立を決議した。",
            accountChoices: ["繰越利益剰余金", "未払配当金", "利益準備金", "資本準備金"],
            maxRows: 2,
            debit: [{ account: "繰越利益剰余金", amount: 215000 }],
            credit: [
              { account: "未払配当金", amount: 200000 },
              { account: "利益準備金", amount: 15000 }
            ],
            explanation: "上限250,000円−(200,000＋35,000)＝15,000円 が配当の1/10（20,000円）より小さいため15,000円を積み立てます。"
          },
          {
            id: "m3-1-5", points: 4, type: "journal", prerequisiteLessons: ["4-6"],
            question: "（5）本店から支店へ商品 250,000円 を送付したが支店に未達であった。支店側の未達事項整理仕訳を答えなさい。",
            accountChoices: ["本店より仕入", "本店", "支店", "支店へ売上", "仕入"],
            maxRows: 1,
            debit: [{ account: "本店より仕入", amount: 250000 }],
            credit: [{ account: "本店", amount: 250000 }],
            explanation: "未達商品を受け取った側（支店）に「本店より仕入 / 本店」を追加します。"
          }
        ]
      },
      {
        id: "sec2",
        tabLabel: "第2問（20点）",
        title: "第2問：有価証券の評価と税効果会計（各4点 × 5箇所 ＝ 20点）",
        intro: "次の有価証券データ（すべて期首保有・法定実効税率30%）から、決算整理後の各金額を求めなさい。",
        referenceHtml: `
          <table class="exam-data-table">
            <thead><tr><th>区分</th><th>条件</th></tr></thead>
            <tbody>
              <tr><td>売買目的有価証券</td><td>帳簿価額 500,000円 → 決算時時価 580,000円</td></tr>
              <tr><td>満期保有目的債券</td><td>額面 1,000,000円、取得原価 920,000円（残存4年、定額法で償却原価法適用）</td></tr>
              <tr><td>その他有価証券</td><td>取得原価 400,000円 → 決算時時価 500,000円（全部純資産直入法・税効果適用）</td></tr>
            </tbody>
          </table>
        `,
        items: [
          {
            id: "m3-2-1", points: 4, type: "number", prerequisiteLessons: ["3-8", "4-5"],
            question: "有価証券と税効果の各金額5つを求めなさい。",
            fields: [
              { label: "① 有価証券評価益（売買目的）", answer: 80000, unit: "円" },
              { label: "② 有価証券利息（償却原価法・1年分）", answer: 20000, unit: "円" },
              { label: "③ その他有価証券 B/S計上額", answer: 500000, unit: "円" },
              { label: "④ 繰延税金負債（その他有価証券分）", answer: 30000, unit: "円" },
              { label: "⑤ その他有価証券評価差額金", answer: 70000, unit: "円" }
            ],
            explanation: "①580,000−500,000＝80,000円。②(1,000,000−920,000)÷4＝20,000円。③時価500,000円。④評価差額100,000×30%＝30,000円。⑤100,000×70%＝70,000円。"
          }
        ]
      },
      {
        id: "sec3",
        tabLabel: "第3問（20点）",
        title: "第3問：連結財務諸表 2年目応用（各4点 × 5箇所 ＝ 20点）",
        intro: "次の連結資料（2年目・アップストリーム未実現利益あり）をもとに、連結B/S・P/Lの各金額を求めなさい。",
        referenceHtml: `
          <table class="exam-data-table">
            <tbody>
              <tr><th>支配獲得日（X1年4月1日）</th><td>P社がS社（純資産1,000,000円）の<strong>80%</strong>を<strong>1,000,000円</strong>で取得。のれんは10年定額償却。</td></tr>
              <tr><th>X2年度（2年目）売上・原価</th><td>P社売上 2,500,000円、S社売上 1,200,000円（うちS→P内部売上 400,000円）<br/>P社売上原価 1,500,000円、S社売上原価 800,000円</td></tr>
              <tr><th>期末商品・未実現利益</th><td>P社期末商品 350,000円、S社期末商品 200,000円<br/>P社期末商品にS→P（アップストリーム）未実現利益 <strong>50,000円</strong>（期首未実現ゼロ）</td></tr>
              <tr><th>X2年度末S社純資産</th><td>1,350,000円（非支配比率20%）</td></tr>
            </tbody>
          </table>
        `,
        items: [
          {
            id: "m3-3-1", points: 4, type: "number", prerequisiteLessons: ["5-3", "5-4", "5-5", "5-6"],
            question: "X2年度末（2年目）の連結財務諸表の金額5つを求めなさい。",
            fields: [
              { label: "① 2年目末「のれん」連結B/S残高", answer: 160000, unit: "円" },
              { label: "② 連結P/L「売上高」", answer: 3300000, unit: "円" },
              { label: "③ 連結P/L「売上原価」", answer: 1950000, unit: "円" },
              { label: "④ 連結B/S「商品」", answer: 500000, unit: "円" },
              { label: "⑤ 2年目末「非支配株主持分」", answer: 260000, unit: "円" }
            ],
            explanation: "①のれん当初200,000−20,000×2年＝160,000円。②売上＝2,500,000＋1,200,000−400,000＝3,300,000円。③原価＝1,500,000＋800,000−400,000＋50,000＝1,950,000円。④商品＝350,000＋200,000−50,000＝500,000円。⑤非支配持分＝(1,350,000−50,000)×20%＝260,000円。"
          }
        ]
      },
      {
        id: "sec4",
        tabLabel: "第4問（28点）",
        title: "第4問：工業簿記 仕訳（12点）＆ シュラッター図差異分析（16点）",
        intro: "（1）〜（3）は仕訳、（4）はシュラッター図による製造間接費差異分析の数値を答えなさい（不利差異はマイナス入力）。",
        items: [
          {
            id: "m3-4-1", points: 4, type: "journal", prerequisiteLessons: ["2-3"],
            question: "（1）予定価格消費による材料消費価格差異が 18,000円（不利差異）発生した。振替仕訳を答えなさい。",
            accountChoices: ["材料消費価格差異", "材料", "仕掛品", "製造間接費", "売上原価"],
            maxRows: 1,
            debit: [{ account: "材料消費価格差異", amount: 18000 }],
            credit: [{ account: "材料", amount: 18000 }],
            explanation: "不利差異は借方に「材料消費価格差異」を計上します。"
          },
          {
            id: "m3-4-2", points: 4, type: "journal", prerequisiteLessons: ["2-7"],
            question: "（2）標準原価計算（パーシャル・プラン）において、標準原価 500,000円 の製品が完成した。",
            accountChoices: ["製品", "仕掛品", "売上原価", "直接材料費差異", "材料"],
            maxRows: 1,
            debit: [{ account: "製品", amount: 500000 }],
            credit: [{ account: "仕掛品", amount: 500000 }],
            explanation: "完成品の振替は仕掛品の貸方（標準原価）から製品の借方へ移動します。"
          },
          {
            id: "m3-4-3", points: 4, type: "journal", prerequisiteLessons: ["2-2"],
            question: "（3）標準原価 420,000円 の製品が販売され、顧客へ引き渡された。売上原価への振替仕訳を答えなさい。",
            accountChoices: ["売上原価", "製品", "仕掛品", "売上", "売掛金"],
            maxRows: 1,
            debit: [{ account: "売上原価", amount: 420000 }],
            credit: [{ account: "製品", amount: 420000 }],
            explanation: "販売された製品原価を売上原価（費用）へ振り替えます。"
          },
          {
            id: "m3-4-4", points: 4, type: "number", prerequisiteLessons: ["2-7"],
            question: "（4）製造間接費（シュラッター図・3分法、能率差異は標準配賦率基準）：変動費率 200円/h、固定費予算 400,000円、基準操業度 1,000h（固定費率 400円/h・標準配賦率 600円/h）、標準作業時間 850h、実際作業時間 900h、実際発生額 610,000円。",
            fields: [
              { label: "① 予算許容額（実際時間時点）", answer: 580000, unit: "円" },
              { label: "② 予算差異（不利は−）", answer: -30000, unit: "円" },
              { label: "③ 能率差異（標準配賦率・不利は−）", answer: -30000, unit: "円" },
              { label: "④ 操業度差異（不利は−）", answer: -40000, unit: "円" }
            ],
            explanation: "①予算許容額＝200×900＋400,000＝580,000円。②予算差異＝580,000−610,000＝−30,000円。③能率差異＝(850−900)×600＝−30,000円。④操業度差異＝(900−1,000)×400＝−40,000円。"
          }
        ]
      },
      {
        id: "sec5",
        tabLabel: "第5問（12点）",
        title: "第5問：直接原価計算 vs 全部原価計算（各3点 × 4箇所 ＝ 12点）",
        intro: "当月データ（期首0個・生産1,000個・販売800個・期末200個、販売単価1,000円/個、変動製造原価400円/個、固定製造原価200,000円、固定販管費100,000円）をもとに各金額を求めなさい。",
        items: [
          {
            id: "m3-5-1", points: 3, type: "number", prerequisiteLessons: ["2-8"],
            question: "直接原価計算と全部原価計算の損益比較4項目を求めなさい。",
            fields: [
              { label: "① 直接原価計算：貢献利益", answer: 480000, unit: "円" },
              { label: "② 直接原価計算：営業利益", answer: 180000, unit: "円" },
              { label: "③ 期末製品の固定製造原価繰延額", answer: 40000, unit: "円" },
              { label: "④ 全部原価計算：営業利益", answer: 220000, unit: "円" }
            ],
            explanation: "①貢献利益＝800,000−(800×400)＝480,000円。②直接営業利益＝480,000−300,000＝180,000円。③期末繰延＝200,000×(200÷1,000)＝40,000円。④全部営業利益＝180,000＋40,000＝220,000円。"
          }
        ]
      }
    ]
  }
];

// 後方互換用
window.BokiApp.mockExam = window.BokiApp.mockExams[0];
