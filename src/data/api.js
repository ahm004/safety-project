/* Connects the website to the UNXT API (the same one the admin uses).

   - Set VITE_API_URL at build time (for example https://api.example.com). Leave it empty and the
     site runs on the bundled data in products.js, and the enquiry form opens the visitor's email app.
   - Products, categories and situations are fetched once before the page is drawn. If the API is slow
     or down, the bundled data is used, so the site never shows an empty page.
   - Nothing sensitive is sent or stored here: no cookies, no sign-in. These are public, read-only calls. */
import { PRODUCTS, SITUATIONS } from "./products.js";
import { SIT_SHORT, setCategories } from "./site.js";

const ROOT = String(import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
export const API = ROOT ? `${ROOT}/api/v1` : "";
export const apiEnabled = !!API;

async function getJson(path, ms = 6000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(API + path, { signal: ctl.signal, headers: { Accept: "application/json" } });
    if (!r.ok) { const e = new Error(`HTTP ${r.status}`); e.status = r.status; throw e; }
    return await r.json();
  } finally { clearTimeout(t); }
}

const isArr = (a) => Array.isArray(a) && a.length > 0;

/** The API's product shape -> the shape the website components already use. */
function toSiteProduct(p, old) {
  return {
    id: p.id, sit: p.situation, cat: p.category, page: p.cataloguePage || undefined, code: p.code, name: p.name,
    img: p.id, imgUrl: p.image || "",
    does: p.summary, specs: (p.specs || []).map((s) => [s.label, s.value]), where: p.where || [], how: p.how || [],
    glove: p.category === "Safety Gloves", meter: p.meter || undefined, accent: old?.accent,
  };
}

/** Replaces the bundled data with the live catalogue, in place, so every module sees it. Returns true on success. */
export async function loadCatalogue() {
  if (!apiEnabled) return false;
  try {
    const d = await getJson("/public/catalogue", 2500);
    if (!isArr(d?.products) || !isArr(d?.situations) || !isArr(d?.categories)) return false;
    const olds = new Map(PRODUCTS.map((p) => [p.id, p]));
    const products = d.products.map((p) => toSiteProduct(p, olds.get(p.id)));
    const situations = d.situations.filter((s) => products.some((p) => p.sit === s.id)).map((s) => ({ id: s.id, name: s.name, risk: s.risk, lead: s.lead }));
    for (const s of d.situations) if (s.short) SIT_SHORT[s.id] = s.short;
    PRODUCTS.splice(0, PRODUCTS.length, ...products);
    SITUATIONS.splice(0, SITUATIONS.length, ...situations);
    setCategories(d.categories);
    return true;
  } catch {
    return false; // keep the bundled data
  }
}

export const fetchPosts = (kind, page = 1, pageSize = 12) => getJson(`/public/posts?kind=${encodeURIComponent(kind)}&page=${page}&pageSize=${pageSize}`);
export const fetchPost = (kind, slug) => getJson(`/public/posts/${encodeURIComponent(kind)}/${encodeURIComponent(slug)}`);
export const fetchTerms = () => getJson("/public/terms");

/** Sends the enquiry form. Resolves { ref }, or rejects with { fields, message } for the form to show. */
export async function sendEnquiry(data) {
  let r;
  try {
    r = await fetch(`${API}/public/enquiries`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  } catch {
    throw { message: "We could not reach our server. Please check your connection, or email us instead.", network: true };
  }
  let body = null;
  try { body = await r.json(); } catch { /* not json */ }
  if (r.ok) return body || {};
  throw { status: r.status, fields: body?.fields || null, message: body?.message || "Something went wrong. Please try again." };
}
