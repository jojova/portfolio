import { Link } from 'react-router-dom';
import PageWrapper from '@/components/PageWrapper';
import { profile } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import profilePic from '../assets/image.jpeg';

const quickLinks = [
  { label: 'Work experience', stat: '3 roles', sub: 'startups & enterprise', href: '/experience' },
  { label: 'Projects',        stat: '4 shipped', sub: 'web, AI, and research', href: '/projects' },
  { label: 'Get in touch',    stat: 'Open to work', sub: 'full-time & freelance', href: '/about' },
];

export default function Home() {
  return (
    <PageWrapper>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="flex flex-col gap-5 md:flex-row md:items-center md:gap-14">
        <img
          src={profilePic}
          alt={profile.name}
          decoding="async"
          className="h-20 w-20 shrink-0 rounded-2xl object-cover md:h-28 md:w-28"
        />
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-accent">
            Available for opportunities
          </p>
          <h1 className="text-4xl font-semibold leading-none tracking-tight text-ink-primary sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-2.5 text-lg font-normal text-ink-secondary md:text-xl">
            {profile.role}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {/* Primary CTA */}
            <Link
              to="/projects"
              className="inline-flex items-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-surface-base transition-opacity hover:opacity-90"
            >
              View Projects
            </Link>
            {/* Secondary CTA — bordered so it reads as a button, not a link */}
            <Link
              to="/about"
              className="inline-flex items-center rounded-lg border border-surface-border px-5 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-ink-primary"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────── */}
      <div className="mt-10 h-px bg-surface-border md:mt-14" />

      {/* ── Skills ───────────────────────────────────────────── */}
      <section className="mt-8 md:mt-12">
        <h2 className="mb-6 text-xl font-semibold text-ink-primary">Tech Stack</h2>
        <div className="space-y-4">
          {skillCategories.map(({ category, skills }) => (
            <div key={category} className="flex flex-col gap-2 sm:flex-row sm:items-start">
              <p className="w-24 shrink-0 pt-1 text-xs text-ink-muted">{category}</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-surface-border bg-surface-raised px-3 py-1 text-xs font-medium text-ink-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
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
            {/* Stat — prominent, accent-adjacent weight */}
            <span className="text-base font-semibold text-ink-primary">{stat}</span>
            {/* Supporting detail — muted */}
            <span className="text-xs text-ink-muted">{sub}</span>
          </Link>
        ))}
      </section>
    </PageWrapper>
  );
}
