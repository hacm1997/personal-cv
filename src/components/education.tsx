import { education } from "@/lib/cv";
import { Reveal } from "@/components/reveal";

export function Education() {
  return (
    <section id="educacion" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">05 / Educación</p>
        <article className="card-panel mt-6 rounded-3xl p-6">
          <h2 className="text-2xl font-semibold">{education.degree}</h2>
          <p className="mt-2 text-accent">{education.school}</p>
          <p className="mt-2 text-sm text-muted">{education.detail}</p>
        </article>
      </Reveal>
    </section>
  );
}
