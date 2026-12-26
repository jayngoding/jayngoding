import { ArrowUpRight, FileText, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import CopyEmailButton from "./components/CopyEmailButton";
import Navbar from "./components/Navbar";
import {
  educations,
  experiences,
  highlights,
  profile,
  projects,
  skills,
} from "./data/portfolio";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}#person`,
      name: profile.name,
      alternateName: profile.username,
      jobTitle: profile.role,
      url: profile.siteUrl,
      email: `mailto:${profile.email}`,
      telephone: "+6287826753532",
      address: {
        "@type": "PostalAddress",
        addressLocality: "South Jakarta",
        addressRegion: "DKI Jakarta",
        addressCountry: "ID",
      },
      sameAs: [profile.github, profile.linkedin],
      worksFor: {
        "@type": "Organization",
        name: "PT. Klik Digital Sinergi",
      },
      alumniOf: educations.map((edu) => ({
        "@type": "CollegeOrUniversity",
        name: edu.institution,
      })),
      knowsAbout: skills.flatMap((group) => group.items),
    },
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}#website`,
      name: `${profile.name} — ${profile.username}`,
      url: profile.siteUrl,
      author: { "@id": `${profile.siteUrl}#person` },
      inLanguage: ["en", "id"],
    },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafaf9] text-zinc-900 dark:bg-[#0e0e10] dark:text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-14 sm:pt-20">
        {/* HERO — High-signal 6-second recruiter overview */}
        <section className="pb-14">
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {profile.location} · {profile.timezone} · {profile.workPreference}
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-zinc-700 dark:text-zinc-300 sm:text-xl">
            {profile.role} — Backend &amp; Full-Stack Web Applications
          </p>

          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-zinc-600 dark:text-zinc-400">
            I design and build backend services, REST APIs, and production web
            applications using Go, Laravel, Node.js, Next.js, and PostgreSQL.
            Currently working in IT Application Development at{" "}
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              PT. Klik Digital Sinergi
            </span>
            , with shipped systems across telecom, payments, HRIS, and internal
            enterprise operations.
          </p>

          {/* Direct recruiter actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/cv"
              className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <FileText size={15} />
              View / Download CV
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <Mail size={15} />
              Email Me
            </a>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
          </div>

          {/* Secondary links */}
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
            <span className="text-xs">{profile.languages}</span>
          </div>

          {/* Clean 4-column credibility strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-zinc-200 py-6 dark:border-zinc-800 sm:grid-cols-4">
            {highlights.map((item) => (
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
        <section id="work" className="pt-8">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Selected Work
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Live production portals, payment systems, and internal web apps.
              </p>
            </div>
            <span className="shrink-0 font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
              {projects.length} live
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-600"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                      {project.category}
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
                    {project.description}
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
          className="mt-20 border-t border-zinc-200 pt-14 dark:border-zinc-800"
        >
          <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Experience
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Full-time, freelance, and internship roles.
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
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">
                      {exp.company}
                    </span>{" "}
                    · {exp.type} · {exp.location}
                  </p>

                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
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
                Education
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Information Systems background.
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
                      {edu.period}
                    </span>
                    <span className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                      GPA {edu.gpa}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {edu.institution}
                  </h3>
                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {edu.degree}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="stack"
          className="mt-16 border-t border-zinc-200 pt-14 dark:border-zinc-800"
        >
          <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Technical Skills
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Primary tools used in production.
              </p>
            </div>

            <dl className="divide-y divide-zinc-200/80 rounded-lg border border-zinc-200 bg-white px-5 dark:divide-zinc-800/80 dark:border-zinc-800 dark:bg-zinc-900/40">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6"
                >
                  <dt className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {group.category}
                  </dt>
                  <dd className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {group.items.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="mt-16 border-t border-zinc-200 pt-14 dark:border-zinc-800"
        >
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Get in touch
              </h2>
              <p className="mt-1 max-w-lg text-sm text-zinc-600 dark:text-zinc-400">
                Available for remote, hybrid, or full-time Software Engineer
                roles in Indonesia and internationally.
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
                WhatsApp
              </a>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <FileText size={15} />
                ATS Resume (PDF)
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
          </div>
        </div>
      </footer>
    </div>
  );
}
