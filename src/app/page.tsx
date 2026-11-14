import type { Shop } from "@/types/shop";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

async function fetchShops(): Promise<Shop[]> {
  const res = await fetch(`${BASE_URL}/api/shops`);
  if (!res.ok) throw new Error("ショップ一覧の取得に失敗しました");
  return res.json();
}

export default async function Home() {
  const shops = await fetchShops();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">ショップ一覧</h1>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {shops.map((shop) => (
          <li
            key={shop.id}
            className="rounded-lg border border-black/[.08] p-4 dark:border-white/[.145]"
          >
            <h2 className="text-lg font-medium">{shop.name}</h2>
            <p className="mt-1 text-xs text-foreground/60">{shop.area}</p>
            <p className="mt-2 text-sm">{shop.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
