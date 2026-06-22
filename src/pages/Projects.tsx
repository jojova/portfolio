import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import PageWrapper from '@/components/PageWrapper';
import { projects, type Project } from '@/data/projects';

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-raised transition-colors hover:border-accent/30">
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/* Level 1 — project title, dominant */}
        <h3 className="text-base font-semibold text-ink-primary">{project.title}</h3>

        {/* Level 2 — description, clearly body text */}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
          {project.description}
        </p>

        {/* Level 3 — tech tags, lowest */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-surface-border px-2.5 py-0.5 text-xs text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Actions — visually separated from content, clear primary vs secondary */}
        <div className="mt-5 flex items-center gap-4 border-t border-surface-border pt-4">
          {/* Primary action — accent color, more prominent */}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity hover:opacity-80"
          >
            <FaGithub className="h-4 w-4" />
            View on GitHub
          </a>
          {/* Secondary action — muted, clearly lesser */}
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
      {/* Page label — recedes */}
      <p className="mb-12 text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
        Projects
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </PageWrapper>
  );
}
