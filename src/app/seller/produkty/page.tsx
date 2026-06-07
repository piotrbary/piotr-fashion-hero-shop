"use client";
import { useState } from "react";
import { useSeller } from "@/components/seller/seller-context";
import { products } from "@/data/products";
import { getCampaignsBySeller, getPromotedProductIds } from "@/data/campaigns";
import { QuickPromoteModal } from "@/components/seller/quick-promote-modal";
import Image from "next/image";

export default function SellerProdukty() {
  const { currentSeller } = useSeller();
  const [promoteProduct, setPromoteProduct] = useState<string | null>(null);
  const [promoted, setPromoted] = useState<Set<string>>(getPromotedProductIds());

  const sellerProducts = products.filter((p) => p.sellerId === currentSeller.id);
  const campaigns = getCampaignsBySeller(currentSeller.id);
  const active = campaigns.filter((c) => c.status === "aktywna").length;
  const totalSpent = campaigns.reduce((s, c) => s + c.spent, 0);
  const totalImpressions = campaigns.reduce((s, c) => s + c.impressions, 0);
  const totalClicks = campaigns.reduce((s, c) => s + c.clicks, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-light text-charcoal">Produkty</h1>
          <p className="text-[12px] text-warm-gray mt-0.5">{sellerProducts.length} produktów · {active} aktywne kampanie</p>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Wyświetlenia", value: totalImpressions.toLocaleString("pl-PL") },
          { label: "Kliknięcia", value: totalClicks.toLocaleString("pl-PL") },
          { label: "Wydano", value: `${totalSpent.toFixed(0)} PLN` },
          { label: "CTR", value: totalImpressions > 0 ? `${((totalClicks / totalImpressions) * 100).toFixed(1)}%` : "—" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-lg p-4 border border-black/8">
            <p className="text-[11px] text-warm-gray uppercase tracking-wider">{s.label}</p>
            <p className="text-xl font-light text-charcoal mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Product list */}
      <div className="bg-white rounded-lg border border-black/8 overflow-hidden">
        <table className="w-full text-[13px]">
          <thead className="border-b border-black/8 bg-[#fafaf9]">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-warm-gray text-[11px] uppercase tracking-wider">Produkt</th>
              <th className="text-left px-4 py-3 font-medium text-warm-gray text-[11px] uppercase tracking-wider hidden md:table-cell">Kategoria</th>
              <th className="text-right px-4 py-3 font-medium text-warm-gray text-[11px] uppercase tracking-wider">Cena</th>
              <th className="text-center px-4 py-3 font-medium text-warm-gray text-[11px] uppercase tracking-wider">Status</th>
              <th className="text-right px-4 py-3 font-medium text-warm-gray text-[11px] uppercase tracking-wider">Akcja</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {sellerProducts.map((p) => {
              const isPromoted = promoted.has(p.id);
              return (
                <tr key={p.id} className="hover:bg-[#fafaf9] transition-colors">
                  <td className="px-4 py-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded overflow-hidden shrink-0 bg-cream">
                      <Image src={p.images[0]} alt={p.name} width={40} height={40} className="w-full h-full object-cover" unoptimized />
                    </div>
                    <span className="font-medium text-charcoal">{p.name}</span>
                  </td>
                  <td className="px-4 py-3 text-warm-gray capitalize hidden md:table-cell">{p.productCategory}</td>
                  <td className="px-4 py-3 text-right text-charcoal">{p.price} PLN</td>
                  <td className="px-4 py-3 text-center">
                    {isPromoted ? (
                      <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-[10px] px-2 py-0.5 rounded-full font-medium border border-amber-200">
                        ⭐ Sponsorowany
                      </span>
                    ) : (
                      <span className="text-[11px] text-warm-gray">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {!isPromoted && (
                      <button
                        onClick={() => setPromoteProduct(p.id)}
                        className="text-[11px] font-medium text-charcoal border border-charcoal/20 px-3 py-1.5 rounded hover:bg-charcoal hover:text-white transition-colors"
                      >
                        Promuj
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {promoteProduct && (
        <QuickPromoteModal
          sellerId={currentSeller.id}
          productId={promoteProduct}
          onClose={() => setPromoteProduct(null)}
          onConfirm={(id) => { setPromoted((prev) => new Set([...prev, id])); setPromoteProduct(null); }}
        />
      )}
    </div>
  );
}
