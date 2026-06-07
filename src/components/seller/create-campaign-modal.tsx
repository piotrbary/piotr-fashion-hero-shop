"use client";
import { useState } from "react";
import { products } from "@/data/products";
import type { Seller } from "@/types";

const STEPS = ["Nazwa", "Cel", "Placementy", "Budżet"];
const GOALS = ["sprzedaż", "zasięg", "kliknięcia"];
const ALL_PLACEMENTS = ["wyszukiwanie", "kategorie", "strona główna", "lista produktów"];

interface Props { seller: Seller; onClose: () => void; }

export function CreateCampaignModal({ seller, onClose }: Props) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("sprzedaż");
  const [placements, setPlacements] = useState<string[]>([]);
  const [budget, setBudget] = useState(30);
  const [done, setDone] = useState(false);

  const maxBudget = seller.plan === "entry" ? 30 : seller.plan === "grow" ? 499 : 999;
  const sellerProducts = products.filter((p) => p.sellerId === seller.id);

  function togglePlacement(p: string) {
    setPlacements((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]);
  }

  const canNext =
    (step === 0 && name.trim().length > 0) ||
    (step === 1) ||
    (step === 2 && placements.length > 0) ||
    (step === 3);

  if (done) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
        <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full mx-4 text-center" onClick={(e) => e.stopPropagation()}>
          <div className="text-4xl mb-3">🎉</div>
          <h2 className="text-lg font-medium text-charcoal mb-2">Kampania aktywna!</h2>
          <p className="text-[13px] text-warm-gray mb-5">
            Kampania <strong className="text-charcoal">{name}</strong> została utworzona z budżetem{" "}
            <strong>{budget} PLN</strong>.
          </p>
          <button onClick={onClose} className="bg-charcoal text-white text-[12px] font-medium px-6 py-2.5 rounded hover:bg-black transition-colors">
            Zamknij
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Steps header */}
        <div className="flex border-b border-black/8">
          {STEPS.map((s, i) => (
            <div key={s} className={`flex-1 py-3 text-center text-[11px] font-medium border-b-2 transition-colors ${i === step ? "border-charcoal text-charcoal" : i < step ? "border-green-400 text-green-600" : "border-transparent text-warm-gray"}`}>
              <span className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] mr-1 ${i < step ? "bg-green-400 text-white" : i === step ? "bg-charcoal text-white" : "bg-black/10 text-warm-gray"}`}>{i < step ? "✓" : i + 1}</span>
              {s}
            </div>
          ))}
        </div>

        <div className="p-6">
          {step === 0 && (
            <div>
              <h3 className="text-[14px] font-medium text-charcoal mb-3">Nazwa kampanii</h3>
              <input
                value={name} onChange={(e) => setName(e.target.value)}
                placeholder="np. Letnia promocja butów"
                className="w-full border border-black/15 rounded px-3 py-2.5 text-[13px] focus:outline-none focus:border-charcoal"
              />
            </div>
          )}
          {step === 1 && (
            <div>
              <h3 className="text-[14px] font-medium text-charcoal mb-3">Cel kampanii</h3>
              <div className="space-y-2">
                {GOALS.map((g) => (
                  <label key={g} className={`flex items-center gap-3 p-3 rounded border cursor-pointer transition-colors ${goal === g ? "border-charcoal bg-cream" : "border-black/15 hover:border-charcoal/40"}`}>
                    <input type="radio" name="goal" value={g} checked={goal === g} onChange={() => setGoal(g)} className="accent-charcoal" />
                    <span className="text-[13px] text-charcoal capitalize">{g}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <h3 className="text-[14px] font-medium text-charcoal mb-3">Placementy</h3>
              <div className="space-y-2">
                {ALL_PLACEMENTS.map((p) => {
                  const disabled = seller.plan === "entry" && !["wyszukiwanie", "kategorie"].includes(p);
                  return (
                    <label key={p} className={`flex items-center gap-3 p-3 rounded border transition-colors ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"} ${placements.includes(p) ? "border-charcoal bg-cream" : "border-black/15 hover:border-charcoal/40"}`}>
                      <input type="checkbox" checked={placements.includes(p)} disabled={disabled} onChange={() => togglePlacement(p)} className="accent-charcoal" />
                      <span className="text-[13px] text-charcoal capitalize">{p}</span>
                      {disabled && <span className="ml-auto text-[10px] text-warm-gray">Grow/Pro</span>}
                    </label>
                  );
                })}
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <h3 className="text-[14px] font-medium text-charcoal mb-3">Budżet (PLN CPC)</h3>
              <p className="text-[11px] text-warm-gray mb-3">Maks. dla Twojego planu: <strong>{maxBudget} PLN</strong></p>
              <input
                type="number" min={1} max={maxBudget} value={budget}
                onChange={(e) => setBudget(Math.min(maxBudget, Math.max(1, Number(e.target.value))))}
                className="w-full border border-black/15 rounded px-3 py-2.5 text-[13px] focus:outline-none focus:border-charcoal mb-3"
              />
              <div className="text-[11px] text-warm-gray space-y-1 bg-cream rounded p-3">
                <div><span className="font-medium">Nazwa:</span> {name}</div>
                <div><span className="font-medium">Cel:</span> {goal}</div>
                <div><span className="font-medium">Placementy:</span> {placements.join(", ") || "—"}</div>
                <div><span className="font-medium">Budżet:</span> {budget} PLN / 7 dni</div>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 px-6 pb-6">
          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="px-4 py-2.5 text-[12px] border border-black/15 rounded text-warm-gray hover:border-charcoal transition-colors">
              Wstecz
            </button>
          )}
          <button
            disabled={!canNext}
            onClick={() => step === STEPS.length - 1 ? setDone(true) : setStep(step + 1)}
            className="flex-1 bg-charcoal text-white text-[12px] font-medium py-2.5 rounded hover:bg-black transition-colors disabled:opacity-40"
          >
            {step === STEPS.length - 1 ? "Aktywuj kampanię" : "Dalej"}
          </button>
          <button onClick={onClose} className="px-4 py-2.5 text-[12px] border border-black/15 rounded text-warm-gray hover:border-charcoal transition-colors">
            Anuluj
          </button>
        </div>
      </div>
    </div>
  );
}
