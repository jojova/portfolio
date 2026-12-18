import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import PageWrapper from '@/components/PageWrapper';
import { profile } from '@/data/profile';

const iconMap = { FaGithub, FaLinkedin, SiLeetcode };

export default function Contact() {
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
      </div>
    </PageWrapper>
  );
}
