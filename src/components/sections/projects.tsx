import { SubsectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ProjectShowcase } from "@/components/project-showcase";
import { getRepoActivity } from "@/lib/github";
import { projects, securityLab } from "@/lib/data";

export async function Projects() {
  const all = [...projects, ...securityLab];
  const activity = await Promise.all(all.map((p) => getRepoActivity(p.github)));

  return (
    <div>
      <Reveal>
        <SubsectionHeading
          kicker="Personal Projects"
          title="Built on my own time"
          description="Full-stack and security projects with public source code — ranked by depth, not stars. Pick one to open it."
        />
      </Reveal>

      <Reveal delay={0.05} className="mt-10">
        <ProjectShowcase projects={all} activity={activity} />
      </Reveal>
    </div>
  );
}
