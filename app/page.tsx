import HomeClient from "./components/HomeClient";
import {
  awards,
  educations,
  press,
  profile,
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
      sameAs: [
        profile.github,
        profile.linkedin,
        ...press.map((item) => item.url),
      ],
      award: awards.map((item) => `${item.title} — ${item.issuer}`),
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
