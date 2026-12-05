/* =========================================================
   DIEZ SHOP — moteur du site (navigation, panier, filtres…)
   Les produits se modifient dans data.js
   ========================================================= */
{
/* Passe DEMO à false quand les formulaires seront reliés à un vrai service
   (paiement, e-mail). En mode démo, une petite ligne le signale aux visiteurs. */
const DEMO = true;

const app = document.getElementById("app");
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const fmt = n => {
  n = Math.round(n * 100) / 100;
  return n.toLocaleString("fr-FR", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }) + " €";
};
const byId = id => PRODUITS.find(p => p.id === id);
const catOf = id => CATS.find(c => c.id === id);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------- Prix et états ---------- */
const etatsOf = p => !p.etats ? [ETATS[0]] : p.neuf === false ? ETATS.slice(1) : ETATS;
const optAdd = (p, o) => p.opt ? (p.opt[1][o] || p.opt[1][0])[1] : 0;
const priceOf = (p, e, o = 0) => {
  const base = p.price + optAdd(p, o);
  const m = (ETATS.find(x => x.id === e) || ETATS[0]).m;
  return m === 1 ? base : Math.round(base * m);
};
const oldOf = (p, e, o = 0) => p.old && e === "neuf" ? p.old + optAdd(p, o) : null;
const minPrice = p => Math.min(...etatsOf(p).map(e => priceOf(p, e.id, 0)));
const hasRecond = p => etatsOf(p).some(e => e.id !== "neuf");
const hasNeuf = p => etatsOf(p).some(e => e.id === "neuf");
const variable = p => etatsOf(p).length > 1 || (p.opt && p.opt[1].length > 1);

