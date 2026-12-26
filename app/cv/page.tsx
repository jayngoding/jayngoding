import type { Metadata } from "next";
import { profile } from "../data/portfolio";
import CvClient from "./CvClient";

const cvDescription = `Bilingual (EN/ID) ATS-friendly Software Engineer CV of ${profile.name} (${profile.username}). Experienced in Go, Rust, Laravel, Next.js, Svelte, Vue.js, PostgreSQL, Oracle DB, and Kafka.`;

export const metadata: Metadata = {
  title: "Curriculum Vitae (ATS)",
  description: cvDescription,
  alternates: {
    canonical: "/cv",
  },
  openGraph: {
    title: `${profile.name} — Curriculum Vitae (ATS)`,
    description: cvDescription,
    url: `${profile.siteUrl}/cv`,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Curriculum Vitae (ATS)`,
    description: cvDescription,
  },
};

export default function CvPage() {
  return <CvClient />;
}
