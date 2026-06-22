import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { HiX, HiMenuAlt3 } from 'react-icons/hi';

interface NavItem {
  name: string;
  path: string;
  external?: boolean;
}

interface SocialLink {
  name: string;
  icon: React.ElementType;
  url: string;
  ariaLabel: string;
}

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems: NavItem[] = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    {
      name: 'Resume',
      path: 'https://drive.google.com/file/d/1cRt6V5Gb_Bsxae5zRoMCqeUh9gTGNh1n/view?usp=sharing',
      external: true,
    },
  ];

  const socialLinks: SocialLink[] = [
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      url: 'https://linkedin.com/in/joeljohnvarghese1',
      ariaLabel: 'LinkedIn Profile',
    },
    {
      name: 'GitHub',
      icon: FaGithub,
      url: 'https://github.com/jojova',
      ariaLabel: 'GitHub Profile',
    },
    {
      name: 'LeetCode',
      icon: SiLeetcode,
      url: 'https://leetcode.com/u/j0j0v4 ',
      ariaLabel: 'LeetCode Profile',
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  const renderNavItem = (item: NavItem) => {
    if (item.external) {
      return (
        <a
          key={item.name}
          href={item.path}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative text-text-secondary transition-colors hover:text-primary-cyan"
        >
          {item.name}
          <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary-cyan transition-all duration-300 group-hover:w-full"></span>
        </a>
      );
    }

    return (
      <Link
        key={item.name}
        to={item.path}
        onClick={handleNavClick}
        className={`group relative transition-colors ${
          isActive(item.path)
            ? 'text-primary-cyan'
            : 'text-text-secondary hover:text-primary-cyan'
        }`}
      >
        {item.name}
        <span
          className={`absolute -bottom-1 left-0 h-0.5 bg-primary-cyan transition-all duration-300 ${
            isActive(item.path) ? 'w-full' : 'w-0 group-hover:w-full'
          }`}
        ></span>
      </Link>
    );
  };

  const renderMobileNavItem = (item: NavItem) => {
    if (item.external) {
      return (
        <a
          key={item.name}
          href={item.path}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleNavClick}
          className="block py-2 text-text-secondary transition-colors hover:text-primary-cyan"
        >
          {item.name}
        </a>
      );
    }

    return (
      <Link
        key={item.name}
        to={item.path}
        onClick={handleNavClick}
        className={`block py-2 transition-colors ${
          isActive(item.path)
            ? 'text-primary-cyan'
            : 'text-text-secondary hover:text-primary-cyan'
        }`}
      >
        {item.name}
      </Link>
    );
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-ui-border bg-background-slate/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Left: Logo/Profile */}
          <Link
            to="/"
            className="group flex items-center space-x-3"
            onClick={handleNavClick}
          >
            <div className="relative">
              <img
                src="src/assets/image.png" // Replace with your profile picture path
                alt="Joel John Varghese"
                className="h-10 w-10 rounded-full border-2 border-primary-cyan shadow-cyan-glow transition-all group-hover:shadow-cyan-glow-lg md:h-12 md:w-12"
              />
            </div>
            <span className="text-lg font-semibold text-text-primary transition-colors group-hover:text-primary-cyan md:text-xl">
              Joel John Varghese
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <div className="hidden items-center space-x-8 md:flex">
            {navItems.map((item) => renderNavItem(item))}
          </div>

          {/* Right: Social Links */}
          <div className="hidden items-center space-x-4 md:flex">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-cyan/30 text-primary-cyan transition-all hover:bg-primary-cyan hover:text-background-darkest hover:shadow-cyan-glow"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary-cyan/30 text-primary-cyan transition-colors hover:bg-primary-cyan/10 md:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <HiX className="h-6 w-6" />
            ) : (
              <HiMenuAlt3 className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`transition-all duration-300 ease-in-out md:hidden ${
          isMenuOpen
            ? 'max-h-screen opacity-100'
            : 'max-h-0 overflow-hidden opacity-0'
        }`}
      >
        <div className="space-y-4 border-t border-ui-border bg-background-card px-4 py-6">
          {/* Mobile Navigation Links */}
          {navItems.map((item) => renderMobileNavItem(item))}

          {/* Mobile Social Links */}
          <div className="flex items-center space-x-4 border-t border-ui-border pt-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-cyan/30 text-primary-cyan transition-all hover:bg-primary-cyan hover:text-background-darkest"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
