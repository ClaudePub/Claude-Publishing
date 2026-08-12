import { SHOWCASE_BOOKS } from "@/lib/books";

/**
 * JSON-LD Structured Data for SEO rich results.
 *
 * Renders <script type="application/ld+json"> tags for:
 *   - Organization schema (corporate entity)
 *   - WebSite schema (search action)
 *   - Book schema (all 12 showcase titles)
 *   - FAQPage schema (FAQ section)
 *
 * This is a server component — no "use client".
 */

const FAQ_ITEMS = [
  {
    q: "How does Claude Publishing differ from traditional publishers?",
    a: "We combine a century-old editorial ethos with proprietary AI. Every manuscript is analysed by our multi-model router (DeepSeek, Claude, GPT-4o), receives three human editorial passes, and is distributed exclusively through Amazon KDP for maximum algorithmic placement.",
  },
  {
    q: "Why exclusive Amazon KDP distribution?",
    a: "Amazon commands 80%+ of the ebook market in our target territories. Exclusive distribution unlocks KDP Select benefits — higher royalty rates, Kindle Unlimited visibility, and promotional tools — that fragmented distribution cannot match.",
  },
  {
    q: "What is the SEO Description Engine?",
    a: "Our proprietary engine engineers book descriptions against live Amazon query data. Every blurb is A/B seeded for algorithmic placement before it ships to KDP. 81% of our 2024 launches achieved Top-3 placement in their categories.",
  },
  {
    q: "How long does the editorial process take?",
    a: "Eighteen measured days from submission to KDP launch. Day 0–1: intake. Day 1–3: AI analysis. Day 3–14: three editorial passes. Day 14–16: SEO description engineering. Day 16–18: KDP launch.",
  },
  {
    q: "Can agencies submit multiple manuscripts?",
    a: "Yes. Agency-tier partners submit through bulk intake with dedicated programme management, priority editorial lanes, and consolidated reporting. We currently process 500+ manuscripts per month per agency.",
  },
  {
    q: "What AI models do you use?",
    a: "Our proprietary router selects the optimal model per task: DeepSeek for structural reasoning, Claude for editorial voice, GPT-4o for metadata at scale, and OpenRouter for task routing. Seven models are in active rotation.",
  },
  {
    q: "How do you protect author voice?",
    a: "Voice integrity is our first editorial principle. Our AI analysis includes a 94.2%-accuracy voice-consistency score, and every structural recommendation is reviewed by a human editor before it reaches the author.",
  },
  {
    q: "What are the partnership tiers?",
    a: "Author tier for individual submissions, Agency tier for multi-title programmes with bulk intake and dedicated management, and Imprint tier for white-label publishing with custom branding and API access.",
  },
];

export function StructuredData() {
  // ── Organization Schema ──────────────────────────────────────────────
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Claude Publishing",
    description:
      "An elite digital publishing house distributing exclusively through Amazon KDP. A century-old editorial ethos, executed with proprietary AI.",
    url: "https://claudepublishing.com",
    logo: "https://claudepublishing.com/logo.svg",
    foundingDate: "2019",
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      minValue: 50,
      maxValue: 100,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "1 Rockefeller Plaza",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10020",
      addressCountry: "US",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "editorial@claudepublishing.com",
      telephone: "+1-212-555-0148",
      contactType: "editorial",
    },
    sameAs: [
      "https://linkedin.com/company/claudepublishing",
      "https://twitter.com/claudepub",
      "https://github.com/claudepublishing",
    ],
  };

  // ── WebSite Schema (SearchAction) ────────────────────────────────────
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Claude Publishing",
    url: "https://claudepublishing.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://claudepublishing.com/?search={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  // ── Book Schemas (one per showcase title) ────────────────────────────
  const books = SHOWCASE_BOOKS.map((book) => ({
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: {
      "@type": "Person",
      name: book.author,
    },
    genre: book.genre,
    description: book.pull,
    publisher: {
      "@type": "Organization",
      name: "Claude Publishing",
    },
    bookFormat: "EBook",
    inLanguage: "en",
  }));

  // ── FAQPage Schema ──────────────────────────────────────────────────
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(books) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
    </>
  );
}
