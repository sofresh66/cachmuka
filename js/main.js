/* =========================================================
   CACH'MUKA — interactions
   ========================================================= */

/* ---------- Catalogue ----------
   Pour chaque produit, déposez deux photos dans images/produits/ :
   <slug>-1.jpg (photo principale)  et  <slug>-2.jpg (photo au survol / portée).
   Modifiez librement noms, prix et descriptions ci-dessous. */
const PRODUCTS = [
  // ——— Lunettes ———
  { id: "aurore",   cat: "lunettes", name: "Aurore",   type: "Solaires œil-de-chat", price: 340, tag: "Nouveau",
    desc: "Une monture œil-de-chat en acétate écaille, aux lignes affûtées et aux verres dégradés.",
    details: ["Acétate écaille", "Verres catégorie 3, protection UV400", "Étui en cuir inclus"] },
  { id: "riviera",  cat: "lunettes", name: "Riviera",  type: "Solaires pilote", price: 390,
    desc: "Le pilote revisité : métal finition or, pont fin et verres polarisés.",
    details: ["Métal finition or", "Verres polarisés", "Plaquettes ajustables"] },
  { id: "opera",    cat: "lunettes", name: "Opéra",    type: "Monture optique ronde", price: 290,
    desc: "Une ronde intemporelle en acétate noir profond, prête à recevoir vos verres correcteurs.",
    details: ["Acétate noir poli main", "Charnières flex", "Compatible verres correcteurs"] },
  { id: "sirocco",  cat: "lunettes", name: "Sirocco",  type: "Solaires masque", price: 420, tag: "Édition limitée",
    desc: "Un masque architectural au verre unique, signature audacieuse de la maison.",
    details: ["Verre monobloc", "Branches gravées", "Édition numérotée"] },

  // ——— Maroquinerie ———
  { id: "le-muka",  cat: "maroquinerie", name: "Le Muka", type: "Sac à main", price: 1450, tag: "Iconique",
    desc: "Le sac emblématique de la maison, en cuir grainé, fermoir doré et anse sculptée.",
    details: ["Cuir de veau grainé", "Fermoir laiton doré", "Doublure en daim"] },
  { id: "soiree",   cat: "maroquinerie", name: "Pochette Soirée", type: "Pochette", price: 690,
    desc: "Une pochette en cuir lisse, épurée, à porter à la main ou à l'épaule grâce à sa chaîne amovible.",
    details: ["Cuir lisse", "Chaîne amovible", "Fermeture aimantée"] },
  { id: "portefeuille", cat: "maroquinerie", name: "Portefeuille Long", type: "Petite maroquinerie", price: 380,
    desc: "Huit emplacements cartes, un zip doré et une finition tranche peinte à la main.",
    details: ["Cuir pleine fleur", "8 emplacements cartes", "Tranches peintes main"] },
  { id: "cabas",    cat: "maroquinerie", name: "Cabas Voyage", type: "Cabas", price: 1890,
    desc: "Un cabas généreux et structuré, pensé pour les départs du week-end.",
    details: ["Cuir souple", "Poche intérieure zippée", "Pieds de protection"] },

  // ——— Prêt-à-porter ———
  { id: "manteau",  cat: "pret-a-porter", name: "Manteau Cachemire", type: "Manteau", price: 2200, tag: "Nouveau", sizes: ["XS", "S", "M", "L", "XL"],
    desc: "Un manteau long double face, à la tombée fluide, coupé dans un cachemire d'une grande douceur.",
    details: ["100 % cachemire", "Double face, sans doublure", "Boutons en corne"] },
  { id: "col-roule", cat: "pret-a-porter", name: "Pull Col Roulé", type: "Maille", price: 590, sizes: ["XS", "S", "M", "L", "XL"],
    desc: "La maille essentielle, souple et chaude, au col roulé généreux.",
    details: ["100 % cachemire", "Maille côtelée", "Lavage délicat"] },
  { id: "chemise",  cat: "pret-a-porter", name: "Chemise en Soie", type: "Chemise", price: 480, sizes: ["XS", "S", "M", "L"],
    desc: "Une chemise fluide en soie lavée, à la lumière nacrée.",
    details: ["100 % soie", "Boutons nacre", "Coupe ample"] },
  { id: "tailleur", cat: "pret-a-porter", name: "Pantalon Tailleur", type: "Pantalon", price: 520, sizes: ["34", "36", "38", "40", "42"],
    desc: "Un pantalon taille haute à pinces, coupé dans une laine froide.",
    details: ["Laine froide", "Taille haute à pinces", "Jambe large"] },
];

