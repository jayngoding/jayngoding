"use client";

import { ArrowLeft, Download, ExternalLink, Printer } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useLanguage } from "../components/LanguageProvider";
import LanguageToggle from "../components/LanguageToggle";

const copy = {
  en: {
    back: "Back to Portfolio",
    download: "Download PDF",
    print: "Print",
    openTab: "Open PDF",
    hint: "Live A4 PDF Preview (210 × 297 mm) · Identical to downloaded file · ATS-friendly",
    mobileNote: "If the PDF preview does not appear on your browser, use Open PDF or Download PDF above.",
  },
  id: {
    back: "Kembali ke Portfolio",
    download: "Unduh PDF",
    print: "Cetak",
    openTab: "Buka PDF",
    hint: "Preview PDF A4 Langsung (210 × 297 mm) · Identik dengan file unduhan · Ramah ATS",
    mobileNote: "Jika preview PDF tidak tampil di browser Anda, gunakan tombol Buka PDF atau Unduh PDF di atas.",
  },
} as const;

export default function CvClient() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const downloadUrl = `/api/cv?lang=${lang}`;
  const inlineUrl = `/api/cv?lang=${lang}&inline=1`;

  const handlePrint = () => {
    try {
      const win = iframeRef.current?.contentWindow;
      if (win) {
        win.focus();
        win.print();
        return;
      }
    } catch {
      // Fallback to opening inline PDF in a new tab
    }
    window.open(inlineUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#e9e9e6] text-zinc-900 dark:bg-[#0b0b0d]">
      {/* Toolbar */}
      <div className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#fafaf9]/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#0e0e10]/90">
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
              href={downloadUrl}
              download={`Aldi-Jaya-Mulyana-CV-${lang.toUpperCase()}.pdf`}
              className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <Download size={13} />
              {t.download}
            </a>

            <a
              href={inlineUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:hidden"
            >
              <ExternalLink size={13} />
              {t.openTab}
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

      <p className="px-4 pt-4 text-center font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
        {t.hint}
      </p>

      {/* Live PDF Preview — 100% identical to downloaded PDF */}
      <main className="mx-auto max-w-[230mm] px-4 py-6">
        <div className="overflow-hidden rounded-lg bg-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] ring-1 ring-zinc-300/80 dark:ring-zinc-800">
          <iframe
            ref={iframeRef}
            key={inlineUrl}
            src={`${inlineUrl}#view=FitH`}
            title={`CV Preview (${lang.toUpperCase()})`}
            className="h-[82vh] min-h-[760px] w-full border-0"
          />
        </div>
        <p className="mt-3 text-center text-xs text-zinc-500 dark:text-zinc-400 sm:hidden">
          {t.mobileNote}
        </p>
      </main>
    </div>
  );
}
