import { useCallback, useMemo, useState } from "react";
import type { CartItem, MenuItem } from "../data/menu";
import { calcTotals, type OrderMode } from "../lib/format";

export function useCart() {
  const [lines, setLines] = useState<CartItem[]>([]);
  const [mode, setMode] = useState<OrderMode>("leverans");

  const add = useCallback((item: MenuItem) => {
    setLines((prev) => {
      const found = prev.find((l) => l.item.id === item.id);
      return found
        ? prev.map((l) => (l.item.id === item.id ? { ...l, quantity: l.quantity + 1 } : l))
        : [...prev, { item, quantity: 1, note: "" }];
    });
  }, []);

  const setQuantity = useCallback((id: string, delta: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.item.id === id ? { ...l, quantity: l.quantity + delta } : l))
        .filter((l) => l.quantity > 0),
    );
  }, []);

  const setNote = useCallback((id: string, note: string) => {
    setLines((prev) => prev.map((l) => (l.item.id === id ? { ...l, note } : l)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const totals = useMemo(() => calcTotals(lines, mode), [lines, mode]);
  const count = useMemo(() => lines.reduce((n, l) => n + l.quantity, 0), [lines]);

  return { lines, mode, setMode, add, setQuantity, setNote, clear, totals, count };
}

export type Cart = ReturnType<typeof useCart>;
