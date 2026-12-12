// Contenuti del sito, modificabili da TinaCMS (/admin).
// Ogni modifica salvata in Tina diventa un commit e Vercel ripubblica il sito.
import { createElement } from "react";
import {
  Bot,
  ClipboardList,
  Cog,
  Cuboid,
  DraftingCompass,
  FileSpreadsheet,
  FileText,
  FileType,
  Wrench,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

import generaleJson from "../../content/pagine/generale.json";
import homeJson from "../../content/pagine/home.json";
import cosaFacciamoJson from "../../content/pagine/cosa-facciamo.json";
import descriviIdeaJson from "../../content/pagine/descrivi-idea.json";
import attrezzatureJson from "../../content/servizi/attrezzature-jigs.json";
import impiantiJson from "../../content/servizi/impianti-speciali.json";
import isoleJson from "../../content/servizi/isole-robotizzate.json";

export type Generale = {
  titoloSito: string;
  descrizioneSito?: string;
  logo?: string;
  slogan?: string;
  bottoneTornaHome?: string;
  footerTitolo?: string;
  footerIndirizzo?: string;
  email: string;
  telefono?: string;
};

export type Home = {
  immagine?: string;
  bottoneProgetti?: string;
  bottoneCosaFacciamo?: string;
  ctaEtichetta?: string;
  ctaTesto?: string;
};

export type Servizio = {
  id: string;
  ordine?: number;
  titolo: string;
  descrizione?: string;
  icona?: string;
  dettaglioTitolo?: string;
  dettaglioParagrafi?: string[];
  immagineSfondo?: string;
  adattamentoImmagine?: "riempi" | "contieni" | string;
};

export type CosaFacciamo = {
  immagineSfondo?: string;
  etichetta?: string;
  titolo?: string;
  intro?: string;
  sottotitolo?: string;
  outputTitolo?: string;
  output?: { etichetta?: string; colore?: string; icona?: string }[];
  fasi?: { titolo?: string; descrizione?: string }[];
};

export type DescriviIdea = {
  etichetta?: string;
  titolo?: string;
  intro?: string;
  bottone?: string;
  oggettoEmail?: string;
};

export const generale: Generale = generaleJson;
export const home: Home = homeJson;
export const cosaFacciamo: CosaFacciamo = cosaFacciamoJson;
export const descriviIdea: DescriviIdea = descriviIdeaJson;

// I servizi non si possono creare o eliminare da Tina (il layout prevede 3 riquadri),
// quindi l'elenco dei file è fisso.
export const servizi: Servizio[] = [
  { id: "attrezzature-jigs", ...attrezzatureJson },
  { id: "impianti-speciali", ...impiantiJson },
  { id: "isole-robotizzate", ...isoleJson },
].sort((a, b) => (a.ordine ?? 0) - (b.ordine ?? 0));

const icone: Record<string, LucideIcon> = {
  wrench: Wrench,
  cog: Cog,
  bot: Bot,
  "drafting-compass": DraftingCompass,
  "file-text": FileText,
  cuboid: Cuboid,
  "file-spreadsheet": FileSpreadsheet,
  "file-type": FileType,
  "clipboard-list": ClipboardList,
};

// Icona scelta in Tina tramite il suo nome (es. "wrench").
export function Icona({ nome, ...props }: { nome?: string } & LucideProps) {
  return createElement((nome && icone[nome]) || FileText, props);
}

export function mailtoHref(oggetto?: string) {
  const query = oggetto ? `?subject=${encodeURIComponent(oggetto)}` : "";
  return `mailto:${generale.email}${query}`;
}
