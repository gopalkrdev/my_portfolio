import { useEffect, useState } from 'react';
import { Menu, X, Search, Briefcase, Terminal } from 'lucide-react';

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
  monogram: string;
  onOpenPalette: () => void;
  onOpenRecruiterBrief: () => void;
  onOpenTerminal: () => void;
}

export function Navbar({
  name,
  monogram,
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

      // Active section tracking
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
          padding: '0.65rem 1.15rem',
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
            background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-cyan))',
            transition: 'width 0.1s linear',
          }}
        />

        <a
          href="#home"
          className="font-display"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: 'var(--text-primary)',
            fontWeight: 700,
            fontSize: '1.02rem',
            letterSpacing: '-0.02em',
          }}
        >
          <span
            className="font-mono"
            style={{
              width: 32,
              height: 32,
              borderRadius: '9px',
              display: 'grid',
              placeItems: 'center',
              fontSize: '0.78rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.25), rgba(6, 182, 212, 0.25))',
              border: '1px solid rgba(96, 165, 250, 0.4)',
              color: '#93c5fd',
            }}
          >
            {monogram}
          </span>
          <span>{name}</span>
        </a>

        <nav aria-label="Primary Navigation" className="desktop-nav" style={{ display: 'flex', gap: '1.5rem' }}>
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                style={{
                  position: 'relative',
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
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
                      background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-cyan))',
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={onOpenRecruiterBrief}
            className="desktop-cta"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0.48rem 0.85rem',
              borderRadius: '9px',
              border: '1px solid rgba(20, 184, 166, 0.35)',
              background: 'rgba(20, 184, 166, 0.1)',
              color: '#5eead4',
              fontSize: '0.8rem',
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
            title="Open Interactive Terminal"
            className="desktop-cta font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '0.46rem 0.7rem',
              borderRadius: '9px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              background: 'rgba(255, 255, 255, 0.04)',
              color: '#38bdf8',
              fontSize: '0.76rem',
              cursor: 'pointer',
            }}
          >
            <Terminal size={13} />
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="desktop-cta font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0.46rem 0.75rem',
              borderRadius: '9px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              background: 'rgba(255, 255, 255, 0.04)',
              color: 'var(--text-muted)',
              fontSize: '0.76rem',
              cursor: 'pointer',
            }}
          >
            <Search size={13} />
            <span>⌘K</span>
          </button>

          <a
            href="#contact"
            className="btn-primary desktop-cta"
            style={{ padding: '0.52rem 1.05rem', fontSize: '0.84rem' }}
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
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#fff',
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
                  color: isActive ? '#60a5fa' : 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.96rem',
                  fontWeight: isActive ? 600 : 500,
                  padding: '8px 10px',
                  borderRadius: '8px',
                  background: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                }}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-primary"
            style={{ justifyContent: 'center', marginTop: '0.4rem' }}
          >
            Let&apos;s Connect
          </a>
        </nav>
      )}

      <style>{`
        @media (max-width: 860px) {
          .desktop-nav, .desktop-cta { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
