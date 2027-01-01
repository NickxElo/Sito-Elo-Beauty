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
    shortDesc: 'Un percorso a sedute per ridurre progressivamente i peli superflui.',
    fullDesc: 'Si parte da una consulenza per valutare pelle, pelo e controindicazioni. Le sedute sono programmate in base alle zone scelte, per ridurre progressivamente la ricrescita.',
    benefits: ['Consulenza prima di iniziare', 'Riduzione progressiva della ricrescita', 'Programma in base alle zone', 'Meno ricorso a ceretta e rasoio'],
    duration: 'Variabile in base al trattamento',
    foto: 'foto/laser.jpg',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'trattamenti-viso',
    category: 'VISO',
    title: 'Trattamenti Viso',
    shortDesc: 'Detersione, idratazione e rituali su misura per la tua pelle.',
    fullDesc: 'Trattamenti personalizzati e percorsi per la pelle che appare spenta o stressata: detersione delicata, esfoliazione, nutrimento e massaggio, scelti dopo aver osservato le esigenze della pelle.',
    benefits: ['Scelta in base al tipo di pelle', 'Pelle idratata e dall’aspetto luminoso', 'Consigli per la cura a casa', 'Un momento di relax'],
    duration: 'Variabile in base al trattamento',
    foto: 'foto/viso.jpg',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'trattamenti-corpo',
    category: 'CORPO',
    title: 'Trattamenti Corpo',
    shortDesc: 'Rituali di benessere e percorsi per la cura della silhouette.',
    fullDesc: 'Trattamenti per nutrire la pelle e rilassarsi, e percorsi programmati per la cura della silhouette, da affiancare a uno stile di vita equilibrato.',
    benefits: ['Percorso personalizzato', 'Pelle morbida e nutrita', 'Sensazione di leggerezza', 'Momenti dedicati a te'],
    duration: 'Variabile in base al trattamento',
    foto: 'foto/corpo.jpg',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'manicure',
    category: 'MANI E PIEDI',
    title: 'Manicure e Pedicure',
    shortDesc: 'La cura di mani e piedi, con finitura naturale o colorata.',
    fullDesc: 'Manicure e pedicure con cura di unghie, cuticole e pelle, anche con trattamenti nutrienti dedicati.',
    benefits: ['Mani e piedi curati', 'Attenzione all’igiene', 'Pelle morbida', 'Finitura a scelta'],
    duration: 'Variabile in base al trattamento',
    foto: 'foto/mani-piedi.jpg',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'extension-coreano',
    category: 'CIGLIA E SOPRACCIGLIA',
    title: 'Ciglia e Sopracciglia',
    shortDesc: 'Laminazione ed extension ciglia con metodo coreano.',
    fullDesc: 'Laminazione ciglia, laminazione sopracciglia ed extension ciglia con metodo coreano: scegliamo insieme l’effetto più adatto alla forma del tuo viso e dei tuoi occhi.',
    benefits: ['Laminazione ciglia', 'Laminazione sopracciglia', 'Extension con metodo coreano', 'Effetto concordato insieme'],
    duration: 'Variabile in base al trattamento',
    foto: 'foto/ciglia.jpg',
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'dermopigmentazione',
    category: 'DERMOPIGMENTAZIONE',
    title: 'Dermopigmentazione',
    shortDesc: 'Pigmentazione estetica per definire i tratti in modo naturale.',
    fullDesc: 'Forma e colore si studiano insieme durante una consulenza dedicata, con informativa sulle controindicazioni.',
    benefits: ['Consulenza preparatoria', 'Effetto studiato sul viso', 'Tratti più definiti', 'Attenzione all’igiene'],
    duration: 'Variabile in base al trattamento',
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
      { label: 'Ciglia e Sopracciglia', value: 'CIGLIA E SOPRACCIGLIA', icon: 'eye' },
      { label: 'Mani & Piedi', value: 'MANI E PIEDI', icon: 'feather' },
      { label: 'Epilazione Laser', value: 'LASER', icon: 'sparkles' },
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

