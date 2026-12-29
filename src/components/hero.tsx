"use client";

import { profile, roles } from "@/lib/cv";
import { useEffect, useState } from "react";

export function Hero() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    const doneTyping = !deleting && text === current;
    const doneDeleting = deleting && text === "";
    const delay = doneTyping ? 1400 : deleting ? 35 : 70;

    const timer = window.setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
        return;
      }
      if (doneDeleting) {
        setDeleting(false);
        setIndex((value) => (value + 1) % roles.length);
        return;
      }
      const next = deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1);
      setText(next);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, index, text]);

  return (
    <section id="inicio" className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:pt-24">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">
          Disponible para producto y freelance
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-4 min-h-8 font-mono text-lg text-accent sm:text-xl">
          {text}
          <span className="ml-0.5 inline-block h-5 w-2 animate-pulse bg-accent align-middle" />
        </p>
        <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
          Full Stack en Cartagena. Diseño y construyo sitios, e-commerce y plataformas con
          Next.js, React, TypeScript, Shopify y BigCommerce, desde la interfaz hasta las APIs y los pagos.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#proyectos"
            className="rounded-full bg-accent px-5 py-3 text-sm font-medium text-background"
          >
            Ver proyectos
          </a>
          <a
            href="#contacto"
            className="rounded-full border border-line px-5 py-3 text-sm font-medium"
          >
            Hablemos
          </a>
        </div>
        <dl className="mt-10 grid max-w-lg grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["7+", "años"],
            ["Full", "stack"],
            ["Shopify", "e-com"],
            ["CO", "remoto"],
          ].map(([value, label]) => (
            <div key={label} className="card-panel rounded-2xl px-3 py-3">
              <dt className="font-mono text-lg text-accent">{value}</dt>
              <dd className="text-xs uppercase tracking-wide text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <aside className="card-panel relative overflow-hidden rounded-3xl p-5 font-mono text-sm">
        <div className="mb-4 flex items-center gap-2 text-xs text-muted">
          <span className="h-2.5 w-2.5 rounded-full bg-accent-2" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/40" />
          <span className="ml-2">heiner@cv ~ profile.ts</span>
        </div>
        <pre className="overflow-x-auto leading-7 text-[13px] text-muted">
          <code>{`const heiner = {
  role: "Full Stack Developer",
  location: "Cartagena, CO",
  stack: [
    "Next.js",
    "React",
    "Shopify",
    "BigCommerce",
  ],
  focus: [
    "e-commerce",
    "APIs",
    "producto",
  ],
  now: "Somos Gente Digital",
  openToWork: true,
};`}</code>
        </pre>
      </aside>
    </section>
  );
}
