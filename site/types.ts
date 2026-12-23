// Created by 11Hopem
export const LANGS = ['tr', 'en', 'de', 'es', 'fr', 'ar'] as const;
export type Lang = (typeof LANGS)[number];

export const PAGES = {
  home: 'index.html',
  work: 'references.html',
  services: 'services.html',
  packages: 'packages.html',
  ai: 'ai.html',
  about: 'about.html',
  contact: 'contact.html',
} as const;
export type Page = keyof typeof PAGES;

type Item = { title: string; text: string };
type Four<T> = [T, T, T, T];

export type Copy = {
  label: string;
  skip: string;
  menu: string;
  language: string;
  nav: Record<Exclude<Page, 'home'>, string>;
  cta: string;
  meta: Record<Page, { title: string; desc: string }>;
  hero: { title: string; lead: string; second: string };
  bridge: { title: string; lead: string; rows: Four<{ from: string; to: string }> };
  work: Record<'title' | 'lead' | 'all' | 'clients' | 'own' | 'appStore' | 'visit', string>;
  steps: { title: string; items: [Item, Item, Item] };
  promises: { title: string; items: Four<Item> };
  close: Record<'title' | 'lead' | 'whatsapp' | 'call', string>;
  services: { title: string; lead: string; items: (Item & { tools: string })[] };
  packages: { title: string; lead: string; weeks: string; ask: string; items: Four<Item & { list: string[] }> };
  ai: { title: string; lead: string; items: Four<Item>; limitsTitle: string; limits: string[] };
  about: { title: string; lead: string; faqTitle: string; faq: { q: string; a: string }[] };
  contact: Record<
    | 'title' | 'lead' | 'name' | 'company' | 'need' | 'message' | 'messageHint' | 'other' | 'consent' | 'kvkk'
    | 'submit' | 'greeting' | 'phone' | 'email' | 'place' | 'placeValue',
    string
  >;
  footer: Record<
    'portal' | 'payment' | 'status' | 'privacy' | 'kvkk' | 'cookies' | 'terms' | 'company' | 'pages' | 'customers' | 'legal',
    string
  >;
  notFound: Record<'title' | 'lead' | 'back', string>;
};

export type Project = {
  name: string;
  url?: string;
  logo: string;
  own?: true;
  shot?: string;
  text: Record<Lang, string>;
};
