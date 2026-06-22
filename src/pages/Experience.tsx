import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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
  if (months < 12) return `${months} mo${months !== 1 ? 's' : ''}`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  return rem > 0 ? `${years} yr ${rem} mo${rem !== 1 ? 's' : ''}` : `${years} yr${years !== 1 ? 's' : ''}`;
}

function ExperienceCard({ exp }: { exp: Experience }) {
  return (
    <Card className="border-l-2 border-l-primary-cyan border-t-0 border-r-0 border-b-0 rounded-none bg-background-card shadow-none pl-4">
      <CardHeader className="pb-2 px-0">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          <div>
            <h3 className="font-semibold text-text-primary">{exp.role}</h3>
            <p className="text-sm text-primary-cyan">{exp.company} · {exp.location}</p>
          </div>
          <div className="text-xs text-text-muted whitespace-nowrap">
            {formatDate(exp.startDate)} – {exp.endDate ? formatDate(exp.endDate) : 'Present'}
            <span className="ml-2 text-ui-border">·</span>
            <span className="ml-2">{getDuration(exp.startDate, exp.endDate)}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <ul className="space-y-1 mb-3">
          {exp.description.map((point, i) => (
            <li key={i} className="text-sm text-text-secondary flex gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-text-muted" />
              {point}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5">
          {exp.tech.map((t) => (
            <Badge
              key={t}
              variant="outline"
              className="border-ui-border bg-background-dark text-text-muted text-xs"
            >
              {t}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function Experience() {
  return (
    <PageWrapper>
      <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-10">
        Experience
      </h2>
      <div className="flex flex-col gap-8">
        {experiences.map((exp, i) => (
          <ExperienceCard key={i} exp={exp} />
        ))}
      </div>
    </PageWrapper>
  );
}
