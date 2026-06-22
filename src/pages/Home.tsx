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
          className="h-24 w-24 rounded-2xl object-cover md:h-32 md:w-32 shrink-0"
        />

        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-accent">
            Available for opportunities
          </p>
          <h1 className="text-3xl font-semibold text-ink-primary sm:text-4xl md:text-5xl leading-tight">
            {profile.name}
          </h1>
          <p className="mt-2 text-base text-ink-secondary md:text-lg">
            {profile.role}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-surface-base transition-opacity hover:opacity-90"
            >
              View Projects
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-ink-primary"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────── */}
      <div className="mt-16 h-px bg-surface-border" />

      {/* ── Skills ───────────────────────────────────────────── */}
      <section className="mt-14">
        <p className="mb-8 text-xs font-medium uppercase tracking-widest text-ink-muted">
          Tech Stack
        </p>
        <div className="space-y-8">
          {skillCategories.map(({ category, skills }) => (
            <div key={category} className="flex flex-col gap-3 sm:flex-row sm:gap-0">
              <p className="w-28 shrink-0 text-xs text-ink-muted pt-0.5">{category}</p>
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
          { label: 'Work experience', sub: '3 roles across startups & enterprise', href: '/experience' },
          { label: 'Projects', sub: '4 shipped projects', href: '/projects' },
          { label: 'Get in touch', sub: 'Open to full-time & freelance', href: '/about' },
        ].map(({ label, sub, href }) => (
          <Link
            key={href}
            to={href}
            className="group flex flex-col gap-1 rounded-xl border border-surface-border bg-surface-raised p-4 transition-colors hover:border-accent/30"
          >
            <span className="text-sm font-medium text-ink-primary group-hover:text-accent transition-colors">
              {label} →
            </span>
            <span className="text-xs text-ink-muted">{sub}</span>
          </Link>
        ))}
      </section>
    </PageWrapper>
  );
}
