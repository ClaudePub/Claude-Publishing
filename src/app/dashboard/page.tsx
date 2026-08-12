import type { Metadata } from "next";
import { SectionLayout } from "@/components/site/section-layout";
import { Dashboard } from "@/components/site/dashboard";

export const metadata: Metadata = {
  title: "Manuscript Workspace",
  description:
    "Submit and track your manuscript through Claude Publishing's editorial pipeline.",
  alternates: {
    canonical: "https://claudepublishing.com/dashboard",
  },
  openGraph: {
    title: "Manuscript Workspace — Claude Publishing",
    description:
      "Submit and track your manuscript through Claude Publishing's editorial pipeline.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

/**
 * /dashboard — the manuscript workspace.
 *
 * Server component that renders the shared SectionLayout chrome
 * (Header / Footer / LoadingScreen / IntakePopup / CursorGlow /
 * ScrollProgress / BackToTop) plus the client-side Dashboard
 * component, which gates itself behind a one-time editorial intake
 * form (persisted via localStorage `cp-intake-completed`).
 */
export default function DashboardPage() {
  return (
    <SectionLayout>
      <Dashboard />
    </SectionLayout>
  );
}
