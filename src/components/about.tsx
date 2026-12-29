import { about } from "@/lib/cv";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">01 / Sobre mí</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">{about.headline}</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-4 text-base leading-7 text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {about.stats.map((stat) => (
              <div key={stat.label} className="card-panel rounded-2xl p-4">
                <p className="font-mono text-2xl text-accent">{stat.value}</p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
