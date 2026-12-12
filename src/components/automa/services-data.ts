import { Bot, Cog, Wrench } from "lucide-react";

import type { AutomaService } from "@/components/automa/types";

export const services: AutomaService[] = [
  {
    id: "attrezzature-jigs",
    title: "Attrezzature e componenti",
    eyebrow: "Precisione produttiva",
    description:
      "Progettazione di attrezzature e componenti speciali",
    dashboardTitle: "Progettazione su misura: dall’idea allo sviluppo.",
    dashboardDescription: [
      "Sviluppiamo particolari meccanici e attrezzature dedicate basandoci sulle specifiche del cliente. Partendo dalle vostre esigenze, trasformiamo ogni idea in una soluzione.",
    ],
    backgroundImage: "/attrezzature-background.png",
    highlights: [
      "Analisi pezzo e ciclo di lavorazione",
      "Sistemi di bloccaggio, controllo e appoggio",
      "Disegni costruttivi pronti per officina e fornitori",
    ],
    stats: ["0.02 mm", "CAD 3D", "Linee lean"],
    icon: Wrench,
  },
  {
    id: "impianti-speciali",
    title: "Impianti speciali",
    eyebrow: "Automazione su misura",
    description:
      "Progettazione di macchinari e sistemi automatici su misura.",
    dashboardTitle: "Impianti speciali su misura per sfide complesse",
    dashboardDescription: [
      "Progettazione e sviluppo di impianti su misura.",
      "Dall’ analisi preliminare trasformiamo le vostre necessità in progetti concreti e completi.",
    ],
    backgroundImage: "/impianti-speciali-background.png",
    highlights: [
      "Concept meccanico e layout impianto",
      "Integrazione sensori, attuatori e sicurezza",
      "Documentazione tecnica per costruzione e manutenzione",
    ],
    stats: ["Layout", "Safety", "FAT/SAT"],
    icon: Cog,
  },
  {
    id: "isole-robotizzate",
    title: "Isole Robotizzate",
    eyebrow: "Robotica industriale",
    description:
      "Progettazione di integrazioni di sistemi robotizzati.",
    dashboardTitle: "Work in progress",
    dashboardDescription: [],
    // dashboardTitle: "Isole e celle robotiche per l'efficienza produttiva",
    // dashboardDescription: [
    //   "Ingegnerizziamo celle robotiche per automatizzare le lavorazioni ripetitive.",
    //   "Dall’ analisi del processo al suo sviluppo.",
    // ],
    backgroundImage: "/isole-robot.png",
    highlights: [
      "Studio gripper e cinematica di cella",
      "Movimentazione, assemblaggio e picking",
      "Layout con accessibilità, protezioni e manutenzione",
    ],
    stats: ["Gripper", "Picking", "ROI"],
    icon: Bot,
  },
];
