const CATEGORIES = [
  "Adaptation / Free Translation",
  "Hybrid / Partial Translation",
  "Literal Translation",
  "Transliteration"
];

const CATEGORY_COLORS = {
  "Adaptation / Free Translation": "#8b1e24",
  "Hybrid / Partial Translation": "#c58f00",
  "Literal Translation": "#246a73",
  "Transliteration": "#4a5568"
};

const DECADES = ["1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];

const I18N = {
  en: {
    siteTitle: "Hong Kong Western Film Title Translations",
    siteSubtitle: "A diachronic corpus explorer of 550 Western film titles localized in Hong Kong across 75 years",
    kpiTotal: "Total Corpus Entries (500 Archive + 50 Famous)",
    kpiAdapt: "Adaptation / Free Translation (388 Titles)",
    kpiHybrid: "Hybrid Title Surge (1950s vs. 2000s–2010s Peak)",
    kpiChecked: "Human-Verified Entries (Incl. All 50 Famous)",
    audienceHeading: "Explore by Perspective",
    tabPublic: "Film Fans & General Public",
    tabTranslator: "Translators & Researchers",
    tabOrigins: "Research Origins",
    tabMethod: "Methodological Reflection",
    codebookHeading: "Four-Category Translation Codebook",
    codebookHint: "Click any strategy card to filter the corpus below",
    vizHeading: "Interactive Corpus Visualizations",
    resetFilters: "Reset All Filters",
    chart1Title: "1. Strategy Evolution Across Decades (1950s–2020s)",
    chart1Desc: "Share of each translation strategy by decade. Click a decade bar to filter the explorer table.",
    modePct: "% Share",
    modeCnt: "Count",
    chart2Title: "2. Archive Sample (1–500) vs. Famous Classics (501–550)",
    chart2Desc: "Comparing strategy proportions between the 500-title baseline and 50 iconic releases.",
    chart3Title: "3. Hong Kong Title Length (Characters) Across Strategies",
    chart3Desc: "Distribution of HK title character counts by strategy (with slight horizontal jitter). Click any dot to inspect.",
    explorerHeading: "Bilingual Corpus Explorer",
    labelSearch: "Search English or HK Title",
    labelCategory: "Strategy",
    labelDecade: "Decade",
    labelSubset: "Subset / Verification",
    optAllStrategies: "All Strategies (550)",
    optAllDecades: "All Decades (1950s–2020s)",
    optAllSubsets: "All Entries (550)",
    optFamous: "Famous Examples (IDs 501–550)",
    optBaseline: "Archive Baseline (IDs 1–500)",
    optChecked: "Human Checked Only (61)",
    colYear: "Year",
    colSource: "Source Title (EN)",
    colTarget: "Hong Kong Title (繁中)",
    colStrategy: "Translation Strategy",
    colStatus: "Tags & Source",
    footerText: "2026R1 Translation Technology in the Age of AI · Primary data sampled from the Play It Again archive (playitagain.info) and human-audited for bilingual corpus research.",
    chartLoadError: "D3.js could not be loaded. Check the network connection and refresh the page.",
    corpusLoadError: "The corpus could not be loaded. Confirm that corpus.json and corpus-data.js are in this folder.",
    catNames: {
      "Adaptation / Free Translation": "Adaptation / Free Translation",
      "Hybrid / Partial Translation": "Hybrid / Partial Translation",
      "Literal Translation": "Literal Translation",
      "Transliteration": "Transliteration"
    },
    catDefs: {
      "Adaptation / Free Translation": "Reimagines the original title using Cantonese/Chinese idioms, genre hooks, or dramatic framing rather than word-for-word transfer.",
      "Hybrid / Partial Translation": "Retains original English words, acronyms, brand names, or alphanumeric codes paired with a Chinese hook.",
      "Literal Translation": "Direct word-for-word or close semantic rendering of the English title without adding a separate commercial hook.",
      "Transliteration": "Phonetic sound borrowing of proper names into Chinese characters, including euphonic choices like Jane Eyre → 簡愛."
    },
    catExamples: {
      "Adaptation / Free Translation": "e.g., Roman Holiday → 金枝玉葉 · Interstellar → 星際啟示錄",
      "Hybrid / Partial Translation": "e.g., Barbie → Barbie 芭比 · John Wick → 殺神 John Wick",
      "Literal Translation": "e.g., Rear Window → 後窗 · Cloud Atlas → 雲圖",
      "Transliteration": "e.g., Oppenheimer → 奧本海默 · Jane Eyre → 簡愛"
    },
    audienceCards: {
      public: [
        {
          kicker: "Mid-century idiom",
          title: "Poetic titles as emotional shorthand",
          body: "From the 1950s to the 1970s, 102 of 216 sampled Hong Kong titles use exactly four Han characters, often turning a plot into classical imagery or an idiom. Roman Holiday → 金枝玉葉 replaces the holiday with a phrase suggesting precious refinement, promising romance and status before the plot is known.",
          action: "See 1950s adaptations",
          filter: { category: "Adaptation / Free Translation", decade: "1950s" }
        },
        {
          kicker: "Commercial hook",
          title: "Genre and star power enter the title",
          body: "Later distributors increasingly advertise pace, violence, stardom, or a joke before viewers decode the plot. Hybrid titles grow from 8.2% of the sample in the 1980s to 37.7% in the 2000s; John Wick → 殺神 John Wick sells lethal stardom, while Free Guy, listed in this archive as GUY, becomes Guy 你是誰.",
          action: "See hybrid titles",
          filter: { category: "Hybrid / Partial Translation", decade: "ALL" }
        },
        {
          kicker: "Global branding",
          title: "The bilingual blockbuster",
          body: "Across 2000–2025, 62 of 183 entries combine retained English, names, or numbers with Chinese semantic material. Barbie → Barbie 芭比 keeps a globally recognizable brand while adding a familiar Chinese personal name for local audiences.",
          action: "See 2020s hybrids",
          filter: { category: "Hybrid / Partial Translation", decade: "2020s" }
        },
        {
          kicker: "Sound and sense",
          title: "Why phonetic titles rarely stand alone",
          body: "Only 10 of 550 entries are classified as pure Transliteration, while 94 Hybrid titles join sound or English script to a meaningful Chinese hook. The imbalance shows that sound is usually recruited into a larger promise about genre, identity, or entertainment value.",
          action: "See transliteration cases",
          filter: { category: "Transliteration", decade: "ALL" }
        }
      ],
      translator: [
        {
          kicker: "Four-strategy framework",
          title: "Operational boundaries, not impressions",
          body: "Adaptation / Free Translation is the largest category at 388 entries, followed by Hybrid / Partial Translation at 94, Literal Translation at 58, and Transliteration at 10. The coding question is whether the Hong Kong title preserves core meaning, borrows sound, reframes the source, or combines source form with an added Chinese explanation.",
          action: "Compare all strategies",
          filter: { category: "ALL", decade: "ALL", subset: "ALL" }
        },
        {
          kicker: "Coding boundaries",
          title: "Three decisions that define the edges",
          body: "Jane Eyre → 簡愛 is coded Transliteration because the name is primarily rendered through euphonic characters rather than translated semantically. The Lord of the Rings: The Fellowship of the Ring → 魔戒首部曲之魔戒現身 is Adaptation because the subtitle is commercially reframed, while Barbie → Barbie 芭比 is Hybrid because English branding and Chinese phonetic material remain together.",
          action: "Open the Lord of the Rings record",
          filter: { search: "Lord of the Rings", category: "ALL", decade: "ALL" }
        },
        {
          kicker: "Verification trail",
          title: "AI-assisted tagging with human audit",
          body: "Every one of the 550 entries carries a provisional strategy label, a direct Play It Again source_url, and a human_checked status. The audit currently covers 61 rows—50 baseline entries and 11 famous examples—so the subset filter can separate reviewed evidence from titles still awaiting final confirmation.",
          action: "Show human-checked entries",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        },
        {
          kicker: "Sample comparison",
          title: "Archive baseline versus famous classics",
          body: "The 500-entry baseline contains 362 adaptations, 84 hybrids, 49 literal titles, and 5 transliterations. Among the 50 famous examples, adaptations fall to 26 while literal and transliterated titles rise to 14, showing how a canon-weighted sample can shift the apparent balance of strategies.",
          action: "Compare famous examples",
          filter: { category: "ALL", decade: "ALL", subset: "FAMOUS" }
        }
      ],
      origins: [
        {
          kicker: "Research origins",
          title: "From viewing memory to a 75-year corpus",
          body: "The project began with a question about why the same Western film can sound lyrical, comic, threatening, or faintly foreign in different Hong Kong release eras. Comparing those viewing memories across distributors, genres, and decades revealed a recurring pattern of strategic naming rather than isolated translation choices.",
          action: "Explore the full corpus",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "Temporal scope",
          title: "Seventy-five years, 550 title pairs",
          body: "The final dataset spans 1950–2025 and combines a 500-entry archive baseline with 50 famous examples. It includes eight decades and all four coding categories, allowing early studio-era idioms to be compared directly with recent bilingual franchise titles.",
          action: "Start with the 1950s sample",
          filter: { category: "ALL", decade: "1950s", subset: "ALL", search: "" }
        },
        {
          kicker: "Course context",
          title: "Designed for Translation Technology in the Age of AI",
          body: "The corpus was developed for 2026R1 Translation Technology in the Age of AI as a practical test of how computational tools can support translation research. The interface therefore connects a traditional codebook to structured data, interactive charts, and an auditable verification workflow.",
          action: "Compare all 550 records",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "Analytical lens",
          title: "From memorable titles to measurable patterns",
          body: "The research question shifted from asking which Hong Kong title is cleverest to asking what recurring strategies produce those effects. That reframing made it possible to compare adaptation, transliteration, literal transfer, and mixed forms at corpus scale while still preserving individual title histories.",
          action: "Open the strategy explorer",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        }
      ],
      method: [
        {
          kicker: "Data collection and audit",
          title: "A 10% spot check revealed real errors",
          body: "Source records were collected from the Play It Again archive, then reviewed through a 10% human spot check. The audit examined 55 entries and found that 3 were wrong (3/55), showing why an archive extraction must be verified rather than treated as ground truth.",
          action: "Show human-checked entries",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        },
        {
          kicker: "Automated first pass",
          title: "Codex generated the initial category framework",
          body: "Category definitions and the first corpus-scale classification were generated automatically with Codex. Reviewing that output revealed that parts of the initial classification were off, especially where a title combined sound, English branding, and localized semantic material.",
          action: "Compare the strategy distribution",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "Rule refinement",
          title: "Concrete examples made the boundaries sharper",
          body: "Adding explicit examples sharpened the rules: Barbie → Barbie 芭比 became a benchmark for Hybrid / Partial Translation. Adaptation / Free Translation was defined as reimagining, adapting, or adding a cultural, idiomatic, or marketing hook in Chinese that diverges from a literal rendering, with examples including 征空噴射機, 金枝玉葉, and 星際啟示錄.",
          action: "Open Adaptation / Free Translation",
          filter: { category: "Adaptation / Free Translation", decade: "ALL" }
        },
        {
          kicker: "Post-refinement accuracy",
          title: "Consistent rules, then targeted human fixes",
          body: "Once the refined definitions and examples were in place, the categories were applied consistently across the corpus and only a few remaining errors needed manual human correction. The human_checked field keeps those fixes visible and auditable rather than hiding the judgement behind the final labels.",
          action: "Review the human-fixed records",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        }
      ]
    },
    edgeHeading: "Edge-Case Decision Spotlight",
    edgeHint: "Three labels that require more than surface keyword matching",
    edgeCases: [
      {
        source: "Jane Eyre",
        target: "簡愛",
        category: "Transliteration",
        reason: "簡愛 is an established, euphonic Chinese rendering of the personal name. The title transfers the name primarily through sound rather than translating its semantic component or adding a separate genre phrase."
      },
      {
        source: "The Lord of the Rings: The Fellowship of the Ring",
        target: "魔戒首部曲之魔戒現身",
        category: "Adaptation / Free Translation",
        reason: "魔戒 identifies the object and franchise, while 首部曲之魔戒現身 turns the subtitle into a commercial franchise-chapter phrase. No transliterated or retained English component remains, so the result is a semantic reframing."
      },
      {
        source: "Barbie",
        target: "Barbie 芭比",
        category: "Hybrid / Partial Translation",
        reason: "The title retains the English brand and adds the phonetic Chinese name 芭比. This bilingual brand positioning exceeds pure transliteration while stopping short of a full semantic translation."
      }
    ]
  },
  zh: {
    siteTitle: "香港西片譯名演變語料庫（1950–2025）",
    siteSubtitle: "橫跨 75 年、收錄 550 部西方電影香港本地化譯名的雙語互動探索平台",
    kpiTotal: "語料庫總筆數（500 筆檔案抽樣 + 50 筆經典代表作）",
    kpiAdapt: "意譯 / 創譯佔比（共 388 部，歷年主流策略）",
    kpiHybrid: "混合翻譯（中英夾雜）激增（1950s 1.4% → 2000s 37.7%）",
    kpiChecked: "人工校核筆數（含全部 50 部經典代表作）",
    audienceHeading: "依使用視角探索",
    tabPublic: "影迷與大眾讀者",
    tabTranslator: "翻譯學者與研究者",
    tabOrigins: "研究緣起",
    tabMethod: "方法反思",
    codebookHeading: "四分法翻譯策略編碼手冊（Codebook）",
    codebookHint: "點擊任一策略卡片，即可篩選下方語料庫列表",
    vizHeading: "互動式語料數據視覺化",
    resetFilters: "重設所有篩選",
    chart1Title: "1. 各年代翻譯策略演變趨勢（1950s–2020s）",
    chart1Desc: "呈現各年代四種翻譯策略的比例或數量變化。點擊任一年代長條可即時篩選下方片單。",
    modePct: "百分比 (%)",
    modeCnt: "篇數",
    chart2Title: "2. 檔案抽樣（1–500）與經典代表作（501–550）策略對比",
    chart2Desc: "比較一般檔案樣本與 50 部知名經典西片在翻譯策略分佈上的差異。",
    chart3Title: "3. 各翻譯策略的香港譯名字數分佈",
    chart3Desc: "檢視不同翻譯策略下香港譯名的字元長度分佈。點擊圓點可查看該部電影詳情。",
    explorerHeading: "雙語語料庫檢索器",
    labelSearch: "搜尋英文原名或香港譯名",
    labelCategory: "翻譯策略",
    labelDecade: "年代",
    labelSubset: "子集 / 校核狀態",
    optAllStrategies: "全部策略 (550)",
    optAllDecades: "全部年代 (1950s–2020s)",
    optAllSubsets: "全部語料 (550)",
    optFamous: "經典代表作 (ID 501–550)",
    optBaseline: "檔案基準抽樣 (ID 1–500)",
    optChecked: "僅顯示已人工校核 (61)",
    colYear: "年份",
    colSource: "英文原片名",
    colTarget: "香港譯名（繁中）",
    colStrategy: "翻譯策略",
    colStatus: "標籤與檔案來源",
    footerText: "2026R1 AI 時代的翻譯科技期末專案 · 原始數據採樣自 Play It Again 電影檔案庫（playitagain.info）並經人工校核。",
    chartLoadError: "未能載入 D3.js。請檢查網絡連線並重新整理頁面。",
    corpusLoadError: "未能載入語料庫。請確認 corpus.json 及 corpus-data.js 位於同一資料夾。",
    catNames: {
      "Adaptation / Free Translation": "意譯 / 創譯 (Adaptation)",
      "Hybrid / Partial Translation": "混合 / 部分翻譯 (Hybrid)",
      "Literal Translation": "直譯 (Literal)",
      "Transliteration": "音譯 (Transliteration)"
    },
    catDefs: {
      "Adaptation / Free Translation": "脫離字面直譯，運用四字成語、類型片賣點或戲劇化中文副標重新創作片名。",
      "Hybrid / Partial Translation": "保留英文單字、縮寫、品牌名稱或數字代號，並搭配中文宣傳語。",
      "Literal Translation": "貼近原文詞義進行直接語義轉換，未額外添加商業噱頭或改寫副標。",
      "Transliteration": "依原文發音轉寫為漢字，包含《簡愛》（Jane Eyre）等音義兼顧的人名音譯。"
    },
    catExamples: {
      "Adaptation / Free Translation": "例：Roman Holiday → 《金枝玉葉》 · 《魔戒首部曲之魔戒現身》",
      "Hybrid / Partial Translation": "例：Barbie → 《Barbie 芭比》 · John Wick → 《殺神 John Wick》",
      "Literal Translation": "例：Rear Window → 《後窗》 · Cloud Atlas → 《雲圖》",
      "Transliteration": "例：Oppenheimer → 《奧本海默》 · Jane Eyre → 《簡愛》"
    },
    audienceCards: {
      public: [
        {
          kicker: "二十世紀中葉的典雅意象",
          title: "以詩意片名預告情感",
          body: "在一九五〇至七〇年代的216個樣本中，有102個香港譯名恰好使用四個漢字，常把情節轉化為古典意象或成語。《Roman Holiday》譯作《金枝玉葉》，以形容尊貴秀雅的成語取代假期的字面場景，在觀眾知道劇情前先承諾浪漫與身分想像。",
          action: "查看一九五〇年代的改編片名",
          filter: { category: "Adaptation / Free Translation", decade: "1950s" }
        },
        {
          kicker: "商業賣點",
          title: "類型、動作與明星走進片名",
          body: "較後期的片商更傾向先推銷節奏、暴力、明星或笑點，再讓觀眾辨認原片情節。混合式片名由1980s樣本的8.2%升至2000s的37.7%；《John Wick》成為《殺神 John Wick》以突出殺手形象，而語料庫列作GUY的《Free Guy》則譯成《Guy 你是誰》。",
          action: "查看混合式片名",
          filter: { category: "Hybrid / Partial Translation", decade: "ALL" }
        },
        {
          kicker: "全球品牌",
          title: "中英並置的現代大片",
          body: "在2000至2025年的183個條目中，有62個保留英文、專名或數字，並加入中文語義材料。《Barbie》譯作《Barbie 芭比》，既保留全球辨識度，也以熟悉的中文名字提高本地親近感。",
          action: "查看二〇二〇年代的混合片名",
          filter: { category: "Hybrid / Partial Translation", decade: "2020s" }
        },
        {
          kicker: "聲音與意義",
          title: "純音譯為何很少單獨出現",
          body: "550個條目中只有10個被歸為純音譯，卻有94個混合式片名把聲音或英文文字與具意義的中文提示結合。這個差距顯示，語音通常不是獨立答案，而是被納入類型、身分或娛樂賣點之中。",
          action: "查看音譯個案",
          filter: { category: "Transliteration", decade: "ALL" }
        }
      ],
      translator: [
        {
          kicker: "四類策略框架",
          title: "以操作邊界取代印象判斷",
          body: "最大類別是改編／意譯，共388個，其次是混合／部分翻譯94個、直譯58個與音譯10個。編碼問題不是片名「好不好」，而是它究竟保留核心意義、借用聲音、重構原題，還是同時保留原文形式並加入中文解釋。",
          action: "比較全部策略",
          filter: { category: "ALL", decade: "ALL", subset: "ALL" }
        },
        {
          kicker: "編碼邊界",
          title: "三個決定策略分界的個案",
          body: "《Jane Eyre》譯作《簡愛》，姓名主要以悅耳漢字呈現而非語義直譯，因此歸為音譯。《The Lord of the Rings: The Fellowship of the Ring》在《魔戒首部曲之魔戒現身》中被改寫為系列章節，故屬改編／意譯；《Barbie 芭比》同時保留英文品牌與中文音譯，因此屬混合／部分翻譯。",
          action: "開啟《魔戒》條目",
          filter: { search: "Lord of the Rings", category: "ALL", decade: "ALL" }
        },
        {
          kicker: "核查紀錄",
          title: "AI輔助標註與人工審核",
          body: "全部550個條目均有暫定策略標籤、直接的Play It Again source_url及human_checked狀態。目前人工核查涵蓋61行，包括50個基礎條目與11個著名例子，因此子集篩選可區分已審核證據與仍待確認的片名。",
          action: "顯示已人工核查條目",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        },
        {
          kicker: "樣本比較",
          title: "基礎檔案與著名經典",
          body: "500個基礎條目包括362個改編／意譯、84個混合、49個直譯及5個音譯。50個著名例子中，改編／意譯降至26個，直譯與音譯合共升至14個，顯示以經典作品為主的樣本會改變策略比例的外觀。",
          action: "比較著名例子",
          filter: { category: "ALL", decade: "ALL", subset: "FAMOUS" }
        }
      ],
      origins: [
        {
          kicker: "研究緣起",
          title: "從觀影記憶走向七十五年語料庫",
          body: "本研究始於一個問題：為何同一部西方電影在不同年代的香港上映版本中，會顯得典雅、惹笑、具威脅感或帶異國味？比較不同發行商、類型與年代的觀影記憶後，研究發現這些名稱並非零散選擇，而是反覆出現的策略模式。",
          action: "探索完整語料庫",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "時間範圍",
          title: "橫跨七十五年、共550對片名",
          body: "最終資料集涵蓋1950至2025年，由500個基礎檔案條目及50個著名例子組成。語料橫跨八個年代及四類策略，讓早期片廠時期的典雅命名可直接對照近年的中英混合系列片名。",
          action: "由一九五〇年代樣本開始",
          filter: { category: "ALL", decade: "1950s", subset: "ALL", search: "" }
        },
        {
          kicker: "課程背景",
          title: "為人工智能時代的翻譯科技而設",
          body: "語料庫為2026R1「人工智能時代的翻譯科技」而開發，旨在實測數碼工具如何支援翻譯研究。網站因此把傳統編碼手冊連接到結構化資料、互動圖表及可審核的核查流程。",
          action: "比較全部550項紀錄",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "分析視角",
          title: "由難忘片名走向可量度模式",
          body: "研究問題由「哪個香港譯名最巧妙」轉向「哪些反覆出現的策略造成這些效果」。這個轉向讓我們能在語料層面比較改編、音譯、直譯及混合形式，同時保留每一個片名的個別歷史。",
          action: "開啟策略探索視圖",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        }
      ],
      method: [
        {
          kicker: "資料收集與抽查",
          title: "10%人工抽查揭示實際錯誤",
          body: "原始資料先從Play It Again檔案庫收集，再以10%比例進行人工抽查。抽查共檢視55筆紀錄，其中3筆發現有誤（3/55），說明檔案擷取結果必須經過核查，不能直接視為準確無誤的基準資料。",
          action: "顯示已人工核查條目",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        },
        {
          kicker: "自動初標",
          title: "Codex生成初步類別框架",
          body: "最初的類別定義及語料庫層級分類由Codex自動產生。檢視輸出後發現，部分初步分類出現偏差，尤其在片名同時結合聲音、英文品牌與本地語義材料時更為明顯。",
          action: "比較策略分佈",
          filter: { category: "ALL", decade: "ALL", subset: "ALL", search: "" }
        },
        {
          kicker: "收緊分類規則",
          title: "具體例子令類別界線更清晰",
          body: "加入具體例子後，分類規則變得更嚴謹：《Barbie 芭比》成為混合／部分翻譯的基準案例。改編／意譯則界定為以文化、成語或市場賣點重新想像、改寫或加入偏離直譯的中文提示，例子包括《征空噴射機》、《金枝玉葉》及《星際啟示錄》。",
          action: "查看改編／意譯片名",
          filter: { category: "Adaptation / Free Translation", decade: "ALL" }
        },
        {
          kicker: "修訂後準確度",
          title: "規則一致後只需少量人工修正",
          body: "在修訂後的定義與例子確立後，各類別已能一致地套用於整個語料庫，只剩少數錯誤需要人工修正。human_checked欄位保留這些修正的紀錄，使判斷過程可被查看和審核，而不會在最終標籤中消失。",
          action: "檢視人工修正紀錄",
          filter: { category: "ALL", decade: "ALL", subset: "CHECKED" }
        }
      ]
    },
    edgeHeading: "分類邊界個案對照",
    edgeHint: "三個不能只靠表面關鍵詞判斷的標籤",
    edgeCases: [
      {
        source: "Jane Eyre",
        target: "簡愛",
        category: "Transliteration",
        reason: "《簡愛》是既有而悅耳的中文姓名音譯，主要透過聲音移譯人物專名，既沒有逐字轉換語義，也沒有加入另一組類型詞。"
      },
      {
        source: "The Lord of the Rings: The Fellowship of the Ring",
        target: "魔戒首部曲之魔戒現身",
        category: "Adaptation / Free Translation",
        reason: "「魔戒」點出核心物件與系列品牌，而「首部曲之魔戒現身」把副題改寫為帶商業色彩的系列章節。譯名沒有保留英文或音譯部分，因此屬於語義重構。"
      },
      {
        source: "Barbie",
        target: "Barbie 芭比",
        category: "Hybrid / Partial Translation",
        reason: "片名保留英文品牌Barbie，同時加入中文音譯「芭比」。這種中英並置的品牌定位超出純音譯，也不是完整的語義翻譯。"
      }
    ]
  }
};

let state = {
  lang: "en",
  audience: "public",
  chartMode: "pct",
  search: "",
  category: "ALL",
  decade: "ALL",
  subset: "ALL",
  page: 1,
  pageSize: 20,
  data: []
};

const tooltip = window.d3 ? d3.select("#d3-tooltip") : null;

async function init() {
  try {
    state.data = await loadCorpus();
    bindEvents();
    renderAll();
  } catch (error) {
    console.error("Corpus initialization failed:", error);
    showLoadError();
  }
}

async function loadCorpus() {
  const embeddedCorpus = Array.isArray(window.HK_CORPUS_DATA)
    ? window.HK_CORPUS_DATA
    : null;

  if (window.location.protocol === "file:" && embeddedCorpus) {
    return embeddedCorpus;
  }

  try {
    const response = await fetch("corpus.json");
    if (!response.ok) {
      throw new Error(`corpus.json returned HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    if (embeddedCorpus) return embeddedCorpus;
    throw error;
  }
}

function showLoadError() {
  const message = I18N[state.lang].corpusLoadError;
  ["audience-content", "codebook-grid", "chart-decades", "chart-famous", "chart-length", "corpus-tbody"].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.innerHTML = `<p class="load-error">${message}</p>`;
  });
}

function bindEvents() {
  document.getElementById("btn-lang-en").addEventListener("click", () => setLang("en"));
  document.getElementById("btn-lang-zh").addEventListener("click", () => setLang("zh"));

  const audienceTabs = [...document.querySelectorAll(".tab-btn")];
  const activateAudience = btn => {
    state.audience = btn.dataset.audience;
    audienceTabs.forEach(tab => {
      const active = tab === btn;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document
      .getElementById("audience-content")
      .setAttribute("aria-labelledby", btn.id);
    renderAudience();
  };

  audienceTabs.forEach((btn, index) => {
    btn.addEventListener("click", () => activateAudience(btn));
    btn.addEventListener("keydown", event => {
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % audienceTabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + audienceTabs.length) % audienceTabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = audienceTabs.length - 1;
      if (nextIndex === index) return;
      event.preventDefault();
      audienceTabs[nextIndex].focus();
      activateAudience(audienceTabs[nextIndex]);
    });
  });

  document.getElementById("btn-mode-pct").addEventListener("click", () => {
    state.chartMode = "pct";
    document.getElementById("btn-mode-pct").classList.add("active");
    document.getElementById("btn-mode-cnt").classList.remove("active");
    renderChartDecades();
  });

  document.getElementById("btn-mode-cnt").addEventListener("click", () => {
    state.chartMode = "cnt";
    document.getElementById("btn-mode-cnt").classList.add("active");
    document.getElementById("btn-mode-pct").classList.remove("active");
    renderChartDecades();
  });

  document.getElementById("search-input").addEventListener("input", e => {
    state.search = e.target.value.trim().toLowerCase();
    state.page = 1;
    renderTable();
  });

  document.getElementById("filter-category").addEventListener("change", e => {
    state.category = e.target.value;
    state.page = 1;
    renderCodebook();
    renderTable();
  });

  document.getElementById("filter-decade").addEventListener("change", e => {
    state.decade = e.target.value;
    state.page = 1;
    renderTable();
  });

  document.getElementById("filter-subset").addEventListener("change", e => {
    state.subset = e.target.value;
    state.page = 1;
    renderTable();
  });

  document.getElementById("btn-reset-filters").addEventListener("click", () => {
    state.search = "";
    state.category = "ALL";
    state.decade = "ALL";
    state.subset = "ALL";
    state.page = 1;
    document.getElementById("search-input").value = "";
    document.getElementById("filter-category").value = "ALL";
    document.getElementById("filter-decade").value = "ALL";
    document.getElementById("filter-subset").value = "ALL";
    renderCodebook();
    renderTable();
  });

  window.addEventListener("resize", () => {
    renderChartDecades();
    renderChartFamous();
    renderChartLength();
  });
}

function setLang(lang) {
  state.lang = lang;
  document.getElementById("btn-lang-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-lang-zh").classList.toggle("active", lang === "zh");
  renderAll();
}

function applyStaticI18n() {
  const dict = I18N[state.lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("search-input").placeholder =
    state.lang === "en"
      ? "e.g., Barbie, Roman Holiday, 金枝玉葉, 007..."
      : "例如：Barbie、Roman Holiday、金枝玉葉、007...";
}

function renderAudience() {
  const dict = I18N[state.lang];
  const cards = dict.audienceCards[state.audience];
  const container = document.getElementById("audience-content");
  const edgeCases = dict.edgeCases
    .map(
      item => `
        <article class="edge-card">
          <div class="edge-titles">
            <p class="edge-source">${item.source}</p>
            <p class="edge-target">${item.target}</p>
          </div>
          <span class="edge-pill ${getPillClass(item.category)}">${dict.catNames[item.category]}</span>
          <p class="edge-reason">${item.reason}</p>
        </article>
      `
    )
    .join("");

  container.innerHTML = `
    <div class="audience-cards">
      ${cards
        .map(
          (card, index) => `
            <article class="aud-card">
              <span class="aud-card-kicker">${card.kicker}</span>
              <h4>${card.title}</h4>
              <p>${card.body}</p>
              <button class="aud-action" type="button" data-card-index="${index}">
                ${card.action}
              </button>
            </article>
          `
        )
        .join("")}
    </div>
    <div class="edge-spotlight">
      <div class="edge-heading">
        <div>
          <h3>${dict.edgeHeading}</h3>
          <p>${dict.edgeHint}</p>
        </div>
      </div>
      <div class="edge-grid">${edgeCases}</div>
    </div>
  `;

  container.querySelectorAll(".aud-action").forEach(button => {
    button.addEventListener("click", () => {
      const card = cards[Number(button.dataset.cardIndex)];
      applyAudienceFilter(card.filter);
    });
  });
}

function applyAudienceFilter(filter) {
  state.search = (filter.search || "").toLowerCase();
  state.category = filter.category || "ALL";
  state.decade = filter.decade || "ALL";
  state.subset = filter.subset || "ALL";
  state.page = 1;

  document.getElementById("search-input").value = filter.search || "";
  document.getElementById("filter-category").value = state.category;
  document.getElementById("filter-decade").value = state.decade;
  document.getElementById("filter-subset").value = state.subset;

  renderCodebook();
  renderTable();
  document.getElementById("explorer-anchor").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function renderCodebook() {
  const dict = I18N[state.lang];
  const counts = {};
  CATEGORIES.forEach(c => (counts[c] = 0));
  state.data.forEach(d => {
    if (counts[d.category] !== undefined) counts[d.category]++;
  });

  const grid = document.getElementById("codebook-grid");
  grid.innerHTML = CATEGORIES.map(cat => {
    const selected = state.category === cat ? "selected" : "";
    return `
      <div class="cb-card ${selected}" data-cat="${cat}">
        <div class="cb-top">
          <span class="cb-title"><span class="cb-dot" style="background:${CATEGORY_COLORS[cat]}"></span>${dict.catNames[cat]}</span>
          <span class="cb-count">${counts[cat]} (${((counts[cat] / state.data.length) * 100).toFixed(1)}%)</span>
        </div>
        <p class="cb-def">${dict.catDefs[cat]}</p>
        <div class="cb-example">${dict.catExamples[cat]}</div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll(".cb-card").forEach(card => {
    card.addEventListener("click", () => {
      const clicked = card.dataset.cat;
      state.category = state.category === clicked ? "ALL" : clicked;
      state.page = 1;
      document.getElementById("filter-category").value = state.category;
      renderCodebook();
      renderTable();
    });
  });
}

function renderChartDecades() {
  if (!window.d3) {
    document.getElementById("chart-decades").innerHTML =
      `<p class="load-error">${I18N[state.lang].chartLoadError}</p>`;
    return;
  }
  const container = d3.select("#chart-decades");
  container.html("");
  const width = container.node().clientWidth || 760;
  const height = 310;
  const margin = { top: 20, right: 24, bottom: 40, left: 48 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = container.append("svg").attr("width", width).attr("height", height);
  const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  const rows = DECADES.map(dec => {
    const items = state.data.filter(d => d.decade === dec);
    const total = items.length || 1;
    const obj = { decade: dec, total };
    CATEGORIES.forEach(c => {
      const cnt = items.filter(d => d.category === c).length;
      obj[c] = state.chartMode === "pct" ? (cnt / total) * 100 : cnt;
      obj[c + "_cnt"] = cnt;
    });
    return obj;
  });

  const stack = d3.stack().keys(CATEGORIES);
  const series = stack(rows);

  const x = d3.scaleBand().domain(DECADES).range([0, innerW]).padding(0.28);
  const maxY = state.chartMode === "pct" ? 100 : d3.max(rows, d => d.total);
  const y = d3.scaleLinear().domain([0, maxY]).nice().range([innerH, 0]);

  g.append("g")
    .attr("transform", `translate(0,${innerH})`)
    .call(d3.axisBottom(x))
    .selectAll("text")
    .style("font-size", "12px")
    .style("font-weight", "600");

  g.append("g")
    .call(d3.axisLeft(y).ticks(5).tickFormat(d => (state.chartMode === "pct" ? `${d}%` : d)))
    .selectAll("text")
    .style("font-size", "12px");

  const dict = I18N[state.lang];

  g.selectAll(".layer")
    .data(series)
    .join("g")
    .attr("fill", d => CATEGORY_COLORS[d.key])
    .selectAll("rect")
    .data(d => d.map(item => ({ ...item, key: d.key })))
    .join("rect")
    .attr("x", d => x(d.data.decade))
    .attr("y", d => y(d[1]))
    .attr("height", d => Math.max(0, y(d[0]) - y(d[1])))
    .attr("width", x.bandwidth())
    .style("cursor", "pointer")
    .on("mouseover", (event, d) => {
      const cnt = d.data[d.key + "_cnt"];
      const pct = ((cnt / d.data.total) * 100).toFixed(1);
      tooltip
        .style("opacity", 1)
        .html(
          `<strong>${d.data.decade}</strong> (n=${d.data.total})<br/>` +
          `${dict.catNames[d.key]}: <strong>${cnt}</strong> (${pct}%)<br/>` +
          `<em>${state.lang === "en" ? "Click to filter decade" : "點擊篩選此年代"}</em>`
        );
    })
    .on("mousemove", event => {
      tooltip.style("left", event.pageX + 12 + "px").style("top", event.pageY - 28 + "px");
    })
    .on("mouseout", () => tooltip.style("opacity", 0))
    .on("click", (_, d) => {
      state.decade = state.decade === d.data.decade ? "ALL" : d.data.decade;
      state.page = 1;
      document.getElementById("filter-decade").value = state.decade;
      renderTable();
      document.getElementById("explorer-anchor").scrollIntoView({ behavior: "smooth" });
    });

  // Legend
  const legend = d3.select("#legend-decades");
  legend.html("");
  CATEGORIES.forEach(cat => {
    const item = legend.append("span").attr("class", "legend-item");
    item.append("span").attr("class", "legend-swatch").style("background", CATEGORY_COLORS[cat]);
    item.append("span").text(dict.catNames[cat]);
    item.on("click", () => {
      state.category = state.category === cat ? "ALL" : cat;
      state.page = 1;
      document.getElementById("filter-category").value = state.category;
      renderCodebook();
      renderTable();
    });
  });
}

function renderChartFamous() {
  if (!window.d3) {
    document.getElementById("chart-famous").innerHTML =
      `<p class="load-error">${I18N[state.lang].chartLoadError}</p>`;
    return;
  }
  const container = d3.select("#chart-famous");
  container.html("");
  const width = container.node().clientWidth || 480;
  const height = 290;
  const margin = { top: 24, right: 20, bottom: 52, left: 46 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = container.append("svg").attr("width", width).attr("height", height);
  const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  const baseItems = state.data.filter(d => !d.is_famous_example);
  const famItems = state.data.filter(d => d.is_famous_example);

  const shortLabels = {
    "Adaptation / Free Translation": state.lang === "en" ? "Adaptation" : "意譯/創譯",
    "Hybrid / Partial Translation": state.lang === "en" ? "Hybrid" : "混合翻譯",
    "Literal Translation": state.lang === "en" ? "Literal" : "直譯",
    "Transliteration": state.lang === "en" ? "Translit." : "音譯"
  };

  const groups = ["Baseline (500)", "Famous (50)"];
  const groupLabels = {
    "Baseline (500)": state.lang === "en" ? "Archive (1–500)" : "檔案抽樣 (500)",
    "Famous (50)": state.lang === "en" ? "Famous (501–550)" : "經典代表 (50)"
  };

  const chartData = CATEGORIES.map(cat => {
    const bCnt = baseItems.filter(d => d.category === cat).length;
    const fCnt = famItems.filter(d => d.category === cat).length;
    return {
      category: cat,
      short: shortLabels[cat],
      values: [
        { group: "Baseline (500)", pct: (bCnt / baseItems.length) * 100, cnt: bCnt, subset: "BASELINE" },
        { group: "Famous (50)", pct: (fCnt / famItems.length) * 100, cnt: fCnt, subset: "FAMOUS" }
      ]
    };
  });

  const x0 = d3.scaleBand().domain(chartData.map(d => d.short)).range([0, innerW]).padding(0.25);
  const x1 = d3.scaleBand().domain(groups).range([0, x0.bandwidth()]).padding(0.12);
  const y = d3.scaleLinear().domain([0, 80]).range([innerH, 0]);

  g.append("g")
    .attr("transform", `translate(0,${innerH})`)
    .call(d3.axisBottom(x0))
    .selectAll("text")
    .style("font-size", "11.5px")
    .style("font-weight", "700");

  g.append("g")
    .call(d3.axisLeft(y).ticks(4).tickFormat(d => `${d}%`));

  const dict = I18N[state.lang];
  const barColors = { "Baseline (500)": "#8b1e24", "Famous (50)": "#c58f00" };

  const catGroup = g
    .selectAll(".cat-g")
    .data(chartData)
    .join("g")
    .attr("transform", d => `translate(${x0(d.short)},0)`);

  catGroup
    .selectAll("rect")
    .data(d => d.values.map(v => ({ ...v, category: d.category })))
    .join("rect")
    .attr("x", d => x1(d.group))
    .attr("y", d => y(d.pct))
    .attr("width", x1.bandwidth())
    .attr("height", d => innerH - y(d.pct))
    .attr("fill", d => barColors[d.group])
    .attr("rx", 3)
    .style("cursor", "pointer")
    .on("mouseover", (event, d) => {
      tooltip
        .style("opacity", 1)
        .html(
          `<strong>${groupLabels[d.group]}</strong><br/>` +
          `${dict.catNames[d.category]}: <strong>${d.pct.toFixed(1)}%</strong> (${d.cnt})`
        );
    })
    .on("mousemove", event => tooltip.style("left", event.pageX + 12 + "px").style("top", event.pageY - 28 + "px"))
    .on("mouseout", () => tooltip.style("opacity", 0))
    .on("click", (_, d) => {
      state.category = d.category;
      state.subset = d.subset;
      state.page = 1;
      document.getElementById("filter-category").value = state.category;
      document.getElementById("filter-subset").value = state.subset;
      renderCodebook();
      renderTable();
    });

  // Mini top legend
  const leg = svg.append("g").attr("transform", `translate(${margin.left}, 8)`);
  groups.forEach((grp, idx) => {
    const item = leg.append("g").attr("transform", `translate(${idx * 145}, 0)`);
    item.append("rect").attr("width", 11).attr("height", 11).attr("fill", barColors[grp]).attr("rx", 2);
    item.append("text").attr("x", 16).attr("y", 10).style("font-size", "11px").style("font-weight", "600").text(groupLabels[grp]);
  });
}

function renderChartLength() {
  if (!window.d3) {
    document.getElementById("chart-length").innerHTML =
      `<p class="load-error">${I18N[state.lang].chartLoadError}</p>`;
    return;
  }
  const container = d3.select("#chart-length");
  container.html("");
  const width = container.node().clientWidth || 480;
  const height = 290;
  const margin = { top: 20, right: 20, bottom: 52, left: 46 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = container.append("svg").attr("width", width).attr("height", height);
  const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  const shortLabels = {
    "Adaptation / Free Translation": state.lang === "en" ? "Adaptation" : "意譯/創譯",
    "Hybrid / Partial Translation": state.lang === "en" ? "Hybrid" : "混合翻譯",
    "Literal Translation": state.lang === "en" ? "Literal" : "直譯",
    "Transliteration": state.lang === "en" ? "Translit." : "音譯"
  };

  const points = state.data.map(d => {
    const clean = d.target_text_hk.replace(/\(HKIFF\)/gi, "").trim();
    // Deterministic pseudo-jitter based on id
    const jitter = (((d.id * 37) % 100) / 100 - 0.5) * 0.55;
    return {
      ...d,
      charLen: Math.min(clean.length, 16),
      rawLen: clean.length,
      short: shortLabels[d.category],
      jitter
    };
  });

  const x = d3.scaleBand().domain(CATEGORIES.map(c => shortLabels[c])).range([0, innerW]).padding(0.2);
  const y = d3.scaleLinear().domain([0, 17]).range([innerH, 0]);

  g.append("g")
    .attr("transform", `translate(0,${innerH})`)
    .call(d3.axisBottom(x))
    .selectAll("text")
    .style("font-size", "11.5px")
    .style("font-weight", "700");

  g.append("g")
    .call(d3.axisLeft(y).ticks(5));

  g.selectAll("circle")
    .data(points)
    .join("circle")
    .attr("cx", d => x(d.short) + x.bandwidth() / 2 + d.jitter * x.bandwidth())
    .attr("cy", d => y(d.charLen))
    .attr("r", d => (d.is_famous_example ? 4.4 : 2.8))
    .attr("fill", d => CATEGORY_COLORS[d.category])
    .attr("fill-opacity", d => (d.is_famous_example ? 0.92 : 0.48))
    .attr("stroke", d => (d.is_famous_example ? "#1f1b18" : "none"))
    .attr("stroke-width", 0.8)
    .style("cursor", "pointer")
    .on("mouseover", (event, d) => {
      tooltip
        .style("opacity", 1)
        .html(
          `<strong>${d.source_text}</strong> (${d.year})<br/>` +
          `HK: <strong>${d.target_text_hk}</strong> (${d.rawLen} chars)<br/>` +
          `<em>${I18N[state.lang].catNames[d.category]}</em>`
        );
    })
    .on("mousemove", event => tooltip.style("left", event.pageX + 12 + "px").style("top", event.pageY - 28 + "px"))
    .on("mouseout", () => tooltip.style("opacity", 0))
    .on("click", (_, d) => {
      state.search = d.source_text.toLowerCase();
      state.page = 1;
      document.getElementById("search-input").value = d.source_text;
      renderTable();
      document.getElementById("explorer-anchor").scrollIntoView({ behavior: "smooth" });
    });
}

function getFilteredData() {
  return state.data.filter(d => {
    if (state.category !== "ALL" && d.category !== state.category) return false;
    if (state.decade !== "ALL" && d.decade !== state.decade) return false;
    if (state.subset === "FAMOUS" && !d.is_famous_example) return false;
    if (state.subset === "BASELINE" && d.is_famous_example) return false;
    if (state.subset === "CHECKED" && d.human_checked !== "yes") return false;
    if (state.search) {
      const hay = `${d.source_text} ${d.target_text_hk} ${d.year}`.toLowerCase();
      if (!hay.includes(state.search)) return false;
    }
    return true;
  });
}

function getPillClass(cat) {
  if (cat === "Adaptation / Free Translation") return "pill-adapt";
  if (cat === "Hybrid / Partial Translation") return "pill-hybrid";
  if (cat === "Literal Translation") return "pill-literal";
  return "pill-translit";
}

function renderTable() {
  const filtered = getFilteredData();
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
  if (state.page > totalPages) state.page = totalPages;

  const start = (state.page - 1) * state.pageSize;
  const pageItems = filtered.slice(start, start + state.pageSize);
  const dict = I18N[state.lang];

  document.getElementById("result-summary").textContent =
    state.lang === "en"
      ? `Showing ${pageItems.length ? start + 1 : 0}–${start + pageItems.length} of ${total} matching entries (Total corpus: 550)`
      : `顯示第 ${pageItems.length ? start + 1 : 0}–${start + pageItems.length} 筆，共 ${total} 筆符合條件（總語料：550 筆）`;

  const tbody = document.getElementById("corpus-tbody");
  tbody.innerHTML = pageItems
    .map(d => {
      const famousBadge = d.is_famous_example
        ? `<span class="tag-badge tag-famous">${state.lang === "en" ? "Famous" : "經典"}</span>`
        : "";
      const checkedBadge =
        d.human_checked === "yes"
          ? `<span class="tag-badge tag-checked">${state.lang === "en" ? "Verified" : "已校核"}</span>`
          : "";
      return `
        <tr>
          <td>${d.id}</td>
          <td>${d.year} <span style="color:#786c63;font-size:0.8rem;">(${d.decade})</span></td>
          <td><strong>${d.source_text}</strong></td>
          <td class="hk-title">${d.target_text_hk}</td>
          <td><span class="pill ${getPillClass(d.category)}">${dict.catNames[d.category]}</span></td>
          <td>
            ${famousBadge}${checkedBadge}
            <a class="archive-link" href="${d.source_url}" target="_blank" rel="noopener">Archive ↗</a>
          </td>
        </tr>
      `;
    })
    .join("");

  const pagBar = document.getElementById("pagination-bar");
  pagBar.innerHTML = `
    <div>${state.lang === "en" ? `Page ${state.page} of ${totalPages}` : `第 ${state.page} / ${totalPages} 頁`}</div>
    <div class="page-btns">
      <button class="btn-secondary" id="prev-page" ${state.page <= 1 ? "disabled" : ""}>${state.lang === "en" ? "← Prev" : "← 上一頁"}</button>
      <button class="btn-secondary" id="next-page" ${state.page >= totalPages ? "disabled" : ""}>${state.lang === "en" ? "Next →" : "下一頁 →"}</button>
    </div>
  `;

  document.getElementById("prev-page").addEventListener("click", () => {
    if (state.page > 1) {
      state.page--;
      renderTable();
    }
  });
  document.getElementById("next-page").addEventListener("click", () => {
    if (state.page < totalPages) {
      state.page++;
      renderTable();
    }
  });
}

function renderAll() {
  applyStaticI18n();
  renderAudience();
  renderCodebook();
  renderChartDecades();
  renderChartFamous();
  renderChartLength();
  renderTable();
}

init();
