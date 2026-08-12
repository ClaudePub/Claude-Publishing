/**
 * HeritageTimeline — RE-EXPORT of the canonical HeritageLineage component.
 *
 * This file previously contained a duplicate, contradictory timeline
 * (different milestones, fabricated stats, "Project Manager" title for
 * Andrew Marsh, "algorithmic dominance" copy). It has been replaced by a
 * thin re-export so any existing imports — notably `src/app/page.tsx` —
 * keep compiling but render the single canonical timeline defined in
 * `heritage-lineage.tsx`.
 *
 * If you are looking for the timeline implementation, see
 * `src/components/site/heritage-lineage.tsx`.
 *
 * Task ID 5 (heritage-page).
 */
export { HeritageLineage as HeritageTimeline } from "./heritage-lineage";
export { HeritageLineage as default } from "./heritage-lineage";
