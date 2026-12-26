"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#fafaf9]/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#0e0e10]/90">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            fill="none"
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
          >
            <rect
              width="64"
              height="64"
              rx="14"
              className="fill-zinc-900 dark:fill-zinc-100"
            />
            <path
              d="M36 16v22c0 5.6-3.5 9.6-9.4 9.6-3.5 0-6.3-1.4-8.1-3.9l4.7-3.4c.8 1.2 1.9 1.8 3.3 1.8 2.1 0 3.5-1.5 3.5-3.9V16h6z"
              className="fill-[#fafaf9] dark:fill-zinc-950"
            />
            <circle
              cx="44.5"
              cy="43.5"
              r="3.5"
              className="fill-[#fafaf9] dark:fill-zinc-950"
            />
          </svg>
          <span>jayngoding</span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden items-center gap-5 sm:flex">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                {item.label}
              </a>
            ))}
          </div>

          <Link
            href="/cv"
            className="inline-flex items-center rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Resume / CV
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