/* ---------- Dessins des appareils ---------- */
const shade = (hex, a) => {
  const n = parseInt(hex.slice(1), 16), t = a < 0 ? 0 : 255, k = Math.abs(a);
  const f = v => Math.round((t - v) * k + v);
  return "#" + ((1 << 24) + (f(n >> 16) << 16) + (f(n >> 8 & 255) << 8) + f(n & 255)).toString(16).slice(1);
};
const isDark = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114) < 140; };
let gid = 0;
function art(type, c = "#3a3b3f") {
  const g = "g" + (++gid), s = "s" + gid;
  const lt = shade(c, .35), dk = shade(c, -.3), dd = shade(c, -.55);
  const B = `url(#${g})`, S = `url(#${s})`;
  const sh = (rx, cy = 186) => `<ellipse class="sh" cx="100" cy="${cy}" rx="${rx}" ry="6"/>`;
  const edge = `fill="none" stroke="#fff" stroke-opacity=".35"`;
  const lens = (x, y, r = 7.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#15171c" stroke="${lt}" stroke-width="2"/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="#fff" fill-opacity=".35"/>`;
  const glow = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".07"/>`;
  const keyC = isDark(c) ? lt : dk;
  const D = {
    phone: () => sh(42) + `<rect x="58" y="12" width="84" height="170" rx="18" fill="${B}"/><rect x="60.5" y="14.5" width="79" height="165" rx="16" ${edge}/><rect x="65" y="19" width="42" height="42" rx="13" fill="${dd}" fill-opacity=".4"/>${lens(77, 31)}${lens(95, 31)}${lens(77, 49)}<circle cx="95" cy="49" r="3" fill="#fff6d8"/>`,
    galaxy: () => sh(42) + `<rect x="58" y="12" width="84" height="170" rx="14" fill="${B}"/><rect x="60.5" y="14.5" width="79" height="165" rx="12" ${edge}/>${lens(76, 32, 8)}${lens(76, 54, 8)}${lens(76, 76, 8)}<circle cx="94" cy="32" r="2.6" fill="#fff6d8"/>`,
    fold: () => sh(66) + `<rect x="34" y="26" width="132" height="152" rx="12" fill="${dd}"/><rect x="39" y="31" width="122" height="142" rx="8" fill="${S}"/>${glow(70, 70, 40)}<line x1="100" y1="31" x2="100" y2="173" stroke="#fff" stroke-opacity=".18" stroke-width="2"/><circle cx="132" cy="40" r="2.5" fill="#000"/>`,
    flip: () => sh(40) + `<rect x="62" y="30" width="76" height="152" rx="16" fill="${B}"/><rect x="64.5" y="32.5" width="71" height="147" rx="14" ${edge}/><rect x="62" y="104" width="76" height="3" fill="${dd}" fill-opacity=".5"/><rect x="68" y="36" width="64" height="62" rx="11" fill="${S}"/>${lens(84, 54, 7)}${lens(104, 54, 7)}`,
    tablet: () => sh(70) + `<rect x="32" y="16" width="136" height="166" rx="14" fill="${B}"/><rect x="38" y="22" width="124" height="154" rx="9" fill="${S}"/>${glow(78, 64, 46)}<circle cx="100" cy="19" r="1.6" fill="#000" fill-opacity=".6"/>`,
    laptop: () => sh(88, 152) + `<rect x="30" y="38" width="140" height="98" rx="8" fill="${B}"/><rect x="35" y="43" width="130" height="88" rx="4" fill="${S}"/>${glow(70, 70, 36)}<path d="M12 136h176l-6 12H18z" fill="${lt}"/><path d="M12 136h176l-1 3H13z" fill="${dk}" fill-opacity=".45"/><rect x="86" y="136" width="28" height="4" rx="2" fill="${dk}" fill-opacity=".5"/>`,
    imac: () => sh(50, 182) + `<path d="M84 134h32l6 40H78z" fill="${dk}"/><rect x="66" y="172" width="68" height="7" rx="3.5" fill="${dk}"/><rect x="20" y="22" width="160" height="114" rx="9" fill="${B}"/><rect x="25" y="27" width="150" height="88" rx="3" fill="${S}"/>${glow(64, 56, 34)}`,
    mini: () => sh(66, 158) + `<rect x="36" y="110" width="128" height="42" rx="14" fill="${B}"/><rect x="40" y="110" width="120" height="9" rx="4.5" fill="#fff" fill-opacity=".28"/><circle cx="56" cy="136" r="2.5" fill="${dd}"/><rect x="68" y="133" width="10" height="5" rx="2.5" fill="${dd}"/><rect x="84" y="133" width="10" height="5" rx="2.5" fill="${dd}"/><circle cx="146" cy="136" r="2" fill="#5fd39a"/>`,
    watch: () => sh(36) + `<rect x="76" y="10" width="48" height="62" rx="12" fill="${dk}"/><rect x="76" y="126" width="48" height="58" rx="12" fill="${dk}"/><rect x="62" y="52" width="76" height="92" rx="22" fill="${B}"/><rect x="69" y="59" width="62" height="78" rx="16" fill="#0b0f17"/><rect x="137" y="80" width="7" height="18" rx="3" fill="${lt}"/><circle cx="100" cy="98" r="22" fill="none" stroke="#3b6fe6" stroke-width="5" stroke-linecap="round" stroke-dasharray="100 140" transform="rotate(-90 100 98)"/><circle cx="100" cy="98" r="13" fill="none" stroke="#5fd39a" stroke-width="4" stroke-linecap="round" stroke-dasharray="55 100" transform="rotate(-90 100 98)"/>`,
    buds: () => sh(56) + `<rect x="48" y="98" width="104" height="80" rx="32" fill="${B}"/><rect x="50.5" y="100.5" width="99" height="75" rx="30" ${edge}/><path d="M50 120h100" stroke="${dk}" stroke-opacity=".35" stroke-width="2"/><circle cx="100" cy="146" r="3" fill="${dk}" fill-opacity=".5"/>` +
      [[76, 70, 72], [124, 119, 128]].map(([x, sx, mx]) => `<rect x="${sx}" y="54" width="11" height="34" rx="5.5" fill="${B}"/><ellipse cx="${x}" cy="54" rx="16" ry="14" fill="${B}"/><ellipse cx="${mx}" cy="50" rx="5" ry="4" fill="#15171c" fill-opacity=".55"/>`).join(""),
    headphones: () => sh(62) + `<path d="M46 116V94a54 54 0 0 1 108 0v22" fill="none" stroke="${dk}" stroke-width="11" stroke-linecap="round"/><path d="M52 92a48 48 0 0 1 96 0" fill="none" stroke="${lt}" stroke-opacity=".5" stroke-width="3"/><rect x="28" y="100" width="42" height="74" rx="19" fill="${B}"/><rect x="130" y="100" width="42" height="74" rx="19" fill="${B}"/><rect x="62" y="108" width="12" height="58" rx="6" fill="${dd}"/><rect x="126" y="108" width="12" height="58" rx="6" fill="${dd}"/>`,
    speaker: () => sh(66, 170) + `<path d="M150 92q26 8 16 36" stroke="${dk}" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="28" y="82" width="144" height="80" rx="40" fill="${B}"/><rect x="30.5" y="84.5" width="139" height="75" rx="37.5" ${edge}/>` +
      Array.from({ length: 21 }, (_, i) => `<circle cx="${64 + (i % 7) * 12}" cy="${110 + Math.floor(i / 7) * 12}" r="2.2" fill="${dd}" fill-opacity=".5"/>`).join(""),
    case: () => sh(44) + `<rect x="56" y="10" width="88" height="174" rx="20" fill="${B}" fill-opacity=".92"/><rect x="58.5" y="12.5" width="83" height="169" rx="18" ${edge}/><rect x="62" y="16" width="44" height="44" rx="13" fill="${dd}" fill-opacity=".45"/><circle cx="100" cy="112" r="30" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><rect x="97" y="142" width="6" height="14" rx="3" fill="#fff" fill-opacity=".5"/>`,
    glass: () => sh(44) + `<rect x="58" y="12" width="84" height="170" rx="18" fill="${c}" fill-opacity=".5" stroke="${dk}" stroke-width="2"/><path d="M72 64 120 22M72 104l64-56M84 152l52-46" stroke="#fff" stroke-width="7" stroke-opacity=".6" stroke-linecap="round"/><rect x="86" y="20" width="28" height="6" rx="3" fill="${dk}" fill-opacity=".45"/>`,
    charger: () => sh(46, 174) + `<rect x="80" y="144" width="8" height="26" rx="2" fill="#a7abb3"/><rect x="112" y="144" width="8" height="26" rx="2" fill="#a7abb3"/><rect x="58" y="64" width="84" height="84" rx="18" fill="${B}"/><rect x="61" y="67" width="78" height="22" rx="11" fill="#fff" fill-opacity=".25"/><rect x="85" y="100" width="30" height="10" rx="5" fill="${dd}"/>`,
    cable: () => sh(70) + `<path d="M46 152C46 72 154 138 154 52" fill="none" stroke="${dk}" stroke-width="10" stroke-linecap="round"/><path d="M46 152C46 72 154 138 154 52" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><rect x="38" y="148" width="16" height="30" rx="5" fill="${lt}" stroke="${dk}"/><rect x="42" y="176" width="8" height="8" rx="2" fill="#a7abb3"/><rect x="146" y="24" width="16" height="30" rx="5" fill="${lt}" stroke="${dk}"/><rect x="150" y="16" width="8" height="9" rx="2" fill="#a7abb3"/>`,
    battery: () => sh(52) + `<rect x="54" y="22" width="92" height="158" rx="20" fill="${B}"/><rect x="56.5" y="24.5" width="87" height="153" rx="18" ${edge}/><circle cx="100" cy="92" r="30" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>` +
      [0, 1, 2, 3].map(i => `<rect x="${82 + i * 10}" y="158" width="6" height="6" rx="3" fill="${i < 3 ? "#5fd39a" : "#fff"}" fill-opacity="${i < 3 ? 1 : .4}"/>`).join(""),
    mouse: () => sh(46, 180) + `<path d="M100 24c34 0 46 26 46 76s-12 76-46 76-46-26-46-76 12-76 46-76z" fill="${B}"/><path d="M100 28v40" stroke="${dk}" stroke-opacity=".35" stroke-width="2"/><path d="M70 46c6-12 16-17 26-18" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    keyboard: () => sh(90, 152) + `<rect x="10" y="80" width="180" height="68" rx="10" fill="${B}"/>` +
      Array.from({ length: 52 }, (_, i) => `<rect x="${18 + (i % 13) * 12.6}" y="${88 + Math.floor(i / 13) * 13.5}" width="9.6" height="10" rx="2" fill="${keyC}" fill-opacity=".5"/>`).join(""),
    hub: () => sh(72, 142) + `<path d="M36 110H20q-10 0-10-12V70" stroke="${dk}" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="36" y="90" width="132" height="42" rx="12" fill="${B}"/><rect x="38" y="92" width="128" height="10" rx="5" fill="#fff" fill-opacity=".22"/>` +
      [52, 72, 92].map(x => `<rect x="${x}" y="112" width="14" height="7" rx="1.5" fill="${dd}"/>`).join("") + `<path d="M114 111h20l-2 8h-16z" fill="${dd}"/><rect x="142" y="114" width="14" height="3" rx="1.5" fill="${dd}"/>`,
    tag: () => sh(52, 172) + `<circle cx="100" cy="100" r="62" fill="${B}"/><circle cx="100" cy="100" r="50" fill="none" stroke="${dk}" stroke-opacity=".22" stroke-width="2"/><circle cx="80" cy="78" r="16" fill="#fff" fill-opacity=".35"/>`,
    pencil: () => sh(64) + `<g transform="rotate(-38 100 100)"><rect x="92" y="14" width="16" height="152" rx="5" fill="${B}"/><rect x="92" y="14" width="16" height="12" rx="5" fill="${dk}" fill-opacity=".3"/><path d="M92 166h16l-8 18z" fill="${lt}"/><path d="M98.2 180h3.6l-1.8 4z" fill="#333"/></g>`,
    sleeve: () => sh(82, 174) + `<rect x="20" y="52" width="160" height="118" rx="16" fill="${B}"/><path d="M30 66h140" stroke="${dd}" stroke-opacity=".45" stroke-width="3" stroke-dasharray="5 3"/><rect x="150" y="60" width="18" height="11" rx="3" fill="#a7abb3"/><rect x="54" y="104" width="92" height="46" rx="10" fill="${dd}" fill-opacity=".16"/>`,
    pad: () => sh(62, 166) + `<path d="M120 150c10 20 34 18 52 36" stroke="${dk}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="100" cy="104" r="56" fill="${B}"/><circle cx="100" cy="104" r="40" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3"/><circle cx="100" cy="104" r="4" fill="${dk}" fill-opacity=".4"/>`,
    stand: () => sh(78, 178) + `<rect x="26" y="150" width="148" height="26" rx="13" fill="${B}"/><rect x="58" y="38" width="36" height="120" rx="12" fill="${B}"/><circle cx="76" cy="78" r="13" fill="#fff" fill-opacity=".38"/><rect x="122" y="98" width="30" height="40" rx="9" fill="${dk}" fill-opacity=".32"/><circle cx="137" cy="160" r="9" fill="${dk}" fill-opacity=".3"/>`
  };
  return `<svg class="art" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset="1" stop-color="${dk}"/></linearGradient><linearGradient id="${s}" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#4b7cf0"/><stop offset=".55" stop-color="#1c3175"/><stop offset="1" stop-color="#0b1330"/></linearGradient></defs>${(D[type] || D.phone)()}</svg>`;
}
const photo = (id, type, color) => { const p = byId(id); return p && p.img ? `<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">` : art(type, color); };
const CAT_PHOTO = { iphone: "iphone-17-pro", samsung: "galaxy-s25-ultra", tablettes: "ipad-air-13-m3", ordinateurs: "macbook-air-15-m4", montres: "apple-watch-ultra-3", audio: "airpods-max", coques: "coque-diez-clear", chargeurs: "chargeur-diez-65w", accessoires: "airtag" };
const pic = (p, color) => p.img ? `<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">` : art(p.type, color || p.colors[0][1]);

/* ---------- Panier ---------- */
let cart = store.get("diez-cart", []).filter(l => byId(l.id));
let promo = store.get("diez-promo", null);
const keyOf = l => [l.id, l.e, l.o, l.c].join("|");
const linePrice = l => priceOf(byId(l.id), l.e, l.o);
const saveCart = () => { store.set("diez-cart", cart); store.set("diez-promo", promo); drawCount(); };
const drawCount = () => { const n = cart.reduce((a, l) => a + l.q, 0), b = $("#cartCount"); b.textContent = n; b.dataset.n = n; };
const PROMOS = {
  DIEZ10: { txt: "-10 % sur votre commande", calc: s => s * .1 },
  NOEL20: { txt: "-20 € dès 150 € d'achat", min: 150, calc: s => s >= 150 ? 20 : 0 }
};
function totals(express = false) {
  const sub = cart.reduce((a, l) => a + linePrice(l) * l.q, 0);
  const disc = promo && PROMOS[promo] ? Math.round(PROMOS[promo].calc(sub) * 100) / 100 : 0;
  const after = sub - disc;
  const ship = !cart.length ? 0 : express ? SHOP.fraisExpress : after >= SHOP.livraisonOfferte ? 0 : SHOP.fraisLivraison;
  return { sub, disc, ship, total: after + ship, after };
}
function addToCart(l) {
  const k = keyOf(l), ex = cart.find(x => keyOf(x) === k);
  if (ex) ex.q = Math.min(9, ex.q + l.q); else cart.push(l);
  saveCart();
  toast(`<span>${esc(byId(l.id).name)} ajouté au panier</span><a href="#panier">Voir le panier</a>`);
}
let tt;
function toast(html) { const t = $("#toast"); t.innerHTML = html; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 3400); }
const varTxt = l => {
  const p = byId(l.id), bits = [];
  if (p.etats) bits.push(ETATS.find(e => e.id === l.e).nom);
  if (p.opt && p.opt[1].length > 1) bits.push(p.opt[1][l.o][0]);
  if (p.colors.length > 1) bits.push(p.colors[l.c][0]);
  return bits.join(" · ");
};

