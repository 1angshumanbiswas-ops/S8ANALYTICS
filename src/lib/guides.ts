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

// The Claude Duet guide moved to Topmate as a paid PDF, so there are no free guides right now.
// Leaving this list empty hides the "Free guides" section and the /guides pages; /api/guides returns 404.
// To add a free guide again, put its files in /private-guides/<slug>/ and add an entry here.
export const GUIDES: Guide[] = [];
