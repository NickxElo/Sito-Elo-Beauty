/* Contatti, foto e recensioni si modificano in dati.js. I testi dei trattamenti sono qui sotto. */
const CONFIG = {
  whatsappNumber: DATI.whatsapp.replace(/\D/g, ''),
  instagramUrl: DATI.instagram
};

// Se la foto non esiste usa quella di riserva; se manca anche quella resta il riquadro beige
function fotoMancante(img) {
  const riserva = img.dataset.fallback;
  if (riserva && img.getAttribute('src') !== riserva) img.src = riserva;
  else img.style.visibility = 'hidden';
}
function impostaFoto(img, src, riserva) {
  img.style.visibility = '';
  img.dataset.fallback = riserva || '';
  img.onerror = () => fotoMancante(img);
  img.src = src || riserva;
}
document.querySelectorAll('img[data-foto]').forEach((img) =>
  impostaFoto(img, DATI.foto[img.dataset.foto], img.dataset.fallback));
// Senza le icone il sito deve funzionare lo stesso
if (!window.lucide) window.lucide = { createIcons() {} };

const getWhatsAppLink = (message) =>
  `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

const TREATMENT_CATEGORIES = [
  'TUTTI', 'LASER', 'VISO', 'CORPO', 'MANI E PIEDI', 'CIGLIA E SOPRACCIGLIA', 'DERMOPIGMENTAZIONE'
];

const TREATMENTS = [
  {
    id: 'epilazione-laser',
    category: 'LASER',
    title: 'Epilazione Laser',
    shortDesc: 'Un percorso mirato per una pelle liscia, morbida e libera dai peli superflui nel massimo rispetto cutaneo.',
    fullDesc: 'Il nostro percorso di epilazione laser è studiato a partire da una consulenza iniziale approfondita per valutare il fototipo, la densità del pelo e le caratteristiche della pelle. L’obiettivo è accompagnarti con sedute calibrate e confortevoli verso una progressiva e duratura riduzione della ricrescita.',
    benefits: ['Consulenza personalizzata pre-trattamento', 'Approccio progressivo e delicato sulla pelle', 'Riduzione graduale dei peli incarniti e delle irritazioni', 'Comfort elevato durante ogni seduta'],
    duration: 'Variabile in base alla zona',
    foto: 'foto/laser.jpg',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'trattamenti-viso',
    category: 'VISO',
    title: 'Trattamenti Viso Personalizzati',
    shortDesc: 'Rituali su misura dedicati alla luminosità, all’idratazione profonda e all’equilibrio del viso.',
    fullDesc: 'Ogni pelle ha esigenze uniche che cambiano con le stagioni e lo stile di vita. Presso Elo Beauty House iniziamo sempre con un’analisi attenta per comporre un rituale viso mirato: detersione delicata, attivi selezionati e manualità avvolgenti per restituire freschezza e armonia al volto.',
    benefits: ['Protocollo su misura in base al tipo di pelle', 'Pelle visibilmente più idratata e distesa', 'Riequilibrio della barriera cutanea', 'Esperienza rilassante e rigenerante'],
    duration: '60 – 75 min',
    foto: 'foto/viso.jpg',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'rigenerazione-pelle',
    category: 'VISO',
    title: 'Cura e Rigenerazione della Pelle',
    shortDesc: 'Percorsi mirati a stimolare il naturale rinnovamento cutaneo e migliorare grana e tono.',
    fullDesc: 'Un percorso dedicato a chi desidera lavorare con costanza sulla qualità della pelle. Attraverso combinazioni equilibrate di esfoliazione dolce, nutrimento e tecniche stimolanti, supportiamo i naturali processi di rinnovamento cutaneo per un incarnato più uniforme e vitale.',
    benefits: ['Texture cutanea più affinata e uniforme', 'Supporto ai naturali processi di rigenerazione', 'Aspetto riposato e luminoso', 'Consigli mirati per la skincare quotidiana'],
    duration: '60 min',
    foto: 'foto/rigenerazione.jpg',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'trattamenti-corpo',
    category: 'CORPO',
    title: 'Trattamenti Corpo Benessere',
    shortDesc: 'Rituali avvolgenti per alleggerire le tensioni, nutrire i tessuti e ritrovare armonia.',
    fullDesc: 'Uno spazio di ascolto e cura dedicato interamente al corpo. I nostri trattamenti combinano manualità specifiche e formulazioni selezionate per favorire il benessere generale, migliorare l’elasticità cutanea e regalarti un momento di autentica pausa dalla routine.',
    benefits: ['Sensazione immediata di leggerezza e distensione', 'Pelle più elastica, nutrita e setosa', 'Attenzione mirata alle zone di maggiore tensione', 'Ambiente calmo e riservato'],
    duration: '60 – 90 min',
    foto: 'foto/corpo.jpg',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'percorsi-silhouette',
    category: 'CORPO',
    title: 'Percorsi Cura della Silhouette',
    shortDesc: 'Programmi personalizzati dedicati a drenaggio, tonicità e rimodellamento armonioso.',
    fullDesc: 'Costruiamo insieme percorsi graduali e realistici, rispettando i ritmi fisiologici del corpo. Attraverso sedute mirate a favorire il microcircolo e il drenaggio dei liquidi, lavoriamo con costanza su tonicità cutanea e armonia della silhouette.',
    benefits: ['Piano personalizzato con monitoraggio progressivo', 'Supporto al drenaggio e alla leggerezza delle gambe', 'Miglioramento della compattezza cutanea', 'Approccio naturale e consapevole'],
    duration: '50 – 75 min',
    foto: 'foto/silhouette.jpg',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'manicure',
    category: 'MANI E PIEDI',
    title: 'Manicure Estetica e Cura delle Mani',
    shortDesc: 'Cura meticolosa di unghie e cuticole per mani sempre ordinate, naturali ed eleganti.',
    fullDesc: 'La bellezza delle mani nasce dalla salute dell’unghia naturale. Offriamo manicure eseguite con estrema precisione, attenzione all’igiene e alla pulizia delle cuticole, con finiture eleganti e durature pensate per valorizzare la forma della mano.',
    benefits: ['Precisione e massima attenzione all’igiene', 'Cura e idratazione profonda di mani e cuticole', 'Finiture raffinate, pulite e naturali', 'Ampia scelta di tonalità neutre e di stagione'],
    duration: '45 – 60 min',
    foto: 'foto/manicure.jpg',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'pedicure',
    category: 'MANI E PIEDI',
    title: 'Pedicure e Trattamenti Dedicati',
    shortDesc: 'Benessere e cura estetica completa per piedi morbidi, leggeri e perfettamente curati.',
    fullDesc: 'Un trattamento essenziale in ogni stagione dell’anno. Ci prendiamo cura dei tuoi piedi con delicatezza e precisione, trattando ispessimenti e cuticole e concludendo con idratazione e stesura impeccabile per un comfort duraturo.',
    benefits: ['Sollievo e morbidezza immediata', 'Cura accurata di pelle e unghie', 'Risultato pulito ed elegante', 'Momento di puro relax'],
    duration: '50 – 60 min',
    foto: 'foto/pedicure.jpg',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'laminazione-ciglia',
    category: 'CIGLIA E SOPRACCIGLIA',
    title: 'Laminazione Ciglia',
    shortDesc: 'Curvatura, nutrimento e definizione per aprire lo sguardo in modo assolutamente naturale.',
    fullDesc: 'La laminazione ciglia è il trattamento ideale per chi desidera uno sguardo più aperto e luminoso senza ricorrere alle extension. Le ciglia naturali vengono delicatamente curvate, nutrite e intensificate per un effetto ordinato e sofisticato.',
    benefits: ['Valorizza esclusivamente le tue ciglia naturali', 'Effetto curvatura e ordine che dura settimane', 'Ideale per una routine mattutina più semplice', 'Risultato leggero, elegante e non artificiale'],
    duration: '60 min',
    foto: 'foto/laminazione-ciglia.jpg',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'laminazione-sopracciglia',
    category: 'CIGLIA E SOPRACCIGLIA',
    title: 'Laminazione Sopracciglia',
    shortDesc: 'Sopracciglia più piene, ordinate e armoniose, studiate sulle proporzioni del tuo viso.',
    fullDesc: 'Attraverso lo studio dell’arcata sopraccigliare, discipliniamo e definiamo i peli per creare un effetto naturalmente folto e simmetrico. Ogni dettaglio viene calibrato per incorniciare lo sguardo con dolcezza e naturalezza.',
    benefits: ['Sopracciglia più disciplinate e dall’aspetto pieno', 'Forma personalizzata sull’armonia del volto', 'Risultato morbido e curato a lungo', 'Minima manutenzione quotidiana'],
    duration: '45 – 60 min',
    foto: 'foto/laminazione-sopracciglia.jpg',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'extension-coreano',
    category: 'CIGLIA E SOPRACCIGLIA',
    title: 'Extension Ciglia – Metodo Coreano',
    shortDesc: 'Leggerezza estrema e precisione sartoriale per uno sguardo raffinato e confortevole.',
    fullDesc: 'Il metodo coreano si distingue per l’attenzione maniacale alla leggerezza, all’igiene dell’applicazione e alla salute della ciglia naturale. Studiamo la curvatura e la lunghezza più adatte a te per un risultato armonioso, soffice e su misura.',
    benefits: ['Sensazione impercettibile e grande comfort', 'Risultato elegante e personalizzato sullo sguardo', 'Massimo rispetto della ciglia naturale', 'Applicazione precisa e accurata'],
    duration: '90 – 120 min',
    foto: 'foto/extension.jpg',
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'dermopigmentazione',
    category: 'DERMOPIGMENTAZIONE',
    title: 'Dermopigmentazione',
    shortDesc: 'Definizione delicata e naturale dei lineamenti per valorizzare la tua bellezza ogni giorno.',
    fullDesc: 'La dermopigmentazione presso Elo Beauty House segue una filosofia di assoluta naturalezza. Preceduta sempre da una consulenza dedicata e da uno studio preparatorio del viso, mira a riequilibrare e definire i tratti con pigmenti scelti in armonia con il tuo incarnato.',
    benefits: ['Consulenza e progetto preparatorio personalizzato', 'Risultato morbido, sfumato e realistico', 'Armonizzazione delicata dei lineamenti', 'Attenzione scrupolosa a igiene e sicurezza'],
    duration: 'Consulenza dedicata',
    foto: 'foto/dermopigmentazione.jpg',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1000&q=80'
  }
];

const GALLERY_IMAGES = DATI.galleria.map((url, i) => ({ url, caption: `Elo Beauty House, foto ${i + 1}` }));

const QUIZ_STEPS = [
  {
    question: 'Qual è l’area su cui desideri concentrarti oggi?',
    options: [
      { label: 'Viso & Pelle', value: 'VISO', icon: 'sun' },
      { label: 'Corpo & Benessere', value: 'CORPO', icon: 'droplets' },
      { label: 'Sguardo (Ciglia e Sopracciglia)', value: 'CIGLIA E SOPRACCIGLIA', icon: 'eye' },
      { label: 'Mani & Piedi', value: 'MANI E PIEDI', icon: 'feather' },
      { label: 'Epilazione Progressiva', value: 'LASER', icon: 'sparkles' },
      { label: 'Definizione dei Lineamenti', value: 'DERMOPIGMENTAZIONE', icon: 'compass' }
    ]
  },
  {
    question: 'Quale sensazione o risultato cerchi principalmente?',
    options: [
      { label: 'Luminosità e idratazione profonda', value: 'luminosità' },
      { label: 'Relax e leggerezza', value: 'relax' },
      { label: 'Ordine ed eleganza naturale', value: 'naturalezza' },
      { label: 'Praticità nella routine quotidiana', value: 'praticità' }
    ]
  },
  {
    question: 'Preferisci un appuntamento singolo o un percorso?',
    options: [
      { label: 'Un trattamento singolo per iniziare', value: 'singolo' },
      { label: 'Un percorso personalizzato nel tempo', value: 'percorso' },
      { label: 'Vorrei prima una consulenza dedicata', value: 'consulenza' }
    ]
  }
];

const SPECIALS_TABS = [
  { id: 'tips', label: 'Beauty Tips' },
  { id: 'prodotti', label: 'Prodotti Consigliati' },
  { id: 'regali', label: 'Buoni Regalo' }
];

// Stato globale
let activeCategory = 'TUTTI';
let quizStep = 0;
let quizAnswers = {};
let quizCompleted = false;
let activeSpecialTab = 'tips';
let currentLightboxIndex = 0;

// Inizializzazione link statici
document.getElementById('current-year').textContent = new Date().getFullYear();
document.getElementById('header-cta').href = getWhatsAppLink('Ciao Elo Beauty House, vorrei ricevere informazioni per prenotare un appuntamento.');
document.getElementById('mobile-wa-btn').href = getWhatsAppLink('Ciao Elo Beauty House, vorrei ricevere informazioni per prenotare un appuntamento.');
document.getElementById('hero-wa-btn').href = getWhatsAppLink('Ciao Elo Beauty House, vorrei prenotare una consulenza o un trattamento.');
document.getElementById('filosofia-wa-btn').href = getWhatsAppLink('Ciao Elo Beauty House, vorrei ricevere maggiori informazioni sul vostro metodo di lavoro e prenotare una consulenza.');
document.getElementById('cta-final-wa').href = getWhatsAppLink('Ciao Elo Beauty House, vorrei prenotare un appuntamento. Quali disponibilità avete?');
document.getElementById('floating-wa').href = getWhatsAppLink('Ciao Elo Beauty House, vorrei ricevere informazioni o prenotare un appuntamento.');
document.getElementById('gallery-ig-link').href = CONFIG.instagramUrl;
document.getElementById('footer-ig-link').href = CONFIG.instagramUrl;

// Recensioni e footer (dati presi da dati.js)
document.getElementById('google-review-link').href = DATI.recensioniGoogle;
DATI.recensioni.forEach((r) => {
  const card = document.createElement('figure');
  card.className = 'p-7 rounded-2xl bg-[#F7F3EE] border border-[#E6DCD1]';
  const testo = document.createElement('blockquote');
  testo.className = 'text-sm italic leading-relaxed';
  testo.textContent = r.testo;
  const nome = document.createElement('figcaption');
  nome.className = 'text-[11px] uppercase tracking-[0.18em] mt-5';
  nome.textContent = r.nome;
  card.append(testo, nome);
  document.getElementById('reviews').append(card);
});
function contatto(id, valore, href) {
  const el = document.getElementById(id);
  if (!valore) { el.closest('li').hidden = true; return; }
  el.textContent = valore;
  el.href = href;
}
contatto('footer-address', DATI.indirizzo, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DATI.indirizzo)}`);
const telefono = DATI.telefono || (CONFIG.whatsappNumber && '+' + CONFIG.whatsappNumber.replace(/^(39)(\d{3})(\d{3})(\d+)$/, '$1 $2 $3 $4'));
contatto('footer-phone', telefono, `tel:${(telefono || '').replace(/[^\d+]/g, '')}`);
contatto('footer-email', DATI.email, `mailto:${DATI.email}`);
document.getElementById('footer-hours').innerHTML = DATI.orari.map(([g, o]) =>
  `<li class="flex justify-between gap-4"><span>${g}</span><span class="text-[#E6DCD1]">${o}</span></li>`).join('');
