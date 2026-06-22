import { Link, useLocation } from 'react-router-dom';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { User, Briefcase, FolderOpen, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import profilePic from '../assets/image.jpeg';

const iconMap = { FaGithub, FaLinkedin, SiLeetcode };

const navLinks = [
  { label: 'Home', href: '/', Icon: User },
  { label: 'Experience', href: '/experience', Icon: Briefcase },
  { label: 'Projects', href: '/projects', Icon: FolderOpen },
  { label: 'About', href: '/about', Icon: Mail },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <>
      {/* ── Desktop top bar ─────────────────────────────────────── */}
      <header className="border-surface-border bg-surface-base/90 fixed inset-x-0 top-0 z-50 hidden border-b backdrop-blur-md md:block">
        <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-8">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2.5">
            <img
              src={profilePic}
              alt={profile.name}
              className="ring-accent/40 group-hover:ring-accent h-7 w-7 rounded-full object-cover ring-1 transition-all"
            />
            <span className="text-ink-primary text-sm font-medium tracking-tight">
              {profile.name}
            </span>
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-7">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                to={href}
                className={`text-sm transition-colors ${
                  pathname === href
                    ? 'text-accent font-medium'
                    : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                {label}
              </Link>
            ))}
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-secondary hover:text-ink-primary text-sm transition-colors"
            >
              Resume ↗
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {profile.socialLinks.map(({ label, href, icon }) => {
              const Icon = iconMap[icon];
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-ink-muted hover:text-ink-primary transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </nav>
      </header>

      {/* ── Mobile top bar (name only) ──────────────────────────── */}
      <header className="border-surface-border bg-surface-base/90 fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md md:hidden">
        <div className="flex h-12 items-center justify-between px-5">
          <div className="flex items-center gap-2">
            <img
              src={profilePic}
              alt={profile.name}
              className="ring-accent/40 h-6 w-6 rounded-full object-cover ring-1"
            />
            <span className="text-ink-primary text-sm font-medium tracking-tight">
              {profile.name}
            </span>
          </div>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-secondary border-surface-border hover:border-accent/40 hover:text-ink-primary rounded-full border px-3 py-1 text-xs transition-colors"
          >
            Resume ↗
          </a>
        </div>
      </header>

      {/* ── Mobile bottom tab bar ───────────────────────────────── */}
      <nav className="border-surface-border bg-surface-base/95 fixed inset-x-0 bottom-0 z-50 border-t backdrop-blur-md md:hidden">
        <div className="flex h-16 items-center">
          {navLinks.map(({ label, href, Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                to={href}
                className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2 transition-colors"
              >
                <Icon
                  className={`h-5 w-5 transition-colors ${
                    active ? 'text-accent' : 'text-ink-muted'
                  }`}
                />
                <span
                  className={`text-2xs font-medium transition-colors ${
                    active ? 'text-accent' : 'text-ink-muted'
                  }`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
