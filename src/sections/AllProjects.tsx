import { allProjects } from "../data/cv";

export default function AllProjects() {
  return (
    <section className="flex h-full w-full flex-col justify-center overflow-y-auto bg-paper px-6 py-10 shadow-page sm:px-12 lg:px-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold">
              Chapter 04
            </span>
            <h2 className="font-display text-4xl text-ink sm:text-5xl">
              All Projects
            </h2>
          </div>
          <span className="hidden font-mono text-xs text-ink-soft md:block">
            {allProjects.length.toString().padStart(2, "0")} Selected Works
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {allProjects.map((project) => (
            <article
              key={project.title}
              className="flex min-h-64 flex-col rounded-lg border border-rule bg-paper-deep/50 p-5 transition hover:-translate-y-1 hover:border-gold"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-gold">
                  {project.type}
                </span>
              </div>

              <h3 className="font-display text-xl leading-snug text-ink">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {project.description}
              </p>

              <div className="mt-auto">
                <div className="mt-5 flex flex-wrap gap-2 border-t border-rule pt-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-rule px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-ink-soft"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-4">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-gold/50 font-mono text-[10px] uppercase tracking-wider text-ink transition hover:border-rust hover:text-rust"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
