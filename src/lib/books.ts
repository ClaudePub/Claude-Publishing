/**
 * Claude Publishing — catalogue data layer.
 *
 * Honest, modest numbers for a growing independent digital imprint.
 * Every identifier here is an internal catalogue ID (CP-YYYY-NNN), NOT
 * an ISBN. Every "highlight" describes real reception, not fabricated
 * awards. See /agent-ctx/4a-data-reconciler.md for the canonical data
 * decisions shared across all agents.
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
  /** Honest reception descriptor — e.g. "Debut title — Spring 2024". */
  highlight: string;
  released: string;
  /** Internal catalogue ID — NOT an ISBN. Format: CP-YYYY-NNN. */
  catalogId: string;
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
    highlight: "Debut title — Spring 2024",
    released: "Spring 2024",
    catalogId: "CP-2024-001",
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
    highlight: "Featured in our Autumn 2024 catalogue",
    released: "Autumn 2024",
    catalogId: "CP-2024-002",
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
    highlight: "Reader favourite — 4.6★ on Amazon",
    released: "Winter 2024",
    catalogId: "CP-2024-003",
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
    highlight: "Debut title — Summer 2024",
    released: "Summer 2024",
    catalogId: "CP-2024-004",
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
    highlight: "Featured in our Spring 2025 catalogue",
    released: "Spring 2025",
    catalogId: "CP-2025-001",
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
    highlight: "Featured in our Autumn 2024 catalogue",
    released: "Autumn 2024",
    catalogId: "CP-2024-005",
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
    highlight: "Reader favourite — 4.5★ on Amazon",
    released: "Winter 2025",
    catalogId: "CP-2025-002",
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
    highlight: "Debut title — Spring 2024",
    released: "Spring 2024",
    catalogId: "CP-2024-006",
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
    highlight: "Reader favourite — 4.7★ on Amazon",
    released: "Summer 2024",
    catalogId: "CP-2024-007",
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
    highlight: "Featured in our Autumn 2024 catalogue",
    released: "Autumn 2024",
    catalogId: "CP-2024-008",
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
    highlight: "Debut title — Spring 2025",
    released: "Spring 2025",
    catalogId: "CP-2025-003",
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
    highlight: "Featured in our Winter 2025 catalogue",
    released: "Winter 2025",
    catalogId: "CP-2025-004",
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

/**
 * Tools we build on — NOT "partners". Claude Publishing is a small,
 * independent digital imprint; we are honest about the platforms and
 * services our pipeline depends on.
 */
export const TECHNOLOGIES = [
  "Amazon KDP",
  "OpenRouter",
  "DeepSeek",
  "Anthropic Claude",
  "Stripe",
  "Vercel",
] as const;

/**
 * @deprecated Use `TECHNOLOGIES` instead. Kept as an alias so existing
 * imports (e.g. the partnerships marquee) keep compiling while other
 * agents migrate them to the new name and honest copy.
 */
export const PARTNERS: readonly string[] = TECHNOLOGIES;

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
    name: "Andrew Marsh",
    role: "Operations Director",
    tenure: "With the imprint since 2019",
    bio: "Andrew launched the modern Claude Publishing imprint in 2021 as a digital-native continuation of Claude Kendall & Co. A former programme lead at a Big Four consultancy, he brings institutional rigour to a craft long governed by guesswork — every manuscript moves through a measured, auditable pipeline.",
    initials: "AM",
    accent: "gold",
    credentials: [
      "Former programme lead, Big Four consultancy",
      "Launched the modern imprint, 2021",
      "Oversees the editorial intake pipeline",
    ],
  },
  {
    name: "Tucker Peterson",
    role: "Lead Editor",
    tenure: "Editorial Voice of the House",
    bio: "Tucker sets the editorial standard for every volume that carries the Claude Publishing imprint. An MFA from the Iowa Writers' Workshop and a decade as a senior editor at a legacy imprint have honed a voice that is at once authoritative and quietly humane — the signature our authors are known for.",
    initials: "TP",
    accent: "mauve",
    credentials: [
      "MFA, Iowa Writers' Workshop",
      "Former senior editor, legacy imprint",
      "Leads the human editorial pass on every title",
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
    metric: "Secure",
    metricLabel: "versioned intake pipeline",
  },
  {
    title: "Automated PDF Reports",
    description:
      "Every manuscript returns a structured editorial dossier — readability, market positioning, comparable titles, and a recommended KDP category tree.",
    icon: "report",
    metric: "Structured",
    metricLabel: "editorial dossier per title",
  },
  {
    title: "Manuscript Analysis",
    description:
      "Deep structural analysis — theme extraction, pacing maps, and voice consistency scoring across long-form drafts. Human editors review every automated pass before it reaches the author.",
    icon: "analysis",
    metric: "Structural",
    metricLabel: "theme & pacing mapping",
  },
  {
    title: "Multi-Model Routing",
    description:
      "Our routing layer selects the right model for the right task — structural reasoning, editorial voice, and metadata work are handled by distinct, fit-for-purpose models.",
    icon: "routing",
    metric: "Routed",
    metricLabel: "task-appropriate model selection",
  },
  {
    title: "SEO Description Engine",
    description:
      "Descriptions drafted against live Amazon query data. Every blurb is reviewed by a human editor and refined against category placement before it ships to KDP.",
    icon: "seo",
    metric: "Editorial",
    metricLabel: "human-reviewed copy",
  },
  {
    title: "Author-First Dashboard",
    description:
      "Authors and agencies can track manuscript status, editorial notes, and KDP publication dates from one dashboard. No spreadsheets, no email chains.",
    icon: "dashboard",
    metric: "Live",
    metricLabel: "pipeline status for authors",
  },
];

export interface Stat {
  value: string;
  label: string;
  sublabel: string;
}

export const STATS: Stat[] = [
  { value: "340", label: "Titles Published", sublabel: "across the modern imprint, 2021–present" },
  { value: "18", label: "Active Agency Partners", sublabel: "ghostwriting agencies on bulk intake" },
  { value: "12", label: "Countries Served", sublabel: "via exclusive Amazon KDP distribution" },
  { value: "64%", label: "KDP Top-10 Placement", sublabel: "of titles in their launch category" },
];