const CAT_LABEL = { "lunettes": "Lunettes", "maroquinerie": "Maroquinerie", "pret-a-porter": "Prêt-à-porter" };
const CAT_ICON  = { "lunettes": "glasses", "maroquinerie": "bag", "pret-a-porter": "coat" };

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = n => n.toLocaleString("fr-FR") + " €";
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function mediaHTML(p) {
  return `
    <div class="ph ph--${CAT_ICON[p.cat]}" data-file="images/produits/${p.id}-1.jpg"></div>
    <div class="product__img" style="background-image:url('images/produits/${p.id}-1.jpg')"></div>
    <div class="product__img product__img--2" style="background-image:url('images/produits/${p.id}-2.jpg')"></div>`;
}

/* ---------- Rendu des produits ---------- */
const grid = $("#products");
grid.innerHTML = PRODUCTS.map(p => `
  <article class="product" data-cat="${p.cat}" data-id="${p.id}">
    <div class="product__media" data-action="view" tabindex="0" aria-label="Voir ${p.name}">
      ${p.tag ? `<span class="product__tag">${p.tag}</span>` : ""}
      ${mediaHTML(p)}
      <div class="product__actions">
        <button data-action="view">Aperçu</button>
        <button data-action="add">Ajouter</button>
      </div>
    </div>
    <div class="product__meta">
      <div>
        <p class="product__cat">${p.type}</p>
        <h3 class="product__name">${p.name}</h3>
      </div>
      <p class="product__price">${fmt(p.price)}</p>
    </div>
  </article>`).join("");

/* =========================================================
   MOTEUR DE MOUVEMENT
   ========================================================= */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp  = (a, b, t) => a + (b - a) * t;
const range = (v, a, b) => clamp((v - a) / (b - a));
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut   = t => 1 - Math.pow(1 - t, 3);
const isTouch = matchMedia("(hover: none), (pointer: coarse)").matches;
const body = document.body;
const header = $("#header");

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
scrollTo(0, 0);

/* ---------- Découpage des textes ---------- */
function splitWords(el) {
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(" "));
        const wd = document.createElement("span"), inner = document.createElement("span");
        wd.className = "wd"; inner.textContent = part;
        wd.appendChild(inner); frag.appendChild(wd);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el);
  $$(".wd > span", el).forEach((s, i) => s.style.transitionDelay = (i * 0.07).toFixed(2) + "s");
}
function splitChars(el) {
  const chars = [...el.textContent.trim()];
  el.innerHTML = chars.map(c => `<span class="ch">${c === " " ? "&nbsp;" : c}</span>`).join("");
  return $$(".ch", el);
}
$$(".split").forEach(splitWords);

/* ---------- Preloader : compteur 0 → 100 ---------- */
const loadCount = $("#loadCount"), preloader = $(".preloader");
let pageLoaded = false, counterDone = false, finished = false;
function finishLoading() {
  if (finished) return; finished = true;
  body.classList.remove("is-loading");
  body.classList.add("is-loaded");
  setTimeout(() => $$(".hero .reveal").forEach(el => el.classList.add("is-in")), 700);
}
(function countUp(start) {
  const dur = reduceMotion ? 1 : 1700;
  const step = now => {
    const t = clamp((now - start) / dur);
    const v = Math.round(easeInOut(t) * 100);
    loadCount.textContent = v;
    preloader.style.setProperty("--load", v / 100);
    if (t < 1) requestAnimationFrame(step);
    else { counterDone = true; if (pageLoaded) finishLoading(); }
  };
  requestAnimationFrame(step);
})(performance.now());
addEventListener("load", () => { pageLoaded = true; if (counterDone) finishLoading(); });
setTimeout(finishLoading, 4500); // sécurité si une ressource traîne

