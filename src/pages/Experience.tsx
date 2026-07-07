import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageWrapper from '@/components/PageWrapper';
import { experiences, type Experience } from '@/data/experience';

function formatDate(ym: string): string {
  const [year, month] = ym.split('-').map(Number);
  return new Date(year, month - 1).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

function getDuration(startDate: string, endDate: string | null): string {
  const [sy, sm] = startDate.split('-').map(Number);
  const now = new Date();
  const [ey, em] = endDate
    ? endDate.split('-').map(Number)
    : [now.getFullYear(), now.getMonth() + 1];
  const months = (ey - sy) * 12 + (em - sm) + 1;
  if (months < 12) return `${months} ${months === 1 ? 'month' : 'months'}`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  const yearStr = `${years} ${years === 1 ? 'year' : 'years'}`;
  return rem > 0 ? `${yearStr} ${rem} ${rem === 1 ? 'month' : 'months'}` : yearStr;
}

function getTotalExperience(): string {
  const now = new Date();
  const total = experiences.reduce((sum, e) => {
    const [sy, sm] = e.startDate.split('-').map(Number);
    const [ey, em] = e.endDate
      ? e.endDate.split('-').map(Number)
      : [now.getFullYear(), now.getMonth() + 1];
    return sum + (ey - sy) * 12 + (em - sm) + 1;
  }, 0);
  const years = Math.floor(total / 12);
  const rem = total % 12;
  const yearStr = `${years} ${years === 1 ? 'year' : 'years'}`;
  return rem > 0 ? `${yearStr} ${rem} ${rem === 1 ? 'month' : 'months'}` : yearStr;
}

function ExperienceItem({ exp }: { exp: Experience }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="overflow-hidden rounded-xl border border-surface-border bg-surface-raised">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left px-6 py-5 flex items-start justify-between gap-6 hover:bg-white/[0.02] transition-colors"
        aria-expanded={open}
      >
        <div className="flex flex-col gap-3 min-w-0">
          {/* Role — primary, largest */}
          <div>
            <p className="text-base font-semibold leading-snug text-ink-primary">{exp.role}</p>
            <p className="mt-0.5 text-sm font-medium text-accent">{exp.company}</p>
          </div>
          {/* Meta — clearly secondary */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
            <span>{formatDate(exp.startDate)} — {exp.endDate ? formatDate(exp.endDate) : 'Present'}</span>
            <span className="text-surface-border">·</span>
            <span>{getDuration(exp.startDate, exp.endDate)}</span>
            <span className="text-surface-border">·</span>
            <span>{exp.location}</span>
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 mt-1 text-ink-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="px-6 pb-6 border-t border-surface-border pt-5">
          <ul className="space-y-3">
            {exp.description.map((point, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-secondary">
                <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {exp.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-surface-border px-2.5 py-1 text-xs text-ink-muted"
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
  return (
    <PageWrapper>
      <div className="mb-12">
        <h1 className="text-3xl font-semibold tracking-tight text-ink-primary md:text-4xl">
          Experience
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          {experiences.length} roles · {getTotalExperience()} total · startups and enterprise
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {experiences.map((exp, i) => (
          <ExperienceItem key={i} exp={exp} />
        ))}
      </div>
    </PageWrapper>
  );
}
