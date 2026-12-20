"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { GUIDES } from "@/lib/guides";
import { downloadGuidePdf } from "@/components/guide-card";

// Opens a free guide inside the site, for signed-in learners only. The guide's HTML is fetched with the
// learner's sign-in token and shown in a sandboxed frame, so the file is never publicly reachable.
export default function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { user, loading } = useAuth();
  const guide = GUIDES.find((g) => g.slug === slug);
  const [html, setHtml] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !guide) return;
    let cancelled = false;
    (async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch(`/api/guides/${guide.slug}`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) throw new Error("Could not load this guide.");
        const text = await res.text();
        if (!cancelled) setHtml(text);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Could not load this guide.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user, guide]);

  if (!guide) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16">
        <h1 className="text-2xl font-semibold text-slate-900">Guide not found</h1>
        <Link href="/ai" className="mt-4 inline-block text-emerald-700 underline">Back to the AI Academy</Link>
      </main>
    );
  }
  if (loading) {
    return <main className="mx-auto max-w-xl px-6 py-16 text-sm text-slate-500">Loading…</main>;
  }
  if (!user) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16">
        <h1 className="text-2xl font-semibold text-slate-900">{guide.title}</h1>
        <p className="mt-3 text-slate-600">This free guide is for signed-in learners. Sign in or create a free account to open it.</p>
        <div className="mt-6 flex gap-3">
          <Link href={`/sign-in?next=/guides/${guide.slug}`} className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800">Sign in</Link>
          <Link href={`/sign-up?next=/guides/${guide.slug}`} className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-emerald-300">Sign up</Link>
        </div>
      </main>
    );
  }
  return (
    <main>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-2 text-sm">
        <Link href="/ai" className="text-emerald-800 underline-offset-2 hover:underline">← AI Academy</Link>
        <button
          type="button"
          onClick={() => downloadGuidePdf(user, guide).catch((e) => setError(e instanceof Error ? e.message : "Download failed"))}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-slate-700 hover:border-emerald-300"
        >
          Download PDF
        </button>
      </div>
      {error && <p className="mx-auto max-w-6xl px-6 text-sm text-red-600">{error}</p>}
      {html ? (
        <iframe
          title={guide.title}
          srcDoc={html}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          allow="clipboard-write"
          className="block h-[calc(100vh-7.5rem)] w-full border-0"
        />
      ) : (
        !error && <p className="mx-auto max-w-6xl px-6 py-10 text-sm text-slate-500">Loading the guide…</p>
      )}
    </main>
  );
}
