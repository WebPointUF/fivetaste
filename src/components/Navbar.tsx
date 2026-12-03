import { ShoppingBag, Star } from "lucide-react";

interface Props {
  count: number;
  onOpenCart: () => void;
}

export default function Navbar({ count, onOpenCart }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight">
          Five Tastes<span className="text-tomato"> Pizzeria</span>
        </a>
        <div className="flex items-center gap-3">
          <span
            className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1 text-sm sm:inline-flex"
            aria-label="Betyg 4,3 av 5, över 100 omdömen"
          >
            <Star className="size-4 fill-crust text-crust" aria-hidden />
            <b>4,3</b>
            <span className="text-muted">(100+ omdömen)</span>
          </span>
          <button
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-full bg-tomato px-4 py-2 text-sm font-bold text-white transition hover:brightness-110"
          >
            <ShoppingBag className="size-4" aria-hidden />
            Varukorg
            {count > 0 && (
              <span className="grid min-w-5 place-items-center rounded-full bg-paper px-1.5 text-xs font-bold text-ink">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
