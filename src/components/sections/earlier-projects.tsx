import { SubsectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { earlierProjects } from "@/lib/data";

export function EarlierProjects() {
  return (
    <div>
      <Reveal>
        <SubsectionHeading kicker="Earlier Projects" title="Where I started" />
      </Reveal>

      <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
        {earlierProjects.map((p, i) => (
          <Reveal
            as="li"
            key={p.name}
            delay={i * 0.05}
            className="bg-background p-6 transition-colors duration-300 hover:bg-background-elevated"
          >
            <p className="mono text-xs text-muted-dim">{p.dateRange}</p>
            <h4 className="display mt-2 text-xl font-bold text-foreground">
              {p.name} <span className="text-base font-semibold text-muted">— {p.kind}</span>
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.detail}</p>
            <p className="mono mt-4 text-xs text-muted-dim">{p.stack.join(" · ")}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