/* ---------- Morceaux réutilisables ---------- */
function card(p) {
  const min = minPrice(p), pct = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  const badge = p.noel && p.old ? `<span class="badge promo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1l1.8 4.2L14 6l-3.3 2.9.9 4.4L8 11l-3.6 2.3.9-4.4L2 6l4.2-.8z" fill="currentColor"/></svg>Noël -${pct} %</span>` : p.tag ? `<span class="badge">${esc(p.tag)}</span>` : p.neuf === false ? `<span class="badge recond">Reconditionné</span>` : "";
  const cond = hasRecond(p) && hasNeuf(p) ? "Neuf ou reconditionné" : hasRecond(p) ? "Reconditionné, garanti 12 mois" : "En stock, expédié sous 24 h";
  return `<article class="card">${badge}
    <div class="pic">${pic(p)}</div>
    <span class="brand">${esc(p.brand)}</span>
    <h3>${esc(p.name)}</h3>
    ${p.colors.length > 1 ? `<div class="dots">${p.colors.slice(0, 6).map(c => `<i style="background:${c[1]}" title="${esc(c[0])}"></i>`).join("")}</div>` : ""}
    <div class="price">${variable(p) ? `<span class="from">dès</span>` : ""}<b>${fmt(min)}</b>${p.old && min === p.price ? `<s>${fmt(p.old)}</s><span class="save">-${fmt(p.old - p.price)}</span>` : ""}</div>
    <div class="cond">${cond}</div>
    <a class="cover" href="#p-${p.id}"><span>Voir ${esc(p.name)}</span></a>
  </article>`;
}
const grid = list => list.length ? `<div class="grid">${list.map(card).join("")}</div>` : "";
const crumbs = items => `<nav class="crumbs" aria-label="Fil d'Ariane"><a href="#">Accueil</a>${items.map(([t, h]) => `<span>/</span>${h ? `<a href="#${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`}`).join("")}</nav>`;
const icon = {
  truck: `<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="1.8" fill="currentColor"/><circle cx="17" cy="17.5" r="1.8" fill="currentColor"/></svg>`,
  shield: `<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  back: `<svg viewBox="0 0 24 24"><path d="M9 7 4 12l5 5M4 12h11a5 5 0 0 1 0 10h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24"><path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  card: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18" stroke="currentColor" stroke-width="2"/></svg>`,
  check: `<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
const demoNote = txt => DEMO ? `<p class="demo-note">${txt}</p>` : "";

/* ---------- Accueil ---------- */
const HOME_TABS = [["Tout", null], ["Téléphones", ["iphone", "samsung"]], ["Ordinateurs et tablettes", ["ordinateurs", "tablettes"]], ["Audio et montres", ["audio", "montres"]], ["Accessoires", ["coques", "chargeurs", "accessoires"]]];
let homeTab = 0;
const bestList = () => PRODUITS.filter(p => p.top && (!HOME_TABS[homeTab][1] || HOME_TABS[homeTab][1].includes(p.cat))).slice(0, 8);

function viewHome() {
  const p17 = byId("iphone-17-pro"), i16 = byId("iphone-16"), i15 = byId("iphone-15");
  const ladder = ETATS.map(e => ({ e, v: priceOf(i16, e.id, 0) }));
  const top = ladder[0].v;
  const noel = PRODUITS.filter(p => p.noel);
  return `
  <section class="hero">
    <div class="wrap hero-in">
      <div>
        <h1>La tech qu'il vous faut, neuve ou reconditionnée.</h1>
        <p class="lead">iPhone, Samsung, MacBook, AirPods et tous les accessoires. Chaque appareil est testé, garanti et expédié depuis Nancy.</p>
        <div class="hero-cta"><a class="btn big" href="#iphone">Voir les iPhone</a><a class="btn big ghost" href="#reconditionne">Le reconditionné</a></div>
        <div class="hero-facts">
          <div><b><small>Jusqu'à</small> -30 %</b><span>en reconditionné</span></div>
          <div><b><small>Garantie</small> 24 mois</b><span>sur le neuf</span></div>
          <div><b><small>Livraison en</small> 48 h</b><span>offerte dès 49 € d'achat</span></div>
        </div>
      </div>
      <div class="mosaic">
        <a class="m1" href="#p-iphone-17-pro-max">${photo("iphone-17-pro-max", "phone", p17.colors[0][1])}<span class="chip"><b>iPhone 17 Pro Max</b>dès ${fmt(minPrice(byId("iphone-17-pro-max")))}</span></a>
        <a class="m2" href="#p-macbook-pro-14-m5">${photo("macbook-pro-14-m5", "laptop", "#2F3034")}<span class="chip"><b>MacBook Pro M5</b>dès ${fmt(minPrice(byId("macbook-pro-14-m5")))}</span></a>
        <a class="m3" href="#p-iphone-15">${photo("iphone-15", "phone", "#3A3B3E")}<span class="chip"><b>${esc(i15.name)} reconditionné</b>dès ${fmt(minPrice(i15))}</span></a>
      </div>
    </div>
  </section>

  <section class="band"><div class="wrap">
    <div class="sec-head"><div><h2>Tous nos rayons</h2><p>${PRODUITS.length} produits, des smartphones aux câbles.</p></div><a class="link" href="#tout">Voir tout le catalogue</a></div>
    <div class="catgrid">${CATS.map(c => `<a class="catcard" href="#${c.id}"><div class="pic">${photo(CAT_PHOTO[c.id], c.type, c.type === "buds" || c.type === "charger" ? "#F4F4F2" : c.type === "case" ? "#3B66D6" : c.type === "mouse" ? "#E9ECF1" : "#5A5C61")}</div><b>${esc(c.nom)}</b><span>${PRODUITS.filter(p => p.cat === c.id).length} produits</span></a>`).join("")}</div>
  </div></section>

  <section class="band soft"><div class="wrap">
    <div class="sec-head"><div><h2>Les plus demandés</h2><p>Les appareils et accessoires que nos clients choisissent le plus.</p></div></div>
    <div class="chips" style="margin-bottom:22px">${HOME_TABS.map((t, i) => `<button data-act="tab" data-v="${i}" class="${i === homeTab ? "on" : ""}">${t[0]}</button>`).join("")}</div>
    <div id="bestGrid">${grid(bestList())}</div>
  </div></section>

  <section class="band"><div class="wrap ladder">
    <div>
      <h2>Le même iPhone, quatre façons de l'acheter.</h2>
      <p class="muted" style="margin-top:12px;max-width:50ch">Neuf et scellé, ou reconditionné dans l'état de votre choix. Tous nos appareils reconditionnés sont testés, nettoyés, débloqués tous opérateurs et garantis 12 mois.</p>
      <div class="steps">
        <div><b>Testé point par point</b><span>Écran, batterie, appareils photo, réseau, Face ID.</span></div>
        <div><b>Batterie contrôlée</b><span>85 % de capacité minimum, sinon elle est remplacée.</span></div>
        <div><b>Garanti 12 mois</b><span>Une panne ? On répare ou on remplace.</span></div>
        <div><b>30 jours d'essai</b><span>Pas convaincu ? Retour gratuit.</span></div>
      </div>
      <a class="btn" style="margin-top:28px" href="#reconditionne">Comprendre le reconditionné</a>
    </div>
    <div class="ladder-pic">
      <div class="pic">${photo("iphone-16", "phone", i16.colors[0][1])}</div>
      <div>
        <p style="font-weight:700;margin-bottom:14px">${esc(i16.name)} 128 Go</p>
        <div class="rows">${ladder.map(r => `<div class="row"><span class="lbl">${r.e.nom}</span><span class="val">${fmt(r.v)}</span><span class="bar"><i style="width:${(r.v / top * 100).toFixed(1)}%"></i></span></div>`).join("")}</div>
        <a class="link" style="display:inline-block;margin-top:16px" href="#p-${i16.id}">Choisir mon iPhone 16</a>
      </div>
    </div>
  </div></section>

  <section class="band" style="padding-top:0"><div class="wrap">
    <div class="promo-band">
      <div>
        <h2>Les offres de Noël sont là.</h2>
        <p>Jusqu'à -${Math.max(...noel.map(p => Math.round((1 - p.price / p.old) * 100)))} % sur une sélection, et deux codes à utiliser dans le panier jusqu'au 24 décembre.</p>
        <div class="codes">${Object.entries(PROMOS).map(([k, v]) => `<div class="code"><b>${k}</b><span>${v.txt}</span></div>`).join("")}</div>
        <a class="btn light" style="margin-top:24px" href="#bons-plans">Voir les ${noel.length} offres</a>
      </div>
      <div class="pic">${photo("airpods-pro-3", "buds", "#ffffff")}</div>
    </div>
    <div style="margin-top:28px">${grid(noel.slice(0, 4))}</div>
  </div></section>

  <section class="band soft"><div class="wrap">
    <div class="sec-head"><div><h2>Nos marques</h2></div></div>
    <div class="brands">${[...new Set(PRODUITS.map(p => p.brand))].map(b => `<a href="#marque-${norm(b)}">${esc(b)}</a>`).join("")}</div>
  </div></section>

  <section class="band"><div class="wrap trade">
    <div class="pics">${[["iphone-14", "phone", "#2A2B2E"], ["galaxy-s23", "galaxy", "#9FAEC0"], ["ipad-mini", "tablet", "#A9BDD3"]].map(([id, t, c]) => `<div>${photo(id, t, c)}</div>`).join("")}</div>
    <div>
      <h2>Revendez votre ancien appareil.</h2>
      <ol>
        <li><b>Estimez</b> son prix en 30 secondes.</li>
        <li><b>Envoyez-le</b> gratuitement avec notre étiquette.</li>
        <li><b>Recevez</b> le paiement par virement ou un bon d'achat.</li>
      </ol>
      <a class="btn" href="#reprise">Estimer mon appareil</a>
    </div>
  </div></section>

  <section class="band soft"><div class="wrap">
    <div class="sec-head"><div><h2>Pourquoi Diez Shop</h2></div></div>
    <div class="why">
      <div>${icon.shield}<b>Garantie</b><span>24 mois sur le neuf, 12 mois sur le reconditionné. SAV basé à Nancy.</span></div>
      <div>${icon.truck}<b>Livraison rapide</b><span>Expédition sous 24 h, livraison en 48 h, offerte dès 49 €.</span></div>
      <div>${icon.card}<b>Paiement en 4 fois</b><span>Sans frais dès 100 € d'achat. CB et Apple Pay.</span></div>
      <div>${icon.leaf}<b>Plus responsable</b><span>Un appareil reconditionné, c'est un appareil neuf de moins à fabriquer.</span></div>
    </div>
  </div></section>`;
}

/* ---------- Listes de produits avec filtres ---------- */
let lf = {}, lfKey = "", listItems = [];
function viewList(key, title, intro, items, trail) {
  if (lfKey !== key) { lf = { brands: [], cond: "tous", max: null, sort: "pop" }; lfKey = key; }
  listItems = items;
  const brands = [...new Set(items.map(p => p.brand))];
  const anyRecond = items.some(hasRecond), anyNeuf = items.some(hasNeuf);
  const cap = Math.max(50, Math.ceil(Math.max(0, ...items.map(minPrice)) / 50) * 50);
  if (lf.max === null || lf.max > cap) lf.max = cap;
  return `<div class="wrap">
    ${crumbs(trail)}
    <div class="cat-head"><div><h1 style="font-size:clamp(30px,4vw,46px)">${esc(title)}</h1>${intro ? `<p>${esc(intro)}</p>` : ""}</div></div>
    ${items.length ? `<div class="shop">
      <aside class="filters" id="filters">
        ${brands.length > 1 ? `<div><h4>Marque</h4>${brands.map(b => `<label><input type="checkbox" data-f="brand" value="${esc(b)}" ${lf.brands.includes(b) ? "checked" : ""}> ${esc(b)}</label>`).join("")}</div>` : ""}
        ${anyRecond && anyNeuf ? `<div><h4>État</h4>${[["tous", "Tous"], ["neuf", "Neuf"], ["recond", "Reconditionné"]].map(([v, t]) => `<label><input type="radio" name="cond" data-f="cond" value="${v}" ${lf.cond === v ? "checked" : ""}> ${t}</label>`).join("")}</div>` : ""}
        <div><h4>Prix maximum</h4><input type="range" id="fmax" data-f="max" min="0" max="${cap}" step="${cap > 500 ? 50 : 5}" value="${lf.max}" aria-label="Prix maximum"><div class="rng"><span>0 €</span><span id="maxLbl">${fmt(lf.max)}</span></div></div>
        <button class="btn ghost" data-act="freset">Effacer les filtres</button>
      </aside>
      <div>
        <div class="bar-top"><span id="count"></span>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn ghost filt-toggle" data-act="ftoggle">Filtres</button>
            <select id="sort" data-f="sort" aria-label="Trier">${[["pop", "Les plus demandés"], ["asc", "Prix croissant"], ["desc", "Prix décroissant"], ["name", "Nom A-Z"]].map(([v, t]) => `<option value="${v}" ${lf.sort === v ? "selected" : ""}>${t}</option>`).join("")}</select>
          </div>
        </div>
        <div id="listGrid"></div>
      </div>
    </div>` : `<div class="empty" style="margin-bottom:64px"><h3>Aucun produit trouvé</h3><p>Essayez un autre mot, par exemple « iPhone », « USB-C » ou « AirPods ».</p><a class="btn" href="#tout">Voir tout le catalogue</a></div>`}
  </div>`;
}
function drawList() {
  const box = $("#listGrid"); if (!box) return;
  let l = listItems.filter(p =>
    (!lf.brands.length || lf.brands.includes(p.brand)) &&
    (lf.cond === "tous" || (lf.cond === "neuf" ? hasNeuf(p) : hasRecond(p))) &&
    minPrice(p) <= lf.max);
  const idx = p => PRODUITS.indexOf(p);
  if (lf.sort === "asc") l.sort((a, b) => minPrice(a) - minPrice(b));
  else if (lf.sort === "desc") l.sort((a, b) => minPrice(b) - minPrice(a));
  else if (lf.sort === "name") l.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  else l.sort((a, b) => (b.top ? 1 : 0) - (a.top ? 1 : 0) || idx(a) - idx(b));
  $("#count").textContent = `${l.length} produit${l.length > 1 ? "s" : ""}`;
  setTimeout(reveal, 0);
  box.innerHTML = l.length ? grid(l) : `<div class="empty"><h3>Aucun produit ne correspond</h3><p>Élargissez le prix ou retirez un filtre.</p><button class="btn" data-act="freset">Effacer les filtres</button></div>`;
}

/* ---------- Fiche produit ---------- */
let sel = null;
const ACCESSOIRES = {
  iphone: ["coque-diez-clear", "verre-trempe-iphone", "chargeur-magsafe", "cable-usbc-usbc"],
  samsung: ["verre-trempe-galaxy", "chargeur-sans-fil-samsung", "galaxy-buds3-pro", "galaxy-watch8"],
  ordinateurs: ["hub-diez-7en1", "chargeur-diez-65w", "magic-mouse", "magic-keyboard"],
  tablettes: ["etui-ipad", "apple-pencil-pro", "chargeur-diez-65w", "cable-usbc-usbc"]
};
function viewProduct(p) {
  if (!sel || sel.id !== p.id) sel = { id: p.id, e: etatsOf(p)[0].id, o: 0, c: 0, q: 1 };
  const cat = catOf(p.cat);
  const related = ACCESSOIRES[p.cat] ? ACCESSOIRES[p.cat].map(byId) : PRODUITS.filter(x => x.cat === p.cat && x.id !== p.id).sort((a, b) => (b.top ? 1 : 0) - (a.top ? 1 : 0)).slice(0, 4);
  return `<div class="wrap">
    ${crumbs([[cat.nom, cat.id], [p.name]])}
    <div id="pdpBox">${pdpInner(p)}</div>
    <div class="pdp-more">
      <div><h2 style="font-size:26px;margin-bottom:12px">En bref</h2><p class="muted" style="font-size:17px">${esc(p.desc)}</p>
        ${hasRecond(p) ? `<h3 style="margin:26px 0 10px">Les états de nos reconditionnés</h3><table class="specs"><tbody>${etatsOf(p).filter(e => e.id !== "neuf").map(e => `<tr><th>${e.nom}</th><td>${e.txt}</td></tr>`).join("")}</tbody></table>` : ""}
      </div>
      <div><h2 style="font-size:26px;margin-bottom:4px">Caractéristiques</h2>
        <table class="specs"><tbody>${p.specs.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}<tr><th>Marque</th><td>${esc(p.brand)}</td></tr></tbody></table>
      </div>
    </div>
  </div>
  <section class="band soft"><div class="wrap">
    <div class="sec-head"><div><h2>${ACCESSOIRES[p.cat] ? "Complétez votre équipement" : "Vous aimerez aussi"}</h2></div><a class="link" href="#${cat.id}">Tout le rayon ${esc(cat.nom)}</a></div>
    ${grid(related)}
  </div></section>`;
}
function pdpInner(p) {
  const et = etatsOf(p), cur = ETATS.find(e => e.id === sel.e);
  const price = priceOf(p, sel.e, sel.o), old = oldOf(p, sel.e, sel.o);
  const neufPrice = hasNeuf(p) ? priceOf(p, "neuf", sel.o) : null;
  const save = old ? old - price : neufPrice && sel.e !== "neuf" ? neufPrice - price : 0;
  const color = p.colors[sel.c];
  return `<div class="pdp">
    <div class="pdp-pic${p.img ? " photo" : ""}">${pic(p, color[1])}</div>
    <div>
      <span class="brand">${esc(p.brand)}</span>
      <h1>${esc(p.name)}</h1>
      <p class="intro">${esc(p.desc)}</p>
      <div class="pricebox"><b>${fmt(price)}</b>${old ? `<s>${fmt(old)}</s>` : ""}${save > 0 ? `<em>${old ? "Offre de Noël" : "vs neuf"} : -${fmt(save)}</em>` : ""}</div>
      ${price >= 100 ? `<p class="x4">ou 4 x ${fmt(Math.ceil(price / 4 * 100) / 100)} sans frais</p>` : ""}
      ${et.length > 1 ? `<div class="pick"><h4>État <span>${cur.nom}</span></h4><div class="opts">${et.map(e => `<button class="opt ${e.id === sel.e ? "on" : ""}" data-act="etat" data-v="${e.id}"><b>${e.nom}</b><span>${fmt(priceOf(p, e.id, sel.o))}</span></button>`).join("")}</div><p class="etat-note">${cur.txt} Garantie ${cur.garantie}.</p></div>` : ""}
      ${p.opt && p.opt[1].length > 1 ? `<div class="pick"><h4>${esc(p.opt[0])} <span>${esc(p.opt[1][sel.o][0])}</span></h4><div class="opts">${p.opt[1].map((o, i) => `<button class="opt ${i === sel.o ? "on" : ""}" data-act="opt" data-v="${i}"><b>${esc(o[0])}</b>${p.etats || o[1] ? `<span>${fmt(priceOf(p, sel.e, i))}</span>` : ""}</button>`).join("")}</div></div>` : ""}
      <div class="pick"><h4>Couleur <span>${esc(color[0])}</span></h4><div class="swatches">${p.colors.map((c, i) => `<button class="sw ${i === sel.c ? "on" : ""}" style="background:${c[1]}" data-act="col" data-v="${i}" aria-label="${esc(c[0])}" title="${esc(c[0])}"></button>`).join("")}</div></div>
      <div class="buy">
        <div class="qty"><button data-act="qm" aria-label="Retirer un">−</button><span>${sel.q}</span><button data-act="qp" aria-label="Ajouter un">+</button></div>
        <button class="btn big" data-act="add">Ajouter au panier</button>
      </div>
      <p class="stock">En stock, expédié sous 24 h depuis Nancy</p>
      <ul class="perks">
        <li>${icon.truck}<span>Livraison ${price >= SHOP.livraisonOfferte ? "offerte" : `à ${fmt(SHOP.fraisLivraison)}, offerte dès ${SHOP.livraisonOfferte} €`}, en 48 h</span></li>
        <li>${icon.shield}<span>Garantie ${cur.garantie}</span></li>
        <li>${icon.back}<span>30 jours pour changer d'avis, retour gratuit</span></li>
      </ul>
    </div>
  </div>`;
}

/* ---------- Panier ---------- */
function viewCart() {
  if (!cart.length) return `<div class="wrap">${crumbs([["Panier"]])}<div class="empty" style="margin:20px 0 64px"><h2>Votre panier est vide</h2><p>Les bonnes affaires vous attendent.</p><a class="btn" href="#bons-plans">Voir les offres de Noël</a></div></div>`;
  return `<div class="wrap">${crumbs([["Panier"]])}<h1 style="font-size:clamp(30px,4vw,44px);margin:8px 0 16px">Votre panier</h1>
    <div class="cart-page"><div>${cart.map(l => {
      const p = byId(l.id), k = keyOf(l);
      return `<div class="line"><a class="pic" href="#p-${p.id}">${pic(p, p.colors[l.c][1])}</a>
        <div><h3>${esc(p.name)}</h3><p class="var">${esc(varTxt(l))}</p>
          <div class="ctrl"><div class="qty"><button data-act="cq" data-k="${esc(k)}" data-d="-1" aria-label="Retirer un">−</button><span>${l.q}</span><button data-act="cq" data-k="${esc(k)}" data-d="1" aria-label="Ajouter un">+</button></div><button class="rm" data-act="crm" data-k="${esc(k)}">Supprimer</button></div></div>
        <div class="lp">${fmt(linePrice(l) * l.q)}</div></div>`;
    }).join("")}</div>
    ${summary(true)}</div></div>`;
}
function summary(withBtn, express = false) {
  const t = totals(express), left = SHOP.livraisonOfferte - t.after;
  return `<aside class="summary"><h2>Récapitulatif</h2>
    ${!express ? `<div class="ship-meter">${left > 0 ? `Plus que <b>${fmt(left)}</b> pour la livraison offerte` : "La livraison est offerte"}<div class="bar"><i style="width:${Math.min(100, t.after / SHOP.livraisonOfferte * 100)}%"></i></div></div>` : ""}
    <div class="sumrow"><span>Sous-total</span><span>${fmt(t.sub)}</span></div>
    ${t.disc ? `<div class="sumrow disc"><span>Code ${esc(promo)}</span><span>-${fmt(t.disc)}</span></div>` : ""}
    <div class="sumrow"><span>Livraison</span><span>${t.ship ? fmt(t.ship) : "Offerte"}</span></div>
    <div class="sumrow total"><span>Total TTC</span><span>${fmt(t.total)}</span></div>
    ${t.total >= 100 ? `<p class="x4" style="color:var(--mute);font-size:14px">ou 4 x ${fmt(Math.ceil(t.total / 4 * 100) / 100)} sans frais</p>` : ""}
    ${withBtn ? `<form class="promo-in" id="promoForm"><input type="text" id="promoCode" placeholder="Code promo" aria-label="Code promo" value="${promo ? esc(promo) : ""}"><button class="btn ghost">OK</button></form><p class="promo-msg" id="promoMsg" role="status">${promo && PROMOS[promo] ? `<span class="ok" style="color:var(--ok)">${PROMOS[promo].txt}${PROMOS[promo].min && t.sub < PROMOS[promo].min ? ` (encore ${fmt(PROMOS[promo].min - t.sub)} d'achat)` : ""}</span>` : ""}</p>
    <a class="btn big full" href="#commande">Passer la commande</a>` : ""}
  </aside>`;
}

/* ---------- Commande ---------- */
let express = false;
function viewCheckout() {
  if (!cart.length) return viewCart();
  return `<div class="wrap">${crumbs([["Panier", "panier"], ["Commande"]])}<h1 style="font-size:clamp(30px,4vw,44px);margin:8px 0 20px">Finaliser la commande</h1>
  <div class="cart-page"><form id="orderForm" novalidate>
    <div class="form-box"><h2>Vos coordonnées</h2><div class="fgrid">
      ${field("prenom", "Prénom", "text", "given-name")}${field("nom", "Nom", "text", "family-name")}
      ${field("email", "E-mail", "email", "email")}${field("tel", "Téléphone", "tel", "tel")}
      <div class="wide">${field("adresse", "Adresse", "text", "street-address")}</div>
      ${field("cp", "Code postal", "text", "postal-code")}${field("ville", "Ville", "text", "address-level2")}
    </div></div>
    <div class="form-box"><h2>Livraison</h2>
      <label class="radio-card"><input type="radio" name="liv" value="std" ${!express ? "checked" : ""}><span><b>Standard, 48 h</b><small>Colissimo, suivi par e-mail</small></span><b>${totals().after >= SHOP.livraisonOfferte ? "Offerte" : fmt(SHOP.fraisLivraison)}</b></label>
      <label class="radio-card"><input type="radio" name="liv" value="exp" ${express ? "checked" : ""}><span><b>Express, 24 h</b><small>Chronopost, avant 13 h le lendemain</small></span><b>${fmt(SHOP.fraisExpress)}</b></label>
    </div>
    <div class="form-box"><h2>Paiement</h2>
      <label class="radio-card"><input type="radio" name="pay" value="cb" checked><span><b>Carte bancaire</b><small>Visa, Mastercard, CB</small></span></label>
      <label class="radio-card"><input type="radio" name="pay" value="ap"><span><b>Apple Pay</b><small>Sur iPhone, iPad et Mac</small></span></label>
      ${totals(express).total >= 100 ? `<label class="radio-card"><input type="radio" name="pay" value="x4"><span><b>4 fois sans frais</b><small>4 x ${fmt(Math.ceil(totals(express).total / 4 * 100) / 100)}</small></span></label>` : ""}
      <p class="err-txt" id="orderErr" role="alert"></p>
      <button class="btn big full">Payer ${fmt(totals(express).total)}</button>
      ${demoNote("Site de démonstration : aucun paiement n'est encaissé et aucune commande n'est transmise.")}
    </div>
  </form>
  <div id="sumBox">${summary(false, express)}</div></div></div>`;
}
const field = (id, label, type, ac) => `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" autocomplete="${ac}" required></div>`;
function viewThanks() {
  const o = store.get("diez-last-order", null);
  return `<div class="wrap"><div class="done"><div class="tick">${icon.check}</div>
    <h1 style="font-size:clamp(30px,4vw,44px)">Merci${o ? " " + esc(o.prenom) : ""} !</h1>
    ${o ? `<p>Commande <b>${esc(o.num)}</b> de <b>${fmt(o.total)}</b>.</p><p>Un récapitulatif sera envoyé à ${esc(o.email)}.</p>` : ""}
    ${demoNote("Site de démonstration : aucun paiement n'a été encaissé.")}
    <a class="btn" style="margin-top:20px" href="#">Retour à l'accueil</a></div></div>`;
}

/* ---------- Reprise ---------- */
const REPRISE_ETATS = [["comme-neuf", "Comme neuf", "Aucune rayure, tout fonctionne", .48], ["bon", "Bon état", "Quelques rayures légères", .38], ["fissure", "Écran ou dos fissuré", "Fonctionne, mais cassé", .2], ["hs", "Ne s'allume pas", "En panne", .06]];
let rep = { id: "iphone-15", e: "bon" };
function viewTrade() {
  const groups = CATS.filter(c => ["iphone", "samsung", "tablettes", "ordinateurs", "montres"].includes(c.id));
  return `<div class="wrap">${crumbs([["Reprise"]])}
    <div class="cat-head"><div><h1 style="font-size:clamp(30px,4vw,46px)">Revendez votre appareil</h1><p>Une estimation immédiate, l'envoi gratuit et le paiement sous 5 jours après réception.</p></div></div>
    <div class="trade-tool">
      <div class="form-box">
        <div class="field"><label for="repModel">Votre appareil</label><select id="repModel" data-r="id">${groups.map(g => `<optgroup label="${esc(g.nom)}">${PRODUITS.filter(p => p.cat === g.id).map(p => `<option value="${p.id}" ${p.id === rep.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</optgroup>`).join("")}</select></div>
        <div class="field"><label>Son état</label>${REPRISE_ETATS.map(([v, t, d]) => `<label class="radio-card"><input type="radio" name="repEtat" data-r="e" value="${v}" ${rep.e === v ? "checked" : ""}><span><b>${t}</b><small>${d}</small></span></label>`).join("")}</div>
      </div>
      <div class="estimate" id="estimate">${estimateInner()}</div>
    </div></div>`;
}
function estimateInner() {
  const p = byId(rep.id), f = REPRISE_ETATS.find(x => x[0] === rep.e)[3];
  const v = Math.max(5, Math.round(p.price * f / 5) * 5);
  return `<p>Nous vous proposons</p><div class="big">${fmt(v)}</div><p>pour votre ${esc(p.name)}, ${REPRISE_ETATS.find(x => x[0] === rep.e)[1].toLowerCase()}. Ou ${fmt(Math.round(v * 1.1))} en bon d'achat Diez Shop (+10 %).</p>
    <form id="tradeForm" style="margin-top:20px"><div class="field"><label for="repMail" style="color:inherit">Votre e-mail pour recevoir l'étiquette d'envoi</label><input id="repMail" type="email" required placeholder="vous@exemple.fr" style="color:var(--ink)"></div><button class="btn light full">Recevoir mon étiquette gratuite</button><p id="tradeMsg" role="status" style="margin-top:10px;font-size:14px"></p></form>`;
}

/* ---------- Pages d'information ---------- */
const FAQ = [
  ["Quelle différence entre neuf et reconditionné ?", "Un appareil neuf est scellé et n'a jamais servi. Un appareil reconditionné a déjà eu un propriétaire : il est contrôlé, réparé si besoin, nettoyé, puis remis en vente avec une garantie de 12 mois. Il fonctionne comme un neuf, pour un prix plus bas."],
  ["Comment choisir l'état d'un reconditionné ?", "Parfait état : aucune trace visible. Très bon état : micro-rayures invisibles à 20 cm. État correct : traces d'usage visibles. Le fonctionnement est identique dans les trois cas, seul l'aspect change."],
  ["Les téléphones sont-ils débloqués ?", "Oui, tous nos smartphones sont débloqués tous opérateurs et réinitialisés. Il suffit d'insérer votre carte SIM ou d'activer votre eSIM."],
  ["Quels sont les délais de livraison ?", "Les commandes passées avant 14 h sont expédiées le jour même. Livraison en 48 h en Colissimo (offerte dès 49 €) ou en 24 h en Chronopost (9,90 €)."],
  ["Puis-je payer en plusieurs fois ?", "Oui, le paiement en 4 fois sans frais est proposé dès 100 € d'achat, en plus de la carte bancaire et d'Apple Pay."],
  ["Comment retourner un produit ?", "Vous avez 30 jours après réception pour changer d'avis. Écrivez-nous depuis la page Contact : nous vous envoyons une étiquette de retour gratuite et vous êtes remboursé sous 5 jours après réception."],
  ["Y a-t-il un chargeur dans la boîte ?", "Les iPhone et Samsung récents sont livrés avec un câble USB-C, sans adaptateur secteur. Vous trouverez des chargeurs adaptés dans notre rayon Chargeurs et câbles."],
  ["Comment fonctionne la reprise ?", "Estimez votre appareil sur la page Reprise, envoyez-le avec l'étiquette gratuite, et recevez le paiement par virement ou en bon d'achat majoré de 10 %."]
];
const docPage = (trail, html) => `<div class="wrap">${crumbs(trail)}<article class="doc">${html}</article></div>`;
function viewFaq() {
  return docPage([["Questions fréquentes"]], `<h1>Questions fréquentes</h1><div class="faq">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
    <h2>Vous ne trouvez pas votre réponse ?</h2><p>Appelez-nous au <b>${SHOP.tel}</b> ou écrivez-nous depuis la <a class="link" href="#contact">page Contact</a>.</p>`);
}
function viewShipping() {
  return docPage([["Livraison et retours"]], `<h1>Livraison et retours</h1>
    <table class="specs"><tbody>
      <tr><th>Standard, 48 h (Colissimo)</th><td>${fmt(SHOP.fraisLivraison)}, offerte dès ${SHOP.livraisonOfferte} €</td></tr>
      <tr><th>Express, 24 h (Chronopost)</th><td>${fmt(SHOP.fraisExpress)}</td></tr>
      <tr><th>Expédition</th><td>Le jour même pour toute commande passée avant 14 h, du lundi au vendredi</td></tr>
      <tr><th>Zone</th><td>France métropolitaine</td></tr>
    </tbody></table>
    <h2>Retours</h2><p>Vous disposez de <b>30 jours</b> après réception pour nous retourner un produit, sans avoir à vous justifier. Le retour est gratuit : contactez-nous et nous vous envoyons une étiquette prépayée. Le remboursement est effectué sous 5 jours après réception du produit.</p>
    <h2>Garantie</h2><p><b>24 mois</b> sur les produits neufs, <b>12 mois</b> sur les produits reconditionnés. En cas de panne, nous réparons ou remplaçons l'appareil.</p>`);
}
function viewAbout() {
  return docPage([["À propos"]], `<h1>À propos de Diez Shop</h1>
    <p>Diez Shop est une boutique en ligne de high-tech basée à <b>Nancy</b>. Notre idée est simple : vous proposer les meilleurs appareils du moment, et vous laisser choisir entre le neuf et le reconditionné selon votre budget.</p>
    <h2>Ce qui nous guide</h2>
    <p><b>Des prix clairs.</b> Le prix affiché est le prix payé, livraison comprise dès 49 €.</p>
    <p><b>Des appareils contrôlés.</b> Chaque reconditionné est testé, nettoyé et garanti 12 mois.</p>
    <p><b>Un vrai contact.</b> Une question avant ou après l'achat ? Vous nous joignez directement au ${SHOP.tel}.</p>
    <h2>L'entreprise</h2><p>${SHOP.nom}, ${SHOP.statut.toLowerCase()} immatriculée sous le SIRET ${SHOP.siret}, ${SHOP.ville}.</p>`);
}
function viewLegal() {
  return docPage([["Mentions légales"]], `<h1>Mentions légales</h1>
    <h2>Éditeur du site</h2><p><b>${SHOP.nom}</b>, ${SHOP.statut}<br>Responsable de la publication : nom du responsable à compléter<br>Adresse : ${SHOP.ville}<br>SIRET : ${SHOP.siret}<br>Téléphone : ${SHOP.tel}<br>E-mail : ${SHOP.email}<br>TVA non applicable, article 293 B du CGI.</p>
    <h2>Hébergement</h2><p>Nom, adresse et téléphone de l'hébergeur à compléter.</p>
    <h2>Propriété intellectuelle</h2><p>Les textes, logos et visuels de Diez Shop sont protégés. Les marques Apple, iPhone, iPad, MacBook, AirPods, Samsung, Galaxy et les autres marques citées appartiennent à leurs propriétaires respectifs. Diez Shop est un revendeur indépendant.</p>
    <h2>Données personnelles</h2><p>Les informations saisies lors d'une commande servent uniquement à traiter et livrer celle-ci. Conformément au RGPD, vous pouvez demander l'accès, la correction ou la suppression de vos données en écrivant à ${SHOP.email}.</p>
    <h2>Cookies</h2><p>Le site utilise uniquement le stockage local de votre navigateur pour mémoriser votre panier. Aucun cookie publicitaire n'est utilisé.</p>`);
}
function viewCgv() {
  const arts = [
    ["Objet", "Les présentes conditions s'appliquent à toute commande passée sur le site Diez Shop par un consommateur."],
    ["Produits", "Diez Shop vend des produits neufs et reconditionnés. L'état de chaque produit reconditionné (parfait état, très bon état, état correct) est indiqué sur sa fiche."],
    ["Prix", "Les prix sont indiqués en euros, toutes taxes comprises. TVA non applicable, article 293 B du CGI. Les frais de livraison sont indiqués avant la validation de la commande."],
    ["Commande et paiement", "La commande est ferme après paiement. Moyens acceptés : carte bancaire, Apple Pay et paiement en 4 fois dès 100 €."],
    ["Livraison", "Livraison en France métropolitaine, en 48 h (Colissimo) ou 24 h (Chronopost) après expédition."],
    ["Droit de rétractation", "Vous disposez d'un délai légal de 14 jours, porté à 30 jours par Diez Shop, à compter de la réception pour retourner un produit sans justification. Le remboursement intervient sous 14 jours au plus tard."],
    ["Garanties", "Tous les produits bénéficient de la garantie légale de conformité (articles L217-3 et suivants du Code de la consommation) et de la garantie des vices cachés (articles 1641 et suivants du Code civil). Garantie commerciale Diez : 24 mois sur le neuf, 12 mois sur le reconditionné."],
    ["Litiges", "En cas de litige, contactez-nous d'abord au " + SHOP.tel + ". À défaut d'accord, vous pouvez recourir gratuitement à un médiateur de la consommation."]
  ];
  return docPage([["Conditions générales de vente"]], `<h1>Conditions générales de vente</h1>${arts.map(([t, x], i) => `<h2>Article ${i + 1} : ${t}</h2><p>${esc(x)}</p>`).join("")}`);
}
function viewRecond() {
  const items = PRODUITS.filter(hasRecond);
  return `<div class="wrap">${crumbs([["Le reconditionné"]])}
    <article class="doc" style="padding-bottom:20px"><h1>Le reconditionné, version Diez</h1>
      <p>Un appareil reconditionné a déjà servi. Avant d'être remis en vente, il passe par un contrôle complet : écran, batterie, appareils photo, micros, haut-parleurs, réseau, Face ID ou Touch ID. Les pièces défaillantes sont remplacées, les données sont effacées et l'appareil est nettoyé.</p>
      <h2>Trois états, un même fonctionnement</h2>
      <table class="specs"><tbody>${ETATS.slice(1).map(e => `<tr><th>${e.nom} <span class="muted">(-${Math.round((1 - e.m) * 100)} % vs neuf)</span></th><td>${e.txt}</td></tr>`).join("")}</tbody></table>
    </article>
    <div class="sec-head"><div><h2>Disponibles en reconditionné</h2><p>${items.length} produits</p></div></div>
    ${grid(items)}<div style="height:64px"></div></div>`;
}
function viewContact() {
  return `<div class="wrap">${crumbs([["Contact"]])}
    <div class="cat-head"><div><h1 style="font-size:clamp(30px,4vw,46px)">Nous contacter</h1><p>Une question sur un produit, une commande ou une reprise ? Nous sommes là.</p></div></div>
    <div class="contact-grid">
      <div class="contact-card">
        <div><span>Téléphone</span><b><a href="tel:${SHOP.tel.replace(/\s/g, "")}">${SHOP.tel}</a></b></div>
        <div><span>E-mail</span><b>${SHOP.email}</b></div>
        <div><span>Adresse</span><b>${SHOP.ville}</b></div>
        <div><span>Entreprise</span><b>${SHOP.statut}</b><span>SIRET ${SHOP.siret}</span></div>
      </div>
      <form class="form-box" id="contactForm" novalidate>
        <div class="fgrid">${field("cNom", "Nom", "text", "name")}${field("cMail", "E-mail", "email", "email")}</div>
        <div class="field"><label for="cSujet">Sujet</label><select id="cSujet">${["Une commande", "Un produit", "Une reprise", "Le service après-vente", "Autre chose"].map(s => `<option>${s}</option>`).join("")}</select></div>
        <div class="field"><label for="cMsg">Message</label><textarea id="cMsg" required></textarea></div>
        <p class="err-txt" id="cErr" role="alert"></p>
        <button class="btn big">Envoyer</button>
        <p id="cOk" role="status" style="margin-top:12px;color:var(--ok)"></p>
        ${demoNote("Site de démonstration : le formulaire n'est pas encore relié à une boîte mail.")}
      </form>
    </div></div>`;
}

function viewCredits() {
  const list = PRODUITS.filter(p => p.img && p.credit);
  return docPage([["Crédits photos"]], `<h1>Crédits photos</h1><p>Les photos de produits proviennent de Wikimedia Commons et sont utilisées selon leur licence libre. Elles illustrent le modèle vendu ; la couleur et la configuration peuvent varier.</p>
    <div class="scroll"><table class="credits"><thead><tr><th>Produit</th><th>Auteur</th><th>Licence</th><th>Source</th></tr></thead><tbody>${list.map(p => `<tr><td>${esc(p.name)}</td><td>${esc(p.credit[0] || "Inconnu")}</td><td>${esc(p.credit[1])}</td><td><a href="${esc(p.credit[2])}">Voir l'original</a></td></tr>`).join("")}</tbody></table></div>`);
}

/* ---------- Navigation ---------- */
const NAV_EXTRA = [["bons-plans", "Offres de Noël", "hot"], ["reconditionne", "Reconditionné", ""]];
$("#catNav").innerHTML = CATS.map(c => `<a href="#${c.id}" data-r="${c.id}">${esc(c.nom)}</a>`).join("") + NAV_EXTRA.map(([h, t, k]) => `<a href="#${h}" data-r="${h}" class="${k}">${t}</a>`).join("");
$("#footCats").innerHTML = CATS.map(c => `<li><a href="#${c.id}">${esc(c.nom)}</a></li>`).join("");
$("#fVille").textContent = SHOP.ville;
$("#fTel").textContent = SHOP.tel; $("#fTel").href = "tel:" + SHOP.tel.replace(/\s/g, "");
$("#fMail").textContent = SHOP.email; $("#fMail").href = "mailto:" + SHOP.email;
$("#footLegal").innerHTML = [`© ${new Date().getFullYear()} ${SHOP.nom}`, SHOP.statut, `SIRET ${SHOP.siret}`, SHOP.ville, "TVA non applicable, art. 293 B du CGI", "Prix TTC en euros"].map(t => `<span>${esc(t)}</span>`).join("");

let search = "";
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  let html, title = "", navOn = h;
  const cat = catOf(h);
  if (!h || h === "accueil") { html = viewHome(); }
  else if (cat) { html = viewList(h, cat.nom, cat.texte, PRODUITS.filter(p => p.cat === h), [[cat.nom]]); title = cat.nom; }
  else if (h === "tout") { html = viewList(h, "Tout le catalogue", `${PRODUITS.length} produits neufs et reconditionnés.`, PRODUITS, [["Catalogue"]]); title = "Catalogue"; }
  else if (h === "bons-plans") { html = viewList(h, "Offres de Noël", "Prix barrés jusqu'au 24 décembre, et les codes DIEZ10 et NOEL20 à saisir dans le panier.", PRODUITS.filter(p => p.noel), [["Offres de Noël"]]); title = "Offres de Noël"; }
  else if (h.startsWith("marque-")) { const b = PRODUITS.find(p => "marque-" + norm(p.brand) === h)?.brand; html = viewList(h, b || "Marque", b ? `Tous nos produits ${b}.` : "", PRODUITS.filter(p => p.brand === b), [["Marques"], [b || ""]]); title = b; }
  else if (h === "recherche") { const q = norm(search).trim(); const words = q.split(/\s+/).filter(Boolean); html = viewList("recherche:" + q, `Résultats pour « ${search} »`, "", PRODUITS.filter(p => words.length && words.every(w => norm(p.name + " " + p.brand + " " + catOf(p.cat).nom + " " + p.desc).includes(w))), [["Recherche"]]); title = "Recherche"; }
  else if (h.startsWith("p-") && byId(h.slice(2))) { const p = byId(h.slice(2)); html = viewProduct(p); title = p.name; navOn = p.cat; }
  else if (h === "panier") { html = viewCart(); title = "Panier"; }
  else if (h === "commande") { html = viewCheckout(); title = "Commande"; }
  else if (h === "merci") { html = viewThanks(); title = "Merci"; }
  else if (h === "reprise") { html = viewTrade(); title = "Reprise"; }
  else if (h === "contact") { html = viewContact(); title = "Contact"; }
  else if (h === "faq") { html = viewFaq(); title = "FAQ"; }
  else if (h === "livraison") { html = viewShipping(); title = "Livraison et retours"; }
  else if (h === "a-propos") { html = viewAbout(); title = "À propos"; }
  else if (h === "mentions-legales") { html = viewLegal(); title = "Mentions légales"; }
  else if (h === "cgv") { html = viewCgv(); title = "CGV"; }
  else if (h === "reconditionne") { html = viewRecond(); title = "Le reconditionné"; }
  else if (h === "credits") { html = viewCredits(); title = "Crédits photos"; }
  else { html = viewHome(); }
  app.innerHTML = html;
  drawList();
  document.title = title ? `${title} | Diez Shop` : "Diez Shop";
  document.querySelectorAll("#catNav a").forEach(a => a.classList.toggle("on", a.dataset.r === navOn));
  const on = $("#catNav a.on"); if (on) on.scrollIntoView({ block: "nearest", inline: "nearest" });
  window.scrollTo(0, 0);
  reveal();
}
let io = null;
function reveal() {
  const els = app.querySelectorAll(".card,.catcard,.sec-head,.why>div,.ladder-pic,.promo-band,.mosaic a,.steps>div,.trade .pics>div,.brands a,.pdp-pic");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!io) io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
  els.forEach(el => { const i = [...el.parentNode.children].indexOf(el); el.style.transitionDelay = (i % 8) * 55 + "ms"; el.classList.add("rv"); io.observe(el); });
}
addEventListener("scroll", () => document.querySelector(".head").classList.toggle("scrolled", scrollY > 8), { passive: true });

