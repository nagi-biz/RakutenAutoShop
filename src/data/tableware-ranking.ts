// 食器・テーブルウェアランキング（/ranking/tableware/）のデータ。
// レビュー評価・件数は楽天の商品ページで実測した値（checkedDate 時点）。
// 送料は2026-12-03に各商品ページで確認した扱いを tiktok-products.ts に反映済み。
// 価格・送料・商品名・アフィリエイトリンクは tiktok-products.ts を正とする。
// レビューの表示自体がない商品（ドレイン マグ、有田焼 煎茶碗、九谷焼 組湯呑み、田島硝子 富士山ロックグラス、織部 お抹茶セット）と、
// 総合評価が表示されない商品（津軽びいどろ=1件、SONOBE めいぼく椀=2件）は、数値の根拠がないため選定から外した。
export interface TablewareRankEntry {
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

export const TABLEWARE_RANKING: TablewareRankEntry[] = [
  {
    slug: 'kyusu',
    star: 4.68,
    reviews: 148,
    blurb: '愛知県の常滑焼の急須「茶が楽（chagara）」380cc。深蒸し茶用のスーパーワイド茶こしを備えています。',
    comment: 'レビュー148件・★4.68は7点で一番の実績です。送料無料（沖縄は別途¥1,500）も効いて1位になりました。',
    forWho: '日本茶を急須で淹れたい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'mino-bowls',
    star: 4.71,
    reviews: 101,
    blurb: '日本製・美濃焼の磁器ボウルの5柄セット（径約12.5cm・満水容量約480ml）。電子レンジ・食洗機に対応します。',
    comment: '★4.71・101件と、評価と件数のバランスが良好です。商品ページには12/4 20:00からのスーパーSALEで¥2,035（30%OFF）になる予定価格も表示されています（ランキングの価格は通常価格で計算）。',
    forWho: '柄違いのボウルをセットで揃えたい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'wakasa',
    star: 4.3,
    reviews: 10,
    blurb: '福井県小浜市の若狭塗の夫婦箸（緑と赤のペア、木製ギフトボックス入り）。手塗りの漆箸です。',
    comment: '★4.30・10件。メール便の送料無料が総合を押し上げました。ギフトボックス入りで贈り物にも向きます。',
    forWho: '夫婦箸を贈りたい人、ペアで揃えたい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'bizenyaki-cup',
    star: 5.0,
    reviews: 26,
    reviewNote: 'ヒダスキ／渋めの2色共通の集計',
    blurb: '釉薬を一切使わず、1200〜1300度で焼き締める備前焼のカップ（岡山県備前市、300ml）。',
    comment: '★5.00は7点で最高評価です。ただし送料¥756（3,980円以上で無料）とレビュー26件が響き、総合は4位になりました。',
    forWho: '焼き締めの器の質感が好きな人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'tymug',
    star: 5.0,
    reviews: 4,
    blurb: '有田焼の磁器マグカップ（約260ml）。電子レンジ・食洗機に対応し、クラフトボックス入りです。',
    comment: '★5.00ですがレビュー4件とまだ少なく、送料¥770もあって総合は5位です。件数が増えれば順位は上がります。',
    forWho: '有田焼のマグを日常使いしたい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'tobe',
    star: 4.2,
    reviews: 5,
    blurb: '愛媛県砥部町の東吉窯が一点ずつ手作りする砥部焼のマグカップ（グレー、約230ml）。電子レンジと食洗機が使えます。',
    comment: '★4.20・5件。単品は送料¥800（3,980円以上で送料無料）なので、まとめ買い向きです。',
    forWho: '手作りのマグを探している人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'hasami-mug',
    star: 3.25,
    reviews: 4,
    reviewNote: 'Sサイズ専用ページの数値',
    blurb: '長崎県波佐見町の波佐見焼ブランド「HASAMI PORCELAIN」のマグカップS（330ml、ナチュラル）。半磁器製でスタッキングできます。',
    comment: '★3.25・4件と、この7点では評価が分かれました。なおMサイズは別ページで★4.44・9件です。サイズ選びの参考にしてください。',
    forWho: 'スタッキングできるマグを探している人',
    checkedDate: '2026-12-03',
  },
];
