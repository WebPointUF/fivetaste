import type { CartItem } from "../data/menu";

export const SERVICE_RATE = 0.08;
export const SERVICE_MIN = 12;

export type OrderMode = "leverans" | "avhamtning";

export const kr = (n: number) => `${new Intl.NumberFormat("sv-SE").format(n)} kr`;

export interface Totals {
  subtotal: number;
  fee: number;
  total: number;
}

/** Service fee applies to delivery: 8 % of subtotal, minimum 12 kr. */
export function calcTotals(lines: CartItem[], mode: OrderMode): Totals {
  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0);
  const fee =
    mode === "leverans" && subtotal > 0
      ? Math.max(SERVICE_MIN, Math.ceil(subtotal * SERVICE_RATE))
      : 0;
  return { subtotal, fee, total: subtotal + fee };
}