if (DATI.partitaIva) document.getElementById('footer-vat').textContent = `P. IVA ${DATI.partitaIva}`;

// Header scroll effect
const header = document.getElementById('main-header');
const logo = document.getElementById('header-logo');
const subtitle = document.getElementById('header-subtitle');
const headerCta = document.getElementById('header-cta');
const mobileBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 40;
  if (scrolled) {
    header.classList.add('bg-[#FDFBF9]/95', 'backdrop-blur-md', 'shadow-[0_2px_20px_rgba(59,42,34,0.06)]', 'py-3.5');
    header.classList.remove('bg-transparent', 'py-5');
    logo.classList.replace('text-[#FDFBF9]', 'text-[#3B2A22]');
    subtitle.classList.replace('text-[#E6DCD1]', 'text-[#9E8E81]');
    headerCta.classList.remove('bg-[#FDFBF9]', 'text-[#3B2A22]', 'hover:bg-[#E6DCD1]');
    headerCta.classList.add('bg-[#3B2A22]', 'text-[#FDFBF9]', 'hover:bg-[#523c31]');
    mobileBtn.classList.replace('text-[#FDFBF9]', 'text-[#3B2A22]');
    navLinks.forEach((l) => l.classList.replace('text-[#FDFBF9]', 'text-[#3B2A22]'));
  } else {
    header.classList.remove('bg-[#FDFBF9]/95', 'backdrop-blur-md', 'shadow-[0_2px_20px_rgba(59,42,34,0.06)]', 'py-3.5');
    header.classList.add('bg-transparent', 'py-5');
    logo.classList.replace('text-[#3B2A22]', 'text-[#FDFBF9]');
    subtitle.classList.replace('text-[#9E8E81]', 'text-[#E6DCD1]');
    headerCta.classList.add('bg-[#FDFBF9]', 'text-[#3B2A22]', 'hover:bg-[#E6DCD1]');
    headerCta.classList.remove('bg-[#3B2A22]', 'text-[#FDFBF9]', 'hover:bg-[#523c31]');
    mobileBtn.classList.replace('text-[#3B2A22]', 'text-[#FDFBF9]');
    navLinks.forEach((l) => l.classList.replace('text-[#3B2A22]', 'text-[#FDFBF9]'));
  }
});

