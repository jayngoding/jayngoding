"use client";

import { ArrowUpRight, FileText, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import {
  awards,
  educations,
  experiences,
  press,
  profile,
  projects,
  skills,
} from "../data/portfolio";
import CopyEmailButton from "./CopyEmailButton";
import { useLanguage } from "./LanguageProvider";
import Navbar from "./Navbar";

const ui = {
  en: {
    metaLine: `${profile.location} · ${profile.timezone} · ${profile.workPreference}`,
    subtitle: `${profile.role} — Backend & Full-Stack Web Applications`,
    bioBefore:
      "I design and build backend services, REST APIs, and production web applications using Go, Rust, Laravel, Node.js, Next.js, Svelte, Vue.js, PostgreSQL, Oracle DB, and Kafka. Currently working in IT Application Development at ",
    bioAfter:
      ", with shipped systems across telecom, payments, HRIS, and internal enterprise operations.",
    domainsLabel: "Core Domains",
    domainsValue:
      "Enterprise Portals · Payment Gateways · RESTful APIs · Database Design · Event-Driven Systems",
    liveLabel: "Live",
    backToTop: "Top ↑",
    ctaCv: "View / Download CV",
    ctaEmail: "Email Me",
    ctaWa: "WhatsApp",
    languages: profile.languages,
    highlights: [
      { value: "3+ yrs", label: "Software development" },
      { value: `${projects.length} live`, label: "Production systems" },
      { value: "Go · Rust · Laravel", label: "Core backend stack" },
      { value: "4.00 / 4.00", label: "GPA (B.S. & A.S.)" },
    ],
    workTitle: "Selected Work",
    workDesc: "Live production portals, payment systems, and internal web apps.",
    workCount: `${projects.length} live`,
    expTitle: "Experience",
    expDesc: "Full-time, freelance, and internship roles.",
    eduTitle: "Education",
    eduDesc: "Information Systems background.",
    gpaPrefix: "GPA",
    awardsTitle: "Awards & Press",
    awardsDesc: "Academic honors and media features.",
    skillsTitle: "Technical Skills",
    skillsDesc: "Primary tools used in production.",
    contactTitle: "Get in touch",
    contactDesc:
      "Available for remote, hybrid, or full-time Software Engineer roles in Indonesia and internationally.",
    contactCv: "ATS Resume (PDF)",
  },
  id: {
    metaLine: "Jakarta Selatan, Indonesia · WIB (UTC+7) · Remote · Hybrid · Full-time",
    subtitle: `${profile.role} — Aplikasi Backend & Full-Stack Web`,
    bioBefore:
      "Saya merancang dan membangun layanan backend, REST API, serta aplikasi web produksi menggunakan Go, Rust, Laravel, Node.js, Next.js, Svelte, Vue.js, PostgreSQL, Oracle DB, dan Kafka. Saat ini bekerja di bidang IT Application Development di ",
    bioAfter:
      ", dengan sistem aktif di sektor telekomunikasi, pembayaran, HRIS, dan operasional perusahaan.",
    domainsLabel: "Fokus Utama",
    domainsValue:
      "Portal Enterprise · Payment Gateway · RESTful API · Desain Database · Event-Driven Systems",
    liveLabel: "Aktif",
    backToTop: "Atas ↑",
    ctaCv: "Lihat / Unduh CV",
    ctaEmail: "Kirim Email",
    ctaWa: "WhatsApp",
    languages: profile.languagesId,
    highlights: [
      { value: "3+ thn", label: "Pengembangan software" },
      { value: `${projects.length} aktif`, label: "Sistem produksi" },
      { value: "Go · Rust · Laravel", label: "Stack backend utama" },
      { value: "4.00 / 4.00", label: "IPK (S1 & D3)" },
    ],
    workTitle: "Proyek Pilihan",
    workDesc: "Portal produksi, sistem pembayaran, dan aplikasi internal yang aktif.",
    workCount: `${projects.length} aktif`,
    expTitle: "Pengalaman",
    expDesc: "Pengalaman kontrak, freelance, dan magang.",
    eduTitle: "Pendidikan",
    eduDesc: "Latar belakang Sistem Informasi.",
    gpaPrefix: "IPK",
    awardsTitle: "Penghargaan & Liputan",
    awardsDesc: "Prestasi akademik dan artikel media.",
    skillsTitle: "Keahlian Teknis",
    skillsDesc: "Teknologi utama yang digunakan di produksi.",
    contactTitle: "Hubungi saya",
    contactDesc:
      "Terbuka untuk posisi Software Engineer remote, hybrid, atau full-time di Indonesia maupun luar negeri.",
    contactCv: "CV ATS (PDF)",
  },
} as const;

export default function HomeClient() {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <div className="min-h-screen bg-[#fafaf9] text-zinc-900 dark:bg-[#0e0e10] dark:text-zinc-100">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-14 sm:pt-20">
        {/* HERO */}
        <section className="pb-14">
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {t.metaLine}
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-zinc-700 dark:text-zinc-300 sm:text-xl">
            {t.subtitle}
          </p>

          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-zinc-600 dark:text-zinc-400">
            {t.bioBefore}
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              PT. Klik Digital Sinergi
            </span>
            {t.bioAfter}
          </p>

          <p className="mt-3 text-xs leading-6 text-zinc-500 dark:text-zinc-400">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">
              {t.domainsLabel}:
            </span>{" "}
            {t.domainsValue}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/cv"
              className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <FileText size={15} />
              {t.ctaCv}
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <Mail size={15} />
              {t.ctaEmail}
            </a>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <MessageCircle size={15} />
              {t.ctaWa}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-zinc-500 dark:text-zinc-400">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              LinkedIn
              <ArrowUpRight size={13} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              GitHub
              <ArrowUpRight size={13} />
            </a>
            <span className="hidden text-zinc-300 dark:text-zinc-700 sm:inline">
              ·
            </span>
            <span className="text-xs">{t.languages}</span>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-zinc-200 py-6 dark:border-zinc-800 sm:grid-cols-4">
            {t.highlights.map((item) => (
              <div key={item.label}>
                <p className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SELECTED WORK */}
        <section id="work" className="scroll-mt-20 pt-8">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {t.workTitle}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {t.workDesc}
              </p>
            </div>
            <span className="shrink-0 font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
              {t.workCount}
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)] dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-600 dark:hover:shadow-none"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-600/80 dark:bg-emerald-400/80"
                        title={t.liveLabel}
                      />
                      {lang === "en" ? project.category : project.categoryId}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:text-zinc-500 dark:group-hover:text-zinc-100"
                    />
                  </div>

                  <h3 className="mt-2.5 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {lang === "en"
                      ? project.description
                      : project.descriptionId}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                  <span className="font-mono text-[11.5px] text-zinc-500 dark:text-zinc-400">
                    {project.stack.join(" · ")}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400 group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-300">
                    {project.host}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="mt-20 scroll-mt-20 border-t border-zinc-200 pt-14 dark:border-zinc-800"
        >
          <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {t.expTitle}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {t.expDesc}
              </p>
            </div>

            <div className="space-y-10">
              {experiences.map((exp) => (
                <article
                  key={`${exp.company}-${exp.role}-${exp.period}`}
                  className="border-b border-zinc-200/80 pb-8 last:border-b-0 last:pb-0 dark:border-zinc-800/80"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {lang === "en" ? exp.role : exp.roleId}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                      {lang === "en" ? exp.period : exp.periodId}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">
                      {exp.company}
                    </span>{" "}
                    · {lang === "en" ? exp.type : exp.typeId} ·{" "}
                    {lang === "en" ? exp.location : exp.locationId}
                  </p>

                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {(lang === "en" ? exp.bullets : exp.bulletsId).map(
                      (bullet) => (
                        <li key={bullet}>{bullet}</li>
                      )
                    )}
                  </ul>

                  <p className="mt-3 font-mono text-[11.5px] text-zinc-500 dark:text-zinc-400">
                    {exp.stack.join(" · ")}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="mt-16 border-t border-zinc-200 pt-14 dark:border-zinc-800">
          <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {t.eduTitle}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {t.eduDesc}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {educations.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                      {lang === "en" ? edu.period : edu.periodId}
                    </span>
                    <span className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                      {t.gpaPrefix} {edu.gpa}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {edu.institution}
                  </h3>
                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {lang === "en" ? edu.degree : edu.degreeId}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AWARDS & PRESS */}
        <section
          id="awards"
          className="mt-16 scroll-mt-20 border-t border-zinc-200 pt-14 dark:border-zinc-800"
        >
          <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {t.awardsTitle}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {t.awardsDesc}
              </p>
            </div>

            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {awards.map((award) => (
                  <div
                    key={award.title}
                    className="rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {lang === "en" ? award.date : award.dateId}
                      </span>
                      {award.url && award.source && (
                        <a
                          href={award.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 font-mono text-[11px] text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                        >
                          {award.source}
                          <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                    <h3 className="mt-2.5 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {lang === "en" ? award.title : award.titleId}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {lang === "en" ? award.issuer : award.issuerId}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
                      {lang === "en" ? award.detail : award.detailId}
                    </p>
                  </div>
                ))}
              </div>

              <div className="divide-y divide-zinc-200/80 rounded-lg border border-zinc-200 bg-white px-5 dark:divide-zinc-800/80 dark:border-zinc-800 dark:bg-zinc-900/40">
                {press.map((article) => (
                  <a
                    key={article.url}
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-4 py-3.5 transition-colors"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                        {article.publication}
                      </p>
                      <p className="mt-0.5 text-sm text-zinc-800 group-hover:underline group-hover:decoration-zinc-400 group-hover:underline-offset-4 dark:text-zinc-200 dark:group-hover:decoration-zinc-600">
                        {article.title}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="mt-1 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-950 dark:text-zinc-500 dark:group-hover:text-zinc-100"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="stack"
          className="mt-16 scroll-mt-20 border-t border-zinc-200 pt-14 dark:border-zinc-800"
        >
          <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {t.skillsTitle}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {t.skillsDesc}
              </p>
            </div>

            <dl className="divide-y divide-zinc-200/80 rounded-lg border border-zinc-200 bg-white px-5 dark:divide-zinc-800/80 dark:border-zinc-800 dark:bg-zinc-900/40">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="grid gap-2 py-4 sm:grid-cols-[180px_1fr] sm:items-center sm:gap-6"
                >
                  <dt className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {lang === "en" ? group.category : group.categoryId}
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11.5px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="mt-16 scroll-mt-20 border-t border-zinc-200 pt-14 dark:border-zinc-800"
        >
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {t.contactTitle}
              </h2>
              <p className="mt-1 max-w-lg text-sm text-zinc-600 dark:text-zinc-400">
                {t.contactDesc}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:decoration-zinc-100"
                >
                  {profile.email}
                </a>
                <CopyEmailButton email={profile.email} />
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 sm:shrink-0">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                <MessageCircle size={15} />
                {t.ctaWa}
              </a>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <FileText size={15} />
                {t.contactCv}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200/80 py-8 dark:border-zinc-800/80">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-zinc-500 dark:text-zinc-400">
          <p>© 2026 {profile.name}</p>
          <div className="flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              LinkedIn
            </a>
            <Link
              href="/cv"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              CV
            </Link>
            <a
              href="#"
              className="font-mono transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              {t.backToTop}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
