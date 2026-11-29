"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Katalog Digital", href: "/catalog" },
  { label: "Profil & Layanan", href: "/about" },
  { label: "Kontak & Bantuan", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-blue-300 hover:text-blue-200 transition"
        >
          Manga Vault
        </Link>

        <nav aria-label="Navigasi utama" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-blue-300 border-b-2 border-blue-300 pb-1"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}