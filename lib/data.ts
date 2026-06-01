// Mock data for the dark app. No backend — these typed consts drive the
// feed, riddim detail, and producer pages so links stay consistent.

export type Cut = {
  track: string;
  artist: string;
  streams: string;
  artBg: string; // CSS color for the album-art tile
  initial: string;
};

export type Riddim = {
  slug: string;
  title: string;
  producer: string; // display name
  producerSlug: string; // links to /producer/[slug]
  year: number;
  genre: string;
  trending?: boolean;
  topCut: string;
  coverBg: string; // CSS color for the cover tile
  cuts: Cut[];
};

export type Producer = {
  slug: string;
  name: string;
  country: string;
  flag: string;
  active: string;
  accent: string; // CSS color for the avatar tile
  bio: string;
};

export const RIDDIMS: Riddim[] = [
  {
    slug: "iron-storm-riddim",
    title: "Iron Storm Riddim",
    producer: "Notnice",
    producerSlug: "notnice",
    year: 2023,
    genre: "Hardcore Dancehall",
    trending: true,
    topCut: "Rygin",
    coverBg: "#0d9488",
    cuts: [
      { track: "Thunder", artist: "Rygin King", streams: "21.7M", artBg: "#0d9488", initial: "R" },
      { track: "Iron Will", artist: "Masicka", streams: "19.7M", artBg: "#dc2626", initial: "M" },
      { track: "Steel", artist: "Skillibeng", streams: "18.3M", artBg: "#db2777", initial: "S" },
      { track: "Storm Eye", artist: "Popcaan", streams: "1.2M", artBg: "#16a34a", initial: "P" },
      { track: "Tempest", artist: "Alkaline", streams: "18.7M", artBg: "#d97706", initial: "A" },
    ],
  },
  {
    slug: "gold-fever-riddim",
    title: "Gold Fever Riddim",
    producer: "Rvssian",
    producerSlug: "rvssian",
    year: 2022,
    genre: "Trap Dancehall",
    trending: true,
    topCut: "Vybz Kartel",
    coverBg: "#ca8a04",
    cuts: [
      { track: "Money Pull Up", artist: "Vybz Kartel", streams: "24.1M", artBg: "#b45309", initial: "V" },
      { track: "Gold Rush", artist: "Shenseea", streams: "17.8M", artBg: "#9333ea", initial: "S" },
      { track: "Riches", artist: "Govana", streams: "9.4M", artBg: "#0891b2", initial: "G" },
      { track: "Fever", artist: "Teejay", streams: "12.6M", artBg: "#dc2626", initial: "T" },
    ],
  },
  {
    slug: "midnight-rock-riddim",
    title: "Midnight Rock Riddim",
    producer: "Dre Skull",
    producerSlug: "dre-skull",
    year: 2021,
    genre: "Roots Revival",
    topCut: "Koffee",
    coverBg: "#4f46e5",
    cuts: [
      { track: "Moonlight", artist: "Chronixx", streams: "15.2M", artBg: "#4f46e5", initial: "C" },
      { track: "Night Prayer", artist: "Protoje", streams: "8.9M", artBg: "#15803d", initial: "P" },
      { track: "Deep Sleep", artist: "Koffee", streams: "20.3M", artBg: "#ea580c", initial: "K" },
      { track: "Midnight", artist: "Lila Iké", streams: "6.1M", artBg: "#db2777", initial: "L" },
    ],
  },
  {
    slug: "concrete-riddim",
    title: "Concrete Riddim",
    producer: "Notnice",
    producerSlug: "notnice",
    year: 2024,
    genre: "Bashment",
    trending: true,
    topCut: "Valiant",
    coverBg: "#525252",
    cuts: [
      { track: "City Lock", artist: "Masicka", streams: "11.5M", artBg: "#dc2626", initial: "M" },
      { track: "Concrete", artist: "Kraff", streams: "7.2M", artBg: "#0d9488", initial: "K" },
      { track: "Block Hot", artist: "Valiant", streams: "13.9M", artBg: "#7c3aed", initial: "V" },
      { track: "Pavement", artist: "Jada Kingdom", streams: "10.1M", artBg: "#db2777", initial: "J" },
    ],
  },
  {
    slug: "lovers-lane-riddim",
    title: "Lovers Lane Riddim",
    producer: "ZJ Chrome",
    producerSlug: "zj-chrome",
    year: 2020,
    genre: "Lovers Rock",
    topCut: "Romain Virgo",
    coverBg: "#be123c",
    cuts: [
      { track: "Sweetest", artist: "Romain Virgo", streams: "9.8M", artBg: "#be123c", initial: "R" },
      { track: "Hold You", artist: "Christopher Martin", streams: "7.5M", artBg: "#0891b2", initial: "C" },
      { track: "My Lady", artist: "Busy Signal", streams: "11.2M", artBg: "#d97706", initial: "B" },
    ],
  },
];

export const PRODUCERS: Producer[] = [
  {
    slug: "notnice",
    name: "Notnice",
    country: "Jamaica",
    flag: "🇯🇲",
    active: "2008 — present",
    accent: "#0d9488",
    bio: "Kingston-based producer who came up through the Portmore Empire, Notnice has built some of the hardest-hitting dancehall riddims of the modern era.",
  },
  {
    slug: "rvssian",
    name: "Rvssian",
    country: "Jamaica",
    flag: "🇯🇲",
    active: "2009 — present",
    accent: "#ca8a04",
    bio: "Head of Head Concussion Records, Rvssian bridges dancehall, trap, and Latin music with crossover riddims that travel far beyond the island.",
  },
  {
    slug: "dre-skull",
    name: "Dre Skull",
    country: "USA",
    flag: "🇺🇸",
    active: "2010 — present",
    accent: "#4f46e5",
    bio: "Brooklyn producer and Mixpak founder, Dre Skull pairs roots sensibility with forward-leaning production for a new generation of singers.",
  },
  {
    slug: "zj-chrome",
    name: "ZJ Chrome",
    country: "Jamaica",
    flag: "🇯🇲",
    active: "2007 — present",
    accent: "#be123c",
    bio: "Selector-turned-producer behind CR203 Records, ZJ Chrome is a go-to for lovers rock and conscious dancehall riddims.",
  },
];

export function getRiddim(slug: string): Riddim | undefined {
  return RIDDIMS.find((r) => r.slug === slug);
}

export function getProducer(slug: string): Producer | undefined {
  return PRODUCERS.find((p) => p.slug === slug);
}

export function riddimsByProducer(slug: string): Riddim[] {
  return RIDDIMS.filter((r) => r.producerSlug === slug);
}
