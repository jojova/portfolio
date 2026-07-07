import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import PageWrapper from '@/components/PageWrapper';
import { profile } from '@/data/profile';

const iconMap = { FaGithub, FaLinkedin, SiLeetcode };

type Status = 'idle' | 'sending' | 'sent';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('sent');
  }

  const inputClass =
    'w-full rounded-lg border border-surface-border bg-surface-raised px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent/60 focus:outline-none transition-colors';

  return (
    <PageWrapper>
      <div className="mx-auto max-w-md">
        <h1 className="text-3xl font-bold tracking-tight text-ink-primary md:text-4xl">
          Get in touch
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          Open to new roles in backend, full-stack, and AI engineering.
        </p>

        <div className="mt-8 flex justify-between gap-2.5">
          {profile.socialLinks.map(({ label, href, icon }) => {
            const Icon = iconMap[icon];
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-surface-border bg-surface-raised px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-ink-primary"
              >
                <Icon className="h-4 w-4 text-accent" />
                {label}
              </a>
            );
          })}
        </div>

        <div className="mt-10 border-t border-surface-border pt-8">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-secondary">
            Or send a message
          </p>
          {status === 'sent' ? (
            <div className="rounded-xl border border-surface-border bg-surface-raised p-6">
              <p className="text-sm font-semibold text-accent">Message sent.</p>
              <p className="mt-1.5 text-sm text-ink-secondary">
                Thanks for reaching out — I'll get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-secondary" htmlFor="name">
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
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-secondary" htmlFor="email">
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
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-secondary" htmlFor="message">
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
