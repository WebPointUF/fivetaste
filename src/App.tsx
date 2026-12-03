import { useEffect, useMemo, useState } from "react";
import { menu } from "./data/menu";
import { useCart } from "./hooks/useCart";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryBar from "./components/CategoryBar";
import MenuCard from "./components/MenuCard";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import MobileCartBar from "./components/MobileCartBar";

export default function App() {
  const cart = useCart();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(menu[0].id);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const q = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      menu
        .map((c) => ({
          ...c,
          items: q
            ? c.items.filter((i) => `${i.name} ${i.description}`.toLowerCase().includes(q))
            : c.items,
        }))
        .filter((c) => c.items.length > 0),
    [q],
  );

  // Highlight the category tab for the section currently in view.
  useEffect(() => {
    const sections = visible
      .map((c) => document.getElementById(`cat-${c.id}`))
      .filter((el): el is HTMLElement => el !== null);
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id.replace("cat-", ""));
      },
      { rootMargin: "-170px 0px -65% 0px" },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [visible]);

  const select = (id: string) => {
    setActive(id);
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const qty = (id: string) => cart.lines.find((l) => l.item.id === id)?.quantity ?? 0;

  return (
    <>
      <Navbar count={cart.count} onOpenCart={() => setCartOpen(true)} />
      <main className="pb-24 md:pb-12">
        <Hero />
        <div id="meny" className="scroll-mt-14" />
        <CategoryBar categories={visible} active={active} query={query} onQuery={setQuery} onSelect={select} />

        <div className="mx-auto max-w-6xl space-y-12 px-4 py-10">
          {visible.length === 0 && (
            <p className="py-16 text-center text-muted">
              Inga rätter matchar "{query}". Prova ett annat namn eller en annan ingrediens.
            </p>
          )}
          {visible.map((c) => (
            <section key={c.id} id={`cat-${c.id}`} className="scroll-mt-44">
              <h2 className="font-display text-3xl font-extrabold tracking-tight">{c.name}</h2>
              {c.intro && <p className="mt-1 text-sm text-muted">{c.intro}</p>}
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {c.items.map((i) => (
                  <MenuCard
                    key={i.id}
                    item={i}
                    quantity={qty(i.id)}
                    onAdd={() => cart.add(i)}
                    onRemove={() => cart.setQuantity(i.id, -1)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="border-t border-line px-4 py-8 text-center text-sm text-muted">
          Five Tastes Pizzeria · Betyg 4,3/5 från 100+ omdömen · Leverans: 8 % Serviceavgift (minimum 12 kr)
        </footer>
      </main>

      <MobileCartBar count={cart.count} total={cart.totals.total} onOpen={() => setCartOpen(true)} />
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />
      <CheckoutModal open={checkoutOpen} cart={cart} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}
