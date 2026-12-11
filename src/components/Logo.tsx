import { Link } from 'react-router-dom';

export function Logo({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const text = variant === 'light' ? 'text-white' : 'text-navy-900';
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="En Choate Technologies home">
      <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
        <rect width="64" height="64" rx="8" fill={variant === 'light' ? '#F7F8FA' : '#101C2C'} />
        <path d="M18 20h20v6H25v6h11v6H25v6h13v6H18z" fill="#101C2C" />
        <rect x="42" y="20" width="6" height="24" fill="#D97835" />
      </svg>
      <span className={`leading-tight ${text}`}>
        <span className="block text-sm font-bold tracking-wide">EN CHOATE</span>
        <span className="block text-[0.65rem] font-medium uppercase tracking-[0.35em] text-copper-400">
          Technologies
        </span>
      </span>
    </Link>
  );
}
