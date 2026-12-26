"use client";

import { ArrowLeft, Printer } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  educations,
  experiences,
  profile,
  projects,
  skills,
} from "../data/portfolio";

type Lang = "en" | "id";

const copy = {
  en: {
    back: "Back to Portfolio",
    print: "Print / Save PDF",
    hint: "ATS-friendly · 1-page A4 · Switch language before printing",
    sections: {
      summary: "Summary",
      experience: "Work Experience",
      projects: "Selected Projects",
      education: "Education",
      skills: "Technical Skills",
      languages: "Languages",
    },
    summaryText:
      "Software Engineer focused on backend systems, REST APIs, and full-stack web applications using Go, Rust, Laravel, Node.js, Next.js, Svelte, Vue.js, TypeScript, PostgreSQL, Oracle DB, and Kafka. Experienced delivering enterprise portals, payment gateways, and internal operations platforms. Open to remote, hybrid, and full-time roles.",
    techLabel: "Technologies:",
    stackLabel: "Stack:",
    gpaLabel: "GPA",
    availability: "Remote / Hybrid / Full-time (UTC+7)",
    location: profile.location,
    languagesValue: profile.languages,
  },
  id: {
    back: "Kembali ke Portfolio",
    print: "Cetak / Simpan PDF",
    hint: "Ramah ATS · 1 Halaman A4 · Pilih bahasa sebelum cetak",
    sections: {
      summary: "Ringkasan Profesional",
      experience: "Pengalaman Kerja",
      projects: "Proyek Pilihan",
      education: "Pendidikan",
      skills: "Keahlian Teknis",
      languages: "Bahasa",
    },
    summaryText:
      "Software Engineer yang berfokus pada pengembangan backend, REST API, dan aplikasi web full-stack menggunakan Go, Rust, Laravel, Node.js, Next.js, Svelte, Vue.js, TypeScript, PostgreSQL, Oracle DB, dan Kafka. Berpengalaman mengerjakan portal enterprise, payment gateway, dan sistem operasional perusahaan. Terbuka untuk posisi remote, hybrid, maupun full-time.",
    techLabel: "Teknologi:",
    stackLabel: "Stack:",
    gpaLabel: "IPK",
    availability: "Remote / Hybrid / Full-time (WIB)",
    location: "Jakarta Selatan, Indonesia",
    languagesValue: profile.languagesId,
  },
} as const;

export default function CvClient() {
  const [lang, setLang] = useState<Lang>("en");
  const t = copy[lang];

  return (
    <div className="min-h-screen bg-[#f4f4f2] text-zinc-900 dark:bg-[#0e0e10] print:bg-white">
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

          <div className="flex items-center gap-2.5">
            {/* Language toggle for global (EN) vs Indonesia (ID) HRD */}
            <div
              role="group"
              aria-label="CV Language"
              className="inline-flex rounded-md border border-zinc-300 bg-white p-0.5 dark:border-zinc-700 dark:bg-zinc-900"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  lang === "en"
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  lang === "id"
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                ID
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <Printer size={13} />
              {t.print}
            </button>
          </div>
        </div>
      </div>

      <p className="print:hidden px-4 pt-5 text-center font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
        {t.hint}
      </p>

      {/* Single-column A4 ATS Resume Sheet */}
      <main className="px-4 py-6 sm:px-6 sm:py-8 print:p-0">
        <article className="cv-sheet mx-auto max-w-[210mm] border border-zinc-200 bg-white p-8 text-zinc-900 shadow-sm sm:px-11 sm:py-9">
          {/* HEADER */}
          <header className="border-b-[1.5px] border-zinc-900 pb-3.5 text-center">
            <h1 className="text-[22px] font-bold tracking-tight text-zinc-950 sm:text-[24px]">
              {profile.name.toUpperCase()}
            </h1>
            <p className="mt-0.5 text-[12.5px] font-semibold text-zinc-800">
              {profile.role} · {t.availability}
            </p>
            <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-700">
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
            <p className="mt-0.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-700">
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
            </p>
          </header>

          {/* SUMMARY */}
          <section className="mt-4">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.summary}
            </h2>
            <p className="mt-1.5 text-[11.5px] leading-[1.45] text-zinc-800">
              {t.summaryText}
            </p>
          </section>

          {/* WORK EXPERIENCE */}
          <section className="mt-4">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.experience}
            </h2>
            <div className="mt-2 space-y-2.5">
              {experiences.map((exp) => (
                <div key={`${exp.company}-${exp.role}-${exp.period}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-[12px] font-bold text-zinc-950">
                      {lang === "en" ? exp.role : exp.roleId}
                    </h3>
                    <span className="text-[11px] font-medium text-zinc-700">
                      {lang === "en" ? exp.period : exp.periodId}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-[11px] text-zinc-700">
                    <span>
                      {exp.company} — {lang === "en" ? exp.type : exp.typeId}
                    </span>
                    <span>{lang === "en" ? exp.location : exp.locationId}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-[1.4] text-zinc-800">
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
          <section className="mt-4">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.projects}
            </h2>
            <div className="mt-2 space-y-1.5">
              {projects.map((project) => (
                <div key={project.name} className="text-[11px] leading-[1.4]">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="font-bold text-zinc-950">
                      {project.name}{" "}
                      <span className="font-normal text-zinc-600">
                        ({lang === "en" ? project.category : project.categoryId})
                      </span>
                    </h3>
                    <a
                      href={project.url}
                      className="text-[10.5px] text-zinc-600 underline decoration-zinc-300 underline-offset-2"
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
          <section className="mt-4">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.education}
            </h2>
            <div className="mt-1.5 space-y-1.5">
              {educations.map((edu) => (
                <div
                  key={edu.institution}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 text-[11px]"
                >
                  <div>
                    <h3 className="font-bold text-zinc-950">
                      {edu.institution}
                    </h3>
                    <p className="text-zinc-800">
                      {lang === "en" ? edu.degree : edu.degreeId} — {t.gpaLabel}:{" "}
                      {edu.gpa}/4.00
                    </p>
                  </div>
                  <span className="font-medium text-zinc-700">
                    {lang === "en" ? edu.period : edu.periodId}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* SKILLS & LANGUAGES */}
          <section className="mt-4">
            <h2 className="border-b border-zinc-400 pb-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-950">
              {t.sections.skills}
            </h2>
            <div className="mt-1.5 space-y-0.5 text-[11px] leading-[1.45] text-zinc-800">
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
