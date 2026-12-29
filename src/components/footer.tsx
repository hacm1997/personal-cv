import { profile } from "@/lib/cv";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.shortName}
        </p>
        <p className="font-mono text-xs">Next.js · TypeScript · Vercel</p>
      </div>
    </footer>
  );
}
