import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageWrapper from '@/components/PageWrapper';
import { experiences, type Experience } from '@/data/experience';
import { renderHighlightedText } from '@/lib/renderHighlightedText';
import { uiText } from '@/data/translations';
import { useLanguage, type Lang } from '@/context/LanguageContext';

function formatDate(ym: string, lang: Lang): string {
  const [year, month] = ym.split('-').map(Number);
  return new Date(year, month - 1).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-US', {
    month: 'short',
    year: 'numeric',
  });
}

function formatMonths(totalMonths: number, lang: Lang): string {
  const t = uiText[lang].experience;
  if (totalMonths < 12) {
    return `${totalMonths} ${totalMonths === 1 ? t.monthSingular : t.monthPlural}`;
  }
  const years = Math.floor(totalMonths / 12);
  const rem = totalMonths % 12;
  const yearStr = `${years} ${years === 1 ? t.yearSingular : t.yearPlural}`;
  return rem > 0
    ? `${yearStr} ${rem} ${rem === 1 ? t.monthSingular : t.monthPlural}`
    : yearStr;
}

function getDuration(startDate: string, endDate: string | null, lang: Lang): string {
  const [sy, sm] = startDate.split('-').map(Number);
  const now = new Date();
  const [ey, em] = endDate
    ? endDate.split('-').map(Number)
    : [now.getFullYear(), now.getMonth() + 1];
  return formatMonths((ey - sy) * 12 + (em - sm) + 1, lang);
}

function getTotalExperience(lang: Lang): string {
  const now = new Date();
  const total = experiences.reduce((sum, e) => {
    const [sy, sm] = e.startDate.split('-').map(Number);
    const [ey, em] = e.endDate
      ? e.endDate.split('-').map(Number)
      : [now.getFullYear(), now.getMonth() + 1];
    return sum + (ey - sy) * 12 + (em - sm) + 1;
  }, 0);
  return formatMonths(total, lang);
}

function ExperienceItem({
  exp,
  localized,
  lang,
  defaultOpen = false,
}: {
  exp: Experience;
  localized: { role: string; location: string; description: string[] };
  lang: Lang;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const t = uiText[lang].experience;

  return (
    <article
      className={`overflow-hidden rounded-xl border bg-surface-raised transition-all duration-200 ${
        open
          ? 'border-accent/50 shadow-accent-glow-sm'
          : 'border-surface-border hover:border-accent/50 hover:shadow-accent-glow-sm'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left px-5 py-3.5 flex items-start justify-between gap-6 hover:bg-surface-overlay/50 transition-colors"
        aria-expanded={open}
      >
        <div className="flex flex-col gap-1 min-w-0">
          <div>
            <p className="text-[15px] font-semibold leading-snug text-ink-primary">{localized.role}</p>
            <p className="mt-0.5 text-sm font-medium text-accent">{exp.company}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-secondary">
            <span>{formatDate(exp.startDate, lang)} – {exp.endDate ? formatDate(exp.endDate, lang) : t.present}</span>
            <span className="opacity-30">·</span>
            <span>{getDuration(exp.startDate, exp.endDate, lang)}</span>
            <span className="opacity-30">·</span>
            <span>{localized.location}</span>
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 mt-0.5 text-ink-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="border-t border-surface-border px-5 pt-3.5 pb-4">
          <ul className="space-y-1.5">
            {localized.description.map((point, i) => (
              <li key={i} className="flex gap-2.5 text-xs leading-relaxed text-ink-secondary md:text-[13px]">
                <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent/50" />
                <span>{renderHighlightedText(point)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {exp.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-surface-border bg-surface-base px-2 py-0.5 text-[11px] text-ink-secondary"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

export default function Experience() {
  const { lang } = useLanguage();
  const t = uiText[lang].experience;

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
          {experiences.length} {t.rolesLabel} · {getTotalExperience(lang)} {t.totalLabel} · {t.subtitleSuffix}
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {experiences.map((exp, i) => (
          <ExperienceItem
            key={i}
            exp={exp}
            localized={t.items[i] ?? { role: exp.role, location: exp.location, description: exp.description }}
            lang={lang}
            defaultOpen={i === 0}
          />
        ))}
      </div>
    </PageWrapper>
  );
}