// Risposte della SECONDA domanda: cambiano in base alla scelta fatta nella prima
const QUIZ_RISPOSTE = {
  'LASER': ['Epilazione viso', 'Epilazione gambe, inguine o ascelle', 'Epilazione schiena, petto o braccia', 'Check-up e consulenza dedicata'],
  'VISO': ['Antiage', 'Idratazione e Luminosità', 'Acne', 'Consulenza e analisi della pelle'],
  'CORPO': ['Relax con un massaggio', 'Peeling e Nutrimento', 'Cellulite e Ritenzione', 'Check-up e consulenza dedicata'],
  'CIGLIA E SOPRACCIGLIA': ['Laminazione ciglia metodo coreano', 'Laminazione sopracciglia metodo coreano', 'Ciglia più lunghe e folte', 'Dermopigmentazione'],
  'MANI E PIEDI': ['Manicure', 'Pedicure', 'Entrambe', 'Nutrire la pelle'],
  'DERMOPIGMENTAZIONE': ['Sopracciglia', 'Labbra', 'Occhi', 'Vorrei un consiglio']
};

// TERZA domanda: testo e risposte per ogni scelta fatta nella prima
const QUIZ_TERZA = {
  'LASER': { domanda: 'Hai già fatto il laser?', risposte: ['È la prima volta', 'L’ho già fatto altrove', 'Vorrei un percorso completo', 'Vorrei prima una consulenza'] },
  'VISO': { domanda: 'Come preferisci iniziare?', risposte: ['Un trattamento singolo', 'Un percorso nel tempo', 'Vorrei prima una consulenza'] },
  'CORPO': { domanda: 'Come preferisci iniziare?', risposte: ['Un trattamento singolo', 'Un percorso nel tempo', 'Vorrei prima una consulenza'] },
  'CIGLIA E SOPRACCIGLIA': { domanda: 'Che effetto preferisci?', risposte: ['Molto naturale', 'Definito', 'Intenso', 'Vorrei un consiglio'] },
  'MANI E PIEDI': { domanda: 'Che stile preferisci?', risposte: ['Semipermanente', 'Refill gel', 'Ricostruzione unghie', 'Vorrei un consiglio'] },
  'DERMOPIGMENTAZIONE': { domanda: 'Hai già un trucco permanente?', risposte: ['No, è la prima volta', 'Sì, vorrei un ritocco', 'Vorrei prima una consulenza'] }
};
  // Terza domanda diversa se nella seconda si sceglie "Pedicure"
const TERZA_PEDICURE = { domanda: 'Di cosa hanno bisogno i tuoi piedi?', risposte: ['Pedicure estetica con semipermanente', 'Pedicure curativa con semipermanente', 'Benessere del piede', 'Vorrei un consiglio'] };
const TERZA_MANICURE = QUIZ_TERZA['MANI E PIEDI'];
Object.defineProperty(QUIZ_TERZA, 'MANI E PIEDI', { get: () => quizAnswers[1] === 'Pedicure' ? TERZA_PEDICURE : TERZA_MANICURE });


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
    const step = quizStep === 1
      ? { question: 'Cosa ti interessa di più?', options: QUIZ_RISPOSTE[quizAnswers[0]].map((r) => ({ label: r, value: r })) }
      : quizStep === 2
      ? { question: QUIZ_TERZA[quizAnswers[0]].domanda, options: QUIZ_TERZA[quizAnswers[0]].risposte.map((r) => ({ label: r, value: r })) }
      : QUIZ_STEPS[quizStep];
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
        // Nella seconda domanda, le risposte che contengono "consulenza" aprono subito WhatsApp
        if (quizStep === 1 && /consulenza/i.test(btn.dataset.val)) {
          const area = TREATMENTS.find((t) => t.category === quizAnswers[0]).title;
          window.open(getWhatsAppLink(`Ciao Elo Beauty House, vorrei un check-up e una consulenza dedicata per: ${area}.`), '_blank');
          return;
        }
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
          <a href="${getWhatsAppLink(`Ciao Elo Beauty House, ho completato la guida sul sito e mi piacerebbe ricevere informazioni su: ${rec.title}.\nMi interessa: ${quizAnswers[1]}.\n${QUIZ_TERZA[quizAnswers[0]].domanda} ${quizAnswers[2]}.`)}" target="_blank" rel="noopener noreferrer"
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
