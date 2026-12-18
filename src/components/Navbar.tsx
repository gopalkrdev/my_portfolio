import { useEffect, useState } from 'react';
import { Menu, X, Command, Briefcase, Terminal, Sun, Moon } from 'lucide-react';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  name: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onOpenRecruiterBrief: () => void;
  onOpenTerminal: () => void;
}

export function Navbar({
  name,
  theme,
  onToggleTheme,
  onOpenPalette,
  onOpenRecruiterBrief,
  onOpenTerminal,
}: NavbarProps) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min((window.scrollY / total) * 100, 100) : 0);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLight = theme === 'light';

  return (
    <header
      style={{
        position: 'fixed',
        top: 14,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '0 1.25rem',
      }}
    >
      <div
        className="glass-panel"
        style={{
          maxWidth: 1180,
          margin: '0 auto',
          borderRadius: '16px',
          padding: '0.6rem 1.1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            height: 2,
            width: `${progress}%`,
            background: isLight
              ? 'linear-gradient(90deg, #f97316, #ea580c)'
              : 'linear-gradient(90deg, var(--accent-blue), var(--accent-cyan))',
            transition: 'width 0.1s linear',
          }}
        />

        {/* Custom Geometric GK Logo */}
        <a
          href="#home"
          className="font-display"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: 'var(--text-primary)',
            fontWeight: 800,
            fontSize: '1.02rem',
            letterSpacing: '-0.02em',
          }}
        >
          <svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="navLogoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={isLight ? '#f97316' : '#3b82f6'} />
                <stop offset="100%" stopColor={isLight ? '#ea580c' : '#06b6d4'} />
              </linearGradient>
            </defs>
            <rect
              width="64"
              height="64"
              rx="16"
              fill={isLight ? '#fff7ed' : '#0b1222'}
              stroke="url(#navLogoGrad)"
              strokeWidth="3"
            />
            <path
              d="M28 21H19C16.79 21 15 22.79 15 25V39C15 41.21 16.79 43 19 43H28C29.66 43 31 41.66 31 40V32H23.5"
              stroke={isLight ? '#0f172a' : '#ffffff'}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M37 21V43M49 21L38.5 32L49.5 43"
              stroke="url(#navLogoGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{name}</span>
        </a>

        <nav aria-label="Primary Navigation" className="desktop-nav" style={{ display: 'flex', gap: '1.35rem' }}>
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                style={{
                  position: 'relative',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                  textDecoration: 'none',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 600 : 500,
                  padding: '4px 2px',
                  transition: 'color 0.2s ease',
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: -2,
                      height: 2,
                      borderRadius: 999,
                      background: isLight
                        ? 'linear-gradient(90deg, #f97316, #ea580c)'
                        : 'linear-gradient(90deg, var(--accent-blue), var(--accent-cyan))',
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          {/* Theme Switcher */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to White-Orange Light Mode'}
            title={isLight ? 'Dark Theme' : 'White & Orange Light Theme'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 34,
              height: 34,
              borderRadius: '9px',
              border: '1px solid var(--border-glass)',
              background: isLight ? '#fff7ed' : 'rgba(255, 255, 255, 0.05)',
              color: isLight ? '#ea580c' : '#fbbf24',
              cursor: 'pointer',
            }}
          >
            {isLight ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <button
            type="button"
            onClick={onOpenRecruiterBrief}
            className="desktop-cta"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0.46rem 0.8rem',
              borderRadius: '9px',
              border: isLight ? '1px solid rgba(234, 88, 12, 0.35)' : '1px solid rgba(20, 184, 166, 0.35)',
              background: isLight ? 'rgba(249, 115, 22, 0.1)' : 'rgba(20, 184, 166, 0.1)',
              color: isLight ? '#ea580c' : '#5eead4',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Briefcase size={13} />
            <span>Recruiter Brief</span>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open developer terminal"
            title="Interactive Terminal"
            className="desktop-cta"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 34,
              height: 34,
              borderRadius: '9px',
              border: '1px solid var(--border-glass)',
              background: isLight ? '#f8fafc' : 'rgba(255, 255, 255, 0.04)',
              color: isLight ? '#ea580c' : '#38bdf8',
              cursor: 'pointer',
            }}
          >
            <Terminal size={14} />
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title="Search & Commands (Ctrl+K)"
            className="desktop-cta font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '0.44rem 0.72rem',
              borderRadius: '9px',
              border: isLight ? '1px solid rgba(234, 88, 12, 0.3)' : '1px solid rgba(59, 130, 246, 0.3)',
              background: isLight
                ? 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(251,146,60,0.08))'
                : 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(6,182,212,0.08))',
              color: isLight ? '#c2410c' : '#93c5fd',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Command size={13} />
            <span>K</span>
          </button>

          <a
            href="#contact"
            className="btn-primary desktop-cta"
            style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            style={{
              display: 'none',
              background: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border-glass)',
              borderRadius: '8px',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              padding: 6,
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="glass-panel"
          style={{
            maxWidth: 1180,
            margin: '8px auto 0',
            borderRadius: '16px',
            padding: '0.9rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
          }}
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  color: isActive ? (isLight ? '#ea580c' : '#60a5fa') : 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.96rem',
                  fontWeight: isActive ? 600 : 500,
                  padding: '8px 10px',
                  borderRadius: '8px',
                  background: isActive
                    ? isLight
                      ? 'rgba(249, 115, 22, 0.1)'
                      : 'rgba(59, 130, 246, 0.1)'
                    : 'transparent',
                }}
              >
                {item.label}
              </a>
            );
          })}
          <div style={{ display: 'flex', gap: '8px', marginTop: '0.35rem' }}>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRecruiterBrief();
              }}
              className="btn-ghost"
              style={{ flex: 1, justifyContent: 'center', fontSize: '0.84rem' }}
            >
              Recruiter Brief
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTerminal();
              }}
              className="btn-ghost"
              style={{ flex: 1, justifyContent: 'center', fontSize: '0.84rem' }}
            >
              Terminal
            </button>
          </div>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-primary"
            style={{ justifyContent: 'center', marginTop: '0.25rem' }}
          >
            Let&apos;s Connect
          </a>
        </nav>
      )}

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav, .desktop-cta { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
