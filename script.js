// ============================================================
//  Fotos de la galería. Cambia los textos aquí cuando quieras.
//  ch = sección (aparece en los botones de arriba del carrusel)
// ============================================================
const PHOTOS = [
  { src: "02-andorra-calle.jpg",       ch: "Andorra",  title: "Pareja de portada",            meta: "Andorra la Vella · Dic 2024" },
  { src: "03-andorra-cena.jpg",        ch: "Andorra",  title: "Reunión editorial",            meta: "Andorra · Dic 2024" },
  { src: "04-andorra-mercadillo.jpg",  ch: "Andorra",  title: "Colaborador invitado",         meta: "Andorra · Dic 2024" },
  { src: "05-andorra-nieve.jpg",       ch: "Andorra",  title: "Primeras nieves",              meta: "Andorra · Dic 2024" },
  { src: "06-andorra-mirador.jpg",     ch: "Andorra",  title: "Repetimos destino",            meta: "Andorra · Dic 2025" },
  { src: "07-andorra-beso.jpg",        ch: "Andorra",  title: "Beso con vistas",              meta: "Andorra · Dic 2025" },
  { src: "08-andorra-valle.jpg",       ch: "Andorra",  title: "Celebrando el amor",           meta: "Andorra · Dic 2025" },
  { src: "09-sonrisa.jpg",             ch: "Casa",     title: "Una sonrisa de revista",       meta: "Feb 2026" },
  { src: "10-galicia-pinar.jpg",       ch: "Galicia",  title: "Semana Santa gallega",         meta: "Galicia · Abr 2026" },
  { src: "11-galicia-ostras.jpg",      ch: "Galicia",  title: "Primeras ostras",              meta: "Galicia · Abr 2026" },
  { src: "12-galicia-santiago.jpg",    ch: "Galicia",  title: "Cazados en Galicia",           meta: "Galicia · Abr 2026" },
  { src: "q01-catedrales.jpg",         ch: "Galicia",  title: "Playa de las Catedrales",      meta: "Galicia · Abr 2026" },
  { src: "13-directora.jpg",           ch: "Casa",     title: "La directora",                 meta: "Abr 2026" },
  { src: "14-llaollao.jpg",            ch: "Casa",     title: "Heladote gucci",               meta: "Llaollao · Jun 2026" },
  { src: "15-adios-20.jpg",            ch: "Casa",     title: "Adiós a la década de los 20",              meta: "Jul 2026" },
  { src: "p01-paris-louvre.jpg",       ch: "Paris",    title: "Paseo por el Louvre",          meta: "París · Jul 2026" },
  { src: "p02-paris-piramide.jpg",     ch: "Paris",    title: "Selfie con pirámide",          meta: "París · Jul 2026" },
  { src: "q03-campeones.jpg",          ch: "Paris",    title: "¡Campeones!",                  meta: "Final del Mundial · París · Jul 2026" },
  { src: "p03-paris-noche.jpg",        ch: "Paris",    title: "¡España gana el Mundial!",              meta: "París · Jul 2026" },
  { src: "p04-paris-museo.jpg",        ch: "Paris",    title: "Visita cultural",              meta: "París · Jul 2026" },
  { src: "q02-paris-notre-dame.jpg",   ch: "Paris",    title: "Frente a Notre-Dame",          meta: "París · Jul 2026" },
  { src: "p05-paris-terraza.jpg",      ch: "Paris",    title: "Café en terraza",              meta: "París · Jul 2026" },
  { src: "p06-paris-montmartre.jpg",   ch: "Paris",    title: "Subiendo a Montmartre",        meta: "París · Jul 2026" },
  { src: "p07-paris-eiffel.jpg",       ch: "Paris",    title: "Bajo la Torre Eiffel",         meta: "París · Jul 2026" },
  { src: "q04-paris-atardecer.jpg",    ch: "Paris",    title: "Atardecer sobre París",        meta: "París · Jul 2026" },
  { src: "p08-paris-croissant.jpg",    ch: "Paris",    title: "Croissant con vistas",         meta: "París · Jul 2026" },
  { src: "p09-paris-square-rapp.jpg",  ch: "Paris",    title: "La joya escondida",            meta: "Square Rapp · París · Jul 2026" },
  { src: "16-praga.jpg",               ch: "Ruta",     title: "Primera caminata del tour",    meta: "Praga · Ago 2026" },
  { src: "q05-praga-cervezas.jpg",     ch: "Ruta",     title: "Cervezas de las que no hay aquí", meta: "Praga · Ago 2026" },
  { src: "17-praga-kafka.jpg",         ch: "Ruta",     title: "Chulísimo pero cansadísimo",   meta: "Praga · Ago 2026" },
  { src: "q06-praga-koi.jpg",          ch: "Ruta",     title: "Selfie con peces",             meta: "Praga · Ago 2026" },
  { src: "q07-viena-luces.jpg",        ch: "Ruta",     title: "Túnel de luces",               meta: "Lumia Gallery · Praga · Ago 2026" },
  { src: "18-viena-noche.jpg",         ch: "Ruta",     title: "Bitácora nocturna",            meta: "Viena · Ago 2026" },
  { src: "19-viena-hofburg.jpg",       ch: "Ruta",     title: "Paseos imperiales",            meta: "Viena · Ago 2026" },
  { src: "20-viena.jpg",               ch: "Ruta",     title: "Freetour superado",            meta: "Viena · Ago 2026" },
  { src: "21-budapest-atardecer.jpg",  ch: "Ruta",     title: "Atardecer en el Danubio",      meta: "Budapest · Ago 2026" },
  { src: "22-budapest-parlamento.jpg", ch: "Ruta",     title: "Vistas al Parlamento",         meta: "Budapest · Ago 2026" },
  { src: "23-budapest-noche.jpg",      ch: "Ruta",     title: "Cena con luces",               meta: "Budapest · Ago 2026" },
  { src: "24-peludoso.jpg",            ch: "Casa",     title: "Colaborador peludoso",         meta: "Ago 2026" },
  { src: "q08-la-roja.jpg",            ch: "Casa",     title: "De casetas con la coja",       meta: "Fiestas de Valladolid · Sep 2026" },
  { src: "25-bilbao.jpg",              ch: "Ruta",     title: "Escapada",                     meta: "Bilbao · Sep 2026" },
  { src: "q09-futuro.jpg",             ch: "Casa",     title: "Sueños de futuro",             meta: "Sep 2026" },
  { src: "q10-gincana.jpg",            ch: "Casa",     title: "Gincana chulísima por mi cumple", meta: "Oct 2026" },
  { src: "q11-sofa.jpg",               ch: "Casa",     title: "Domingo de sofá",              meta: "Oct 2026" },
  { src: "q12-brindis.jpg",            ch: "Casa",     title: "Brindis de otoño",             meta: "Oct 2026" },
  { src: "26-portada.jpg",             ch: "Galicia",  title: "La foto de portada",           meta: "Nov 2026" },
  { src: "q13-concierto.jpg",          ch: "Casa",     title: "¡De cine!",                    meta: "Rumbo al cine · Nov 2026" },
  { src: "27-guadalupe-sounds.jpg",    ch: "Casa",     title: "Guadalupe Sounds",             meta: "Nov 2026" },
  { src: "28-pequeno-paciente.jpg",    ch: "Casa",     title: "Peladillas, nuestro hijo querido",    meta: "Nov 2026" },
  { src: "q14-coches.jpg",             ch: "Casa",     title: "¿Y si nos lo llevamos?",       meta: "Nov 2026" },
  { src: "q15-navidad-regalo.jpg",     ch: "Casa",     title: "Te quiero como el fuego a las brasas", meta: "Estreno de Los Juegos del Hambre · Nov 2026" },
  // Tradición: las luces de Navidad de Valladolid, un año tras otro
  { src: "p12-navidad-gorritos.jpg",   ch: "Navidad",  title: "La chispa que encendió todo",            meta: "Luces de Valladolid · 2021" },
  { src: "p13-navidad-beso.jpg",       ch: "Navidad",  title: "Beso navideño",                meta: "Luces de Valladolid · 2022" },
  { src: "p14-navidad-luces.jpg",      ch: "Navidad",  title: "Modo turrón activado",         meta: "Luces de Valladolid · 2023" },
  { src: "p15-navidad-selfie.jpg",     ch: "Navidad",  title: "Luces y más luces",            meta: "Luces de Valladolid · 2024" },
  { src: "p11-navidad-arbol.jpg",      ch: "Navidad",  title: "Como cada año, cumpliendo la tradición", meta: "Luces de Valladolid · 2026" },
];

