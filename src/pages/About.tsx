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
          <p className="text-ink-muted mb-8 text-xs font-medium uppercase tracking-widest">
            About
          </p>

          <div className="space-y-4">
            {profile.bio.map((para, i) => (
              <p key={i} className="text-ink-secondary text-sm leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Social links */}
          <div className="mt-10 flex items-center gap-4">
            {profile.socialLinks.map(({ label, href, icon }) => {
              const Icon = iconMap[icon];
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-secondary hover:text-ink-primary flex items-center gap-1.5 text-sm transition-colors"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              );
            })}
          </div>

          <div className="bg-surface-border mt-8 h-px" />

          <div className="mt-8">
            <p className="text-ink-muted mb-3 text-xs">Currently at</p>
            <p className="text-ink-primary text-sm font-medium">
              Visteon Corporation
            </p>
            <p className="text-ink-secondary mt-0.5 text-xs">
              Trivandrum, India
            </p>
          </div>
        </div>

        {/* ── Contact ───────────────────────────────────────── */}
        <div>
          <p className="text-ink-muted mb-8 text-xs font-medium uppercase tracking-widest">
            Get in touch
          </p>

          {status === 'sent' ? (
            <div className="border-surface-border bg-surface-raised rounded-xl border p-6">
              <p className="text-accent text-sm font-medium">Message sent.</p>
              <p className="text-ink-secondary mt-1 text-xs">
                Thanks for reaching out — I'll get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  className="text-ink-muted mb-1.5 block text-xs"
                  htmlFor="name"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className={inputClass}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  className="text-ink-muted mb-1.5 block text-xs"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  className={inputClass}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  className="text-ink-muted mb-1.5 block text-xs"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className={`${inputClass} resize-none`}
                  placeholder="What's on your mind?"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="bg-accent text-surface-base w-full rounded-lg py-2.5 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50"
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
