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
        {/* Mobile: photo + name inline. Desktop: photo left, full block right */}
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
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-accent">
              Open to new roles
            </p>
            <h1 className="mt-0.5 text-xl font-semibold leading-tight tracking-tight text-ink-primary">
              {profile.name}
            </h1>
          </div>
        </div>

        {/* Desktop hero */}
        <div className="hidden md:flex md:items-start md:gap-16">
          <img
            src={profilePic}
            alt={profile.name}
            decoding="async"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className="h-32 w-32 shrink-0 rounded-2xl object-cover select-none"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
              Open to new roles
            </p>
            <h1 className="mt-2 text-5xl font-semibold leading-tight tracking-tight text-ink-primary lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-base leading-relaxed text-ink-secondary">
              {profile.role}
            </p>
          </div>
        </div>

        {/* Role — mobile only, below the inline row */}
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary md:hidden">
          {profile.role}
        </p>

        {/* Meta rows */}
        <div className="mt-4 space-y-1.5 border-l-2 border-surface-border pl-4">
          {profile.meta.map(({ label, value }) => (
            <div key={label} className="flex gap-3">
              <span className="w-20 shrink-0 text-xs text-ink-muted">{label}</span>
              <span className="text-xs text-ink-secondary md:text-sm">{value}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="inline-flex items-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-surface-base transition-opacity hover:opacity-90"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-lg border border-surface-border px-5 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-ink-primary"
          >
            Get in touch
          </Link>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────── */}
      <div className="mt-8 h-px bg-surface-border md:mt-20" />

      {/* ── Tech stack ───────────────────────────────────────── */}
      <section className="mt-6 md:mt-12">
        <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">
          Tech Stack
        </h2>
        <div className="space-y-5">
          {skillCategories.map(({ category, skills }) => (
            <div key={category} className="flex gap-3">
              <div className="mt-1 w-0.5 shrink-0 rounded-full bg-accent/50" />
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => {
                    const Icon = skill.icon ? skillIconMap[skill.icon] : null;
                    return (
                      <span
                        key={skill.name}
                        className="flex items-center gap-1.5 rounded-md border border-surface-border bg-surface-raised px-2.5 py-1 text-xs font-medium text-ink-secondary"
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
            className="group flex flex-col gap-1.5 rounded-xl border border-surface-border bg-surface-raised p-5 transition-colors hover:border-accent/40"
          >
            <span className="text-xs font-medium text-ink-muted transition-colors group-hover:text-accent/70">
              {label} →
            </span>
            <span className="text-xl font-semibold text-ink-primary">{stat}</span>
            <span className="text-xs text-ink-muted">{sub}</span>
          </Link>
        ))}
      </section>
    </PageWrapper>
  );
}
