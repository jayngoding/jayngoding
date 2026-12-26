import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "./components/LanguageProvider";
import { profile } from "./data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteDescription =
  "Aldi Jaya Mulyana (jayngoding) is a Software Engineer based in South Jakarta, Indonesia specializing in Go, Rust, Laravel, Node.js, Next.js, Svelte, Vue.js, PostgreSQL, Oracle DB, and Kafka.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.role} | ${profile.username}`,
    template: `%s | ${profile.name}`,
  },
  description: siteDescription,
  applicationName: profile.username,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    "Aldi Jaya Mulyana",
    "jayngoding",
    "Software Engineer Indonesia",
    "Software Engineer Jakarta",
    "Backend Engineer",
    "Full Stack Developer",
    "Golang Developer",
    "Rust Developer",
    "Laravel Developer",
    "Next.js Developer",
    "Svelte Developer",
    "Vue.js Developer",
    "PostgreSQL",
    "Oracle DB",
    "Kafka",
  ],
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      id: "/",
      "x-default": "/",
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: profile.siteUrl,
    siteName: `${profile.name} — ${profile.username}`,
    title: `${profile.name} — ${profile.role}`,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
