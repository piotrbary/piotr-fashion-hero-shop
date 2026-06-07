"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSeller } from "./seller-context";
import { sellers, isVerifiedSeller } from "@/data/sellers";
import { useState } from "react";

const navItems = [
  { href: "/seller/produkty", label: "Produkty", icon: "📦" },
  { href: "/seller/plany", label: "Plany", icon: "⭐" },
  { href: "/seller/kampanie", label: "Kampanie", icon: "📢" },
  { href: "/seller/analityka", label: "Analityka", icon: "📊" },
];

export function SellerSidebar() {
  const pathname = usePathname();
  const { currentSeller, setCurrentSellerId } = useSeller();
  const [open, setOpen] = useState(false);
  const verified = isVerifiedSeller(currentSeller);

  return (
    <aside className="w-56 shrink-0 bg-white border-r border-black/8 flex flex-col min-h-screen">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-black/8">
        <Link href="/" className="text-[15px] font-semibold tracking-tight text-charcoal hover:opacity-70">
          FashionHero
        </Link>
        <p className="text-[10px] text-warm-gray mt-0.5 uppercase tracking-widest">Panel Sprzedawcy</p>
      </div>

      {/* Seller switcher */}
      <div className="px-4 py-3 border-b border-black/8 relative">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center gap-2 text-left group"
        >
          <div className="w-7 h-7 rounded-full bg-charcoal text-white flex items-center justify-center text-[11px] font-bold shrink-0">
            {currentSeller.name[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-[12px] font-medium text-charcoal truncate">{currentSeller.name}</span>
              {verified && <span title="Verified Seller" className="text-blue-500 text-[10px]">✓</span>}
            </div>
            <p className="text-[10px] text-warm-gray capitalize">{currentSeller.plan ?? "brak planu"}</p>
          </div>
          <svg className="w-3 h-3 text-warm-gray shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </button>

        {open && (
          <div className="absolute left-0 right-0 top-full z-50 bg-white border border-black/10 shadow-lg rounded-b overflow-auto max-h-72">
            {sellers.map((s) => (
              <button
                key={s.id}
                onClick={() => { setCurrentSellerId(s.id); setOpen(false); }}
                className={`w-full text-left px-4 py-2 flex items-center gap-2 text-[11px] hover:bg-cream-light transition-colors ${s.id === currentSeller.id ? "bg-cream font-medium" : ""}`}
              >
                <div className="w-5 h-5 rounded-full bg-charcoal text-white flex items-center justify-center text-[9px] font-bold shrink-0">{s.name[0]}</div>
                <span className="truncate">{s.name}</span>
                {isVerifiedSeller(s) && <span className="text-blue-500 text-[9px] ml-auto shrink-0">✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded text-[13px] transition-colors ${
                active ? "bg-charcoal text-white font-medium" : "text-warm-gray hover:bg-cream hover:text-charcoal"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Back to shop */}
      <div className="px-4 py-4 border-t border-black/8">
        <Link href="/" className="text-[11px] text-warm-gray hover:text-charcoal transition-colors flex items-center gap-1.5">
          ← Wróć do sklepu
        </Link>
      </div>
    </aside>
  );
}
