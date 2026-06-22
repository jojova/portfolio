import { useState } from 'react';
import { Button } from '@/components/ui/button';
import PageWrapper from '@/components/PageWrapper';
import { profile } from '@/data/profile';

export default function About() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('sent');
  }

  return (
    <PageWrapper>
      <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
        {/* Bio */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-6">
            About
          </h2>
          <div className="space-y-4">
            {profile.bio.map((para, i) => (
              <p key={i} className="text-text-secondary leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-6">
            Get in touch
          </h2>
          {status === 'sent' ? (
            <p className="text-primary-cyan text-sm">
              Thanks for reaching out — I'll get back to you soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-text-muted mb-1.5" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full rounded-md border border-ui-border bg-background-card px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-primary-cyan focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs text-text-muted mb-1.5" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full rounded-md border border-ui-border bg-background-card px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-primary-cyan focus:outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-xs text-text-muted mb-1.5" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full rounded-md border border-ui-border bg-background-card px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-primary-cyan focus:outline-none transition-colors resize-none"
                  placeholder="What's on your mind?"
                />
              </div>
              <Button
                type="submit"
                disabled={status === 'sending'}
                className="bg-primary-cyan text-background-dark hover:bg-primary-cyan/90 disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
