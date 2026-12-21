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
    <article className="py-3.5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="group flex w-full flex-col gap-1 text-left md:flex-row md:items-baseline md:gap-6"
        aria-expanded={open}
      >
        <div className="shrink-0 font-mono text-xs text-ink-muted md:w-44">
          <div>
            {formatDate(exp.startDate, lang)} – {exp.endDate ? formatDate(exp.endDate, lang) : t.present}
          </div>
          <div className="mt-0.5 text-[11px] text-ink-muted/80">
            {getDuration(exp.startDate, exp.endDate, lang)}
          </div>
        </div>

        <div className="flex flex-1 items-start justify-between gap-4 min-w-0">
          <div className="min-w-0">
            <p className="text-[15px] font-semibold leading-snug text-ink-primary transition-colors group-hover:text-accent">
              {localized.role}
            </p>
            <p className="mt-0.5 text-xs text-ink-secondary md:text-sm">
              {exp.company} <span className="text-ink-muted">· {localized.location}</span>
            </p>
          </div>
          <ChevronDown
            className={`mt-1 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${open ? 'rotate-180 text-accent' : ''}`}
          />
        </div>
      </button>

      {open && (
        <div className="mt-3 md:pl-[12.5rem]">
          <ul className="space-y-1.5">
            {localized.description.map((point, i) => (
              <li key={i} className="flex gap-2.5 text-xs leading-relaxed text-ink-secondary md:text-[13px]">
                <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
                <span>{renderHighlightedText(point)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2.5 font-mono text-[11px] text-ink-muted">
            {exp.tech.join(' · ')}
          </p>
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
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-ink-primary md:text-3xl">
          {t.title}
        </h1>
        <p className="font-mono text-xs text-ink-muted">
          {experiences.length} {t.rolesLabel} · {getTotalExperience(lang)} {t.totalLabel}
        </p>
      </div>
      <div className="divide-y divide-surface-border border-y border-surface-border">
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
