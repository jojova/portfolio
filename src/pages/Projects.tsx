import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import PageWrapper from '@/components/PageWrapper';
import BlurImage from '@/components/BlurImage';
import { projects, type Project } from '@/data/projects';
import { renderHighlightedText } from '@/lib/renderHighlightedText';
import { uiText } from '@/data/translations';
import { useLanguage, type Lang } from '@/context/LanguageContext';

function ProjectCard({
  project,
  index,
  lang,
}: {
  project: Project;
  index: number;
  lang: Lang;
}) {
  const [noteOpen, setNoteOpen] = useState(false);
  const t = uiText[lang].projects;
  const description = t.items[project.title] ?? project.description;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-surface-border bg-surface-raised transition-colors duration-200 hover:border-ink-muted">
      <BlurImage
        src={project.image}
        placeholder={project.placeholder}
        alt={project.title}
        loading="lazy"
        fit="cover"
        wrapperClassName="aspect-[16/9] w-full border-b border-surface-border bg-surface-base"
        className="object-top transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="font-mono text-[11px] text-ink-muted">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="truncate text-sm font-semibold text-ink-primary">{project.title}</h3>
          </div>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub`}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
            >
              <FaGithub className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <div className="relative flex shrink-0 items-center gap-1">
              <span className="text-xs text-ink-muted">Private</span>
              <div
                onMouseEnter={() => setNoteOpen(true)}
                onMouseLeave={() => setNoteOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setNoteOpen((o) => !o)}
                  aria-label="Why is this unavailable?"
                  className="flex h-4 w-4 items-center justify-center rounded-full border border-ink-muted text-[10px] font-semibold text-ink-muted transition-colors hover:border-ink-secondary hover:text-ink-secondary"
                >
                  i
                </button>
                {noteOpen && (
                  <div className="absolute bottom-6 right-0 z-10 w-52 rounded-lg border border-surface-border bg-surface-raised px-3 py-2 text-xs text-ink-secondary shadow-lg">
                    {project.githubNote ?? t.unavailableNote}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-secondary">
          {renderHighlightedText(description)}
        </p>

        <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-surface-border/70">
          <p className="truncate font-mono text-[11px] text-ink-muted">
            {project.tech.slice(0, 4).join(' · ')}
          </p>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
            >
              <span>{t.liveDemo}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { lang } = useLanguage();
  const t = uiText[lang].projects;

  return (
    <PageWrapper>
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-ink-primary md:text-3xl">
          {t.title}
        </h1>
        <p className="font-mono text-xs text-ink-muted">
          {t.subtitle}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} lang={lang} />
        ))}
      </div>
    </PageWrapper>
  );
}