/* ---------- Révélations au scroll ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    if (el.classList.contains("product")) {
      const visible = $$(".product:not(.is-hidden)");
      el.style.transitionDelay = (visible.indexOf(el) % 4) * 0.11 + "s";
    }
    (el._reveal || [el]).forEach(t => t.classList.add("is-in"));
    io.unobserve(el);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
$$(".reveal, .split, .product").filter(el => !el.closest(".hero")).forEach(el => io.observe(el));
/* clip-path masque l'élément pour l'observer : on observe son parent */
$$(".clip-reveal").forEach(el => {
  const host = el.parentElement;
  (host._reveal = host._reveal || []).push(el);
  io.observe(host);
});

/* ---------- Défilement fluide (molette) ---------- */
const smooth = { target: 0, current: 0, moving: false, on: !reduceMotion && !isTouch };
const maxScroll = () => document.documentElement.scrollHeight - innerHeight;

if (smooth.on) {
  addEventListener("wheel", e => {
    if (e.ctrlKey || body.classList.contains("is-locked")) return;
    if (e.target.closest(".cart, .modal, .mobile-menu")) return;
    e.preventDefault();
    let d = e.deltaY;
    if (e.deltaMode === 1) d *= 40; else if (e.deltaMode === 2) d *= innerHeight;
    smooth.target = clamp(smooth.target + d, 0, maxScroll());
  }, { passive: false });
}
// Clavier, barre de défilement… : on se recale sur la position réelle
addEventListener("scroll", () => { if (!smooth.moving) smooth.target = smooth.current = scrollY; }, { passive: true });

function scrollToY(y) {
  y = clamp(y, 0, maxScroll());
  if (smooth.on) smooth.target = y;
  else scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
}
function smoothStep() {
  if (!smooth.on) return;
  if (body.classList.contains("is-locked")) { smooth.target = smooth.current = scrollY; smooth.moving = false; return; }
  const diff = smooth.target - smooth.current;
  if (Math.abs(diff) > 0.4) {
    smooth.current += diff * 0.085;
    smooth.moving = true;
    scrollTo(0, smooth.current);
  } else if (smooth.moving) {
    smooth.current = smooth.target;
    scrollTo(0, smooth.current);
    smooth.moving = false;
  }
}

// Liens internes (#ancre) : défilement fluide maison
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute("href");
  e.preventDefault();
  if (id === "#") return;
  const el = id === "#top" ? null : $(id);
  scrollToY(el ? el.getBoundingClientRect().top + scrollY : 0);
});

/* ---------- Curseur personnalisé ---------- */
const cursor = $("#cursor"), ring = $("#cursorRing"), dot = $("#cursorDot"), cursorLabel = $("#cursorLabel");
const mouse = { x: innerWidth / 2, y: innerHeight / 2, rx: innerWidth / 2, ry: innerHeight / 2, nx: 0, ny: 0, sx: 0, sy: 0 };

addEventListener("mousemove", e => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  mouse.nx = (e.clientX / innerWidth - .5) * 2;
  mouse.ny = (e.clientY / innerHeight - .5) * 2;
  cursor.classList.remove("is-out");
}, { passive: true });

