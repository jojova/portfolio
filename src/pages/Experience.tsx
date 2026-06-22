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
  const start = new Date(startDate + '-01');
  const end = endDate ? new Date(endDate + '-01') : new Date();
  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());
  if (months < 12) return `${months}mo`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  return rem > 0 ? `${years}y ${rem}mo` : `${years}y`;
}

function ExperienceItem({ exp }: { exp: Experience }) {
  return (
    <article className="grid grid-cols-1 gap-4 border-b border-surface-border pb-10 last:border-0 last:pb-0 md:grid-cols-[180px_1fr] md:gap-10">
      {/* Left meta — all muted, clearly support content */}
      <div className="flex flex-row flex-wrap gap-x-3 gap-y-0.5 md:flex-col md:gap-y-1 md:pt-1">
        <p className="text-xs font-medium text-ink-secondary">
          {formatDate(exp.startDate)} — {exp.endDate ? formatDate(exp.endDate) : 'Present'}
        </p>
        <p className="text-xs text-ink-muted">{getDuration(exp.startDate, exp.endDate)}</p>
        <p className="text-xs text-ink-muted">{exp.location}</p>
      </div>

      {/* Right content — clear 3-level hierarchy */}
      <div>
        {/* Level 1 — role title, dominant */}
        <h3 className="text-lg font-semibold leading-snug text-ink-primary">
          {exp.role}
        </h3>

        {/* Level 2 — company, accent color signals it's important but subordinate */}
        <p className="mt-0.5 text-sm font-medium text-accent">
          {exp.company}
        </p>

        {/* Level 3 — bullet points, regular weight, muted */}
        <ul className="mt-4 space-y-2.5">
          {exp.description.map((point, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-secondary">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
              {point}
            </li>
          ))}
        </ul>

        {/* Tags — clearly the lowest level, smallest, most muted */}
        <div className="mt-5 flex flex-wrap gap-1.5">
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
      {/* Page label — recedes behind content */}
      <p className="mb-12 text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
        Experience
      </p>

      <div className="flex flex-col gap-10">
        {experiences.map((exp, i) => (
          <ExperienceItem key={i} exp={exp} />
        ))}
      </div>
    </PageWrapper>
  );
}
