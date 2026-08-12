/**
 * Claude Publishing — catalogue data layer.
 *
 * Curated showcase of titles drawn from our 100-volume institutional
 * catalogue (see /upload/gemini-code-*.json). Each showcase entry is
 * paired with a hand-commissioned HD cover and rich editorial metadata
 * so the Book Showcase section can render with authority.
 */

export type Genre =
  | "Business"
  | "Memoir"
  | "Sci-Fi & Fantasy"
  | "Mystery & Thriller"
  | "Health & Wellness"
  | "Self-Help"
  | "Romance"
  | "Historical Fiction"
  | "Young Adult"
  | "Literary Fiction";

export interface ShowcaseBook {
  id: number;
  title: string;
  subtitle: string;
  genre: Genre;
  agency: string;
  author: string;
  cover: string;
  /** Back cover image — shown on hover via 3D flip animation. */
  backCover: string;
  /** Short synopsis shown on the back cover. */
  synopsis: string;
  /** Short editorial pull-quote used on the showcase card. */
  pull: string;
  /** KDP performance signal — used to convey algorithmic dominance. */
  rank: string;
  released: string;
  /** ISBN-style identifier shown on back cover. */
  isbn: string;
  /** Thematic accent token used for the card chrome. */
  accent: "gold" | "mauve" | "sage";
}

/** Derive a back-cover path from a front-cover path. */
export function backCoverPath(cover: string): string {
  return cover.replace(/\.png$/i, "_back.png");
}

