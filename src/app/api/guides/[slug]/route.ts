import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireUser } from "@/lib/verify-auth";
import { GUIDES } from "@/lib/guides";

export const runtime = "nodejs";

// Serves a guide's HTML or PDF from /private-guides, only to a signed-in learner.
export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const user = await requireUser(req);
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug); // whitelist: never build a path from raw input
  if (!guide) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const wantsPdf = req.nextUrl.searchParams.get("file") === "pdf";
  const name = wantsPdf ? guide.pdfFile : "index.html";
  let data: Buffer;
  try {
    data = await fs.readFile(path.join(process.cwd(), "private-guides", guide.slug, name));
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const headers: Record<string, string> = {
    "Content-Type": wantsPdf ? "application/pdf" : "text/html; charset=utf-8",
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex, nofollow",
  };
  if (wantsPdf) headers["Content-Disposition"] = `attachment; filename="${guide.pdfFile}"`;
  return new NextResponse(new Uint8Array(data), { status: 200, headers });
}
