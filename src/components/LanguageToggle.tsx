import { useLanguage } from '@/context/LanguageContext';

function FlagGB({ className = 'h-3.5 w-5 rounded-[2px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 36" className={className} aria-hidden="true">
      <clipPath id="gb-clip">
        <rect width="60" height="36" rx="3" />
      </clipPath>
      <g clipPath="url(#gb-clip)">
        <rect width="60" height="36" fill="#012169" />
        <path d="M0 0 L60 36 M60 0 L0 36" stroke="#FFF" strokeWidth="7" />
        <path d="M0 0 L60 36 M60 0 L0 36" stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0 V36 M0 18 H60" stroke="#FFF" strokeWidth="11" />
        <path d="M30 0 V36 M0 18 H60" stroke="#C8102E" strokeWidth="6.5" />
      </g>
    </svg>
  );
}

function FlagDE({ className = 'h-3.5 w-5 rounded-[2px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 36" className={className} aria-hidden="true">
      <clipPath id="de-clip">
        <rect width="60" height="36" rx="3" />
      </clipPath>
      <g clipPath="url(#de-clip)">
        <rect width="60" height="12" y="0" fill="#000000" />
        <rect width="60" height="12" y="12" fill="#DD0000" />
        <rect width="60" height="12" y="24" fill="#FFCE00" />
      </g>
    </svg>
  );
}

export default function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();
  const isDe = lang === 'de';
  const Flag = isDe ? FlagDE : FlagGB;

  return (
    <button
      type="button"
      onClick={() => setLang(isDe ? 'en' : 'de')}
      aria-label={isDe ? 'Switch language to English' : 'Sprache auf Deutsch wechseln'}
      className={
        compact
          ? 'flex flex-col items-center justify-center gap-0.5 px-2.5 py-2 text-ink-muted transition-colors hover:text-accent'
          : 'flex w-14 items-center justify-center gap-1.5 rounded-md border border-surface-border bg-surface-raised py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-ink-primary'
      }
    >
      <Flag className={compact ? 'h-3.5 w-5 rounded-[2px]' : 'h-3 w-4 rounded-[2px]'} />
      <span className={compact ? 'text-2xs font-medium' : 'text-xs'}>
        {isDe ? 'DE' : 'EN'}
      </span>
    </button>
  );
}
