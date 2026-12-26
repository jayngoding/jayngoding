"use client";

import { useLanguage } from "./LanguageProvider";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex rounded-md border border-zinc-300 bg-white p-0.5 dark:border-zinc-700 dark:bg-zinc-900"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`rounded px-2 py-1 text-[11px] font-medium transition-colors ${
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
        className={`rounded px-2 py-1 text-[11px] font-medium transition-colors ${
          lang === "id"
            ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
            : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
        }`}
      >
        ID
      </button>
    </div>
  );
}
