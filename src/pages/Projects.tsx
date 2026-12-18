import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import PageWrapper from '@/components/PageWrapper';
import BlurImage from '@/components/BlurImage';
import { projects, type Project } from '@/data/projects';
import { renderHighlightedText } from '@/lib/renderHighlightedText';
import { uiText } from '@/data/translations';
import { useLanguage, type Lang } from '@/context/LanguageContext';

function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const [noteOpen, setNoteOpen] = useState(false);
  const t = uiText[lang].projects;
  const description = t.items[project.title] ?? project.description;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-surface-border bg-surface-raised transition-all duration-200 hover:border-accent/50 hover:shadow-accent-glow-sm">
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
        <h3 className="text-sm font-semibold leading-snug text-ink-primary">{project.title}</h3>
        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-secondary">
          {renderHighlightedText(description)}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1">
          {project.tech.slice(0, 5).map((t) => (
            <span
              key={t}
              className="rounded border border-surface-border bg-surface-base px-2 py-0.5 text-[11px] text-ink-secondary"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-4 border-t border-surface-border pt-2.5">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
            >
              <FaGithub className="h-4 w-4" />
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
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
                    {project.githubNote ?? t.unavailableNote}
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
            >
              <span>{t.liveDemo}</span>
              <ExternalLink className="h-3.5 w-3.5" />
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
      <div className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
          {t.eyebrow}
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-primary md:text-3xl">
          {t.title}
        </h1>
        <p className="mt-1 text-xs text-ink-secondary md:text-sm">
          {t.subtitle}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} lang={lang} />
        ))}
      </div>
    </PageWrapper>
  );
}