// Menu mobile
const mobileMenu = document.getElementById('mobile-menu');
mobileBtn.addEventListener('click', () => mobileMenu.classList.remove('hidden'));
document.getElementById('mobile-menu-close').addEventListener('click', () => mobileMenu.classList.add('hidden'));
document.getElementById('mobile-menu-overlay').addEventListener('click', () => mobileMenu.classList.add('hidden'));
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Render Category Tabs & Treatments
function renderTreatments() {
  const tabsEl = document.getElementById('category-tabs');
  tabsEl.innerHTML = TREATMENT_CATEGORIES.map((cat) => {
    const active = activeCategory === cat;
    return `<button data-cat="${cat}" class="whitespace-nowrap px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.18em] transition-all duration-300 border ${
      active
        ? 'bg-[#3B2A22] text-[#FDFBF9] border-[#3B2A22]'
        : 'bg-[#FDFBF9] text-[#3B2A22] border-[#E6DCD1] hover:border-[#9E8E81]'
    }">${cat}</button>`;
  }).join('');

  tabsEl.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      renderTreatments();
    });
  });

  const list = activeCategory === 'TUTTI' ? TREATMENTS : TREATMENTS.filter((t) => t.category === activeCategory);
  const gridEl = document.getElementById('treatments-grid');
  gridEl.innerHTML = list.map((item) => `
    <article data-id="${item.id}" class="treatment-card group cursor-pointer bg-[#FDFBF9] rounded-2xl overflow-hidden border border-[#E6DCD1]/80 hover:shadow-[0_16px_40px_rgba(59,42,34,0.08)] transition-all duration-500 flex flex-col">
      <div class="aspect-[4/3] overflow-hidden bg-[#E6DCD1] relative">
        <img src="${item.foto}" data-fallback="${item.image}" onerror="fotoMancante(this)" loading="lazy" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FDFBF9]/90 backdrop-blur-sm text-[10px] uppercase tracking-[0.18em] text-[#3B2A22]">${item.category}</span>
      </div>
      <div class="p-6 sm:p-7 flex flex-col flex-1">
        <h3 class="font-serif-elo text-2xl sm:text-[26px] text-[#3B2A22] mb-2.5 group-hover:text-[#9E8E81] transition-colors">${item.title}</h3>
        <p class="text-sm text-[#3B2A22]/75 font-light leading-relaxed mb-6 flex-1">${item.shortDesc}</p>
        <div class="flex items-center justify-between pt-4 border-t border-[#E6DCD1]/70">
          <span class="text-[11px] uppercase tracking-[0.18em] text-[#9E8E81]">Scopri il trattamento</span>
          <span class="w-8 h-8 rounded-full bg-[#F7F3EE] group-hover:bg-[#3B2A22] group-hover:text-[#FDFBF9] flex items-center justify-center transition-colors">
            <i data-lucide="chevron-right" class="w-4 h-4"></i>
          </span>
        </div>
      </div>
    </article>
  `).join('');

  gridEl.querySelectorAll('.treatment-card').forEach((card) => {
    card.addEventListener('click', () => openTreatmentModal(card.dataset.id));
  });

  lucide.createIcons();
}

