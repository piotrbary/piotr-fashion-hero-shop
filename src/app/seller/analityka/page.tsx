"use client";
import { useState } from "react";
import { useSeller } from "@/components/seller/seller-context";
import { products } from "@/data/products";
import { getCampaignsBySeller } from "@/data/campaigns";
import { QuickPromoteModal } from "@/components/seller/quick-promote-modal";

type AnalyticsTab = "podstawowy" | "efektywnosc";

function sortRows<T extends Record<string, unknown>>(rows: T[], col: string, dir: "asc" | "desc"): T[] {
  return [...rows].sort((a, b) => {
    const av = a[col] ?? 0;
    const bv = b[col] ?? 0;
    const cmp = String(av).localeCompare(String(bv), "pl", { numeric: true });
    return dir === "asc" ? cmp : -cmp;
  });
}

export default function SellerAnalityka() {
  const { currentSeller } = useSeller();
  const [tab, setTab] = useState<AnalyticsTab>("podstawowy");
  const [sortCol, setSortCol] = useState("impressions");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [promoteProduct, setPromoteProduct] = useState<string | null>(null);
  const [promoted, setPromoted] = useState<Set<string>>(new Set());

  const campaigns = getCampaignsBySeller(currentSeller.id);
  const sellerProducts = products.filter((p) => p.sellerId === currentSeller.id);
  const hasProGrow = ["pro", "grow"].includes(currentSeller.plan ?? "");

  function toggleSort(col: string) {
    if (sortCol === col) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortCol(col); setSortDir("desc"); }
  }

  const Th = ({ col, label }: { col: string; label: string }) => (
    <th onClick={() => toggleSort(col)} className="text-left px-3 py-3 font-medium text-warm-gray text-[11px] uppercase tracking-wider cursor-pointer hover:text-charcoal whitespace-nowrap select-none">
      {label}{sortCol === col ? (sortDir === "asc" ? " ↑" : " ↓") : ""}
    </th>
  );

  type BasicRow = {
    product: string; category: string; impressions: number; clicks: number;
    ctr: number; orders: number; cpc: number; cpa: number; roas: number;
    profit?: number; margin?: number; returns?: number;
  };
  const basicRows: BasicRow[] = sortRows<BasicRow>(
    campaigns.map((c) => ({
      product: c.name.slice(0, 20),
      category: c.placements.length === 4 ? "Wszystkie" : c.placements[0],
      impressions: c.impressions,
      clicks: c.clicks,
      ctr: c.impressions > 0 ? +((c.clicks / c.impressions) * 100).toFixed(2) : 0,
      orders: c.orders,
      cpc: c.cpc,
      cpa: c.orders > 0 ? +(c.spent / c.orders).toFixed(2) : 0,
      roas: c.spent > 0 ? +(c.revenue / c.spent).toFixed(2) : 0,
      ...(hasProGrow ? {
        profit: +(c.revenue * 0.3 - c.spent).toFixed(2),
        margin: c.revenue > 0 ? +((c.revenue * 0.3 - c.spent) / c.revenue * 100).toFixed(1) : 0,
        returns: c.returns,
      } : {}),
    })),
    sortCol, sortDir
  );

  type EffRow = {
    id: string; product: string; category: string; revenue: number; profit: number;
    isPromoted: boolean; promoAmount: number; startDate: string; endDate: string;
    avgBefore: number; avgDuring: number;
  };
  const effectivenessRows: EffRow[] = sortRows<EffRow>(
    sellerProducts.map((p) => {
      const pc = campaigns.filter((c) => c.productIds.includes(p.id));
      const active = pc.find((c) => c.status === "aktywna" && c.isPromoted);
      const isPromoted = !!active || promoted.has(p.id);
      const revenue = pc.reduce((s, c) => s + c.revenue, 0);
      const profit = +(revenue * 0.28).toFixed(0);
      const avgBefore = isPromoted ? Math.floor(Math.random() * 400 + 200) : 0;
      const avgDuring = isPromoted ? Math.floor(avgBefore * (1.4 + Math.random() * 0.6)) : 0;
      return {
        id: p.id,
        product: p.name,
        category: p.productCategory,
        revenue,
        profit,
        isPromoted,
        promoAmount: active?.budget ?? 0,
        startDate: active?.startDate ?? "",
        endDate: active?.endDate ?? "",
        avgBefore,
        avgDuring,
      };
    }),
    sortCol, sortDir
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-light text-charcoal">Analityka</h1>
        <p className="text-[12px] text-warm-gray mt-0.5">Raporty kampanii i efektywności sprzedaży</p>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-1 mb-6 bg-cream rounded-lg p-1 w-fit">
        {(["podstawowy", "efektywnosc"] as AnalyticsTab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors ${tab === t ? "bg-white text-charcoal shadow-sm" : "text-warm-gray hover:text-charcoal"}`}>
            {t === "podstawowy" ? "Podstawowy raport" : "Analiza efektywności sprzedaży"}
          </button>
        ))}
      </div>

      {tab === "podstawowy" && (
        <div className="bg-white rounded-lg border border-black/8 overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead className="border-b border-black/8 bg-[#fafaf9]">
              <tr>
                <Th col="product" label="Produkt" />
                <Th col="category" label="Kategoria" />
                <Th col="impressions" label="Wyświetlenia" />
                <Th col="clicks" label="Kliknięcia" />
                <Th col="ctr" label="CTR %" />
                <Th col="orders" label="Zamówienia" />
                <Th col="cpc" label="CPC" />
                <Th col="cpa" label="CPA" />
                <Th col="roas" label="ROAS" />
                {hasProGrow && <><Th col="profit" label="Zysk" /><Th col="margin" label="Marża %" /><Th col="returns" label="Zwroty" /></>}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {basicRows.map((r, i) => (
                <tr key={i} className="hover:bg-[#fafaf9] transition-colors">
                  <td className="px-3 py-3 text-charcoal font-medium max-w-[140px] truncate">{r.product}</td>
                  <td className="px-3 py-3 text-warm-gray">{r.category}</td>
                  <td className="px-3 py-3 text-right">{r.impressions.toLocaleString("pl-PL")}</td>
                  <td className="px-3 py-3 text-right">{r.clicks.toLocaleString("pl-PL")}</td>
                  <td className="px-3 py-3 text-right">{r.ctr}%</td>
                  <td className="px-3 py-3 text-right">{r.orders}</td>
                  <td className="px-3 py-3 text-right">{r.cpc} PLN</td>
                  <td className="px-3 py-3 text-right">{r.cpa || "—"}</td>
                  <td className="px-3 py-3 text-right font-medium text-charcoal">{r.roas || "—"}</td>
                  {hasProGrow && (
                    <>
                      <td className="px-3 py-3 text-right">{r.profit} PLN</td>
                      <td className="px-3 py-3 text-right">{r.margin}%</td>
                      <td className="px-3 py-3 text-right">{r.returns}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "efektywnosc" && (
        <div className="bg-white rounded-lg border border-black/8 overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead className="border-b border-black/8 bg-[#fafaf9]">
              <tr>
                <Th col="product" label="Produkt" />
                <Th col="category" label="Kategoria" />
                <Th col="revenue" label="Przychód" />
                <Th col="profit" label="Zysk" />
                <th className="text-left px-3 py-3 font-medium text-warm-gray text-[11px] uppercase tracking-wider">Promocja</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {effectivenessRows.map((r) => (
                <tr key={r.id} className="hover:bg-[#fafaf9] transition-colors">
                  <td className="px-3 py-3 font-medium text-charcoal">{r.product}</td>
                  <td className="px-3 py-3 text-warm-gray capitalize">{r.category}</td>
                  <td className="px-3 py-3 text-right">{r.revenue.toLocaleString("pl-PL")} PLN</td>
                  <td className="px-3 py-3 text-right text-green-600">{r.profit.toLocaleString("pl-PL")} PLN</td>
                  <td className="px-3 py-3">
                    {r.isPromoted ? (
                      <div className="text-[11px] text-warm-gray space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.5 rounded-full text-[9px] font-medium">⭐ Promowany</span>
                          <span>{r.promoAmount} PLN</span>
                        </div>
                        {r.startDate && <div className="text-[10px]">{r.startDate} → {r.endDate}</div>}
                        {r.avgBefore > 0 && <div className="text-[10px]">Przed: {r.avgBefore} wył./dzień → W trakcie: {r.avgDuring} wył./dzień</div>}
                      </div>
                    ) : (
                      <button
                        onClick={() => setPromoteProduct(r.id)}
                        className="text-[11px] font-medium text-red-600 border border-red-200 px-2.5 py-1 rounded hover:bg-red-50 transition-colors"
                      >
                        + Promote
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {promoteProduct && (
        <QuickPromoteModal
          sellerId={currentSeller.id}
          productId={promoteProduct}
          onClose={() => setPromoteProduct(null)}
          onConfirm={(id) => { setPromoted((p) => new Set([...p, id])); setPromoteProduct(null); }}
        />
      )}
    </div>
  );
}