const CHAPTERS = [
  { id: "Andorra", label: "Andorra" },
  { id: "Galicia", label: "Galicia" },
  { id: "Paris",   label: "París" },
  { id: "Ruta",    label: "Praga · Viena · Budapest" },
  { id: "Casa",    label: "Pequeños momentos" },
  { id: "Navidad", label: "Luces de Navidad" },
];

const WEDDING  = new Date(2027, 11, 4, 0, 0, 0);   // 04/12/2027
const TOGETHER = new Date(2021, 11, 6);            // 06/12/2021

const pad = (n, l = 2) => String(n).padStart(l, "0");

// ---------- Carrusel ----------
const track = document.getElementById("track");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const currentEl = document.getElementById("current");
const bar = document.getElementById("bar");
document.getElementById("total").textContent = pad(PHOTOS.length);

PHOTOS.forEach((p, i) => {
  const fig = document.createElement("figure");
  fig.className = "slide";
  fig.dataset.ch = p.ch;
  fig.setAttribute("aria-label", `${i + 1} de ${PHOTOS.length}`);
  fig.innerHTML = `
    <button class="slide__btn" type="button" aria-label="Ver en grande: ${p.title}">
      <img src="img/${p.src}" alt="${p.title}, ${p.meta}" loading="${i < 3 ? "eager" : "lazy"}" decoding="async">
    </button>
    <figcaption>
      <span class="slide__title">${p.title}</span>
      <span class="slide__meta">${p.meta}</span>
      <span class="slide__num">${pad(i + 1)}</span>
    </figcaption>`;
  fig.querySelector("button").addEventListener("click", () => openLightbox(i));
  track.appendChild(fig);
});
const slides = [...track.children];