// Treatment Modal
const modal = document.getElementById('treatment-modal');
function openTreatmentModal(id) {
  const t = TREATMENTS.find((x) => x.id === id);
  if (!t) return;
  impostaFoto(document.getElementById('modal-img'), t.foto, t.image);
  document.getElementById('modal-img').alt = t.title;
  document.getElementById('modal-category').textContent = t.category;
  document.getElementById('modal-title').textContent = t.title;
  document.getElementById('modal-duration').textContent = t.duration;
  document.getElementById('modal-desc').textContent = t.fullDesc;
  document.getElementById('modal-benefits').innerHTML = t.benefits.map((b) => `
    <li class="flex items-start gap-2.5 text-sm text-[#3B2A22]/85">
      <i data-lucide="check" class="w-4 h-4 text-[#9E8E81] shrink-0 mt-0.5"></i>
      <span>${b}</span>
    </li>
  `).join('');
  document.getElementById('modal-wa-btn').href = getWhatsAppLink(`Ciao Elo Beauty House, vorrei ricevere informazioni o prenotare il trattamento: ${t.title}.`);
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  lucide.createIcons();
}
function closeTreatmentModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}
document.getElementById('modal-close').addEventListener('click', closeTreatmentModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeTreatmentModal(); });

// Quiz
function renderQuiz() {
  const container = document.getElementById('quiz-container');
  if (!quizCompleted) {
    const step = QUIZ_STEPS[quizStep];
    const pct = Math.round(((quizStep + 1) / QUIZ_STEPS.length) * 100);
    container.innerHTML = `
      <div>
        <div class="flex items-center justify-between text-xs text-[#9E8E81] mb-3">
          <span>Domanda ${quizStep + 1} di ${QUIZ_STEPS.length}</span>
          <span>${pct}%</span>
        </div>
        <div class="w-full h-1.5 bg-[#E6DCD1] rounded-full overflow-hidden mb-8">
          <div class="h-full bg-[#3B2A22] transition-all duration-500" style="width: ${pct}%"></div>
        </div>
        <h3 class="font-serif-elo text-2xl sm:text-3xl text-[#3B2A22] mb-6 text-center">${step.question}</h3>
        <div class="grid sm:grid-cols-2 gap-3.5">
          ${step.options.map((opt) => `
            <button data-val="${opt.value}" class="quiz-opt flex items-center gap-3.5 p-4 rounded-xl border border-[#E6DCD1] bg-[#F7F3EE]/60 hover:bg-[#3B2A22] hover:text-[#FDFBF9] hover:border-[#3B2A22] text-left transition-all duration-300 group">
              ${opt.icon ? `<i data-lucide="${opt.icon}" class="w-5 h-5 text-[#9E8E81] group-hover:text-[#E6DCD1] shrink-0"></i>` : ''}
              <span class="text-sm font-medium">${opt.label}</span>
            </button>
          `).join('')}
        </div>
        ${quizStep > 0 ? `<button id="quiz-prev" class="mt-6 text-xs uppercase tracking-[0.18em] text-[#9E8E81] hover:text-[#3B2A22] inline-flex items-center gap-1"><i data-lucide="chevron-left" class="w-4 h-4"></i> Domanda precedente</button>` : ''}
      </div>
    `;
    container.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        quizAnswers[quizStep] = btn.dataset.val;
        if (quizStep < QUIZ_STEPS.length - 1) quizStep++;
        else quizCompleted = true;
        renderQuiz();
      });
    });
    const prevBtn = document.getElementById('quiz-prev');
    if (prevBtn) prevBtn.addEventListener('click', () => { quizStep--; renderQuiz(); });
  } else {
    const rec = TREATMENTS.find((t) => t.category === quizAnswers[0]) || TREATMENTS[0];
    container.innerHTML = `
      <div class="text-center animate-fade-up">
        <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E6DCD1]/60 text-[11px] uppercase tracking-[0.18em] text-[#3B2A22] mb-4">
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Il nostro consiglio per te
        </span>
        <h3 class="font-serif-elo text-3xl sm:text-4xl text-[#3B2A22] mb-3">${rec.title}</h3>
        <p class="text-sm sm:text-base text-[#3B2A22]/80 max-w-xl mx-auto mb-8 font-light">${rec.shortDesc}</p>
        <div class="flex flex-col sm:flex-row justify-center gap-3.5">
          <a href="${getWhatsAppLink(`Ciao Elo Beauty House, ho completato la guida sul sito e mi piacerebbe ricevere informazioni su: ${rec.title}.`)}" target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#3B2A22] text-[#FDFBF9] hover:bg-[#523c31] text-xs uppercase tracking-[0.18em] transition-colors">
            <i data-lucide="message-circle" class="w-4 h-4"></i> Prenota consulenza su WhatsApp
          </a>
          <button id="quiz-open-card" class="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#3B2A22] text-[#3B2A22] hover:bg-[#F7F3EE] text-xs uppercase tracking-[0.18em] transition-colors">
            Vedi scheda trattamento
          </button>
        </div>
        <button id="quiz-reset" class="mt-6 text-xs uppercase tracking-[0.18em] text-[#9E8E81] hover:text-[#3B2A22] underline underline-offset-4">Ricomincia la guida</button>
      </div>
    `;
    document.getElementById('quiz-open-card').addEventListener('click', () => openTreatmentModal(rec.id));
    document.getElementById('quiz-reset').addEventListener('click', () => {
      quizStep = 0; quizAnswers = {}; quizCompleted = false; renderQuiz();
    });
  }
  lucide.createIcons();
}

