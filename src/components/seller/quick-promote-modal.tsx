"use client";
interface Props {
  sellerId: string;
  productId: string;
  onClose: () => void;
  onConfirm: (productId: string) => void;
}

export function QuickPromoteModal({ sellerId, productId, onClose, onConfirm }: Props) {
  const today = new Date();
  const end = new Date(today);
  end.setDate(end.getDate() + 7);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const name = `${sellerId}_${productId}_${fmt(today)}_${fmt(end)}_budget30PLN`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-lg font-medium text-charcoal mb-3">Szybka promocja</h2>
        <p className="text-[13px] text-warm-gray mb-4 leading-relaxed">
          Zamówiłeś kampanię <span className="font-mono text-[11px] bg-cream px-1 rounded break-all">{name}</span>{" "}
          z budżetem <strong>30 PLN CPC</strong> dla produktu <strong>{productId}</strong> na <strong>7 dni</strong>.
          Kampania jest aktywna.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => onConfirm(productId)}
            className="flex-1 bg-charcoal text-white text-[12px] font-medium py-2.5 rounded hover:bg-black transition-colors"
          >
            Dziękujemy ✓
          </button>
          <button
            onClick={onClose}
            className="px-4 text-[12px] text-warm-gray border border-black/15 rounded hover:border-charcoal transition-colors"
          >
            Anuluj
          </button>
        </div>
      </div>
    </div>
  );
}
