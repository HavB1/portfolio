import type { EmailValidationError } from "@/lib/email-validation";

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

export const homePath: Record<Locale, string> = { en: "/", fr: "/fr" };

const en = {
  meta: {
    title: "ditolab · Fullstack engineer",
    description:
      "Dito, fullstack engineer in Montréal. Web apps, SaaS and AI tools, from idea to production.",
    keywords:
      "fullstack engineer, web developer, Next.js, React, SaaS, AI tools, Montréal",
    ogLocale: "en_CA",
  },
  nav: {
    switchLabel: "Français",
    switchShort: "FR",
  },
  intro: {
    label: "Dito · fullstack engineer",
    title: "Web apps, SaaS and AI tools. Shipped fast, built to last.",
    lede: "I take products from idea to production.",
    seeWork: "See the work",
  },
  overview: "Overview",
  clock: {
    city: "Montréal",
    open: "Open to work",
    tip: "Eastern Time · replies within a day",
  },
  github: {
    label: "Contributions",
    aria: (n: number) => `Weekly GitHub contributions, last ${n} weeks`,
  },
  now: {
    label: "Now building",
    commits: "Latest commits",
  },
  work: {
    title: "Selected work",
    client: "Client",
    product: "Product",
    private: "Private",
  },
  contact: {
    label: "Contact",
    title: "Got something to build? Let's scope it this week.",
  },
  bookCall: {
    trigger: "Book a call",
    title: "Book a call",
    description: "Share a line about the project and I'll send times that work.",
  },
  sendMessage: {
    trigger: "Send a message",
    title: "Send a message",
    description: "I reply within one working day.",
  },
  form: {
    sentTitle: "Message sent",
    sentDescription: "Thanks. I'll get back to you within one working day.",
    done: "Done",
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    message: "What are you building?",
    error: "That didn't send. Try again, or email me directly.",
    cancel: "Cancel",
    sending: "Sending…",
    send: "Send",
  },
  emailErrors: {
    required: "Enter your email address.",
    too_long: "That email address is too long.",
    invalid: "Enter a valid email address.",
    plus_alias: 'Addresses with a "+" aren\'t accepted. Use your main address.',
    invalid_domain: "That email domain isn't valid.",
    typo: "Did you mean {suggestion}?",
    disposable: "Disposable addresses aren't accepted. Use your real address.",
    no_mx: "That domain can't receive email. Check the address.",
    domain_not_found: "That domain doesn't exist. Check the address.",
  },
  palette: {
    trigger: "Search or jump to…",
    title: "Command palette",
    inputLabel: "Search commands",
    placeholder: "Type a project or section…",
    empty: "Nothing matches.",
    projects: "Projects",
    goTo: "Go to",
    actions: "Actions",
    copyEmail: "Copy email address",
    switchLanguage: "Voir en français",
  },
  links: { email: "Email" },
};

export type Dictionary = typeof en;

const fr: Dictionary = {
  meta: {
    title: "ditolab · Développeur full stack à Montréal",
    description:
      "Dito, développeur full stack à Montréal. Applis web, SaaS et outils d'IA, de la première idée jusqu'à la mise en ligne.",
    keywords:
      "développeur full stack, développeur web, Montréal, Québec, Next.js, React, SaaS, intelligence artificielle, pigiste",
    ogLocale: "fr_CA",
  },
  nav: {
    switchLabel: "English",
    switchShort: "EN",
  },
  intro: {
    label: "Dito · développeur full stack",
    title: "Applis web, SaaS et outils d'IA. Livrés vite, bâtis pour durer.",
    lede: "De l'idée jusqu'à la mise en ligne, je m'occupe de tout.",
    seeWork: "Voir mes projets",
  },
  overview: "Aperçu",
  clock: {
    city: "Montréal",
    open: "Disponible pour des mandats",
    tip: "Heure de l'Est · je réponds dans la journée",
  },
  github: {
    label: "Contributions",
    aria: (n: number) => `Contributions GitHub par semaine, sur les ${n} dernières semaines`,
  },
  now: {
    label: "En cours",
    commits: "Derniers commits",
  },
  work: {
    title: "Quelques réalisations",
    client: "Client",
    product: "Produit maison",
    private: "Accès restreint",
  },
  contact: {
    label: "Contact",
    title: "Un projet en tête? On en jase cette semaine.",
  },
  bookCall: {
    trigger: "Réserver un appel",
    title: "Réserver un appel",
    description:
      "Écrivez-moi quelques mots sur votre projet et je vous propose des plages horaires.",
  },
  sendMessage: {
    trigger: "M'écrire",
    title: "M'écrire",
    description: "Je vous reviens en moins d'un jour ouvrable.",
  },
  form: {
    sentTitle: "Message reçu!",
    sentDescription: "Merci! Je vous reviens d'ici un jour ouvrable.",
    done: "Fermer",
    firstName: "Prénom",
    lastName: "Nom",
    email: "Courriel",
    message: "Parlez-moi de votre projet",
    error: "Oups, le message n'est pas parti. Réessayez ou écrivez-moi directement par courriel.",
    cancel: "Annuler",
    sending: "Envoi en cours…",
    send: "Envoyer",
  },
  emailErrors: {
    required: "Entrez votre adresse courriel.",
    too_long: "Cette adresse courriel est trop longue.",
    invalid: "Cette adresse courriel n'est pas valide.",
    plus_alias: "Les adresses avec un « + » ne sont pas acceptées. Utilisez votre adresse principale.",
    invalid_domain: "Le domaine de cette adresse n'est pas valide.",
    typo: "Vouliez-vous plutôt dire {suggestion}?",
    disposable: "Les adresses courriel jetables ne sont pas acceptées. Utilisez votre vraie adresse.",
    no_mx: "Ce domaine ne peut pas recevoir de courriels. Vérifiez l'adresse.",
    domain_not_found: "Ce domaine n'existe pas. Vérifiez l'adresse.",
  },
  palette: {
    trigger: "Rechercher ou naviguer…",
    title: "Palette de commandes",
    inputLabel: "Rechercher une commande",
    placeholder: "Un projet, une section…",
    empty: "Aucun résultat.",
    projects: "Projets",
    goTo: "Naviguer vers",
    actions: "Actions",
    copyEmail: "Copier mon adresse courriel",
    switchLanguage: "View in English",
  },
  links: { email: "Courriel" },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function emailErrorText(locale: Locale, error: EmailValidationError) {
  return dictionaries[locale].emailErrors[error.code].replace(
    "{suggestion}",
    error.suggestion ?? "",
  );
}
