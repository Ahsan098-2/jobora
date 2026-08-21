import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Jobora | Find work worth waking up for", template: "%s | Jobora" },
  description: "Search live job opportunities from trusted job sources and apply where the job actually lives.",
  robots: { index: true, follow: true },
  openGraph: { title: "Jobora | Find work worth waking up for", description: "Live jobs, transparent sources, direct application paths.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (<html lang="en"><body>{children}</body></html>);
}