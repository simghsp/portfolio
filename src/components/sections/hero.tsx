"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { experience, profile } from "@/lib/data";

const currentRole = experience[0];

const stats = (monthsOfExperience: number) => [
  { value: `${monthsOfExperience}+`, label: "Months professional experience" },
  { value: "100", label: "Lighthouse accessibility, best practices & SEO" },
  { value: "287", label: "Unit tests on a UPI payments admin panel" },
  { value: "40+", label: "Bilingual pages shipped (English / Hindi)" },
];

const glance = [
  { label: "Focus", value: "Fintech & payments (UPI, AEPS, DMT, BBPS, Payin / Payout)" },
  { label: "Frontend", value: "React, Next.js, TypeScript, Tailwind CSS, Ant Design" },
  { label: "Backend", value: "Node.js, Express, REST APIs, Socket.IO, JWT / OTP auth" },
  { label: "Quality", value: "Vitest, React Testing Library, Playwright, WCAG AA" },
];

export function Hero({ monthsOfExperience }: { monthsOfExperience: number }) {
  const reduceMotion = useReducedMotion();
  const fadeUp = (delay = 0) => ({
    initial: reduceMotion ? {} : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24" aria-label="Introduction">
      <Container>
        {/*
          Name, headline and intro render immediately (no Framer Motion
          fade-in) on purpose: the intro paragraph is this page's Largest
          Contentful Paint element, and animating it gated its paint behind
          hydration — measured at a ~2.5s render delay in Lighthouse. Only the
          secondary content below animates in.
        */}
        {/*
          One grid, reordered with CSS: phones show intro → stats → card (proof
          before detail); desktop keeps intro | card on top, stats full-width below.
        */}
        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div className="order-1 min-w-0">
            <p className="mono mb-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {currentRole.title}
              <span className="text-border-strong" aria-hidden="true">/</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={11} aria-hidden="true" />
                {profile.location}
              </span>
            </p>

            <h1 className="display text-5xl font-extrabold leading-[0.95] text-foreground sm:text-7xl lg:text-[5.25rem]">
              {profile.name}
            </h1>

            <p className="display mt-5 max-w-2xl text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
              Building <span className="text-accent">fintech</span> and production web apps with React,
              Next.js, TypeScript and Node.js.
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Junior Software Developer at{" "}
              <span className="text-foreground">Bharatron Technologies</span>. I built a bilingual
              (English/Hindi) fintech website on my own that scores 100 for Lighthouse Accessibility,
              Best Practices and SEO, built five modules and the shared design system of a UPI payments
              admin panel, and fixed
              live production issues on e-commerce and ride-booking platforms.
            </p>

            <motion.div {...fadeUp(0.15)} className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/resume/pdf" external>
                <Download size={15} aria-hidden="true" />
                Download CV
              </Button>
              <Button href={profile.linkedin} external variant="secondary">
                <LinkedinIcon size={15} />
                Connect on LinkedIn
              </Button>
              <Button href="#experience" variant="ghost">
                View experience
                <ArrowDown size={15} aria-hidden="true" />
              </Button>
            </motion.div>
          </div>

          <motion.aside
            {...fadeUp(0.2)}
            aria-label="At a glance"
            className="order-3 min-w-0 rounded-3xl border border-border-strong bg-background-elevated p-6 sm:p-7 lg:order-2"
          >
            <p className="mono text-[11px] uppercase tracking-[0.18em] text-muted-dim">At a glance</p>
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="sr-only">Current role</dt>
                <dd>
                  <span className="block text-base font-semibold text-foreground">{currentRole.title}</span>
                  <span className="block text-sm text-muted">
                    {currentRole.company} · {currentRole.dateRange}
                  </span>
                </dd>
              </div>
              {glance.map((row) => (
                <div key={row.label} className="grid grid-cols-[5.5rem_1fr] gap-3 border-t border-border pt-4">
                  <dt className="mono text-[11px] uppercase tracking-wider text-muted-dim">{row.label}</dt>
                  <dd className="text-sm leading-relaxed text-foreground">{row.value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-t border-border pt-4">
                <dt className="mono text-[11px] uppercase tracking-wider text-muted-dim">Education</dt>
                <dd className="text-sm leading-relaxed text-foreground">B.Sc. Information Technology, 2026</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-sm">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted hover:text-foreground"
              >
                <GithubIcon size={14} />
                <span className="link-grow">github.com/{profile.githubUser}</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="link-grow text-muted hover:text-foreground"
              >
                {profile.email}
              </a>
            </div>
          </motion.aside>

          <motion.dl
            {...fadeUp(0.3)}
            className="order-2 grid grid-cols-2 border-y border-border sm:grid-cols-4 lg:order-3 lg:col-span-2 lg:mt-2"
          >
            {stats(monthsOfExperience).map((stat, i) => (
              <div
                key={stat.label}
                className={`group flex flex-col py-6 pr-4 sm:py-8 ${i > 0 ? "sm:border-l sm:border-border sm:pl-6" : ""} ${i % 2 === 1 ? "border-l border-border pl-4 sm:pl-6" : ""} ${i > 1 ? "border-t border-border sm:border-t-0" : ""}`}
              >
                <dt className="mono order-2 mt-2 text-[11px] uppercase leading-snug tracking-wider text-muted-dim">
                  {stat.label}
                </dt>
                <dd className="display order-1 text-4xl font-bold text-foreground transition-colors group-hover:text-accent sm:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

      </Container>
    </section>
  );
}
