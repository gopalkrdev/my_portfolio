import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ExperienceTimeline() {
  const { achievements } = PORTFOLIO_DATA;

  return (
    <section id="achievements" className="section-container" style={{ padding: '5.5rem 1.5rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        style={{ marginBottom: '2.25rem' }}
      >
        <span
          className="font-mono"
          style={{ fontSize: '0.76rem', color: 'var(--accent-cyan)', letterSpacing: '0.09em' }}
        >
          EXPERIENCE &amp; PROGRAMS
        </span>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)',
            fontWeight: 800,
            marginTop: '0.4rem',
            letterSpacing: '-0.025em',
          }}
        >
          Hackathons &amp; Technical Programs
        </h2>
      </motion.div>

      <div style={{ display: 'grid', gap: '1.15rem' }}>
        {achievements.map((item, idx) => (
          <motion.div
            key={item.event}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="glass-panel"
            style={{
              borderRadius: '18px',
              padding: '1.45rem 1.65rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '0.6rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '10px',
                    display: 'grid',
                    placeItems: 'center',
                    background: 'rgba(6, 182, 212, 0.12)',
                    border: '1px solid rgba(6, 182, 212, 0.25)',
                    color: '#22d3ee',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  <Award size={17} />
                </div>
                <div>
                  <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                    {item.event}
                  </h3>
                  <div style={{ fontSize: '0.88rem', color: '#60a5fa', fontWeight: 500 }}>
                    {item.role} • {item.projectOrFocus}
                  </div>
                </div>
              </div>

              <span
                className="font-mono"
                style={{
                  fontSize: '0.76rem',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: 'var(--text-secondary)',
                  height: 'fit-content',
                }}
              >
                {item.year}
              </span>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '0.95rem' }}>
              {item.contribution}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      padding: '4px 9px',
                      borderRadius: '7px',
                      background: 'rgba(59, 130, 246, 0.1)',
                      border: '1px solid rgba(59, 130, 246, 0.22)',
                      color: '#93c5fd',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {item.evidenceUrl && (
                <a
                  href={item.evidenceUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.82rem',
                    color: '#22d3ee',
                    textDecoration: 'none',
                  }}
                >
                  Evidence <ExternalLink size={13} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
