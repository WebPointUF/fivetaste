import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";
import type { Cart } from "../hooks/useCart";
import { kr } from "../lib/format";

interface Props {
  open: boolean;
  cart: Cart;
  onClose: () => void;
}

const field =
  "w-full rounded-lg border border-line bg-panel px-3 py-2.5 text-sm placeholder:text-muted focus:border-crust focus:outline-none";

export default function CheckoutModal({ open, cart, onClose }: Props) {
  const { mode, totals, lines, clear } = cart;
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [orderNo, setOrderNo] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ address?: string; phone?: string }>({});

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, orderNo]);

  if (!open) return null;

  function close() {
    if (orderNo) {
      clear();
      setAddress("");
      setPhone("");
      setOrderNo(null);
    }
    setErrors({});
    onClose();
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (mode === "leverans" && address.trim().length < 5) next.address = "Ange din leveransadress, till exempel gata och nummer.";
    if (phone.replace(/\D/g, "").length < 7) next.phone = "Ange ett telefonnummer med minst 7 siffror.";
    setErrors(next);
    if (Object.keys(next).length === 0) setOrderNo(String(Math.floor(1000 + Math.random() * 9000)));
  }

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Kassa">
      <div className="absolute inset-0 bg-black/70" onClick={close} />
      <div className="pop-in relative max-h-full w-full max-w-md overflow-y-auto rounded-2xl bg-ink p-6 ring-1 ring-line">
        <button onClick={close} aria-label="Stäng" className="absolute right-4 top-4 rounded-full p-2 hover:bg-panel">
          <X className="size-5" />
        </button>

        {orderNo ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto size-14 text-crust" aria-hidden />
            <h2 className="mt-4 font-display text-2xl font-extrabold">Tack för din beställning!</h2>
            <p className="mt-2 text-muted">Ordernummer #{orderNo}</p>
            <p className="mt-4 text-sm text-muted">
              {mode === "leverans"
                ? `Vi levererar till ${address}. Vi ringer ${phone} om något är oklart.`
                : `Din order är klar för avhämtning om cirka 20 minuter. Vi ringer ${phone} om något är oklart.`}
            </p>
            <p className="mt-4 text-lg font-extrabold">Totalt {kr(totals.total)}</p>
            <button onClick={close} className="mt-6 w-full rounded-full bg-tomato py-3.5 font-bold text-white hover:brightness-110">
              Klart
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 className="font-display text-2xl font-extrabold">Kassa</h2>
            <p className="mt-1 text-sm text-muted">
              {mode === "leverans" ? "Leverans" : "Avhämtning"} · {lines.length} {lines.length === 1 ? "rätt" : "rätter"}
            </p>

            <div className="mt-5 space-y-4">
              {mode === "leverans" && (
                <div>
                  <label htmlFor="address" className="mb-1.5 block text-sm font-medium">
                    Leveransadress
                  </label>
                  <input
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Gatuadress, postnummer, ort"
                    autoComplete="street-address"
                    className={field}
                    aria-invalid={!!errors.address}
                  />
                  {errors.address && <p className="mt-1 text-sm text-tomato">{errors.address}</p>}
                </div>
              )}
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
                  Telefonnummer
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="070-123 45 67"
                  autoComplete="tel"
                  className={field}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <p className="mt-1 text-sm text-tomato">{errors.phone}</p>}
              </div>
            </div>

            <dl className="mt-6 space-y-1.5 border-t border-line pt-4 text-sm">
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
            <p className="mt-3 text-xs text-muted">Betalning sker vid leverans eller avhämtning. Detta är en demo, ingen riktig order skickas.</p>
            <button type="submit" className="mt-5 w-full rounded-full bg-tomato py-3.5 font-bold text-white hover:brightness-110">
              Lägg beställning
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
