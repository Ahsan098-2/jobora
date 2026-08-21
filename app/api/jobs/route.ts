import { NextRequest, NextResponse } from "next/server";
import { getJobs } from "@/lib/jobs";
export async function GET(req: NextRequest) {
  try { const { searchParams } = new URL(req.url); const search = searchParams.get("search") || undefined; const location = searchParams.get("location") || undefined; const limit = Math.min(Number(searchParams.get("limit") || 20), 50); const jobs = await getJobs({ search, location, limit }); return NextResponse.json({ jobs, source: "Arbeitnow", live: true }); }
  catch { return NextResponse.json({ jobs: [], live: false, error: "Live job source is temporarily unavailable." }, { status: 503 }); }
}