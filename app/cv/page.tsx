import type { Metadata } from "next";
import { profile } from "../data/portfolio";
import CvClient from "./CvClient";

export const metadata: Metadata = {
  title: "Curriculum Vitae (ATS)",
  description: `Bilingual (EN/ID) ATS-friendly Software Engineer resume for ${profile.name}.`,
  alternates: {
    canonical: "/cv",
  },
};

export default function CvPage() {
  return <CvClient />;
}
