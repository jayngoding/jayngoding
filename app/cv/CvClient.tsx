"use client";

import { ArrowLeft, Download, Printer } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../components/LanguageProvider";
import LanguageToggle from "../components/LanguageToggle";
import {
  awards,
  educations,
  experiences,
  profile,
  projects,
  skills,
} from "../data/portfolio";

const copy = {
  en: {
    back: "Back to Portfolio",
    download: "Download PDF",
    print: "Print",
    hint: "A4 Preview (210 × 297 mm) · ATS-friendly · Direct PDF download",
    sections: {
      summary: "Summary",
      experience: "Work Experience",
      projects: "Selected Projects",
      education: "Education",
      awards: "Honors & Awards",
      skills: "Technical Skills",
      languages: "Languages",
    },
    summaryText:
      "Backend-focused Software Engineer (3+ years experience) who delivered 9 live enterprise portals, payment gateways, and operational systems—cutting API response times by ~30% and query latency by ~65% for corporate clients. Experienced with Go, Rust, Laravel, Next.js, PostgreSQL, Oracle DB, and Kafka. Open to remote, hybrid, and full-time roles.",
    techLabel: "Technologies:",
    stackLabel: "Stack:",
    gpaLabel: "GPA",
    availability: "Remote / Hybrid / Full-time (UTC+7)",
    location: profile.location,
    languagesValue: profile.languages,
  },
  id: {
    back: "Kembali ke Portfolio",
    download: "Unduh PDF",
    print: "Cetak",
    hint: "Preview A4 (210 × 297 mm) · Ramah ATS · Unduh PDF langsung",
    sections: {
      summary: "Ringkasan Profesional",
      experience: "Pengalaman Kerja",
      projects: "Proyek Pilihan",
      education: "Pendidikan",
      awards: "Penghargaan & Prestasi",
      skills: "Keahlian Teknis",
      languages: "Bahasa",
    },
    summaryText:
      "Software Engineer berfokus backend (pengalaman 3+ tahun) yang telah merilis 9 portal enterprise, payment gateway, dan sistem operasional aktif—memangkas waktu respons API hingga ~30% dan latensi query hingga ~65% untuk klien korporat. Terampil dengan Go, Rust, Laravel, Next.js, PostgreSQL, Oracle DB, dan Kafka. Terbuka untuk posisi remote, hybrid, dan full-time.",
    techLabel: "Teknologi:",
    stackLabel: "Stack:",
    gpaLabel: "IPK",
    availability: "Remote / Hybrid / Full-time (WIB)",
    location: "Jakarta Selatan, Indonesia",
    languagesValue: profile.languagesId,
  },
} as const;

