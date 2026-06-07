"use client";
import { useState } from "react";
import { useSeller } from "@/components/seller/seller-context";

const plans = [
  {
    id: "entry",
    name: "Entry Ads",
    price: 1,
    cpc: "0,4 PLN",
    limit: 10,
    placements: ["Wyniki wyszukiwania", "Kategorie"],
    extras: ["3 darmowe listingi dla nowych", "Raport podstawowy", "Ręczny wybór produktów"],
    color: "border-black/15",
    badge: "",
  },
  {
    id: "grow",
    name: "Grow Ads",
    price: 499,
    cpc: "od 0,6 PLN",
    limit: 50,
    placements: ["Wszystkie placementy"],
    extras: ["Raport podstawowy", "Rozszerzony dashboard"],
    color: "border-blue-400",
    badge: "Popularny",
  },
  {
    id: "pro",
    name: "Pro Ads",
    price: 999,
    cpc: "od 0,8 PLN",
    limit: 200,
    placements: ["Wszystkie placementy"],
    extras: ["Verified Seller Badge", "Analiza efektywności sprzedaży", "Priorytetowe wsparcie"],
    color: "border-amber-400",
    badge: "Premium",
  },
];

export default function SellerPlany() {
  const { currentSeller } = useSeller();
  const [chosen, setChosen] = useState<string | null>(null);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-light text-charcoal">Plany reklamowe</h1>
        <p className="text-[12px] text-warm-gray mt-0.5">
          Twój aktualny plan: <strong className="text-charcoal capitalize">{currentSeller.plan ?? "brak"}</strong>
        </p>
      </div>

      {chosen ? (
        <div className="max-w-md bg-white rounded-xl border border-black/8 p-8 text-center shadow-sm">
          <div className="text-4xl mb-3">🎉</div>
          <h2 className="text-lg font-medium text-charcoal mb-2">Dziękujemy!</h2>
          <p className="text-[13px] text-warm-gray mb-4">
            Wybrałeś plan <strong className="capitalize">{chosen}</strong>. Twoje konto zostało zaktualizowane.
          </p>
          <button onClick={() => setChosen(null)} className="text-[12px] text-warm-gray underline">
            Wróć do planów
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
          {plans.map((plan) => {
            const isCurrent = currentSeller.plan === plan.id;
            return (
              <div
                key={plan.id}
                className={`bg-white rounded-xl border-2 ${plan.color} p-6 flex flex-col relative shadow-sm hover:shadow-md transition-shadow`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-charcoal text-white text-[10px] px-3 py-0.5 rounded-full font-medium">
                    {plan.badge}
                  </span>
                )}
                <h2 className="text-lg font-semibold text-charcoal">{plan.name}</h2>
                <div className="mt-2 mb-4">
                  <span className="text-3xl font-light text-charcoal">{plan.price} PLN</span>
                  <span className="text-[11px] text-warm-gray">/mies.</span>
                </div>
                <div className="text-[12px] text-warm-gray space-y-1 mb-4">
                  <div><span className="font-medium text-charcoal">CPC:</span> {plan.cpc}</div>
                  <div><span className="font-medium text-charcoal">Max produktów:</span> {plan.limit}</div>
                </div>
                <ul className="text-[12px] text-warm-gray space-y-1.5 mb-5 flex-1">
                  {[...plan.placements, ...plan.extras].map((f) => (
                    <li key={f} className="flex items-start gap-1.5">
                      <span className="text-green-500 mt-0.5">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button
                  disabled={isCurrent}
                  onClick={() => setChosen(plan.name)}
                  className={`w-full py-2.5 rounded text-[12px] font-medium transition-colors ${
                    isCurrent
                      ? "bg-cream text-warm-gray cursor-default"
                      : "bg-charcoal text-white hover:bg-black"
                  }`}
                >
                  {isCurrent ? "Aktualny plan" : "Zamawiam"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
