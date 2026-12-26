import HomeClient from "./components/HomeClient";
import {
  awards,
  educations,
  press,
  profile,
  projects,
  skills,
} from "./data/portfolio";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${profile.siteUrl}#profilepage`,
      url: profile.siteUrl,
      name: `${profile.name} — ${profile.role}`,
      inLanguage: ["en", "id"],
      mainEntity: { "@id": `${profile.siteUrl}#person` },
    },
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}#person`,
      name: profile.name,
      alternateName: profile.username,
      jobTitle: profile.role,
      description:
        "Software Engineer based in South Jakarta, Indonesia specializing in Go, Rust, Laravel, Node.js, Next.js, Svelte, Vue.js, PostgreSQL, Oracle DB, and Kafka.",
      url: profile.siteUrl,
      image: `${profile.siteUrl}/opengraph-image`,
      email: `mailto:${profile.email}`,
      telephone: "+6287826753532",
      address: {
        "@type": "PostalAddress",
        addressLocality: "South Jakarta",
        addressRegion: "DKI Jakarta",
        addressCountry: "ID",
      },
      sameAs: [profile.github, profile.linkedin],
      subjectOf: press.map((article) => ({
        "@type": "NewsArticle",
        headline: article.title,
        url: article.url,
        publisher: {
          "@type": "Organization",
          name: article.publication,
        },
      })),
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
      knowsLanguage: [
        { "@type": "Language", name: "Indonesian" },
        { "@type": "Language", name: "English" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}#website`,
      name: `${profile.name} — ${profile.username}`,
      alternateName: profile.username,
      url: profile.siteUrl,
      author: { "@id": `${profile.siteUrl}#person` },
      inLanguage: ["en", "id"],
    },
    {
      "@type": "ItemList",
      "@id": `${profile.siteUrl}#projects`,
      name: `Selected Software Engineering Projects by ${profile.name}`,
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "WebApplication",
          name: project.name,
          url: project.url,
          description: project.description,
          applicationCategory: project.category,
          author: { "@id": `${profile.siteUrl}#person` },
        },
      })),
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
