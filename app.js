/* Funzionamento del sito. Per cambiare i testi dei trattamenti modifica l'elenco qui sotto. */

// [categoria, nome, foto, descrizione, benefici]
const TRATTAMENTI = [
  ["Laser", "Epilazione laser", "laser", "Un percorso a sedute per ridurre progressivamente i peli. Si parte da una consulenza per valutare pelle, pelo e controindicazioni.", ["Riduzione progressiva della ricrescita", "Meno ricorso a ceretta e rasoio", "Programma definito sulle tue zone"]],
  ["Viso", "Trattamenti viso", "viso", "Detersione, cura e massaggio scelti in base alle esigenze della tua pelle in quel momento.", ["Sensazione di freschezza", "Pelle curata e idratata", "Un momento di vero relax"]],
  ["Viso", "Cura e rigenerazione della pelle", "rigenerazione", "Un percorso pensato per accompagnare nel tempo la pelle che appare spenta o stressata.", ["Incarnato dall'aspetto più luminoso", "Grana dall'aspetto più uniforme", "Consigli per la cura a casa"]],
  ["Corpo", "Trattamenti corpo", "corpo", "Rituali per la cura della pelle del corpo, tra esfoliazione, nutrimento e massaggio.", ["Pelle più morbida al tatto", "Sensazione di leggerezza", "Benessere e distensione"]],
  ["Corpo", "Percorsi benessere e silhouette", "silhouette", "Appuntamenti programmati per prendersi cura della silhouette, da affiancare a uno stile di vita equilibrato.", ["Percorso personalizzato", "Pelle dall'aspetto più tonico", "Momenti regolari dedicati a te"]],
  ["Mani e piedi", "Manicure", "manicure", "Cura di unghie e cuticole, con finitura naturale o colorata.", ["Mani ordinate", "Unghie curate", "Scelta della finitura"]],
  ["Mani e piedi", "Pedicure", "pedicure", "Cura estetica dei piedi e delle unghie, per sentirsi a proprio agio in ogni stagione.", ["Piedi morbidi e curati", "Sensazione di sollievo", "Finitura a scelta"]],
  ["Mani e piedi", "Rituali mani e piedi", "rituali", "Trattamenti estetici dedicati, con esfoliazione e nutrimento, anche abbinati a manicure o pedicure.", ["Pelle nutrita", "Morbidezza al tatto", "Una pausa piacevole"]],
  ["Ciglia e sopracciglia", "Laminazione ciglia", "laminazione-ciglia", "Disciplina e solleva le ciglia naturali, senza aggiungere extension.", ["Sguardo più aperto", "Effetto naturale", "Meno bisogno del piegaciglia"]],
  ["Ciglia e sopracciglia", "Laminazione sopracciglia", "laminazione-sopracciglia", "Orienta e fissa le sopracciglia per una forma più ordinata.", ["Forma definita", "Aspetto più pieno e uniforme", "Routine di trucco più veloce"]],
  ["Ciglia e sopracciglia", "Extension ciglia, metodo coreano", "extension", "Applicazione di extension con metodo coreano, studiata sulla forma del tuo occhio.", ["Sguardo intenso", "Lunghezza e curvatura su misura", "Effetto concordato insieme"]],
  ["Dermopigmentazione", "Dermopigmentazione", "dermopigmentazione", "Pigmentazione estetica per definire i tratti. Forma e colore si studiano insieme in consulenza, con informativa e controindicazioni.", ["Tratti più definiti", "Risultato studiato sul tuo viso", "Meno tempo per il trucco quotidiano"]]
];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => k === "class" ? node.className = v : node.setAttribute(k, v));
  node.append(...children);
  return node;
}

/* Foto: se il file esiste lo mostra, altrimenti resta il riquadro decorativo */
function foto(box, src, alt) {
  box.classList.add("ph");
  box.textContent = "";
  box.dataset.label = alt;
  box.classList.remove("loaded");
  if (!src) return;
  const img = new Image();
  img.alt = alt;
  img.decoding = "async";
  img.onload = () => box.classList.add("loaded");
  img.onerror = () => img.remove();
  img.src = src;
  box.append(img);
}

