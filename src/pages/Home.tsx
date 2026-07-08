import { Link } from 'react-router-dom';
import {
  SiTypescript, SiPython, SiPostgresql, SiReact, SiWebpack,
  SiNestjs, SiNodedotjs, SiExpress, SiAmazonaws,
  SiDocker, SiJenkins, SiGithubactions, SiAmazondynamodb,
} from 'react-icons/si';
import PageWrapper from '@/components/PageWrapper';
import { profile } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import profilePic from '../assets/image.jpeg';

const skillIconMap: Record<string, React.ElementType> = {
  SiTypescript, SiPython, SiPostgresql, SiReact, SiWebpack,
  SiNestjs, SiNodedotjs, SiExpress, SiAmazonaws,
  SiDocker, SiJenkins, SiGithubactions, SiAmazondynamodb,
};

const quickLinks = [
  { label: 'Work experience', stat: '3 roles', sub: 'startups & enterprise', href: '/experience' },
  { label: 'Projects',        stat: '4 shipped', sub: 'web, AI, and research', href: '/projects' },
  { label: 'Get in touch',    stat: 'Open to new roles', sub: 'full-time & freelance', href: '/contact' },
];

export default function Home() {
  return (
    <PageWrapper>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section>
        {/* Mobile: photo + name inline */}
        <div className="flex items-center gap-4 md:hidden">
          <img
            src={profilePic}
            alt={profile.name}
            decoding="async"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className="h-14 w-14 shrink-0 rounded-xl object-cover select-none"
          />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              Open to new roles
            </p>
            <h1 className="mt-0.5 text-xl font-bold leading-tight tracking-tight text-ink-primary">
              {profile.name}
            </h1>
          </div>
        </div>

        {/* Desktop hero */}
        <div className="hidden md:flex md:items-start md:gap-14">
          <img
            src={profilePic}
            alt={profile.name}
            decoding="async"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className="h-32 w-32 shrink-0 rounded-2xl object-cover select-none"
          />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              Open to new roles
            </p>
            <h1 className="mt-2 text-5xl font-bold leading-[1.1] tracking-tight text-ink-primary lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {profile.role}
            </p>
          </div>
        </div>

        {/* Role — mobile only */}
        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary md:hidden">
          {profile.role}
        </p>

        {/* Meta rows */}
        <div className="mt-5 space-y-2 border-l-2 border-accent/30 pl-4">
          {profile.meta.map(({ label, value }) => (
            <div key={label} className="flex gap-3">
              <span className="w-20 shrink-0 text-xs font-medium text-ink-muted">{label}</span>
              <span className="text-xs text-ink-secondary md:text-sm">{value}</span>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="inline-flex items-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-surface-base transition-opacity hover:opacity-90"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-lg border border-surface-border px-5 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-ink-primary"
          >
            Get in touch
          </Link>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────── */}
      <div className="mt-8 h-px bg-surface-border md:mt-20" />

      {/* ── Tech stack ───────────────────────────────────────── */}
      <section className="mt-6 md:mt-12">
        <h2 className="mb-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-secondary">
          Tech Stack
        </h2>
        <div className="space-y-5">
          {skillCategories.map(({ category, skills }) => (
            <div key={category} className="flex gap-3">
              <div className="mt-1 w-0.5 shrink-0 rounded-full bg-accent/40" />
              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => {
                    const Icon = skill.icon ? skillIconMap[skill.icon] : null;
                    return (
                      <span
                        key={skill.name}
                        className="flex items-center gap-1.5 rounded-md border border-surface-border bg-surface-raised px-2.5 py-1 text-xs text-ink-secondary"
                      >
                        {Icon && <Icon className="h-3 w-3 shrink-0" style={{ color: skill.iconColor }} />}
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Quick links ──────────────────────────────────────── */}
      <section className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 md:mt-20">
        {quickLinks.map(({ label, stat, sub, href }) => (
          <Link
            key={href}
            to={href}
            className="group relative flex flex-col gap-1 overflow-hidden rounded-xl border border-surface-border bg-surface-raised p-5 transition-all duration-200 hover:border-accent/50 hover:shadow-accent-glow-sm"
          >
            <div className="absolute left-0 top-0 h-full w-0.5 bg-accent/40 transition-all duration-200 group-hover:bg-accent/80" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent/70 transition-colors group-hover:text-accent">
              {label} →
            </span>
            <span className="mt-1.5 text-base font-semibold leading-snug text-ink-primary">{stat}</span>
            <span className="mt-0.5 text-xs text-ink-secondary">{sub}</span>
          </Link>
        ))}
      </section>
    </PageWrapper>
  );
}
