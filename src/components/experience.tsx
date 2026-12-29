import { experience } from "@/lib/cv";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <section id="experiencia" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">02 / Experiencia</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">Trayectoria profesional</h2>
      </Reveal>
      <ol className="relative mt-10 space-y-6 border-l border-line pl-6">
        {experience.map((item) => (
          <Reveal key={`${item.company}-${item.period}`}>
            <li className="relative">
              <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-accent shadow-[0_0_16px_var(--accent)]" />
              <article className="card-panel rounded-3xl p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold">{item.role}</h3>
                    <p className="text-accent">{item.company}</p>
                  </div>
                  <p className="font-mono text-xs text-muted">
                    {item.period} · {item.location}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p>
                <ul className="mt-4 space-y-2 text-sm text-foreground/90">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