if (!isTouch && !reduceMotion) {
  body.classList.add("has-cursor");
  document.addEventListener("mouseleave", () => cursor.classList.add("is-out"));
  document.addEventListener("mouseover", e => {
    const t = e.target;
    const lab = t.closest("[data-cursor], .product__media");
    if (lab && !t.closest("button")) {
      cursorLabel.textContent = lab.dataset.cursor || "Voir";
      cursor.classList.add("is-label"); cursor.classList.remove("is-hover");
    } else {
      cursor.classList.remove("is-label");
      cursor.classList.toggle("is-hover", !!t.closest("a, button, input, label"));
    }
  });

  // Boutons magnétiques
  $$(".magnetic").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * .3}px, ${dy * .45}px)`;
    });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });
}

/* ---------- Éléments animés ---------- */
const hero = $("#hero"), heroFrame = $("#heroFrame"), heroBg = $("#heroBg"), heroVeil = $("#heroVeil");
const heroContent = $("#heroContent"), heroCaption = $("#heroCaption"), scrollHint = $("#scrollHint");
const giantsL = $$(".giant--l"), giantsR = $$(".giant--r");

const marquee = $("#marquee");
let mqX = 0, mqDir = 1, mqPeriod = 1;

const cards = $$(".stack__card").map(card => ({
  card,
  inner: $(".stack__inner", card),
  imgs: $$(".stack__img, .stack__inner > .ph", card),
  chars: splitChars($(".stack__title", card)),
  fades: $$(".stack__num, .stack__text, .stack__content .btn", card),
}));

const manifestoSection = $("#manifestoSection");
const manifesto = $("#manifesto");
manifesto.innerHTML = manifesto.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");
const words = $$(".w", manifesto);
const bigword = $("#bigword");

const collection = $("#collection");

const lookbook = $("#lookbook"), lbTrack = $("#lbTrack"), lbWord = $("#lbWord"), lbBar = $("#lbBar");
const lbFigs = $$(".lb", lbTrack).map(fig => ({ fig, media: $(".lb__media", fig), imgs: $$(".lb__img, .lb__media .ph", fig) }));
let lbDist = 1;

const parallaxEls = $$("[data-speed]");
const badgeSvg = $(".maison__badge svg");
const footer = $(".footer");
const footerChars = splitChars($(".footer__giant"));
const progressBar = $("#progressBar");
const darkZones = [$("#univers"), manifestoSection, lookbook, $("#newsletter"), footer];

function layout() {
  // Hauteur du lookbook = longueur de la piste horizontale
  lbDist = Math.max(1, lbTrack.scrollWidth - innerWidth);
  lookbook.style.height = (lbDist + innerHeight) + "px";
  // Période du marquee = largeur d'un motif
  const kids = marquee.children;
  mqPeriod = kids[8] ? kids[8].offsetLeft - kids[0].offsetLeft : marquee.scrollWidth / 3;
}

/* ---------- Boucle d'animation ---------- */
let lastY = 0, velS = 0, prevY = -1, prevHeaderY = 0;

function frame() {
  smoothStep();

  const vw = innerWidth, vh = innerHeight, y = scrollY;
  const vel = y - lastY; lastY = y;
  velS = lerp(velS, reduceMotion ? 0 : vel, 0.12);
  mouse.sx = lerp(mouse.sx, mouse.nx, 0.06);
  mouse.sy = lerp(mouse.sy, mouse.ny, 0.06);

  // Curseur
  if (!isTouch) {
    mouse.rx = lerp(mouse.rx, mouse.x, 0.16);
    mouse.ry = lerp(mouse.ry, mouse.y, 0.16);
    dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
    ring.style.transform = `translate3d(${mouse.rx}px, ${mouse.ry}px, 0)`;
  }

  // Marquee : avance toujours, accélère et s'incline avec la vitesse du scroll
  if (Math.abs(velS) > 0.3) mqDir = velS > 0 ? 1 : -1;
  if (!reduceMotion) {
    mqX -= (0.9 + Math.min(Math.abs(velS), 60) * 0.35) * mqDir;
    if (mqX <= -mqPeriod) mqX += mqPeriod;
    if (mqX > 0) mqX -= mqPeriod;
    marquee.style.transform = `translate3d(${mqX.toFixed(1)}px,0,0) skewX(${clamp(-velS * .35, -14, 14).toFixed(2)}deg)`;
  }

  const moved = y !== prevY || Math.abs(mouse.sx - mouse.nx) > 0.001 || Math.abs(velS) > 0.05;
  if (moved) {
    prevY = y;
    updateHero(vw, vh);
    updateStack(vh);
    updateManifesto(vw, vh);
    updateProducts();
    updateLookbook(vw, vh);
    updateParallax(vh);
    updateFooter(vh);
    updateHeader(y, vh);
    progressBar.style.transform = `scaleX(${(y / Math.max(1, maxScroll())).toFixed(4)})`;
  }
  requestAnimationFrame(frame);
}

/* --- Hero : fenêtre en arche + lettres géantes --- */
function updateHero(vw, vh) {
  const r = hero.getBoundingClientRect();
  if (r.bottom < 0) return;
  const p = clamp(-r.top / (r.height - vh));

  const e = easeInOut(range(p, 0.04, 0.6));
  const archW = vw < 700 ? vw * 0.66 : Math.min(vw * 0.3, 480);
  const t = vh * 0.15 * e, b = vh * 0.1 * e, x = (vw - archW) / 2 * e, rad = archW / 2 * e;
  heroFrame.style.clipPath = `inset(${t.toFixed(1)}px ${x.toFixed(1)}px ${b.toFixed(1)}px ${x.toFixed(1)}px round ${rad.toFixed(1)}px ${rad.toFixed(1)}px 0 0)`;
  heroBg.style.transform = `translate3d(${(mouse.sx * -22).toFixed(1)}px, ${(mouse.sy * -16 + e * vh * 0.1).toFixed(1)}px, 0) scale(${(1 + e * .22).toFixed(3)})`;
  heroVeil.style.opacity = (1 - e * .35).toFixed(3);

  const c = range(p, 0, 0.26);
  heroContent.style.opacity = (1 - c).toFixed(3);
  heroContent.style.transform = `translate3d(${(mouse.sx * 10).toFixed(1)}px, calc(-42% - ${(c * 160).toFixed(1)}px), 0)`;
  heroContent.style.filter = c > 0.001 ? `blur(${(c * 10).toFixed(1)}px)` : "none";
  heroContent.style.visibility = c >= 1 ? "hidden" : "visible";

  const g = easeOut(range(p, 0.16, 0.74));
  const off = (1 - g) * vw * 0.8;
  const op = clamp(g * 1.6).toFixed(3);
  giantsL.forEach(el => { el.style.transform = `translate3d(${(-off).toFixed(1)}px,0,0) rotate(${((1 - g) * -8).toFixed(2)}deg)`; el.style.opacity = op; });
  giantsR.forEach(el => { el.style.transform = `translate3d(${off.toFixed(1)}px,0,0) rotate(${((1 - g) * 8).toFixed(2)}deg)`; el.style.opacity = op; });

  const k = range(p, 0.7, 0.92);
  heroCaption.style.opacity = k.toFixed(3);
  heroCaption.style.transform = `translate3d(0, ${((1 - k) * 24).toFixed(1)}px, 0)`;
  scrollHint.style.opacity = (1 - range(p, 0, 0.04)).toFixed(3);
}

/* --- Univers : cartes empilées --- */
function updateStack(vh) {
  cards.forEach((c, i) => {
    const r = c.card.getBoundingClientRect();
    if (r.top > vh || r.bottom < -vh) return;
    const enter = clamp(1 - r.top / vh);
    const next = cards[i + 1];
    const cov = next ? clamp(1 - next.card.getBoundingClientRect().top / vh) : 0;
    c.card.style.setProperty("--cov", cov.toFixed(3));

    const ins = 1 - enter;
    c.inner.style.clipPath = ins > 0.002
      ? `inset(0% ${(ins * 18).toFixed(2)}% 0% ${(ins * 18).toFixed(2)}% round ${(ins * 140).toFixed(1)}px ${(ins * 140).toFixed(1)}px 0 0)`
      : "none";
    const imgT = `translate3d(0, ${((1 - enter) * -10 + cov * 10).toFixed(2)}%, 0) scale(${(1 + ins * .3).toFixed(3)})`;
    c.imgs.forEach(el => el.style.transform = imgT);

    c.chars.forEach((ch, j) => {
      const s = easeOut(range(enter, 0.3 + j * 0.03, 0.72 + j * 0.03));
      ch.style.transform = `translate3d(0, ${((1 - s) * 115).toFixed(1)}%, 0) rotate(${((1 - s) * 14).toFixed(1)}deg)`;
    });
    const f = range(enter, 0.6, 1);
    c.fades.forEach((el, j) => {
      const fj = range(f, j * .15, j * .15 + .7);
      el.style.opacity = (fj * (1 - cov * .6)).toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - fj) * 30).toFixed(1)}px, 0)`;
    });
  });
}