// Specials Tabs
function renderSpecials() {
  const tabsEl = document.getElementById('specials-tabs');
  tabsEl.innerHTML = SPECIALS_TABS.map((t) => `
    <button data-tab="${t.id}" class="px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.18em] transition-all border ${
      activeSpecialTab === t.id
        ? 'bg-[#3B2A22] text-[#FDFBF9] border-[#3B2A22]'
        : 'bg-[#F7F3EE] text-[#3B2A22] border-[#E6DCD1] hover:border-[#9E8E81]'
    }">${t.label}</button>
  `).join('');
  tabsEl.querySelectorAll('button').forEach((b) => {
    b.addEventListener('click', () => { activeSpecialTab = b.dataset.tab; renderSpecials(); });
  });

  const contentEl = document.getElementById('specials-content');
  if (activeSpecialTab === 'tips') {
    contentEl.innerHTML = `
      <div class="grid md:grid-cols-3 gap-7">
        <div class="bg-[#FDFBF9] p-7 rounded-2xl border border-[#E6DCD1]/70">
          <span class="font-serif-elo text-3xl text-[#E6DCD1] block mb-3">01</span>
          <h3 class="font-serif-elo text-2xl text-[#3B2A22] mb-2.5">Costanza e delicatezza nella skincare serale</h3>
          <p class="text-sm text-[#3B2A22]/75 font-light leading-relaxed">Una detersione accurata ma rispettosa del film idrolipidico è il primo passo per permettere ai trattamenti professionali di esprimere al meglio il loro potenziale.</p>
        </div>
        <div class="bg-[#FDFBF9] p-7 rounded-2xl border border-[#E6DCD1]/70">
          <span class="font-serif-elo text-3xl text-[#E6DCD1] block mb-3">02</span>
          <h3 class="font-serif-elo text-2xl text-[#3B2A22] mb-2.5">Preparare la pelle prima dell’epilazione laser</h3>
          <p class="text-sm text-[#3B2A22]/75 font-light leading-relaxed">Idratare regolarmente la pelle nei giorni che precedono la seduta e seguire le indicazioni fornite in consulenza aiuta a mantenere il massimo comfort durante il percorso.</p>
        </div>
        <div class="bg-[#FDFBF9] p-7 rounded-2xl border border-[#E6DCD1]/70">
          <span class="font-serif-elo text-3xl text-[#E6DCD1] block mb-3">03</span>
          <h3 class="font-serif-elo text-2xl text-[#3B2A22] mb-2.5">Cura quotidiana di ciglia e sopracciglia</h3>
          <p class="text-sm text-[#3B2A22]/75 font-light leading-relaxed">Spazzolarle delicatamente ogni mattina e applicare prodotti nutrienti consigliati in cabina aiuta a prolungare l’effetto ordinato della laminazione.</p>
        </div>
      </div>`;
  } else if (activeSpecialTab === 'prodotti') {
    contentEl.innerHTML = `
      <div class="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h3 class="font-serif-elo text-3xl sm:text-4xl text-[#3B2A22] mb-4">Prodotti Consigliati in Cabina</h3>
          <p class="text-sm sm:text-base text-[#3B2A22]/80 font-light leading-relaxed mb-6">Per accompagnare e prolungare i benefici dei trattamenti svolti da Elo Beauty House, selezioniamo cosmetici domiciliari scelti in base alla stagione e alle reali necessità della tua pelle.</p>
          <a href="${getWhatsAppLink('Ciao Elo Beauty House, vorrei un consiglio sui prodotti più adatti alla mia routine domiciliare.')}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#3B2A22] text-[#FDFBF9] text-xs uppercase tracking-[0.18em]">
            Chiedi un consiglio in chat <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
          </a>
        </div>
        <div class="aspect-[16/10] rounded-2xl overflow-hidden bg-[#E6DCD1]">
          <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=80" alt="Selezione cosmetica" class="w-full h-full object-cover" />
        </div>
      </div>`;
  } else if (activeSpecialTab === 'regali') {
    contentEl.innerHTML = `
      <div class="grid md:grid-cols-2 gap-10 items-center">
        <div class="aspect-[16/10] rounded-2xl overflow-hidden bg-[#E6DCD1]">
          <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=80" alt="Buoni regalo" class="w-full h-full object-cover" />
        </div>
        <div>
          <i data-lucide="gift" class="w-7 h-7 text-[#9E8E81] mb-4 stroke-[1.5]"></i>
          <h3 class="font-serif-elo text-3xl sm:text-4xl text-[#3B2A22] mb-4">Buoni Regalo Elo</h3>
          <p class="text-sm sm:text-base text-[#3B2A22]/80 font-light leading-relaxed mb-6">Regala un momento di cura autentica. I nostri buoni regalo sono personalizzabili con il trattamento o il percorso che preferisci.</p>
          <form id="gift-form" class="space-y-4 text-sm">
            <label class="block">Per chi è il regalo<input name="per" required class="w-full mt-1 bg-transparent border-b border-[#9E8E81] py-2 focus:outline-none focus:border-[#3B2A22]"></label>
            <label class="block">Da parte di<input name="da" required class="w-full mt-1 bg-transparent border-b border-[#9E8E81] py-2 focus:outline-none focus:border-[#3B2A22]"></label>
            <label class="block">Idea di regalo<select name="idea" class="w-full mt-1 bg-transparent border-b border-[#9E8E81] py-2 focus:outline-none focus:border-[#3B2A22]">
              <option>Un trattamento viso</option><option>Un trattamento corpo</option><option>Manicure e pedicure</option><option>Ciglia e sopracciglia</option><option>Un importo a scelta</option>
            </select></label>
            <button type="submit" class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#3B2A22] text-[#FDFBF9] text-xs uppercase tracking-[0.18em]">Richiedi un buono regalo</button>
          </form>
        </div>
      </div>`;
  }
  const form = document.getElementById('gift-form');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    window.open(getWhatsAppLink(`Ciao Elo Beauty House, vorrei un buono regalo per ${f.get('per')}, da parte di ${f.get('da')}. Idea: ${f.get('idea')}.`), '_blank', 'noopener');
  });
  if (activeSpecialTab === 'prodotti' && DATI.prodotti.length) {
    contentEl.insertAdjacentHTML('beforeend', `<div class="grid sm:grid-cols-3 gap-5 mt-10">${DATI.prodotti.map((p) =>
      `<div class="bg-[#FDFBF9] p-6 rounded-2xl"><h4 class="font-serif-elo text-2xl mb-2">${p.nome}</h4><p class="text-sm">${p.descrizione}</p></div>`).join('')}</div>`);
  }
  lucide.createIcons();
}

