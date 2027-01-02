/* eslint-disable */
// ─────────────────────────────────────────────────────────────
// Festival overlay — 御燈祭 special content rendered in-page
// Loaded after React + sei-app.jsx; exposes FestivalOverlay on window.
// ─────────────────────────────────────────────────────────────

// 次の御燈祭（毎年2月6日）の日付と曜日
function nextOtou(lang) {
  const n = new Date(), y = n > new Date(n.getFullYear(), 1, 7) ? n.getFullYear() + 1 : n.getFullYear(), w = new Date(y, 1, 6).getDay();
  return lang === "ja" ? y + "年2月6日（" + "日月火水木金土"[w] + "）" : lang === "zh" ? y + "年2月6日（" + "日一二三四五六"[w] + "）" : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][w] + ", February 6, " + y;
}

function FestivalContent({ lang, onClose }) {
  const ja = lang === "ja";
  const t3 = (a, b, c) => lang === "ja" ? a : lang === "zh" ? c : b;
  return (
    <>
      {/* ── HERO ── */}
      <section className="otou-hero">
        <div className="otou-hero__img">
          <img loading="lazy" src="/web/festival/otou-matsuri.webp" alt={window.kuraAlt("/web/festival/otou-matsuri.webp", lang)} />
        </div>
        <div className="otou-hero__scrim"></div>

        <div className="otou-hero__shell">
          <div className="otou-hero__topmeta">
            <button className="otou-hero__back" onClick={onClose}>
              <span className="arrow">←</span> {t3("戻る", "Back", "返回")}
            </button>
            <span>Special · {t3("御燈祭特設", "Otō Matsuri", "御燈祭")}</span>
          </div>

          <div className="otou-hero__center">
            <div>
              <div className="otou-hero__eyebrow">
                <span className="rule"></span>
                <span className="vm">{t3("神倉神社の例祭", "Annual festival of Kamikura Shrine", "神倉神社的例祭")}</span>
              </div>
              <h1 className="otou-hero__title">
                {t3("御燈祭", "Otō Matsuri", "御燈祭")}
                <span className="small">{t3("Otō Matsuri · Fire Festival of Kamikura", "御燈祭 · 神倉神社の火祭り", "Otō Matsuri · 神倉神社的火祭")}</span>
              </h1>
              <p className="otou-hero__sub">
                {ja
                  ? <>熊野古道KURAの目の前、神倉神社の石段が舞台となる火祭りです。<br/>毎年二月六日の夜に行われます。</>
                  : lang === "zh" ? <>以熊野古道KURA眼前的神倉神社石階為舞台的火祭。<br/>每年二月六日夜晚舉行。</>
                  : <>A fire festival held on the stone steps of Kamikura Shrine — directly in front of Kumano Kodō KURA.<br/>Every year, on the night of February 6.</>
                }
              </p>
            </div>
          </div>

          <div className="otou-hero__bottom">
            <div className="otou-hero__date">
              <strong>2 / 6</strong>
              {t3("毎年二月六日 夜", "Every February 6, at night", "每年二月六日 夜晚")}
              <span className="otou-hero__next" style={{ display: "block", marginTop: 6, letterSpacing: ".08em" }}>{t3("次回 ", "Next: ", "下次 ")}{nextOtou(lang)}</span>
            </div>
            <div>{t3("国指定 重要無形民俗文化財", "Important Intangible Folk Cultural Property", "日本國指定 重要無形民俗文化財")}</div>
          </div>
        </div>
      </section>

      {/* ── 概要・歴史・実用情報 ── */}
      <section className="otou-sec">
        <div className="otou-sec__inner">

          <article className="otou-prose">
            <div className="otou-prose__index">
              <span className="num">01</span>
              {t3("概要 / Outline", "01 / Outline", "概要 / Outline")}
            </div>
            <div className="otou-prose__body">
              <h3>{t3("火を手に、石段を駆け下りる祭り。", "Torches in hand, down the stone steps.", "手持火炬，奔下石階的祭典。")}</h3>
              <p>{t3("御燈祭は、毎年二月六日の夜に神倉神社で行われる火祭りです。", "Otō Matsuri is a fire festival held at Kamikura Shrine every February 6, at night.", "御燈祭是每年二月六日夜晚，在神倉神社舉行的火祭。")}
              </p>
              <p>{t3("白襦袢に荒縄を巻いた上り子たちが、松明を手に538段の石段を駆け下ります。山がひとすじの火の流れになり、街の灯りと混じり合います。", "Men in white — the nobori-ko — bound with rope, run down the 538 stone steps with burning torches. For a moment the mountain becomes a single line of fire.", "身穿白衣、腰纏粗繩的「上り子」手持火炬，奔下538階石階。山間化為一道火流，與街上的燈火交融。")}
              </p>
              <div className="otou-prose__pull">{t3("「上り子（のぼりこ）」と呼ばれる参加者は、祭りの一週間前から白い物だけを食べる精進潔斎を行い、まつりに臨みます。", "The participants, called nobori-ko, observe a week of purification before the festival — eating only foods that are white in colour.", "參加者稱為「上り子（Noboriko）」，在祭典前一週只吃白色的食物，潔淨身心後參加祭典。")}
              </div>
            </div>
          </article>

          <article className="otou-prose">
            <div className="otou-prose__index">
              <span className="num">02</span>
              {t3("歴史 / Heritage", "02 / Heritage", "歷史 / Heritage")}
            </div>
            <div className="otou-prose__body">
              <h3>{t3("千四百年を超える、熊野信仰の例祭。", "Over 1,400 years of Kumano faith.", "延續超過一千四百年的熊野信仰例祭。")}</h3>
              <p>{t3("御燈祭は神倉神社の例祭で、千四百年以上の歴史を持つと伝えられています。", "Otō Matsuri is the annual rite of Kamikura Shrine, said to be over 1,400 years old.", "御燈祭是神倉神社的例祭，相傳已有一千四百年以上的歷史。")}
              </p>
              <p>{t3("神武天皇の東征神話に由来する古い祭りで、二〇一六年には国の重要無形民俗文化財に指定されました。新宮の地に根ざした、現役の民俗行事です。", "Rooted in the myth of Emperor Jinmu's eastern expedition, it was designated an Important Intangible Folk Cultural Property of Japan in March 2016. A living tradition of Shingū.", "這項古老的祭典源自神武天皇東征的神話，2016年獲指定為日本國家重要無形民俗文化財，是深植於新宮、延續至今的民俗活動。")}
              </p>
              <p className="muted">{t3("国指定 重要無形民俗文化財（二〇一六年三月指定）", "Important Intangible Folk Cultural Property — designated March 2016.", "日本國指定 重要無形民俗文化財（2016年3月指定）")}
              </p>
            </div>
          </article>

          <article className="otou-prose">
            <div className="otou-prose__index">
              <span className="num">03</span>
              {t3("実用情報 / Practical", "03 / Practical", "實用資訊 / Practical")}
            </div>
            <div className="otou-prose__body">
              <h3>{t3("見学は自由、参加は男子のみ。", "Open to watch, men only to take part.", "自由觀賞，僅限男性參加。")}</h3>
              <p>{t3("見学は自由です。鳥居の外から、火の列が石段を下っていく様子をご覧いただけます。", "Anyone may come to watch. The procession of fire can be observed from outside the torii gate.", "任何人都可以自由觀賞。您可以從鳥居外側，欣賞火列沿石階而下的景象。")}
              </p>
              <p>{t3("参加できるのは男子のみで、一週間前から白米・かまぼこ・豆腐など白い物のみを食します。二〇二五年は約一千五百八十名の上り子が参加しました。", "Only men may take part, observing a week of purification beforehand — eating only white foods such as rice, kamaboko and tofu. In 2025, about 1,580 nobori-ko participated.", "僅限男性參加，參加者從一週前開始只吃白飯、魚板、豆腐等白色的食物。2025年約有1,580名上り子參加。")}
              </p>
            </div>
          </article>

        </div>
      </section>

      {/* ── KURAから ── */}
      <section className="otou-sec otou-sec--paper-deep">
        <div className="otou-sec__inner">
          <div className="otou-position">
            <div className="otou-position__media">
              <img loading="lazy" src="/web/kamikura-shrine/view-1.webp" alt={window.kuraAlt("/web/kamikura-shrine/view-1.webp", lang)} />
            </div>
            <div className="otou-position__copy">
              <div className="otou-prose__index" style={{ marginBottom: 22 }}>
                <span className="num">04</span>
                {t3("KURAから / From the inn", "04 / From the inn", "從KURA出發 / From the inn")}
              </div>
              <h3>{t3("祭りの舞台は、宿の目の前です。", "The festival, just outside the door.", "祭典的舞台，就在旅宿眼前。")}</h3>
              <p>{t3("御燈祭の舞台になる神倉神社の石段は、熊野古道KURAのすぐ目の前にあります。", "The stone steps of Kamikura Shrine — where the festival happens — are directly in front of Kumano Kodō KURA.", "御燈祭的舞台——神倉神社的石階，就在熊野古道KURA的正前方。")}
              </p>
              <p>{t3("KURAからは、上り子たちの、まつりに向かう勇ましい姿を見送ることができます。また、駆け下りてくる姿もすぐ近くで見ることができます。", "From KURA, you can see off the nobori-ko as they head bravely to the festival — and watch them run back down, close at hand.", "您可以從KURA目送上り子們英勇前往祭典的身影，也能在近處看到他們奔下石階的樣子。")}
              </p>
              <p>{t3("二月六日前後のご宿泊は、例年お問い合わせが集中いたします。お早めにご相談ください。", "Lodging around February 6 fills up quickly each year. Please enquire well in advance.", "每年二月六日前後的住宿洽詢特別集中，敬請及早聯繫。")}
              </p>
              <a className="otou-position__cta" href="#book" onClick={onClose}>
                {t3("二月のご予約・お問い合わせ", "Reserve for February", "二月的預訂與洽詢")}
                <span className="en">{t3("Reserve for February", "二月のご予約", "Reserve for February")}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Numbers band ── */}
      <section className="otou-sec otou-sec--ink">
        <div className="otou-sec__inner">
          <div className="otou-prose__index" style={{ color: "rgba(244,239,232,.55)", marginBottom: 20 }}>
            <span className="num" style={{ color: "var(--paper)" }}>05</span>
            {t3("数字でみる御燈祭", "05 / In numbers", "數字看御燈祭")}
          </div>
          <h3 style={{ fontFamily: "var(--mincho)", fontWeight: 500, fontSize: "clamp(28px, 3.4vw, 44px)", margin: "0 0 16px", letterSpacing: ".04em" }}>
            {t3("数字でたどる御燈祭", "The festival in numbers", "從數字認識御燈祭")}
          </h3>
          <p style={{ fontSize: 15, lineHeight: 1.95, color: "rgba(244,239,232,.7)", maxWidth: "60ch", margin: 0 }}>
            {t3("歴史・石段・参加者数など、御燈祭にまつわる数字をまとめました。", "A few figures behind the festival — its history, steps, and participants.", "整理了歷史、石階、參加人數等與御燈祭有關的數字。")}
          </p>

          <div className="otou-band">
            <div className="otou-band__cell">
              <div className="otou-band__num">1,400<span style={{ fontSize: ".6em", opacity: .7 }}>+</span></div>
              <div className="otou-band__lbl">{t3("年の歴史", "Years of tradition", "年的歷史")}</div>
            </div>
            <div className="otou-band__cell">
              <div className="otou-band__num">538</div>
              <div className="otou-band__lbl">{t3("石段の数", "Stone steps", "石階數")}</div>
            </div>
            <div className="otou-band__cell">
              <div className="otou-band__num">1,580</div>
              <div className="otou-band__lbl">{t3("上り子（2025年）", "Participants (2025)", "上り子（2025年）")}</div>
            </div>
            <div className="otou-band__cell">
              <div className="otou-band__num">2 / 6</div>
              <div className="otou-band__lbl">{t3("例年の開催日", "Annual date", "每年的舉行日")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sources & back ── */}
      <footer className="otou-foot">
        <div className="otou-foot__inner">
          <div>
            <h6>{t3("References · 出典", "References", "參考資料 · References")}</h6>
            <ul>
              <li><a href="https://www.city.shingu.lg.jp/info/35" target="_blank" rel="noreferrer">{t3("御燈祭｜新宮市", "Otō Matsuri — Shingū City", "御燈祭｜新宮市（日文）")}</a></li>
              <li><a href="https://travel.nankikumano.jp/omatsuri/otoumatsuri/" target="_blank" rel="noreferrer">{t3("お燈まつりガイド｜南紀・熊野お祭りガイド", "Festival guide — Nanki-Kumano", "御燈祭指南｜南紀・熊野（日文）")}</a></li>
              <li><a href="https://ja.wikipedia.org/wiki/御燈祭" target="_blank" rel="noreferrer">{t3("御燈祭｜Wikipedia", "Wikipedia (JA)", "御燈祭｜Wikipedia（日文）")}</a></li>
            </ul>
          </div>
          <div>
            <button className="otou-foot__back" onClick={onClose}>
              {t3("熊野古道KURA トップへ戻る", "Back to KURA", "返回熊野古道KURA首頁")}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ── Generic special-page overlay wrapper ─────────────── */
function FestivalOverlay({ open, lang, onClose, children }) {
  const ref = React.useRef(null);

  // Lock body scroll + Escape key
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    if (ref.current) ref.current.scrollTop = 0;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div className={"festival-overlay" + (open ? " is-open" : "")} role="dialog" aria-modal="true" aria-hidden={!open}>
      <div className="festival-overlay__curtain" aria-hidden="true"></div>
      <button className="festival-overlay__close" onClick={onClose} aria-label="Close">
        <span></span><span></span>
      </button>
      <div className="festival-overlay__scroll" ref={ref}>
        {open && children}
      </div>
    </div>
  );
}

