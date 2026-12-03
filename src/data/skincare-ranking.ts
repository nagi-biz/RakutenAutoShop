// スキンケアランキング（/ranking/skincare/）のデータ。
// レビュー評価・件数は楽天の商品ページで実測した値（checkedDate 時点）。
// 価格・送料・商品名・アフィリエイトリンクは tiktok-products.ts を正とする。
export interface SkincareRankEntry {
  slug: string;
  star: number;
  reviews: number;
  /** レビュー数値の注記（合算ページなど） */
  reviewNote?: string;
  /** 商品の要点（事実のみ） */
  blurb: string;
  /** ALICEコメント */
  comment: string;
  /** こんな人におすすめ */
  forWho: string;
  checkedDate: string;
}

export const SKINCARE_RANKING: SkincareRankEntry[] = [
  {
    slug: 'anua',
    star: 4.72,
    reviews: 3180,
    reviewNote: '化粧水9種共通ページの合算',
    blurb: 'ドクダミエキス77%配合の化粧水。ゆらぎやすい肌を整える韓国コスメの定番です。',
    comment: 'レビュー3,180件は化粧水9種共通ページの合算です。それでも★4.72は立派な数字。',
    forWho: 'ゆらぎやすい肌に、まず1本試したい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'cosrx',
    star: 4.59,
    reviews: 166,
    blurb: 'カタツムリ分泌液ろ過物96%配合のエッセンス。とろみのあるテクスチャーで保湿ケアに。',
    comment: '送料無料で¥2,480。価格とレビューのバランスがこの順位の理由です。',
    forWho: 'コスパよく保湿ケアを始めたい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'skin1004',
    star: 4.63,
    reviews: 421,
    blurb: 'マダガスカル産ツボクサ（センテラ）を使ったアンプル。シンプルな処方で肌を整えます。',
    comment: 'レビュー421件で★4.63。件数と評価の両方が安定しています。',
    forWho: '敏感肌寄りで、シンプルな処方のものがいい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'torriden',
    star: 4.64,
    reviews: 73,
    blurb: '低分子ヒアルロン酸のセラム（リニューアル品）。韓国コスメTorridenの日本公式店舗の出品です。',
    comment: '★4.64と評価は高い一方、レビュー73件とまだ少なめ。厚みが増えれば順位が上がるタイプです。',
    forWho: '乾燥が気になる人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'biodance',
    star: 4.62,
    reviews: 189,
    blurb: '貼って寝るタイプで話題のハイドロゲルマスク。4枚入り。',
    comment: '毎日用ではなく「ここぞ」の集中ケア枠。送料はまとめ買いで無料になります。',
    forWho: '特別な日の前に集中ケアしたい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'vt-reedle',
    star: 4.57,
    reviews: 390,
    blurb: '微細なリードル（針状成分）で話題の導入美容液。チクチク感のある使い心地が特徴です。',
    comment: 'レビュー390件の実績あり。価格と送料が少し響いてこの順位です。',
    forWho: '話題の針美容液を試してみたい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'orbis-u',
    star: 4.71,
    reviews: 117,
    blurb: 'オルビスの初期エイジングケアラインの化粧水。とろみのある感触でしっとり仕上がります。',
    comment: '★4.71はこの7点で2番目の高さ。送料¥510とレビュー件数が順位を下げました。TikTok Ep.144でも紹介しています。',
    forWho: 'エイジングケア化粧水を探している人',
    checkedDate: '2026-12-03',
  },
];
