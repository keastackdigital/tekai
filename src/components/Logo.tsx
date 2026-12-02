import { Link } from 'react-router-dom';

export function Logo({ to = '/', subtitle = true }: { to?: string; subtitle?: boolean }) {
  return (
    <Link to={to} className="brand" aria-label="TekAI home">
      <span className="brand-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M5 5.5h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M12 5.5v13.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="16.6" cy="17" r="2.4" fill="currentColor" />
        </svg>
      </span>
      <span>
        <span className="brand-word">
          Tek<span>AI</span>
        </span>
        {subtitle && <span className="brand-sub">Football learning</span>}
      </span>
    </Link>
  );
}
