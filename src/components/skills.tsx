import { skills } from "@/lib/cv";
import { Reveal } from "@/components/reveal";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">03 / Skills</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">Stack tecnológico</h2>
      </Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((group) => (
          <Reveal key={group.title}>
            <article className="card-panel h-full rounded-3xl p-5">
              <h3 className="font-mono text-sm text-accent">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-foreground/5 px-3 py-1.5 text-sm text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
