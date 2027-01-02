/* eslint-disable */
// ─────────────────────────────────────────────────────────────
// 熊野古道KURA — Variation A (Sei / 静謐)
// Bilingual content + components
// ─────────────────────────────────────────────────────────────

const { useState, useEffect, useRef, useMemo } = React;

/* ── JaP: phrase-wrap helper ─────────────────────────────────
   Splits at 、。 — each phrase is inline-block so the browser
   only breaks BETWEEN phrases, never inside one. */
function JaP({ children }) {
  const text = String(children == null ? "" : children);
  const parts = text.match(/[^、。，．！？]+[、。，．！？]?/g) || [text];
  return (
    <>
      {parts.map((p, i) => (
        <span key={i} className="ja-phrase" style={{ display: "inline-block" }}>{p}</span>
      ))}
    </>
  );
}

/* ── Trilingual inline helper: tri(lang, ja, en, zh) ─────────
   多くの箇所が `lang === "ja" ? X : Y` のべた書きだったため、
   繁体中文追加にあたり第3分岐をまとめて扱えるようにする。 */
function tri(lang, ja, en, zh) {
  if (lang === "ja") return ja;
  if (lang === "zh") return zh;
  return en;
}

/* ── Bilingual content ───────────────────────────────────── */
const C = {
  ja: {
    nav: [
      { id: "room",    label: "客室" },
      { id: "concept", label: "コンセプト" },
      { id: "nearby",  label: "神倉・速玉" },
      { id: "otou",    label: "御燈祭", overlay: "otou" },
      { id: "hayatama", label: "速玉大社", overlay: "hayatama" },
      { id: "kinegadani", label: "貴祢谷社", overlay: "kinegadani" },
      { id: "access",  label: "アクセス" },
      { id: "book",    label: "予約" },
    ],
    reserve: "予約",
    hero: {
      eyebrow: "和歌山県 新宮市 神倉",
      title1: "神倉山のふもと、",
      title2: "ひとときの休憩。",
      sub: "熊野古道を歩く方のための、ひのきの床板が美しい一棟貸しのゲストハウスです。",
      priceLbl: "素泊まり / 一棟1泊",
      scroll: "下へ"
    },
    sectionHead: {
      room: {
        index: "01 / 客室",
        title: "客室のご案内",
        titleEn: "The Room",
        lede: "ひのきの床板に整えた、落ち着いた一室です。"
      },
      concept: {
        index: "02 / コンセプト",
        title: "宿のコンセプト",
        titleEn: "Our Philosophy",
        lede: "清潔で静かにくつろげる空間を。"
      },
      usp: {
        index: "03 / 特徴",
        title: "当宿の特徴",
        titleEn: "Three Reasons to Stay",
        lede: "立地・設え・貸切。シンプルですが、確かな三つです。"
      },
      nearby: {
        index: "04 / 周辺",
        title: "周辺のご案内",
        titleEn: "Around the Inn",
        lede: "神倉神社や飲食店、コンビニまで徒歩圏内に揃っています。"
      },
      access: {
        index: "05 / アクセス",
        title: "アクセス",
        titleEn: "Getting Here",
        lede: "〒647-0015 和歌山県新宮市千穂1-8-5"
      },
      book: {
        index: "10 / 予約",
        title: "ご予約",
        titleEn: "Reserve",
        lede: "Airbnb・Booking.comからのご予約、または直接のお問い合わせを承ります。"
      }
    },
    room: {
      title: "ひと部屋まるごと、貸切で。",
      lede: "ひのきの床板を使用した、清潔で落ち着いた一室です。",
      body: [
        "1日1組さま限定、最大5〜6名様までご宿泊いただけます。",
        "ご家族・ご友人・グループ旅行に。ゆっくりとお過ごしいただけます。"
      ],
      stats: [
        { num: "1",        unit: "室",   lbl: "1日1組" },
        { num: "5–6",      unit: "名",   lbl: "最大収容" },
        { num: "¥12,000",  unit: "〜",   lbl: "素泊まり" }
      ],
      caption: "客室全景"
    },
    concept: {
      quote: ["清潔で静かに", "くつろげる空間。"],
      attrib: "",
      body: [
        "床材はヒノキを使用しました。寝具や水回りも、清潔に整えています。",
        "神倉山のふもとで、熊野古道を歩く方の拠点としてご利用いただけます。",
        "熊野古道の名に恥じない宿を目指しております。"
      ]
    },
    usp: [
      {
        num: "01",
        title: "神倉神社まで徒歩約5分",
        body: "熊野古道のはじまりの地とされる神倉神社まで、徒歩でおよそ5分。古道歩きの拠点としてお使いいただけます。",
        meta: "徒歩約5分",
        img: "/web/kamikura-shrine/view-1.webp"
      },
      {
        num: "02",
        title: "ひのきの床板",
        body: "床を全面ヒノキに張り替えました。素足でも過ごしやすく、足音が柔らかに響きます。",
        meta: "全面張替済",
        img: "/web/interior/room-living-1.webp"
      },
      {
        num: "03",
        title: "1日1組の貸切",
        body: "一棟まるごとをご予約のお客様だけでご利用いただけます。最大5〜6名様までご対応可能です。",
        meta: "5〜6名様",
        img: "/web/interior/room-overview.webp"
      }
    ],
    nearby: {
      featureTitle: "神倉神社",
      featureLabel: "ご紹介 · 神倉神社",
      featureBody: "神倉山のふもとから538段の石段を上った先に鎮座する古社です。ゴトビキ岩（巨岩）を御神体としてお祀りしています。熊野速玉大社の摂社で、熊野信仰の発祥地とされています。",
      featureDist: "徒歩 約5分",
      nagiTitle: "なぎの湯",
      nagiLabel: "お風呂 · 市民の銭湯",
      nagiBody: "なぎの湯は、新宮市の公衆浴場です。素泊まりの夜は、歩いて地元の銭湯へ。富士山の壁絵がある、昭和の嬉しさのあるお風呂です。",
      nagiDist: "徒歩 約15分",
      nagiHours: "16:00〜21:00（11、3月は 15:30〜20:30）",
      nagiClosed: "日曜・1/1・1/3・1/4休",
      nagiPrice: "大人 400円 / 中人 140円 / 小人 80円",
      cards: [
        { src: "/web/nearby/restaurant-tanukiya.webp", name: "たぬき屋",          dist: "徒歩2分",   desc: "うどん・そば・めはり寿司",  addr: "和歌山県新宮市千穂1-1-50",   tel: "0735-22-2978", hours: "11:00–20:00",        closed: "水曜休" },
        { src: "/web/nearby/restaurant-yokaya.webp",   name: "陽香屋",          dist: "徒歩2分",   desc: "ラーメン・深夜2時まで",   addr: "和歌山県新宮市千穂2-4-17",   tel: "0735-21-7920", hours: "11:30–13:30 / 17:30–2:00", closed: "月曜休" },
        { src: "/web/nearby/restaurant-matsusaka.webp", name: "ビフテキ松坂",     dist: "徒歩10分",  desc: "ステーキ・夜のみ",      addr: "和歌山県新宮市大橋通4-1-13", tel: "0735-22-9468", hours: "17:00–21:00",        closed: "—" },
        { src: "/web/nearby/restaurant-manten.webp",   name: "まんてん",           dist: "徒歩12分",  desc: "お好み焼き・鉄板焼き",       addr: "和歌山県新宮市新宮542-1",      tel: "0735-23-9277", hours: "—",                    closed: "日曜休" },
        { src: "/web/nearby/naka-kori.webp",           name: "仲氷店",            dist: "徒歩7分",   desc: "かき氷・年中無休",          addr: "和歌山県新宮市仲之町2-2-21",  tel: "—",            hours: "日中",                closed: "年中無休" },
        { src: "/web/nearby/familymart.webp",          name: "ファミリーマート 千穂三丁目店", dist: "徒歩3分", desc: "コンビニ、24時間",     addr: "和歌山県新宮市千穂3丁目",      tel: "—",            hours: "24時間",             closed: "—" },
        { src: "/web/nearby/shop-organic-marche.webp", name: "自然食品 コケコッコ",  dist: "徒歩3分",   desc: "無農薬野菜・天然酵母パン", addr: "和歌山県新宮市千穂1-1-45",   tel: "0735-23-0423", hours: "—",                    closed: "—" },
        { src: "/web/nearby/shop-liquor.webp",         name: "堀酒店",            dist: "徒歩4分",   desc: "酒店・地酒",            addr: "和歌山県新宮市千穂1-8-13",   tel: "0735-22-5353", hours: "～19:00",              closed: "—" }
      ]
    },
    access: {
      pin: ["熊野古道KURA", "和歌山県新宮市千穂1-8-5"],
      rows: [
        {
          label: "電車", letter: "Train",
          head: "JR紀勢本線「新宮駅」より",
          body: "駅から徒歩約15分（約1.2km）、またはバスで約6分です。"
        },
        {
          label: "バス", letter: "Bus",
          head: "熊野御坊南海バス「神倉神社前」",
          body: "宿のすぐ近くにバス停があります。運賃は200〜300円程度です。",
          table: true
        },
        {
          label: "車",   letter: "Car",
          head: "お車でお越しの方",
          body: "新宮南インターチェンジより約5分。東京方面からは熊野大迫インターチェンジより約35分。駐車場は基本1台、それ以上は要ご相談です。"
        }
      ],
      busTableHead: ["新宮駅 発", "神倉神社前 発"]
    },
    book: {
      channelTitle: "そのままご予約",
      channelSub: "Airbnb または Booking.com からお手続きいただけます",
      priceUnit: "素泊まり / 一棟1泊",
      cta: "Airbnbで予約する",
      ctaBooking: "Booking.comで予約する",
      airbnbUrl: "https://airbnb.jp/h/kumano-kodo-kura",
      bookingUrl: "https://www.booking.com/hotel/jp/kumanokodo-kura.ja.html",
      notes: ["チェックイン 15:00 〜 / チェックアウト 10:00"],
      formTitle: "直接のご予約・お問い合わせ",
      formSub: "ご質問・ご予約のご相談はこちらから。",
      telLabel: "お電話でのご予約",
      orForm: "または、下記フォームより",
      fields: {
        name: "お名前", email: "メールアドレス", ci: "ご到着日", co: "ご出発日",
        guests: "ご人数", msg: "ご質問・ご要望"
      },
      msgPlaceholder: "ご到着の時刻、巡礼のご予定、ご要望など、自由にお書きください。",
      submit: "お問い合わせを送る", sending: "送信中...", sent: "✓ 送信されました",
      sentNote: "空室確認のうえ、追ってご連絡いたします。",
      occupiedLegend: "満室・ご予約済み",
      errorRequired: "必須項目が未入力です。",
      errorQuestion: "ご質問の内容をお書きください。",
      errorDates: "カレンダーで、ご到着日とご出発日をお選びください。お決まりでない場合は「日程は未定です」にチェックを入れてください。",
      errorEmail: "メールアドレスの形式が正しくありません。",
      errorSend: "送信に失敗しました。お手数ですが、お電話（090-1484-0536）または info@kumano-kodo-kura.com までご連絡ください。"
    },
    otou: {
      eyebrow: "特設ページ",
      title: "御燈祭",
      sub: "宿の目の前、神倉神社で行われる火祭り。毎年二月六日の夜。",
      cta: "御燈祭 特設ページへ",
      date: "2 / 6 · 毎年"
    },
    kinegadani: {
      eyebrow: "特設ページ",
      title: "貴祢谷社",
      sub: "神倉山を降りた熊野の神が、のちに移ったと伝わる古社。静かな森のなかへ。",
      cta: "貴祢谷社 特設ページへ",
      date: "三重・紀宝町"
    },
    footer: {
      location: "所在地",
      sitemap: "サイトマップ",
      contact: "ご連絡先",
      cred: "© 2027 熊野古道KURA",
      tagline: "新宮にて。",
      licenseLabel: "営業情報",
      licenseType: "旅館業（簡易宿所）",
      licenseNumber: "許可番号：和歌山県指令新保衛第 20-7 号"
    }
  },
  en: {
    nav: [
      { id: "room",    label: "Room" },
      { id: "concept", label: "Philosophy" },
      { id: "nearby",  label: "Shrines" },
      { id: "otou",    label: "Fire Festival", overlay: "otou" },
      { id: "hayatama", label: "Hayatama-Taisha", overlay: "hayatama" },
      { id: "kinegadani", label: "Kinegadani-sha", overlay: "kinegadani" },
      { id: "access",  label: "Access" },
      { id: "book",    label: "Reserve" },
    ],
    reserve: "Reserve",
    hero: {
      eyebrow: "Wakayama · Shingū · Kamikura",
      title1: "A quiet rest,",
      title2: "at the foot of Mt. Kamikura.",
      sub: "A private whole-house guesthouse with hinoki cypress floors, for those walking the Kumano Kodō.",
      priceLbl: "Room only · Per night",
      scroll: "Scroll"
    },
    sectionHead: {
      room: {
        index: "01 / Room",
        title: "The Room",
        titleEn: "客室のご案内",
        lede: "A calm room with hinoki-wood floors."
      },
      concept: {
        index: "02 / Philosophy",
        title: "Our Philosophy",
        titleEn: "宿のコンセプト",
        lede: "We prize cleanliness and comfort over display."
      },
      usp: {
        index: "03 / Why Stay",
        title: "Three Reasons to Stay",
        titleEn: "当宿の特徴",
        lede: "Location, craft, and exclusivity — three simple promises."
      },
      nearby: {
        index: "04 / Neighborhood",
        title: "Around the Inn",
        titleEn: "周辺のご案内",
        lede: "Kamikura Shrine, restaurants, and shops — all within walking distance."
      },
      access: {
        index: "05 / Access",
        title: "Getting Here",
        titleEn: "アクセス",
        lede: "1-8-5 Chiho, Shingū, Wakayama 647-0015, Japan"
      },
      book: {
        index: "10 / Reserve",
        title: "Reserve",
        titleEn: "ご予約",
        lede: "Reserve via Airbnb or Booking.com, or send us a direct enquiry."
      }
    },
    room: {
      title: "The whole room is yours.",
      lede: "A clean, calm room with hinoki cypress floors.",
      body: [
        "One party per day, up to five or six guests.",
        "Suited to families, friends, or groups. Settle in and take your time."
      ],
      stats: [
        { num: "1",      unit: "room",  lbl: "One party / day" },
        { num: "5–6",    unit: "guests", lbl: "Maximum" },
        { num: "¥12,000", unit: "~",    lbl: "Room only" }
      ],
      caption: "Room overview"
    },
    concept: {
      quote: ["A clean, quiet", "place to rest."],
      attrib: "",
      body: [
        "The floors are laid in hinoki cypress. The bedding and washroom are kept clean and simple.",
        "At the foot of Mt. Kamikura, the house serves as a base for those walking the Kumano Kodō.",
        "We aim to be a guesthouse worthy of the name of the Kumano Kodō."
      ]
    },
    usp: [
      {
        num: "01",
        title: "5 minutes to Kamikura Shrine",
        body: "About a five-minute walk to Kamikura Shrine, said to be the starting point of the Kumano Kodō. A natural base for the pilgrimage.",
        meta: "≈ 5 min walk",
        img: "/web/kamikura-shrine/view-1.webp"
      },
      {
        num: "02",
        title: "Hinoki wood floors",
        body: "All floors have been re-laid in hinoki. Pleasant underfoot, even barefoot.",
        meta: "100% renewed",
        img: "/web/interior/room-living-1.webp"
      },
      {
        num: "03",
        title: "One party per day",
        body: "The whole room is yours alone — up to five or six guests per booking, no shared spaces, no compromise.",
        meta: "Up to 6 guests",
        img: "/web/interior/room-overview.webp"
      }
    ],
    nearby: {
      featureTitle: "Kamikura Shrine",
      featureLabel: "Featured · Kamikura",
      featureBody: "An ancient shrine reached by 538 stone steps from the foot of Mt. Kamikura. It enshrines Gotobiki-iwa, a great rock, as its sacred body. A subordinate shrine of Kumano Hayatama-Taisha, it is regarded as the birthplace of Kumano faith.",
      featureDist: "5 minutes on foot",
      nagiTitle: "Nagi-no-yu",
      nagiLabel: "Bath · Public sentō",
      nagiBody: "Nagi-no-yu is Shingū's public bathhouse. Our stays are room-only, so in the evening, walk over to the local bath: an old-style sentō with a Mt. Fuji wall painting.",
      nagiDist: "15 min walk",
      nagiHours: "16:00–21:00 (Nov–Mar 15:30–20:30)",
      nagiClosed: "Closed Sundays · Jan 1, 3, 4",
      nagiPrice: "Adults ¥400 / Ages 6–12 ¥140 / under 6 ¥80",
      cards: [
        { src: "/web/nearby/restaurant-tanukiya.webp", name: "Tanukiya",         dist: "2 min walk",  desc: "Udon, soba, mehari-zushi", addr: "1-1-50 Chiho, Shingū",        tel: "0735-22-2978", hours: "11:00–20:00",        closed: "Wed" },
        { src: "/web/nearby/restaurant-yokaya.webp",   name: "Yōkaya",          dist: "2 min walk",  desc: "Ramen, until 2 am",       addr: "2-4-17 Chiho, Shingū",        tel: "0735-21-7920", hours: "11:30–13:30 / 17:30–2:00", closed: "Mon" },
        { src: "/web/nearby/restaurant-matsusaka.webp", name: "Matsusaka",       dist: "10 min walk", desc: "Steak, dinner only",      addr: "4-1-13 Ōhashi-dōri, Shingū", tel: "0735-22-9468", hours: "17:00–21:00",        closed: "—" },
        { src: "/web/nearby/naka-kori.webp",           name: "Naka-kōri-ten",     dist: "7 min walk",  desc: "Shaved ice, open year-round", addr: "2-2-21 Nakanochō, Shingū",   tel: "—",            hours: "Daytime",            closed: "Open daily" },
        { src: "/web/nearby/restaurant-manten.webp",   name: "Manten",           dist: "12 min walk", desc: "Okonomiyaki",             addr: "542-1 Shingū, Shingū",       tel: "0735-23-9277", hours: "—",                    closed: "Sun" },
        { src: "/web/nearby/familymart.webp",          name: "FamilyMart Chiho 3-chome", dist: "3 min walk", desc: "Convenience, 24h",  addr: "Chiho 3-chōme, Shingū",       tel: "—",            hours: "24h",                  closed: "—" },
        { src: "/web/nearby/shop-organic-marche.webp", name: "Cocekokko",        dist: "3 min walk",  desc: "Organic produce & bakery", addr: "1-1-45 Chiho, Shingū",       tel: "0735-23-0423", hours: "—",                    closed: "—" },
        { src: "/web/nearby/shop-liquor.webp",         name: "Hori Sake Shop",    dist: "4 min walk",  desc: "Local sake & spirits",    addr: "1-8-13 Chiho, Shingū",       tel: "0735-22-5353", hours: "– 19:00",            closed: "—" }
      ]
    },
    access: {
      pin: ["Kumano Kodō KURA", "1-8-5 Chiho, Shingū"],
      rows: [
        {
          label: "Train", letter: "Train",
          head: "From Shingū Station (JR Kisei Line)",
          body: "About 15 minutes on foot from the station (1.2 km), or roughly 6 minutes by bus."
        },
        {
          label: "Bus", letter: "Bus",
          head: "Kamikura-jinja-mae stop (Kumano Gobo Nankai Bus)",
          body: "The bus stop is right beside the inn. Fares are around ¥200–300.",
          table: true
        },
        {
          label: "Car",   letter: "Car",
          head: "Arriving by car",
          body: "About 5 min from Shingū-Minami IC; about 35 min from Kumano-Ōsako IC (from the Tokyo direction). One on-site parking space; please ask in advance for two or more cars."
        }
      ],
      busTableHead: ["From Shingū Stn.", "From Kamikura Stop"]
    },
    book: {
      channelTitle: "Reserve directly",
      channelSub: "Book via Airbnb or Booking.com",
      priceUnit: "Room only / per night",
      cta: "Reserve on Airbnb",
      ctaBooking: "Reserve on Booking.com",
      airbnbUrl: "https://airbnb.jp/h/kumano-kodo-kura",
      bookingUrl: "https://www.booking.com/hotel/jp/kumanokodo-kura.en-gb.html",
      notes: ["Check-in 15:00 / Check-out 10:00"],
      formTitle: "Direct booking & enquiries",
      formSub: "Questions and booking requests welcome.",
      telLabel: "By phone",
      orForm: "Or use the form below",
      fields: {
        name: "Name", email: "Email", ci: "Check-in", co: "Check-out",
        guests: "Guests", msg: "Notes / Requests"
      },
      msgPlaceholder: "Arrival time, pilgrimage plans, or anything else we should know.",
      submit: "Send enquiry", sending: "Sending...", sent: "✓ Sent",
      sentNote: "We'll check availability and get back to you.",
      occupiedLegend: "Booked / unavailable",
      errorRequired: "Please fill in all required fields.",
      errorQuestion: "Please write your question.",
      errorDates: "Please choose your dates on the calendar, or tick “Dates not decided yet”.",
      errorEmail: "Please enter a valid email address.",
      errorSend: "Something went wrong. Please call us at +81 90-1484-0536 or email info@kumano-kodo-kura.com."
    },
    otou: {
      eyebrow: "Special page",
      title: "Otō Matsuri Fire Festival",
      sub: "A 1,400-year-old fire festival on the steps of Kamikura Shrine — right in front of the inn. Held every February 6, at night.",
      cta: "Open the special page",
      date: "Feb 6 · annually"
    },
    kinegadani: {
      eyebrow: "Special page",
      title: "Kinegadani Shrine",
      sub: "Where the Kumano deities are said to have moved after first descending on Kamikura. An ancient ritual site, in a quiet forest.",
      cta: "Open the special page",
      date: "Kihō, Mie"
    },
    footer: {
      location: "Location",
      sitemap: "Sitemap",
      contact: "Contact",
      cred: "© 2027 Kumano Kodō KURA",
      tagline: "Shingū, Japan.",
      licenseLabel: "Business License",
      licenseType: "Inn Business Act – Simple Lodging",
      licenseNumber: "Permit No. Shin-ho-ei 20-7 (Wakayama Pref.)"
    }
  },
  zh: {
    nav: [
      { id: "room",    label: "客房" },
      { id: "concept", label: "理念" },
      { id: "nearby",  label: "神倉・速玉" },
      { id: "otou",    label: "御燈祭", overlay: "otou" },
      { id: "hayatama", label: "速玉大社", overlay: "hayatama" },
      { id: "kinegadani", label: "貴祢谷社", overlay: "kinegadani" },
      { id: "access",  label: "交通方式" },
      { id: "book",    label: "預訂" },
    ],
    reserve: "預訂",
    hero: {
      eyebrow: "日本和歌山縣 新宮市 神倉",
      title1: "神倉山山腳下，",
      title2: "片刻的休憩。",
      sub: "專為走熊野古道的旅人打造，檜木地板美麗典雅的整棟出租民宿。",
      priceLbl: "純住宿 / 每晚",
      scroll: "向下捲動"
    },
    sectionHead: {
      room: {
        index: "01 / 客房",
        title: "客房介紹",
        titleEn: "客室のご案内",
        lede: "以檜木地板打造，沉靜舒適的客房。"
      },
      concept: {
        index: "02 / 理念",
        title: "民宿理念",
        titleEn: "宿のコンセプト",
        lede: "清潔而安靜的休憩空間。"
      },
      usp: {
        index: "03 / 特色",
        title: "本宿三大特色",
        titleEn: "当宿の特徴",
        lede: "地點、用心與獨享——簡單，卻真實不虛的三件事。"
      },
      nearby: {
        index: "04 / 周邊",
        title: "周邊介紹",
        titleEn: "周辺のご案内",
        lede: "神倉神社、餐廳、便利商店，皆在步行可達的範圍內。"
      },
      access: {
        index: "05 / 交通方式",
        title: "交通方式",
        titleEn: "アクセス",
        lede: "〒647-0015 日本和歌山縣新宮市千穗1-8-5"
      },
      book: {
        index: "10 / 預訂",
        title: "立即預訂",
        titleEn: "ご予約",
        lede: "歡迎透過Airbnb或Booking.com預訂，或直接向我們洽詢。"
      }
    },
    room: {
      title: "整間客房，僅供您獨享。",
      lede: "以檜木地板打造，乾淨沉靜的整棟空間。",
      body: [
        "每日僅接待一組客人，最多可入住5〜6位。",
        "適合家庭、朋友或團體旅行，盡情悠閒地享受。"
      ],
      stats: [
        { num: "1",       unit: "室", lbl: "一日一組" },
        { num: "5–6",     unit: "位", lbl: "最大人數" },
        { num: "¥12,000", unit: "起", lbl: "純住宿" }
      ],
      caption: "客房全景"
    },
    concept: {
      quote: ["清潔而安靜的", "休憩空間。"],
      attrib: "",
      body: [
        "地板全面採用檜木材質，寢具與衛浴也都保持整潔。",
        "位於神倉山山腳下，可作為走熊野古道旅人的落腳據點。",
        "我們期許成為一間不辱熊野古道之名的民宿。"
      ]
    },
    usp: [
      {
        num: "01",
        title: "步行約5分鐘至神倉神社",
        body: "步行約5分鐘即可抵達傳說中熊野古道起點的神倉神社，是探訪古道的絕佳據點。",
        meta: "步行約5分鐘",
        img: "/web/kamikura-shrine/view-1.webp"
      },
      {
        num: "02",
        title: "檜木地板",
        body: "地板已全面重新鋪設為檜木材質，赤腳踩踏也十分舒適，腳步聲亦格外柔和。",
        meta: "全面翻新",
        img: "/web/interior/room-living-1.webp"
      },
      {
        num: "03",
        title: "一日一組獨享",
        body: "整間客房僅供預訂的客人使用，最多可容納5〜6位貴賓。",
        meta: "最多6位",
        img: "/web/interior/room-overview.webp"
      }
    ],
    nearby: {
      featureTitle: "神倉神社",
      featureLabel: "介紹 · 神倉神社",
      featureBody: "從神倉山山腳拾級而上538階石梯後，便可見這座古老神社。供奉巨岩「ゴトビキ岩」為御神體，為熊野速玉大社的攝社，被視為熊野信仰的發源地。",
      featureDist: "步行約5分鐘",
      nagiTitle: "凪之湯",
      nagiLabel: "澡堂 · 市民錢湯",
      nagiBody: "凪之湯是新宮市的公共澡堂。純住宿的夜晚，不妨步行前往當地錢湯泡個湯——這是一間帶有富士山壁畫、充滿懷舊氣息的澡堂。",
      nagiDist: "步行約15分鐘",
      nagiHours: "16:00〜21:00（11月、3月為15:30〜20:30）",
      nagiClosed: "週日、1/1、1/3、1/4公休",
      nagiPrice: "大人400日圓 / 中人140日圓 / 小孩80日圓",
      cards: [
        { src: "/web/nearby/restaurant-tanukiya.webp", name: "狸屋",             dist: "步行2分鐘",  desc: "烏龍麵・蕎麥麵・目張壽司",   addr: "日本和歌山縣新宮市千穗1-1-50",   tel: "0735-22-2978", hours: "11:00–20:00",        closed: "週三公休" },
        { src: "/web/nearby/restaurant-yokaya.webp",   name: "陽香屋",           dist: "步行2分鐘",  desc: "拉麵・營業至凌晨2點",       addr: "日本和歌山縣新宮市千穗2-4-17",   tel: "0735-21-7920", hours: "11:30–13:30 / 17:30–2:00", closed: "週一公休" },
        { src: "/web/nearby/restaurant-matsusaka.webp", name: "松坂牛排",        dist: "步行10分鐘", desc: "牛排・僅晚間營業",         addr: "日本和歌山縣新宮市大橋通4-1-13", tel: "0735-22-9468", hours: "17:00–21:00",        closed: "—" },
        { src: "/web/nearby/restaurant-manten.webp",   name: "萬天",             dist: "步行12分鐘", desc: "大阪燒・鐵板燒",           addr: "日本和歌山縣新宮市新宮542-1",    tel: "0735-23-9277", hours: "—",                    closed: "週日公休" },
        { src: "/web/nearby/naka-kori.webp",           name: "仲冰店",           dist: "步行7分鐘",  desc: "刨冰・全年無休",           addr: "日本和歌山縣新宮市仲之町2-2-21", tel: "—",            hours: "白天營業",           closed: "全年無休" },
        { src: "/web/nearby/familymart.webp",          name: "全家便利商店 千穗三丁目店", dist: "步行3分鐘", desc: "便利商店，24小時",      addr: "日本和歌山縣新宮市千穗3丁目",     tel: "—",            hours: "24小時",             closed: "—" },
        { src: "/web/nearby/shop-organic-marche.webp", name: "天然食品 Kokekokko", dist: "步行3分鐘", desc: "無農藥蔬菜・天然酵母麵包", addr: "日本和歌山縣新宮市千穗1-1-45",   tel: "0735-23-0423", hours: "—",                    closed: "—" },
        { src: "/web/nearby/shop-liquor.webp",         name: "堀酒店",           dist: "步行4分鐘",  desc: "酒鋪・在地酒",             addr: "日本和歌山縣新宮市千穗1-8-13",   tel: "0735-22-5353", hours: "～19:00",              closed: "—" }
      ]
    },
    access: {
      pin: ["熊野古道KURA", "日本和歌山縣新宮市千穗1-8-5"],
      rows: [
        {
          label: "電車", letter: "Train",
          head: "從JR紀勢本線「新宮站」出發",
          body: "從車站步行約15分鐘（約1.2公里），或搭巴士約6分鐘。"
        },
        {
          label: "巴士", letter: "Bus",
          head: "熊野御坊南海巴士「神倉神社前」站",
          body: "巴士站就在民宿附近。車資約200〜300日圓。",
          table: true
        },
        {
          label: "自駕", letter: "Car",
          head: "自行開車前來",
          body: "從新宮南交流道約5分鐘。從東京方向前來，經熊野大迫交流道約35分鐘。停車位基本為1個，如需更多請事先洽詢。"
        }
      ],
      busTableHead: ["新宮站發車", "神倉神社前發車"]
    },
    book: {
      channelTitle: "直接預訂",
      channelSub: "可透過Airbnb或Booking.com辦理",
      priceUnit: "純住宿 / 每晚",
      cta: "透過Airbnb預訂",
      ctaBooking: "透過Booking.com預訂",
      airbnbUrl: "https://airbnb.jp/h/kumano-kodo-kura",
      bookingUrl: "https://www.booking.com/hotel/jp/kumanokodo-kura.en-gb.html",
      notes: ["入住 15:00〜 / 退房 10:00"],
      formTitle: "直接預約・洽詢",
      formSub: "如有任何問題或預訂需求，歡迎由此洽詢。",
      telLabel: "電話預約",
      orForm: "或使用下方表單",
      fields: {
        name: "姓名", email: "電子郵件", ci: "入住日期", co: "退房日期",
        guests: "人數", msg: "問題・需求"
      },
      msgPlaceholder: "抵達時間、朝聖行程、或其他需要告知的事項，歡迎自由填寫。",
      submit: "送出洽詢", sending: "傳送中...", sent: "✓ 已送出",
      sentNote: "確認空房狀況後，將盡快與您聯繫。",
      occupiedLegend: "已預訂・無法選擇",
      errorRequired: "請填寫所有必填欄位。",
      errorQuestion: "請填寫您的問題。",
      errorDates: "請在日曆上選擇抵達日與離開日；若尚未決定，請勾選「日期未定」。",
      errorEmail: "請輸入正確格式的電子郵件地址。",
      errorSend: "傳送失敗，敬請來電（+81 90-1484-0536）或來信 info@kumano-kodo-kura.com。"
    },
    otou: {
      eyebrow: "特別介紹",
      title: "御燈祭",
      sub: "就在民宿眼前的神倉神社所舉行的火祭，已有1400年歷史。每年二月六日夜晚舉行。",
      cta: "前往御燈祭專頁",
      date: "2 / 6 · 每年"
    },
    kinegadani: {
      eyebrow: "特別介紹",
      title: "貴祢谷社",
      sub: "相傳熊野諸神自神倉山下山後，曾遷移至此的古老神社，坐落於靜謐的森林之中。",
      cta: "前往貴祢谷社專頁",
      date: "三重縣・紀寶町"
    },
    footer: {
      location: "所在地",
      sitemap: "網站地圖",
      contact: "聯絡方式",
      cred: "© 2027 熊野古道KURA",
      tagline: "於新宮。",
      licenseLabel: "營業資訊",
      licenseType: "旅館業（簡易旅宿）",
      licenseNumber: "許可編號：和歌山縣指令新保衛第20-7號"
    }
  }
};

