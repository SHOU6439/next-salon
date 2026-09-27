"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "トップ" },
  { href: "/shop", label: "店舗" },
  { href: "/booking", label: "予約" },
  { href: "/mypage", label: "マイページ" },
  { href: "/admin", label: "管理者" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-black/[.08] dark:border-white/[.145]">
      <nav className="mx-auto flex max-w-3xl flex-wrap items-center gap-4 px-6 py-4">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                isActive
                  ? "text-foreground underline underline-offset-4"
                  : "text-foreground/60 hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
