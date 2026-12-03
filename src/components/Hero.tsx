import { Bike, Star } from "lucide-react";

/** Pizza cut into five slices, one per taste. */
const SLICES = [
  { fill: "#E63946", label: "Tomat" },
  { fill: "#F4A261", label: "Ost" },
  { fill: "#C9B38A", label: "Skinka" },
  { fill: "#7A8F5A", label: "Svamp" },
  { fill: "#F2D8C4", label: "Räkor" },
];

function polar(cx: number, cy: number, r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
}

function Pizza() {
  const step = 360 / SLICES.length;
  return (
    <svg viewBox="0 0 400 400" aria-hidden className="pizza-in w-full">
      <circle cx="200" cy="200" r="190" fill="#8A5A2B" />
      <circle cx="200" cy="200" r="190" fill="none" stroke="#F4A261" strokeWidth="3" opacity=".6" />
      {SLICES.map((s, i) => {
        const [x1, y1] = polar(200, 200, 168, i * step + 2);
        const [x2, y2] = polar(200, 200, 168, (i + 1) * step - 2);
        return (
          <g key={s.label}>
            <path d={`M200 200 L${x1} ${y1} A168 168 0 0 1 ${x2} ${y2} Z`} fill={s.fill} />
          </g>
        );
      })}
      <circle cx="200" cy="200" r="14" fill="#17171A" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero relative isolate overflow-hidden">
      {/* Pizza, cropped at the bottom edge and dimmed behind the text */}
      <div className="pointer-events-none absolute -bottom-[30%] left-1/2 -z-10 w-[min(120vw,760px)] -translate-x-1/2 opacity-45">
        <Pizza />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/45 to-ink" />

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
      </div>
    </section>
  );
}
