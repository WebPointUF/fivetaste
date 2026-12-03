import { ShoppingBag } from "lucide-react";
import { kr } from "../lib/format";

interface Props {
  count: number;
  total: number;
  onOpen: () => void;
}

export default function MobileCartBar({ count, total, onOpen }: Props) {
  if (count === 0) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 p-3 md:hidden">
      <button
        onClick={onOpen}
        className="flex w-full items-center justify-between rounded-full bg-tomato px-5 py-3.5 font-bold text-white shadow-xl"
      >
        <span className="inline-flex items-center gap-2">
          <ShoppingBag className="size-5" aria-hidden />
          Visa varukorg ({count})
        </span>
        <span>{kr(total)}</span>
      </button>
    </div>
  );
}
