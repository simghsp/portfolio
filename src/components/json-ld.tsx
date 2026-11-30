import { profile, experience, education } from "@/lib/data";
import { siteConfig, siteUrl } from "@/lib/site";

// Person structured data — every field here is already established
// elsewhere on the site (Experience section, contact links, skills). This
// just makes it machine-readable for search engines.
export function JsonLd() {
  const currentRole = experience[0];

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    jobTitle: currentRole.title,
    worksFor: {
      "@type": "Organization",
      name: currentRole.company,
    },
    sameAs: [profile.github, profile.linkedin],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education[0].institution,
    },
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Fintech",
      "UPI payments",
      "Web accessibility (WCAG)",
      "Technical SEO",
      "Frontend testing",
      "Authentication and Authorization",
      "API Security",
    ],
    description: siteConfig.description,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