// Gallery & Lightbox
const galleryGrid = document.getElementById('gallery-grid');
galleryGrid.innerHTML = GALLERY_IMAGES.map((img, idx) => `
  <button data-idx="${idx}" class="gallery-btn group relative aspect-square rounded-2xl overflow-hidden bg-[#E6DCD1] text-left focus:outline-none">
    <img src="${img.url}" loading="lazy" onerror="fotoMancante(this)" alt="${img.caption}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
    <div class="absolute inset-0 bg-[#3B2A22]/0 group-hover:bg-[#3B2A22]/35 transition-colors duration-300 flex items-end p-4">
      
    </div>
  </button>
`).join('');

const lightbox = document.getElementById('lightbox');
function openLightbox(idx) {
  currentLightboxIndex = idx;
  document.getElementById('lightbox-img').src = GALLERY_IMAGES[idx].url;
  document.getElementById('lightbox-caption').textContent = `${idx + 1} / ${GALLERY_IMAGES.length}`;
  lightbox.classList.remove('hidden');
  lightbox.classList.add('flex');
}
galleryGrid.querySelectorAll('.gallery-btn').forEach((btn) => {
  btn.addEventListener('click', () => openLightbox(Number(btn.dataset.idx)));
});
document.getElementById('lightbox-close').addEventListener('click', () => { lightbox.classList.add('hidden'); lightbox.classList.remove('flex'); });
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) { lightbox.classList.add('hidden'); lightbox.classList.remove('flex'); } });
document.getElementById('lightbox-prev').addEventListener('click', (e) => {
  e.stopPropagation();
  openLightbox((currentLightboxIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
});
document.getElementById('lightbox-next').addEventListener('click', (e) => {
  e.stopPropagation();
  openLightbox((currentLightboxIndex + 1) % GALLERY_IMAGES.length);
});

// Avvio iniziale
renderTreatments();
renderQuiz();
renderSpecials();
lucide.createIcons();
