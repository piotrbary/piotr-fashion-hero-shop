"use client";
import { useState } from "react";
import { useSeller } from "@/components/seller/seller-context";
import { getCampaignsBySeller } from "@/data/campaigns";
import type { CampaignStatus } from "@/types";
import { CreateCampaignModal } from "@/components/seller/create-campaign-modal";

const TABS: { label: string; value: CampaignStatus | "wszystkie" }[] = [
  { label: "Wszystkie", value: "wszystkie" },
  { label: "Aktywne", value: "aktywna" },
  { label: "Wstrzymane", value: "wstrzymana" },
  { label: "Zaplanowane", value: "zaplanowana" },
  { label: "Zakończone", value: "zakończona" },
];

const statusColors: Record<CampaignStatus, string> = {
  aktywna: "bg-green-50 text-green-700 border-green-200",
  wstrzymana: "bg-yellow-50 text-yellow-700 border-yellow-200",
  zaplanowana: "bg-blue-50 text-blue-700 border-blue-200",
  zakończona: "bg-gray-50 text-gray-500 border-gray-200",
};

export default function SellerKampanie() {
  const { currentSeller } = useSeller();
  const [tab, setTab] = useState<CampaignStatus | "wszystkie">("wszystkie");
  const [showCreate, setShowCreate] = useState(false);
  const [sortCol, setSortCol] = useState<string>("startDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const allCampaigns = getCampaignsBySeller(currentSeller.id);
  const filtered = tab === "wszystkie" ? allCampaigns : allCampaigns.filter((c) => c.status === tab);
  const sorted = [...filtered].sort((a, b) => {
    const av = (a as unknown as Record<string, unknown>)[sortCol] ?? "";
    const bv = (b as unknown as Record<string, unknown>)[sortCol] ?? "";
    const cmp = String(av).localeCompare(String(bv), "pl", { numeric: true });
    return sortDir === "asc" ? cmp : -cmp;
  });

  function toggleSort(col: string) {
    if (sortCol === col) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortCol(col); setSortDir("desc"); }
  }

  const Th = ({ col, label }: { col: string; label: string }) => (
    <th
      onClick={() => toggleSort(col)}
      className="text-left px-3 py-3 font-medium text-warm-gray text-[11px] uppercase tracking-wider cursor-pointer select-none hover:text-charcoal whitespace-nowrap"
    >
      {label} {sortCol === col ? (sortDir === "asc" ? "↑" : "↓") : ""}
    </th>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-light text-charcoal">Kampanie</h1>
          <p className="text-[12px] text-warm-gray mt-0.5">{allCampaigns.length} kampanii łącznie</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="bg-red-600 text-white text-[12px] font-medium px-4 py-2.5 rounded hover:bg-red-700 transition-colors"
        >
          + Stwórz Kampanię
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 bg-cream rounded-lg p-1 w-fit">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`px-3 py-1.5 rounded text-[12px] font-medium transition-colors ${
              tab === t.value ? "bg-white text-charcoal shadow-sm" : "text-warm-gray hover:text-charcoal"
            }`}
          >
            {t.label} ({t.value === "wszystkie" ? allCampaigns.length : allCampaigns.filter((c) => c.status === t.value).length})
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-black/8 overflow-x-auto">
        <table className="w-full text-[12px]">
          <thead className="border-b border-black/8 bg-[#fafaf9]">
            <tr>
              <Th col="name" label="Nazwa" />
              <Th col="goal" label="Cel" />
              <Th col="status" label="Status" />
              <Th col="placements" label="Placement" />
              <Th col="budget" label="Budżet" />
              <Th col="spent" label="Wydano" />
              <Th col="clicks" label="Kliknięcia" />
              <Th col="orders" label="Sprzedaż" />
              <th className="text-left px-3 py-3 font-medium text-warm-gray text-[11px] uppercase tracking-wider">ROAS</th>
              <Th col="returns" label="Zwroty" />
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {sorted.length === 0 ? (
              <tr><td colSpan={10} className="px-4 py-10 text-center text-warm-gray text-[12px]">Brak kampanii w tej kategorii.</td></tr>
            ) : sorted.map((c) => {
              const roas = c.spent > 0 ? (c.revenue / c.spent).toFixed(2) : "—";
              return (
                <tr key={c.id} className="hover:bg-[#fafaf9] transition-colors">
                  <td className="px-3 py-3 max-w-[180px]">
                    <span className="truncate block font-mono text-[10px] text-charcoal" title={c.name}>{c.name.slice(0, 28)}…</span>
                  </td>
                  <td className="px-3 py-3 capitalize text-warm-gray">{c.goal}</td>
                  <td className="px-3 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusColors[c.status]}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-warm-gray">{c.placements.length === 4 ? "Wszystkie" : c.placements.slice(0, 2).join(", ")}</td>
                  <td className="px-3 py-3 text-right text-charcoal">{c.budget} PLN</td>
                  <td className="px-3 py-3 text-right text-charcoal">{c.spent.toFixed(0)} PLN</td>
                  <td className="px-3 py-3 text-right text-charcoal">{c.clicks.toLocaleString("pl-PL")}</td>
                  <td className="px-3 py-3 text-right text-charcoal">{c.orders}</td>
                  <td className="px-3 py-3 text-right text-charcoal font-medium">{roas}</td>
                  <td className="px-3 py-3 text-right text-charcoal">{c.returns}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showCreate && (
        <CreateCampaignModal
          seller={currentSeller}
          onClose={() => setShowCreate(false)}
        />
      )}
    </div>
  );
}
