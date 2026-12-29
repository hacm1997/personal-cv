import { courses, education, languages } from "@/lib/cv";
import { Reveal } from "@/components/reveal";

export function Education() {
  return (
    <section id="educacion" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">05 / Educación</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">Formación y cursos</h2>
      </Reveal>
      <div className="mt-6 grid gap-4">
        {education.map((item) => (
          <Reveal key={`${item.degree}-${item.detail}`}>
            <article className="card-panel rounded-3xl p-6">
              <h3 className="text-2xl font-semibold">{item.degree}</h3>
              <p className="mt-2 text-accent">{item.school}</p>
              <p className="mt-2 text-sm text-muted">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Reveal>
          <article className="card-panel h-full rounded-3xl p-6">
            <h3 className="font-mono text-sm text-accent">Cursos complementarios</h3>
            <p className="mt-2 text-sm text-muted">Udemy / Universidad Tecnológica de Bolívar</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {courses.map((course) => (
                <span
                  key={course}
                  className="rounded-full border border-line px-3 py-1.5 text-sm text-foreground"
                >
                  {course}
                </span>
              ))}
            </div>
          </article>
        </Reveal>
        <Reveal>
          <article className="card-panel h-full rounded-3xl p-6">
            <h3 className="font-mono text-sm text-accent">Idiomas</h3>
            <ul className="mt-4 space-y-3">
              {languages.map((language) => (
                <li key={language.name} className="flex items-center justify-between gap-3">
                  <span className="text-foreground">{language.name}</span>
                  <span className="font-mono text-sm text-muted">{language.level}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
