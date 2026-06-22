import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import PageWrapper from '@/components/PageWrapper';
import { profile } from '@/data/profile';

const iconMap = { FaGithub, FaLinkedin, SiLeetcode };

type Status = 'idle' | 'sending' | 'sent';

export default function About() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('sent');
  }

  const inputClass =
    'w-full rounded-lg border border-surface-border bg-surface-raised px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent/60 focus:outline-none transition-colors';

  return (
    <PageWrapper>
      <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">
        {/* ── Bio ───────────────────────────────────────────── */}
        <div>
          {/* Page label */}
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
            About
          </p>

          {/* Level 1 — bio text, full readable size */}
          <div className="space-y-4">
            {profile.bio.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed text-ink-secondary">
                {para}
              </p>
            ))}
          </div>

          {/* Level 2 — social links, medium prominence */}
          <div className="mt-10 flex flex-wrap items-center gap-5">
            {profile.socialLinks.map(({ label, href, icon }) => {
              const Icon = iconMap[icon];
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              );
            })}
          </div>

          <div className="mt-10 h-px bg-surface-border" />

          {/* Level 3 — current employer block */}
          <div className="mt-8">
            <p className="mb-2 text-xs text-ink-muted">Currently at</p>
            {/* Company name — medium weight, stands out from label */}
            <p className="text-base font-semibold text-ink-primary">Visteon Corporation</p>
            <p className="mt-0.5 text-xs text-ink-muted">Trivandrum, India</p>
          </div>
        </div>

        {/* ── Contact ───────────────────────────────────────── */}
        <div>
          {/* Page label */}
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
            Get in touch
          </p>

          {status === 'sent' ? (
            <div className="rounded-xl border border-surface-border bg-surface-raised p-6">
              {/* Success — accent title + muted body */}
              <p className="text-sm font-semibold text-accent">Message sent.</p>
              <p className="mt-1.5 text-xs text-ink-secondary">
                Thanks for reaching out — I'll get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                {/* Label — small, muted */}
                <label className="mb-1.5 block text-xs font-medium text-ink-muted" htmlFor="name">
                  Name
                </label>
                {/* Input — primary text inside, clearly interactive */}
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className={inputClass}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-muted" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className={inputClass}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-muted" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className={`${inputClass} resize-none`}
                  placeholder="What's on your mind?"
                />
              </div>

              {/* Primary CTA — filled, full-width, high contrast, semibold */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full rounded-lg bg-accent py-3 text-sm font-semibold text-surface-base transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
