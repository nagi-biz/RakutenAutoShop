// ファッションランキング（/ranking/fashion/）のデータ。
// レビュー評価・件数は楽天の商品ページで実測した値（checkedDate 時点）。
// 送料は2026-12-03に各商品ページで確認した扱いを tiktok-products.ts に反映済み。
// 価格・送料・商品名・アフィリエイトリンクは tiktok-products.ts を正とする。
// レビュー表示がなかったニューエラ（送料は実測で3,980円以上送料無料を確認）、
// 総合評価のなかったTabio・印傳屋は選定から外した。BAGGUはページ価格が
// ¥1,980〜3,410の範囲で、カードの「ブラック」単体の価格を特定できなかったため対象外。
// サンタコスプレ12点セットは季節商品のため対象外。
export interface FashionRankEntry {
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

export const FASHION_RANKING: FashionRankEntry[] = [
  {
    slug: 'huspace',
    star: 4.39,
    reviews: 1482,
    reviewNote: 'カラーのバリエーション共通の集計',
    blurb: '栃木レザーのヌメ革を使った日本製の長財布。カードが13枚入るポケット付きで、使うほどに色艶が深まります。',
    comment: 'レビュー1,482件の厚みで1位です。★4.39・¥11,980・送料無料でした。',
    forWho: '革の経年変化を楽しみたい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'casio',
    star: 4.53,
    reviews: 58,
    blurb: 'カシオのデジタル腕時計（国内正規品）。1989年発売以来のロングセラーで、約21gの軽さと約7年の電池寿命が特徴です。',
    comment: '★4.53・58件。¥1,900・送料無料の手頃さで2位です。',
    forWho: '軽くて丈夫な普段使いの時計がほしい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'jomalone',
    star: 4.55,
    reviews: 505,
    reviewNote: '30mL・50mL・100mLの3サイズ共通の集計（価格は30mLのもの）',
    blurb: 'ブランド公式が「No.1人気の香り」とするコロン。トップはキングウィリアム ペアー、ハートはフリージア、ベースはパチョリです。',
    comment: '★4.55・505件で3位です。30mLは¥12,100・送料無料でした。',
    forWho: '香水を贈り物にしたい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'samba',
    star: 4.73,
    reviews: 186,
    blurb: '1950年にフットサルシューズとして登場したサンバ OG。ソフトなレザーアッパーとガムソールの定番モデルです。',
    comment: '★4.73・186件。¥15,950が手頃さスコアを抑えて4位です。',
    forWho: '定番スニーカーを1足持ちたい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'anello',
    star: 4.42,
    reviews: 120,
    reviewNote: 'カラーのバリエーション共通の集計',
    blurb: '口金入りで大きく開くリュック。容量18L・重量約580gで、A4サイズが収納でき、ポケットは計7個。撥水加工のポリエステル生地です。',
    comment: '★4.42・120件。¥6,490・送料無料で5位です。',
    forWho: '通勤・通学用のリュックを探している人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'maehara',
    star: 4.9,
    reviews: 31,
    reviewNote: 'カラーのバリエーション共通の集計',
    blurb: '東京の前原光榮商店の手作り折りたたみ傘。ネイビーの格子織り生地、8本骨、楓の手元で約296gです。',
    comment: '★4.90・31件と評価は高いのですが、¥16,500で6位です。',
    forWho: '長く使える折りたたみ傘がほしい人',
    checkedDate: '2026-12-03',
  },
  {
    slug: 'furoshiki',
    star: 5.0,
    reviews: 3,
    reviewNote: 'カラーのバリエーション共通の集計',
    blurb: 'オーガニックコットン100%（GOTS認証）の約100cm風呂敷。12世紀の絵巻「鳥獣人物戯画」（高山寺公認）の柄で、帯（紐）が付いています。',
    comment: '★5.00ですが3件と薄いため7位です。¥2,799・メール便送料無料でした。',
    forWho: '風呂敷をエコバッグ代わりに使いたい人',
    checkedDate: '2026-12-03',
  },
];