const BUS_FROM = [];
const BUS_TO   = [];

const ROOM_IMAGES = [
  { src: "/web/interior/room-overview.webp",  ja: "客室全景",      en: "Overview",     zh: "客房全景" },
  { src: "/web/interior/room-living-1.webp",  ja: "居間",          en: "Living",       zh: "客廳" },
  { src: "/web/interior/room-bedroom.webp",   ja: "ヒノキの床",    en: "Hinoki floor", zh: "檜木地板" },
  { src: "/web/interior/room-kitchen.webp",   ja: "キッチン",      en: "Kitchen",      zh: "廚房" },
  { src: "/web/interior/room-washroom.webp",  ja: "洗面",          en: "Washroom",     zh: "洗手台" },
  { src: "/web/interior/room-bath.webp",      ja: "シャワー",      en: "Shower",       zh: "淋浴間" },
  { src: "/web/interior/room-toilet.webp",    ja: "お手洗い",      en: "Lavatory",     zh: "廁所" },
  { src: "/web/interior/room-view.webp",      ja: "眺め",          en: "View",         zh: "景色" },
];

// ── 写真の説明の文字（読み上げと画像検索用。写っている物だけを書く） ──
const KURA_ALT = {
  "/web/kamikura-shrine/view-1.webp": ["神倉神社の朱色の社殿の軒先と、眼下に広がる新宮の街と海", "Vermilion eaves of Kamikura Shrine above the town of Shingū and the sea", "神倉神社的朱紅屋簷，以及山下的新宮市街與大海"],
  "/web/kamikura-shrine/view-2.webp": ["神倉神社の大岩のそばから見下ろす新宮の街並み", "Shingū seen from beside the great rock at Kamikura Shrine", "從神倉神社巨岩旁俯瞰新宮市街"],
  "/web/concept/concept-room-dark.webp": ["ベッドとソファを置いた板張りの部屋の線画", "Line drawing of a wood-floored room with a bed and a sofa", "擺放床與沙發的木地板房間線稿"],
  "/web/hayatama/hayatama-torii-gate.webp": ["熊野速玉大社の朱塗りの鳥居と、木立の中へ続く参道", "Vermilion torii of Kumano Hayatama Taisha and the path into the trees", "熊野速玉大社的朱紅鳥居與通往林間的參道"],
  "/web/nagi-no-yu/nagi-no-yu-bath.webp": ["なぎの湯の浴室。タイル張りの湯船と富士山の壁絵", "Bathing room of Nagi-no-yu with tiled tubs and a Mt. Fuji wall painting", "Nagi-no-yu 浴室，磁磚浴池與富士山壁畫"],
  "/web/festival/otou-matsuri.webp": ["御燈祭の夜、鳥居の前で松明を掲げる大勢の上り子", "Crowd holding up burning torches before a torii on the night of the Otō Matsuri", "御燈祭之夜，眾多參加者在鳥居前高舉火把"],
  "/web/kinegadani/kinegadani-shrine.webp": ["森の中の貴祢谷社。狛犬のあいだを社へ上る石段", "Kinegadani Shrine in the forest, stone steps rising between guardian statues", "林中的貴祢谷社，石階從狛犬之間通往神社"],
  "/web/kinegadani/kinegadani-ritual.webp": ["貴祢谷社の前に立つ、白衣と緋袴の巫女", "Shrine maiden in white and scarlet before Kinegadani Shrine", "身穿白衣緋袴、站在貴祢谷社前的巫女"],
  "/web/interior/room-overview.webp": ["ヒノキの床の客室。革のソファとベッド2台", "Guest room with hinoki floors, a leather sofa and two beds", "檜木地板客房，皮沙發與兩張床"],
  "/web/interior/room-living-1.webp": ["窓ぎわの食卓と椅子、ベッド、ソファ", "Dining table by the window with a bed and a sofa", "窗邊的餐桌椅、床與沙發"],
  "/web/interior/room-bedroom.webp": ["広く張られたヒノキの床と、奥のソファとベッド", "Wide hinoki floor with the sofa and beds beyond", "寬敞的檜木地板，後方是沙發與床"],
  "/web/interior/room-kitchen.webp": ["冷蔵庫、電子レンジ、コンロ、流しのあるキッチン", "Kitchen with refrigerator, microwave, stove and sink", "設有冰箱、微波爐、爐具與水槽的廚房"],
  "/web/interior/room-washroom.webp": ["木枠の丸い鏡が掛かった洗面台", "Washbasin with a wood-framed mirror", "掛有木框鏡子的洗手台"],
  "/web/interior/room-bath.webp": ["シャワー室", "Shower room", "淋浴間"],
  "/web/interior/room-toilet.webp": ["お手洗い", "Toilet", "廁所"],
  "/web/interior/room-view.webp": ["宿の外の眺め。青空と緑の山", "View outside: blue sky and a green hill", "屋外景色，藍天與綠山"],
};
function kuraAlt(src, lang) {
  const a = KURA_ALT[src] || ["", "", ""], l = lang || document.documentElement.lang || "ja";
  return l === "en" ? a[1] : l.slice(0, 2) === "zh" ? a[2] : a[0];
}
window.kuraAlt = kuraAlt;