/* --- Manifeste : mots qui s'allument + grand mot qui glisse --- */
function updateManifesto(vw, vh) {
  const r = manifestoSection.getBoundingClientRect();
  if (r.bottom < 0 || r.top > vh) return;
  if (!reduceMotion) bigword.style.transform = `translate3d(${((r.top - vh) * .55 - vw * .05).toFixed(1)}px,0,0)`;
  const mr = manifesto.getBoundingClientRect();
  const progress = clamp((vh * 0.85 - mr.top) / (mr.height + vh * 0.25));
  const lit = progress * words.length * 1.1;
  words.forEach((w, i) => {
    const v = clamp(lit - i);
    w.style.opacity = (0.12 + v * 0.88).toFixed(3);
    w.style.filter = v < 1 ? `blur(${((1 - v) * 5).toFixed(1)}px)` : "none";
    w.style.transform = `translate3d(0, ${((1 - v) * 14).toFixed(1)}px, 0)`;
  });
}

/* --- Produits : inclinaison selon la vitesse --- */
let prevSkew = 0;
function updateProducts() {
  const s = reduceMotion ? 0 : clamp(velS * .1, -5, 5);
  if (Math.abs(s - prevSkew) < 0.01) return;
  prevSkew = s;
  grid.style.setProperty("--skew", s.toFixed(2) + "deg");
}

