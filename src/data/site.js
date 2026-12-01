import { PRODUCTS, SITUATIONS } from "./products.js";

export const EMAIL = "info@miningsafetyflag.com";
export const WEB = "www.miningsafetyflag.com";
export const ADDRESS = [
  "10th Floor, Parinee Cresenzo, C-30, G Block,",
  "Bandra Kurla Complex, Bandra East,",
  "Mumbai, India",
];
export const COMPANY = "UNXT Industrial Solutions LLP";

export const asset = (p) => `${import.meta.env.BASE_URL}assets/${p}`;
// Products from the API carry their own picture address (imgUrl); the bundled ones use the local files.
export const productImg = (p) => p.imgUrl || asset(`img/products/${p.img}.webp`);
export const heroImg = (name) => asset(`img/hero/${name}.webp`);

export const slugify = (s) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* Categories use the same section names as the printed catalogue. */
const CAT_INFO = {
  "Road Safety": "Cones, message plates and chains that mark lanes, closures and boundaries.",
  "Batons & Delineators": "LED traffic batons that signal stop and go, day or night.",
  "Posts & Bollards": "Flexible spring posts that divide lanes and bounce back after a hit.",
  "Barriers": "Expandable barriers that close off work zones and restricted areas.",
  "Speed Breakers & Rumble Strips": "Humps and cable protectors that slow vehicles and protect cables.",
  "Mirrors": "Convex, dome and under-vehicle mirrors that show what you cannot see.",
  "Parking & Protection": "Wheel stoppers, wall and corner guards, road studs and solar studs.",
  "Queue Management": "Stainless posts and belts that keep queues and VIP areas in order.",
  "Marine Safety": "Life buoys and life jackets for people on or beside water.",
  "Retro Tape": "Reflective tape that makes trucks, trailers and barriers visible at night.",
  "Construction": "Wheelbarrows and handcarts that take the weight off the worker.",
  "Handheld Detectors": "Metal detectors and breath alcohol testers for screening points.",
  "Showers & Eyewashers": "Emergency showers and eyewash stations for chemical splashes.",
  "Safety Gloves": "Nitrile and latex coated gloves rated for abrasion, cut, tear and puncture.",
};

export const CATEGORIES = [];
/** Builds the category list from [{ name, blurb }] (in place, so every import sees the change).
    Categories with no published products are left out. */
export function setCategories(rows) {
  const next = rows.map(({ name, blurb }) => {
    const items = PRODUCTS.filter((p) => p.cat === name);
    return { name, slug: slugify(name), blurb: blurb || CAT_INFO[name] || "", items, cover: items[0] };
  }).filter((c) => c.items.length);
  CATEGORIES.splice(0, CATEGORIES.length, ...next);
}
setCategories(Object.keys(CAT_INFO).map((name) => ({ name, blurb: CAT_INFO[name] })));
export const categoryBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug);
export const productById = (id) => PRODUCTS.find((p) => p.id === id);
export const situationById = (id) => SITUATIONS.find((s) => s.id === id);
export const productsForSituation = (id) => PRODUCTS.filter((p) => p.sit === id);
export const categoryOf = (p) => CATEGORIES.find((c) => c.name === p.cat);

/* One representative product image per situation, for cards. */
const SIT_COVER = {
  traffic: "tc750m", barriers: "scb01", speed: "psb050", corners: "cm", screening: "md0025",
  loads: "wb2090", water: "lb01", emergency: "eses001", hands: "u3pro",
};
export const sitCover = (id) => productById(SIT_COVER[id]) || productsForSituation(id)[0];

export const SIT_SHORT = {
  traffic: "Cones, batons and posts that tell drivers where to go.",
  barriers: "Barriers and queue managers that keep people where they should be.",
  speed: "Speed breakers, studs and reflective tape for safer roads.",
  corners: "Mirrors and guards for blind corners, walls and parking bays.",
  screening: "Metal, vehicle and breath checks at gates and entrances.",
  loads: "Barrows and trolleys so wheels carry the weight.",
  water: "Life buoys and jackets within reach of anyone near water.",
  emergency: "Eyewash stations and showers where a splash can happen.",
  hands: "Coated gloves matched to grip and hazard.",
};

export const SLIDES = [
  { id: "s1", kicker: "Welcome to UNXT", title: ["Reliable. Resilient.", "Redefining industrial safety."],
    sub: "Safety products for roads, car parks, sites, water, workshops and hands.", cones: true },
  { id: "s2", kicker: "Protecting hands", title: ["Hands that keep working,", "grip after grip."],
    sub: "Nitrile and latex coated gloves, rated on four tests so you can choose with confidence.", img: "u3pro", to: "/products/safety-gloves" },
  { id: "s3", kicker: "Be ready for the splash", title: ["Flush within seconds,", "right where it happens."],
    sub: "Emergency showers and eyewash stations for labs, plants and workshops.", img: "eses001", to: "/solutions/emergency" },
  { id: "s4", kicker: "See what is round the corner", title: ["Mirrors and guards for", "blind corners and tight bays."],
    sub: "Convex and dome mirrors, wheel stoppers and corner guards.", img: "cm", to: "/solutions/corners" },
];

export const COLOUR_BANDS = [
  { key: "red", sign: "tc750", title: "Red and white", meaning: "Stop. Keep out.", text: "Marks boundaries and obstructions. A driver or walker should not cross it.", items: ["tc750", "ccc01", "scb01"] },
  { key: "yellow", sign: "psb050", title: "Yellow and black", meaning: "Take care. There is a hazard here.", text: "Warns about a bump, an edge, a corner or a low obstacle you could hit or trip on.", items: ["psb050", "cgv", "ws01"] },
  { key: "blue", sign: "u3pro", title: "Blue", meaning: "You must do this.", text: "Mandatory action, such as wear protective gloves or wear a life jacket.", items: ["u3pro", "lj01", "tbl01"] },
  { key: "green", sign: "pes002", title: "Green", meaning: "Safe. Help is here.", text: "Marks safety equipment and first aid, such as an eyewash or an emergency shower.", items: ["eses001", "pes002", "ves003"] },
];

export const catalogueFor = (p) =>
  !p.page ? null : p.glove
    ? { file: asset("catalogues/UNXT-Gloves-Catalogue.pdf"), page: p.page }
    : { file: asset("catalogues/UNXT-Safety-Products-Catalogue.pdf"), page: p.page };

export function mailto(subject, body) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