/* ── helper to render JA/ZH text with phrase wrap, EN as plain ── */
function L({ lang, children }) {
  if (lang === "ja" || lang === "zh") return <JaP>{children}</JaP>;
  return <>{children}</>;
}

/* ── Logo mark (uses transparent-bg PNG of just the icon) ─── */
function LogoMark({ size = 30 }) {
  return (
    <img
      src="/logo/icon-only.png"
      alt=""
      aria-hidden="true"
      style={{
        height: size,
        width: "auto",
        objectFit: "contain",
        display: "block"
      }}
    />
  );
}

/* ── Full logo composition (text + icon — used in concept) ─ */
function FullLogo({ color = "var(--moss)" }) {
  return (
    <svg viewBox="0 0 320 380" width="100%" aria-label="熊野古道KURA" style={{ display: "block" }}>
      {/* 熊野古道 */}
      <text x="160" y="52" textAnchor="middle" fontFamily='"Shippori Mincho", "Noto Serif JP", serif'
            fontWeight="500" fontSize="22" letterSpacing="14" fill={color}>
        熊 野 古 道
      </text>
      {/* horizontal divider */}
      <line x1="134" y1="74" x2="186" y2="74" stroke={color} strokeWidth="1.2" />
      {/* KURA */}
      <text x="160" y="166" textAnchor="middle" fontFamily='"Cormorant Garamond", Georgia, serif'
            fontWeight="400" fontSize="76" letterSpacing="10" fill={color}>
        KURA
      </text>
      {/* Icon */}
      <g transform="translate(74, 220)" fill="none" stroke={color} strokeWidth="2.5"
         strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 96 L62 32 L84 60 L102 38 L138 96" />
        <path d="M2 76 L40 76" />
        <path d="M4 84 L38 84" />
        <path d="M12 84 L12 116" />
        <path d="M30 84 L30 116" />
        <path d="M34 116 C 54 114, 64 104, 80 106 S 106 122, 138 116" />
        <path d="M140 110 L148 96 L156 110 Z M142 104 L148 96 L154 104 M148 110 L148 124" />
        <path d="M156 116 L162 104 L168 116 Z M158 110 L162 104 L166 110 M162 116 L162 128" />
      </g>
    </svg>
  );
}