/* --- Lookbook : piste horizontale --- */
function updateLookbook(vw, vh) {
  const r = lookbook.getBoundingClientRect();
  if (r.bottom < 0 || r.top > vh) return;
  const p = clamp(-r.top / lbDist);
  lbTrack.style.transform = `translate3d(${(-p * lbDist).toFixed(1)}px,0,0)`;
  lbWord.style.transform = `translate3d(${(-p * Math.max(0, lbWord.scrollWidth - vw) - (1 - p) * vw * .1).toFixed(1)}px, -50%, 0)`;
  lbBar.style.transform = `scaleX(${p.toFixed(4)})`;
  const sk = clamp(-velS * .25, -10, 10).toFixed(2);
  lbFigs.forEach(({ fig, media, imgs }) => {
    const fr = fig.getBoundingClientRect();
    const dx = clamp((fr.left + fr.width / 2 - vw / 2) / vw, -1, 1);
    media.style.transform = `scale(${(1 - Math.abs(dx) * .16).toFixed(3)}) skewX(${sk}deg)`;
    imgs.forEach(el => el.style.transform = `translate3d(${(dx * -10).toFixed(2)}%,0,0)`);
  });
}

/* --- Parallaxe générique [data-speed] --- */
function updateParallax(vh) {
  if (reduceMotion) return;
  for (const el of parallaxEls) {
    const ref = el.parentElement.getBoundingClientRect();
    if (ref.bottom < -200 || ref.top > vh + 200) continue;
    const offset = (ref.top + ref.height / 2 - vh / 2) * parseFloat(el.dataset.speed);
    el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  }
  if (badgeSvg) badgeSvg.style.transform = `rotate(${(scrollY * .12).toFixed(1)}deg)`;
}

