/* ————————————————————————————————————————————————————————————————
   Powder Hound Apparel — authentic catalog data.
   Product names, prices, colors, sizes and copy are sourced from the
   original Powder Hound storefront (powderhound.checkoutstores.com)
   and its published storefront concept. Nothing here is invented.
   ———————————————————————————————————————————————————————————————— */

const ACCOUNT = "bfe5d45b-46f9-4f5f-8866-8ff7414cf4c3";
const ASSET_BASE = `https://app.fulfillengine.com/images/${ACCOUNT}/powederhound/${ACCOUNT}-`;

export const ORIGINAL_STORE = "https://powderhound.checkoutstores.com/";
export const CONTACT_EMAIL = "browndogmarketing@gmail.com";
export const CONTACT_PHONE = "908-507-1678";

/* Colorway names + garment hex, exactly as published by the store. */
export const PALETTE: Record<string, { name: string; hex: string }> = {
  ink: { name: "Black", hex: "#1d1e21" },
  grey: { name: "Grey Frost", hex: "#c0c2c1" },
  red: { name: "Red Frost", hex: "#c04c50" },
  blue: { name: "Maritime Frost", hex: "#709caf" },
  grass: { name: "Green Frost", hex: "#459161" },
  teal: { name: "Heathered Teal", hex: "#36727a" },
  navy: { name: "Navy Frost", hex: "#41485d" },
  blush: { name: "Blush Frost", hex: "#e7b6b6" },
  coal: { name: "Black Frost", hex: "#4c4d50" },
  berry: { name: "Maroon Frost", hex: "#80424f" },
  pink: { name: "Fuchsia Frost", hex: "#d04889" },
  royal: { name: "Royal Frost", hex: "#40619e" },
  purple: { name: "Purple Frost", hex: "#756499" },
  aqua: { name: "Turquoise Frost", hex: "#44b8cb" },
  shale: { name: "Heathered Charcoal", hex: "#646469" },
  deep: { name: "New Navy", hex: "#1e2d42" },
};

export type Shade = keyof typeof PALETTE;

export interface Colorway {
  shade: string;
  name: string;
  hex: string;
  asset: number;
}

export interface SizeOption {
  label: string;
  chest?: string;
  length?: string;
  waist?: string;
  sleeve?: string;
  neck?: string;
  surcharge: number;
}

export type Category = "tees" | "longsleeve" | "hoodies";
export type Group = "short-sleeve" | "bruce-the-king" | "long-sleeve" | "hoodies";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  group: Group;
  categoryLabel: string;
  tagline?: string;
  description: string;
  fabric: string;
  colors: Colorway[];
  sizes: SizeOption[];
  placeholder?: boolean;
  shownIn?: string;
}

/* Garment photo CDN — front / zoom / thumbnail formats. */
export function garmentUrl(asset: number, colorName: string, format: "product" | "zoom" | "thumbnail" = "product") {
  const slug = colorName.toLowerCase().replace(/\s+/g, "-");
  return `${ASSET_BASE}${asset}-front-${slug}-${format}.png`;
}

/* ——— Sizes ——— */
export const TEE_SIZES: SizeOption[] = [
  { label: "XS", chest: "32–34", length: "27", surcharge: 0 },
  { label: "S", chest: "35–37", length: "28", surcharge: 0 },
  { label: "M", chest: "38–40", length: "29", surcharge: 0 },
  { label: "L", chest: "41–43", length: "30", surcharge: 0 },
  { label: "XL", chest: "44–46", length: "31", surcharge: 0 },
  { label: "2XL", chest: "47–49", length: "32", surcharge: 0 },
  { label: "3XL", chest: "50–53", length: "32.5", surcharge: 0 },
  { label: "4XL", chest: "54–57", length: "33", surcharge: 0 },
];

export const LS_SIZES: SizeOption[] = [
  { label: "S", chest: "35–37", waist: "29–31", sleeve: "33½–34", neck: "14–14½", surcharge: 0 },
  { label: "M", chest: "38–40", waist: "32–34", sleeve: "34½–35", neck: "15–15½", surcharge: 0 },
  { label: "L", chest: "41–43", waist: "35–37", sleeve: "35½–36", neck: "16–16½", surcharge: 0 },
  { label: "XL", chest: "44–47", waist: "38–41", sleeve: "36½–37", neck: "17–17½", surcharge: 0 },
  { label: "2XL", chest: "48–51", waist: "42–45", sleeve: "37½", neck: "18–18½", surcharge: 2.5 },
  { label: "3XL", chest: "52–55", waist: "46–49", sleeve: "38½", neck: "19–19½", surcharge: 3.5 },
];

