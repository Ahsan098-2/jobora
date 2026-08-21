import { getJobs, type Job } from "@/lib/jobs";
import SearchResults from "@/components/SearchResults";

export default async function JobsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const search = typeof params.search === "string" ? params.search : undefined;
  const location = typeof params.location === "string" ? params.location : undefined;
  let jobs: Job[] = [];
  let unavailable = false;
  try {
    jobs = await getJobs({ search, location, limit: 30 });
  } catch {
    unavailable = true;
  }
  return <main><SearchResults initialJobs={jobs} initialSearch={search || ""} initialLocation={location || ""} unavailable={unavailable} /></main>;
}
