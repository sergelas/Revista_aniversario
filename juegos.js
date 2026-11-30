// ============================================================
//  SOPA DE LETRAS (misma cuadrícula que la de la revista)
// ============================================================
(() => {
  const ROWS = [
    "PMAEOIGRESSETMSV",
    "EPARISVIGOABAEOV",
    "LTLLAOLLAONOPLID",
    "APCAPBOQAMTOOOVO",
    "DIAUAPUMASIYNCOH",
    "IPSVLNADOEANCONC",
    "LIAIDEDRADGAITTA",
    "LTDEENEOEPODNOGT",
    "AAONOBNTRREODNUS",
    "SSSAMOMNVRASHRAI",
    "CCVUUZBOOMAUTYDP",
    "HZDYOSTRASQAQLAI",
    "STTYDOUACINACSLC",
    "OFFREETOUREADQUD",
    "SASEMORPAGARPUPD",
    "ANIVERSARIODCLED",
  ];
  const WORDS = {
    ANDORRA: "Andorra", ANIVERSARIO: "Aniversario", BUDAPEST: "Budapest", CANICA: "Canica",
    CASADOS: "Casados", DUMBEROS: "Dumberos", FREETOUR: "Freetour", GUADALUPE: "Guadalupe",
    LLAOLLAO: "Llaollao", MELOCOTON: "Melocotón", NOVIOS: "Novios", OSTRAS: "Ostras",
    PARIS: "París", PELADILLAS: "Peladillas", PIPITAS: "Pipitas", PISTACHO: "Pistacho",
    PRAGA: "Praga", PROMESAS: "Promesas", SANTIAGO: "Santiago", SERGIO: "Sergio",
    SQUARERAPP: "Square Rapp", TAPONCIN: "Taponcín", VIENA: "Viena", VIGO: "Vigo",
  };
  const COLORS = ["#cfe0fb", "#fde2b8", "#d7efd2", "#f7d3dc", "#e3dbf7", "#d2eef0"];
  const N = ROWS.length;
  const KEY = "dumberos-sopa";

  const gridEl = document.getElementById("wsGrid");
  const listEl = document.getElementById("wsList");
  if (!gridEl) return;
  const foundEl = document.getElementById("wsFound");
  const doneEl = document.getElementById("wsDone");
  document.getElementById("wsTotal").textContent = Object.keys(WORDS).length;

  const cells = [];
  ROWS.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      const d = document.createElement("div");
      d.className = "ws__cell";
      d.textContent = ch;
      d.dataset.r = r; d.dataset.c = c;
      gridEl.appendChild(d);
      cells.push(d);
    });
  });
  const cellAt = (r, c) => cells[r * N + c];

  const items = {};
  Object.entries(WORDS).sort((a, b) => a[1].localeCompare(b[1], "es")).forEach(([w, label]) => {
    const li = document.createElement("li");
    li.textContent = label;
    listEl.appendChild(li);
    items[w] = li;
  });

  let found = {};
  try { found = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { found = {}; }

  function line(a, b) {
    const dr = b.r - a.r, dc = b.c - a.c;
    const len = Math.max(Math.abs(dr), Math.abs(dc));
    if (len === 0) return [a];
    if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
    const sr = Math.sign(dr), sc = Math.sign(dc);
    return Array.from({ length: len + 1 }, (_, i) => ({ r: a.r + sr * i, c: a.c + sc * i }));
  }

  function paintFound() {
    cells.forEach(c => { c.style.background = ""; c.classList.remove("is-found"); });
    let i = 0;
    Object.entries(found).forEach(([w, path]) => {
      const color = COLORS[i++ % COLORS.length];
      path.forEach(p => { const el = cellAt(p.r, p.c); el.style.background = color; el.classList.add("is-found"); });
    });
    Object.entries(items).forEach(([w, li]) => li.classList.toggle("is-found", !!found[w]));
    const n = Object.keys(found).length;
    foundEl.textContent = n;
    doneEl.hidden = n !== Object.keys(WORDS).length;
  }

  function clearSel() { cells.forEach(c => c.classList.remove("is-sel", "is-anchor")); }
  function showSel(path) { clearSel(); (path || []).forEach(p => cellAt(p.r, p.c).classList.add("is-sel")); }

  function check(path) {
    if (!path || path.length < 2) return false;
    const s = path.map(p => ROWS[p.r][p.c]).join("");
    const rev = [...s].reverse().join("");
    const w = Object.keys(WORDS).find(k => !found[k] && (k === s || k === rev));
    if (!w) return false;
    found[w] = path;
    try { localStorage.setItem(KEY, JSON.stringify(found)); } catch (e) {}
    paintFound();
    items[w].animate?.([{ transform: "scale(1.15)" }, { transform: "scale(1)" }], { duration: 300 });
    return true;
  }

  const pos = el => el && el.classList.contains("ws__cell") ? { r: +el.dataset.r, c: +el.dataset.c } : null;
  const fromPoint = (x, y) => pos(document.elementFromPoint(x, y));

  let start = null, cur = null, dragging = false, moved = false, anchor = null;

  gridEl.addEventListener("pointerdown", e => {
    const p = pos(e.target);
    if (!p) return;
    e.preventDefault();
    dragging = true; moved = false; start = p; cur = p;
    showSel([p]);
  });
  window.addEventListener("pointermove", e => {
    if (!dragging) return;
    const p = fromPoint(e.clientX, e.clientY);
    if (!p || (p.r === cur.r && p.c === cur.c)) return;
    cur = p; moved = true;
    const path = line(start, p);
    if (path) showSel(path);
  });
  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    if (moved) {
      check(line(start, cur));
      anchor = null; clearSel();
      return;
    }
    // modo toque: primera letra y luego última
    if (anchor && !(anchor.r === start.r && anchor.c === start.c)) {
      const ok = check(line(anchor, start));
      anchor = null; clearSel();
      if (!ok) { gridEl.classList.add("shake"); setTimeout(() => gridEl.classList.remove("shake"), 350); }
    } else if (anchor) {
      anchor = null; clearSel();
    } else {
      anchor = start; clearSel(); cellAt(start.r, start.c).classList.add("is-anchor");
    }
  });

  document.getElementById("wsReset").addEventListener("click", () => {
    found = {};
    try { localStorage.removeItem(KEY); } catch (e) {}
    anchor = null; clearSel(); paintFound();
  });

  paintFound();
})();

