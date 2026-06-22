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
      <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-20">
        {/* ── Bio column ────────────────────────────────────── */}
        <div>
          <h1 className="mb-6 text-3xl font-semibold tracking-tight text-ink-primary md:text-4xl">
            About
          </h1>

          {/* Short bio */}
          <div className="space-y-3">
            {profile.bio.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed text-ink-secondary">
                {para}
              </p>
            ))}
          </div>

          {/* Highlight stats */}
          <div className="mt-8 grid grid-cols-2 gap-3">
            {profile.highlights.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-xl border border-surface-border bg-surface-raised p-4"
              >
                <p className="text-base font-semibold text-ink-primary">{value}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{label}</p>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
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
                  <Icon className="h-4 w-4 text-accent" />
                  {label}
                </a>
              );
            })}
          </div>

          {/* Current role */}
          <div className="mt-8 h-px bg-surface-border" />
          <div className="mt-6">
            <p className="mb-1.5 text-xs text-ink-muted">Currently at</p>
            <p className="text-base font-semibold text-ink-primary">Visteon Corporation</p>
            <p className="mt-0.5 text-xs text-ink-muted">Trivandrum, India</p>
          </div>
        </div>

        {/* ── Contact column ────────────────────────────────── */}
        <div>
          <h2 className="mb-6 text-xl font-semibold text-ink-primary">Get in touch</h2>

          {status === 'sent' ? (
            <div className="rounded-xl border border-surface-border bg-surface-raised p-6">
              <p className="text-sm font-semibold text-accent">Message sent.</p>
              <p className="mt-1.5 text-xs text-ink-secondary">
                Thanks for reaching out — I'll get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-muted" htmlFor="name">
                  Name
                </label>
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
              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-2 w-full rounded-lg bg-accent py-3 text-sm font-semibold text-surface-base transition-opacity hover:opacity-90 disabled:opacity-50"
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