/* ---------- Interactions ---------- */
app.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const a = b.dataset.act, v = b.dataset.v;
  const p = sel && byId(sel.id);
  if (a === "tab") { homeTab = +v; document.querySelectorAll("[data-act=tab]").forEach((x, i) => x.classList.toggle("on", i === homeTab)); $("#bestGrid").innerHTML = grid(bestList()); reveal(); }
  else if (a === "etat" || a === "opt" || a === "col" || a === "qm" || a === "qp") {
    if (a === "etat") sel.e = v; if (a === "opt") sel.o = +v; if (a === "col") sel.c = +v;
    if (a === "qm") sel.q = Math.max(1, sel.q - 1); if (a === "qp") sel.q = Math.min(9, sel.q + 1);
    $("#pdpBox").innerHTML = pdpInner(p);
  }
  else if (a === "add") { addToCart({ id: sel.id, e: sel.e, o: sel.o, c: sel.c, q: sel.q }); }
  else if (a === "cq" || a === "crm") {
    const l = cart.find(x => keyOf(x) === b.dataset.k); if (!l) return;
    if (a === "crm") cart = cart.filter(x => x !== l); else { l.q += +b.dataset.d; if (l.q < 1) cart = cart.filter(x => x !== l); if (l.q > 9) l.q = 9; }
    saveCart(); app.innerHTML = viewCart();
  }
  else if (a === "ftoggle") { $("#filters").classList.toggle("open"); }
  else if (a === "freset") { lf = { brands: [], cond: "tous", max: null, sort: "pop" }; const y = scrollY; app.innerHTML = viewList(lfKey, $(".cat-head h1").textContent, $(".cat-head p")?.textContent || "", listItems, [[$(".cat-head h1").textContent]]); drawList(); scrollTo(0, y); }
});
app.addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.f === "max") { lf.max = +t.value; $("#maxLbl").textContent = fmt(lf.max); drawList(); }
});
app.addEventListener("change", e => {
  const t = e.target, f = t.dataset.f;
  if (f === "brand") { lf.brands = [...document.querySelectorAll("[data-f=brand]:checked")].map(x => x.value); drawList(); }
  else if (f === "cond") { lf.cond = t.value; drawList(); }
  else if (f === "sort") { lf.sort = t.value; drawList(); }
  else if (t.dataset.r === "id") { rep.id = t.value; $("#estimate").innerHTML = estimateInner(); }
  else if (t.dataset.r === "e") { rep.e = t.value; $("#estimate").innerHTML = estimateInner(); }
  else if (t.name === "liv") { express = t.value === "exp"; const keep = new FormData($("#orderForm")); const y = scrollY; app.innerHTML = viewCheckout(); for (const [k, val] of keep) { const el = document.getElementById(k); if (el) el.value = val; } scrollTo(0, y); }
});
app.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === "promoForm") {
    const c = $("#promoCode").value.trim().toUpperCase();
    if (!c) { promo = null; saveCart(); app.innerHTML = viewCart(); return; }
    if (PROMOS[c]) { promo = c; saveCart(); app.innerHTML = viewCart(); }
    else { const m = $("#promoMsg"); m.className = "promo-msg err"; m.textContent = "Ce code n'existe pas. Essayez DIEZ10 ou NOEL20."; }
  }
  else if (f.id === "orderForm") {
    const get = id => (document.getElementById(id).value || "").trim();
    const miss = ["prenom", "nom", "email", "tel", "adresse", "cp", "ville"].filter(id => !get(id));
    let err = miss.length ? "Merci de remplir tous les champs." : !/^\S+@\S+\.\S+$/.test(get("email")) ? "L'adresse e-mail ne semble pas valide." : !/^\d{5}$/.test(get("cp")) ? "Le code postal doit contenir 5 chiffres." : "";
    if (err) { $("#orderErr").textContent = err; (document.getElementById(miss[0] || (err.includes("mail") ? "email" : "cp"))).focus(); return; }
    const t = totals(express);
    store.set("diez-last-order", { num: "DZ-" + String(Math.floor(100000 + Math.random() * 900000)), total: t.total, prenom: get("prenom"), email: get("email") });
    cart = []; promo = null; express = false; saveCart();
    location.hash = "merci";
  }
  else if (f.id === "tradeForm") {
    const m = $("#repMail").value.trim();
    $("#tradeMsg").textContent = /^\S+@\S+\.\S+$/.test(m) ? (DEMO ? "Site de démonstration : la demande n'est pas encore transmise." : "C'est noté ! L'étiquette arrive par e-mail.") : "Indiquez une adresse e-mail valide.";
  }
  else if (f.id === "contactForm") {
    const n = $("#cNom").value.trim(), m = $("#cMail").value.trim(), t = $("#cMsg").value.trim();
    if (!n || !m || !t) { $("#cErr").textContent = "Merci de remplir le nom, l'e-mail et le message."; return; }
    if (!/^\S+@\S+\.\S+$/.test(m)) { $("#cErr").textContent = "L'adresse e-mail ne semble pas valide."; return; }
    $("#cErr").textContent = "";
    $("#cOk").textContent = DEMO ? "Message prêt. Il sera envoyé dès que le formulaire sera relié à la boîte mail." : "Merci, votre message est envoyé. Réponse sous 24 h.";
  }
});
$("#searchForm").addEventListener("submit", e => {
  e.preventDefault(); search = $("#q").value.trim(); if (!search) return;
  if (location.hash === "#recherche") route(); else location.hash = "recherche";
  $("#q").blur();
});
$("#newsForm").addEventListener("submit", e => {
  e.preventDefault();
  $("#newsMsg").textContent = DEMO ? "Inscription notée (site de démonstration, rien n'est envoyé)." : "Merci, vous êtes inscrit aux bons plans.";
  $("#newsMail").value = "";
});

window.addEventListener("hashchange", route);
drawCount();
route();
}
