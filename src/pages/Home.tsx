import { Link } from 'react-router-dom';
import PageWrapper from '@/components/PageWrapper';
import { profile } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import profilePic from '../assets/image.jpeg';

export default function Home() {
  return (
    <PageWrapper>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="flex flex-col gap-8 md:flex-row md:items-center md:gap-16">
        <img
          src={profilePic}
          alt={profile.name}
          className="h-20 w-20 shrink-0 rounded-2xl object-cover md:h-28 md:w-28"
        />

        <div>
          {/* Level 3 — availability tag, smallest, accent color draws eye */}
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-accent">
            Available for opportunities
          </p>

          {/* Level 1 — dominant name */}
          <h1 className="text-4xl font-semibold leading-none tracking-tight text-ink-primary sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>

          {/* Level 2 — role, clearly subordinate but readable */}
          <p className="mt-3 text-lg font-normal text-ink-secondary md:text-xl">
            {profile.role}
          </p>

          {/* CTAs — clear visual difference between primary and secondary */}
          <div className="mt-8 flex flex-wrap gap-3">
            {/* Primary: filled, high contrast */}
            <Link
              to="/projects"
              className="inline-flex items-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-surface-base transition-opacity hover:opacity-90"
            >
              View Projects
            </Link>
            {/* Secondary: ghost, clearly lesser weight */}
            <Link
              to="/about"
              className="inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-medium text-ink-secondary underline-offset-2 transition-colors hover:text-ink-primary"
            >
              Get in touch →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────── */}
      <div className="mt-16 h-px bg-surface-border" />

      {/* ── Skills ───────────────────────────────────────────── */}
      <section className="mt-14">
        {/* Section label — muted, small, sits above content without competing */}
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
          Tech Stack
        </p>

        <div className="space-y-5">
          {skillCategories.map(({ category, skills }) => (
            <div key={category} className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:gap-0">
              {/* Category label — muted, visually distinct from skill pills */}
              <p className="w-28 shrink-0 pt-0.5 text-xs text-ink-muted">{category}</p>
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
      <section className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: 'Work experience', sub: '3 roles · startups & enterprise', href: '/experience' },
          { label: 'Projects', sub: '4 shipped projects', href: '/projects' },
          { label: 'Get in touch', sub: 'Full-time & freelance', href: '/about' },
        ].map(({ label, sub, href }) => (
          <Link
            key={href}
            to={href}
            className="group flex flex-col gap-1.5 rounded-xl border border-surface-border bg-surface-raised p-5 transition-colors hover:border-accent/40"
          >
            {/* Card label — medium weight, primary color */}
            <span className="text-sm font-semibold text-ink-primary transition-colors group-hover:text-accent">
              {label} →
            </span>
            {/* Card sub — muted, clearly supporting */}
            <span className="text-xs text-ink-muted">{sub}</span>
          </Link>
        ))}
      </section>
    </PageWrapper>
  );
}
