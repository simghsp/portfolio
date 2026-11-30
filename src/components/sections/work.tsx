import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Projects } from "@/components/sections/projects";
import { EarlierProjects } from "@/components/sections/earlier-projects";
import { Architecture } from "@/components/sections/architecture";
import { CaseStudies } from "@/components/sections/case-studies";

export function Work() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-border py-20 sm:py-28" aria-label="Projects">
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Projects"
            title="What I've built outside work"
            description="My own projects, led by AegisFlow — an API security gateway with 113 automated tests — then a look inside its request pipeline and the security decisions behind it."
          />
        </Reveal>
        <div className="mt-14 space-y-20">
          <Projects />
          <EarlierProjects />
          <Architecture />
          <CaseStudies />
        </div>
      </Container>
    </section>
  );
}
