import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { User, Briefcase, FolderOpen, Sun, Moon } from 'lucide-react';
import { profile } from '@/data/profile';
import { uiText } from '@/data/translations';
import { useLanguage } from '@/context/LanguageContext';
import { setUrlParam } from '@/lib/utils';
import LanguageToggle from '@/components/LanguageToggle';
import profilePic from '../assets/image.jpeg';

const iconMap = { FaGithub, FaLinkedin, SiLeetcode };

export default function Navbar() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  const t = uiText[lang].nav;
  const navLinks = [
    { label: t.home, href: '/', Icon: User },
    { label: t.experience, href: '/experience', Icon: Briefcase },
    { label: t.projects, href: '/projects', Icon: FolderOpen },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false,
  );

  useEffect(() => {
    setUrlParam('lang', lang);
    setUrlParam('theme', isDark ? 'dark' : 'light');
  }, [lang, isDark, pathname]);

  function toggleTheme() {
    const next = !isDark;
    const root = document.documentElement;
    root.classList.add('theme-transition');
    setIsDark(next);
    root.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    setUrlParam('theme', next ? 'dark' : 'light');
    window.setTimeout(() => {
      root.classList.remove('theme-transition');
    }, 320);
  }

  useEffect(() => {
    if (pathname !== '/') { setScrolled(true); return; }
    setScrolled(window.scrollY > 60);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <>
      {/* ── Desktop top bar ─────────────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-50 hidden border-b border-surface-border bg-surface-base/90 backdrop-blur-md md:block">
        <nav className="mx-auto grid h-14 max-w-5xl grid-cols-[1fr_auto_1fr] items-center px-8">
          {/* Logo — glides in when hero name scrolls out of view */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`justify-self-start group flex items-center gap-2.5 ${scrolled ? '' : 'pointer-events-none'}`}
          >
            <motion.div
              initial={false}
              animate={
                scrolled
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: -6, scale: 0.94 }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2.5"
            >
              <img
                src={profilePic}
                alt={profile.name}
                decoding="async"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="h-7 w-7 rounded-full object-cover ring-1 ring-accent/40 transition-all group-hover:ring-accent select-none"
              />
              <span className="text-sm font-medium tracking-tight text-ink-primary">
                {profile.name}
              </span>
            </motion.div>
          </Link>

          {/* Nav links + theme toggle */}
          <div className="flex items-center gap-4 justify-self-center">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                to={href}
                className={`min-w-[5.25rem] text-center text-sm transition-colors ${
                  pathname === href
                    ? 'font-medium text-accent'
                    : 'font-medium text-ink-muted hover:text-ink-secondary'
                }`}
              >
                {label}
              </Link>
            ))}
            <div className="h-4 w-px bg-surface-border" />
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="rounded-md p-1 text-ink-muted transition-colors hover:text-accent"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-6 justify-self-end">
            {profile.socialLinks.map(({ label, href, icon }) => {
              const Icon = iconMap[icon];
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-1 text-accent/70 transition-colors hover:text-accent"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </nav>
      </header>

      {/* ── Mobile top bar ──────────────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-surface-border bg-surface-base/90 backdrop-blur-md md:hidden">
        <div className="flex h-12 items-center justify-between px-5">
          {/* Logo — glides in when hero name scrolls out of view */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={scrolled ? '' : 'pointer-events-none'}
          >
            <motion.div
              initial={false}
              animate={
                scrolled
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: -6, scale: 0.94 }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2"
            >
              <img
                src={profilePic}
                alt={profile.name}
                decoding="async"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="h-6 w-6 rounded-full object-cover ring-1 ring-accent/40 select-none"
              />
              <span className="text-sm font-medium tracking-tight text-ink-primary">
                {profile.name}
              </span>
            </motion.div>
          </Link>

          {/* Social icons visible on mobile top bar */}
          <div className="flex items-center gap-6">
            {profile.socialLinks.map(({ label, href, icon }) => {
              const Icon = iconMap[icon];
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-1 text-accent/70 transition-colors hover:text-accent"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </header>

      {/* ── Mobile bottom tab bar ───────────────────────────────── */}
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-surface-border bg-surface-base/95 backdrop-blur-md md:hidden">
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
                  className={`h-5 w-5 transition-colors ${active ? 'text-accent' : 'text-ink-muted'}`}
                />
                <span
                  className={`text-2xs font-medium transition-colors ${active ? 'text-accent' : 'text-ink-muted'}`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
          <div className="h-7 w-px shrink-0 bg-surface-border" />
          <div className="flex shrink-0 items-center gap-0.5 px-1.5">
            <LanguageToggle compact />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex w-12 flex-col items-center justify-center gap-0.5 py-2 text-ink-muted transition-colors hover:text-accent"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              <span className="text-2xs font-medium">{isDark ? t.light : t.dark}</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
