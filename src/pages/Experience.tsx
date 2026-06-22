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
  // Sum months from earliest start to latest end
  const starts = experiences.map((e) => e.startDate);
  const earliest = starts.reduce((a, b) => (a < b ? a : b));
  const [sy, sm] = earliest.split('-').map(Number);
  const now = new Date();
  const months = (now.getFullYear() - sy) * 12 + (now.getMonth() + 1 - sm) + 1;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  const yearStr = `${years} ${years === 1 ? 'year' : 'years'}`;
  return rem > 0 ? `${yearStr} ${rem} ${rem === 1 ? 'month' : 'months'}` : yearStr;
}

function ExperienceItem({ exp }: { exp: Experience }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="rounded-xl border border-surface-border bg-surface-raised overflow-hidden">
      {/* Summary row — always visible, clickable to toggle */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left px-5 py-4 flex items-start justify-between gap-4 hover:bg-surface-border/20 transition-colors"
        aria-expanded={open}
      >
        <div className="flex flex-col gap-1.5 min-w-0">
          {/* Date range + duration */}
          <p className="text-xs text-ink-muted">
            {formatDate(exp.startDate)} — {exp.endDate ? formatDate(exp.endDate) : 'Present'}
            <span className="mx-1.5">·</span>
            {getDuration(exp.startDate, exp.endDate)}
          </p>
          {/* Location */}
          <p className="text-xs text-ink-muted">{exp.location}</p>
          {/* Role + Company */}
          <p className="text-base font-semibold text-ink-primary leading-snug">{exp.role}</p>
          <p className="text-sm font-medium text-accent">{exp.company}</p>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 mt-1 text-ink-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Collapsible detail */}
      {open && (
        <div className="px-5 pb-5 border-t border-surface-border pt-4">
          <ul className="space-y-2.5">
            {exp.description.map((point, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-secondary">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {exp.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-surface-border px-2.5 py-0.5 text-xs text-ink-muted"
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
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-ink-primary md:text-4xl">
          Experience
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          {experiences.length} roles over {getTotalExperience()} · startups and enterprise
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