/* WhatsApp */
function toast(msg) {
  const t = $("#toast");
  // se è aperta una finestra, il messaggio va mostrato al suo interno
  (document.querySelector("dialog[open]") || document.body).append(t);
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 4500);
}
function apriWhatsApp(messaggio) {
  const numero = DATI.whatsapp.replace(/\D/g, "");
  if (!numero) return toast("Numero WhatsApp non ancora inserito: aggiungilo nel file dati.js");
  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(messaggio)}`, "_blank", "noopener");
}
$$("[data-wa]").forEach(a => {
  a.href = "#";
  a.addEventListener("click", e => { e.preventDefault(); apriWhatsApp(a.dataset.wa); });
});

$$("[data-foto]").forEach(f => foto(f, DATI.foto[f.dataset.foto], f.dataset.alt));

/* Menu mobile */
const burger = $("#burger"), menu = $("#menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
  document.body.classList.toggle("locked", open);
}
burger.onclick = () => setMenu(!menu.classList.contains("open"));
menu.addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
addEventListener("resize", () => { if (innerWidth > 1100) setMenu(false); });
addEventListener("scroll", () => $("#header").classList.toggle("scrolled", scrollY > 30), { passive: true });

/* Trattamenti */
const categorie = ["Tutti", ...new Set(TRATTAMENTI.map(t => t[0]))];
function schede(filtro) {
  const box = $("#cards");
  box.textContent = "";
  TRATTAMENTI.filter(t => filtro === "Tutti" || t[0] === filtro).forEach((t, i) => {
    const [cat, nome, file] = t;
    const fig = el("figure");
    foto(fig, `foto/${file}.jpg`, nome);
    const card = el("button", { class: "card", type: "button", style: `--i:${i}` },
      fig, el("span", { class: "card-cat" }, cat), el("span", { class: "card-title" }, nome), el("span", { class: "card-more" }, "Scopri"));
    card.onclick = () => apriScheda(t);
    box.append(card);
  });
}
categorie.forEach((c, i) => {
  const b = el("button", { type: "button", "aria-pressed": i === 0 }, c);
  b.onclick = () => {
    $$("#tabs button").forEach(x => x.setAttribute("aria-pressed", x === b));
    schede(c);
  };
  $("#tabs").append(b);
});
schede("Tutti");

const sheet = $("#sheet");
function apriScheda([cat, nome, file, testo, benefici]) {
  foto($("#sheet-img"), `foto/${file}.jpg`, nome);
  $("#sheet-cat").textContent = cat;
  $("#sheet-title").textContent = nome;
  $("#sheet-text").textContent = testo;
  $("#sheet-list").replaceChildren(...benefici.map(b => el("li", {}, b)));
  $("#sheet-btn").href = "#";
  $("#sheet-btn").onclick = e => { e.preventDefault(); apriWhatsApp(`Ciao! Vorrei informazioni o prenotare: ${nome}.`); };
  sheet.showModal();
}
$$("dialog").forEach(d => {
  d.querySelector(".close").onclick = () => d.close();
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
});

/* Guida alla scelta */
const DOMANDE = [
  ["Laser", "Liberarmi dai peli superflui"],
  ["Viso", "Prendermi cura della pelle del viso"],
  ["Corpo", "Dedicarmi al corpo e alla silhouette"],
  ["Mani e piedi", "Avere mani e piedi in ordine"],
  ["Ciglia e sopracciglia", "Valorizzare lo sguardo"],
  ["Dermopigmentazione", "Definire i tratti in modo duraturo"]
];
function quiz(scelta) {
  const box = $("#quiz");
  box.textContent = "";
  if (!scelta) {
    box.append(el("p", { class: "question" }, "Cosa desideri di più in questo momento?"));
    const opts = el("div", { class: "options" });
    DOMANDE.forEach(([cat, testo]) => {
      const b = el("button", { type: "button" }, testo);
      b.onclick = () => quiz(cat);
      opts.append(b);
    });
    box.append(opts);
    return;
  }
  box.append(el("p", { class: "question" }, `Ti consigliamo di iniziare da: ${scelta}`));
  const opts = el("div", { class: "options" });
  TRATTAMENTI.filter(t => t[0] === scelta).forEach(t => {
    const b = el("button", { type: "button" }, t[1]);
    b.onclick = () => apriScheda(t);
    opts.append(b);
  });
  const back = el("button", { type: "button", class: "link" }, "Ricomincia");
  back.onclick = () => quiz();
  box.append(opts, el("p", { class: "note" }, "È un orientamento: la scelta si conferma in consulenza."), back);
}
quiz();

/* Galleria */
const lightbox = $("#lightbox");
let attuale = 0;
function mostra(i) {
  attuale = (i + DATI.galleria.length) % DATI.galleria.length;
  foto($("#lb-img"), DATI.galleria[attuale], `Foto ${attuale + 1} di ${DATI.galleria.length}`);
}
DATI.galleria.forEach((src, i) => {
  const fig = el("figure");
  foto(fig, src, `Foto ${i + 1}`);
  const b = el("button", { type: "button", "aria-label": `Ingrandisci la foto ${i + 1}` }, fig);
  b.onclick = () => { mostra(i); lightbox.showModal(); };
  $("#gallery").append(b);
});
lightbox.querySelector(".prev").onclick = () => mostra(attuale - 1);
lightbox.querySelector(".next").onclick = () => mostra(attuale + 1);
lightbox.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") mostra(attuale - 1);
  if (e.key === "ArrowRight") mostra(attuale + 1);
});

/* Recensioni e prodotti */
if (DATI.recensioni.length) {
  DATI.recensioni.forEach(r => $("#reviews").append(el("figure", { class: "review" }, el("blockquote", {}, r.testo), el("figcaption", {}, r.nome))));
} else {
  const a = el("a", { class: "link", href: "#" }, "Lasciaci la tua opinione");
  a.onclick = e => { e.preventDefault(); apriWhatsApp("Ciao! Vorrei lasciare la mia recensione su Elo Beauty House:"); };
  $("#reviews").append(el("div", { class: "review empty" }, el("p", {}, "Sei stata da noi? Raccontaci la tua esperienza."), a));
}
if (DATI.prodotti.length) {
  $("#prodotti").hidden = false;
  DATI.prodotti.forEach(p => $("#products").append(el("article", {}, el("h3", {}, p.nome), el("p", {}, p.descrizione))));
}

/* Spose e buoni regalo */
$("#btn-sposa").href = "#";
$("#btn-sposa").onclick = e => {
  e.preventDefault();
  const d = $("#data-nozze").value;
  apriWhatsApp("Ciao! Vorrei una consulenza beauty sposa." + (d ? ` Il matrimonio è il ${d.split("-").reverse().join("/")}.` : ""));
};
$("#gift-form").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  apriWhatsApp(`Ciao! Vorrei un buono regalo per ${f.get("per")}, da parte di ${f.get("da")}. Idea: ${f.get("idea")}.`);
};

/* Footer: mostra solo i dati compilati */
function riga(lista, testo, href) {
  const li = el("li");
  if (href) {
    const a = el("a", { href }, testo);
    if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    li.append(a);
  } else li.textContent = testo;
  $(lista).append(li);
}
if (DATI.indirizzo) riga("#contacts", DATI.indirizzo, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DATI.indirizzo)}`);
if (DATI.telefono) riga("#contacts", DATI.telefono, `tel:${DATI.telefono.replace(/[^\d+]/g, "")}`);
if (DATI.email) riga("#contacts", DATI.email, `mailto:${DATI.email}`);
riga("#contacts", "Scrivici su WhatsApp", "#");
$("#contacts li:last-child a").onclick = e => { e.preventDefault(); apriWhatsApp("Ciao! Vorrei qualche informazione."); };
DATI.orari.forEach(([g, o]) => $("#hours").append(el("li", {}, el("span", {}, g), el("span", {}, o))));
if (DATI.instagram) riga("#social", "Instagram", DATI.instagram);
if (DATI.facebook) riga("#social", "Facebook", DATI.facebook);
if (!DATI.instagram && !DATI.facebook) $("#social").parentElement.hidden = true;
if (DATI.partitaIva) $("#vat").textContent = ` · P. IVA ${DATI.partitaIva}`;
$("#year").textContent = new Date().getFullYear();

/* Animazioni allo scorrimento */
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("anim");
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach(n => io.observe(n));
}
