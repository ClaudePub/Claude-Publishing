import { SHOWCASE_BOOKS } from "@/lib/books";

/**
 * JSON-LD Structured Data for SEO rich results.
 *
 * Renders <script type="application/ld+json"> tags for:
 *   - Organization schema (honest: digital imprint, founded 2021)
 *   - WebSite schema (search action)
 *   - Book schemas (catalogue ID as `sku`, no ISBN, no fabricated awards)
 *   - FAQPage schema (mirrors the FAQ component's questions)
 *   - BreadcrumbList schema (real pages only)
 *
 * Honesty policy: no fabricated founding dates, no fake address, no fake
 * social URLs, no fake ISBNs, no fake awards. See /agent-ctx/4a-data-reconciler.md
 * for the canonical data decisions.
 *
 * This is a server component — no "use client".
 */

const FAQ_ITEMS = [
  {
    q: "How many editorial passes does each manuscript receive?",
    a: "Every manuscript goes through three signed human passes: structural, line, and copy/proof. Automated analysis supports the editors — it does not replace them. No manuscript ships without an editorial dossier signed off in writing.",
  },
  {
    q: "Will AI replace the editor's role in your process?",
    a: "No. AI handles analysis at scale — voice consistency scoring, structural mapping, comparable-title matching. The editorial judgement — what to keep, what to cut, what to defend — remains with Tucker Peterson, our Lead Editor, and his team.",
  },
  {
    q: "Why exclusive Amazon KDP distribution? Why not multi-platform?",
    a: "Amazon KDP commands the largest share of the digital book market in our target territories, and exclusive distribution unlocks KDP Select benefits — higher royalty rates and Kindle Unlimited visibility. We pursue depth over breadth on the dominant channel rather than dilute focus across many.",
  },
  {
    q: "Do you ever publish outside Amazon KDP?",
    a: "By exception only, on the Imprint tier, and only when an institution has an existing distribution agreement we are contractually bound to honour. The default pipeline is KDP-exclusive.",
  },
  {
    q: "What's the minimum volume to qualify for the Agency tier?",
    a: "Agency tier is built for ghostwriting agencies submitting multiple manuscripts per quarter. Author tier is per-manuscript and suits individual authors. The editorial desk can advise on which tier fits during onboarding.",
  },
  {
    q: "How quickly can we onboard?",
    a: "Author tier: same business day. Agency tier: a few business days to set up the dedicated programme manager and shared channel. Imprint tier: longer, depending on custom voice work and on-prem vault provisioning.",
  },
  {
    q: "Which AI models do you actually use, and why?",
    a: "We build on Amazon KDP for distribution, OpenRouter for routing, DeepSeek for structural reasoning, Anthropic Claude for editorial voice, Stripe for payments, and Vercel for hosting. Each model is selected for the task it is fit for; human editors review every automated pass before it reaches the author.",
  },
  {
    q: "How is my manuscript data protected?",
    a: "Manuscripts are encrypted in transit and at rest. We never train public models on your manuscripts, and we do not retain submitted work beyond what is required to deliver the editorial pipeline. Imprint tier offers additional data-handling arrangements for institutions with specific residency requirements.",
  },
];

export function StructuredData() {
  // ── Organization Schema (honest) ────────────────────────────────────
  // Claude Publishing is the modern digital imprint, founded 2021 as a
  // continuation of Claude Kendall & Co. (1923–~2010). No fake address,
  // no fake employee count, no fake social URLs.
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Claude Publishing",
    alternateName: "Claude Kendall & Co. (predecessor, est. 1923)",
    description:
      "An independent digital publishing imprint continuing the editorial tradition of Claude Kendall & Co. (est. 1923). We publish literary fiction, memoir, and narrative nonfiction for Amazon KDP.",
    url: "https://claudepublishing.com",
    logo: "https://claudepublishing.com/logo.svg",
    foundingDate: "2021",
    founder: {
      "@type": "Person",
      name: "Andrew Marsh",
    },
    predecessorOf: {
      "@type": "Organization",
      name: "Claude Kendall & Co.",
      foundingDate: "1923",
      founder: {
        "@type": "Person",
        name: "Claude Kendall",
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "editorial@claudepublishing.com",
      contactType: "editorial",
    },
  };

  // ── WebSite Schema (SearchAction) ────────────────────────────────────
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Claude Publishing",
    url: "https://claudepublishing.com",
    description:
      "An independent digital publishing imprint continuing the editorial tradition of Claude Kendall & Co. (est. 1923).",
    publisher: {
      "@type": "Organization",
      name: "Claude Publishing",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: "https://claudepublishing.com/?search={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  // ── Book Schemas (one per showcase title) ───────────────────────────
  // NO isbn field (we do not fabricate ISBNs). The internal catalogue ID
  // is exposed as `sku`. NO award field (we do not fabricate awards).
  const books = SHOWCASE_BOOKS.map((book) => ({
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: {
      "@type": "Person",
      name: book.author,
    },
    genre: book.genre,
    description: book.synopsis,
    publisher: {
      "@type": "Organization",
      name: "Claude Publishing",
    },
    bookFormat: "EBook",
    inLanguage: "en",
    sku: book.catalogId,
    datePublished: book.released,
  }));

  // ── FAQPage Schema (mirrors FAQ component) ──────────────────────────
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

  // ── BreadcrumbList Schema (real pages only) ─────────────────────────
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://claudepublishing.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Catalogue",
        item: "https://claudepublishing.com/#catalogue",
      },
    ],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
    </>
  );
}
