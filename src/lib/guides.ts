// Free guides for signed-in learners. The files live in /private-guides/<slug>/ (NOT in /public), and
// are only served by /api/guides/<slug> after the visitor's Firebase sign-in token is verified.

export interface Guide {
  slug: string;
  title: string;
  blurb: string;
  categoryId: string;
  pdfFile: string;
  icon?: string; // optional app icon shown on this card only (kept in /public/guides/<slug>/)
}

export const GUIDES: Guide[] = [
  {
    slug: "claude-duet-90-day-tracker",
    title: "Claude Duet learning Guide",
    blurb: "Build a 90-day progress tracker that comes to you: anchor, measure, nudge and review, with copy-ready prompts. About 60 minutes, no code.",
    categoryId: "ai",
    pdfFile: "Claude-Duet-90-Day-Tracker-Guide.pdf",
    icon: "claude-duet-icon.png",
  },
];
