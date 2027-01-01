/* =====================================================================
   ELO BEAUTY HOUSE - I TUOI DATI
   È l'unico file da modificare per cambiare contatti, foto e recensioni.
   Scrivi solo DENTRO le virgolette "". Non togliere virgole o parentesi.
   ===================================================================== */

const DATI = {
  // Numero WhatsApp con 39 davanti, senza + e senza spazi. Es: "393331234567"
  whatsapp: "3773708660",
  telefono: "",          // come vuoi che si legga. Es: "333 123 4567"
  email: "elobeautyhouse@gmail.com",
  indirizzo: "Via Francesco Cilea 7A, Cervia",         // Es: "Via Roma 1, 00000 Città (XX)"
  instagram: "https://www.instagram.com/elobeautyhouse?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==",         // link completo. Es: "https://www.instagram.com/nomeprofilo"
  facebook: "",
  partitaIva: "02770100390",

  orari: [
    ["Lunedì – Venerdì", "10:00 – 18:00"],
    ["Sabato", "10:00 – 16:00"],
    ["Domenica", "Chiuso"]
  ],

  /* FOTO: carica i file nella cartella "foto" con ESATTAMENTE questi nomi.
     Finché una foto manca, il sito mostra un riquadro decorativo. */
  foto: {
    hero: "fotohero.jpg",
    centro: "fotocentro.jpg",
    centro2: "fotodettaglio.jpg",
    consuelo: "fotoconsuelo.jpg",
    giada: "fotogiada.jpg"
  },

  galleria: [
    "fotogalleria-1.jpg",
    "fotogalleria-2.jpg",
    "fotogalleria-3.jpg",
    "fotogalleria-4.jpg",
    "fotogalleria-5.jpg",
    "fotogalleria-6.jpg"
  ],

  /* RECENSIONI: inserisci solo recensioni vere, con il consenso della cliente.
     Esempio (togli le due barre // per usarlo):
     { testo: "Testo della recensione", nome: "Maria R." },                 */
  recensioni: [
  ],

  /* PRODOTTI CONSIGLIATI: se la lista è vuota la sezione resta nascosta.
     { nome: "Nome prodotto", descrizione: "A cosa serve" },                */
  prodotti: [
  ]
};
