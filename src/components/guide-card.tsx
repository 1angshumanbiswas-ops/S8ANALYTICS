// Free downloadable/interactive guide, shown on the catalogue under its category.
// The guide itself is a static page in /public/guides/<slug>/ (opens in a new tab).

export interface Guide {
  slug: string;
  title: string;
  blurb: string;
  categoryId: string;
  pdfFile: string;
  icon?: string; // optional app icon shown on this card only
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

export function GuideCard({ guide }: { guide: Guide }) {
  const href = `/guides/${guide.slug}/index.html`;
  return (
    <div className="group relative flex flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-300 hover:shadow">
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Sovereign Eight Analytics" className="h-14 w-auto" />
        {/* S8 mark, same badge as the site header */}
        <span aria-hidden className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-[#152A4A]">
          <span className="absolute inset-0 bg-[#2E9C90]" style={{ clipPath: "polygon(100% 0, 100% 100%, 35% 100%)" }} />
          <span className="relative z-10 flex h-full w-full items-center justify-center text-sm font-bold tracking-tight text-white">S8</span>
        </span>
      </div>
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-emerald-700">Free guide</p>
      <div className="mt-1 flex items-center gap-3">
        {guide.icon && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/guides/${guide.slug}/${guide.icon}`} alt="Claude Duet app icon" className="h-12 w-12 shrink-0 rounded-xl" />
        )}
        <h3 className="font-semibold text-slate-900">
          <a href={href} target="_blank" rel="noopener" className="after:absolute after:inset-0 after:content-['']">
            {guide.title}
          </a>
        </h3>
      </div>
      <p className="mt-2 text-sm text-slate-600">{guide.blurb}</p>
      <div className="mt-3 flex items-baseline gap-3">
        <span className="font-semibold text-emerald-700">Free</span>
        <span className="text-sm text-emerald-800 underline-offset-2 group-hover:underline">Open the guide →</span>
      </div>
      <a
        href={`/guides/${guide.slug}/${guide.pdfFile}`}
        target="_blank"
        rel="noopener"
        className="relative z-10 mt-2 w-fit text-sm text-slate-500 underline hover:text-emerald-800"
      >
        Download PDF
      </a>
      {guide.icon && (
        <p className="mt-3 text-xs text-slate-400">
          Independent guide by S8 Analytics. Claude and Claude Duet are products of Anthropic; not affiliated or endorsed.
        </p>
      )}
    </div>
  );
}
