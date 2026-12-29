"use client";

import { projects, type ProjectCategory } from "@/lib/cv";
import { Reveal } from "@/components/reveal";
import { useMemo, useState } from "react";

const filters: { id: "todos" | ProjectCategory; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "actual", label: "Actual" },
  { id: "producto", label: "Producto" },
  { id: "sitio", label: "Sitios" },
];

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("todos");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    return projects.filter((project) => {
      const matchesFilter = filter === "todos" || project.category === filter;
      const haystack = `${project.name} ${project.blurb} ${project.stack.join(" ")}`.toLowerCase();
      return matchesFilter && haystack.includes(query.trim().toLowerCase());
    });
  }, [filter, query]);

  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">04 / Proyectos</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight">Trabajo seleccionado</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Proyectos actuales en Somos Gente Digital, producto propio y sitios publicados. Filtra o
          busca por tecnología.
        </p>
      </Reveal>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                filter === item.id
                  ? "bg-accent text-background"
                  : "border border-line text-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <label className="block sm:w-64">
          <span className="sr-only">Buscar proyectos</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar: Next, Shopify..."
            className="w-full rounded-full border border-line bg-card px-4 py-2 text-sm outline-none ring-accent focus:ring-2"
          />
        </label>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {visible.map((project) => (
          <Reveal key={project.name}>
            <article className="card-panel flex h-full flex-col rounded-3xl p-5 transition hover:-translate-y-0.5 hover:border-accent/50">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold">{project.name}</h3>
                {project.featured ? (
                  <span className="rounded-full bg-accent/15 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-accent">
                    Destacado
                  </span>
                ) : null}
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{project.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-4 text-sm">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent hover:underline"
                  >
                    Ver sitio
                  </a>
                ) : null}
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted hover:text-foreground"
                  >
                    Repositorio
                  </a>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="mt-8 text-sm text-muted">No hay proyectos con ese filtro.</p>
      ) : null}
    </section>
  );
}
