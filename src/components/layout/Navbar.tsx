"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Receipt } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/dashboard", label: "Nadzorna ploča" },
    { href: "/settings", label: "Postavke" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="bg-slate-900 p-2 rounded-lg shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:shadow-md">
            <Receipt className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">
            Brza<span className="text-blue-600">Ponuda</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {links.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-sm font-semibold rounded-lg relative transition-all duration-150",
                  isActive
                    ? "text-blue-600 bg-blue-50/70"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-100/60"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-500" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
      {/* Subtle warm gradient line at bottom */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-200/40 to-transparent" />
    </header>
  );
}