window.FestivalOverlay = FestivalOverlay;
window.FestivalContent = FestivalContent;

/* ─────────────────────────────────────────────────────────────
   KINEGADANI — 貴祢谷社 special page content
   ───────────────────────────────────────────────────────────── */
function KinegadaniContent({ lang, onClose }) {
  const ja = lang === "ja";
  const t3 = (a, b, c) => lang === "ja" ? a : lang === "zh" ? c : b;
  return (
    <>
      {/* HERO */}
      <section className="otou-hero otou-hero--forest">
        <div className="otou-hero__img">
          <img loading="lazy" src="/web/kinegadani/kinegadani-shrine.webp" alt={window.kuraAlt("/web/kinegadani/kinegadani-shrine.webp", lang)} />
        </div>
        <div className="otou-hero__scrim"></div>

        <div className="otou-hero__shell">
          <div className="otou-hero__topmeta">
            <button className="otou-hero__back" onClick={onClose}>
              <span className="arrow">←</span> {t3("戻る", "Back", "返回")}
            </button>
            <span>Special · {t3("貴祢谷社", "Kinegadani-sha", "貴祢谷社")}</span>
          </div>

          <div className="otou-hero__center">
            <div>
              <div className="otou-hero__eyebrow">
                <span className="rule"></span>
                <span className="vm">{t3("熊野信仰の源流", "The roots of Kumano faith", "熊野信仰的源頭")}</span>
              </div>
              <h1 className="otou-hero__title">
                {ja ? <>貴祢谷社<small style={{ display: "block", fontSize: ".5em", letterSpacing: ".4em", marginTop: 10, fontWeight: 400, opacity: .85 }}>きねがだにしゃ</small></> : lang === "zh" ? "貴祢谷社" : "Kinegadani-sha"}
                <span className="small">{t3("Kinegadani Shrine · Mie, Kihō", "貴祢谷社 · 三重・紀宝", "Kinegadani Shrine · 三重縣紀寶町")}</span>
              </h1>
              <p className="otou-hero__sub">
                {ja
                  ? <>熊野の神が、神倉山を降りたあとに移ったと伝えられる地。<br/>静かな森に、紀州熊野の古い祭祀の場が残ります。</>
                  : lang === "zh" ? <>相傳熊野之神自神倉山降臨後，遷移至此地。<br/>寧靜的森林中，留存著紀州熊野古老的祭祀之地。</>
                  : <>Where the Kumano deities are said to have moved after first descending on Kamikura.<br/>A quiet forest, an ancient place of worship in Kishū-Kumano.</>
                }
              </p>
            </div>
          </div>

          <div className="otou-hero__bottom">
            <div className="otou-hero__date">
              <strong>≈ 2,500</strong>
              {t3("年前、神々の遷座", "years of recorded tradition", "年前，諸神遷座")}
            </div>
            <div>{t3("紀宝町指定文化財", "Cultural Property of Kihō Town", "紀寶町指定文化財")}</div>
          </div>
        </div>
      </section>

      {/* 概要・歴史・実用情報 */}
      <section className="otou-sec">
        <div className="otou-sec__inner">

          <article className="otou-prose">
            <div className="otou-prose__index">
              <span className="num">01</span>
              {t3("概要 / Outline", "01 / Outline", "概要 / Outline")}
            </div>
            <div className="otou-prose__body">
              <h3>{t3("紀州熊野、最も古い祭祀の地。", "An ancient place of Kumano worship.", "紀州熊野最古老的祭祀之地。")}</h3>
              <p>{t3("貴祢谷社は、三重県紀宝町にある熊野信仰ゆかりの古い神社です。", "Kinegadani-sha is an old shrine in Kihō Town, Mie Prefecture, deeply tied to the Kumano faith.", "貴祢谷社是位於三重縣紀寶町、與熊野信仰淵源深厚的古老神社。")}
              </p>
              <p>{t3("熊野三所権現（速玉大神・夫須美大神・家津御子大神）をお祀りしています。", "It enshrines the three Kumano deities — Hayatama, Fusumi, and Ketsu-mi-ko.", "供奉熊野三所權現（速玉大神、夫須美大神、家津御子大神）。")}
              </p>
              <div className="otou-prose__pull">{t3("境内からは古墳時代末期（約1,500年前）の土器も出土しており、熊野地方でもとくに古い祭祀の場とされています。", "Pottery from the late Kofun period (about 1,500 years ago) has been excavated on the grounds — among the oldest ritual sites in Kumano.", "境內曾出土古墳時代末期（約1,500年前）的土器，被視為熊野地區特別古老的祭祀場所。")}
              </div>
            </div>
          </article>

          <article className="otou-prose">
            <div className="otou-prose__index">
              <span className="num">02</span>
              {t3("歴史 / Heritage", "02 / Heritage", "歷史 / Heritage")}
            </div>
            <div className="otou-prose__body">
              <h3>{t3("神倉山から、貴祢谷へ。", "From Kamikura, to Kinegadani.", "從神倉山，到貴祢谷。")}</h3>
              <p>{t3("神代の頃、新宮の神倉山に降りた熊野の神が、約2,500年前にこの貴祢谷へ移ったと伝えられています。", "In the age of the gods, the Kumano deities are said to have descended on Mt. Kamikura in Shingū, then moved here to Kinegadani about 2,500 years ago.", "相傳在神話時代降臨於新宮神倉山的熊野之神，約2,500年前遷移至貴祢谷。")}
              </p>
              <p>{t3("約2,000年前には三所権現が熊野本宮へ遷座しました。さらに約1,900年前、熊野神が新宮へ移る際に、鵜殿の諸手船が神船を先導したと伝えられ、これが熊野速玉大社・御船祭の起源とも言われます。", "About 2,000 years ago, the three deities moved on to Kumano Hongū. Then about 1,900 years ago, when the Kumano god moved to Shingū, the morote-bune of Udono are said to have led the divine vessel — the origin of the Mifune Festival at Kumano Hayatama-Taisha.", "約2,000年前，三所權現遷座至熊野本宮。其後約1,900年前，熊野之神遷往新宮時，相傳由鵜殿的諸手船引導神船，據說這便是熊野速玉大社「御船祭」的起源。")}
              </p>
              <p className="muted">{t3("紀宝町指定文化財 / Designated cultural property of Kihō Town.", "Designated cultural property of Kihō Town.", "紀寶町指定文化財")}
              </p>
            </div>
          </article>

          <article className="otou-prose">
            <div className="otou-prose__index">
              <span className="num">03</span>
              {t3("実用情報 / Practical", "03 / Practical", "實用資訊 / Practical")}
            </div>
            <div className="otou-prose__body">
              <h3>{t3("静かな森のなかへ。", "A quiet forest visit.", "走進寧靜的森林。")}</h3>
              <p>{t3("三重県南牟婁郡紀宝町に鎮座しています。森のなかの石段を登った先に、社殿があります。", "Located in Kihō Town, Minamimuro District, Mie. The shrine stands at the top of a stone stairway through the forest.", "位於三重縣南牟婁郡紀寶町。沿著林中的石階而上，便可見到社殿。")}
              </p>
              <p className="muted">{t3("※詳しいアクセス・駐車場・参拝の作法は、現地にてご確認ください。", "Please check on-site for detailed access, parking and visiting customs.", "※詳細的交通方式、停車場與參拜禮儀，請於現場確認。")}
              </p>
            </div>
          </article>

        </div>
      </section>

      {/* KURAから */}
      <section className="otou-sec otou-sec--paper-deep">
        <div className="otou-sec__inner">
          <div className="otou-position">
            <div className="otou-position__media">
              <img loading="lazy" src="/web/kinegadani/kinegadani-ritual.webp" alt={window.kuraAlt("/web/kinegadani/kinegadani-ritual.webp", lang)} />
            </div>
            <div className="otou-position__copy">
              <div className="otou-prose__index" style={{ marginBottom: 22 }}>
                <span className="num">04</span>
                {t3("KURAから / From the inn", "04 / From the inn", "從KURA出發 / From the inn")}
              </div>
              <h3>{t3("新宮の対岸、車で渡って。", "Across the Kumano River.", "驅車渡河，前往新宮對岸。")}</h3>
              <p>{t3("貴祢谷社は、熊野川を渡った三重県側にあります。KURAから車でお出かけいただける距離です。", "Kinegadani-sha sits on the Mie side of the Kumano River. From KURA, it's a short drive across the bridge.", "貴祢谷社位於渡過熊野川後的三重縣一側，從KURA可開車前往。")}
              </p>
              <p>{t3("神倉神社（御燈祭）が「神が降りた地」、貴祢谷社が「神が移った地」。あわせてご参拝いただくと、熊野信仰のはじまりを順にたどることができます。", "Kamikura is where the gods descended; Kinegadani is where they moved. Visited together, you trace the beginning of the Kumano faith in order.", "神倉神社（御燈祭）是「諸神降臨之地」，貴祢谷社是「諸神遷移之地」。一同參拜，便能依序追溯熊野信仰的起源。")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline of the deities' migration */}
      <section className="otou-sec otou-sec--ink">
        <div className="otou-sec__inner">
          <div className="otou-prose__index" style={{ color: "rgba(244,239,232,.55)", marginBottom: 20 }}>
            <span className="num" style={{ color: "var(--paper)" }}>05</span>
            {t3("熊野の神々の道のり", "05 / The migration of the gods", "熊野諸神的足跡")}
          </div>
          <h3 style={{ fontFamily: "var(--mincho)", fontWeight: 500, fontSize: "clamp(28px, 3.4vw, 44px)", margin: "0 0 16px", letterSpacing: ".04em" }}>
            {t3("神倉山から、本宮、新宮へ。", "From Kamikura, to Hongū, to Shingū.", "從神倉山，到本宮，再到新宮。")}
          </h3>
          <p style={{ fontSize: 15, lineHeight: 1.95, color: "rgba(244,239,232,.7)", maxWidth: "60ch", margin: "0 0 clamp(40px, 5vw, 70px)" }}>
            {t3("伝承と出土資料から見えてくる、熊野の神々の遷座のあゆみです。", "The path of the Kumano deities, as told through tradition and archaeology.", "從傳說與出土資料中，看見熊野諸神遷座的歷程。")}
          </p>

          <ol className="otou-timeline">
            <li className="otou-timeline__item">
              <div className="otou-timeline__year">{t3("神代", "Mythic", "神話時代")}</div>
              <div className="otou-timeline__node"></div>
              <div className="otou-timeline__body">
                <h4>{t3("神倉山へ降臨", "Descent on Mt. Kamikura", "降臨神倉山")}</h4>
                <p>{t3("熊野の神が、新宮の神倉山に降りたと伝えられています。", "The Kumano deities are said to have descended on Mt. Kamikura in Shingū.", "相傳熊野之神降臨於新宮的神倉山。")}
                </p>
              </div>
            </li>
            <li className="otou-timeline__item is-here">
              <div className="otou-timeline__year">{t3("約2,500年前", "≈ 2,500 yrs", "約2,500年前")}</div>
              <div className="otou-timeline__node"></div>
              <div className="otou-timeline__body">
                <h4>{t3("貴祢谷へ遷座", "Moved to Kinegadani", "遷座至貴祢谷")}</h4>
                <p>{t3("神倉山から、この貴祢谷の地へ移り、三柱を二つの社殿に祀ったと伝わります。", "The deities are said to have moved here, and were enshrined in two halls.", "相傳從神倉山遷至貴祢谷，將三位神明供奉於兩座社殿。")}
                </p>
                <div className="otou-timeline__pin">{t3("← この地", "← Here", "← 此地")}</div>
              </div>
            </li>
            <li className="otou-timeline__item">
              <div className="otou-timeline__year">{t3("約2,000年前", "≈ 2,000 yrs", "約2,000年前")}</div>
              <div className="otou-timeline__node"></div>
              <div className="otou-timeline__body">
                <h4>{t3("熊野本宮へ", "On to Kumano Hongū", "前往熊野本宮")}</h4>
                <p>{t3("三所権現は、熊野本宮の地へ遷座しました。", "The three deities moved on to the site of Kumano Hongū Taisha.", "三所權現遷座至熊野本宮之地。")}
                </p>
              </div>
            </li>
            <li className="otou-timeline__item">
              <div className="otou-timeline__year">{t3("約1,900年前", "≈ 1,900 yrs", "約1,900年前")}</div>
              <div className="otou-timeline__node"></div>
              <div className="otou-timeline__body">
                <h4>{t3("新宮・速玉大社へ", "To Shingū / Hayatama Taisha", "前往新宮・速玉大社")}</h4>
                <p>{t3("熊野神が新宮へ移る際に、鵜殿の諸手船が神船を先導したとされ、これが速玉大社・御船祭の起源とも言われます。", "When the god moved to Shingū, the morote-bune of Udono are said to have led the divine vessel — the origin of the Mifune Festival.", "熊野之神遷往新宮時，相傳由鵜殿的諸手船引導神船，據說這便是速玉大社「御船祭」的起源。")}
                </p>
              </div>
            </li>
            <li className="otou-timeline__item">
              <div className="otou-timeline__year">{t3("約1,500年前", "≈ 1,500 yrs", "約1,500年前")}</div>
              <div className="otou-timeline__node"></div>
              <div className="otou-timeline__body">
                <h4>{t3("境内に祭祀の跡", "Continued ritual use", "境內的祭祀遺跡")}</h4>
                <p>{t3("古墳時代末期の土器が、貴祢谷社の境内から出土しています。", "Pottery from the late Kofun period has been excavated on the grounds.", "貴祢谷社境內曾出土古墳時代末期的土器。")}
                </p>
              </div>
            </li>
            <li className="otou-timeline__item is-now">
              <div className="otou-timeline__year">{t3("現在", "Today", "現在")}</div>
              <div className="otou-timeline__node"></div>
              <div className="otou-timeline__body">
                <h4>{t3("紀宝町指定文化財", "Cultural Property of Kihō", "紀寶町指定文化財")}</h4>
                <p>{t3("紀宝町の指定文化財として、地域の人々に大切に守られています。", "Designated as a cultural property by Kihō Town, cared for by the local community.", "作為紀寶町指定文化財，由當地居民悉心守護。")}
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* Sources & back */}
      <footer className="otou-foot">
        <div className="otou-foot__inner">
          <div>
            <h6>{t3("References · 出典", "References", "參考資料 · References")}</h6>
            <ul>
              <li><a href="https://www.town.kiho.lg.jp/tourisms/1714/" target="_blank" rel="noreferrer">{t3("貴祢谷社｜紀宝町", "Kinegadani-sha — Kihō Town", "貴祢谷社｜紀寶町（日文）")}</a></li>
              <li>{t3("現地案内板「紀州熊野 貴祢谷社略記」（貴祢谷社保存会）", "On-site signage by the Kinegadani-sha Preservation Society", "現場解說牌「紀州熊野 貴祢谷社略記」（貴祢谷社保存會）")}</li>
            </ul>
          </div>
          <div>
            <button className="otou-foot__back" onClick={onClose}>
              {t3("熊野古道KURA トップへ戻る", "Back to KURA", "返回熊野古道KURA首頁")}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

window.KinegadaniContent = KinegadaniContent;

/* ─────────────────────────────────────────────────────────────
   HAYATAMA — 熊野速玉大社 special page content
   ───────────────────────────────────────────────────────────── */
function HayatamaContent({ lang, onClose }) {
  const ja = lang === "ja";
  const t3 = (a, b, c) => lang === "ja" ? a : lang === "zh" ? c : b;
  return (
    <>
      {/* HERO */}
      <section className="otou-hero otou-hero--vermillion">
        <div className="otou-hero__img">
          <img loading="lazy" src="/web/hayatama/hayatama-torii-gate.webp" alt={window.kuraAlt("/web/hayatama/hayatama-torii-gate.webp", lang)} />
        </div>
        <div className="otou-hero__scrim"></div>

        <div className="otou-hero__shell">
          <div className="otou-hero__topmeta">
            <button className="otou-hero__back" onClick={onClose}>
              <span className="arrow">←</span> {t3("戻る", "Back", "返回")}
            </button>
            <span>Special · {t3("熊野速玉大社", "Hayatama-Taisha", "熊野速玉大社")}</span>
          </div>

          <div className="otou-hero__center">
            <div>
              <div className="otou-hero__eyebrow">
                <span className="rule"></span>
                <span className="vm">{t3("熊野三山の一社", "One of the three Kumano Grand Shrines", "熊野三山之一")}</span>
              </div>
              <h1 className="otou-hero__title">
                {ja ? <>熊野速玉大社<small style={{ display: "block", fontSize: ".42em", letterSpacing: ".4em", marginTop: 10, fontWeight: 400, opacity: .85 }}>はやたまたいしゃ</small></> : lang === "zh" ? "熊野速玉大社" : "Kumano Hayatama-Taisha"}
                <span className="small">{t3("Hayatama Taisha · Shingū", "熊野速玉大社 · 新宮", "Hayatama Taisha · 新宮")}</span>
              </h1>
              <p className="otou-hero__sub">
                {ja
                  ? <>神倉山のゴトビキ岩に祀られていた熊野の神を、この地にお迎えして造営されたと伝えられています（景行天皇58年遷座）。<br/>熊野三山のひとつで、世界遺産にも登録されています。</>
                  : lang === "zh" ? <>相傳為了迎接原本供奉於神倉山ゴトビキ岩的熊野之神而在此興建（景行天皇58年遷座）。<br/>熊野三山之一，並已列入世界遺產。</>
                  : <>The shrine built to enshrine the Kumano deities after their descent on Gotobiki-iwa.<br/>One of the three Kumano Grand Shrines, a UNESCO World Heritage site.</>}
              </p>
            </div>
          </div>

          <div className="otou-hero__bottom">
            <div className="otou-hero__date">
              <strong>世界遺産</strong>
              {t3("紀伊山地の霊場と参詣道", "Sacred Sites of the Kii Mountain Range", "紀伊山地的聖地與參拜道")}
            </div>
            <div>{t3("全國熊野神社總本宮", "Head shrine of all Kumano shrines", "日本全國熊野神社總本宮")}</div>
          </div>
        </div>
      </section>

      {/* 概要・御祭神 */}
      <section className="otou-sec">
        <div className="otou-sec__inner">

          <article className="otou-prose">
            <div className="otou-prose__index">
              <span className="num">01</span>
              {t3("概要 / Outline", "01 / Outline", "概要 / Outline")}
            </div>
            <div className="otou-prose__body">
              <h3>{t3("神倉山から、この地へ。", "From Kamikura, to this place.", "從神倉山，來到此地。")}</h3>
              <p>{t3("熊野速玉大社は、熊野三山の一社です。", "Kumano Hayatama-Taisha is one of the three Kumano Grand Shrines.", "熊野速玉大社是熊野三山之一。")}
              </p>
              <p>{t3("神倉山のゴトビキ岩に祀られていた熊野の神を、この地にお迎えして造営されたと伝えられています（景行天皇58年遷座）。神倉が「元宮」、速玉大社が「新宮」と呼ばれ、それが新宮市の地名の由来とも伝えられています。", "The shrine was founded to receive the Kumano deities who first descended on Gotobiki-iwa at Kamikura Shrine. Kamikura is called the 'old shrine', Hayatama-Taisha the 'new shrine' — the origin of the city's name, Shingū.", "相傳為了迎接原本供奉於神倉山ゴトビキ岩的熊野之神而在此興建（景行天皇58年遷座）。神倉被稱為「元宮」，速玉大社則稱為「新宮」，據說這也是新宮市地名的由來。")}
              </p>
              <div className="otou-prose__pull">
                {t3("2004年7月、世界遺産「紀伊山地の霊場と参詣道」の構成資産として登録されました。", "In July 2004 it was inscribed on the UNESCO World Heritage List as part of the Sacred Sites and Pilgrimage Routes in the Kii Mountain Range.", "2004年7月，作為世界遺產「紀伊山地的聖地與參拜道」的一部分列入名錄。")}
              </div>
            </div>
          </article>

          <article className="otou-prose">
            <div className="otou-prose__index">
              <span className="num">02</span>
              {t3("御祭神・見どころ / Highlights", "02 / Highlights", "御祭神・看點 / Highlights")}
            </div>
            <div className="otou-prose__body">
              <h3>{t3("夫婦神と、千年のナギ。", "A divine couple, and a thousand-year nagi tree.", "夫婦神，與千年竹柏。")}</h3>
              <p>{t3("熊野速玉大神と熊野夫須美大神の夫婦神をはじめ、十二神をお祀りしています。境内には樹齢約千年・平重盛の手植えと伝わるナギの大樹が立ち、国の天然記念物に指定されています。", "The shrine enshrines a divine couple — Hayatama and Fusumi — among twelve deities. In its grounds stands a nagi tree, said to be a thousand years old and planted by Taira no Shigemori, designated a National Natural Monument.", "供奉以熊野速玉大神與熊野夫須美大神這對夫婦神為首的十二神。境內聳立著樹齡約千年、相傳由平重盛親手栽種的竹柏（ナギ）大樹，獲指定為日本國家天然紀念物。")}
              </p>
              <p>{t3("ナギの木は夫婦円満・縁結びのご利益で知られ、葉を護符として持ち帰る参拝者も多くおられます。", "The tree is associated with marital harmony and matchmaking. Visitors often take a leaf home as a charm.", "竹柏以保佑夫妻圓滿、締結良緣而聞名，許多參拜者會將葉子當作護身符帶回。")}
              </p>
              <p>{t3("境内の熊野神宝館（1957年築）には、室町時代に奉納された蒔絵手箱や檜扇などの神宝、約一千二百点が収められています。", "The shrine's treasure house preserves about 1,200 sacred objects, including lacquered boxes and folding fans donated during the Muromachi period.", "境內的熊野神寶館（1957年興建）收藏了室町時代奉納的蒔繪手箱、檜扇等神寶約1,200件。")}
              </p>
            </div>
          </article>

          <article className="otou-prose">
            <div className="otou-prose__index">
              <span className="num">03</span>
              {t3("KURAから / From the inn", "03 / From the inn", "從KURA出發 / From the inn")}
            </div>
            <div className="otou-prose__body">
              <h3>{t3("KURAから、徒歩圏内。", "Within walking distance of KURA.", "從KURA步行可達。")}</h3>
              <p>{t3("KURAから徒歩でお越しいただける距離にあります。神倉神社（元宮）とあわせてお参りいただくと、熊野信仰のはじまりの順をたどっていただけます。", "Hayatama-Taisha is a short walk from KURA. Visit Kamikura Shrine (the old shrine) together, and you trace the founding of Kumano faith in order.", "從KURA步行即可抵達。與神倉神社（元宮）一同參拜，便能依序追溯熊野信仰的起源。")}
              </p>
            </div>
          </article>

        </div>
      </section>

      {/* Sources */}
      <footer className="otou-foot">
        <div className="otou-foot__inner">
          <div>
            <h6>{t3("References · 出典", "References", "參考資料 · References")}</h6>
            <ul>
              <li><a href="https://kumanohayatama.jp/" target="_blank" rel="noreferrer">{t3("熊野速玉大社 公式サイト", "Kumano Hayatama-Taisha (official)", "熊野速玉大社 官方網站（日文）")}</a></li>
              <li><a href="https://www.shinguu.jp/spots/detail/A0001" target="_blank" rel="noreferrer">{t3("熊野速玉大社｜新宮市観光協会", "Shingū Tourism Association", "熊野速玉大社｜新宮市觀光協會（日文）")}</a></li>
            </ul>
          </div>
          <div>
            <button className="otou-foot__back" onClick={onClose}>
              {t3("熊野古道KURA トップへ戻る", "Back to KURA", "返回熊野古道KURA首頁")}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

window.HayatamaContent = HayatamaContent;
