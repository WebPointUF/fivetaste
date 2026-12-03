import type { MenuItem } from "../data/menu";

/** Lowercase and fold å/ä/ö/é etc. so "rakor" finds "räkor". */
export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/**
 * What people type -> words that should also match.
 * Keys and values are written normally; they are normalized on load.
 */
const SYNONYMS: Record<string, string[]> = {
  svamp: ["champinjoner", "kantareller", "champinjon", "kantarell", "funghi"],
  champinjon: ["champinjoner", "svamp"],
  champignon: ["champinjoner", "svamp"],
  skinka: ["skinka", "ham"],
  ham: ["skinka"],
  rakor: ["raka", "rakor"],
  fisk: ["tonfisk", "rakor", "musslor"],
  skaldjur: ["rakor", "musslor"],
  tuna: ["tonfisk"],
  kott: ["oxfile", "kottfars", "kebabkott", "flaskfile", "skinka", "bacon", "salami"],
  nöt: ["oxfile", "kottfars"],
  flask: ["flaskfile", "skinka", "bacon"],
  fagel: ["kyckling"],
  hons: ["kyckling"],
  ostar: ["ost", "mozzarella", "camembert", "adelost", "feta"],
  vegetarisk: ["vegetarisk", "funghi", "oliver", "paprika", "kronartskocka", "falafel"],
  veg: ["vegetarisk", "falafel"],
  tomater: ["tomat", "tomatsas"],
  vitlok: ["vitlokssas", "vitlok"],
  burgare: ["hamburgare", "burgare"],
  hamburgare: ["hogrevsburgare", "cheeseburgare", "tryffelburgare"],
  dryck: ["coca", "cola", "fanta", "sprite"],
  läsk: ["coca", "cola", "fanta", "sprite"],
  pommes: ["pommes", "frites"],
  fries: ["pommes", "frites"],
  salad: ["sallad"],
  stark: ["fefferoni", "stark"],
  stek: ["oxfile", "flaskfile"],
};

const syn: Record<string, string[]> = Object.fromEntries(
  Object.entries(SYNONYMS).map(([k, v]) => [normalize(k), v.map(normalize)]),
);

/** Edit distance where swapping two neighbouring letters counts as one typo. */
function distance(a: string, b: string): number {
  if (a === b) return 0;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

/** How many typos we forgive for a word of this length. */
const tolerance = (len: number) => (len <= 3 ? 0 : len <= 6 ? 1 : 2);

/** Does the typed word t match a word w from the menu? */
function wordMatches(t: string, w: string): boolean {
  // Short words must start the menu word; longer ones may sit inside a compound ("kebabsallad").
  if (w.startsWith(t) || (t.length >= 5 && w.includes(t))) return true;
  const k = tolerance(t.length);
  if (k === 0) return false;
  // Compare against the whole word and against a same-length prefix,
  // so "champinjon" still matches "champinjoner".
  return distance(t, w) <= k || distance(t, w.slice(0, t.length)) <= k;
}

export function matchesQuery(item: MenuItem, query: string): boolean {
  const tokens = normalize(query).split(" ").filter(Boolean);
  if (tokens.length === 0) return true;
  const words = normalize(`${item.name} ${item.description}`).split(" ");

  // Every typed word must match, either directly or through a synonym.
  return tokens.every((t) => {
    // Look up synonyms with the same typo tolerance, so "svmap" still means "svamp".
    const k = tolerance(t.length);
    const extra = Object.keys(syn).filter((key) => key === t || (k > 0 && distance(t, key) <= k));
    const options = [t, ...extra.flatMap((key) => syn[key])];
    return options.some((o) => words.some((w) => wordMatches(o, w)));
  });
}