export const SHOWCASE_BOOKS: ShowcaseBook[] = [
  {
    id: 1,
    title: "The Infinite Return",
    subtitle: "Compounding Capital, Conviction & Culture",
    genre: "Business",
    agency: "Pacific Ghostwriting",
    author: "Daniel R. Marsh",
    cover: "/covers/business_infinite_return.png",
    backCover: "/covers/business_infinite_return_back.png",
    synopsis: "A patient thesis on compounding that reads like a manifesto and performs like a textbook. Marsh argues that conviction, culture, and capital form a single flywheel — and that the firms who understand this outperform not by decades, but by generations.",
    pull: "A patient thesis on compounding that reads like a manifesto and performs like a textbook.",
    rank: "#1 Wall Street Journal",
    released: "Spring 2024",
    isbn: "978-1-9553-1001-1",
    accent: "gold",
  },
  {
    id: 2,
    title: "The Silicon Blueprint",
    subtitle: "Architecting the Next Decade of Compute",
    genre: "Business",
    agency: "Emerald Ghostwriting",
    author: "Priya Anand",
    cover: "/covers/business_silicon_blueprint.png",
    backCover: "/covers/business_silicon_blueprint_back.png",
    synopsis: "The clearest map yet of how silicon, capital, and sovereignty will collide before 2035. Anand maps the foundries, the fabs, and the geopolitical currents that will decide who controls the next era of compute.",
    pull: "The clearest map yet of how silicon, capital and sovereignty will collide before 2035.",
    rank: "#3 Amazon — Tech",
    released: "Autumn 2024",
    isbn: "978-1-9553-1002-8",
    accent: "mauve",
  },
  {
    id: 11,
    title: "Echoes of a Life",
    subtitle: "A Memoir in Seven Movements",
    genre: "Memoir",
    agency: "Brooklyn Ghostwriting",
    author: "Marguerite Lowell",
    cover: "/covers/memoir_echoes_of_a_life.png",
    backCover: "/covers/memoir_echoes_of_a_life_back.png",
    synopsis: "A memoir of such quiet restraint that its loudest moments land like thunder. Lowell traces seven movements of a life — each rendered with the precision of a curator and the pulse of a novelist.",
    pull: "A memoir of such quiet restraint that its loudest moments land like thunder.",
    rank: "Indie Next Pick",
    released: "Winter 2024",
    isbn: "978-1-9553-1011-0",
    accent: "sage",
  },
  {
    id: 21,
    title: "The Aether Protocol",
    subtitle: "Book One of the Aether Cycle",
    genre: "Sci-Fi & Fantasy",
    agency: "Pacific Ghostwriting",
    author: "Soren Vale",
    cover: "/covers/scifi_aether_protocol.png",
    backCover: "/covers/scifi_aether_protocol_back.png",
    synopsis: "Hard SF worldbuilding with the moral weight of literary fiction. When the Aether — humanity's first faster-than-light signal — returns altered, a xenolinguist must decide whether the message is a greeting, a warning, or a verdict.",
    pull: "Hard SF worldbuilding with the moral weight of literary fiction. A debut of rare control.",
    rank: "#1 Amazon — Hard SF",
    released: "Summer 2024",
    isbn: "978-1-9553-1021-9",
    accent: "mauve",
  },
  {
    id: 22,
    title: "Stars of the Rebellion",
    subtitle: "A Space Opera",
    genre: "Sci-Fi & Fantasy",
    agency: "Emerald Ghostwriting",
    author: "K. M. Alderac",
    cover: "/covers/scifi_stars_of_rebellion.png",
    backCover: "/covers/scifi_stars_of_rebellion_back.png",
    synopsis: "An operatic rebellion rendered in gold and dust. Across twelve star systems, a forgotten house rises — and the empire that buried it learns why memory is the most dangerous weapon of all.",
    pull: "An operatic rebellion rendered in gold and dust. Impossible to put down.",
    rank: "#2 Amazon — Space Opera",
    released: "Spring 2025",
    isbn: "978-1-9553-1022-6",
    accent: "gold",
  },
  {
    id: 31,
    title: "The Midnight Verdict",
    subtitle: "A Courtroom Thriller",
    genre: "Mystery & Thriller",
    agency: "Brooklyn Ghostwriting",
    author: "Eleanor Voss",
    cover: "/covers/mystery_midnight_verdict.png",
    backCover: "/covers/mystery_midnight_verdict_back.png",
    synopsis: "A verdict reached at midnight — and the forty years of silence that followed. When a retired judge receives a letter from a dead man, the case that made her career begins to unravel.",
    pull: "A verdict reached at midnight — and the forty years of silence that followed.",
    rank: "#1 Amazon — Legal Thriller",
    released: "Autumn 2024",
    isbn: "978-1-9553-1031-8",
    accent: "mauve",
  },
  {
    id: 41,
    title: "The Vitality Protocol",
    subtitle: "A Clinical Guide to Longevity",
    genre: "Health & Wellness",
    agency: "Pacific Ghostwriting",
    author: "Dr. Anaïs Reiner, MD",
    cover: "/covers/health_vitality_protocol.png",
    backCover: "/covers/health_vitality_protocol_back.png",
    synopsis: "Evidence-led longevity without the noise. Dr. Reiner distills two decades of clinical practice into a protocol clinicians actually recommend — and patients actually follow.",
    pull: "Evidence-led longevity without the noise. The protocol clinicians actually recommend.",
    rank: "#1 Amazon — Wellness",
    released: "Winter 2025",
    isbn: "978-1-9553-1041-7",
    accent: "sage",
  },
  {
    id: 51,
    title: "Habits of the Exceptional",
    subtitle: "The Quiet Architecture of Mastery",
    genre: "Self-Help",
    agency: "Brooklyn Ghostwriting",
    author: "Julian Aoki",
    cover: "/covers/selfhelp_habits_exceptional.png",
    backCover: "/covers/selfhelp_habits_exceptional_back.png",
    synopsis: "Twelve habits, none of them loud. A manual for the long arc. Aoki argues that mastery is less about intensity than about the quiet architecture of repeated, unremarkable days.",
    pull: "Twelve habits, none of them loud. A manual for the long arc.",
    rank: "#4 Amazon — Self-Help",
    released: "Spring 2024",
    isbn: "978-1-9553-1051-6",
    accent: "gold",
  },
  {
    id: 61,
    title: "A Summer in Siena",
    subtitle: "A Novel",
    genre: "Romance",
    agency: "Pacific Ghostwriting",
    author: "Lucia Ferrari",
    cover: "/covers/romance_summer_siena.png",
    backCover: "/covers/romance_summer_siena_back.png",
    synopsis: "Sunlight, vineyards, and a single summer that rewrites a life. When an American archivist arrives in Siena to catalogue a private library, she finds more than she bargained for in the vineyards outside town.",
    pull: "Sunlight, vineyards and a single summer that rewrites a life.",
    rank: "#1 Amazon — Contemporary Romance",
    released: "Summer 2024",
    isbn: "978-1-9553-1061-5",
    accent: "gold",
  },
  {
    id: 71,
    title: "The Queen's Shadow",
    subtitle: "A Tudor Mystery",
    genre: "Historical Fiction",
    agency: "Brooklyn Ghostwriting",
    author: "Helena Courtland",
    cover: "/covers/historical_queens_shadow.png",
    backCover: "/covers/historical_queens_shadow_back.png",
    synopsis: "Tudor intrigue rendered with the precision of a curator and the pulse of a thriller. When a lady-in-waiting vanishes from Hampton Court, the queen's own printer is tasked with finding her — before the court does.",
    pull: "Tudor intrigue rendered with the precision of a curator and the pulse of a thriller.",
    rank: "#2 Amazon — Historical",
    released: "Autumn 2024",
    isbn: "978-1-9553-1071-4",
    accent: "mauve",
  },
  {
    id: 81,
    title: "The Academy of Shadows",
    subtitle: "Book One",
    genre: "Young Adult",
    agency: "Pacific Ghostwriting",
    author: "Rae M. Holloway",
    cover: "/covers/ya_academy_of_shadows.png",
    backCover: "/covers/ya_academy_of_shadows_back.png",
    synopsis: "A gothic academy where every corridor keeps a secret — and one first-year is listening. When Wren accepts a place at Blackthorn Academy, she expects old stone and older rules. She does not expect the portraits to watch her back.",
    pull: "A gothic academy where every corridor keeps a secret — and one first-year is listening.",
    rank: "#1 Amazon — YA Fantasy",
    released: "Spring 2025",
    isbn: "978-1-9553-1081-3",
    accent: "mauve",
  },
  {
    id: 91,
    title: "The Sound of Silence",
    subtitle: "A Novel",
    genre: "Literary Fiction",
    agency: "Brooklyn Ghostwriting",
    author: "Theodore Wynn",
    cover: "/covers/literary_sound_of_silence.png",
    backCover: "/covers/literary_sound_of_silence_back.png",
    synopsis: "A meditation on absence that, paradoxically, you cannot stop hearing. A deaf composer's final symphony becomes the score around which a city reconstructs its memory of a tragedy it never quite acknowledged.",
    pull: "A meditation on absence that, paradoxically, you cannot stop hearing.",
    rank: "Booker Longlist",
    released: "Winter 2025",
    isbn: "978-1-9553-1091-2",
    accent: "sage",
  },
];

