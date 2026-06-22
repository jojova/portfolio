import { Link, useLocation } from 'react-router-dom';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { profile } from '@/data/profile';
import profilePic from '../assets/image.jpeg';

const iconMap = { FaGithub, FaLinkedin, SiLeetcode };

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Experience', href: '/experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ui-border bg-background-dark/80 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={profilePic}
            alt={profile.name}
            className="h-8 w-8 rounded-full object-cover ring-2 ring-primary-cyan"
          />
          <span className="font-semibold text-text-primary">{profile.name}</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              to={href}
              className={`text-sm transition-colors ${
                pathname === href
                  ? 'text-primary-cyan'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {label}
            </Link>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            Resume
          </a>
        </div>

        {/* Desktop social icons */}
        <div className="hidden items-center gap-3 md:flex">
          {profile.socialLinks.map(({ label, href, icon }) => {
            const Icon = iconMap[icon];
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-text-muted transition-colors hover:text-primary-cyan"
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>

        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden text-text-secondary">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-64 border-ui-border bg-background-card">
            <div className="mt-8 flex flex-col gap-6">
              {navLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  className={`text-base transition-colors ${
                    pathname === href
                      ? 'text-primary-cyan'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base text-text-secondary transition-colors hover:text-text-primary"
              >
                Resume
              </a>
              <div className="flex gap-4 pt-4 border-t border-ui-border">
                {profile.socialLinks.map(({ label, href, icon }) => {
                  const Icon = iconMap[icon];
                  return (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-text-muted transition-colors hover:text-primary-cyan"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