/* --- Footer : le nom de la maison surgit lettre par lettre --- */
function updateFooter(vh) {
  const r = footer.getBoundingClientRect();
  if (r.top > vh) return;
  const f = clamp((vh - r.top) / r.height);
  footerChars.forEach((ch, j) => {
    const t = easeOut(range(f, 0.25 + j * 0.045, 0.75 + j * 0.045));
    ch.style.transform = `translate3d(0, ${((1 - t) * 105).toFixed(1)}%, 0)`;
  });
}

/* --- Header --- */
function updateHeader(y, vh) {
  header.classList.toggle("is-solid", y > 40);
  const dark = darkZones.some(z => { const r = z.getBoundingClientRect(); return r.top <= 34 && r.bottom >= 34; });
  header.classList.toggle("is-dark", dark && y > 40);
  if (Math.abs(y - prevHeaderY) > 4) {
    header.classList.toggle("is-hidden", y > vh && y > prevHeaderY && !mobileMenu.classList.contains("is-open"));
    prevHeaderY = y;
  }
}

layout();
addEventListener("resize", () => { layout(); prevY = -1; });
addEventListener("load", () => { layout(); prevY = -1; });
document.fonts?.ready.then(() => { layout(); prevY = -1; });
requestAnimationFrame(frame);
/* ---------- Filtres ---------- */
function setFilter(cat) {
  $$(".filter").forEach(b => b.classList.toggle("is-active", b.dataset.filter === cat));
  $$(".product").forEach(p => {
    const show = cat === "all" || p.dataset.cat === cat;
    p.classList.toggle("is-hidden", !show);
    if (show) {
      p.classList.remove("is-in");
      p.style.transitionDelay = "0s";
      io.observe(p);
    }
  });
}
$$(".filter").forEach(b => b.addEventListener("click", () => setFilter(b.dataset.filter)));
$$("[data-filter-link]").forEach(a => a.addEventListener("click", () => {
  setFilter(a.dataset.filterLink);
  closeMenu();
}));

/* ---------- Menu mobile ---------- */
const burger = $("#burger");
const mobileMenu = $("#mobileMenu");
function closeMenu() {
  burger.classList.remove("is-open");
  mobileMenu.classList.remove("is-open");
  header.classList.remove("menu-open");
}
burger.addEventListener("click", () => {
  const open = !mobileMenu.classList.contains("is-open");
  burger.classList.toggle("is-open", open);
  mobileMenu.classList.toggle("is-open", open);
});
$$("a", mobileMenu).forEach(a => a.addEventListener("click", closeMenu));

/* ---------- Panier ---------- */
const CART_KEY = "cachmuka-cart";
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

const cartEl = $("#cart"), overlay = $("#overlay");
function saveCart() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); renderCart(); }

function addToCart(id, size = null) {
  const key = id + (size ? "|" + size : "");
  const line = cart.find(l => l.key === key);
  if (line) line.qty++; else cart.push({ key, id, size, qty: 1 });
  saveCart();
  const count = $("#cartCount");
  count.classList.remove("bump"); void count.offsetWidth; count.classList.add("bump");
  const p = PRODUCTS.find(p => p.id === id);
  toast(`${p.name}${size ? " · " + size : ""} ajouté au panier`);
}