const TRI_FABRIC =
  "District Perfect Tri DTG Tee — soft 4.9 oz tri-blend jersey with a rib-knit crew neck, shoulder-to-shoulder taping and a tear-away label. Printed directly onto the fabric. 50% polyester, 25% combed ring-spun cotton, 25% rayon.";
const LS_FABRIC =
  "Comfort Colors Ringspun Long Sleeve T-Shirt — unisex, pre-shrunk, 100% ringspun cotton.";

function cw(shade: string, asset: number): Colorway {
  const p = PALETTE[shade];
  return { shade, name: p.name, hex: p.hex, asset };
}

/* ——— The twelve published graphic tees ——— */
const tee = (
  id: number,
  name: string,
  cents: number,
  group: Group,
  colors: [string, number][],
  tagline?: string
): Product => ({
  id: `tee-${id}`,
  name,
  price: cents / 100,
  category: "tees",
  group,
  categoryLabel: group === "bruce-the-king" ? "Bruce the King · T-Shirt" : "Regular T-Shirt",
  tagline,
  description: tagline ?? TRI_FABRIC,
  fabric: TRI_FABRIC,
  colors: colors.map(([s, a]) => cw(s, a)),
  sizes: TEE_SIZES,
});

export const TEES: Product[] = [
  tee(6, "Powder Hound Icons Tee", 2715, "short-sleeve", [
    ["ink", 1621843], ["blush", 5359405], ["navy", 2622345], ["grass", 4579574],
    ["red", 82934], ["teal", 590186], ["shale", 6906766], ["berry", 3229229],
    ["royal", 3081470], ["aqua", 3153467], ["pink", 8323358], ["deep", 1720344],
  ], "Our ski-inspired graphics on a soft, everyday tri-blend."),
  tee(4, "First Chair Tee", 2695, "short-sleeve", [
    ["grey", 7144120], ["grass", 8772367], ["coal", 6334052], ["ink", 6252927],
    ["red", 6643087], ["navy", 763576], ["teal", 3854279], ["blush", 3929277],
    ["royal", 4709624], ["aqua", 3601724], ["pink", 7765693], ["berry", 4120444],
  ], "Lightweight and soft for the hours after the last lift."),
  tee(1, "Alpine Logo Tee", 2695, "short-sleeve", [
    ["red", 8577195], ["navy", 7750093], ["coal", 6261328], ["teal", 1279226],
    ["ink", 6300097], ["grass", 18003], ["shale", 5190925], ["purple", 9208286],
    ["royal", 9887225],
  ], "A little mountain spirit to wear all year round."),
  tee(3, "Powder Day Tee", 2695, "short-sleeve", [
    ["blue", 5513320], ["ink", 1022502], ["blush", 2401604], ["navy", 5844587],
    ["coal", 9131123], ["grass", 1335411], ["pink", 1549922], ["shale", 1038254],
    ["teal", 4150538], ["berry", 1751848], ["red", 7170140], ["purple", 2098393],
    ["royal", 9333091], ["aqua", 974155],
  ]),
  tee(5, "Summit Tee", 2695, "short-sleeve", [
    ["blush", 8439512], ["grey", 4967957], ["ink", 1929464], ["red", 4194855],
    ["coal", 8418037], ["grass", 1841756], ["shale", 6840039], ["teal", 2006236],
    ["berry", 7548262], ["navy", 4011792], ["purple", 2133251], ["royal", 745319],
    ["aqua", 263042],
  ]),
  tee(7, "Fresh Tracks Tee", 2695, "short-sleeve", [
    ["teal", 1511049], ["blush", 5367649], ["navy", 4725522], ["red", 2816827],
    ["grass", 9203872], ["pink", 9029238], ["shale", 7248176], ["purple", 3835189],
    ["royal", 955012], ["aqua", 4900744],
  ]),
  tee(8, "I Ski Better Tee", 1195, "short-sleeve", [
    ["ink", 8315735], ["navy", 7439275], ["deep", 903413], ["teal", 4600671],
  ]),
  tee(10, "Last Run Tee", 1195, "short-sleeve", [
    ["navy", 5366914], ["ink", 8980986], ["teal", 9698393], ["deep", 2301993],
  ]),
  tee(11, "Bruce the King Tee No. 1", 1195, "bruce-the-king", [
    ["coal", 754666], ["ink", 3426439], ["royal", 7879066], ["teal", 7376168],
    ["pink", 3911531], ["berry", 4240332], ["navy", 1130004], ["red", 1178288],
    ["aqua", 8462923],
  ]),
  tee(12, "If Skiing Was Easy Tee", 1195, "bruce-the-king", [
    ["blush", 9082793], ["ink", 1825989], ["grey", 7015378], ["red", 5619532],
    ["coal", 8825329], ["grass", 1451961], ["pink", 7325839], ["shale", 3681441],
    ["teal", 1984980], ["blue", 4199635], ["berry", 9586278], ["navy", 445460],
    ["royal", 1727936], ["aqua", 6252406],
  ]),
  tee(13, "Bruce the King Tee No. 3", 1195, "bruce-the-king", [
    ["berry", 2103129], ["ink", 5993271], ["blush", 4819344], ["blue", 9462484],
    ["grass", 7086132], ["pink", 8108405], ["shale", 5051660], ["teal", 3441751],
    ["navy", 9462042], ["red", 1636423], ["purple", 8086911], ["royal", 8330941],
    ["aqua", 1146621],
  ]),
  tee(16, "Bruce the King Tee No. 6", 1195, "bruce-the-king", [
    ["blue", 8152146], ["grey", 458915], ["coal", 5710062], ["grass", 7942229],
    ["ink", 5000159], ["pink", 8050790], ["shale", 9402628], ["teal", 6430603],
    ["navy", 8014680], ["red", 6314616], ["purple", 7594627], ["royal", 8754305],
    ["aqua", 1975654],
  ]),
];

