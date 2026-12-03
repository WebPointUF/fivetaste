import { useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import type { Category } from "../data/menu";

interface Props {
  categories: Category[];
  active: string;
  query: string;
  onQuery: (q: string) => void;
  onSelect: (id: string) => void;
}

export default function CategoryBar({ categories, active, query, onQuery, onSelect }: Props) {
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Keep the active tab visible in the horizontal strip.
  useEffect(() => {
    // Scroll only the tab strip, never the page itself.
    const tab = tabs.current[active];
    const strip = tab?.parentElement;
    if (!tab || !strip) return;
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div className="sticky top-14 z-30 border-b border-line bg-ink/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 pt-3">
        <label className="relative block">
          <span className="sr-only">Sök i menyn</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Sök pizza, ingrediens..."
            className="w-full rounded-full border border-line bg-panel py-2.5 pl-11 pr-10 text-sm placeholder:text-muted focus:border-crust focus:outline-none"
          />
          {query && (
            <button
              onClick={() => onQuery("")}
              aria-label="Rensa sökning"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:text-paper"
            >
              <X className="size-4" />
            </button>
          )}
        </label>
        <nav aria-label="Menykategorier" className="scrollbar-none -mx-4 flex gap-1 overflow-x-auto px-4 py-2">
          {categories.map((c) => (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[c.id] = el;
              }}
              onClick={() => onSelect(c.id)}
              aria-current={active === c.id ? "true" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                active === c.id ? "bg-crust text-ink" : "text-muted hover:text-paper"
              }`}
            >
              {c.name}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
