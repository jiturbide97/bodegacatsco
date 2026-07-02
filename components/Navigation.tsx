"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/live", label: "Home" },
  { href: "/live/map", label: "Map" },
  { href: "/live/stamps", label: "Stamps" },
  { href: "/live/profile", label: "Profile" },
  { href: "/live/customize", label: "Customize" },
];

export default function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b-2 border-bodega-ink/15 bg-bodega-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/live" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
          <span aria-hidden>🐈</span>
          <span>Bodega Cats Collective</span>
        </Link>
        <ul className="hidden items-center gap-1 text-sm font-medium md:flex">
          {links.slice(1).map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`rounded-full px-3 py-1.5 transition-colors ${
                    active
                      ? "bg-bodega-ink text-bodega-cream"
                      : "hover:bg-bodega-ink/10"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
