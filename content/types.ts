export type Lang = "en" | "es";

export type Photo = { slot: string; shot: string; src?: string; alt?: string };

export type Dict = {
  lang: Lang;
  path: string; // "/" or "/es/"
  meta: { title: string; description: string; ogLocale: string };
  skip: string;
  review: { ribbon: string };
  nav: { process: string; pricing: string; clearinghouse: string; articles: string; faq: string; cta: string; langLabel: string; home: string };
  hero: {
    exitTab: string; region: string; h1: string; h1em: string; sub: string;
    cta: string; how: string; photo: Photo;
    facts: { title: string; text: string }[];
  };
  strip: string[];
  process: {
    eyebrow: string; h2: string; lede: string; mile: string;
    steps: { who: string; title: string; text: string }[];
  };
  serve: { eyebrow: string; h2: string; agencies: { code: string; title: string; text: string }[]; reviewNote: string };
  why: { eyebrow: string; h2: string; lede: string; items: { title: string; text: string }[]; photos: Photo[] };
  about: { photo: Photo; eyebrow: string; h2: string; lede: string; quote: string; quoteNote: string; creds: string[] };
  pricing: {
    eyebrow: string; h2: string; ticketEyebrow: string; price: string; priceNote: string;
    includes: string[]; extraCosts: string;
    bookTitle: string; bookSteps: string[]; bookCta: string; handoff: string;
    callTitle: string;
    form: {
      name: string; phone: string; industry: string; industries: string[];
      time: string; times: string[]; submit: string; privacyNote: string;
      notConnected: string; sent: string; error: string; callInstead: string;
    };
  };
  clearinghouse: { eyebrow: string; h2: string; lede: string; stepLabel: string; steps: { title: string; text: string }[] };
  articles: {
    eyebrow: string; h2: string; ledeReview: string; ledePublic: string;
    posts: { tag: string; title: string; text: string; slug: string; photo: Photo }[];
  };
  faq: { eyebrow: string; h2: string; items: { q: string; a: string }[] };
  areas: { eyebrow: string; h2: string; ledeReview: string; ledePublic: string; list: string[]; statewide: string };
  partners: {
    eyebrow: string; h2: string; lede: string; getTitle: string; gets: string[]; cta: string;
    badgeTitle: string; badgeText: string; badgeAnchor: string; copy: string;
    noteReview: string; notePublic: string; copied: string; selected: string;
  };
  final: { eyebrow: string; h2: string; cta: string };
  footer: {
    about: string; visit: string; hours: string; pages: string;
    links: { process: string; pricing: string; clearinghouse: string; articles: string; faq: string; partners: string };
    disclaimer: string; privacy: string; npp: string;
  };
};
