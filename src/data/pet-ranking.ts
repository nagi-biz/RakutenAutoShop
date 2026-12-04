// 猫用品ランキング用データ。
// star / reviews は楽天の商品ページで実測した値（checkedDate 時点）。
// 価格・送料・商品名・リンクは tiktok-products.ts 側を正とする。
export interface PetRankEntry {
  slug: string;
  star: number;
  reviews: number;
  reviewNote?: string;
  blurb: string;
  comment: string;
  forWho: string;
  checkedDate: string;
}

export const PET_RANKING: PetRankEntry[] = [
  // 1位 猫壱 爪切り: (4.82 + 3.3 + 4.0 + 5.0) / 4 = 4.3
  {
    slug: 'necoichi-clipper',
    star: 4.82,
    reviews: 152,
    reviewNote: 'ピンク1個・1個・2個共通の集計（価格はピンク1個のもの）',
    blurb:
      '関の刃物技術で刃を30%薄くした日本製の猫用爪切り。爪の血管が見やすく、切りすぎを防ぎやすい設計です。',
    comment: '★4.82・152件で1位です。¥2,480・送料無料でした。',
    forWho: '猫の爪切りを怖がらせずに済ませたい人',
    checkedDate: '2026-12-04',
  },
  // 2位 nyans 爪とぎ: (4.60 + 4.2 + 2.5 + 5.0) / 4 = 4.1
  {
    slug: 'nyans',
    star: 4.6,
    reviews: 659,
    reviewNote: 'M・Lサイズ共通の集計（価格はMサイズのもの）',
    blurb:
      '日本製の高密度段ボール爪とぎ。研ぎカスが出にくく両面使えて、猫1匹なら約1年使える設計です。',
    comment: '★4.60・659件と件数の厚みで2位です。¥3,880・送料無料でした。',
    forWho: '長持ちする爪とぎを探している人',
    checkedDate: '2026-12-04',
  },
  // 3位 猫壱 フードボウル: (4.65 + 2.6 + 4.0 + 5.0) / 4 = 4.1
  {
    slug: 'necoichi',
    star: 4.65,
    reviews: 57,
    reviewNote: 'レギュラー・L・浅広口タイプ共通の集計（価格はレギュラーのもの）',
    blurb:
      '脚付きで食べやすい高さにした磁器製の猫用フードボウル。電子レンジ・食洗機に対応します。',
    comment: '★4.65・57件。¥2,178・送料無料の手頃さで3位です。',
    forWho: '猫の食器を高さのあるものに替えたい人',
    checkedDate: '2026-12-04',
  },
  // 4位 バリバリボウル: (4.78 + 3.5 + 2.5 + 5.0) / 4 = 3.9
  {
    slug: 'baribari',
    star: 4.78,
    reviews: 232,
    reviewNote: 'サイズ・カラー共通の集計（価格はレギュラー・ライトブラウンのもの）',
    blurb:
      '猫のからだにフィットする丸型・すり鉢構造のベッド兼爪とぎ（直径40cm・高さ12cm）。つめとぎ部分は交換可能です。',
    comment: '★4.78・232件と評価は高いのですが、¥3,828で4位です。',
    forWho: 'ベッドと爪とぎを兼ねたい人',
    checkedDate: '2026-12-04',
  },
  // 5位 キャットタワー: (4.33 + 4.3 + 2.5 + 2.5) / 4 = 3.4
  {
    slug: 'iris',
    star: 4.33,
    reviews: 786,
    reviewNote: 'ホワイト・ダークグレー共通の集計',
    blurb:
      '高さ約157.5cm・5段ステップ・ハンモック・麻縄巻きのつめとぎポール4本付きのキャットタワー。下部には猫砂が入る収納ボックスがあります。',
    comment: '★4.33・786件と件数は最多ですが、¥8,701と送料別途（無料ライン対象外）で5位です。',
    forWho: '収納付きの大型キャットタワーを探している人',
    checkedDate: '2026-12-04',
  },
];
