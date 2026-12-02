import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../lib/state';
import { Logo } from './Logo';
import { Toasts } from './Toasts';
import { CompassIcon, HomeIcon, LibraryIcon, SparkIcon, UserIcon } from './Icons';

const navItems = [
  { to: '/', label: 'Dashboard', icon: HomeIcon, end: true },
  { to: '/analyze', label: 'Analyse video', icon: SparkIcon },
  { to: '/library', label: 'My library', icon: LibraryIcon },
  { to: '/explore', label: 'Explore', icon: CompassIcon },
  { to: '/profile', label: 'Profile', icon: UserIcon },
];

const mobileItems = navItems.filter((i) => i.to !== '/analyze');

const titles: Record<string, string> = {
  '/': 'Dashboard',
  '/analyze': 'Video analysis',
  '/library': 'My library',
  '/explore': 'Explore',
  '/profile': 'Profile & settings',
};

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

export function AppShell() {
  const { state, savedEntries } = useApp();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  const title =
    titles[location.pathname] ??
    (location.pathname.startsWith('/lesson') ? 'Lesson' : location.pathname.startsWith('/explore') ? 'Explore' : 'TekAI');

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo />
        <nav className="nav" aria-label="Main">
          <span className="nav-label">Workspace</span>
          {navItems.map(({ to, label, icon: NavIcon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <NavIcon size={17} />
              {label}
              {to === '/library' && savedEntries.length > 0 && (
                <span className="nav-count">{savedEntries.length}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-spacer" />

        <div className="sidebar-card">
          <span className="mono">Demo workspace</span>
          <p>
            TekAI is running its demonstration engine. Lessons are coaching templates until a video AI backend is
            connected.
          </p>
        </div>

        <NavLink to="/profile" className="user-chip">
          <span className="avatar">{initials(state.profile.name)}</span>
          <span>
            <span className="user-chip-name">{state.profile.name}</span>
            <span className="user-chip-meta">
              {state.profile.position} · {state.profile.level}
            </span>
          </span>
        </NavLink>
      </aside>

      <div className="main">
        <header className={`topbar${scrolled ? ' scrolled' : ''}`}>
          <div className="row" style={{ gap: 12 }}>
            <span className="topbar-title">{title}</span>
          </div>
          <div className="topbar-actions">
            <NavLink to="/analyze" className="btn btn-primary btn-sm">
              <PlusIcon size={14} /> New analysis
            </NavLink>
            <NavLink to="/profile" className="avatar" aria-label="Open profile" style={{ width: 32, height: 32, borderRadius: 9 }}>
              {initials(state.profile.name)}
            </NavLink>
          </div>
        </header>

        <Outlet />
      </div>

      <nav className="mobile-nav" aria-label="Mobile">
        {mobileItems.slice(0, 2).map(({ to, label, icon: NavIcon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'active' : '')}>
            <NavIcon size={19} />
            {label.split(' ')[0]}
          </NavLink>
        ))}
        <NavLink to="/analyze" className={({ isActive }) => (isActive ? 'active' : '')} aria-label="Analyse a video">
          <span
            style={{
              width: 42,
              height: 34,
              borderRadius: 11,
              background: 'var(--accent)',
              color: 'var(--accent-ink)',
              display: 'grid',
              placeItems: 'center',
              marginTop: -10,
              boxShadow: '0 10px 22px -10px rgba(200,255,60,.9)',
            }}
          >
            <PlusIcon size={20} />
          </span>
          Analyse
        </NavLink>
        {mobileItems.slice(2).map(({ to, label, icon: NavIcon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
            <NavIcon size={19} />
            {label.split(' ')[0]}
          </NavLink>
        ))}
      </nav>

      <Toasts />
    </div>
  );
}

/* Local icon: plus, kept here to avoid a second import block. */
function PlusIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
