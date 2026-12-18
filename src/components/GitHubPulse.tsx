import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Star, ExternalLink, Code2 } from 'lucide-react';

interface GitHubUser {
  login: string;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  updated_at: string;
}

export function GitHubPulse() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('https://api.github.com/users/gopalkrdev').then((r) => (r.ok ? r.json() : null)),
      fetch('https://api.github.com/users/gopalkrdev/repos?sort=updated&per_page=6').then((r) =>
        r.ok ? r.json() : []
      ),
    ])
      .then(([u, r]) => {
        if (!active) return;
        if (u && u.login) setUser(u);
        if (Array.isArray(r)) setRepos(r);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!loading && !user && repos.length === 0) return null;

  return (
    <section id="github-activity" className="section-container" style={{ padding: '4.5rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        <div>
          <span
            className="font-mono"
            style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
          >
            LIVE OPEN-SOURCE ACTIVITY
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.45rem)',
              fontWeight: 800,
              marginTop: '0.35rem',
              letterSpacing: '-0.025em',
            }}
          >
            GitHub Repositories (@gopalkrdev)
          </h2>
        </div>

        {user && (
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="glass-panel font-mono" style={statPillStyle}>
              <GitBranch size={13} color="#38bdf8" /> {user.public_repos} Public Repos
            </span>
            <a
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
            >
              View GitHub <ExternalLink size={13} />
            </a>
          </div>
        )}
      </motion.div>

      {loading ? (
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Loading live repositories from GitHub...
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '1rem',
          }}
        >
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="glass-panel"
              style={{
                borderRadius: '16px',
                padding: '1.25rem',
                textDecoration: 'none',
                color: 'inherit',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.75rem',
                transition: 'border-color 0.2s ease, transform 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.45)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-glass)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '0.4rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#f8fafc' }}>
                    <Code2 size={15} color="#38bdf8" />
                    {repo.name}
                  </span>
                  <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                    <Star size={12} /> {repo.stargazers_count}
                  </span>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {repo.description || 'Open-source repository by Gopal Kumar.'}
                </p>
              </div>

              <div className="font-mono" style={{ fontSize: '0.72rem', color: '#93c5fd' }}>
                {repo.language || 'Code'} • Updated {new Date(repo.updated_at).toLocaleDateString()}
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

const statPillStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '0.45rem 0.85rem',
  borderRadius: '10px',
  fontSize: '0.78rem',
  color: '#cbd5e1',
};
