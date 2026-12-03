import { useEffect } from "react";
import { Bike, Minus, Plus, Store, X } from "lucide-react";
import type { Cart } from "../hooks/useCart";
import { kr } from "../lib/format";
import FoodoraLink from "./FoodoraLink";

interface Props {
  open: boolean;
  cart: Cart;
  onClose: () => void;
  onCheckout: () => void;
}

export default function CartDrawer({ open, cart, onClose, onCheckout }: Props) {
  const { lines, mode, setMode, setQuantity, setNote, totals } = cart;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Varukorg">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <aside className="sheet-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ink shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-xl font-extrabold">Din varukorg</h2>
          <button onClick={onClose} aria-label="Stäng varukorgen" className="rounded-full p-2 hover:bg-panel">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="grid grid-cols-2 gap-1 rounded-full bg-panel p-1" role="group" aria-label="Leveranssätt">
            {(
              [
                ["leverans", "Leverans", Bike],
                ["avhamtning", "Avhämtning", Store],
              ] as const
            ).map(([value, label, Icon]) => (
              <button
                key={value}
                onClick={() => setMode(value)}
                aria-pressed={mode === value}
                className={`inline-flex items-center justify-center gap-2 rounded-full py-2 text-sm font-bold transition ${
                  mode === value ? "bg-crust text-ink" : "text-muted hover:text-paper"
                }`}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">
            {mode === "leverans"
              ? "Leverans: 8 % Serviceavgift (minimum 12 kr)"
              : "Ingen serviceavgift vid avhämtning."}
          </p>

          {lines.length === 0 ? (
            <p className="py-16 text-center text-muted">
              Varukorgen är tom. Lägg till en pizza från menyn för att komma igång.
            </p>
          ) : (
            <ul className="mt-5 space-y-5">
              {lines.map((l) => (
                <li key={l.item.id}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold">{l.item.name}</p>
                      <p className="text-sm text-muted">{kr(l.item.price)} per styck</p>
                    </div>
                    <p className="font-bold">{kr(l.item.price * l.quantity)}</p>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex items-center gap-1 rounded-full bg-panel p-1">
                      <button
                        onClick={() => setQuantity(l.item.id, -1)}
                        aria-label={`Minska antal ${l.item.name}`}
                        className="grid size-8 place-items-center rounded-full hover:bg-line"
                      >
                        <Minus className="size-4" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{l.quantity}</span>
                      <button
                        onClick={() => setQuantity(l.item.id, 1)}
                        aria-label={`Öka antal ${l.item.name}`}
                        className="grid size-8 place-items-center rounded-full hover:bg-line"
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                    <input
                      value={l.note}
                      onChange={(e) => setNote(l.item.id, e.target.value)}
                      placeholder="Anteckning eller allergi"
                      aria-label={`Anteckning för ${l.item.name}`}
                      className="min-w-0 flex-1 rounded-lg border border-line bg-panel px-3 py-2 text-sm placeholder:text-muted focus:border-crust focus:outline-none"
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-line px-5 py-4">
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Delsumma</dt>
              <dd>{kr(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Serviceavgift</dt>
              <dd>{kr(totals.fee)}</dd>
            </div>
            <div className="flex justify-between pt-2 text-lg font-extrabold">
              <dt>Totalt</dt>
              <dd>{kr(totals.total)}</dd>
            </div>
          </dl>
          <button
            onClick={onCheckout}
            disabled={lines.length === 0}
            className="mt-4 w-full rounded-full bg-tomato py-3.5 font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Till kassan
          </button>
          <FoodoraLink className="mt-3 w-full" />
        </div>
      </aside>
    </div>
  );
}
