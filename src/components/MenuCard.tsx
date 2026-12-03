import { Minus, Plus } from "lucide-react";
import type { MenuItem } from "../data/menu";

interface Props {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export default function MenuCard({ item, quantity, onAdd, onRemove }: Props) {
  return (
    <article className="flex items-start justify-between gap-4 rounded-2xl bg-panel p-4">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-extrabold leading-tight">{item.name}</h3>
          {item.badge && (
            <span className="rounded-full bg-crust px-2.5 py-0.5 text-xs font-bold text-ink">{item.badge}</span>
          )}
          {item.placeholder && (
            <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">Exempelrätt</span>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
        <p className="mt-3 font-bold text-crust">från {item.price} kr</p>
      </div>
      {quantity === 0 ? (
        <button
          onClick={onAdd}
          aria-label={`Lägg till ${item.name}`}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-tomato text-white transition hover:brightness-110"
        >
          <Plus className="size-5" />
        </button>
      ) : (
        <div className="flex shrink-0 items-center gap-1 rounded-full bg-ink p-1">
          <button
            onClick={onRemove}
            aria-label={`Minska antal ${item.name}`}
            className="grid size-8 place-items-center rounded-full hover:bg-line"
          >
            <Minus className="size-4" />
          </button>
          <span className="w-5 text-center text-sm font-bold" aria-live="polite">
            {quantity}
          </span>
          <button
            onClick={onAdd}
            aria-label={`Öka antal ${item.name}`}
            className="grid size-8 place-items-center rounded-full bg-tomato text-white hover:brightness-110"
          >
            <Plus className="size-4" />
          </button>
        </div>
      )}
    </article>
  );
}
