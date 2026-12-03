import { Bike, Star } from "lucide-react";
import FoodoraLink from "./FoodoraLink";

export default function Hero() {
  return (
    <section id="top" className="hero relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/75 via-ink/55 to-ink" />

      <div className="mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center md:min-h-[640px]">
        <p className="text-sm tracking-[0.3em] text-paper/80">Välkommen till</p>
        <h1 className="mt-3 font-serif-display text-6xl font-bold leading-none sm:text-7xl md:text-8xl">
          Five Tastes
          <span className="mt-2 block text-4xl font-normal italic text-crust sm:text-5xl md:text-6xl">Pizzeria</span>
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/90">
          Ugnsbakade pizzor, kebab, falafel och hamburgare, lagade med omsorg. Beställ för leverans eller hämta själv.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 ring-1 ring-line">
            <Star className="size-4 fill-crust text-crust" aria-hidden />
            <b>4,3 / 5</b>
            <span className="text-muted">100+ omdömen</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 ring-1 ring-line">
            <Bike className="size-4 text-tomato" aria-hidden />
            Leverans: 8 % Serviceavgift (minimum 12 kr)
          </span>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#meny" className="rounded-full bg-tomato px-8 py-3.5 font-bold text-white transition hover:brightness-110">
            Beställ nu
          </a>
          <a
            href="#meny"
            className="rounded-full border border-paper/40 bg-ink/40 px-8 py-3.5 font-bold backdrop-blur transition hover:border-crust hover:text-crust"
          >
            Se menyn
          </a>
        </div>
        <FoodoraLink className="mt-5" />
      </div>
    </section>
  );
}