const chaptersEl = document.getElementById("chapters");
CHAPTERS.forEach(c => {
  const b = document.createElement("button");
  b.className = "chip";
  b.type = "button";
  b.textContent = c.label;
  b.dataset.ch = c.id;
  b.addEventListener("click", () => {
    const first = slides.findIndex(s => s.dataset.ch === c.id);
    goTo(first);
  });
  chaptersEl.appendChild(b);
});
const chips = [...chaptersEl.children];

function step() {
  return slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
}
function currentIndex() {
  return Math.round(track.scrollLeft / step());
}
function goTo(i) {
  i = Math.max(0, Math.min(slides.length - 1, i));
  track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: "smooth" });
}

function update() {
  const max = track.scrollWidth - track.clientWidth;
  let i = currentIndex();
  if (track.scrollLeft >= max - 2) i = slides.length - 1;
  i = Math.max(0, Math.min(slides.length - 1, i));
  currentEl.textContent = pad(i + 1);
  bar.style.width = `${((i + 1) / slides.length) * 100}%`;
  prev.disabled = track.scrollLeft <= 2;
  next.disabled = track.scrollLeft >= max - 2;
  const ch = slides[i].dataset.ch;
  chips.forEach(c => c.setAttribute("aria-current", c.dataset.ch === ch ? "true" : "false"));
}

let ticking = false;
track.addEventListener("scroll", () => {
  if (!ticking) { requestAnimationFrame(() => { update(); ticking = false; }); ticking = true; }
}, { passive: true });
window.addEventListener("resize", update);
prev.addEventListener("click", () => goTo(currentIndex() - 1));
next.addEventListener("click", () => goTo(currentIndex() + 1));
track.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIndex() + 1); }
  if (e.key === "ArrowLeft")  { e.preventDefault(); goTo(currentIndex() - 1); }
});
update();

// ---------- Lightbox ----------
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
let lbIndex = 0;
function showLb(i) {
  lbIndex = (i + PHOTOS.length) % PHOTOS.length;
  const p = PHOTOS[lbIndex];
  lbImg.src = `img/${p.src}`;
  lbImg.alt = `${p.title}, ${p.meta}`;
  lbCap.textContent = `${pad(lbIndex + 1)} · ${p.title} · ${p.meta}`;
}
function openLightbox(i) { showLb(i); lb.showModal(); }
document.getElementById("lbClose").addEventListener("click", () => lb.close());
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("close", () => goTo(lbIndex));
document.addEventListener("keydown", e => {
  if (!lb.open) return;
  if (e.key === "ArrowRight") showLb(lbIndex + 1);
  if (e.key === "ArrowLeft")  showLb(lbIndex - 1);
});
let touchX = null;
lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1));
  touchX = null;
});

// ---------- Cuenta atrás boda ----------
const cd = document.getElementById("countdown");
const units = Object.fromEntries([...cd.querySelectorAll("[data-u]")].map(el => [el.dataset.u, el]));
function tick() {
  const diff = WEDDING - new Date();
  if (diff <= 0) {
    cd.innerHTML = '<p style="grid-column:1/-1;margin:0;padding:24px;font:900 32px/1.1 var(--serif)">¡Ya somos Los Casados!</p>';
    return clearInterval(timer);
  }
  const s = Math.floor(diff / 1000);
  units.d.textContent = Math.floor(s / 86400);
  units.h.textContent = pad(Math.floor(s / 3600) % 24);
  units.m.textContent = pad(Math.floor(s / 60) % 60);
  units.s.textContent = pad(s % 60);
}
const timer = setInterval(tick, 1000);
tick();

const days = Math.floor((new Date() - TOGETHER) / 86400000);
document.getElementById("together").textContent = days.toLocaleString("es-ES");

// ---------- Sello (sol) ----------
const sun = document.getElementById("sun");
if (sun) {
  const pts = [];
  const rays = 16;
  for (let k = 0; k < rays * 2; k++) {
    const r = k % 2 ? 22 : 50;
    const a = (Math.PI * k) / rays;
    pts.push(`${(r * Math.sin(a)).toFixed(2)},${(-r * Math.cos(a)).toFixed(2)}`);
  }
  sun.innerHTML = `<polygon points="${pts.join(" ")}"/>`;
}
