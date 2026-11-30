import { Award, GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { certificates, education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-t border-border py-20 sm:py-28" aria-label="Education and certificates">
      <Container>
        <Reveal>
          <SectionHeading kicker="Education" title="Education & certificates" />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="mono flex items-center gap-2 text-xs uppercase tracking-widest text-accent">
              <GraduationCap size={15} aria-hidden="true" />
              Education
            </h3>
            <ol className="mt-5 border-t border-border">
              {education.map((e, i) => (
                <Reveal as="li" key={e.qualification} delay={i * 0.05} className="border-b border-border py-6">
                  <p className="mono text-xs text-muted-dim">{e.dateRange}</p>
                  <p className="display mt-2 text-xl font-bold text-foreground">{e.qualification}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {e.institution}
                    {e.location ? `, ${e.location}` : ""}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="mono flex items-center gap-2 text-xs uppercase tracking-widest text-accent">
              <Award size={15} aria-hidden="true" />
              Certificates
            </h3>
            <ol className="mt-5 border-t border-border">
              {certificates.map((c, i) => (
                <Reveal as="li" key={c.title} delay={i * 0.05} className="border-b border-border py-6">
                  <p className="mono text-xs text-muted-dim">
                    {c.date} · {c.issuer}
                  </p>
                  <p className="display mt-2 text-xl font-bold text-foreground">{c.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{c.detail}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
