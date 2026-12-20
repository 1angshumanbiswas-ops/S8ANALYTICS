// Guides for signed-in learners. The files live in /private-guides/<slug>/ (NOT in /public), and
// are only served by /api/guides/<slug> after the visitor's Firebase sign-in token is verified.

export interface Guide {
  slug: string;
  title: string;
  blurb: string;
  categoryId: string;
  pdfFile: string;
  icon?: string; // optional app icon shown on this card only (kept in /public/guides/<slug>/)
  note?: string; // optional small disclaimer shown under the card
}

// Guides for signed-in learners. The Claude Duet guide moved to Topmate as a paid PDF.
// An empty list hides the guides section and the /guides pages; /api/guides returns 404.
// To add a guide, put its files in /private-guides/<slug>/ (index.html + the PDF) and add an entry here.
export const GUIDES: Guide[] = [
  {
    slug: "chatgpt-for-students",
    title: "ChatGPT for Students",
    blurb:
      "A 9-module workbook for college beginners: write precise prompts, check claims against sources, and defend a short project in your own words.",
    categoryId: "ai",
    pdfFile: "ChatGPT-for-Students.pdf",
    note: "Independent workbook by S8 Analytics. ChatGPT is an OpenAI name; not affiliated or endorsed.",
  },
];