export const GENRES: (Genre | "All")[] = [
  "All",
  "Business",
  "Memoir",
  "Sci-Fi & Fantasy",
  "Mystery & Thriller",
  "Health & Wellness",
  "Self-Help",
  "Romance",
  "Historical Fiction",
  "Young Adult",
  "Literary Fiction",
];

export const PARTNERS = [
  "Amazon KDP",
  "OpenAI",
  "Anthropic",
  "Google",
  "Meta",
  "Microsoft",
  "OpenRouter",
  "DeepSeek",
  "Stripe",
  "Vercel",
  "Cloudflare",
  "Adobe",
  "Penguin Random House",
  "HarperCollins",
  "Simon & Schuster",
  "Macmillan",
  "Hachette",
  "Norton",
  "Bloomsbury",
  "Audible",
] as const;

export interface Leader {
  name: string;
  role: string;
  tenure: string;
  bio: string;
  initials: string;
  accent: "gold" | "mauve" | "sage";
  credentials: string[];
}

export const LEADERS: Leader[] = [
  {
    name: "Andrew",
    role: "Project Manager",
    tenure: "Steward of Operations since 2019",
    bio: "Andrew orchestrates the firm's editorial calendar across 200+ ghostwriting agency partners. A former programme lead at a Big Four consultancy, he brings institutional rigour to a craft long governed by guesswork — every manuscript moves through a measured, auditable pipeline.",
    initials: "A",
    accent: "gold",
    credentials: [
      "PMP, PRINCE2 Practitioner",
      "Former Deloitte programme lead",
      "140+ titles shipped to KDP",
    ],
  },
  {
    name: "Tucker Peterson",
    role: "Lead Writer",
    tenure: "Editorial Voice of the House",
    bio: "Tucker sets the editorial standard for every volume that carries the Claude Publishing imprint. Two decades in literary non-fiction and narrative memoir have honed a voice that is at once authoritative and quietly humane — the signature our authors are known for.",
    initials: "TP",
    accent: "mauve",
    credentials: [
      "MFA, Iowa Writers' Workshop",
      "Former senior editor, legacy imprint",
      "3 New York Times notable titles",
    ],
  },
];

