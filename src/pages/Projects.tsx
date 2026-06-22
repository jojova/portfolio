import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import PageWrapper from '@/components/PageWrapper';
import { projects, type Project } from '@/data/projects';

function ProjectCard({ project }: { project: Project }) {
  const [noteOpen, setNoteOpen] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-raised transition-colors hover:border-accent/30">
      <div className="overflow-hidden bg-surface-base" style={{ aspectRatio: '16/9' }}>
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
        <h3 className="text-base font-semibold text-ink-primary">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
          {project.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-surface-border px-2.5 py-0.5 text-xs text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-4 border-t border-surface-border pt-4">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity hover:opacity-80"
            >
              <FaGithub className="h-4 w-4" />
              View on GitHub
            </a>
          ) : (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="flex cursor-not-allowed items-center gap-1.5 text-sm font-medium text-ink-muted">
                  <FaGithub className="h-4 w-4" />
                  View on GitHub
                </span>
                <button
                  onClick={() => setNoteOpen((o) => !o)}
                  aria-label="Why is this unavailable?"
                  className="flex h-4 w-4 items-center justify-center rounded-full border border-ink-muted text-[10px] font-semibold text-ink-muted transition-colors hover:border-ink-secondary hover:text-ink-secondary"
                >
                  i
                </button>
              </div>
              {noteOpen && (
                <p className="text-xs text-ink-muted">
                  {project.githubNote ?? 'Source not available.'}
                </p>
              )}
            </div>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-ink-muted transition-colors hover:text-ink-secondary"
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
      <h1 className="mb-10 text-3xl font-semibold tracking-tight text-ink-primary md:text-4xl">
        Projects
      </h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </PageWrapper>
  );
}
