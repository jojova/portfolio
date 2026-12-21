import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  SiTypescript, SiPython, SiPostgresql, SiReact, SiWebpack,
  SiNestjs, SiNodedotjs, SiExpress, SiAmazonaws,
  SiDocker, SiJenkins, SiGithubactions, SiAmazondynamodb,
  SiGitlab, SiLinux, SiPytorch, SiOpenapiinitiative, SiWebcomponentsdotorg,
} from 'react-icons/si';
import { Link2, GitBranch, Activity, Search, Sparkles, ExternalLink, ArrowUpRight } from 'lucide-react';
import PageWrapper from '@/components/PageWrapper';
import BlurImage from '@/components/BlurImage';
import { profile } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import { uiText } from '@/data/translations';
import { useLanguage } from '@/context/LanguageContext';
import profilePic from '../assets/image.jpeg';

const skillIconMap: Record<string, React.ElementType> = {
  SiTypescript, SiPython, SiPostgresql, SiReact, SiWebpack,
  SiNestjs, SiNodedotjs, SiExpress, SiAmazonaws,
  SiDocker, SiJenkins, SiGithubactions, SiAmazondynamodb,
  SiGitlab, SiLinux, SiPytorch, SiOpenapiinitiative, SiWebcomponentsdotorg,
  Link2, GitBranch, Activity, Search, Sparkles,
};

export default function Home() {
  const { lang } = useLanguage();
  const t = uiText[lang].home;
  const [heroHidden, setHeroHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setHeroHidden(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <PageWrapper>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section>
        {/* Mobile: photo + name inline */}
        <motion.div
          initial={{ opacity: 0, y: 6, scale: 0.98 }}
          animate={
            heroHidden
              ? { opacity: 0, y: -6, scale: 0.96 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 md:hidden"
        >
          <BlurImage
            src={profilePic}
            placeholder={profile.avatarPlaceholder}
            alt={profile.name}
            loading="eager"
            fetchPriority="high"
            wrapperClassName="h-14 w-14 shrink-0 rounded-full ring-1 ring-surface-border"
          />
          <div>
            <h1 className="text-xl font-semibold leading-tight tracking-tight text-ink-primary">
              {profile.name}
            </h1>
            <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {t.eyebrow}
            </p>
          </div>
        </motion.div>

        {/* Desktop hero */}
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={
            heroHidden
              ? { opacity: 0, y: -8, scale: 0.96 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex md:items-center md:gap-7"
        >
          <BlurImage
            src={profilePic}
            placeholder={profile.avatarPlaceholder}
            alt={profile.name}
            loading="eager"
            fetchPriority="high"
            wrapperClassName="h-24 w-24 shrink-0 rounded-full ring-1 ring-surface-border"
          />
          <div className="flex-1 min-w-0">
            <h1 className="text-3xl font-semibold leading-[1.1] tracking-tight text-ink-primary lg:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary md:text-[15px]">
              {t.role}
            </p>
            <p className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {t.eyebrow}
            </p>
          </div>
        </motion.div>

        {/* Role — mobile only */}
        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary md:hidden">
          {t.role}
        </p>

        {/* Spec-sheet meta table */}
        <dl className="mt-5 divide-y divide-surface-border border-y border-surface-border">
          {t.meta.map(({ label, value, href }) => (
            <div key={label} className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:gap-4">
              <dt className="w-28 shrink-0 font-mono text-xs text-ink-muted">{label}</dt>
              <dd className="text-xs text-ink-primary sm:text-sm">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    <span>{value}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 rounded-md bg-ink-primary px-4 py-2 text-xs font-medium text-surface-base transition-opacity hover:opacity-90 sm:text-sm"
          >
            <span>{t.viewProjects}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/experience"
            className="inline-flex items-center gap-1.5 rounded-md border border-surface-border px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink-primary sm:text-sm"
          >
            <span>{t.viewExperience}</span>
          </Link>
        </div>
      </section>

      {/* ── Tech stack ───────────────────────────────────────── */}
      <section className="mt-7">
        <h2 className="mb-3 font-mono text-xs font-medium text-ink-muted">
          // {t.techStack}
        </h2>
        <div className="divide-y divide-surface-border border-y border-surface-border">
          {skillCategories.map(({ category, skills }) => (
            <div
              key={category}
              className="flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-center sm:gap-4"
            >
              <p className="w-28 shrink-0 font-mono text-xs text-ink-muted">
                {t.categories[category] ?? category}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {skills.map((skill) => {
                  const Icon = skill.icon ? skillIconMap[skill.icon] : null;
                  return (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 text-xs text-ink-primary sm:text-[13px]"
                    >
                      {Icon && (
                        <Icon
                          className="h-3.5 w-3.5 shrink-0 text-accent"
                          style={skill.iconColor ? { color: skill.iconColor } : undefined}
                        />
                      )}
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