/* ——— The two published Comfort Colors long-sleeve colorway runs ——— */
const longsleeve = (
  key: string,
  shownIn: string,
  colors: [string, number, string][]
): Product => ({
  id: `ls-${key}`,
  name: "Comfort Colors Ringspun Long Sleeve T-Shirt",
  price: 19.4,
  category: "longsleeve",
  group: "long-sleeve",
  categoryLabel: "Long-Sleeve T-Shirt",
  shownIn,
  description: `Unisex, pre-shrunk, 100% ringspun cotton long sleeve. Published in ${colors.length} colors — shown in ${shownIn}.`,
  fabric: LS_FABRIC,
  colors: colors.map(([shade, asset, name]) => ({ shade, name, hex: PALETTE[shade]?.hex ?? "#888888", asset })),
  sizes: LS_SIZES,
});

export const LONGSLEEVES: Product[] = [
  longsleeve("warm", "Terracotta", [
    ["terracotta", 4467938, "Terracotta"],
    ["salmon", 2938071, "Bright Salmon"],
    ["reef", 5526113, "Island Reef"],
    ["berry", 830188, "Berry"],
    ["blossom", 9633034, "Blossom"],
    ["chambray", 3625149, "Chambray"],
    ["mint", 7808222, "Chalky Mint"],
  ]),
  longsleeve("denim", "Blue Jean", [
    ["bluejean", 3676430, "Blue Jean"],
    ["pepper", 4493387, "Pepper"],
    ["caribe", 8773488, "Royal Caribe"],
    ["truenavy", 8178900, "True Navy"],
    ["lagoon", 5758072, "Lagoon"],
    ["salmon", 1124233, "Bright Salmon"],
    ["crunchberry", 8015161, "Crunchberry"],
    ["chinablue", 2955690, "China Blue"],
    ["berry", 6118056, "Berry"],
    ["grape", 4411677, "Grape"],
    ["navy", 7025936, "Navy"],
    ["flo", 6497879, "Flo Blue"],
    ["greeng", 1774756, "Light Green"],
    ["mint", 2994853, "Chalky Mint"],
    ["black", 7732490, "Black"],
    ["paprika", 103874, "Paprika"],
  ]),
];

