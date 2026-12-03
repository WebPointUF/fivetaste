export interface MenuItem {
  id: string;
  name: string;
  /** Price in SEK */
  price: number;
  description: string;
  /** Optional highlight, e.g. "Husets Special" */
  badge?: string;
  /** True for example items that should be replaced with real data */
  placeholder?: boolean;
}

export interface Category {
  id: string;
  name: string;
  /** Short note shown under the category heading */
  intro?: string;
  items: MenuItem[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  /** Optional note or allergy info from the customer */
  note: string;
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[åä]/g, "a")
    .replace(/ö/g, "o")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const item = (
  name: string,
  price: number,
  description: string,
  extra: Partial<Pick<MenuItem, "badge" | "placeholder">> = {},
): MenuItem => ({ id: slug(name), name, price, description, ...extra });

/** Example item: replace with real data before launch. */
const ph = (name: string, price: number, description: string): MenuItem =>
  item(name, price, description, { placeholder: true });

export const menu: Category[] = [
  {
    id: "ordinarie-pizzor",
    name: "Ordinarie pizzor",
    items: [
      item("Margherita", 105, "Ost och tomatsås"),
      item("Vesuvio", 105, "Tomatsås, ost & skinka"),
      item("Calzone (inbakad)", 115, "Tomatsås, Ost, Skinka"),
      item("Tono", 105, "Tomatsås, ost & tonfisk"),
      item("Sorrento", 115, "Tomatsås, skinka, ost & räkor"),
      item("Al Funghi", 105, "Tomatsås, ost & färska champinjoner"),
      item("Capricciosa", 105, "Tomatsås, ost, skinka, färska champinjoner"),
      item("Hawaii", 105, "Tomatsås, ost, ananas, skinka"),
      item("Paesana", 115, "Tomatsås, ost, bacon, lök"),
      item(
        "Vegetarisk",
        105,
        "Tomatsås, ost, lök, färska champinjoner, oliver, färsk paprika, färska tomater & kronärtskocka",
      ),
      item(
        "Long John (Ordinarie)",
        84,
        "Lång John är en krispig pizza med ost, tomatsås och olika pålägg.",
      ),
    ],
  },
  {
    id: "specialpizzor",
    name: "Specialpizzor",
    items: [
      item("Quattro Stagioni", 119, "Tomatsås, ost, skinka, färska champinjoner, musslor, kronärtskocka"),
      item("Kebabpizza", 119, "Tomatsås, ost, kebabkött, lök, fefferoni"),
      item("Babylon", 119, "Tomatsås, ost, bacon, salami, färska champinjoner, lök & fefferoni."),
      item("Tropicana", 119, "Ost, tomatsås, skinka, räkor, banan & fläskfilé."),
      item("Provencale", 119, "Ost, tomatsås, färska champinjoner, lök, paprika & oxfilé."),
      item(
        "Mexicana super",
        119,
        "Tomatsås, ost, färska champinjoner, lök, färsk paprika, färska tomater, oxfilé & köttfärs.",
      ),
      item("Kyckling Pizza", 119, "Tomatsås, ost, kyckling, ananas, banan och curry."),
      item("Salami Pizza", 115, "Tomatsås, ost & salami."),
      item("Piskatora Pizza", 119, "Tomatsås, ost, tonfisk och räkor."),
      item("Paradiso Pizza", 119, "Tomatsås, ost, färska champinjoner och räkor."),
      item("Marinara Pizza", 119, "Tomatsås, ost, räkor och musslor."),
      item("Long John (Special)", 119, "Tomatsås, ost, skinka, tonfisk & räkor"),
    ],
  },
  {
    id: "super-special-pizzor",
    name: "Super Special Pizzor",
    items: [
      item(
        "Five tastes",
        125,
        "Ost, tomatsås, färska champinjoner, skinka, räkor, oxfilé, fläskfilé, färska tomat & bearnaisesås",
        { badge: "Husets Special" },
      ),
      item("Parma Pizza", 125, "Tomatsås, ost, lufttorkad skinka, mozzarella, ruccolasallad, vitlök och färska tomater."),
      item("Kantarell Pizza", 125, "Tomatsås, ost, oxfilé, kantareller, soltorkade tomater och bearnaisesås."),
      item("Fem Ostar", 125, "Tomatsås, ost, mozzarella, camembert ost, ädelost och feta ost."),
    ],
  },
  {
    id: "kebab",
    name: "Kebab",
    intro: "Exempelrätter – ersätt med riktig meny.",
    items: [
      ph("Kebabtallrik", 119, "Kebabkött, pommes, sallad och vald sås"),
      ph("Kebabrulle", 99, "Kebabkött, sallad och sås i tunnbrödsrulle"),
      ph("Kebab med bröd", 99, "Kebabkött, sallad och sås i pitabröd"),
    ],
  },
  {
    id: "falafel",
    name: "Falafel",
    intro: "Exempelrätter – ersätt med riktig meny.",
    items: [
      ph("Falafeltallrik", 109, "Falafel, pommes, sallad, hummus och vald sås"),
      ph("Falafelrulle", 89, "Falafel, sallad och sås i tunnbrödsrulle"),
      ph("Falafel med bröd", 89, "Falafel, sallad och sås i pitabröd"),
    ],
  },
  {
    id: "hamburgare",
    name: "Hamburgare",
    intro: "Exempelrätter – ersätt med riktig meny.",
    items: [
      ph("Högrevsburgare 150g", 109, "Högrevsburgare, sallad, tomat, dressing och hamburgerbröd"),
      ph("Cheeseburgare", 99, "Burgare, cheddar, sallad, gurka och dressing"),
      ph("Tryffelburgare", 129, "Högrevsburgare, tryffelmajonnäs, rödlök och cheddar"),
    ],
  },
  {
    id: "sallader",
    name: "Sallader",
    intro: "Exempelrätter – ersätt med riktig meny.",
    items: [
      ph("Kebabsallad", 99, "Kebabkött, sallad, tomat, gurka, lök och vald sås"),
      ph("Räksallad", 105, "Räkor, sallad, tomat, gurka, ägg och dressing"),
      ph("Grekisk sallad", 95, "Fetaost, oliver, tomat, gurka, rödlök och oregano"),
    ],
  },
  {
    id: "tillbehor",
    name: "Tillbehör",
    intro: "Exempelrätter – ersätt med riktig meny.",
    items: [
      ph("Pommes frites", 35, "Frasiga pommes frites"),
      ph("Pizzabröd", 45, "Ugnsbakat bröd med vitlök och ost"),
      ph("Mozzarella sticks", 55, "Fem panerade mozzarellapinnar"),
    ],
  },
  {
    id: "saser",
    name: "Såser",
    intro: "Exempelrätter – ersätt med riktig meny.",
    items: [
      ph("Kebabsås mild", 10, "Mild kebabsås"),
      ph("Kebabsås stark", 10, "Stark kebabsås"),
      ph("Bearnaisesås", 12, "Krämig bearnaisesås"),
      ph("Vitlökssås", 10, "Svalkande vitlökssås"),
    ],
  },
  {
    id: "drycker",
    name: "Drycker",
    intro: "Exempelrätter – ersätt med riktig meny.",
    items: [
      ph("Coca-Cola 33cl", 25, "Burk 33 cl"),
      ph("Fanta 33cl", 25, "Burk 33 cl"),
      ph("Sprite 33cl", 25, "Burk 33 cl"),
    ],
  },
];