/* ── Header ───────────────────────────────────────────────── */
function Header({ lang, setLang, onOpenSpecial, onOpenMenu }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const c = C[lang];
  return (
    <header className={"k-header" + (scrolled ? " is-scrolled" : "")}>
      <a href="#top" className="k-header__mark">
        <LogoMark />
        <div>
          <div>KURA</div>
          <div className="ja">熊野古道</div>
        </div>
      </a>
      <nav className="k-header__nav">
        {c.nav.map(n => (
          n.overlay
            ? <button key={n.id} type="button" onClick={() => onOpenSpecial(n.overlay)} className="k-header__nav-otou">{n.label}</button>
            : <a key={n.id} href={"#" + n.id}>{n.label}</a>
        ))}
      </nav>
      <div className="k-header__right">
        <div className="k-langtoggle">
          <button onClick={() => setLang("ja")} className={lang === "ja" ? "is-active" : ""}>JA</button>
          <span>/</span>
          <button onClick={() => setLang("en")} className={lang === "en" ? "is-active" : ""}>EN</button>
          <span>/</span>
          <button onClick={() => setLang("zh")} className={lang === "zh" ? "is-active" : ""}>中</button>
        </div>
        <a href="#book" className="k-cta-pill">{c.reserve}</a>
        <button className="k-header__burger" aria-label="menu" onClick={onOpenMenu}><span></span></button>
      </div>
    </header>
  );
}

