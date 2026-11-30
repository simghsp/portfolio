import { ArrowUpRight, Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { experience, professionalWork, profile } from "@/lib/data";

export function Experience() {
  const [current, ...previous] = experience;

  return (
    <section id="experience" className="scroll-mt-20 border-t border-border py-20 sm:py-28" aria-label="Work experience">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Experience"
            title="Where I've worked"
            description="Fintech, payments and production platforms at Bharatron Technologies. Select a project to see what I built."
          />
        </Reveal>

        <ol className="mt-12 space-y-14">
          {/* Current role, with its projects */}
          <Reveal as="li" className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-10">
            <RoleHeader
              title={current.title}
              company={current.company}
              dateRange={current.dateRange}
              location={profile.location}
              current
            />

            <ul className="border-t border-border" aria-label={`Projects at ${current.company}`}>
              {professionalWork.map((work) => (
                <li key={work.name} className="border-b border-border">
                  <details className="group/row">
                    <summary className="flex cursor-pointer list-none items-center gap-4 py-5 marker:hidden [&::-webkit-details-marker]:hidden">
                      <span className="w-16 shrink-0 sm:w-20">
                        <span className="display block text-2xl font-extrabold text-foreground transition-colors group-hover/row:text-accent group-open/row:text-accent sm:text-3xl">
                          {work.metric.value}
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="mono block text-[11px] uppercase tracking-widest text-accent">
                          {work.domain}
                        </span>
                        <span className="display mt-1 block text-lg font-bold text-foreground sm:text-xl">
                          {work.name}
                        </span>
                      </span>
                      <span
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong text-muted transition-all duration-300 group-hover/row:border-accent group-hover/row:text-accent group-open/row:rotate-45 group-open/row:border-accent-button group-open/row:bg-accent-button group-open/row:text-white"
                        aria-hidden="true"
                      >
                        <Plus size={15} />
                      </span>
                    </summary>

                    <div className="pb-6 sm:pl-24">
                      <p className="mono text-[11px] uppercase tracking-wider text-muted-dim">
                        {work.metric.value} {work.metric.label}
                      </p>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                        {work.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {work.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-border-strong px-2.5 py-0.5 text-xs text-muted"
                          >
                            {s}
                          </span>
                        ))}
                        {work.url ? (
                          <a
                            href={work.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mono ml-1 inline-flex items-center gap-1 text-xs text-accent hover:text-accent-strong"
                          >
                            <span className="link-grow">{work.url.replace("https://", "")}</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Earlier roles */}
          {previous.map((job) => (
            <Reveal
              as="li"
              key={`${job.company}-${job.title}`}
              className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-10"
            >
              <RoleHeader
                title={job.title}
                company={job.company}
                dateRange={job.dateRange}
                location={profile.location}
              />
              <ul className="space-y-2 border-t border-border pt-5">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="text-sm leading-relaxed text-muted sm:text-base">
                    {bullet}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function RoleHeader({
  title,
  company,
  dateRange,
  location,
  current = false,
}: {
  title: string;
  company: string;
  dateRange: string;
  location: string;
  current?: boolean;
}) {
  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      <p className="mono flex items-center gap-2 text-xs text-muted-dim">
        {current ? <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" /> : null}
        {dateRange}
      </p>
      <h3 className="display mt-2 text-2xl font-bold text-foreground">{company}</h3>
      <p className="mt-1 text-sm text-accent-strong">{title}</p>
      <p className="mt-1 text-xs text-muted-dim">{location}</p>
    </div>
  );
}
