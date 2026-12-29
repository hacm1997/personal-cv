import { profile } from "@/lib/cv";
import { Reveal } from "@/components/reveal";

export function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">06 / Contacto</p>
        <div className="card-panel mt-6 grid gap-8 rounded-3xl p-6 lg:grid-cols-2 lg:p-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">¿Hablamos de un proyecto?</h2>
            <p className="mt-3 text-muted">
              Estoy en {profile.location}. Escríbeme para producto, e-commerce o un rol Full Stack.
            </p>
          </div>
          <div className="space-y-3 font-mono text-sm">
            <a className="block text-accent hover:underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="block text-muted hover:text-foreground" href={`mailto:${profile.altEmail}`}>
              {profile.altEmail}
            </a>
            <a className="block text-muted hover:text-foreground" href={profile.phoneHref}>
              {profile.phone}
            </a>
            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-accent px-4 py-2 text-background"
              >
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line px-4 py-2"
              >
                GitHub
              </a>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line px-4 py-2"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