/* ── Hero ─────────────────────────────────────────────────── */
function Hero({ layout = "fullbleed", lang }) {
  const c = C[lang].hero;
  const line1 = c.title1;
  const line2 = c.title2;
  // build char list with split marker
  const allChars = useMemo(() => [...Array.from(line1), "\n", ...Array.from(line2)], [line1, line2]);
  return (
    <section className="k-hero" data-hero={layout} id="top">
      <div className="k-hero__media">
        <img src="/web/kamikura-shrine/view-1.webp" alt={kuraAlt("/web/kamikura-shrine/view-1.webp", lang)} />
      </div>
      <div className="k-hero__scrim"></div>
      {lang === "ja" && <div className="k-hero__vertical">熊野古道、神倉</div>}

      <div className="k-hero__shell">
        <div className="k-hero__topmeta">
          <span>Kumano Kodō KURA · Wakayama · Shingū</span>
          <span>1·8·5 Chiho, Shingū</span>
        </div>

        <div className="k-hero__center">
          <div>
            <div className="k-hero__eyebrow"><span className="rule"></span> {c.eyebrow}</div>
            <h1 className="k-hero__title">
              {allChars.map((ch, i) => (
                ch === "\n"
                  ? <br key={"br" + i} />
                  : <span className="ch" key={i} style={{ animationDelay: (0.4 + i * 0.05) + "s" }}>
                      {ch === " " ? "\u00A0" : ch}
                    </span>
              ))}
            </h1>
            <p className="k-hero__sub"><L lang={lang}>{c.sub}</L></p>
          </div>
        </div>

        <div className="k-hero__bottom">
          <div className="k-hero__scroll">
            <span>{c.scroll}</span>
            <span className="line"></span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Section head ─────────────────────────────────────────── */
function SecHead({ data, lang }) {
  return (
    <div className="k-sec__head reveal">
      <div>
        <div className="k-sec__index">{data.index}</div>
        <h2 className="k-sec__title">
          <L lang={lang}>{data.title}</L>
          <em>{data.titleEn}</em>
        </h2>
      </div>
      <p className="k-sec__lede"><L lang={lang}>{data.lede}</L></p>
    </div>
  );
}

/* ── Room ─────────────────────────────────────────────────── */
function RoomSection({ lang, layout = "strip", onOpen }) {
  const c = C[lang];
  const r = c.room;
  return (
    <section className="ed-section" id="room">
      <div className="ed-inner">
        <div className="ed-head reveal">
          <div className="ed-head__left">
            <div className="ed-head__num"><span className="num">01</span><span className="sep">/</span>Room</div>
            <h2 className="ed-head__ja"><L lang={lang}>{c.sectionHead.room.title}</L></h2>
          </div>
          <p className="ed-head__lede"><L lang={lang}>{c.sectionHead.room.lede}</L></p>
        </div>

        <div className="ed-media reveal" onClick={() => onOpen(0)} style={{ cursor: "zoom-in" }}>
          <img loading="lazy" src={ROOM_IMAGES[0].src} alt={kuraAlt(ROOM_IMAGES[0].src, lang)} />
        </div>

        <div className="ed-body reveal">
          <div className="ed-body__copy">
            <p><L lang={lang}>{r.lede}</L></p>
            {r.body.map((p, i) => <p key={i}><L lang={lang}>{p}</L></p>)}
          </div>
          <div className="ed-body__aside">
            <div className="ed-meta">
              <div className="ed-meta__row">
                <span className="ed-meta__lbl">{tri(lang, "1日1組", "Daily", "一日一組")}</span>
                <span className="ed-meta__val">{tri(lang, "一棟貸し・最大5〜6名", "Whole house · up to 5–6", "整棟出租・最多5〜6位")}</span>
              </div>
              <div className="ed-meta__row">
                <span className="ed-meta__lbl">{tri(lang, "素泊まり", "Room only", "純住宿")}</span>
                <span className="ed-meta__val"><span className="price">¥12,000</span>〜</span>
              </div>
              <div className="ed-meta__row">
                <span className="ed-meta__lbl">{tri(lang, "床材", "Floors", "地板材質")}</span>
                <span className="ed-meta__val">{tri(lang, "ヒノキ・全面張替", "Hinoki, fully renewed", "檜木・全面翻新")}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="k-room__strip" data-rooms={layout} style={{ marginTop: "clamp(40px, 5vw, 70px)" }}>
          {ROOM_IMAGES.map((img, i) => (
            <button key={i} onClick={() => onOpen(i)} aria-label={tri(lang, img.ja, img.en, img.zh)} className={i === 0 ? "is-first" : ""}>
              <div className="k-room__strip__media"><img loading="lazy" src={img.src} alt={kuraAlt(img.src, lang)} /></div>
              <div className="k-room__strip__cap">
                <span className="ja">{tri(lang, img.ja, img.en, img.zh)}</span>
                <span className="i">{String(i + 1).padStart(2, "0")} / {String(ROOM_IMAGES.length).padStart(2, "0")}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Lightbox ────────────────────────────────────────────── */
function Lightbox({ open, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, onPrev, onNext]);
  return (
    <div className={"k-lightbox" + (open ? " is-open" : "")} onClick={onClose}>
      <button className="k-lightbox__close" onClick={onClose}>Close</button>
      <button className="k-lightbox__nav prev" onClick={(e) => { e.stopPropagation(); onPrev(); }}>Prev</button>
      <button className="k-lightbox__nav next" onClick={(e) => { e.stopPropagation(); onNext(); }}>Next</button>
      {open && <img src={ROOM_IMAGES[index].src} alt={kuraAlt(ROOM_IMAGES[index].src)} onClick={(e) => e.stopPropagation()} />}
    </div>
  );
}

/* ── Concept ──────────────────────────────────────────────── */
function ConceptSection({ lang }) {
  const c = C[lang];
  const k = c.concept;
  return (
    <section className="ed-section ed-section--alt" id="concept" data-tone="moss">
      <div className="ed-inner">
        <div className="ed-head reveal">
          <div className="ed-head__left">
            <div className="ed-head__num"><span className="num">02</span><span className="sep">/</span>Philosophy</div>
            <h2 className="ed-head__ja"><L lang={lang}>{c.sectionHead.concept.title}</L></h2>
          </div>
          <p className="ed-head__lede"><L lang={lang}>{c.sectionHead.concept.lede}</L></p>
        </div>

        <div className="ed-media ed-media--dark reveal">
          <img loading="lazy" src="/web/concept/concept-room-dark.webp" alt={kuraAlt("/web/concept/concept-room-dark.webp", lang)} />
        </div>

        <div className="ed-body reveal">
          <div className="ed-body__copy">
            <blockquote className="quote">
              <L lang={lang}>{k.quote[0]}</L>
              <br />
              <L lang={lang}>{k.quote[1]}</L>
            </blockquote>
            {k.attrib && <div className="attrib">{k.attrib}</div>}
            {k.body.map((p, i) => <p key={i}><L lang={lang}>{p}</L></p>)}
          </div>
          <div className="ed-body__aside"></div>
        </div>
      </div>
    </section>
  );
}

/* ── Intro Film（コンセプト直後の映像セクション）─────────── */
/* ── 近づいた時だけ読み込む枠（動画・地図） ── */
function NearFrame({ src, ...rest }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (near) return;
    if (!("IntersectionObserver" in window)) { setNear(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some(e => e.isIntersecting)) setNear(true); }, { rootMargin: "600px 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near]);
  return <iframe ref={ref} src={near ? src : undefined} {...rest}></iframe>;
}

function IntroFilm({ lang }) {
  const VID = "RxxfyDZjkes";
  const src = `https://www.youtube-nocookie.com/embed/${VID}?autoplay=1&mute=1&loop=1&playlist=${VID}&controls=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1&fs=0`;
  return (
    <section className="k-sec k-film" aria-label={tri(lang, "館内の映像", "Film", "館內影片")}>
      <div className="k-sec__inner">
        <div className="k-film__head reveal">
          <span className="k-film__eyebrow">{tri(lang, "館内の映像", "Film", "館內影片")}</span>
        </div>
        <div className="k-film__frame reveal">
          <NearFrame
            src={src}
            title={tri(lang, "館内の映像", "Inn film", "館內影片")}
            allow="autoplay; encrypted-media; picture-in-picture"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

/* ── Kamikura / Nagi / Shops blocks (ex-Nearby) ─────────── */
function KamikuraBlock({ lang }) {
  const c = C[lang];
  const n = c.nearby;
  return (
    <section className="ed-section" id="nearby" data-tone="stone">
      <div className="ed-inner">
        <div className="ed-head reveal">
          <div className="ed-head__left">
            <div className="ed-head__num"><span className="num">03</span><span className="sep">/</span>Kamikura Shrine</div>
            <h2 className="ed-head__ja">{n.featureTitle}</h2>
          </div>
          <p className="ed-head__lede">{tri(lang, "熊野信仰の発祥地。", "The birthplace of Kumano faith.", "熊野信仰的發源地。")}</p>
        </div>
        <div className="ed-media reveal">
          <img loading="lazy" src="/web/kamikura-shrine/view-2.webp" alt={kuraAlt("/web/kamikura-shrine/view-2.webp", lang)} style={{ objectPosition: "center 40%" }} />
        </div>
        <div className="ed-body reveal">
          <div className="ed-body__copy">
            <p><L lang={lang}>{n.featureBody}</L></p>
          </div>
          <div className="ed-body__aside">
            <div className="ed-meta">
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "距離", "Distance", "距離")}</span><span className="ed-meta__val">{n.featureDist}</span></div>
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "石段", "Steps", "石階")}</span><span className="ed-meta__val">538</span></div>
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "御神体", "Sacred body", "御神體")}</span><span className="ed-meta__val">{tri(lang, "ゴトビキ岩", "Gotobiki-iwa", "神體巨岩")}</span></div>
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "御祭神", "Deities", "御祭神")}</span><span className="ed-meta__val">{tri(lang, "天照大神・高倉下命", "Amaterasu, Takakuraji", "天照大神・高倉下命")}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HayatamaBlock({ lang, onOpenSpecial }) {
  const ja = lang === "ja";
  return (
    <section className="ed-section ed-section--alt" data-tone="vermillion">
      <div className="ed-inner">
        <div className="ed-head reveal">
          <div className="ed-head__left">
            <div className="ed-head__num"><span className="num">04</span><span className="sep">/</span>Hayatama-Taisha</div>
            <h2 className="ed-head__ja">{tri(lang, "熊野速玉大社", "Hayatama-Taisha", "熊野速玉大社")}</h2>
          </div>
          <p className="ed-head__lede">{tri(lang, "熊野三山の一社、世界遺産。", "One of the three Kumano Grand Shrines · World Heritage", "熊野三山之一，世界遺產。")}</p>
        </div>
        <div className="ed-media reveal" onClick={() => onOpenSpecial("hayatama")} style={{ cursor: "pointer" }}>
          <img loading="lazy" src="/web/hayatama/hayatama-torii-gate.webp" alt={kuraAlt("/web/hayatama/hayatama-torii-gate.webp", lang)} style={{ objectPosition: "center 30%" }} />
        </div>
        <div className="ed-body reveal">
          <div className="ed-body__copy">
            <p>{tri(lang,
              "神倉山のゴトビキ岩に祀られていた熊野の神を、この地にお迎えして造営されたと伝わります。神倉が「元宮」、速玉大社が「新宮」と呼ばれ、それが新宮市の地名の由来とも伝えられます。",
              "Built to receive the Kumano deities who were enshrined on Gotobiki-iwa at Mt. Kamikura. Kamikura is the 'old shrine', Hayatama-Taisha the 'new shrine' — the origin of the city's name, Shingū.",
              "相傳為了迎接原本供奉於神倉山ゴトビキ岩的熊野諸神而建。神倉被稱為「元宮」，速玉大社則為「新宮」，這也是新宮市地名的由來。")}</p>
          </div>
          <div className="ed-body__aside">
            <button className="ed-cta" type="button" onClick={() => onOpenSpecial("hayatama")}>
              {tri(lang, "速玉大社 特設ページへ", "Open the special page", "前往速玉大社專頁")} <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function NagiBlock({ lang }) {
  const c = C[lang];
  const n = c.nearby;
  return (
    <section className="ed-section" data-tone="indigo">
      <div className="ed-inner">
        <div className="ed-head reveal">
          <div className="ed-head__left">
            <div className="ed-head__num"><span className="num">05</span><span className="sep">/</span>Nagi-no-yu</div>
            <h2 className="ed-head__ja">{n.nagiTitle}</h2>
          </div>
          <p className="ed-head__lede">{tri(lang, "歩いていける、市民の銭湯。", "The local public bathhouse, on foot.", "步行可達的市民澡堂。")}</p>
        </div>
        <div className="ed-media reveal">
          <img loading="lazy" src="/web/nagi-no-yu/nagi-no-yu-bath.webp" alt={kuraAlt("/web/nagi-no-yu/nagi-no-yu-bath.webp", lang)} />
        </div>
        <div className="ed-body reveal">
          <div className="ed-body__copy">
            <p><L lang={lang}>{n.nagiBody}</L></p>
          </div>
          <div className="ed-body__aside">
            <div className="ed-meta">
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "距離", "Distance", "距離")}</span><span className="ed-meta__val">{n.nagiDist}</span></div>
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "営業", "Hours", "營業時間")}</span><span className="ed-meta__val">{n.nagiHours}</span></div>
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "定休", "Closed", "公休日")}</span><span className="ed-meta__val">{n.nagiClosed}</span></div>
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "料金", "Fee", "費用")}</span><span className="ed-meta__val">{n.nagiPrice}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OtouBlock({ lang, onOpenSpecial }) {
  const o = C[lang].otou;
  return (
    <section className="ed-section ed-section--ink" data-tone="fire">
      <div className="ed-inner">
        <div className="ed-head reveal">
          <div className="ed-head__left">
            <div className="ed-head__num"><span className="num">06</span><span className="sep">/</span>Otō Matsuri</div>
            <h2 className="ed-head__ja">{o.title}</h2>
          </div>
          <p className="ed-head__lede">{o.date}</p>
        </div>
        <div className="ed-media reveal" onClick={() => onOpenSpecial("otou")} style={{ cursor: "pointer" }}>
          <img loading="lazy" src="/web/festival/otou-matsuri.webp" alt={kuraAlt("/web/festival/otou-matsuri.webp", lang)} />
        </div>
        <div className="ed-body reveal">
          <div className="ed-body__copy">
            <p><L lang={lang}>{o.sub}</L></p>
          </div>
          <div className="ed-body__aside">
            <button className="ed-cta ed-cta--ghost" type="button" onClick={() => onOpenSpecial("otou")}>
              {o.cta} <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function KinegadaniBlock({ lang, onOpenSpecial }) {
  const k = C[lang].kinegadani;
  return (
    <section className="ed-section" data-tone="forest">
      <div className="ed-inner">
        <div className="ed-head reveal">
          <div className="ed-head__left">
            <div className="ed-head__num"><span className="num">07</span><span className="sep">/</span>Kinegadani-sha</div>
            <h2 className="ed-head__ja">{k.title}</h2>
          </div>
          <p className="ed-head__lede">{k.date}</p>
        </div>
        <div className="ed-media reveal" onClick={() => onOpenSpecial("kinegadani")} style={{ cursor: "pointer" }}>
          <img loading="lazy" src="/web/kinegadani/kinegadani-shrine.webp" alt={kuraAlt("/web/kinegadani/kinegadani-shrine.webp", lang)} />
        </div>
        <div className="ed-body reveal">
          <div className="ed-body__copy">
            <p><L lang={lang}>{k.sub}</L></p>
          </div>
          <div className="ed-body__aside">
            <button className="ed-cta" type="button" onClick={() => onOpenSpecial("kinegadani")}>
              {k.cta} <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShopsBlock({ lang }) {
  const cards = C[lang].nearby.cards;
  const [hovered, setHovered] = useState(null);
  const [autoIdx, setAutoIdx] = useState(0);
  const [modalIdx, setModalIdx] = useState(null);

  // Auto slideshow when nothing is hovered
  useEffect(() => {
    if (hovered != null) return;
    const t = setInterval(() => setAutoIdx(i => (i + 1) % cards.length), 3000);
    return () => clearInterval(t);
  }, [hovered, cards.length]);

  const handleClick = (i) => { setModalIdx(i); };
  const shownIdx = hovered != null ? hovered : autoIdx;
  const modal = modalIdx != null ? cards[modalIdx] : null;

  return (
    <section className="ed-section ed-section--alt" data-tone="warm">
      <div className="ed-inner">
        <div className="ed-head reveal">
          <div className="ed-head__left">
            <div className="ed-head__num"><span className="num">08</span><span className="sep">/</span>Around</div>
            <h2 className="ed-head__ja">{tri(lang, "周辺の飲食と買物", "Eat & shop nearby", "周邊飲食與購物")}</h2>
          </div>
          <p className="ed-head__lede">{tri(lang, "徒歩圏内のお店です。", "Shops within walking distance.", "步行範圍內的店家。")}</p>
        </div>

        <div className="ed-shops__wrap">
          <ul className="ed-shops__list reveal">
            {cards.map((card, i) => (
              <li key={i}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => handleClick(i)}
                  className={hovered === i ? "is-hover" : ""}>
                <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="name">{card.name}</span>
                <span className="cat">{card.desc}</span>
                <span className="dist">{card.dist}</span>
                <span className="go" aria-hidden="true">→</span>
              </li>
            ))}
          </ul>
          <div className="ed-shops__preview is-visible">
            {cards.map((card, i) => (
              <div key={i} className={"ed-shops__preview-card" + (shownIdx === i ? " is-on" : "")}>
                <div className="ed-shops__preview-media">
                  <img loading="lazy" src={card.src} alt={card.name} />
                </div>
                <div className="ed-shops__preview-meta">
                  <div className="name">{card.name}</div>
                  <div className="sub">{card.desc} · {card.dist}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={"ed-shops__modal" + (modalIdx != null ? " is-open" : "")} onClick={() => setModalIdx(null)}>
        <button className="ed-shops__modal-close" onClick={() => setModalIdx(null)} aria-label="close">
          <span></span><span></span>
        </button>
        <div className="ed-shops__modal-inner" onClick={(e) => e.stopPropagation()}>
          {modal && (
            <>
              <div className="ed-shops__modal-media">
                <img loading="lazy" src={modal.src} alt={modal.name} />
              </div>
              <div className="ed-shops__modal-body">
                <h4>{modal.name}</h4>
                <div className="meta">{modal.desc} · {modal.dist}</div>
                {(modal.hours !== "—" || modal.closed !== "—" || modal.tel !== "—") && (
                  <ul className="ed-shops__modal-meta">
                    {modal.addr && <li><span>{tri(lang, "住所", "Address", "地址")}</span>{modal.addr}</li>}
                    {modal.hours && modal.hours !== "—" && <li><span>{tri(lang, "営業", "Hours", "營業時間")}</span>{modal.hours}</li>}
                    {modal.closed && modal.closed !== "—" && <li><span>{tri(lang, "定休", "Closed", "公休日")}</span>{modal.closed}</li>}
                    {modal.tel && modal.tel !== "—" && <li><span>{tri(lang, "電話", "Tel", "電話")}</span><a href={"tel:" + modal.tel.replace(/-/g, "")}>{modal.tel}</a></li>}
                  </ul>
                )}
                <a className="ed-cta" href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((modal.name || "") + " " + (modal.addr || "和歌山県新宮市"))} target="_blank" rel="noreferrer">
                  {tri(lang, "Googleマップで開く", "Open in Google Maps", "在Google地圖開啟")} <span className="arrow">→</span>
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* (NearbySection removed — split into KamikuraBlock, NagiBlock, ShopsBlock) */

/* ── Access ───────────────────────────────────────────────── */
function AccessSection({ lang }) {
  const c = C[lang];
  const a = c.access;
  return (
    <section className="ed-section" id="access">
      <div className="ed-inner">
        <div className="ed-head reveal">
          <div className="ed-head__left">
            <div className="ed-head__num"><span className="num">09</span><span className="sep">/</span>Access</div>
            <h2 className="ed-head__ja">{c.sectionHead.access.title}</h2>
          </div>
          <p className="ed-head__lede">{c.sectionHead.access.lede}</p>
        </div>

        <div className="ed-media reveal" style={{ aspectRatio: "16/8", background: "var(--ink)" }}>
          <NearFrame
            src="https://maps.google.com/maps?q=%E5%92%8C%E6%AD%8C%E5%B1%B1%E7%9C%8C%E6%96%B0%E5%AE%AE%E5%B8%82%E5%8D%83%E7%A9%821-8-5&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy" title="map"
            style={{ width: "100%", height: "100%", border: 0, filter: "grayscale(.3) contrast(1.02)" }} />
          <div className="ed-media__cap" style={{ background: "var(--paper)", color: "var(--ink)", borderLeft: "3px solid var(--vermillion)", paddingLeft: 12 }}>
            {a.pin[0]} · {a.pin[1]}
          </div>
        </div>

        <div className="ed-body reveal">
          <div className="ed-body__copy">
            {a.rows.map((row, i) => (
              <div key={i} style={{ paddingBottom: 18, marginBottom: 18, borderBottom: "1px solid var(--hairline)" }}>
                <div style={{ fontFamily: "var(--serif-en)", fontSize: 11, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--moss)", marginBottom: 8 }}>{row.letter}{row.label !== row.letter ? "  ·  " + row.label : ""}</div>
                <h5 style={{ fontFamily: "var(--mincho)", fontSize: 16, margin: "0 0 6px", letterSpacing: ".06em", fontWeight: 500 }}><L lang={lang}>{row.head}</L></h5>
                <p style={{ fontSize: 14, lineHeight: 1.85, color: "var(--ink-soft)", margin: 0 }}><L lang={lang}>{row.body}</L></p>
                {row.table && (
                  <p style={{ fontSize: 13, lineHeight: 1.8, color: "var(--ink-soft)", margin: "10px 0 0" }}>
                    {tri(lang, "運行時刻は熊野御坊南海バスの公式時刻表をご確認ください。", "Please check the official Kumano Gobo Nankai Bus timetable for departure times.", "詳細發車時刻請參閱熊野御坊南海巴士官方時刻表。")}
                  </p>
                )}
              </div>
            ))}
          </div>
          <div className="ed-body__aside">
            <div className="ed-meta">
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "住所", "Address", "地址")}</span><span className="ed-meta__val">{a.pin[1]}</span></div>
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "駐車場", "Parking", "停車場")}</span><span className="ed-meta__val">{tri(lang, "1台（要相談）", "1 car (ask for more)", "1個車位（如需更多請洽詢）")}</span></div>
              <div className="ed-meta__row"><span className="ed-meta__lbl">{tri(lang, "最寄駅", "Station", "最近車站")}</span><span className="ed-meta__val">{tri(lang, "JR新宮駅", "Shingū (JR)", "JR新宮站")}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── kura-app 連携設定 ────────────────────────────────────────
   availability は公開・認証不問。submitInquiry は低権限トークンのみで
   ゲート（台帳の管理パスワードは一切ここに置かない）。 */
const KURA_API_URL = "https://script.google.com/macros/s/AKfycbya86LLxu2tq-8br3eWhjcyC0bd1yfkIPD7YR60fATxC1DX5k24xAI7Bs0cmDFNnOE6/exec";
const KURA_INQUIRY_TOKEN = "f077906f2106403184700ecaffb92293";

function fmtYmd(d) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}
function sameDay(a, b) { return a && b && fmtYmd(a) === fmtYmd(b); }
function startOfDay(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
function addMonths(d, n) { return new Date(d.getFullYear(), d.getMonth() + n, 1); }

/* ── 空室カレンダー（チェックイン・チェックアウトの範囲選択） ─── */
function AvailabilityCalendar({ lang, checkin, checkout, onPick, occupied }) {
  const today = startOfDay(new Date());
  const [viewMonth, setViewMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const weekdays = tri(lang, ["日", "月", "火", "水", "木", "金", "土"], ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], ["日", "一", "二", "三", "四", "五", "六"]);

  const isOccupied = (d) => occupied.has(fmtYmd(d));
  const isPastOrOccupied = (d) => d < today || isOccupied(d);
  const rangeHasOccupied = (from, to) => {
    const d = new Date(from);
    while (d < to) { if (isOccupied(d)) return true; d.setDate(d.getDate() + 1); }
    return false;
  };

  // その夜は埋まっていても、朝に出発する日としては選べる
  const okAsCheckout = (d) => checkin && !checkout && d > checkin && isOccupied(d) && !rangeHasOccupied(checkin, d);

  const handleClick = (d) => {
    if (okAsCheckout(d)) { onPick(checkin, d); return; }
    if (isPastOrOccupied(d)) return;
    if (!checkin || (checkin && checkout)) { onPick(d, null); return; }
    // checkin だけある状態
    if (d <= checkin) { onPick(d, null); return; }
    if (rangeHasOccupied(checkin, d)) { onPick(d, null); return; } // 間に予約済みの夜があれば選び直し
    onPick(checkin, d);
  };

  const year = viewMonth.getFullYear(), month = viewMonth.getMonth();
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(year, month, day));

  const monthLabel = viewMonth.toLocaleDateString(tri(lang, "ja-JP", "en-US", "zh-TW"), { year: "numeric", month: "long" });

  return (
    <div className="k-inquiry__cal reveal" data-delay="200">
      <div className="k-inquiry__cal-head">
        <button type="button" className="k-inquiry__cal-nav" aria-label={tri(lang, "前の月", "Previous month", "上個月")}
                onClick={() => setViewMonth(addMonths(viewMonth, -1))}>‹</button>
        <span className="k-inquiry__cal-month" key={year + "-" + month}>{monthLabel}</span>
        <button type="button" className="k-inquiry__cal-nav" aria-label={tri(lang, "次の月", "Next month", "下個月")}
                onClick={() => setViewMonth(addMonths(viewMonth, 1))}>›</button>
      </div>
      <div className="k-inquiry__cal-weekdays">
        {weekdays.map((w) => <span key={w}>{w}</span>)}
      </div>
      <div className="k-inquiry__cal-grid" key={year + "-" + month}>
        {cells.map((d, i) => {
          if (!d) return <span key={i} className="k-inquiry__cal-cell k-inquiry__cal-cell--empty" />;
          const disabled = isPastOrOccupied(d) && !okAsCheckout(d);
          const isCheckin = sameDay(d, checkin);
          const isCheckout = sameDay(d, checkout);
          const inRange = checkin && checkout && d > checkin && d < checkout;
          const cls = [
            "k-inquiry__cal-cell",
            disabled && !isCheckin && !isCheckout ? "is-disabled" : "",
            isOccupied(d) ? "is-occupied" : "",
            isCheckin || isCheckout ? "is-selected" : "",
            inRange ? "is-inrange" : "",
          ].filter(Boolean).join(" ");
          return (
            <button key={i} type="button" className={cls} disabled={disabled && !isCheckin && !isCheckout}
                    onClick={() => handleClick(d)}>
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <div className="k-inquiry__cal-legend">
        <span className="k-inquiry__cal-legend-dot" /> {C[lang].book.occupiedLegend}
      </div>
    </div>
  );
}

/* ── 直接お問い合わせフォーム ─────────────────────────────── */
function DirectInquiryForm({ lang }) {
  const b = C[lang].book;
  const [checkin, setCheckin] = useState(null);
  const [checkout, setCheckout] = useState(null);
  const [occupied, setOccupied] = useState(() => new Set());
  const [form, setForm] = useState({ name: "", email: "", phone: "", guests: "", message: "" });
  const [undecided, setUndecided] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errMsg, setErrMsg] = useState("");
  const doneRef = useRef(null), calRef = useRef(null);

  useEffect(() => {
    fetch(KURA_API_URL + "?action=availability")
      .then((r) => r.json())
      .then((json) => {
        if (json && json.ok && json.data && json.data.occupiedNights) {
          setOccupied(new Set(json.data.occupiedNights));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (status !== "sent") return;
    // 送信後は入力欄が消えてページが縮むので、「送信されました」を画面の中央に出す
    if (doneRef.current) { doneRef.current.scrollIntoView({ block: "center" }); doneRef.current.focus({ preventScroll: true }); }
  }, [status]);

  const onPick = (ci, co) => { setCheckin(ci); setCheckout(co); setUndecided(false); };

  const handleField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    // ハニーポット：見えない項目に何か入っていたら黙って成功扱いにする
    if (form._hp) { setStatus("sent"); return; }

    if (!undecided && (!checkin || !checkout)) {
      setStatus("error"); setErrMsg(b.errorDates);
      if (calRef.current) calRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    if (!form.name.trim() || !form.email.trim()) {
      setStatus("error"); setErrMsg(b.errorRequired); return;
    }
    if (undecided && !form.message.trim()) { setStatus("error"); setErrMsg(b.errorQuestion); return; }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setStatus("error"); setErrMsg(b.errorEmail); return;
    }

    setStatus("sending");
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        checkin: undecided ? "" : fmtYmd(checkin),
        checkout: undecided ? "" : fmtYmd(checkout),
        lang: lang,
        guests: form.guests.trim(),
        message: form.message.trim(),
      };
      const url = new URL(KURA_API_URL);
      url.searchParams.set("action", "submitInquiry");
      url.searchParams.set("token", KURA_INQUIRY_TOKEN);
      url.searchParams.set("payload", JSON.stringify(payload));
      const res = await fetch(url.toString());
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || "failed");
      setStatus("sent");
    } catch (err) {
      setStatus("error"); setErrMsg(b.errorSend);
    }
  };

  if (status === "sent") {
    return (
      <div className="k-inquiry k-inquiry--done reveal is-in" ref={doneRef} tabIndex={-1} role="status" style={{ outline: "none" }}>
        <div className="k-inquiry__done-mark"><span>✓</span></div>
        <p className="k-inquiry__done-text">{b.sent}</p>
        <p className="k-inquiry__done-note">{b.sentNote}</p>
      </div>
    );
  }

  return (
    <div className="k-inquiry">
      <h3 className="k-inquiry__title reveal">{b.formTitle}</h3>
      <p className="k-inquiry__sub reveal" data-delay="100">{b.formSub}</p>

      <a
        className="k-inquiry__phone reveal"
        data-delay="150"
        href="tel:+819014840536"
        onClick={() => {
          if (typeof window !== "undefined" && typeof window.gtag === "function") {
            window.gtag("event", "click_booking", { channel: "phone", language: lang });
          }
        }}
      >
        <span className="k-inquiry__phone-label">{b.telLabel}</span>
        <span className="k-inquiry__phone-num">090-1484-0536</span>
      </a>
      <div className="k-inquiry__or reveal" data-delay="150"><span>{b.orForm}</span></div>

      <div className="k-inquiry__grid">
        <div ref={calRef}>
        <AvailabilityCalendar lang={lang} checkin={checkin} checkout={checkout} onPick={onPick} occupied={occupied} />
        {status === "error" && errMsg === b.errorDates && <p className="k-inquiry__error" role="alert" style={{ marginTop: 14 }}>{errMsg}</p>}
        </div>

        <form className="k-inquiry__form reveal" data-delay="300" onSubmit={handleSubmit}>
          <div className="k-inquiry__dates">
            <div className="k-inquiry__date">
              <span className="k-inquiry__date-label">{b.fields.ci}{undecided ? "" : " *"}</span>
              <span className="k-inquiry__date-value">{checkin && !undecided ? fmtYmd(checkin) : "—"}</span>
            </div>
            <div className="k-inquiry__date">
              <span className="k-inquiry__date-label">{b.fields.co}{undecided ? "" : " *"}</span>
              <span className="k-inquiry__date-value">{checkout && !undecided ? fmtYmd(checkout) : "—"}</span>
          </div>
            <label className="k-inquiry__undecided">
              <input type="checkbox" checked={undecided} onChange={(e) => { setUndecided(e.target.checked); if (status === "error") setStatus("idle"); }} />
              <span>{tri(lang, "日程は未定です（ご質問のみ）", "Dates not decided yet (question only)", "日期未定（僅洽詢）")}</span>
            </label>
          </div>

          <label className="k-inquiry__field">
            <span>{b.fields.name} *</span>
            <input type="text" required value={form.name} onChange={handleField("name")} autoComplete="name" />
          </label>
          <label className="k-inquiry__field">
            <span>{b.fields.email} *</span>
            <input type="email" required value={form.email} onChange={handleField("email")} autoComplete="email" />
          </label>
          <label className="k-inquiry__field">
            <span>{b.fields.guests}</span>
            <input type="number" min="1" max="6" value={form.guests} onChange={handleField("guests")} inputMode="numeric" />
          </label>
          <label className="k-inquiry__field">
            <span>{tri(lang, "電話番号（任意）", "Phone (optional)", "電話號碼（選填）")}</span>
            <input type="tel" value={form.phone} onChange={handleField("phone")} autoComplete="tel" />
          </label>
          <label className="k-inquiry__field k-inquiry__field--full">
            <span>{b.fields.msg}{undecided ? " *" : ""}</span>
            <textarea rows="3" value={form.message} onChange={handleField("message")} placeholder={b.msgPlaceholder} />
          </label>

          {/* ハニーポット：人には見えない。bot対策 */}
          <div aria-hidden="true" className="k-inquiry__hp">
            <label htmlFor="k-website">Website</label>
            <input type="text" id="k-website" tabIndex="-1" autoComplete="off"
                   value={form._hp || ""} onChange={(e) => setForm((f) => ({ ...f, _hp: e.target.value }))} />
          </div>

          {status === "error" && errMsg !== b.errorDates && <p className="k-inquiry__error" role="alert">{errMsg}</p>}

          <button type="submit" className="k-inquiry__submit" disabled={status === "sending"}>
            {status === "sending" ? (
              <>{b.sending}<span className="k-inquiry__submit-dots"><span></span><span></span><span></span></span></>
            ) : b.submit}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ── Booking ──────────────────────────────────────────────── */
function BookingSection({ lang }) {
  const c = C[lang];
  const b = c.book;
  const trackClick = (channel) => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "click_booking", {
        channel: channel,
        language: lang,
      });
    }
  };
  return (
    <section className="k-sec k-book" id="book">
      <div className="k-sec__inner">
        <SecHead data={c.sectionHead.book} lang={lang} />
        <div className="k-book__panel reveal">
          <div className="k-book__price">
            <span className="num"><span className="yen">¥</span>12,000<span className="tilde">〜</span></span>
            <span className="lbl">{b.priceUnit}</span>
          </div>

          <div className="k-book__actions">
            <a
              className="k-book__cta"
              href={b.airbnbUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick("airbnb")}
            >{b.cta}</a>
            <a
              className="k-book__cta"
              href={b.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick("booking")}
            >{b.ctaBooking}</a>
          </div>

          <div className="k-book__notes">
            {b.notes.map((line, i) => <div key={i}>{line}</div>)}
          </div>
        </div>

        <DirectInquiryForm lang={lang} />
      </div>
    </section>
  );
}

/* ── Footer ───────────────────────────────────────────────── */
/* ── Intro: a quiet logo moment right after hero ────────── */
function IntroSection({ lang }) {
  return (
    <section className="k-intro" aria-label="Brand mark">
      <div className="k-intro__inner reveal">
        <div className="k-intro__rule"></div>
        <div className="k-intro__mark">
          <img loading="lazy" src="/logo/logo-transparent.png" alt="熊野古道KURA" />
        </div>
        <p className="k-intro__tag">
          {tri(lang,
            "新宮、神倉山のふもと。ひとときの休憩を、一日一組さまに。",
            "At the foot of Mt. Kamikura, in Shingū. A quiet rest — one party per day.",
            "新宮，神倉山山腳下。一日一組，片刻的休憩。")}
        </p>
        <div className="k-intro__rule"></div>
      </div>
    </section>
  );
}

/* ── Specials section — both 御燈祭 and 貴祢谷社 ────────── */
function SpecialsSection({ lang, onOpenSpecial }) {
  const o = C[lang].otou;
  const k = C[lang].kinegadani;
  const items = [
    { kind: "otou",       data: o, img: "/web/festival/otou-matsuri.webp",         tone: "fire"   },
    { kind: "kinegadani", data: k, img: "/web/kinegadani/kinegadani-shrine.webp", tone: "forest" }
  ];
  return (
    <section className="k-specials" aria-label={tri(lang, "特設ページ", "Special pages", "特別介紹頁")}>
      <div className="k-specials__head reveal">
        <div className="k-specials__eyebrow">
          <span className="rule"></span> {tri(lang, "熊野めぐり", "Kumano sites", "熊野巡禮")}
        </div>
        <h2 className="k-specials__title">
          <L lang={lang}>{tri(lang, "熊野信仰の、はじまりへ。", "To the origin of the Kumano faith.", "前往熊野信仰的起源。")}</L>
        </h2>
        <p className="k-specials__lede">
          <L lang={lang}>{tri(lang,
            "KURAの目の前で行われる火祭りと、神々がのちに移ったと伝わる古社。あわせてご紹介します。",
            "The fire festival at our doorstep, and the old shrine where the deities are said to have moved later. Both, side by side.",
            "為您介紹就在KURA眼前舉行的火祭，以及相傳眾神後來遷移至此的古老神社。")}</L>
        </p>
      </div>

      <div className="k-specials__grid">
        {items.map((it, i) => (
          <button key={it.kind} className="k-specials__card reveal" data-tone={it.tone} type="button"
                  onClick={() => onOpenSpecial(it.kind)} style={{ transitionDelay: (i * 0.12) + "s" }}>
            <div className="k-specials__media">
              <img loading="lazy" src={it.img} alt={kuraAlt(it.img, lang)} />
            </div>
            <div className="k-specials__copy">
              <div className="k-specials__card-eyebrow">
                <span className="rule"></span> {it.data.eyebrow}
              </div>
              <h3 className="k-specials__card-title"><L lang={lang}>{it.data.title}</L></h3>
              <p className="k-specials__card-sub"><L lang={lang}>{it.data.sub}</L></p>
              <div className="k-specials__card-row">
                <span className="k-specials__card-date">{it.data.date}</span>
                <span className="k-specials__card-cta">{it.data.cta} <span className="arrow">→</span></span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ── Otō Matsuri special-page banner ─────────────────────── */
function OtouBanner({ lang, onOpen }) {
  const o = C[lang].otou;
  return (
    <section className="k-otou-banner" aria-label={o.title}>
      <button type="button" className="k-otou-banner__inner reveal" onClick={onOpen}>
        <div className="k-otou-banner__media">
          <img loading="lazy" src="/web/festival/otou-matsuri.webp" alt={kuraAlt("/web/festival/otou-matsuri.webp", lang)} />
        </div>
        <div className="k-otou-banner__copy">
          <div className="k-otou-banner__eyebrow">
            <span className="rule"></span> {o.eyebrow}
          </div>
          <h3 className="k-otou-banner__title"><L lang={lang}>{o.title}</L></h3>
          <p className="k-otou-banner__sub"><L lang={lang}>{o.sub}</L></p>
          <div className="k-otou-banner__row">
            <span className="k-otou-banner__date">{o.date}</span>
            <span className="k-otou-banner__cta">{o.cta} <span className="arrow">→</span></span>
          </div>
        </div>
      </button>
    </section>
  );
}

function ObfuscatedEmail() {
  const [email, setEmail] = React.useState(null);
  React.useEffect(() => {
    const local = "info";
    const domain = "kumano-kodo-kura";
    const tld = "com";
    setEmail(local + "@" + domain + "." + tld);
  }, []);
  if (!email) return <span aria-hidden="true">info [at] kumano-kodo-kura [dot] com</span>;
  return <a className="k-footer__mail" href={"mailto:" + email}>{email}</a>;
}

function Footer({ lang }) {
  const c = C[lang];
  const f = c.footer;
  return (
    <footer className="k-footer">
      <div className="k-footer__top">
        <div className="k-footer__mark">
          <LogoMark size={56} color="var(--moss)" />
          <strong>KURA</strong>
          {tri(lang, "熊野古道", "Kumano Kodō", "熊野古道")}<br/>
          {tri(lang, "和歌山 · 新宮", "Shingū · Wakayama", "和歌山・新宮")}
        </div>
        <div>
          <h6>{f.location}</h6>
          <ul>
            <li>〒647-0015</li>
            <li>{tri(lang, "和歌山県新宮市", "Shingū, Wakayama", "日本和歌山縣新宮市")}</li>
            <li>{tri(lang, "千穂 1-8-5", "1-8-5 Chiho", "千穗 1-8-5")}</li>
          </ul>
        </div>
        <div>
          <h6>{f.sitemap}</h6>
          <ul>
            {c.nav.map(n => <li key={n.id}><a href={n.external ? n.external : ("#" + n.id)}>{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h6>{f.contact}</h6>
          <ul>
            <li><a href="tel:+819014840536">090-1484-0536</a></li>
            <li><ObfuscatedEmail /></li>
          </ul>
        </div>
      </div>
      <div className="k-footer__license" style={{ borderTop: "1px solid rgba(244,239,232,0.18)", padding: "20px 0 16px", fontSize: "11px", letterSpacing: "0.08em", lineHeight: 1.9, opacity: 0.7, display: "flex", flexWrap: "wrap", gap: "8px 24px", justifyContent: "center" }}>
        <span>{f.licenseLabel}：{f.licenseType}</span>
        <span>{f.licenseNumber}</span>
      </div>
      <div className="k-footer__bottom">
        <span>{f.cred}</span>
        <span>{f.tagline}</span>
      </div>
    </footer>
  );
}

/* ── Reveal observer ──────────────────────────────────────── */
/* Mobile menu drawer */
function MobileMenu({ open, lang, setLang, onClose, onOpenSpecial }) {
  const c = C[lang];
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  return (
    <div className={"k-mobile-menu" + (open ? " is-open" : "")} aria-hidden={!open}>
      <div className="k-mobile-menu__veil" onClick={onClose}></div>
      <aside className="k-mobile-menu__panel" role="dialog" aria-modal="true">
        <div className="k-mobile-menu__top">
          <div className="k-mobile-menu__mark">
            <LogoMark size={24} />
            <span>KURA</span>
          </div>
          <button className="k-mobile-menu__close" onClick={onClose} aria-label="close">
            <span></span><span></span>
          </button>
        </div>
        <nav className="k-mobile-menu__nav">
          {c.nav.map((n, i) => (
            n.overlay
              ? <button key={n.id} type="button" onClick={() => { onClose(); setTimeout(() => onOpenSpecial(n.overlay), 320); }} style={{ animationDelay: (0.15 + i * 0.05) + "s" }}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span>{n.label}</span>
                </button>
              : <a key={n.id} href={"#" + n.id} onClick={onClose} style={{ animationDelay: (0.15 + i * 0.05) + "s" }}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span>{n.label}</span>
                </a>
          ))}
        </nav>
        <div className="k-mobile-menu__bottom">
          <div className="k-langtoggle">
            <button onClick={() => setLang("ja")} className={lang === "ja" ? "is-active" : ""}>JA</button>
            <span>/</span>
            <button onClick={() => setLang("en")} className={lang === "en" ? "is-active" : ""}>EN</button>
            <span>/</span>
            <button onClick={() => setLang("zh")} className={lang === "zh" ? "is-active" : ""}>中</button>
          </div>
          <a href="#book" onClick={onClose} className="k-cta-pill">{c.reserve}</a>
        </div>
      </aside>
    </div>
  );
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

/* ── Tweaks defaults ──────────────────────────────────────── */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "moss",
  "font": "mincho",
  "hero": "fullbleed",
  "rooms": "strip",
  "density": "comfortable",
  "mode": "light"
}/*EDITMODE-END*/;

/* ── App ──────────────────────────────────────────────────── */
// ── 番地（URL）の読み書き ─────────────────────────────
// 特設ページ: /otou-matsuri/ /hayatama/ /kinegadani/ （それぞれ index.html あり）
const KURA_PAGE_PATH = { otou: "otou-matsuri", hayatama: "hayatama", kinegadani: "kinegadani" };
const KURA_TITLES = {
  top: { ja: "熊野古道KURA｜神倉山のふもとのゲストハウス", en: "Kumano Kodo KURA | Guesthouse at the foot of Mt. Kamikura, Shingu", zh: "熊野古道KURA｜神倉山山腳下的旅宿" },
  otou: { ja: "御燈祭（2月6日）｜神倉神社の火祭りと熊野古道KURA", en: "Oto Matsuri Fire Festival (Feb 6) | Kumano Kodo KURA", zh: "御燈祭（2月6日）｜熊野古道KURA" },
  hayatama: { ja: "熊野速玉大社｜熊野古道KURAから歩いて", en: "Kumano Hayatama Taisha | Kumano Kodo KURA", zh: "熊野速玉大社｜熊野古道KURA" },
  kinegadani: { ja: "貴祢谷社｜熊野の神が移ったと伝わる古社｜熊野古道KURA", en: "Kinegadani Shrine | Kumano Kodo KURA", zh: "貴祢谷社｜熊野古道KURA" },
};
// 番地: 日本語 /  英語 /en/  中国語 /zh/ （特設ページは /en/otou-matsuri/ など）。昔の ?lang=en も読める
function kuraReadUrl() {
  const q = new URLSearchParams(window.location.search);
  const seg = window.location.pathname.split("/").filter(Boolean);
  let lang = seg[0] === "en" || seg[0] === "zh" ? seg.shift() : q.get("lang");
  if (lang !== "en" && lang !== "zh") lang = "ja";
  let page = null;
  Object.keys(KURA_PAGE_PATH).forEach((k) => { if (KURA_PAGE_PATH[k] === seg[0]) page = k; });
  return { lang, page };
}
function kuraWriteUrl(st, push) {
  try {
    const url = (st.lang && st.lang !== "ja" ? "/" + st.lang : "") + (st.page ? "/" + KURA_PAGE_PATH[st.page] + "/" : "/");
    if (url === window.location.pathname && !window.location.search) return;
    window.history[push ? "pushState" : "replaceState"]({}, "", url);
  } catch (e) {}
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLangState] = useState(() => kuraReadUrl().lang);
  const [lbOpen, setLbOpen] = useState(false);
  const [lbIndex, setLbIndex] = useState(0);
  const [specialOpen, setSpecialOpen] = useState(() => kuraReadUrl().page); // null | "otou" | "hayatama" | "kinegadani"
  const [menuOpen, setMenuOpen] = useState(false);
  // 番地（URL）と画面をそろえる: 特設ページと言語を番地に出し、戻るボタンで閉じられるようにする
  const setLang = (l) => { setLangState(l); kuraWriteUrl({ lang: l, page: specialOpen }, false); };
  const closeSpecial = () => { setSpecialOpen(null); kuraWriteUrl({ lang, page: null }, true); };
  const openSpecial = (kind) => { setSpecialOpen(kind); kuraWriteUrl({ lang, page: kind }, true); };
  useEffect(() => {
    const onPop = () => { const u = kuraReadUrl(); setSpecialOpen(u.page); setLangState(u.lang); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;
    const tt = KURA_TITLES[specialOpen || "top"] || KURA_TITLES.top;
    document.title = tt[lang] || tt.ja;
  }, [lang, specialOpen]);

  useReveal();

  useEffect(() => {
    const b = document.body;
    b.classList.add("kura-sei");
    b.dataset.theme = t.theme;
    b.dataset.font = t.font;
    b.dataset.density = t.density;
    b.dataset.mode = t.mode;
    b.dataset.lang = lang;
  }, [t, lang]);

  const openLB = (i) => { setLbIndex(i); setLbOpen(true); };
  const closeLB = () => setLbOpen(false);
  const prev = () => setLbIndex((i) => (i - 1 + ROOM_IMAGES.length) % ROOM_IMAGES.length);
  const next = () => setLbIndex((i) => (i + 1) % ROOM_IMAGES.length);

  return (
    <>
      <Header lang={lang} setLang={setLang}
              onOpenSpecial={openSpecial}
              onOpenMenu={() => setMenuOpen(true)} />
      <Hero layout={t.hero} lang={lang} />
      <IntroSection lang={lang} />
      <RoomSection lang={lang} layout={t.rooms} onOpen={openLB} />
      <ConceptSection lang={lang} />
      <IntroFilm lang={lang} />
      <KamikuraBlock lang={lang} />
      <HayatamaBlock lang={lang} onOpenSpecial={openSpecial} />
      <NagiBlock lang={lang} />
      <OtouBlock lang={lang} onOpenSpecial={openSpecial} />
      <KinegadaniBlock lang={lang} onOpenSpecial={openSpecial} />
      <ShopsBlock lang={lang} />
      <AccessSection lang={lang} />
      <BookingSection lang={lang} />
      <Footer lang={lang} />
      <Lightbox open={lbOpen} index={lbIndex} onClose={closeLB} onPrev={prev} onNext={next} />
      <MobileMenu open={menuOpen} lang={lang} setLang={setLang}
                  onClose={() => setMenuOpen(false)}
                  onOpenSpecial={openSpecial} />
      {window.FestivalOverlay && React.createElement(window.FestivalOverlay, {
        open: specialOpen === "otou", lang, onClose: closeSpecial
      }, window.FestivalContent && React.createElement(window.FestivalContent, { lang, onClose: closeSpecial }))}
      {window.HayatamaContent && React.createElement(window.FestivalOverlay, {
        open: specialOpen === "hayatama", lang, onClose: closeSpecial
      }, React.createElement(window.HayatamaContent, { lang, onClose: closeSpecial }))}
      {window.FestivalOverlay && React.createElement(window.FestivalOverlay, {
        open: specialOpen === "kinegadani", lang, onClose: closeSpecial
      }, window.KinegadaniContent && React.createElement(window.KinegadaniContent, { lang, onClose: closeSpecial }))}

      <TweaksPanel title="Tweaks · 設定">
        <TweakSection label="Theme · 配色">
          <TweakSelect label="Color" value={t.theme} onChange={(v) => setTweak("theme", v)}
            options={[
              { value: "moss", label: "苔色 (default)" },
              { value: "vermillion", label: "朱寄り" },
              { value: "ink", label: "墨" },
              { value: "hinoki", label: "桧" }
            ]} />
          <TweakRadio label="Mode" value={t.mode} onChange={(v) => setTweak("mode", v)}
            options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />
        </TweakSection>

        <TweakSection label="Type · 書体">
          <TweakRadio label="Font" value={t.font} onChange={(v) => setTweak("font", v)}
            options={[{ value: "mincho", label: "明朝" }, { value: "gothic", label: "ゴシック" }]} />
        </TweakSection>

        <TweakSection label="Hero · 表紙">
          <TweakSelect label="Layout" value={t.hero} onChange={(v) => setTweak("hero", v)}
            options={[
              { value: "fullbleed", label: "Full-bleed · 全面" },
              { value: "split", label: "Split · 二分" },
              { value: "stack", label: "Stack · 上下" }
            ]} />
        </TweakSection>

        <TweakSection label="Room · 客室">
          <TweakRadio label="Layout" value={t.rooms} onChange={(v) => setTweak("rooms", v)}
            options={[
              { value: "strip", label: "Strip" },
              { value: "grid", label: "Grid" },
              { value: "stack", label: "Stack" }
            ]} />
        </TweakSection>

        <TweakSection label="Density · 余白">
          <TweakRadio label="Space" value={t.density} onChange={(v) => setTweak("density", v)}
            options={[
              { value: "compact", label: "密" },
              { value: "comfortable", label: "標準" },
              { value: "generous", label: "ゆとり" }
            ]} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
