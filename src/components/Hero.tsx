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

/** Flip labels on the lower half so the text never reads upside down. */
const labelAngle = (a: number) => (a > 90 && a < 270 ? a + 180 : a);

function Pizza() {
  const step = 360 / SLICES.length;
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Pizza uppdelad i fem smaker" className="pizza-in w-full">
      <circle cx="200" cy="200" r="190" fill="#8A5A2B" />
      <circle cx="200" cy="200" r="190" fill="none" stroke="#F4A261" strokeWidth="3" opacity=".6" />
      {SLICES.map((s, i) => {
        const [x1, y1] = polar(200, 200, 168, i * step + 2);
        const [x2, y2] = polar(200, 200, 168, (i + 1) * step - 2);
        const [lx, ly] = polar(200, 200, 112, i * step + step / 2);
        return (
          <g key={s.label}>
            <path d={`M200 200 L${x1} ${y1} A168 168 0 0 1 ${x2} ${y2} Z`} fill={s.fill} />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#17171A"
              fontFamily="Bricolage Grotesque, sans-serif"
              fontWeight="800"
              fontSize="19"
              transform={`rotate(${labelAngle(i * step + step / 2)} ${lx} ${ly})`}
            >
              {s.label}
            </text>
          </g>
        );
      })}
      <circle cx="200" cy="200" r="14" fill="#17171A" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
      <div>
        <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-panel px-3 py-1.5">
            <Star className="size-4 fill-crust text-crust" aria-hidden />
            <b>4,3 / 5</b>
            <span className="text-muted">100+ omdömen</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-panel px-3 py-1.5">
            <Bike className="size-4 text-tomato" aria-hidden />
            Leverans: 8 % Serviceavgift (minimum 12 kr)
          </span>
        </div>
        <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Five Tastes Pizzeria
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
          Ugnsbakade pizzor, kebab, falafel och hamburgare. Beställ för leverans eller hämta själv.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#meny"
            className="rounded-full bg-tomato px-7 py-3.5 font-bold text-white transition hover:brightness-110"
          >
            Beställ nu
          </a>
          <a
            href="#meny"
            className="rounded-full border border-line px-7 py-3.5 font-bold transition hover:border-crust hover:text-crust"
          >
            Se menyn
          </a>
        </div>
      </div>
      <div className="mx-auto w-full max-w-sm md:max-w-none">
        <Pizza />
      </div>
    </section>
  );
}