export default function CvClient() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const siteHost = profile.siteUrl.replace(/^https?:\/\//, "");

  const handlePrint = () => {
    const previousTitle = document.title;
    document.title = `Aldi-Jaya-Mulyana-CV-${lang.toUpperCase()}`;
    window.print();
    setTimeout(() => {
      document.title = previousTitle;
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#e9e9e6] text-zinc-900 dark:bg-[#0b0b0d] print:bg-white">
      {/* Toolbar — hidden when printing */}
      <div className="print:hidden sticky top-0 z-40 border-b border-zinc-200/80 bg-[#fafaf9]/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#0e0e10]/90">
        <div className="mx-auto flex h-14 max-w-[210mm] items-center justify-between gap-3 px-4 sm:px-0">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">{t.back}</span>
            <span className="sm:hidden">Back</span>
          </Link>

          <div className="flex items-center gap-2">
            <LanguageToggle />

            <a
              href={`/api/cv?lang=${lang}`}
              download={`Aldi-Jaya-Mulyana-CV-${lang.toUpperCase()}.pdf`}
              className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <Download size={13} />
              {t.download}
            </a>

            <button
              type="button"
              onClick={handlePrint}
              className="hidden items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:inline-flex"
            >
              <Printer size={13} />
              {t.print}
            </button>
          </div>
        </div>
      </div>

      <p className="print:hidden px-4 pt-4 text-center font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
        {t.hint}
      </p>

      {/* Exact A4 (210mm × 297mm) ATS Resume Sheet */}
      <main className="overflow-x-auto px-4 py-6 print:overflow-visible print:p-0">
        <article className="cv-sheet mx-auto bg-white text-zinc-900 shadow-[0_8px_32px_rgba(0,0,0,0.12)] ring-1 ring-zinc-300/80 print:shadow-none print:ring-0">
          {/* HEADER */}
          <header className="border-b-[1.5px] border-zinc-900 pb-2.5 text-center">
            <h1 className="text-[20px] font-bold leading-tight tracking-tight text-zinc-950">
              {profile.name.toUpperCase()}
            </h1>
            <p className="mt-0.5 text-[11px] font-semibold text-zinc-800">
              {profile.role} · {t.availability}
            </p>
            <p className="mt-1 flex flex-wrap items-center justify-center gap-x-2 text-[9.5px] text-zinc-700">
              <span>{t.location}</span>
              <span aria-hidden="true">|</span>
              <a
                href={`mailto:${profile.email}`}
                className="underline decoration-zinc-400 underline-offset-2"
              >
                {profile.email}
              </a>
              <span aria-hidden="true">|</span>
              <a
                href={profile.whatsapp}
                className="underline decoration-zinc-400 underline-offset-2"
              >
                {profile.whatsappDisplay}
              </a>
            </p>
            <p className="mt-0.5 flex flex-wrap items-center justify-center gap-x-2 text-[9.5px] text-zinc-700">
              <a
                href={profile.linkedin}
                className="underline decoration-zinc-400 underline-offset-2"
              >
                {profile.linkedinHandle}
              </a>
              <span aria-hidden="true">|</span>
              <a
                href={profile.github}
                className="underline decoration-zinc-400 underline-offset-2"
              >
                {profile.githubHandle}
              </a>
              <span aria-hidden="true">|</span>
              <a
                href={profile.siteUrl}
                className="underline decoration-zinc-400 underline-offset-2"
              >
                {siteHost}
              </a>
            </p>
          </header>

          {/* SUMMARY */}
          <section className="cv-section mt-3.5">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.summary}
            </h2>
            <p className="mt-1 text-[9.75px] leading-[1.38] text-zinc-800">
              {t.summaryText}
            </p>
          </section>

          {/* WORK EXPERIENCE */}
          <section className="cv-section mt-2.5">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.experience}
            </h2>
            <div className="mt-1 space-y-1.5">
              {experiences.map((exp) => (
                <div
                  key={`${exp.company}-${exp.role}-${exp.period}`}
                  className="cv-item"
                >
                  <div className="flex items-baseline justify-between gap-x-4">
                    <h3 className="text-[10.5px] font-bold text-zinc-950">
                      {lang === "en" ? exp.role : exp.roleId}
                    </h3>
                    <span className="shrink-0 text-[9.5px] font-medium text-zinc-700">
                      {lang === "en" ? exp.period : exp.periodId}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-x-4 text-[9.5px] text-zinc-700">
                    <span>
                      {exp.company} — {lang === "en" ? exp.type : exp.typeId}
                    </span>
                    <span className="shrink-0">
                      {lang === "en" ? exp.location : exp.locationId}
                    </span>
                  </div>
                  <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[9.5px] leading-[1.34] text-zinc-800">
                    {(lang === "en" ? exp.bullets : exp.bulletsId).map(
                      (bullet) => (
                        <li key={bullet}>{bullet}</li>
                      )
                    )}
                    <li>
                      <span className="font-semibold text-zinc-900">
                        {t.techLabel}
                      </span>{" "}
                      {exp.stack.join(", ")}
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* SELECTED PROJECTS */}
          <section className="cv-section mt-2.5">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.projects}
            </h2>
            <div className="mt-1 space-y-1">
              {projects.map((project) => (
                <div
                  key={project.name}
                  className="cv-item text-[9.2px] leading-[1.3]"
                >
                  <div className="flex items-baseline justify-between gap-x-3">
                    <h3 className="font-bold text-zinc-950">
                      {project.name}{" "}
                      <span className="font-normal text-zinc-600">
                        ({lang === "en" ? project.category : project.categoryId})
                      </span>
                    </h3>
                    <a
                      href={project.url}
                      className="shrink-0 text-[9px] text-zinc-600 underline decoration-zinc-300 underline-offset-2"
                    >
                      {project.host}
                    </a>
                  </div>
                  <p className="text-zinc-800">
                    {lang === "en"
                      ? project.description
                      : project.descriptionId}{" "}
                    <span className="text-zinc-600">
                      {t.stackLabel} {project.stack.join(", ")}.
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* EDUCATION */}
          <section className="cv-section mt-2.5">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.education}
            </h2>
            <div className="mt-1.5 space-y-1">
              {educations.map((edu) => (
                <div
                  key={edu.institution}
                  className="flex items-baseline justify-between gap-x-4 text-[9.5px]"
                >
                  <div>
                    <h3 className="inline font-bold text-zinc-950">
                      {edu.institution}
                    </h3>{" "}
                    <span className="text-zinc-800">
                      — {lang === "en" ? edu.degree : edu.degreeId} ({t.gpaLabel}:{" "}
                      {edu.gpa}/4.00)
                    </span>
                  </div>
                  <span className="shrink-0 font-medium text-zinc-700">
                    {lang === "en" ? edu.period : edu.periodId}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* AWARDS */}
          <section className="cv-section mt-2.5">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.awards}
            </h2>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9.5px] leading-[1.34] text-zinc-800">
              {awards.map((award) => (
                <li key={award.title}>
                  <span className="font-bold text-zinc-950">
                    {lang === "en" ? award.title : award.titleId}
                  </span>{" "}
                  — {lang === "en" ? award.issuer : award.issuerId} (
                  {lang === "en" ? award.date : award.dateId}).{" "}
                  <span className="text-zinc-700">
                    {lang === "en" ? award.detail : award.detailId}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* SKILLS & LANGUAGES */}
          <section className="cv-section mt-2.5">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.skills}
            </h2>
            <div className="mt-1 space-y-0.5 text-[9.5px] leading-[1.38] text-zinc-800">
              {skills.map((group) => (
                <p key={group.category}>
                  <span className="font-bold text-zinc-950">
                    {lang === "en" ? group.category : group.categoryId}:
                  </span>{" "}
                  {group.items.join(", ")}
                </p>
              ))}
              <p>
                <span className="font-bold text-zinc-950">
                  {t.sections.languages}:
                </span>{" "}
                {t.languagesValue}
              </p>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
