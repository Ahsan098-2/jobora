import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink, MapPin, ShieldCheck, WalletCards } from "lucide-react";
import { getJobs, findJob, type Job } from "@/lib/jobs";

export default async function JobDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let jobs: Job[] = [];
  try {
    jobs = await getJobs({ limit: 50 });
  } catch {}
  const job = findJob(jobs, decodeURIComponent(slug));
  if (!job) notFound();
  return (
    <main>
      <nav className="nav shell"><Link href="/" className="brand"><span className="brand-mark">J</span><span>JOBORA</span></Link><div className="nav-links"><Link href="/jobs">Find Jobs</Link><Link href="/companies">Companies</Link><Link href="/career-guide">Career Guide</Link></div><Link href="/jobs" className="sign-in">All jobs</Link></nav>
      <section className="detail shell"><Link href="/jobs" className="back"><ArrowLeft size={16}/> Back to jobs</Link><div className="detail-grid"><article className="detail-main"><div className="detail-source"><ShieldCheck size={16}/> Source: {job.source}</div><h1>{job.title}</h1><h2>{job.company}</h2><div className="detail-meta"><span><MapPin size={16}/>{job.location}</span><span>{job.jobType}</span>{job.salary && <span><WalletCards size={16}/>{job.salary}</span>}</div><div className="detail-content"><h3>About this opportunity</h3><p>{job.description || "The original source did not provide a description."}</p>{job.tags.length > 0 && <><h3>Skills & tags</h3><div className="tags">{job.tags.map(t=><span key={t}>{t}</span>)}</div></>}</div></article><aside className="apply-card"><div className="live-badge"><CheckCircle2 size={14}/> LIVE SOURCE</div><h3>Apply where the job lives</h3><p>Jobora does not collect your application. You will continue to the original job source.</p><a className="apply-button" href={job.applyUrl} target="_blank" rel="noopener noreferrer">View original & apply <ExternalLink size={16}/></a><div className="safe"><ShieldCheck size={17}/><span>Application destination: <strong>{job.source}</strong></span></div></aside></div></section>
    </main>
  );
}
