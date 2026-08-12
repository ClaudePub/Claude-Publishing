/**
 * Milestones — RE-EXPORT of the canonical HeritageLineage component.
 *
 * This file previously contained a triplicate timeline with a different
 * founder (Edmund Claude), a different founding year (1924), fabricated
 * stats ("200+ institutional partners", "94.2% KDP Top-3 placement rate",
 * "100 years of editorial excellence"), and a horizontal-scroll layout
 * that conflicted with the canonical zig-zag timeline. It has been
 * replaced by a thin re-export so any existing imports — notably
 * `src/app/page.tsx` — keep compiling but render the single canonical
 * timeline defined in `heritage-lineage.tsx`.
 *
 * If you are looking for the timeline implementation, see
 * `src/components/site/heritage-lineage.tsx`.
 *
 * Task ID 5 (heritage-page).
 */
export { HeritageLineage as Milestones } from "./heritage-lineage";
export { HeritageLineage as default } from "./heritage-lineage";
