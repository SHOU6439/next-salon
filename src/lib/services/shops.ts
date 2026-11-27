import "server-only"
import type { Shop } from "@/types/shop"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"

// 店舗一覧
export async function getShops(): Promise<Shop[]> {
  const res = await fetch(`${BASE_URL}/api/shops`, { cache: "no-store" })
  if (!res.ok) throw new Error("ショップ一覧の取得に失敗しました")
  const data: { shops: Shop[] } = await res.json()
  return data.shops
}

// 店舗詳細取得（存在しないIDは null）
export async function getShop(id: string): Promise<Shop | null> {
  const res = await fetch(`${BASE_URL}/api/shops/${encodeURIComponent(id)}`, { cache: "no-store" })
  if (res.status === 404) return null
  if (!res.ok) throw new Error("ショップの取得に失敗しました")
  const data: { shop: Shop } = await res.json()
  return data.shop
}
