import type { Shop } from "@/types/shop";

const shops: Shop[] = [
  { id: 1, name: "サロン ブラン", area: "渋谷", description: "カット・カラーが人気の駅近サロン" },
  { id: 2, name: "ヘアラボ ノワール", area: "新宿", description: "ダメージケアに強いトリートメント専門店" },
  { id: 3, name: "ビューティー ソレイユ", area: "横浜", description: "ヘッドスパが好評のリラックス空間" },
  { id: 4, name: "ル・シエル", area: "表参道", description: "トレンドスタイルを提案するデザイナーズサロン" },
  { id: 5, name: "アトリエ ミモザ", area: "吉祥寺", description: "ナチュラル志向のオーガニックサロン" },
];

export async function GET() {
  return Response.json(shops);
}
