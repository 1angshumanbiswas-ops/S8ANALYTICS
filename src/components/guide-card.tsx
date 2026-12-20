"use client";

import { useState } from "react";
import type { User } from "firebase/auth";
import { useAuth } from "@/lib/auth-context";
import { GUIDES, type Guide } from "@/lib/guides";

// Fetches the PDF with the learner's sign-in token (the file is not publicly reachable) and saves it.
export async function downloadGuidePdf(user: User, guide: Guide) {
  const token = await user.getIdToken();
  const res = await fetch(`/api/guides/${guide.slug}?file=pdf`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error("Could not load the PDF. Please sign in again and retry.");
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement("a");
  a.href = url;
  a.download = guide.pdfFile;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export function GuideCard({ guide }: { guide: Guide }) {
  const { user } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const href = `/guides/${guide.slug}`;

  async function onDownload() {
    if (!user) return;
    setError(null);
    try {
      await downloadGuidePdf(user, guide);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Download failed");
    }
  }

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
      <button
        type="button"
        onClick={onDownload}
        className="relative z-10 mt-2 w-fit text-left text-sm text-slate-500 underline hover:text-emerald-800"
      >
        Download PDF
      </button>
      {error && <p className="relative z-10 mt-1 text-xs text-red-600">{error}</p>}
      {guide.icon && (
        <p className="mt-3 text-xs text-slate-400">
          Independent guide by S8 Analytics. Claude and Claude Duet are products of Anthropic; not affiliated or endorsed.
        </p>
      )}
    </div>
  );
}

// Shows the free guides for a category, but only to signed-in learners. Signed-out visitors see nothing.
export function GuideSection({ categoryId }: { categoryId: string }) {
  const { user, loading } = useAuth();
  const guides = GUIDES.filter((g) => g.categoryId === categoryId);
  if (loading || !user || guides.length === 0) return null;
  return (
    <section aria-label="Free guides" className="mt-8">
      <h2 className="text-lg font-bold text-slate-900">Free guides</h2>
      <p className="mb-3 text-xs text-slate-500">
        {guides.length} {guides.length === 1 ? "guide" : "guides"}, free for signed-in learners
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <GuideCard key={g.slug} guide={g} />
        ))}
      </div>
    </section>
  );
}
