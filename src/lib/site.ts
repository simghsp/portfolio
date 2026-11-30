export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

export const siteConfig = {
  name: "Sapna Kumari",
  title: "Sapna Kumari — Junior Software Developer · React, Next.js · Fintech",
  // Kept under ~155 characters so LinkedIn and Google show it without cutting it off.
  description:
    "Junior Software Developer in Mumbai building fintech and production web apps with React, Next.js and TypeScript. CV, experience and projects.",
  keywords: [
    "Sapna Kumari",
    "Sapna Kumari developer",
    "Sapna Kumari full stack developer",
    "fintech frontend developer",
    "UPI payments developer",
    "full stack developer cybersecurity",
    "application security developer",
    "backend security developer",
    "security engineer portfolio",
  ],
};