function renderCart() {
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const total = cart.reduce((s, l) => s + l.qty * PRODUCTS.find(p => p.id === l.id).price, 0);
  $("#cartCount").textContent = count;
  $("#cartTotal").textContent = fmt(total);
  $("#cartItems").innerHTML = cart.length ? cart.map(l => {
    const p = PRODUCTS.find(p => p.id === l.id);
    return `
      <div class="cart-item" data-key="${l.key}">
        <div class="cart-item__img">${mediaHTML(p)}</div>
        <div>
          <h4>${p.name}</h4>
          <small>${p.type}${l.size ? " · " + l.size : ""}</small>
          <div class="qty">
            <button data-q="-1" aria-label="Retirer un">−</button><span>${l.qty}</span><button data-q="1" aria-label="Ajouter un">+</button>
          </div>
        </div>
        <div class="cart-item__right">
          <span>${fmt(p.price * l.qty)}</span>
          <button class="cart-item__remove">Retirer</button>
        </div>
      </div>`;
  }).join("") : `<p class="cart__empty">Votre panier est vide.</p>`;
}

$("#cartItems").addEventListener("click", e => {
  const item = e.target.closest(".cart-item"); if (!item) return;
  const line = cart.find(l => l.key === item.dataset.key);
  if (e.target.dataset.q) line.qty += +e.target.dataset.q;
  if (e.target.classList.contains("cart-item__remove")) line.qty = 0;
  cart = cart.filter(l => l.qty > 0);
  saveCart();
});

function openCart() { cartEl.classList.add("is-open"); overlay.classList.add("is-open"); document.body.classList.add("is-locked"); }
function closeAll() {
  cartEl.classList.remove("is-open"); overlay.classList.remove("is-open");
  $("#modal").classList.remove("is-open"); document.body.classList.remove("is-locked");
}
$("#cartOpen").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeAll);
overlay.addEventListener("click", closeAll);
addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

$("#checkout").addEventListener("click", () => {
  if (!cart.length) return toast("Votre panier est vide");
  toast("Le paiement sera branché à l'étape suivante (Stripe, Shopify…)");
});

/* ---------- Aperçu produit (modal) ---------- */
const modal = $("#modal");
let current = null, currentSize = null;

function openModal(id) {
  const p = PRODUCTS.find(p => p.id === id);
  current = p; currentSize = null;
  $("#modalMedia").innerHTML = mediaHTML(p);
  $("#modalCat").textContent = `${CAT_LABEL[p.cat]} · ${p.type}`;
  $("#modalName").textContent = p.name;
  $("#modalPrice").textContent = fmt(p.price);
  $("#modalDesc").textContent = p.desc;
  $("#modalDetails").innerHTML = p.details.map(d => `<li>${d}</li>`).join("");
  $("#modalSizes").innerHTML = (p.sizes || []).map(s => `<button class="size" data-size="${s}">${s}</button>`).join("");
  modal.classList.add("is-open");
  document.body.classList.add("is-locked");
}
$("#modalSizes").addEventListener("click", e => {
  const b = e.target.closest(".size"); if (!b) return;
  currentSize = b.dataset.size;
  $$(".size").forEach(s => s.classList.toggle("is-active", s === b));
});
$("#modalAdd").addEventListener("click", () => {
  if (current.sizes && !currentSize) return toast("Choisissez votre taille");
  addToCart(current.id, currentSize);
  closeAll();
});
$("#modalClose").addEventListener("click", closeAll);
modal.addEventListener("click", e => { if (e.target === modal) closeAll(); });

grid.addEventListener("click", e => {
  const card = e.target.closest(".product"); if (!card) return;
  const action = e.target.closest("[data-action]")?.dataset.action;
  const p = PRODUCTS.find(p => p.id === card.dataset.id);
  if (action === "add") {
    e.stopPropagation();
    p.sizes ? openModal(p.id) : addToCart(p.id);
  } else if (action === "view") {
    openModal(p.id);
  }
});
grid.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.classList.contains("product__media")) openModal(e.target.closest(".product").dataset.id);
});

/* ---------- Newsletter ---------- */
$("#newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  e.target.reset();
  toast("Bienvenue dans le Cercle Cach'muka");
});

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-show"), 2600);
}

renderCart();
