import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage, type Lang } from '@/context/LanguageContext';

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

const options: { code: Lang; label: string; short: string; Flag: typeof FlagGB }[] = [
  { code: 'en', label: 'English', short: 'EN', Flag: FlagGB },
  { code: 'de', label: 'Deutsch', short: 'DE', Flag: FlagDE },
];

export default function LanguageDropdown({
  placement = 'down',
  compact = false,
}: {
  placement?: 'down' | 'up';
  compact?: boolean;
}) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = options.find((o) => o.code === lang) ?? options[0];

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
        className={
          compact
            ? 'flex flex-col items-center justify-center gap-0.5 px-2 py-2 text-ink-muted transition-colors hover:text-accent'
            : 'flex items-center gap-1.5 rounded-md border border-surface-border bg-surface-raised px-2 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-ink-primary'
        }
      >
        <current.Flag className={compact ? 'h-3.5 w-5 rounded-[2px]' : 'h-3 w-4 rounded-[2px]'} />
        <span className={compact ? 'text-2xs font-medium' : 'text-xs'}>{current.short}</span>
        {!compact && (
          <ChevronDown
            className={`h-3 w-3 text-ink-muted transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          />
        )}
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language"
          className={`absolute right-0 z-50 min-w-[128px] overflow-hidden rounded-lg border border-surface-border bg-surface-raised p-1 shadow-lg ${
            placement === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'
          }`}
        >
          {options.map(({ code, label, Flag }) => {
            const active = code === lang;
            return (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLang(code);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                  active
                    ? 'bg-accent/10 font-semibold text-accent'
                    : 'text-ink-secondary hover:bg-surface-overlay hover:text-ink-primary'
                }`}
              >
                <Flag className="h-3 w-4 shrink-0 rounded-[2px]" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
