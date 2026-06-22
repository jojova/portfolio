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

function ExperienceItem({ exp }: { exp: Experience }) {
  return (
    <article className="grid grid-cols-1 gap-3 border-b border-surface-border pb-10 last:border-0 last:pb-0 md:grid-cols-[160px_1fr] md:gap-10">
      {/* Left meta */}
      <div className="flex flex-row flex-wrap items-center gap-x-2 gap-y-0 text-xs text-ink-muted md:flex-col md:items-start md:gap-y-1 md:pt-1">
        <p className="font-medium text-ink-secondary">
          {formatDate(exp.startDate)} — {exp.endDate ? formatDate(exp.endDate) : 'Present'}
        </p>
        <span className="md:hidden">·</span>
        <p>{getDuration(exp.startDate, exp.endDate)}</p>
        <span className="md:hidden">·</span>
        <p>{exp.location}</p>
      </div>

      {/* Right content */}
      <div>
        <h3 className="text-lg font-semibold leading-snug text-ink-primary">{exp.role}</h3>
        <p className="mt-1 text-sm font-medium text-accent">{exp.company}</p>

        <ul className="mt-5 space-y-2.5">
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
              className="rounded-md border border-surface-border bg-surface-raised px-2.5 py-0.5 text-xs text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <PageWrapper>
      <h1 className="mb-10 text-3xl font-semibold tracking-tight text-ink-primary md:text-4xl">
        Experience
      </h1>
      <div className="flex flex-col gap-10">
        {experiences.map((exp, i) => (
          <ExperienceItem key={i} exp={exp} />
        ))}
      </div>
    </PageWrapper>
  );
}
