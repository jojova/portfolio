import { Link } from 'react-router-dom';
import PageWrapper from '@/components/PageWrapper';
import { profile } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import profilePic from '../assets/image.jpeg';

const quickLinks = [
  { label: 'Work experience', stat: '3 roles', sub: 'startups & enterprise', href: '/experience' },
  { label: 'Projects',        stat: '4 shipped', sub: 'web, AI, and research', href: '/projects' },
  { label: 'Get in touch',    stat: 'Open to new roles', sub: 'full-time & freelance', href: '/contact' },
];

export default function Home() {
  return (
    <PageWrapper>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="flex items-center gap-5 md:gap-14">
        <img
          src={profilePic}
          alt={profile.name}
          decoding="async"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          className="h-16 w-16 shrink-0 rounded-2xl object-cover select-none md:h-28 md:w-28"
        />
        <div>
          <p className="mb-1.5 text-xs font-medium uppercase tracking-widest text-accent">
            Open to new roles
          </p>
          <h1 className="text-2xl font-semibold leading-tight tracking-tight text-ink-primary md:text-5xl md:leading-none lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary md:mt-2.5 md:text-xl">
            {profile.role}
          </p>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────── */}
      <div className="mt-10 h-px bg-surface-border md:mt-14" />

      {/* ── Metadata + Skills two-col on desktop ─────────────── */}
      <section className="mt-8 md:mt-10 md:grid md:grid-cols-[1fr_auto] md:gap-16">
        {/* Metadata rows */}
        <div className="space-y-3">
          {profile.meta.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-8">
              <span className="w-24 shrink-0 text-xs text-ink-muted">{label}</span>
              <span className="text-sm text-ink-primary">{value}</span>
            </div>
          ))}
        </div>

        {/* Skills — right column on desktop, below on mobile */}
        <div className="mt-8 md:mt-0 md:min-w-[280px]">
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-ink-muted">Tech Stack</p>
          <div className="space-y-3">
            {skillCategories.map(({ category, skills }) => (
              <div key={category} className="flex flex-col gap-1.5 sm:flex-row sm:items-start">
                <p className="w-24 shrink-0 text-xs text-ink-muted">{category}</p>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-surface-border bg-surface-raised px-2.5 py-0.5 text-xs font-medium text-ink-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quick links ──────────────────────────────────────── */}
      <section className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 md:mt-14">
        {quickLinks.map(({ label, stat, sub, href }) => (
          <Link
            key={href}
            to={href}
            className="group flex flex-col gap-2 rounded-xl border border-surface-border bg-surface-raised p-5 transition-colors hover:border-accent/40"
          >
            <span className="text-sm font-semibold text-ink-primary transition-colors group-hover:text-accent">
              {label} →
            </span>
            <span className="text-base font-semibold text-ink-primary">{stat}</span>
            <span className="text-xs text-ink-muted">{sub}</span>
          </Link>
        ))}
      </section>
    </PageWrapper>
  );
}
