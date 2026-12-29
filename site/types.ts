// Created by 11Hopem
export const LANGS = ['tr', 'en', 'de', 'es', 'fr', 'ar'] as const;
export type Lang = (typeof LANGS)[number];

export const PAGES = {
  home: 'index.html',
  work: 'references.html',
  services: 'services.html',
  ai: 'ai.html',
  about: 'about.html',
  contact: 'contact.html',
} as const;
export type Page = keyof typeof PAGES;

type Item = { title: string; text: string };

export type Copy = {
  label: string;
  skip: string;
  playIntro: string;
  menu: string;
  language: string;
  nav: Record<Exclude<Page, 'home'>, string>;
  cta: string;
  meta: Record<Page, { title: string; desc: string }>;
  hero: { title: string; lead: string; second: string };
  offer: { title: string; items: Item[] };
  work: Record<'title' | 'all' | 'clients' | 'own' | 'appStore' | 'visit' | 'building' | 'offline', string>;
  steps: { title: string; items: [Item, Item, Item] };
  close: Record<'title' | 'lead' | 'whatsapp' | 'call', string>;
  services: { title: string; lead: string; groups: { title: string; items: (Item & { tools?: string })[] }[] };
  /** {n} is the amount, {p} the finished price, {d} the month. */
  prices: Record<'title' | 'lead' | 'service' | 'net' | 'gross' | 'price' | 'month' | 'other' | 'ask' | 'updated', string> & { items: Item[] };
  ai: { title: string; lead: string; items: Item[]; limitsTitle: string; limits: string[] };
  about: { title: string; lead: string; faqTitle: string; faq: { q: string; a: string }[] };
  contact: Record<
    | 'title' | 'lead' | 'name' | 'company' | 'need' | 'message' | 'messageHint' | 'other' | 'consent' | 'kvkk'
    | 'submit' | 'reach' | 'sending' | 'sent' | 'failed' | 'greeting' | 'phone' | 'offices' | 'openMap' | 'placeValue',
    string
  >;
  footer: Record<
    'privacy' | 'kvkk' | 'cookies' | 'terms' | 'company' | 'pages' | 'legal',
    string
  >;
  notFound: Record<'title' | 'lead' | 'back', string>;
};

export type Project = {
  name: string;
  url?: string;
  logo: string;
  own?: true;
  /** Set only when there is no public address to open. */
  status?: 'building' | 'offline';
  text: Record<Lang, string>;
};
