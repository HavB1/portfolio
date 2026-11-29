import type { Locale } from "./i18n";

export type Project = {
  id: string;
  title: string;
  /** French title when it differs from the English one. */
  titleFr?: string;
  blurb: Record<Locale, string>;
  image: string;
  url?: string;
  client?: string;
  private?: boolean;
};

export const projects: Project[] = [
  {
    id: "monetiq",
    title: "Monétiq",
    blurb: {
      en: "Personal finance with budgets, multi-currency and reports.",
      fr: "Vos finances personnelles d'un coup d'œil : budgets, plusieurs devises et rapports.",
    },
    image: "/projects/monetiq.png",
    url: "https://monetiq.ditolab.com",
  },
  {
    id: "dispo",
    title: "dispo",
    blurb: {
      en: "Find a time that works for everyone. Share a poll, see availability live.",
      fr: "Trouvez la plage horaire qui fait l'affaire de tout le monde. Un sondage, des disponibilités en temps réel.",
    },
    image: "/projects/dispo.png",
    url: "https://dispo.ditolab.com",
  },
  {
    id: "squish",
    title: "Squish",
    blurb: {
      en: "Image compressor that never leaves your browser.",
      fr: "Compressez vos images sans qu'elles quittent votre navigateur.",
    },
    image: "/projects/squish.png",
    url: "https://squish.ditolab.com",
  },
  {
    id: "litquiz",
    title: "LitQuiz",
    blurb: {
      en: "Turns study notes into quizzes and flashcards with AI.",
      fr: "L'IA transforme vos notes de cours en quiz et en cartes d'étude.",
    },
    image: "/litquiz-note.png",
  },
  {
    id: "doeit",
    title: "Doeit",
    blurb: {
      en: "Workout planner and progress tracker.",
      fr: "Planifiez vos entraînements et suivez vos progrès.",
    },
    image: "/projects/doeit.png",
    url: "https://doeit.ditolab.com",
  },
  {
    id: "qps",
    title: "Questions Pour les Surdoués",
    blurb: {
      en: "Four connected apps behind Haiti's national intercollegiate culture competition: site, ticketing, school portal and admin.",
      fr: "Quatre applications reliées qui font rouler le grand concours intercollégial de culture générale en Haïti : site public, billetterie, portail des écoles et administration.",
    },
    image: "/projects/qps.png",
    url: "https://qps.mhatrix.com",
    client: "MhatriX NG",
  },
  {
    id: "bipp-app",
    title: "Bipp Finance · Client app",
    titleFr: "Bipp Finance · Application client",
    blurb: {
      en: "Reliable financial tools that make global transactions simpler and safer.",
      fr: "Des outils financiers fiables pour des transactions internationales plus simples et plus sûres.",
    },
    image: "/bipp-client-web.jpg",
    url: "https://app.bippfinance.com",
    client: "Bipp Finance",
  },
  {
    id: "bipp-admin",
    title: "Bipp Finance · Admin",
    titleFr: "Bipp Finance · Administration",
    blurb: {
      en: "Client portfolios, financial reports and real-time analytics.",
      fr: "Portefeuilles clients, rapports financiers et données en temps réel.",
    },
    image: "/bipp-admin-1.png",
    client: "Bipp Finance",
    private: true,
  },
  {
    id: "bipp-simulator",
    title: "Bipp Finance · Simulator",
    titleFr: "Bipp Finance · Simulateur",
    blurb: {
      en: "Investment projections for informed decisions.",
      fr: "Projetez vos placements et décidez en connaissance de cause.",
    },
    image: "/bipp-calc.png",
    client: "Bipp Finance",
  },
  {
    id: "bipp-website",
    title: "Bipp Finance · Website",
    titleFr: "Bipp Finance · Site web",
    blurb: {
      en: "Marketing site, responsive and built for SEO.",
      fr: "Site vitrine adaptatif, pensé pour le référencement.",
    },
    image: "/projects/bipp-website.png",
    url: "https://bippfinance.com",
    client: "Bipp Finance",
  },
  {
    id: "e4s-tickets",
    title: "E4S · Tickets",
    titleFr: "E4S · Conception de billets",
    blurb: {
      en: "Generates event ticket designs from your own images.",
      fr: "Créez vos billets d'événement à partir de vos propres images.",
    },
    image: "/e4s-ticket-making.png",
    client: "Entreprises 4 Saisons",
  },
  {
    id: "e4s-admin",
    title: "E4S · Admin",
    titleFr: "E4S · Administration",
    blurb: {
      en: "Service operations and business analytics.",
      fr: "Gestion des opérations et portrait de la performance de l'entreprise.",
    },
    image: "/e4s-admin.png",
    client: "Entreprises 4 Saisons",
    private: true,
  },
];

export const nowBuilding = {
  title: "Questions Pour les Surdoués",
  url: "https://qps.mhatrix.com",
};

export const email = "business@ditolab.com";

export const links = [
  { label: "Email", value: email, href: `mailto:${email}` },
  { label: "GitHub", value: "@HavB1", href: "https://github.com/HavB1" },
  {
    label: "LinkedIn",
    value: "/in/dedfegens",
    href: "https://linkedin.com/in/dedfegens",
  },
];

export function projectTitle(p: Project, locale: Locale) {
  return locale === "fr" && p.titleFr ? p.titleFr : p.title;
}
