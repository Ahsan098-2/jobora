import Link from "next/link";
export default function NotFound() {
  return <main className="not-found"><h1>Job not found</h1><p>This listing may have expired or is no longer available from the live source.</p><Link href="/jobs">Back to live jobs</Link></main>;
}