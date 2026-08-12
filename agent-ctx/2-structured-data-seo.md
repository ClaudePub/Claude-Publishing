# Task 2 — JSON-LD Structured Data for SEO

## Summary
Added production-quality JSON-LD structured data to the Claude Publishing page for SEO rich results.

## Files Created
- `/src/components/site/structured-data.tsx` — Server component with 4 JSON-LD schemas (Organization, WebSite, Book ×12, FAQPage)

## Files Modified
- `/src/app/page.tsx` — Imported and rendered `StructuredData` before `ScrollProgress`
- `/src/app/layout.tsx` — Added `alternates.canonical` metadata
- `/worklog.md` — Appended task record

## Schemas Rendered
1. **Organization** — Full corporate entity with address, contact, social profiles
2. **WebSite** — SearchAction for sitelinks search box
3. **Book** × 12 — One per showcase title from SHOWCASE_BOOKS
4. **FAQPage** — 8 questions matching the FAQ component

## Status
✅ Complete — lint clean, all schemas valid per schema.org spec