// ============================================================
//  HORÓSCOPO 2027
// ============================================================
(() => {
  const SIGNS = [
    { id: "aries", name: "Aries", g: "♈", dates: "21 mar – 19 abr", el: "Fuego", ruler: "Marte",
      good: "Valiente y con energía para tres.", bad: "Impaciente: si el microondas tarda, se enfada.",
      y2027: "Empezarás 14 proyectos y terminarás 2. Y estará bien." },
    { id: "tauro", name: "Tauro", g: "♉", dates: "20 abr – 20 may", el: "Tierra", ruler: "Venus",
      good: "Leal, constante y amante del buen comer.", bad: "Más cabezota que una mula con GPS.",
      y2027: "Un plan con comida rica te arreglará la semana. Varias veces." },
    { id: "geminis", name: "Géminis", g: "♊", dates: "21 may – 20 jun", el: "Aire", ruler: "Mercurio",
      good: "Divertido y con conversación infinita.", bad: "Cambia de opinión entre el primer y el segundo plato.",
      y2027: "Tendrás 300 audios de WhatsApp pendientes. Escucha al menos uno." },
    { id: "cancer", name: "Cáncer", g: "♋", dates: "21 jun – 22 jul", el: "Agua", ruler: "la Luna",
      good: "Cariñoso, protector y detallista.", bad: "Llora con los anuncios de Navidad (y con los de la lotería).",
      y2027: "La Luna te trae un año de hogar, mantita y grandes celebraciones." },
    { id: "leo", name: "Leo", g: "♌", dates: "23 jul – 22 ago", el: "Fuego", ruler: "el Sol",
      good: "Generoso y con un brillo que se ve desde lejos.", bad: "Necesita que le digan lo bien que sale en cada foto.",
      y2027: "Serás protagonista de al menos una boda. Aunque no sea la tuya." },
    { id: "virgo", name: "Virgo", g: "♍", dates: "23 ago – 22 sep", el: "Tierra", ruler: "Mercurio",
      good: "Organizado y siempre con un plan B.", bad: "Te corregirá la ortografía de este horóscopo.",
      y2027: "Por fin encontrarás la caja perfecta para ordenar tus cajas." },
    { id: "libra", name: "Libra", g: "♎", dates: "23 sep – 22 oct", el: "Aire", ruler: "Venus",
      good: "Encantador, justo y muy romántico.", bad: "Tarda 40 minutos en elegir restaurante.",
      y2027: "Venus te sonríe: año de equilibrio, amor y muchas fotos bonitas." },
    { id: "escorpio", name: "Escorpio", g: "♏", dates: "23 oct – 21 nov", el: "Agua", ruler: "Plutón",
      good: "Intenso, fiel y con mucho magnetismo.", bad: "Se acuerda de lo que le dijiste en 2014. Palabra por palabra.",
      y2027: "Se resolverá un gran misterio: quién se comió el último yogur." },
    { id: "sagitario", name: "Sagitario", g: "♐", dates: "22 nov – 21 dic", el: "Fuego", ruler: "Júpiter",
      good: "Aventurero y optimista de serie.", bad: "Tiene la maleta hecha antes de saber el destino.",
      y2027: "Viajes a la vista. Revisa que no te caduque el pasaporte." },
    { id: "capricornio", name: "Capricornio", g: "♑", dates: "22 dic – 19 ene", el: "Tierra", ruler: "Saturno",
      good: "Responsable y muy trabajador.", bad: "Hace un Excel hasta para las vacaciones.",
      y2027: "Saturno premia tu esfuerzo: ascenso, aumento o, como mínimo, un buen café." },
    { id: "acuario", name: "Acuario", g: "♒", dates: "20 ene – 18 feb", el: "Aire", ruler: "Urano",
      good: "Original, creativo y buen amigo.", bad: "Desaparece tres días y vuelve como si nada.",
      y2027: "Una idea loca tuya acabará funcionando. Nadie se lo esperaba." },
    { id: "piscis", name: "Piscis", g: "♓", dates: "19 feb – 20 mar", el: "Agua", ruler: "Neptuno",
      good: "Soñador, sensible y muy empático.", bad: "Vive en las nubes, a veces sin cobertura.",
      y2027: "Año de sueños cumplidos. Apunta los que tengas por la noche." },
  ];
  const byId = Object.fromEntries(SIGNS.map(s => [s.id, s]));

  // Textos especiales para la pareja de la revista
  const OURS = {
    cancer: { who: "Guadalupe · 03.07.1997",
      good: "Detallista, lista, empática y cariñosísima. Y con una sonrisa de portada.",
      bad: "Se merece todo lo bueno del mundo y a veces no se lo cree.",
      y2027: "El 4 de diciembre la Luna se viste de tul. Cambias de editorial y firmas contrato indefinido con un Libra muy alto. Saturno por fin reconoce todo lo que vales." },
    libra: { who: "Sergio · 04.10.1999",
      good: "Romántico, de notita diaria y muy alto.",
      bad: "Despistón y toperón: subió tres veces a casa a por los anillos. Y el recibo.",
      y2027: "Venus te sonríe todo el año. Mercurio retrógrado ataca tu memoria: revisa tres veces que llevas los anillos." },
  };

  const PAIR = {
    "Agua+Agua": { base: 86, text: "Mismo elemento: os entendéis sin hablar. Pareja de sofá, mantita y lagrimilla con las pelis." },
    "Fuego+Fuego": { base: 84, text: "Dos hogueras juntas: pasión a tope y discusiones por ver quién elige el plan." },
    "Tierra+Tierra": { base: 85, text: "Pareja sólida como una roca. Su idea de locura es cambiar de supermercado." },
    "Aire+Aire": { base: 83, text: "Mucha conversación, muchas ideas y ningún plan cerrado. Pero se lo pasan bomba." },
    "Aire+Fuego": { base: 91, text: "El aire aviva el fuego: pareja de planes, risas y viajes improvisados." },
    "Agua+Tierra": { base: 92, text: "El agua riega la tierra: pareja de hogar, cariño del bueno y plantitas en el balcón." },
    "Fuego+Tierra": { base: 66, text: "Uno quiere salir corriendo y el otro hacer una lista antes. Llegan lejos, pero con mapa." },
    "Agua+Fuego": { base: 61, text: "Vapor asegurado: mucha pasión y alguna discusión por el mando de la tele." },
    "Aire+Tierra": { base: 63, text: "Uno vuela y el otro pone los pies en el suelo. Equilibrio perfecto si nadie olvida las llaves." },
    "Agua+Aire": { base: 72, text: "Tormenta y arcoíris: combinación emocional, creativa y nunca aburrida." },
  };
  const pairKey = (a, b) => [a, b].sort().join("+");
  const BAR_NAMES = ["Amor", "Pasión", "Comunicación", "Ganas de viajar", "Paciencia"];

  function hash(str) { let h = 7; for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }

  const pickA = document.getElementById("pickA");
  if (!pickA) return;
  const pickB = document.getElementById("pickB");
  const cardA = document.getElementById("cardA");
  const cardB = document.getElementById("cardB");
  const compat = document.getElementById("compat");
  const state = { a: "cancer", b: "libra" };

  function buildPicker(el, side) {
    SIGNS.forEach(s => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "zchip";
      b.dataset.id = s.id;
      b.innerHTML = `<span class="zchip__g">${s.g}︎</span><span class="zchip__n">${s.name}</span>`;
      b.setAttribute("aria-label", s.name);
      b.addEventListener("click", () => { state[side] = s.id; render(); });
      el.appendChild(b);
    });
  }
  buildPicker(pickA, "a");
  buildPicker(pickB, "b");

  const isOurs = () => (state.a === "cancer" && state.b === "libra") || (state.a === "libra" && state.b === "cancer");

  function card(s, ours) {
    const o = ours ? OURS[s.id] : null;
    return `
      <div class="zcard__head">
        <span class="zcard__g">${s.g}︎</span>
        <div>
          <h3 class="zcard__name">${s.name}</h3>
          <p class="zcard__who">${o ? o.who : s.dates}</p>
        </div>
      </div>
      <p class="zcard__meta">${s.el} · Regido por ${s.ruler}${o ? " · " + s.dates : ""}</p>
      <h4>Lo mejor</h4><p>${o ? o.good : s.good}</p>
      <h4>Lo peor</h4><p>${o ? o.bad : s.bad}</p>
      <h4>Predicción 2027</h4><p>${o ? o.y2027 : s.y2027}</p>`;
  }

  function bars(list) {
    return list.map(([n, v]) => `
      <div class="bar">
        <span class="bar__label">${n}</span>
        <span class="bar__track"><span class="bar__fill${v < 50 ? " is-low" : ""}" style="width:${v}%"></span></span>
        <span class="bar__val">${v}%</span>
      </div>`).join("");
  }

  function render() {
    const A = byId[state.a], B = byId[state.b];
    pickA.querySelectorAll(".zchip").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === state.a));
    pickB.querySelectorAll(".zchip").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === state.b));
    const ours = isOurs();
    cardA.innerHTML = card(A, ours);
    cardB.innerHTML = card(B, ours);

    let title = `${A.name} + ${B.name}`, text, list, total;
    if (ours) {
      text = "Agua y aire: los libros dicen que es una combinación complicada. Los libros no conocen a los Dumberos. Pareja oficial de esta revista, con boda el 04.12.2027.";
      list = [["Amor", 100], ["Ganas de viajar", 98], ["Paciencia de ella", 97], ["Aguante en freetours", 45], ["Memoria de él", 12]];
      total = 100;
    } else {
      const p = PAIR[pairKey(A.el, B.el)];
      const h = hash([state.a, state.b].sort().join("-"));
      list = BAR_NAMES.map((n, i) => [n, Math.max(18, Math.min(99, p.base + ((h >> (i * 5)) % 31) - 15))]);
      total = Math.round(list.reduce((s, [, v]) => s + v, 0) / list.length);
      text = state.a === state.b
        ? `Dos ${A.name} juntos: es como mirarse al espejo todo el día. ${p.text}`
        : p.text;
    }
    compat.innerHTML = `
      <div class="compat__head">
        <h3>Compatibilidad ${title}</h3>
        <p class="compat__total">${total}%</p>
      </div>
      <p class="compat__text">${text}</p>
      ${bars(list)}
      ${ours ? "" : '<button class="btn-line" type="button" id="horoReset">Volver a Cáncer + Libra</button>'}`;
    const rb = document.getElementById("horoReset");
    if (rb) rb.addEventListener("click", () => { state.a = "cancer"; state.b = "libra"; render(); });
  }
  render();
})();