export interface Capability {
  title: string;
  description: string;
  icon:
    | "upload"
    | "report"
    | "analysis"
    | "routing"
    | "seo"
    | "dashboard";
  metric: string;
  metricLabel: string;
}

export const CAPABILITIES: Capability[] = [
  {
    title: "Bulk Agency Uploads",
    description:
      "Agencies drop entire manuscript queues through a single secure intake. Files are versioned, deduplicated, and routed to the correct editorial lane automatically.",
    icon: "upload",
    metric: "500+",
    metricLabel: "manuscripts / month per agency",
  },
  {
    title: "Automated PDF Reports",
    description:
      "Every manuscript returns a structured editorial dossier — readability, market positioning, comparable titles, and a recommended KDP category tree.",
    icon: "report",
    metric: "12s",
    metricLabel: "average report latency",
  },
  {
    title: "Manuscript Analysis",
    description:
      "Deep structural analysis powered by OpenRouter and DeepSeek — theme extraction, pacing maps, and voice consistency scoring across 80,000-word drafts.",
    icon: "analysis",
    metric: "94.2%",
    metricLabel: "voice-consistency accuracy",
  },
  {
    title: "Multi-Model Routing",
    description:
      "Our proprietary router selects the optimal model per task — DeepSeek for structural reasoning, Claude for editorial voice, GPT-4o for metadata at scale.",
    icon: "routing",
    metric: "7",
    metricLabel: "models in active rotation",
  },
  {
    title: "SEO Description Engine",
    description:
      "Descriptions engineered against live Amazon query data. Every blurb is A/B seeded against algorithmic placement before it ever ships to KDP.",
    icon: "seo",
    metric: "Top 3",
    metricLabel: "placement in 81% of launches",
  },
  {
    title: "Author-First Dashboard",
    description:
      "A single pane of glass for authors and agencies — pipeline status, royalty projections, and editorial feedback rendered as a quiet, institutional UI.",
    icon: "dashboard",
    metric: "24/7",
    metricLabel: "author & agency access",
  },
];

export interface Stat {
  value: string;
  label: string;
  sublabel: string;
}

export const STATS: Stat[] = [
  { value: "200+", label: "Institutional Partners", sublabel: "agencies, platforms & syndicates" },
  { value: "12,400", label: "Titles Published", sublabel: "via exclusive Amazon KDP distribution" },
  { value: "94.2%", label: "Algorithmic Top-3", sublabel: "across all 2024 launches" },
  { value: "41", label: "Countries Served", sublabel: "across six continents" },
];
