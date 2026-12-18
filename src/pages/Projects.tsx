import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import PageWrapper from '@/components/PageWrapper';
import { projects, type Project } from '@/data/projects';

function ProjectCard({ project }: { project: Project }) {
  const [noteOpen, setNoteOpen] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-surface-border bg-surface-raised transition-all duration-200 hover:border-accent/50 hover:shadow-accent-glow-sm">
      <div className="overflow-hidden border-b border-surface-border bg-surface-base" style={{ aspectRatio: '16/9' }}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          className="h-full w-full select-none object-contain transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[15px] font-semibold leading-snug text-ink-primary">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-surface-border bg-surface-base px-2.5 py-1 text-xs text-ink-secondary"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-4 border-t border-surface-border pt-4">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity hover:opacity-75"
            >
              <FaGithub className="h-4 w-4" />
              GitHub
            </a>
          ) : (
            <div className="flex items-center gap-2">
              <span className="flex cursor-not-allowed items-center gap-1.5 text-sm font-medium text-ink-muted">
                <FaGithub className="h-4 w-4" />
                GitHub
              </span>
              <div className="relative" onMouseEnter={() => setNoteOpen(true)} onMouseLeave={() => setNoteOpen(false)}>
                <button
                  onClick={() => setNoteOpen((o) => !o)}
                  aria-label="Why is this unavailable?"
                  className="flex h-4 w-4 items-center justify-center rounded-full border border-ink-muted text-[10px] font-semibold text-ink-muted transition-colors hover:border-ink-secondary hover:text-ink-secondary"
                >
                  i
                </button>
                {noteOpen && (
                  <div className="absolute bottom-6 left-1/2 z-10 w-52 -translate-x-1/2 rounded-lg border border-surface-border bg-surface-raised px-3 py-2 text-xs text-ink-secondary shadow-lg">
                    {project.githubNote ?? 'Source not available.'}
                    <div className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b border-r border-surface-border bg-surface-raised" />
                  </div>
                )}
              </div>
            </div>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink-secondary"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <PageWrapper>
      <div className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
          Selected Work
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary md:text-4xl">
          Projects
        </h1>
        <p className="mt-2 text-sm text-ink-secondary">
          {projects.length} shipped · web, desktop, and AI systems
        </p>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </PageWrapper>
  );
}
