import { PORTFOLIO_DATA } from '../data/portfolioData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onOpenAdmin }: { onOpenAdmin: () => void }) {
  const { profile } = PORTFOLIO_DATA;
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '2.25rem 1.5rem',
        color: 'var(--text-muted)',
        fontSize: '0.86rem',
      }}
    >
      <div
        className="section-container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.25rem',
        }}
      >
        <div>
          <div className="font-display" style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '1rem' }}>
            {profile.name}
          </div>
          <div style={{ fontSize: '0.84rem', marginTop: 2 }}>
            Building, learning, and exploring technology.
          </div>
        </div>

        <nav aria-label="Footer Navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.15rem' }}>
          {QUICK_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.85rem' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '6px',
              padding: '3px 8px',
              color: 'var(--text-muted)',
              fontSize: '0.76rem',
              cursor: 'pointer',
            }}
          >
            Admin
          </button>
          <span>© {year}</span>
        </div>
      </div>
    </footer>
  );
}