/* Long-sleeve hex values published by the store (not in the tee palette). */
const LS_HEX: Record<string, string> = {
  Terracotta: "#f2b4a5", "Bright Salmon": "#e86658", "Island Reef": "#97ebbf",
  Berry: "#8d5a71", Blossom: "#fad6e0", Chambray: "#aedbf1", "Chalky Mint": "#74d3bd",
  "Blue Jean": "#5e6d84", Pepper: "#393939", "Royal Caribe": "#219dda",
  "True Navy": "#313a54", Lagoon: "#6cb7b6", Crunchberry: "#ed6f98",
  "China Blue": "#495c85", Grape: "#7a6e92", Navy: "#403F5E", "Flo Blue": "#5b6da7",
  "Light Green": "#7cc27c", Black: "#000000", Paprika: "#ec314a",
};
for (const p of LONGSLEEVES) for (const c of p.colors) c.hex = LS_HEX[c.name] ?? c.hex;

/* ——— Hoodies: no published products yet. Clearly-labelled placeholder. ——— */
export const HOODIE_PLACEHOLDER: Product = {
  id: "hoodies-coming-soon",
  name: "Hoodies — Coming Soon",
  price: 0,
  category: "hoodies",
  group: "hoodies",
  categoryLabel: "Hoodies · Placeholder",
  placeholder: true,
  description:
    "Placeholder listing. The hoodie collection has not been published to the Powder Hound catalog yet, so no name, price or design is shown here. This slot is reserved for the upcoming release — edit this entry once real product data is available.",
  fabric: "Product details pending publication.",
  colors: [],
  sizes: [],
};

export const ALL_PRODUCTS: Product[] = [...TEES, ...LONGSLEEVES, HOODIE_PLACEHOLDER];

export const productById = (id: string) => ALL_PRODUCTS.find((p) => p.id === id);

/* ——— Lifestyle photography (Pexels, as used by the published concept) ——— */
const px = (id: number, w = 1600, h = 1000) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const PHOTOS = {
  hero: {
    src: px(33413116, 2000, 1300),
    alt: "A freeride skier cutting through fresh powder in the Italian Alps",
    focus: "73% 45%",
  },
  chairlift: {
    src: px(28239466, 1400, 1000),
    alt: "Two skiers taking a chairlift over snowy mountain peaks",
    focus: "60% 51%",
  },
  dog: {
    src: px(28593697, 1400, 1000),
    alt: "A dog springing through fresh snow on an alpine ridge",
    focus: "54% 47%",
  },
  uphill: {
    src: px(8682039, 1400, 1700),
    alt: "A skier carrying skis uphill through a snow-covered landscape",
    focus: "57% 51%",
  },
};

/* ——— Authentic brand copy (from the original storefront) ——— */
export const BRAND = {
  tagline: "Ski hard. Laugh often. Chase powder.",
  welcome: "Welcome to Powder Hound Apparel!",
  lead: "For those who live for fresh powder, first chair & good times!",
  paragraphs: [
    "At Powder Hound Apparel, skiing isn't just a sport — it's a lifestyle!",
    "We're all about fresh powder, first chair, deep turns, great friends, cold beers, and the stories that come after an epic day on the mountain.",
    "Our collection of ski-inspired apparel is designed for those who spend their winters chasing snow and their summers dreaming about the next powder day.",
    "Whether you're carving turns out West, hitting the slopes back East, or relaxing at après-ski, we've got something for every Powder Hound.",
  ],
  pullquote: "Life is Better on the Mountain!",
  madeToOrder: "All items are made to order. Allow 7–10 days for your items to ship.",
  returns: "All items are made to order, so sadly no returns.",
};

export const money = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const CATEGORY_META: Record<Category, { label: string; blurb: string }> = {
  tees: { label: "Regular T-Shirts", blurb: "Ski-inspired graphics on a soft, everyday tri-blend." },
  longsleeve: { label: "Long-Sleeve T-Shirts", blurb: "Pre-shrunk, 100% ringspun cotton for the hours after the last lift." },
  hoodies: { label: "Hoodies", blurb: "The upcoming collection — reserved and coming soon." },
};
