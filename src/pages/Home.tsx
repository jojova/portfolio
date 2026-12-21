import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  SiTypescript, SiPython, SiPostgresql, SiReact, SiWebpack,
  SiNestjs, SiNodedotjs, SiExpress, SiAmazonaws,
  SiDocker, SiJenkins, SiGithubactions, SiAmazondynamodb,
  SiGitlab, SiLinux, SiPytorch, SiOpenapiinitiative, SiWebcomponentsdotorg,
} from 'react-icons/si';
import { Link2, GitBranch, Activity, Search, Sparkles, ExternalLink } from 'lucide-react';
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
            wrapperClassName="h-14 w-14 shrink-0 rounded-xl"
          />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              {t.eyebrow}
            </p>
            <h1 className="mt-0.5 text-xl font-bold leading-tight tracking-tight text-ink-primary">
              {profile.name}
            </h1>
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
          className="hidden md:flex md:items-center md:gap-8"
        >
          <BlurImage
            src={profilePic}
            placeholder={profile.avatarPlaceholder}
            alt={profile.name}
            loading="eager"
            fetchPriority="high"
            wrapperClassName="h-24 w-24 shrink-0 rounded-2xl"
          />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              {t.eyebrow}
            </p>
            <h1 className="mt-1.5 text-3xl font-bold leading-[1.1] tracking-tight text-ink-primary md:text-4xl lg:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary md:text-base">
              {t.role}
            </p>
          </div>
        </motion.div>

        {/* Role — mobile only */}
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary md:hidden">
          {t.role}
        </p>

        {/* Meta rows */}
        <div className="mt-4 space-y-2 border-l-2 border-accent/30 pl-4">
          {t.meta.map(({ label, value, href }) => (
            <div key={label} className="flex items-baseline gap-3">
              <span className="w-24 shrink-0 text-xs font-medium text-ink-muted">{label}</span>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent md:text-sm"
                >
                  <span>{value}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              ) : (
                <span className="text-xs text-ink-secondary md:text-sm">{value}</span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-surface-base transition-opacity hover:opacity-90"
          >
            {t.viewProjects}
          </Link>
          <Link
            to="/experience"
            className="inline-flex items-center rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-ink-primary"
          >
            {t.viewExperience}
          </Link>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────── */}
      <div className="my-5 h-px bg-surface-border md:my-6" />

      {/* ── Tech stack ───────────────────────────────────────── */}
      <section>
        <h2 className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-secondary">
          {t.techStack}
        </h2>
        <div className="space-y-3">
          {skillCategories.map(({ category, skills }) => (
            <div key={category} className="flex gap-3">
              <div className="mt-1 w-0.5 shrink-0 rounded-full bg-accent/40" />
              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary">
                  {t.categories[category] ?? category}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => {
                    const Icon = skill.icon ? skillIconMap[skill.icon] : null;
                    return (
                      <span
                        key={skill.name}
                        className="flex items-center gap-1.5 rounded-md border border-surface-border bg-surface-raised px-2.5 py-1 text-xs text-ink-secondary"
                      >
                        {Icon && (
                          <Icon
                            className="h-3 w-3 shrink-0 text-accent"
                            style={skill.iconColor ? { color: skill.iconColor } : undefined}
                          />
                        )}
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
