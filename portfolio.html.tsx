import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { EnquiryForm } from "../components/enquiry-form";
import { profile, projects, services, skills, studies } from "../content/portfolio";

const title = `${profile.name} — ${profile.role}`;
const description =
  "Rohullah Shinwari is a freelance full-stack web developer building websites, web apps and online stores for clients.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#studies", label: "Studies" },
];

function Section({
  id,
  index,
  label,
  children,
}: {
  id: string;
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-[14rem_minmax(0,1fr)]">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="text-primary">{index}</span> — {label}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="relative isolate min-h-screen text-foreground">
      <div className="space-bg" aria-hidden="true" />
      <header className="sticky top-0 z-10 border-b border-border bg-background/60 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6">
          <a href="#top" className="truncate font-display font-medium text-xl tracking-tight">
            {profile.name}
          </a>
          <nav className="flex shrink-0 items-center gap-7 text-sm">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-primary px-4 py-2 text-primary-foreground shadow-glow transition-opacity hover:opacity-90"
            >
              Start a project
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6">
        <section className="py-24 md:py-36">
          <p className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="size-2 rounded-full bg-primary shadow-glow" aria-hidden="true" />
            {profile.availability}
          </p>
          <h1 className="mt-8 max-w-4xl bg-linear-to-br from-foreground from-40% to-primary bg-clip-text pb-2 font-display font-medium text-5xl leading-[1.05] tracking-tight text-balance text-transparent md:text-7xl">
            {profile.headline}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {profile.intro}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
            <a
              href="#contact"
              className="rounded-full bg-primary px-6 py-3 text-primary-foreground shadow-glow transition-opacity hover:opacity-90"
            >
              Start a project
            </a>
            <a
              href="#projects"
              className="underline decoration-border underline-offset-8 transition-colors hover:decoration-primary"
            >
              See my work
            </a>
          </div>
        </section>

        <Section id="services" index="01" label="Services">
          <ul className="grid gap-5 sm:grid-cols-2">
            {services.map((service) => (
              <li
                key={service.name}
                className="rounded-xl border border-border bg-card p-7 backdrop-blur-sm transition-colors hover:border-primary/50"
              >
                <h3 className="font-display font-medium text-2xl tracking-tight">{service.name}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{service.summary}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" index="02" label="Projects">
          <ol>
            {projects.map((project, i) => (
              <li
                key={project.name}
                className="mb-5 rounded-xl border border-border bg-card p-7 backdrop-blur-sm transition-colors last:mb-0 hover:border-primary/50 md:p-9"
              >
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="min-w-0 font-display font-medium text-3xl tracking-tight md:text-4xl">
                    <span className="mr-4 align-middle font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {project.name}
                  </h3>
                  {project.year && (
                    <p className="shrink-0 font-mono text-xs text-muted-foreground">
                      {project.year}
                    </p>
                  )}
                </div>
                <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
                {project.stack.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-primary">
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <Section id="about" index="03" label="About">
          <div className="max-w-2xl space-y-6 text-lg leading-relaxed">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id="studies" index="04" label="Studies">
          <ol>
            {studies.map((study) => (
              <li
                key={study.title}
                className="border-b border-border py-7 first:pt-0 last:border-b-0 last:pb-0"
              >
                <h3 className="font-display font-medium text-3xl tracking-tight">{study.title}</h3>
                {(study.place || study.period) && (
                  <p className="mt-1 text-sm text-primary">
                    {[study.place, study.period].filter(Boolean).join(" · ")}
                  </p>
                )}
                <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                  {study.summary}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" index="05" label="Skills">
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.group}>
                <h3 className="font-display font-medium text-2xl tracking-tight">{skill.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <section id="contact" className="scroll-mt-24 border-t border-border py-24 md:py-32">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">06</span> — Start a project
          </p>
          <div className="mt-8 grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="font-display font-medium text-4xl leading-[1.1] tracking-tight text-balance md:text-5xl">
                Have a project in mind? Tell me about it.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                Share a few details about what you need and I'll reply by email. You can also write
                to me directly at{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
                >
                  {profile.email}
                </a>
                .
              </p>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-6 py-8 font-mono text-xs text-muted-foreground">
          <p>
            © {profile.name}
          </p>
          <p>{profile.role}</p>
        </div>
      </footer>
    </div>
  );
}
