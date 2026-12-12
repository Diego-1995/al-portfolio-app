import { defineConfig, type Collection } from "tinacms";

// Vercel imposta VERCEL_GIT_COMMIT_REF; in locale si usa "main".
const branch =
  process.env.NEXT_PUBLIC_TINA_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

// Pagine con un solo documento: si possono modificare ma non creare o eliminare.
const singleton = {
  allowedActions: { create: false, delete: false },
} as const;

const iconeServizi = [
  { value: "wrench", label: "Chiave inglese" },
  { value: "cog", label: "Ingranaggio" },
  { value: "bot", label: "Robot" },
];

const iconeOutput = [
  { value: "drafting-compass", label: "Compasso (CAD/DWG)" },
  { value: "file-text", label: "Documento" },
  { value: "cuboid", label: "Cubo 3D" },
  { value: "file-spreadsheet", label: "Foglio di calcolo" },
  { value: "file-type", label: "File di testo" },
  { value: "clipboard-list", label: "Elenco" },
];

const generale: Collection = {
  name: "generale",
  label: "Generale (logo, footer, contatti)",
  path: "content/pagine",
  format: "json",
  match: { include: "generale" },
  ui: singleton,
  fields: [
    { type: "string", name: "titoloSito", label: "Titolo del sito (scheda del browser e Google)", required: true },
    { type: "string", name: "descrizioneSito", label: "Descrizione del sito (Google)", ui: { component: "textarea" } },
    { type: "image", name: "logo", label: "Logo" },
    { type: "string", name: "slogan", label: "Slogan sotto il logo" },
    { type: "string", name: "bottoneTornaHome", label: "Testo bottone \"Torna alla home\"" },
    { type: "string", name: "footerTitolo", label: "Footer: titolo" },
    { type: "string", name: "footerIndirizzo", label: "Footer: indirizzo" },
    { type: "string", name: "email", label: "Email di contatto (footer e bottone Invia)", required: true },
    { type: "string", name: "telefono", label: "Footer: telefono" },
  ],
};

const home: Collection = {
  name: "home",
  label: "Home",
  path: "content/pagine",
  format: "json",
  match: { include: "home" },
  ui: singleton,
  fields: [
    { type: "image", name: "immagine", label: "Immagine principale" },
    { type: "string", name: "bottoneProgetti", label: "Bottone in alto a sinistra" },
    { type: "string", name: "bottoneCosaFacciamo", label: "Bottone \"Cosa facciamo\"" },
    { type: "string", name: "ctaEtichetta", label: "Box consulenza: etichetta" },
    {
      type: "string",
      name: "ctaTesto",
      label: "Box consulenza: testo",
      description: "Vai a capo per spezzare la riga.",
      ui: { component: "textarea" },
    },
  ],
};

const servizi: Collection = {
  name: "servizio",
  label: "Servizi (riquadri laterali)",
  path: "content/servizi",
  format: "json",
  ui: { allowedActions: { create: false, delete: false } },
  fields: [
    { type: "string", name: "titolo", label: "Titolo", isTitle: true, required: true },
    { type: "string", name: "descrizione", label: "Descrizione breve (nel riquadro)", ui: { component: "textarea" } },
    { type: "string", name: "icona", label: "Icona", options: iconeServizi },
    { type: "number", name: "ordine", label: "Ordine (1 = in alto)" },
    { type: "string", name: "dettaglioTitolo", label: "Dettaglio: titolo" },
    {
      type: "string",
      name: "dettaglioParagrafi",
      label: "Dettaglio: paragrafi",
      list: true,
      ui: { component: "textarea" },
    },
    { type: "image", name: "immagineSfondo", label: "Dettaglio: immagine di sfondo" },
    {
      type: "string",
      name: "adattamentoImmagine",
      label: "Dettaglio: adattamento immagine",
      options: [
        { value: "riempi", label: "Riempi tutto lo spazio (può tagliare i bordi)" },
        { value: "contieni", label: "Mostra intera" },
      ],
    },
  ],
};

const cosaFacciamo: Collection = {
  name: "cosaFacciamo",
  label: "Pagina \"Cosa facciamo\"",
  path: "content/pagine",
  format: "json",
  match: { include: "cosa-facciamo" },
  ui: singleton,
  fields: [
    { type: "image", name: "immagineSfondo", label: "Immagine di sfondo" },
    { type: "string", name: "etichetta", label: "Etichetta sopra il titolo" },
    { type: "string", name: "titolo", label: "Titolo" },
    {
      type: "string",
      name: "intro",
      label: "Introduzione",
      description: "Racchiudi tra **due asterischi** il testo da evidenziare in verde.",
      ui: { component: "textarea" },
    },
    { type: "string", name: "sottotitolo", label: "Testo sotto l'introduzione", ui: { component: "textarea" } },
    { type: "string", name: "outputTitolo", label: "Box file: titolo" },
    {
      type: "object",
      name: "output",
      label: "Box file: formati",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.etichetta }) },
      fields: [
        { type: "string", name: "etichetta", label: "Etichetta" },
        { type: "string", name: "colore", label: "Colore", ui: { component: "color" } },
        { type: "string", name: "icona", label: "Icona", options: iconeOutput },
      ],
    },
    {
      type: "object",
      name: "fasi",
      label: "Fasi del workflow",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.titolo }) },
      fields: [
        { type: "string", name: "titolo", label: "Titolo" },
        { type: "string", name: "descrizione", label: "Descrizione", ui: { component: "textarea" } },
      ],
    },
  ],
};

const descriviIdea: Collection = {
  name: "descriviIdea",
  label: "Pagina \"Descrivi la tua idea\"",
  path: "content/pagine",
  format: "json",
  match: { include: "descrivi-idea" },
  ui: singleton,
  fields: [
    { type: "string", name: "etichetta", label: "Etichetta sopra il titolo" },
    { type: "string", name: "titolo", label: "Titolo" },
    { type: "string", name: "intro", label: "Testo introduttivo", ui: { component: "textarea" } },
    { type: "string", name: "bottone", label: "Testo del bottone" },
    { type: "string", name: "oggettoEmail", label: "Oggetto della mail precompilato" },
  ],
};

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
    accept: ["image/*"],
  },
  schema: {
    collections: [home, servizi, cosaFacciamo, descriviIdea, generale],
  },
});
